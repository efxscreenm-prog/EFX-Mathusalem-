// Supabase Edge Function : campay-pay  (version 2)
// Nom de la fonction : campay-pay   —   « Enforce JWT verification » : ACTIVÉ (laisser par défaut)
// Secrets (Project Settings > Edge Functions > Secrets) : CAMPAY_USERNAME, CAMPAY_PASSWORD, CAMPAY_BASE
//   CAMPAY_BASE = https://demo.campay.net/api (test)  puis  https://www.campay.net/api (réel)
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const BASE = (Deno.env.get("CAMPAY_BASE") ?? "https://demo.campay.net/api").replace(/\/$/, "");
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

async function campayToken(): Promise<string> {
  const r = await fetch(`${BASE}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: Deno.env.get("CAMPAY_USERNAME"),
      password: Deno.env.get("CAMPAY_PASSWORD"),
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!j.token) throw new Error("Authentification CamPay refusée (vérifiez les secrets)");
  return j.token;
}

function normPhone(raw: string): string | null {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.length === 9 && d.startsWith("6")) d = "237" + d;
  return /^2376\d{8}$/.test(d) ? d : null;
}

// Interroge CamPay (source de vérité) puis valide si le paiement est réussi pour le bon montant
async function settle(admin: any, p: any, ref: string): Promise<string> {
  const tok = await campayToken();
  const r = await fetch(`${BASE}/transaction/${ref}/`, { headers: { Authorization: `Token ${tok}` } });
  const j = await r.json().catch(() => ({}));
  const st = String(j.status || "").toUpperCase();
  const note = (m: string) => admin.from("payment_campay").update({ auto_error: m }).eq("payment_id", p.id);
  if (st === "SUCCESSFUL") {
    const okCur = !j.currency || String(j.currency) === "XAF";
    if (!okCur || Math.round(Number(j.amount)) < Math.round(Number(p.amount))) {
      await note("Montant reçu inférieur au montant attendu");
      return "MISMATCH";
    }
    const { data: res, error } = await admin.rpc("efx_auto_approve", { p_payment: p.id, p_ref: ref });
    if (error) { await note(error.message); return "ERROR:" + error.message; }
    if (res !== "approved") { await note("Résultat inattendu : " + res); return "ERROR:Résultat inattendu : " + res; }
    return "SUCCESSFUL";
  }
  if (st === "FAILED") {
    await admin.rpc("efx_auto_reject", { p_payment: p.id });
    return "FAILED";
  }
  return "PENDING";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const authed = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } },
    });
    const { data: { user } } = await authed.auth.getUser();
    if (!user) return json({ error: "Connexion requise" }, 401);
    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    const body = await req.json().catch(() => ({}));
    const { data: p } = await admin.from("payments").select("*").eq("id", body.payment_id).maybeSingle();
    if (!p || p.user_id !== user.id) return json({ error: "Paiement introuvable" }, 404);
    const { data: pc, error: pcErr } = await admin.from("payment_campay").select("reference").eq("payment_id", p.id).maybeSingle();
    if (pcErr) return json({ error: "Base de données non à jour : exécutez efx_campay.sql (" + pcErr.message + ")" }, 500);
    const ref: string | null = pc?.reference ?? null;

    if (body.action === "init") {
      if (p.status !== "pending") return json({ error: "Ce paiement est déjà traité" }, 400);
      if (ref) return json({ error: "Une demande est déjà en cours pour ce paiement" }, 400);
      const phone = normPhone(body.phone);
      if (!phone) return json({ error: "Numéro invalide : saisissez un numéro MTN ou Orange à 9 chiffres (ex. 677123456)" }, 400);
      const amount = Math.round(Number(p.amount));
      if (!(amount > 0)) return json({ error: "Montant invalide" }, 400);
      const tok = await campayToken();
      const r = await fetch(`${BASE}/collect/`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Token ${tok}` },
        body: JSON.stringify({
          amount: String(amount),
          currency: "XAF",
          from: phone,
          description: `EFX STUDYPLACE - paiement n° ${p.id}`,
          external_reference: `efx-${p.id}`,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!j.reference) return json({ error: j.message || j.detail || "CamPay a refusé la demande de paiement" }, 400);
      const up = await admin.from("payment_campay").upsert({ payment_id: p.id, reference: j.reference });
      if (up.error) return json({ error: "Référence non enregistrée : " + up.error.message }, 500);
      return json({ reference: j.reference, ussd_code: j.ussd_code ?? null, operator: j.operator ?? null });
    }

    if (body.action === "check") {
      if (p.status === "approved") return json({ status: "SUCCESSFUL" });
      if (p.status !== "pending") return json({ status: "FAILED" });
      if (!ref) {
        const age = Date.now() - new Date(p.created_at ?? Date.now()).getTime();
        if (age > 15 * 60 * 1000) {
          await admin.rpc("efx_auto_reject", { p_payment: p.id });
          return json({ status: "FAILED" });
        }
        return json({ error: "Aucune demande de paiement lancée" }, 400);
      }
      const st = await settle(admin, p, ref);
      if (st.startsWith("ERROR:")) return json({ status: "ERROR", detail: st.slice(6) });
      return json({ status: st });
    }
    return json({ error: "Action inconnue" }, 400);
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
