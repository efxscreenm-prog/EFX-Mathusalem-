-- =====================================================================
-- EFX STUDYPLACE — script SQL unique (version 4.6.0)
-- À exécuter en entier dans Supabase > SQL Editor. Rejouable sans risque.
-- Contient : espaces et épreuves, matricules, paie et primes, tarifs, groupes et communautés,
-- documents révocables, suppression de compte, paniers, moyens de paiement, avis, règles LIVE,
-- correctifs des paiements, et paiement automatique CamPay.
-- =====================================================================

-- =====================================================================
-- EFX STUDYPLACE v4 : matricules, évaluations/épreuves, rattrapage,
-- rémunération des enseignants, primes, tarifs d'abonnement modifiables.
-- À exécuter UNE fois dans Supabase > SQL Editor (puis recharger le site).
-- Aucune table existante n'est supprimée.
-- Un « espace » = une formation ou une classe de répétition :
--   'f:<id formation>'      ex. f:12
--   'r:<classe ou niveau>'  ex. r:CE1, r:3e, r:N3
-- =====================================================================

-- ---------- Outils ----------
create or replace function efx_is_admin() returns boolean
language sql stable security definer set search_path=public as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;

-- Étudiants / élèves d'un espace
create or replace function efx_space_students(p_space text) returns setof uuid
language sql stable security definer set search_path=public as $$
  select m.user_id from formation_members m
   where split_part(p_space,':',1)='f' and m.form_id=split_part(p_space,':',2)::bigint
  union
  select ap.user_id from applications ap join profiles pr on pr.id=ap.user_id
   where split_part(p_space,':',1)='r' and ap.kind='repetition' and ap.status='validated'
     and (pr.classe=split_part(p_space,':',2) or 'N'||pr.niveau=split_part(p_space,':',2));
$$;

create or replace function efx_space_student(p_space text, p_user uuid default auth.uid()) returns boolean
language sql stable security definer set search_path=public as
$$ select exists(select 1 from efx_space_students(p_space) s where s=p_user) $$;

-- Enseignants d'un espace (l'administrateur est enseignant par défaut partout)
create or replace function efx_space_teachers(p_space text) returns setof uuid
language sql stable security definer set search_path=public as $$
  select a.teacher_id from teacher_assignments a
   where a.status='accepted'
     and ((split_part(p_space,':',1)='f' and a.assignment_type='formation' and a.form_id=split_part(p_space,':',2)::bigint)
       or (split_part(p_space,':',1)='r' and a.assignment_type='repetition'
           and (a.class_key=split_part(p_space,':',2) or 'N'||a.level_key=split_part(p_space,':',2))))
  union
  select t.user_id from teacher_formations t
   where split_part(p_space,':',1)='f' and t.form_id=split_part(p_space,':',2)::bigint;
$$;

create or replace function efx_space_teacher(p_space text) returns boolean
language sql stable security definer set search_path=public as
$$ select efx_is_admin() or exists(select 1 from efx_space_teachers(p_space) s where s=auth.uid()) $$;

-- ---------- Matricules : AAEFXSP + 5 chiffres, unique et personnel ----------
alter table profiles add column if not exists matricule text;
create unique index if not exists profiles_matricule_uq on profiles(matricule) where matricule is not null;

create or replace function efx_assign_matricule(p_user uuid) returns text
language plpgsql security definer set search_path=public as $$
declare m text; n int:=0;
begin
  select matricule into m from profiles where id=p_user;
  if m is not null then return m; end if;
  loop
    m:=to_char(now(),'YY')||'EFXSP'||lpad((floor(random()*100000))::int::text,5,'0');
    begin
      update profiles set matricule=m where id=p_user and matricule is null;
      select matricule into m from profiles where id=p_user;
      return m;
    exception when unique_violation then
      n:=n+1; if n>30 then raise; end if;
    end;
  end loop;
end $$;

create or replace function efx_trg_matricule_app() returns trigger language plpgsql security definer set search_path=public as $$
begin if new.status='validated' and coalesce(new.kind,'')<>'concours' then perform efx_assign_matricule(new.user_id); end if; return new; end $$;
drop trigger if exists efx_matricule_app on applications;
create trigger efx_matricule_app after insert or update on applications for each row execute function efx_trg_matricule_app();

create or replace function efx_trg_matricule_member() returns trigger language plpgsql security definer set search_path=public as $$
begin perform efx_assign_matricule(new.user_id); return new; end $$;
drop trigger if exists efx_matricule_member on formation_members;
create trigger efx_matricule_member after insert on formation_members for each row execute function efx_trg_matricule_member();

create or replace function efx_trg_matricule_teacher() returns trigger language plpgsql security definer set search_path=public as $$
begin if new.status='accepted' then perform efx_assign_matricule(new.teacher_id); end if; return new; end $$;
drop trigger if exists efx_matricule_teacher on teacher_assignments;
create trigger efx_matricule_teacher after insert or update on teacher_assignments for each row execute function efx_trg_matricule_teacher();

-- Matricule des membres déjà validés avant cette migration
select efx_assign_matricule(user_id) from formation_members;
select efx_assign_matricule(user_id) from applications where kind='repetition' and status='validated';
select efx_assign_matricule(teacher_id) from teacher_assignments where status='accepted';

-- Mon matricule (rattrapage pour les membres plus anciens)
create or replace function efx_my_matricule() returns text
language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null then return null; end if;
  if exists(select 1 from formation_members where user_id=auth.uid())
     or exists(select 1 from applications where user_id=auth.uid() and kind='repetition' and status='validated')
     or exists(select 1 from teacher_assignments where teacher_id=auth.uid() and status='accepted')
     or efx_is_admin()
  then return efx_assign_matricule(auth.uid()); end if;
  return (select matricule from profiles where id=auth.uid());
end $$;

-- Liste d'un espace : matricule + nom + e-mail (nom/e-mail réservés à l'administrateur)
create or replace function efx_space_roster(p_space text)
returns table(user_id uuid, matricule text, full_name text, email text, role text)
language plpgsql security definer set search_path=public as $$
begin
  if not efx_space_teacher(p_space) then raise exception 'Accès réservé'; end if;
  return query
  select u.id, p.matricule,
         case when efx_is_admin() then p.full_name end,
         case when efx_is_admin() then au.email::text end,
         u.r
  from (select s as id, 'eleve'::text as r from efx_space_students(p_space) s
        union select t, 'enseignant' from efx_space_teachers(p_space) t) u
  join profiles p on p.id=u.id
  left join auth.users au on au.id=u.id
  order by u.r, p.matricule;
end $$;

-- ---------- Évaluations de l'administrateur (privées) et primes ----------
create table if not exists member_evaluations(
  id bigserial primary key, space_key text not null, member_id uuid not null,
  score numeric not null check (score>=0 and score<=20), comment text,
  created_at timestamptz default now());
alter table member_evaluations enable row level security;
drop policy if exists mev_admin on member_evaluations;
create policy mev_admin on member_evaluations for all using (efx_is_admin()) with check (efx_is_admin());

create table if not exists teacher_bonuses(
  id bigserial primary key, user_id uuid not null, space_key text, amount numeric not null check (amount>0),
  reason text, avg_score numeric, status text default 'validated', created_at timestamptz default now(), paid_at timestamptz);
alter table teacher_bonuses enable row level security;
drop policy if exists tb_admin on teacher_bonuses;
drop policy if exists tb_own on teacher_bonuses;
create policy tb_admin on teacher_bonuses for all using (efx_is_admin()) with check (efx_is_admin());
create policy tb_own on teacher_bonuses for select using (user_id=auth.uid());

-- Prime : possible seulement si la moyenne des évaluations est >= 18/20
create or replace function efx_award_prize(p_member uuid, p_space text, p_value numeric, p_reason text)
returns text language plpgsql security definer set search_path=public as $$
declare avg_s numeric; st text;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select avg(score) into avg_s from member_evaluations where member_id=p_member and space_key=p_space;
  if avg_s is null or avg_s<18 then raise exception 'Moyenne insuffisante (%) : 18/20 minimum', coalesce(round(avg_s,2)::text,'aucune évaluation'); end if;
  select statut into st from profiles where id=p_member;
  if st='enseignant' then
    insert into teacher_bonuses(user_id,space_key,amount,reason,avg_score) values(p_member,p_space,p_value,p_reason,avg_s);
    return 'Prime de '||p_value||' FCFA ajoutée au salaire';
  else
    insert into prizes(user_id,rate,reason) values(p_member,least(100,p_value),p_reason);
    return 'Prime de '||p_value||' % de réduction attribuée';
  end if;
end $$;

-- ---------- Rémunération des enseignants ----------
alter table teacher_assignments add column if not exists rate_pct numeric default 0;      -- taux fixé à l'affectation
alter table teacher_assignments add column if not exists base_amount numeric;             -- montant de la formation / du cours (vide = prix de la formation)
alter table teacher_assignments add column if not exists ended_at timestamptz;            -- fin d'affectation
alter table contents add column if not exists uploaded_by uuid default auth.uid();         -- auteur du téléversement

create table if not exists teacher_payroll(
  id bigserial primary key, teacher_id uuid not null, assignment_id bigint not null,
  period date not null, amount numeric not null, status text default 'due', paid_at timestamptz,
  created_at timestamptz default now(), unique(assignment_id,period));
alter table teacher_payroll enable row level security;
drop policy if exists tp_admin on teacher_payroll;
drop policy if exists tp_own on teacher_payroll;
create policy tp_admin on teacher_payroll for all using (efx_is_admin()) with check (efx_is_admin());
create policy tp_own on teacher_payroll for select using (teacher_id=auth.uid());

-- Génère les gains d'un mois : taux x montant, à partir du premier téléversement
-- et uniquement tant que l'enseignant est affecté.
create or replace function efx_generate_payroll(p_month date) returns int
language plpgsql security definer set search_path=public as $$
declare a record; first_up timestamptz; base numeric; per date:=date_trunc('month',p_month)::date; n int:=0;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  for a in select * from teacher_assignments where status='accepted' and coalesce(rate_pct,0)>0 loop
    select min(c.created_at) into first_up from contents c
     where c.uploaded_by=a.teacher_id
       and ((a.assignment_type='formation' and c.form_id=a.form_id)
         or (a.assignment_type='repetition' and c.section='repetition' and (c.classe=a.class_key or c.classe='N'||a.level_key)));
    continue when first_up is null or date_trunc('month',first_up)::date>per;
    continue when a.ended_at is not null and date_trunc('month',a.ended_at)::date<per;
    base:=coalesce(a.base_amount,(select payment_amount from forms f where f.id=a.form_id),0);
    continue when base<=0;
    insert into teacher_payroll(teacher_id,assignment_id,period,amount)
      values(a.teacher_id,a.id,per,round(base*a.rate_pct/100))
      on conflict(assignment_id,period) do nothing;
    if found then n:=n+1; end if;
  end loop;
  return n;
end $$;

create or replace function efx_pay_teacher(p_payroll bigint) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  update teacher_payroll set status='paid', paid_at=now() where id=p_payroll;
end $$;

create or replace function efx_pay_bonus(p_bonus bigint) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  update teacher_bonuses set status='paid', paid_at=now() where id=p_bonus;
end $$;

-- ---------- Épreuves en ligne ----------
create table if not exists exams(
  id bigserial primary key, space_key text not null, teacher_id uuid default auth.uid(),
  title text not null, file_path text, duration_min int not null check (duration_min>0),
  opens_at timestamptz not null, closes_at timestamptz not null,
  bonus_quota numeric default 0 check (bonus_quota>=0 and bonus_quota<=2),
  status text default 'open', corrected_path text, created_at timestamptz default now());
create table if not exists exam_questions(
  id bigserial primary key, exam_id bigint references exams(id) on delete cascade,
  num text not null, quota numeric not null check (quota>0), is_bonus boolean default false);
create table if not exists exam_answers(
  id bigserial primary key, exam_id bigint references exams(id) on delete cascade,
  question_id bigint references exam_questions(id) on delete cascade, student_id uuid not null,
  body text, makeup boolean default false, updated_at timestamptz default now(), unique(question_id,student_id));
create table if not exists exam_scores(
  id bigserial primary key, exam_id bigint references exams(id) on delete cascade,
  question_id bigint references exam_questions(id) on delete cascade, student_id uuid not null,
  points numeric not null check (points>=0), unique(question_id,student_id));
create table if not exists makeup_requests(
  exam_id bigint references exams(id) on delete cascade, student_id uuid not null,
  opens_at timestamptz default now(), closes_at timestamptz not null, primary key(exam_id,student_id));
create table if not exists exam_results(
  exam_id bigint references exams(id) on delete cascade, student_id uuid not null,
  total numeric not null, is_makeup boolean default false, is_auto boolean default false,
  published_at timestamptz default now(), primary key(exam_id,student_id));

alter table exams enable row level security; alter table exam_questions enable row level security;
alter table exam_answers enable row level security; alter table exam_scores enable row level security;
alter table makeup_requests enable row level security; alter table exam_results enable row level security;

drop policy if exists ex_sel on exams; drop policy if exists ex_ins on exams; drop policy if exists ex_upd on exams; drop policy if exists ex_del on exams;
create policy ex_sel on exams for select using (efx_space_teacher(space_key) or efx_space_student(space_key));
create policy ex_ins on exams for insert with check (efx_space_teacher(space_key) and teacher_id=auth.uid());
create policy ex_upd on exams for update using (efx_space_teacher(space_key));
create policy ex_del on exams for delete using (efx_space_teacher(space_key));

drop policy if exists eq_sel on exam_questions; drop policy if exists eq_ins on exam_questions;
create policy eq_sel on exam_questions for select using (exists(select 1 from exams e where e.id=exam_id and (efx_space_teacher(e.space_key) or efx_space_student(e.space_key))));
create policy eq_ins on exam_questions for insert with check (exists(select 1 from exams e where e.id=exam_id and efx_space_teacher(e.space_key)));

drop policy if exists ea_sel on exam_answers;
create policy ea_sel on exam_answers for select using (student_id=auth.uid() or exists(select 1 from exams e where e.id=exam_id and efx_space_teacher(e.space_key)));

drop policy if exists es_sel on exam_scores; drop policy if exists es_teacher on exam_scores;
create policy es_sel on exam_scores for select using (exists(select 1 from exams e where e.id=exam_id and efx_space_teacher(e.space_key)) or (student_id=auth.uid() and exists(select 1 from exam_results r where r.exam_id=exam_scores.exam_id and r.student_id=auth.uid())));

drop policy if exists mr_sel on makeup_requests;
create policy mr_sel on makeup_requests for select using (student_id=auth.uid() or exists(select 1 from exams e where e.id=exam_id and efx_space_teacher(e.space_key)));

drop policy if exists er_sel on exam_results;
create policy er_sel on exam_results for select using (student_id=auth.uid() or exists(select 1 from exams e where e.id=exam_id and efx_space_teacher(e.space_key)));

-- Réponses : uniquement pendant la période fixée par l'enseignant (ou la fenêtre de rattrapage)
create or replace function efx_submit_answer(p_exam bigint, p_question bigint, p_body text) returns void
language plpgsql security definer set search_path=public as $$
declare e exams; mk makeup_requests; in_main boolean; in_make boolean;
begin
  select * into e from exams where id=p_exam;
  if e.id is null then raise exception 'Épreuve introuvable'; end if;
  if not efx_space_student(e.space_key) then raise exception 'Réservé aux élèves/étudiants de cet espace'; end if;
  if not exists(select 1 from exam_questions where id=p_question and exam_id=p_exam) then raise exception 'Question inconnue'; end if;
  select * into mk from makeup_requests where exam_id=p_exam and student_id=auth.uid();
  in_main := now()>=e.opens_at and now()<=e.closes_at;
  in_make := mk.exam_id is not null and now()>=mk.opens_at and now()<=mk.closes_at;
  if not in_main and not in_make then raise exception 'La période de réponse est terminée'; end if;
  insert into exam_answers(exam_id,question_id,student_id,body,makeup) values(p_exam,p_question,auth.uid(),p_body,not in_main)
  on conflict(question_id,student_id) do update set body=excluded.body, updated_at=now();
end $$;

-- Rattrapage : 48 h après la fin de l'épreuve, pour qui ne l'a pas passée
create or replace function efx_request_makeup(p_exam bigint) returns void
language plpgsql security definer set search_path=public as $$
declare e exams;
begin
  select * into e from exams where id=p_exam;
  if e.id is null or not efx_space_student(e.space_key) then raise exception 'Épreuve introuvable'; end if;
  if now()<e.closes_at then raise exception 'L''épreuve n''est pas terminée'; end if;
  if now()>e.closes_at+interval '48 hours' then raise exception 'Le délai de 48 h est dépassé'; end if;
  if exists(select 1 from exam_answers where exam_id=p_exam and student_id=auth.uid() and not makeup)
     or exists(select 1 from exam_results where exam_id=p_exam and student_id=auth.uid())
  then raise exception 'Vous avez déjà été évalué(e) pour cette épreuve'; end if;
  insert into makeup_requests(exam_id,student_id,closes_at) values(p_exam,auth.uid(),now()+make_interval(mins=>e.duration_min))
  on conflict do nothing;
end $$;

-- Correction : points par question (<= barème)
create or replace function efx_grade(p_exam bigint, p_question bigint, p_student uuid, p_points numeric) returns void
language plpgsql security definer set search_path=public as $$
declare e exams; q exam_questions;
begin
  select * into e from exams where id=p_exam;
  if e.id is null or not efx_space_teacher(e.space_key) then raise exception 'Réservé à l''enseignant'; end if;
  select * into q from exam_questions where id=p_question and exam_id=p_exam;
  if q.id is null then raise exception 'Question inconnue'; end if;
  if p_points<0 or p_points>q.quota then raise exception 'Points entre 0 et % pour la question %', q.quota, q.num; end if;
  insert into exam_scores(exam_id,question_id,student_id,points) values(p_exam,p_question,p_student,p_points)
  on conflict(question_id,student_id) do update set points=excluded.points;
end $$;

-- Fin de correction : calcule la note /20 (bonus ignoré en rattrapage) et la publie
create or replace function efx_publish_exam(p_exam bigint) returns int
language plpgsql security definer set search_path=public as $$
declare e exams; s record; tot numeric; mk boolean; missing int; n int:=0;
begin
  select * into e from exams where id=p_exam;
  if e.id is null or not efx_space_teacher(e.space_key) then raise exception 'Réservé à l''enseignant'; end if;
  if now()<e.closes_at then raise exception 'L''épreuve est encore en cours'; end if;
  for s in select distinct student_id from exam_answers where exam_id=p_exam loop
    select count(*) into missing from exam_questions q
      where q.exam_id=p_exam and not q.is_bonus
        and not exists(select 1 from exam_scores sc where sc.question_id=q.id and sc.student_id=s.student_id);
    if missing>0 then continue; end if;       -- correction pas terminée pour cet élève
    mk := not exists(select 1 from exam_answers a where a.exam_id=p_exam and a.student_id=s.student_id and not a.makeup);
    select coalesce(sum(sc.points),0) into tot from exam_scores sc join exam_questions q on q.id=sc.question_id
      where sc.exam_id=p_exam and sc.student_id=s.student_id and (not q.is_bonus or not mk);
    insert into exam_results(exam_id,student_id,total,is_makeup,is_auto) values(p_exam,s.student_id,least(20,tot),mk,false)
    on conflict(exam_id,student_id) do update set total=excluded.total,is_makeup=excluded.is_makeup,is_auto=false,published_at=now();
    n:=n+1;
  end loop;
  update exams set status='published' where id=p_exam;
  return n;
end $$;

-- 2/20 automatique si absent et sans rattrapage après 48 h (appelée à l'ouverture des pages Notes)
create or replace function efx_settle_missed(p_space text) returns int
language plpgsql security definer set search_path=public as $$
declare e exams; st uuid; n int:=0;
begin
  if not (efx_space_teacher(p_space) or efx_space_student(p_space)) then return 0; end if;
  for e in select * from exams where space_key=p_space and closes_at+interval '48 hours'<now() loop
    for st in select efx_space_students(p_space) loop
      if not exists(select 1 from exam_results where exam_id=e.id and student_id=st)
         and not exists(select 1 from exam_answers where exam_id=e.id and student_id=st)
         and not exists(select 1 from makeup_requests where exam_id=e.id and student_id=st) then
        insert into exam_results(exam_id,student_id,total,is_makeup,is_auto) values(e.id,st,2,false,true) on conflict do nothing;
        n:=n+1;
      end if;
    end loop;
  end loop;
  return n;
end $$;

-- Seul l'administrateur peut modifier une note (dont les 2/20 automatiques)
create or replace function efx_admin_set_result(p_exam bigint, p_student uuid, p_total numeric) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  insert into exam_results(exam_id,student_id,total,is_auto) values(p_exam,p_student,least(20,greatest(0,p_total)),false)
  on conflict(exam_id,student_id) do update set total=excluded.total,is_auto=false;
end $$;

-- Notes d'un espace pour l'enseignant/administrateur : matricule + note
create or replace function efx_space_grades(p_space text)
returns table(exam_id bigint, exam_title text, exam_date timestamptz, student_id uuid, matricule text, total numeric, is_makeup boolean, is_auto boolean)
language plpgsql security definer set search_path=public as $$
begin
  if not efx_space_teacher(p_space) then raise exception 'Réservé'; end if;
  return query select e.id,e.title,e.closes_at,r.student_id,p.matricule,r.total,r.is_makeup,r.is_auto
    from exam_results r join exams e on e.id=r.exam_id join profiles p on p.id=r.student_id
    where e.space_key=p_space order by e.closes_at, p.matricule;
end $$;

-- ---------- Tarifs d'abonnement modifiables + critères par profil ----------
create table if not exists plan_prices(
  id text primary key, audience text not null, label text not null, months int not null, price int not null, sort int default 0);
alter table plan_prices enable row level security;
drop policy if exists pp_read on plan_prices; drop policy if exists pp_admin on plan_prices;
create policy pp_read on plan_prices for select using (true);
create policy pp_admin on plan_prices for all using (efx_is_admin()) with check (efx_is_admin());

insert into plan_prices(id,audience,label,months,price,sort) values
 ('mensuel','etudiant','Mensuel',1,3000,1),('trimestriel','etudiant','Trimestriel',3,8500,2),
 ('semestriel','etudiant','Semestriel',6,17000,3),('annuel','etudiant','Annuel',12,34000,4),
 ('eleve-mensuel','eleve','Mensuel',1,1000,1),('eleve-trimestriel','eleve','Trimestriel',3,2500,2),
 ('eleve-semestriel','eleve','Semestriel',6,5000,3),('eleve-annuel','eleve','Annuel',12,11000,4),
 -- Tarifs de départ pour les nouveaux profils : à ajuster depuis Tableau de bord > Tarifs d'abonnement
 ('ens-mensuel','enseignant','Mensuel',1,3000,1),('ens-trimestriel','enseignant','Trimestriel',3,8500,2),
 ('ens-semestriel','enseignant','Semestriel',6,17000,3),('ens-annuel','enseignant','Annuel',12,34000,4),
 ('etab-mensuel','etablissement','Mensuel',1,3000,1),('etab-trimestriel','etablissement','Trimestriel',3,8500,2),
 ('etab-semestriel','etablissement','Semestriel',6,17000,3),('etab-annuel','etablissement','Annuel',12,34000,4)
on conflict(id) do nothing;

create table if not exists plan_criteria(audience text primary key, body text not null default '');
alter table plan_criteria enable row level security;
drop policy if exists pc_read on plan_criteria; drop policy if exists pc_admin on plan_criteria;
create policy pc_read on plan_criteria for select using (true);
create policy pc_admin on plan_criteria for all using (efx_is_admin()) with check (efx_is_admin());
insert into plan_criteria(audience,body) values
 ('enseignant','Compte enseignant validé par l''administrateur ; abonnement actif pour postuler et accéder aux outils d''enseignement.'),
 ('etablissement','Établissement enregistré avec gestionnaire inscrit ; abonnement actif pour publier des activités et lancer des recrutements.')
on conflict do nothing;

-- Si un paiement porte sur une formule enseignant/établissement, la validation passe par cette fonction
-- (les formules étudiant/élève continuent d'utiliser approve_payment).
create or replace function approve_payment_v4(pid bigint) returns void
language plpgsql security definer set search_path=public as $$
declare p payments; m int; s timestamptz;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select * into p from payments where id=pid;
  if p.id is null or p.status<>'pending' then raise exception 'Paiement introuvable ou déjà traité'; end if;
  select months into m from plan_prices where id=p.plan_id;
  if m is null then raise exception 'Formule inconnue : %', p.plan_id; end if;
  select greatest(now(), coalesce(max(ends_at),now())) into s from subscriptions where user_id=p.user_id;
  insert into subscriptions(user_id,plan_id,starts_at,ends_at) values(p.user_id,p.plan_id,s,s+make_interval(months=>m));
  update payments set status='approved' where id=pid;
end $$;

-- Stockage des sujets/corrigés : enseignants de l'espace (dossier epreuves/) dans le bucket « docs »
drop policy if exists efx_docs_epreuves_ins on storage.objects;
drop policy if exists efx_docs_epreuves_sel on storage.objects;
create policy efx_docs_epreuves_ins on storage.objects for insert to authenticated
  with check (bucket_id='docs' and name like 'epreuves/%');
create policy efx_docs_epreuves_sel on storage.objects for select to authenticated
  using (bucket_id='docs' and name like 'epreuves/%');

-- L'administrateur peut régler le taux / la fin d'affectation
drop policy if exists ta_admin_all on teacher_assignments;
create policy ta_admin_all on teacher_assignments for all using (efx_is_admin()) with check (efx_is_admin());

-- =====================================================================
-- v4.1 : pages d'espace (discussion avec vocaux), moyenne générale, matricule sur les attestations
-- =====================================================================
create table if not exists space_messages(
  id bigserial primary key, space_key text not null, sender uuid not null default auth.uid(),
  body text, message_type text default 'text', media_path text, mime_type text, created_at timestamptz default now());
alter table space_messages enable row level security;
drop policy if exists sm_sel on space_messages; drop policy if exists sm_ins on space_messages;
create policy sm_sel on space_messages for select using (efx_space_teacher(space_key) or efx_space_student(space_key));
create policy sm_ins on space_messages for insert with check (sender=auth.uid() and (efx_space_teacher(space_key) or efx_space_student(space_key)));

create or replace function efx_space_members(p_space text)
returns table(user_id uuid, full_name text, avatar_path text, role text)
language plpgsql security definer set search_path=public as $$
begin
  if not (efx_space_teacher(p_space) or efx_space_student(p_space)) then raise exception 'Réservé aux membres'; end if;
  return query
  select p.id, p.full_name, p.avatar_path, u.r
  from (select s as id, 'eleve'::text as r from efx_space_students(p_space) s
        union select t, 'enseignant' from efx_space_teachers(p_space) t
        union select a.user_id, 'administrateur' from admins a) u
  join profiles p on p.id=u.id
  order by u.r, p.full_name;
end $$;

-- Moyenne générale de toutes les évaluations (p_space peut finir par % : ex. 'r:%' = toute la répétition) + matricule
create or replace function efx_cert_info(p_space text, p_student uuid)
returns table(avg numeric, n int, matricule text)
language plpgsql security definer set search_path=public as $$
begin
  if p_student<>auth.uid() and not efx_is_admin()
     and not (position('%' in p_space)=0 and efx_space_teacher(p_space)) then raise exception 'Accès refusé'; end if;
  return query
  select round(avg(r.total),2), count(*)::int, (select pr.matricule from profiles pr where pr.id=p_student)
  from exam_results r join exams e on e.id=r.exam_id
  where r.student_id=p_student and e.space_key like p_space;
end $$;

-- Vocaux : dossiers spaces/ et chats/ du bucket « group-media »
drop policy if exists efx_gm_ins on storage.objects; drop policy if exists efx_gm_sel on storage.objects;
create policy efx_gm_ins on storage.objects for insert to authenticated
  with check (bucket_id='group-media' and (name like 'spaces/%' or name like 'chats/%'));
create policy efx_gm_sel on storage.objects for select to authenticated
  using (bucket_id='group-media' and (name like 'spaces/%' or name like 'chats/%'));

-- =====================================================================
-- v4.2 : groupes d'espace, communautés, documents révocables, suppression de compte,
--        paniers, moyens de paiement, formulaires reliés, médias supprimables
-- =====================================================================

-- Groupes liés aux espaces (formation / classe de répétition)
alter table discussion_groups add column if not exists space_key text;
create unique index if not exists discussion_groups_space_uq on discussion_groups(space_key) where space_key is not null;
do $$ declare c record; begin
  for c in select conname from pg_constraint where conrelid='discussion_groups'::regclass and contype='c'
           and pg_get_constraintdef(oid) ilike '%group_type%' loop
    execute format('alter table discussion_groups drop constraint %I', c.conname);
  end loop; end $$;

create or replace function efx_open_space_group(p_space text, p_title text) returns bigint
language plpgsql security definer set search_path=public as $$
declare gid bigint;
begin
  if not (efx_space_teacher(p_space) or efx_space_student(p_space)) then raise exception 'Réservé aux membres de l''espace'; end if;
  select id into gid from discussion_groups where space_key=p_space;
  if gid is null then
    insert into discussion_groups(title,group_type,space_key) values(p_title,'space',p_space) returning id into gid;
  end if;
  insert into discussion_group_members(group_id,user_id,member_role)
    values(gid,auth.uid(),case when efx_is_admin() then 'owner' else 'member' end) on conflict do nothing;
  return gid;
end $$;

-- L'administrateur est gestionnaire par défaut de tous les établissements
-- Les gardes existants (guard_establishment_manager...) exigent un utilisateur connecté : on les suspend le temps de la mise à jour
alter table establishments disable trigger user;
update establishments set manager_id=(select user_id from admins order by 1 limit 1) where manager_id is null;
alter table establishments enable trigger user;
alter table profiles disable trigger user;
update profiles set is_establishment_manager=true where id in (select user_id from admins);
alter table profiles enable trigger user;
create or replace function efx_trg_est_manager() returns trigger language plpgsql security definer set search_path=public as $$
begin if new.manager_id is null then new.manager_id:=auth.uid(); end if; return new; end $$;
drop trigger if exists efx_est_manager on establishments;
create trigger efx_est_manager before insert on establishments for each row execute function efx_trg_est_manager();

-- Suppression d'un média ou d'un message dans un groupe / une discussion (administrateur)
create or replace function efx_delete_group_message(p_id bigint) returns void
language plpgsql security definer set search_path=public as $$
declare b text; pth text; mt text;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select body,media_path into b,mt from discussion_group_messages where id=p_id;
  pth:=coalesce(substring(b from '\[\[file:([^|\]]+)\|'),mt);
  if pth is not null then
    delete from discussion_group_media where file_path=pth;
    delete from storage.objects where bucket_id='group-media' and name=pth;
  end if;
  delete from discussion_group_messages where id=p_id;
end $$;

create or replace function efx_delete_group_media(p_id bigint) returns void
language plpgsql security definer set search_path=public as $$
declare pth text;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select file_path into pth from discussion_group_media where id=p_id;
  if pth is not null then
    delete from discussion_group_messages where body like '%[[file:'||pth||'|%';
    delete from storage.objects where bucket_id='group-media' and name=pth;
  end if;
  delete from discussion_group_media where id=p_id;
end $$;

create or replace function efx_delete_chat_message(p_id bigint) returns void
language plpgsql security definer set search_path=public as $$
declare b text; pth text;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select body into b from chat_messages where id=p_id;
  pth:=substring(b from '\[\[file:([^|\]]+)\|');
  if pth is not null then delete from storage.objects where bucket_id='group-media' and name=pth; end if;
  delete from chat_messages where id=p_id;
end $$;

drop policy if exists sm_del on space_messages;
create policy sm_del on space_messages for delete using (efx_is_admin());

-- Attestations / certificats révocables (un document révoqué n'est plus vérifiable)
alter table certificates add column if not exists revoked_at timestamptz;
alter table certificates add column if not exists revoked_reason text;
alter table attestations add column if not exists revoked_at timestamptz;
alter table attestations add column if not exists revoked_reason text;

create or replace function efx_code_revoked(p_code text) returns boolean
language sql stable security definer set search_path=public as $$
  select exists(select 1 from certificates where lower(verify_code)=lower(p_code) and revoked_at is not null)
      or exists(select 1 from attestations where lower(verify_code)=lower(p_code) and revoked_at is not null)
$$;

create or replace function efx_revoke_document(p_kind text, p_id bigint, p_reason text) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  if p_kind='certificat' then update certificates set revoked_at=now(),revoked_reason=p_reason where id=p_id;
  else update attestations set revoked_at=now(),revoked_reason=p_reason where id=p_id; end if;
end $$;

create or replace function efx_restore_document(p_kind text, p_id bigint) returns void
language plpgsql security definer set search_path=public as $$
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  if p_kind='certificat' then update certificates set revoked_at=null,revoked_reason=null where id=p_id;
  else update attestations set revoked_at=null,revoked_reason=null where id=p_id; end if;
end $$;

-- verify_document existant conservé sous un autre nom ; la nouvelle version ignore les documents révoqués
do $$ declare res text; begin
  if to_regprocedure('verify_document_orig(text)') is null and to_regprocedure('verify_document(text)') is not null then
    select pg_get_function_result(p.oid) into res from pg_proc p where p.proname='verify_document' limit 1;
    execute 'alter function verify_document(text) rename to verify_document_orig';
    execute format('create function verify_document(p_code text) returns %s language sql stable security definer set search_path=public as $f$ select * from verify_document_orig(p_code) where not efx_code_revoked(p_code) $f$', res);
    execute 'grant execute on function verify_document(text) to anon, authenticated';
  end if; end $$;

-- Demandes de suppression de compte
create table if not exists account_deletion_requests(
  id bigserial primary key, user_id uuid not null, full_name text, email text,
  status text default 'pending', created_at timestamptz default now(), handled_at timestamptz);
alter table account_deletion_requests enable row level security;
drop policy if exists adr_own_ins on account_deletion_requests; drop policy if exists adr_own_sel on account_deletion_requests; drop policy if exists adr_admin on account_deletion_requests;
create policy adr_own_ins on account_deletion_requests for insert with check (user_id=auth.uid());
create policy adr_own_sel on account_deletion_requests for select using (user_id=auth.uid());
create policy adr_admin on account_deletion_requests for all using (efx_is_admin()) with check (efx_is_admin());

create or replace function efx_delete_account(p_request bigint) returns void
language plpgsql security definer set search_path=public as $$
declare uid uuid;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select user_id into uid from account_deletion_requests where id=p_request and status='pending';
  if uid is null then raise exception 'Demande introuvable'; end if;
  if exists(select 1 from admins where user_id=uid) then raise exception 'Un compte administrateur ne peut pas être supprimé ici'; end if;
  update account_deletion_requests set status='done',handled_at=now() where id=p_request;
  delete from auth.users where id=uid;
end $$;

-- Formulaires reliés à une formation / une classe
alter table forms add column if not exists space_key text;

-- Paniers produits / services
create table if not exists cart_items(
  id bigserial primary key, user_id uuid not null default auth.uid(),
  cart_type text not null check (cart_type in ('product','service')),
  item_ref text not null, title text not null, unit_price numeric default 0, qty int default 1 check (qty>0),
  created_at timestamptz default now(), unique(user_id,cart_type,item_ref));
alter table cart_items enable row level security;
drop policy if exists ci_own on cart_items;
create policy ci_own on cart_items for all using (user_id=auth.uid()) with check (user_id=auth.uid());
alter table orders add column if not exists payment_id bigint;

-- Moyens de paiement gérés par l'administrateur
create table if not exists payment_methods(
  id text primary key, label text not null, number text not null, instructions text,
  is_active boolean default true, sort int default 0);
alter table payment_methods enable row level security;
drop policy if exists pm_read on payment_methods; drop policy if exists pm_admin on payment_methods;
create policy pm_read on payment_methods for select using (true);
create policy pm_admin on payment_methods for all using (efx_is_admin()) with check (efx_is_admin());

-- Validation des paiements : formules enseignant/établissement et paniers
create or replace function approve_payment_v4(pid bigint) returns void
language plpgsql security definer set search_path=public as $$
declare p payments; m int; s timestamptz;
begin
  if not efx_is_admin() then raise exception 'Réservé à l''administrateur'; end if;
  select * into p from payments where id=pid;
  if p.id is null or p.status<>'pending' then raise exception 'Paiement introuvable ou déjà traité'; end if;
  if p.plan_id like 'cart-%' then
    update orders set status='validated' where payment_id=pid;
    update payments set status='approved' where id=pid;
    return;
  end if;
  select months into m from plan_prices where id=p.plan_id;
  if m is null then raise exception 'Formule inconnue : %', p.plan_id; end if;
  select greatest(now(), coalesce(max(ends_at),now())) into s from subscriptions where user_id=p.user_id;
  insert into subscriptions(user_id,plan_id,starts_at,ends_at) values(p.user_id,p.plan_id,s,s+make_interval(months=>m));
  update payments set status='approved' where id=pid;
end $$;

-- =====================================================================
-- v4.3 : qui peut lancer / programmer un LIVE selon l'espace
--   formation / cours de répétition : enseignants (et administrateur) uniquement
--   communauté d'établissement      : administrateurs du groupe (propriétaire, modérateurs), gestionnaire, administrateur
--   autres espaces                  : tout membre de l'espace
-- =====================================================================
create or replace function efx_guard_live() returns trigger
language plpgsql security definer set search_path=public as $$
declare g discussion_groups; r text; st text;
begin
  if efx_is_admin() then return new; end if;
  if new.group_id is not null then
    select * into g from discussion_groups where id=new.group_id;
    select member_role into r from discussion_group_members where group_id=new.group_id and user_id=auth.uid();
    if g.id is null or r is null then raise exception 'Vous ne faites pas partie de ce groupe'; end if;
    select statut into st from profiles where id=auth.uid();
    if g.space_key is not null then
      if not efx_space_teacher(g.space_key) then raise exception 'Seuls les enseignants peuvent lancer un LIVE dans cet espace'; end if;
    elsif g.establishment_id is not null then
      if r not in ('owner','moderator') and not exists(select 1 from establishments e where e.id=g.establishment_id and e.manager_id=auth.uid()) then
        raise exception 'Seuls les administrateurs du groupe peuvent lancer un LIVE dans cette communauté'; end if;
    elsif g.group_type ~* '(formation|repetition|cours|course|niveau|level|class)' and coalesce(st,'')<>'enseignant' then
      raise exception 'Seuls les enseignants peuvent lancer un LIVE dans cet espace';
    end if;
  elsif new.establishment_id is not null then
    if not exists(select 1 from establishments e where e.id=new.establishment_id and e.manager_id=auth.uid()) then
      raise exception 'Réservé au gestionnaire de l''établissement'; end if;
  end if;
  return new;
end $$;
drop trigger if exists efx_guard_live on live_events;
create trigger efx_guard_live before insert on live_events for each row execute function efx_guard_live();
-- Correctif : « new row violates row-level security policy for table payments »
-- (abonnement, renouvellement, prolongation). À exécuter une fois dans Supabase > SQL Editor.

-- 1) Les moyens de paiement et formules sont désormais gérés depuis le tableau de bord :
--    on retire les contraintes figées sur method / plan_id (valeurs d'origine mtn, orange...).
do $$ declare c record; begin
  for c in select conname from pg_constraint
           where conrelid='payments'::regclass and contype='c'
             and (pg_get_constraintdef(oid) ilike '%method%' or pg_get_constraintdef(oid) ilike '%plan_id%') loop
    execute format('alter table payments drop constraint %I', c.conname);
  end loop;
end $$;

-- 2) Nouvelle règle d'insertion (s'ajoute aux règles existantes) : un utilisateur peut déclarer
--    SON paiement en attente, pour une formule de la table plan_prices, à un montant <= au prix
--    de la formule (réductions de primes comprises), ou pour un panier.
drop policy if exists efx_pay_insert on payments;
create policy efx_pay_insert on payments for insert to authenticated
  with check (
    user_id=auth.uid() and coalesce(status,'pending')='pending' and amount>=0
    and (plan_id like 'cart-%'
         or exists(select 1 from plan_prices pp where pp.id=plan_id and amount<=pp.price))
  );

-- =====================================================================
-- v4.4 : avis publiés avec la photo de profil (sauf avis anonymes)
-- =====================================================================
alter table site_reviews add column if not exists user_id uuid;
alter table site_reviews add column if not exists avatar_path text;
alter table site_reviews add column if not exists is_anonymous boolean default false;
create or replace function efx_trg_review() returns trigger
language plpgsql security definer set search_path=public as $$
begin
  if coalesce(new.is_anonymous,false) or auth.uid() is null then
    new.user_id:=null; new.avatar_path:=null; new.is_anonymous:=coalesce(new.is_anonymous,false);
  else
    new.user_id:=auth.uid();
    select avatar_path into new.avatar_path from profiles where id=auth.uid();
  end if;
  return new;
end $$;
drop trigger if exists efx_review_ins on site_reviews;
create trigger efx_review_ins before insert on site_reviews for each row execute function efx_trg_review();
-- Correctif : « payments violates foreign key constraint payments_plan_id_fkey »
-- La table des formules d'origine ne connaît pas les nouvelles formules (enseignant, établissement)
-- ni les paniers. Les formules sont désormais gérées dans plan_prices : on retire ces clés étrangères.
do $$ declare c record; begin
  for c in select conrelid::regclass as t, conname from pg_constraint
           where contype='f' and conrelid in ('payments'::regclass,'subscriptions'::regclass)
             and pg_get_constraintdef(oid) ilike '%(plan_id)%' loop
    execute format('alter table %s drop constraint %I', c.t, c.conname);
  end loop;
end $$;

-- =====================================================================
-- Paiement automatique CamPay (version 2) : la référence CamPay est rangée dans une table à part,
-- et la validation passe par la même voie que la validation manuelle de l'administrateur.
-- À exécuter une fois dans Supabase > SQL Editor (rejouable sans risque).
-- =====================================================================
create table if not exists payment_campay(
  payment_id bigint primary key,
  reference text unique,
  auto_error text,
  created_at timestamptz default now());
alter table payment_campay enable row level security;
drop policy if exists pcm_own on payment_campay;
create policy pcm_own on payment_campay for select
  using (exists(select 1 from payments p where p.id=payment_id and p.user_id=auth.uid()));

create or replace function efx_auto_approve(p_payment bigint, p_ref text) returns text
language plpgsql security definer set search_path=public as $$
declare p payments; adm uuid;
begin
  select * into p from payments where id=p_payment for update;
  if p.id is null then return 'not_found'; end if;
  if p.status<>'pending' then return p.status; end if;
  if not exists(select 1 from payment_campay where payment_id=p_payment and reference=p_ref) then return 'reference_mismatch'; end if;
  select user_id into adm from admins order by 1 limit 1;
  -- même validation que celle de l'administrateur
  perform set_config('request.jwt.claim.sub', adm::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub',adm,'role','authenticated')::text, true);
  if p.plan_id like 'cart-%' or p.plan_id like 'ens-%' or p.plan_id like 'etab-%' then
    perform approve_payment_v4(p.id);
  else
    perform approve_payment(p.id);
  end if;
  return 'approved';
end $$;

create or replace function efx_auto_reject(p_payment bigint) returns void
language plpgsql security definer set search_path=public as $$
declare adm uuid;
begin
  select user_id into adm from admins order by 1 limit 1;
  perform set_config('request.jwt.claim.sub', adm::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub',adm,'role','authenticated')::text, true);
  update payments set status='rejected' where id=p_payment and status='pending';
end $$;

-- Réservées au serveur (clé service_role)
revoke all on function efx_auto_approve(bigint, text) from public, anon, authenticated;
grant execute on function efx_auto_approve(bigint, text) to service_role;
revoke all on function efx_auto_reject(bigint) from public, anon, authenticated;
grant execute on function efx_auto_reject(bigint) to service_role;

-- =====================================================================
-- v4.6 : épreuves avec réponses en image et envoi final, anniversaires, assistant
-- =====================================================================

-- Épreuves : questions à réponse en image, énoncé de la question bonus, envoi des réponses
alter table exam_questions add column if not exists is_image boolean default false;
alter table exam_questions add column if not exists statement text;

create table if not exists exam_submissions(
  exam_id bigint references exams(id) on delete cascade,
  student_id uuid not null,
  submitted_at timestamptz default now(),
  primary key(exam_id, student_id));
alter table exam_submissions enable row level security;
drop policy if exists esub_sel on exam_submissions;
create policy esub_sel on exam_submissions for select using (
  student_id=auth.uid() or exists(select 1 from exams e where e.id=exam_id and efx_space_teacher(e.space_key)));

create or replace function efx_submit_answer(p_exam bigint, p_question bigint, p_body text) returns void
language plpgsql security definer set search_path=public as $$
declare e exams; qu exam_questions; mk makeup_requests; in_main boolean; in_make boolean;
begin
  select * into e from exams where id=p_exam;
  if e.id is null then raise exception 'Épreuve introuvable'; end if;
  if not efx_space_student(e.space_key) then raise exception 'Réservé aux élèves/étudiants de cet espace'; end if;
  select * into qu from exam_questions where id=p_question and exam_id=p_exam;
  if qu.id is null then raise exception 'Question inconnue'; end if;
  if exists(select 1 from exam_submissions where exam_id=p_exam and student_id=auth.uid()) then
    raise exception 'Vos réponses ont déjà été envoyées : elles ne sont plus modifiables'; end if;
  select * into mk from makeup_requests where exam_id=p_exam and student_id=auth.uid();
  in_main := now()>=e.opens_at and now()<=e.closes_at;
  in_make := mk.exam_id is not null and now()>=mk.opens_at and now()<=mk.closes_at;
  if not in_main and not in_make then raise exception 'La période de réponse est terminée'; end if;
  if coalesce(qu.is_image,false) and coalesce(p_body,'') !~ '^\[\[img:' then raise exception 'La question % attend une image', qu.num; end if;
  if not coalesce(qu.is_image,false) and coalesce(p_body,'') ~ '^\[\[img:' then raise exception 'La question % attend une réponse écrite', qu.num; end if;
  insert into exam_answers(exam_id,question_id,student_id,body,makeup) values(p_exam,p_question,auth.uid(),p_body,not in_main)
  on conflict(question_id,student_id) do update set body=excluded.body, updated_at=now();
end $$;

create or replace function efx_finalize_answers(p_exam bigint) returns void
language plpgsql security definer set search_path=public as $$
declare e exams; mk makeup_requests; in_main boolean; in_make boolean;
begin
  select * into e from exams where id=p_exam;
  if e.id is null or not efx_space_student(e.space_key) then raise exception 'Épreuve introuvable'; end if;
  select * into mk from makeup_requests where exam_id=p_exam and student_id=auth.uid();
  in_main := now()>=e.opens_at and now()<=e.closes_at;
  in_make := mk.exam_id is not null and now()>=mk.opens_at and now()<=mk.closes_at;
  if not in_main and not in_make then raise exception 'La période de réponse est terminée'; end if;
  if not exists(select 1 from exam_answers where exam_id=p_exam and student_id=auth.uid()) then
    raise exception 'Enregistrez au moins une réponse avant de les envoyer'; end if;
  insert into exam_submissions(exam_id,student_id) values(p_exam,auth.uid()) on conflict do nothing;
end $$;

create or replace function efx_grade(p_exam bigint, p_question bigint, p_student uuid, p_points numeric) returns void
language plpgsql security definer set search_path=public as $$
declare e exams; q exam_questions;
begin
  select * into e from exams where id=p_exam;
  if e.id is null or not efx_space_teacher(e.space_key) then raise exception 'Réservé à l''enseignant'; end if;
  select * into q from exam_questions where id=p_question and exam_id=p_exam;
  if q.id is null then raise exception 'Question inconnue'; end if;
  if not (now()>=e.closes_at or exists(select 1 from exam_submissions where exam_id=p_exam and student_id=p_student)) then
    raise exception 'Cette copie n''a pas encore été envoyée par l''élève'; end if;
  if p_points<0 or p_points>q.quota then raise exception 'Points entre 0 et % pour la question %', q.quota, q.num; end if;
  insert into exam_scores(exam_id,question_id,student_id,points) values(p_exam,p_question,p_student,p_points)
  on conflict(question_id,student_id) do update set points=excluded.points;
end $$;

-- Publication : les copies envoyées peuvent être publiées avant la fin du temps ; les autres à échéance
create or replace function efx_publish_exam(p_exam bigint) returns int
language plpgsql security definer set search_path=public as $$
declare e exams; s record; tot numeric; mk boolean; missing int; n int:=0; mr makeup_requests;
begin
  select * into e from exams where id=p_exam;
  if e.id is null or not efx_space_teacher(e.space_key) then raise exception 'Réservé à l''enseignant'; end if;
  for s in select distinct student_id from exam_answers where exam_id=p_exam loop
    if not exists(select 1 from exam_submissions where exam_id=p_exam and student_id=s.student_id) then
      if now()<e.closes_at then continue; end if;
      select * into mr from makeup_requests where exam_id=p_exam and student_id=s.student_id;
      if mr.exam_id is not null and now()<mr.closes_at then continue; end if;
    end if;
    select count(*) into missing from exam_questions q
      where q.exam_id=p_exam and not q.is_bonus
        and not exists(select 1 from exam_scores sc where sc.question_id=q.id and sc.student_id=s.student_id);
    if missing>0 then continue; end if;
    mk := not exists(select 1 from exam_answers a where a.exam_id=p_exam and a.student_id=s.student_id and not a.makeup);
    select coalesce(sum(sc.points),0) into tot from exam_scores sc join exam_questions q on q.id=sc.question_id
      where sc.exam_id=p_exam and sc.student_id=s.student_id and (not q.is_bonus or not mk);
    insert into exam_results(exam_id,student_id,total,is_makeup,is_auto) values(p_exam,s.student_id,least(20,tot),mk,false)
    on conflict(exam_id,student_id) do update set total=excluded.total,is_makeup=excluded.is_makeup,is_auto=false,published_at=now();
    n:=n+1;
  end loop;
  if now()>=e.closes_at then update exams set status='published' where id=p_exam; end if;
  return n;
end $$;

-- Images des réponses : dossier exams/ du bucket « group-media »
drop policy if exists efx_gm_exams_ins on storage.objects; drop policy if exists efx_gm_exams_sel on storage.objects;
create policy efx_gm_exams_ins on storage.objects for insert to authenticated
  with check (bucket_id='group-media' and name like 'exams/%');
create policy efx_gm_exams_sel on storage.objects for select to authenticated
  using (bucket_id='group-media' and name like 'exams/%');

-- Anniversaires : vœux de la plateforme, notification des camarades (membres de mêmes groupes), vœux entre membres
create table if not exists birthday_notified(
  subject uuid not null, recipient uuid not null, yr int not null, primary key(subject,recipient,yr));
alter table birthday_notified enable row level security;
create table if not exists birthday_wishes(
  sender uuid not null, recipient uuid not null, yr int not null, message text not null,
  created_at timestamptz default now(), primary key(sender,recipient,yr));
alter table birthday_wishes enable row level security;
drop policy if exists bw_sel on birthday_wishes;
create policy bw_sel on birthday_wishes for select using (sender=auth.uid() or recipient=auth.uid());

create or replace function efx_birthday_sync() returns int
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); adm uuid; n int:=0; r record; mine record; cy int:=extract(year from now())::int;
        td text:=to_char(timezone('Africa/Douala',now()),'MM-DD');
begin
  if me is null then return 0; end if;
  select user_id into adm from admins order by 1 limit 1;
  select id, full_name, birth_date into mine from profiles where id=me;
  if mine.birth_date is not null and to_char(mine.birth_date::date,'MM-DD')=td
     and not exists(select 1 from birthday_notified where subject=me and recipient=me and yr=cy) then
    insert into notifications(title,body,link,sender,user_id)
    values('🎂 Joyeux anniversaire '||coalesce(split_part(mine.full_name,' ',1),'')||' !',
           'Toute l''équipe d''EFX STUDYPLACE vous souhaite, '||coalesce(mine.full_name,'cher membre')||', un très joyeux anniversaire. Que cette nouvelle année de vie vous apporte santé, réussite et bonheur !',
           '#/anniversaires', adm, me);
    insert into birthday_notified values(me,me,cy); n:=n+1;
  end if;
  for r in
    select distinct p.id, p.full_name from profiles p
    join discussion_group_members g1 on g1.user_id=p.id
    join discussion_group_members g2 on g2.group_id=g1.group_id and g2.user_id=me
    where p.id<>me and p.birth_date is not null and to_char(p.birth_date::date,'MM-DD')=td
  loop
    if not exists(select 1 from birthday_notified where subject=r.id and recipient=me and yr=cy) then
      insert into notifications(title,body,link,sender,user_id)
      values('🎂 Anniversaire de '||coalesce(r.full_name,'un camarade'),
             'Aujourd''hui, c''est l''anniversaire de '||coalesce(r.full_name,'un camarade')||'. Envoyez-lui vos vœux !',
             '#/anniversaires', r.id, me);
      insert into birthday_notified values(r.id,me,cy); n:=n+1;
    end if;
  end loop;
  return n;
end $$;

create or replace function efx_birthdays_today()
returns table(user_id uuid, full_name text, avatar_path text, wished boolean)
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); cy int:=extract(year from now())::int; td text:=to_char(timezone('Africa/Douala',now()),'MM-DD');
begin
  if me is null then return; end if;
  return query
  select distinct p.id, p.full_name, p.avatar_path,
         exists(select 1 from birthday_wishes w where w.sender=me and w.recipient=p.id and w.yr=cy)
  from profiles p
  join discussion_group_members g1 on g1.user_id=p.id
  join discussion_group_members g2 on g2.group_id=g1.group_id and g2.user_id=me
  where p.id<>me and p.birth_date is not null and to_char(p.birth_date::date,'MM-DD')=td;
end $$;

create or replace function efx_send_wish(p_to uuid, p_msg text) returns void
language plpgsql security definer set search_path=public as $$
declare me uuid:=auth.uid(); cy int:=extract(year from now())::int; td text:=to_char(timezone('Africa/Douala',now()),'MM-DD'); nm text;
begin
  if me is null then raise exception 'Connexion requise'; end if;
  if length(trim(coalesce(p_msg,'')))<2 or length(p_msg)>400 then raise exception 'Message de 2 à 400 caractères'; end if;
  if not exists(select 1 from profiles where id=p_to and birth_date is not null and to_char(birth_date::date,'MM-DD')=td) then
    raise exception 'Ce n''est pas son anniversaire aujourd''hui'; end if;
  if not exists(select 1 from discussion_group_members a join discussion_group_members b on b.group_id=a.group_id
                where a.user_id=me and b.user_id=p_to) then raise exception 'Vous n''appartenez à aucun groupe commun'; end if;
  if exists(select 1 from birthday_wishes where sender=me and recipient=p_to and yr=cy) then raise exception 'Vous lui avez déjà envoyé vos vœux'; end if;
  select coalesce(full_name,'Un membre') into nm from profiles where id=me;
  insert into birthday_wishes(sender,recipient,yr,message) values(me,p_to,cy,trim(p_msg));
  insert into notifications(title,body,link,sender,user_id) values('🎁 Vœux de '||nm, trim(p_msg), '#/anniversaires', me, p_to);
end $$;

-- Assistant : connaissances validées par l'administrateur, questions sans réponse (anonymes), quota de recherche web
create table if not exists bot_knowledge(
  id bigserial primary key, question text not null, answer text not null, created_at timestamptz default now());
alter table bot_knowledge enable row level security;
drop policy if exists bk_read on bot_knowledge; drop policy if exists bk_admin on bot_knowledge;
create policy bk_read on bot_knowledge for select to authenticated using (true);
create policy bk_admin on bot_knowledge for all using (efx_is_admin()) with check (efx_is_admin());

create table if not exists bot_unanswered(
  id bigserial primary key, question text not null, created_at timestamptz default now());
alter table bot_unanswered enable row level security;
drop policy if exists bu_ins on bot_unanswered; drop policy if exists bu_admin on bot_unanswered;
create policy bu_ins on bot_unanswered for insert to authenticated with check (length(question)<=300);
create policy bu_admin on bot_unanswered for all using (efx_is_admin()) with check (efx_is_admin());

create table if not exists search_log(
  id bigserial primary key, user_id uuid not null, created_at timestamptz default now());
alter table search_log enable row level security;
