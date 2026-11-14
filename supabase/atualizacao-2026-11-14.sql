-- Casa Lumiar — atualização de 14/11/2026. Rode UMA vez no Supabase: SQL Editor > New query > colar > Run.
-- Pode rodar de novo sem problema (não duplica nada).
--   1) Pasta de fotos dos produtos (envio de foto pelo painel)
--   2) Segmento dentro da categoria + "Devocional" nas velas
--   3) Velas devocionais: foto da Aparecida e cadastro de Nazaré e São Miguel (ocultas)
--   4) Body splash com a descrição, notas, pirâmide e inspiração do perfume de mesmo nome

-- 1) Fotos dos produtos enviadas pelo painel (Storage > bucket "produtos")
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('produtos', 'produtos', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true;
drop policy if exists "public read product photos" on storage.objects;
create policy "public read product photos" on storage.objects for select using (bucket_id = 'produtos');
drop policy if exists "admin upload product photos" on storage.objects;
create policy "admin upload product photos" on storage.objects for insert to authenticated with check (bucket_id = 'produtos');
drop policy if exists "admin update product photos" on storage.objects;
create policy "admin update product photos" on storage.objects for update to authenticated using (bucket_id = 'produtos');
drop policy if exists "admin delete product photos" on storage.objects;
create policy "admin delete product photos" on storage.objects for delete to authenticated using (bucket_id = 'produtos');

-- 2) Segmento dentro da categoria
alter table products add column if not exists segment text not null default '';
update products set segment = 'Devocional' where category_id = 'velas' and name ilike 'Vela Devocional%';

-- 3) Velas devocionais
update products set image_url = 'produtos/vela-devocional-nossa-senhora-aparecida.jpg'
where sku = 'VDC001' and image_url is null;

-- Nazaré e São Miguel: mesmo preço e tamanho da Aparecida, ocultas e sem estoque até a loja definir
-- aroma, estoque e foto no painel.
insert into products (sku, name, description, notes, category_id, segment, price, pix_price, stock, image_url, featured, active, sizes, inspiration, pyramid)
select v.sku, v.name,
  'Vela devocional artesanal com imagem de ' || v.santo || ', produzida com parafina em gel e cera de coco, proporcionando uma apresentação delicada e acolhedora.' || chr(10) || chr(10) ||
  'Uma expressão de fé, devoção e carinho, ideal para momentos de oração, decoração e para presentear alguém especial.',
  '{}', 'velas', 'Devocional', 102.5, 84.66, 0, null, false, false,
  '[{"label": "160 g", "price": 102.5, "pix_price": 84.66}]'::jsonb, '', null
from (values
  ('VDC002', 'Vela Devocional Nossa Senhora de Nazaré', 'Nossa Senhora de Nazaré'),
  ('VDC003', 'Vela Devocional São Miguel Arcanjo', 'São Miguel Arcanjo')
) as v(sku, name, santo)
where not exists (select 1 from products x where x.sku = v.sku);

-- 4) Body splash: mesma descrição, notas, pirâmide e inspiração do perfume de mesmo nome
update products b
set description = p.description, notes = p.notes, pyramid = p.pyramid, inspiration = p.inspiration
from products p
where b.category_id = 'body-splash'
  and p.category_id in ('perfumes-femininos', 'perfumes-masculinos')
  and p.name = regexp_replace(b.name, '^Body Splash\s+', '');
