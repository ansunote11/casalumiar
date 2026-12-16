-- Segurança (RLS) — 2026-12-16
-- Antes: qualquer conta logada era tratada como dona da loja, e o cadastro de contas do Supabase
-- está aberto. Quem criasse uma conta conseguiria ler os pedidos (nome, telefone, endereço) e
-- mudar produtos. Agora só as contas listadas em "admins" têm acesso de dona.

create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table admins enable row level security;
-- ninguém lê nem altera a lista pela API; só pelo SQL do painel do Supabase
revoke all on admins from anon, authenticated;

insert into admins (user_id)
select id from auth.users where email in ('ansu.monteiro@gmail.com', 'casalumiar.pa@gmail.com')
on conflict do nothing;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid())
$$;
revoke all on function is_admin() from public;
grant execute on function is_admin() to anon, authenticated;

-- Produtos: o público vê só os ativos; a dona vê todos
drop policy if exists "public read products" on products;
create policy "public read products" on products for select using (active = true or is_admin());

drop policy if exists "admin categories" on categories;
create policy "admin categories" on categories for all to authenticated using (is_admin()) with check (is_admin());
drop policy if exists "admin products" on products;
create policy "admin products" on products for all to authenticated using (is_admin()) with check (is_admin());
drop policy if exists "admin orders" on orders;
create policy "admin orders" on orders for all to authenticated using (is_admin()) with check (is_admin());
drop policy if exists "admin reviews" on reviews;
create policy "admin reviews" on reviews for all to authenticated using (is_admin()) with check (is_admin());

-- Fotos: envio, troca e exclusão só pela dona
drop policy if exists "admin upload product photos" on storage.objects;
create policy "admin upload product photos" on storage.objects for insert to authenticated with check (bucket_id = 'produtos' and public.is_admin());
drop policy if exists "admin update product photos" on storage.objects;
create policy "admin update product photos" on storage.objects for update to authenticated using (bucket_id = 'produtos' and public.is_admin());
drop policy if exists "admin delete product photos" on storage.objects;
create policy "admin delete product photos" on storage.objects for delete to authenticated using (bucket_id = 'produtos' and public.is_admin());

-- Baixa/devolução de estoque: só a dona
create or replace function apply_stock(p_items jsonb, p_sign int) returns void
language plpgsql security definer set search_path = public as $$
declare it jsonb;
begin
  if not is_admin() then raise exception 'not authorized'; end if;
  for it in select * from jsonb_array_elements(p_items) loop
    update products
       set stock = greatest(0, stock - p_sign * (it->>'qty')::int)
     where id = (it->>'id')::uuid;
  end loop;
end $$;
