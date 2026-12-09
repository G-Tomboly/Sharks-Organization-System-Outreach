-- Sharks Outreach. Execute em um projeto NOVO. Não usa tabelas do SOS.
begin;
create table public.outreach_roles(user_id uuid primary key references auth.users(id) on delete cascade,role text not null check(role in ('admin','member')));
create table public.outreach_records(id uuid primary key,kind text not null check(kind in ('projects','actions','tasks','partners','media','budget','people','evidence','goals')),body jsonb not null check(jsonb_typeof(body)='object' and octet_length(body::text)<=30000),revision integer not null default 0,updated_at timestamptz not null default clock_timestamp(),archived_at timestamptz);
create table public.outreach_audit(id uuid primary key default gen_random_uuid(),record_id uuid,kind text not null,action text not null check(action in ('create','edit','archive','restore','role')),title text not null,actor_id uuid not null,actor text not null,at timestamptz not null default clock_timestamp(),reason text,before_data jsonb,after_data jsonb);
alter table public.outreach_roles enable row level security;
alter table public.outreach_records enable row level security;
alter table public.outreach_audit enable row level security;
revoke all on public.outreach_roles,public.outreach_records,public.outreach_audit from public,anon,authenticated;
create index outreach_audit_at on public.outreach_audit(at desc);
create index outreach_records_kind on public.outreach_records(kind);
create function public.outreach_role() returns text language sql stable security definer set search_path='' as $$ select r.role from public.outreach_roles r join auth.users u on u.id=r.user_id where r.user_id=auth.uid() and u.deleted_at is null and u.email_confirmed_at is not null and (u.banned_until is null or u.banned_until<now()) $$;
create function public.outreach_actor() returns text language sql stable security definer set search_path='' as $$ select coalesce(u.email,'Conta sem e-mail') from auth.users u where u.id=auth.uid() $$;
create function public.outreach_read() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare r text:=public.outreach_role();begin
 if auth.uid() is null or r is null then raise exception 'Conta sem autorização. Fale com a coordenação.' using errcode='42501';end if;
 return jsonb_build_object('role',r,'email',public.outreach_actor(),'records',coalesce((select jsonb_agg(to_jsonb(x) order by x.updated_at desc) from public.outreach_records x where x.archived_at is null or r='admin'),'[]'::jsonb),'audit',case when r='admin' then coalesce((select jsonb_agg(to_jsonb(a) order by a.at desc) from (select id,kind,action,title,actor,at,reason from public.outreach_audit order by at desc limit 200) a),'[]'::jsonb) else '[]'::jsonb end);
end;$$;
create function public.outreach_validate(p_kind text,p_body jsonb) returns void language plpgsql stable security definer set search_path='' as $$
declare allowed text[]; statuses text[]; k text; v jsonb; d date; n numeric; target_kind text;
begin
 if p_body is null or jsonb_typeof(p_body)<>'object' or octet_length(p_body::text)>30000 then raise exception 'Registro inválido.';end if;
 if coalesce(length(trim(p_body->>'title')),0) not between 1 and 300 then raise exception 'Informe o título.';end if;
 if coalesce(p_body->>'date','') !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Informe a data.';end if;d:=(p_body->>'date')::date;
 case p_kind
 when 'projects' then allowed:=array['owner','category','end','objective','target','notes','link'];statuses:=array['Planejado','Em andamento','Concluído','Pausado'];
 when 'actions' then allowed:=array['owner','project','end','place','category','reach','volunteers','hours','result','link'];statuses:=array['Planejado','Confirmado','Realizado','Cancelado'];
 when 'tasks' then allowed:=array['owner','project','priority','notes','block'];statuses:=array['A fazer','Em execução','Em revisão','Concluído'];
 when 'partners' then allowed:=array['owner','category','contact','email','next','notes','link'];statuses:=array['Mapeada','Contato iniciado','Em negociação','Ativa','Encerrada'];
 when 'media' then allowed:=array['owner','project','channel','reach','notes','link'];statuses:=array['Ideia','Em produção','Em revisão','Publicado'];
 when 'budget' then allowed:=array['owner','direction','project','amount','notes','link'];statuses:=array['Previsto','Confirmado','Realizado','Cancelado'];
 when 'people' then allowed:=array['category','notes'];statuses:=array['Ativo','Inativo'];
 when 'evidence' then allowed:=array['owner','project','action','category','link','notes'];statuses:=array['Rascunho','Em revisão','Validado'];
 when 'goals' then allowed:=array['owner','metric','end','target','notes'];statuses:=array['Ativa','Encerrada'];
 else raise exception 'Categoria inválida.';end case;
 if p_body->>'status' is null or not ((p_body->>'status')=any(statuses)) then raise exception 'Situação inválida.';end if;
 for k,v in select * from jsonb_each(p_body) loop
  if not (k=any(allowed||array['title','date','status'])) then raise exception 'Campo inválido: %',k;end if;
  if k=any(array['reach','volunteers','hours','amount','target']) then
   if jsonb_typeof(v)<>'number' then raise exception 'Valor numérico inválido.';end if;n:=(v#>>'{}')::numeric;
   if n<0 or n>100000000 or (k in ('reach','volunteers') and n<>trunc(n)) then raise exception 'Valor fora dos limites.';end if;
  else
   if jsonb_typeof(v)<>'string' or length(v#>>'{}')>4000 then raise exception 'Campo inválido.';end if;
   if k in ('date','end','next') then if (v#>>'{}') !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Data inválida.';end if;perform (v#>>'{}')::date;end if;
   if k='link' and (v#>>'{}') !~* '^https?://' then raise exception 'Link inválido.';end if;
   if k in ('owner','project','action') then target_kind:=case k when 'owner' then 'people' when 'project' then 'projects' else 'actions' end;if not exists(select 1 from public.outreach_records r where r.id=(v#>>'{}')::uuid and r.kind=target_kind) then raise exception 'Vínculo inválido.';end if;end if;
  end if;
 end loop;
 if p_body?'end' and (p_body->>'end')::date<d then raise exception 'Data final anterior à inicial.';end if;
 if p_kind='actions' and p_body->>'status'='Realizado' and d>(now() at time zone 'America/Sao_Paulo')::date then raise exception 'Ação futura não pode estar realizada.';end if;
 if p_kind='budget' and (not p_body?'amount' or coalesce(p_body->>'direction','') not in ('Receita','Despesa')) then raise exception 'Informe tipo e valor.';end if;
 if p_kind='evidence' and coalesce(p_body->>'link','')='' then raise exception 'Informe o link.';end if;
 if p_kind='goals' and (not p_body?'end' or coalesce((p_body->>'target')::numeric,0)<=0 or coalesce(p_body->>'metric','') not in ('Ações realizadas','Participações','Horas voluntárias','Parcerias ativas')) then raise exception 'Informe meta e indicador.';end if;
end;$$;
create function public.outreach_save(p_id uuid,p_kind text,p_body jsonb,p_revision integer) returns jsonb language plpgsql security definer set search_path='' as $$
declare r public.outreach_records%rowtype; old public.outreach_records%rowtype; actor text;begin
 if auth.uid() is null or public.outreach_role() is null then raise exception 'Acesso restrito.' using errcode='42501';end if;
 if p_id is null or p_revision is null then raise exception 'Registro inválido.';end if;perform public.outreach_validate(p_kind,p_body);actor:=public.outreach_actor();
 select * into old from public.outreach_records where id=p_id for update;
 if not found then if p_revision<>-1 then raise exception 'Registro não encontrado.';end if;insert into public.outreach_records(id,kind,body) values(p_id,p_kind,p_body) returning * into r;
 else if old.revision<>p_revision or old.archived_at is not null or old.kind<>p_kind then raise exception 'Registro alterado. Atualize a página antes de salvar.';end if;update public.outreach_records set body=p_body,revision=revision+1,updated_at=clock_timestamp() where id=p_id returning * into r;end if;
 insert into public.outreach_audit(record_id,kind,action,title,actor_id,actor,before_data,after_data) values(p_id,p_kind,case when old.id is null then 'create' else 'edit' end,p_body->>'title',auth.uid(),actor,to_jsonb(old),to_jsonb(r));return to_jsonb(r);
end;$$;
create function public.outreach_archive(p_id uuid,p_revision integer,p_restore boolean,p_reason text) returns void language plpgsql security definer set search_path='' as $$
declare old public.outreach_records%rowtype;r public.outreach_records%rowtype;begin
 if auth.uid() is null or public.outreach_role() is distinct from 'admin' then raise exception 'Somente administradores.' using errcode='42501';end if;
 if p_reason is null or length(trim(p_reason)) not between 5 and 500 or p_restore is null then raise exception 'Informe motivo válido.';end if;
 select * into old from public.outreach_records where id=p_id for update;if not found or old.revision is distinct from p_revision or (p_restore and old.archived_at is null) or (not p_restore and old.archived_at is not null) then raise exception 'Registro alterado.';end if;
 update public.outreach_records set archived_at=case when p_restore then null else clock_timestamp() end,revision=revision+1,updated_at=clock_timestamp() where id=p_id returning * into r;
 insert into public.outreach_audit(record_id,kind,action,title,actor_id,actor,reason,before_data,after_data) values(p_id,old.kind,case when p_restore then 'restore' else 'archive' end,old.body->>'title',auth.uid(),public.outreach_actor(),trim(p_reason),to_jsonb(old),to_jsonb(r));
end;$$;
create function public.outreach_accounts() returns jsonb language plpgsql stable security definer set search_path='' as $$begin
 if auth.uid() is null or public.outreach_role() is distinct from 'admin' then raise exception 'Acesso restrito.' using errcode='42501';end if;
 return coalesce((select jsonb_agg(jsonb_build_object('email',u.email,'role',r.role) order by u.email) from public.outreach_roles r join auth.users u on u.id=r.user_id where u.deleted_at is null),'[]'::jsonb);
end;$$;
create function public.outreach_set_role(p_email text,p_role text) returns void language plpgsql security definer set search_path='' as $$
declare target uuid;prev text;begin
 if auth.uid() is null or public.outreach_role() is distinct from 'admin' then raise exception 'Acesso restrito.' using errcode='42501';end if;
 if p_role is null or p_role not in ('admin','member','revoked') then raise exception 'Permissão inválida.';end if;
 perform pg_catalog.pg_advisory_xact_lock(919901);
 select id into target from auth.users where lower(email)=lower(trim(p_email)) and deleted_at is null and email_confirmed_at is not null;
 if target is null then raise exception 'Conta não cadastrada ou não confirmada no Supabase Auth.';end if;
 if target=auth.uid() then raise exception 'Não é permitido alterar a própria permissão.';end if;
 select role into prev from public.outreach_roles where user_id=target;
 if p_role='revoked' then delete from public.outreach_roles where user_id=target;else insert into public.outreach_roles(user_id,role) values(target,p_role) on conflict(user_id) do update set role=excluded.role;end if;
 insert into public.outreach_audit(kind,action,title,actor_id,actor,reason,before_data,after_data) values('access','role',p_email,auth.uid(),public.outreach_actor(),coalesce(prev,'Sem acesso')||' → '||p_role,jsonb_build_object('role',prev),jsonb_build_object('role',p_role));
end;$$;
revoke all on function public.outreach_role(),public.outreach_actor(),public.outreach_validate(text,jsonb),public.outreach_read(),public.outreach_save(uuid,text,jsonb,integer),public.outreach_archive(uuid,integer,boolean,text),public.outreach_accounts(),public.outreach_set_role(text,text) from public,anon,authenticated;
grant execute on function public.outreach_read(),public.outreach_save(uuid,text,jsonb,integer),public.outreach_archive(uuid,integer,boolean,text),public.outreach_accounts(),public.outreach_set_role(text,text) to authenticated;
notify pgrst,'reload schema';
commit;
