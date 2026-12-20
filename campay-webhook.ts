// Supabase Edge Function : campay-webhook  (version 2)
// Nom : campay-webhook   —   « Enforce JWT verification » : DÉSACTIVÉ (CamPay n'envoie pas de jeton)
// Mêmes secrets que campay-pay. Adresse à saisir dans l'application CamPay (champ Webhook) :
//   https://xkipcpnjshjifdbjohkw.supabase.co/functions/v1/campay-webhook
// Sécurité : on ne retient de l'appel que la référence, puis on interroge CamPay pour l'état réel et le montant.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const BASE = (Deno.env.get("CAMPAY_BASE") ?? "https://demo.campay.net/api").replace(/\/$/, "");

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
  if (!j.token) throw new Error("Authentification CamPay refusée");
  return j.token;
}

Deno.serve(async (req) => {
  try {
    const u = new URL(req.url);
    let ref = u.searchParams.get("reference");
    if (!ref && req.method !== "GET") {
      const ct = req.headers.get("content-type") ?? "";
      if (ct.includes("json")) ref = (await req.json().catch(() => ({}))).reference ?? null;
      else ref = (await req.formData().catch(() => null))?.get("reference")?.toString() ?? null;
    }
    if (!ref || !/^[0-9a-fA-F-]{8,64}$/.test(ref)) return new Response("ignored", { status: 200 });

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: pc } = await admin.from("payment_campay").select("payment_id").eq("reference", ref).maybeSingle();
    if (!pc) return new Response("ok", { status: 200 });
    const { data: p } = await admin.from("payments").select("*").eq("id", pc.payment_id).maybeSingle();
    if (!p || p.status !== "pending") return new Response("ok", { status: 200 });

    const tok = await campayToken();
    const r = await fetch(`${BASE}/transaction/${ref}/`, { headers: { Authorization: `Token ${tok}` } });
    const j = await r.json().catch(() => ({}));
    const st = String(j.status || "").toUpperCase();

    if (st === "SUCCESSFUL") {
      const okCur = !j.currency || String(j.currency) === "XAF";
      if (okCur && Math.round(Number(j.amount)) >= Math.round(Number(p.amount))) {
        const { error } = await admin.rpc("efx_auto_approve", { p_payment: p.id, p_ref: ref });
        if (error) await admin.from("payment_campay").update({ auto_error: error.message }).eq("payment_id", p.id);
      }
    } else if (st === "FAILED") {
      await admin.rpc("efx_auto_reject", { p_payment: p.id });
    }
    return new Response("ok", { status: 200 });
  } catch (_e) {
    return new Response("error", { status: 200 });
  }
});
