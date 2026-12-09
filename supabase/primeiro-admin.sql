-- Crie a conta no Authentication > Users, confirme o e-mail e troque o valor abaixo.
-- Execute no SQL Editor do projeto NOVO de Outreach, depois de schema.sql.
do $$
declare target uuid;begin
 select id into target from auth.users where lower(email)=lower('SEU-EMAIL@EXEMPLO.COM') and email_confirmed_at is not null and deleted_at is null;
 if target is null then raise exception 'Crie e confirme primeiro a conta no Auth; altere o e-mail no SQL.';end if;
 insert into public.outreach_roles(user_id,role) values(target,'admin') on conflict(user_id) do update set role='admin';
end;$$;
