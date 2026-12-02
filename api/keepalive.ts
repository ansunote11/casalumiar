// Mantém o banco do Supabase ativo: o plano gratuito pausa o projeto depois de ~7 dias sem uso,
// e com o banco pausado o site perde categorias, produtos e preços.
// A Vercel chama esta rota todo dia (veja "crons" em vercel.json); ela só faz uma leitura leve.
export const config = { runtime: 'edge' }

const URL = process.env.VITE_SUPABASE_URL || 'https://upfxtwbyhbyzyhbplght.supabase.co'
const KEY = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_ZYuEREkayXieGUJFBGRaxw_GLDY2iDs'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })

export default async function handler() {
  const started = Date.now()
  try {
    const r = await fetch(`${URL}/rest/v1/categories?select=id&limit=1`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } })
    if (!r.ok) return json({ ok: false, supabase: r.status, ms: Date.now() - started }, 502)
    const rows = (await r.json()) as unknown[]
    return json({ ok: true, categorias: rows.length, ms: Date.now() - started })
  } catch (e) {
    // banco pausado ou fora do ar: o endereço deixa de resolver e o fetch falha
    return json({ ok: false, erro: e instanceof Error ? e.message : 'sem resposta do banco', ms: Date.now() - started }, 502)
  }
}
