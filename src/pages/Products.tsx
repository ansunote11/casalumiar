import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import { inCategory } from '../lib/category'
import { useCart } from '../lib/cart'
import { CartBar, Icon, PageShade, Price, Stars, Thumb, TopBar, comingSoon } from '../components'
import { ScrollRow } from '../ScrollRow'
import { productPath } from '../lib/seo'
import { track } from '../lib/track'
import { pageMeta, useMeta } from '../lib/useMeta'
import type { Category, Product, Ratings } from '../types'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [cats, setCats] = useState<Category[]>([])
  const [prods, setProds] = useState<Product[]>([])
  const [q, setQ] = useState(params.get('q') ?? '')
  const { add } = useCart()
  const cat = params.get('cat') ?? ''
  const seg = params.get('seg') ?? ''
  const urlQ = params.get('q') ?? ''
  // uma busca nova vinda de um link (ex.: banner) substitui o que estava digitado
  useEffect(() => setQ(urlQ), [urlQ])

  const [ratings, setRatings] = useState<Ratings>({})

  useEffect(() => {
    void api.categories().then(setCats)
    void api.products().then(setProds)
    void api.ratings().then(setRatings)
  }, [])

  const list = useMemo(() => {
    const t = q.trim().toLowerCase()
    return prods.filter(
      (p) => (!cat || inCategory(p, cat)) && (!seg || p.segment === seg) && (!t || [p.name, p.sku, p.description, ...p.notes].join(' ').toLowerCase().includes(t)),
    )
  }, [prods, cat, seg, q])
  // segmentos da categoria aberta (ex.: Velas → Devocional); só aparecem quando existem
  const segments = useMemo(() => (cat ? [...new Set(prods.filter((p) => inCategory(p, cat) && p.segment).map((p) => p.segment))].sort() : []), [prods, cat])

  const pick = (id: string) => setParams(id ? { cat: id } : {})
  const pickSeg = (s: string) => setParams(s ? { cat, seg: s } : { cat })
  const current = cats.find((c) => c.id === cat)
  // só o catálogo completo é indexado; filtros e buscas ficam de fora (noindex)
  useMeta(pageMeta('/produtos', `${seg ? seg + ' — ' : ''}${current?.name ?? 'Catálogo'} — Casa Lumiar`, undefined, !!(cat || urlQ)))

  return (
    <>
      <TopBar wave="a" />
      <PageShade side="right" />
      <div className="page has-cartbar">
        <h2 className="page-title">{current?.name ?? 'Catálogo'}{seg && <span className="title-seg"> · {seg}</span>}</h2>
        <p className="page-sub">{list.length} {list.length === 1 ? 'produto' : 'produtos'} · peça pelo WhatsApp</p>
        <label className="search-box">
          <Icon name="search" />
          <input type="search" aria-label="Buscar" placeholder="Buscar aroma, nota, produto…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <ScrollRow className="chips" role="group" aria-label="Categorias" prevLabel="Categorias anteriores" nextLabel="Mais categorias">
          <button className={!cat ? 'on' : ''} aria-pressed={!cat} onClick={() => pick('')}>
            Todos
          </button>
          {cats.map((c) => (
            <button key={c.id} className={cat === c.id ? 'on' : ''} aria-pressed={cat === c.id} onClick={() => pick(c.id)}>
              {c.name}
            </button>
          ))}
        </ScrollRow>
        {segments.length > 0 && (
          <ScrollRow className="chips sub" role="group" aria-label={`Segmentos de ${current?.name ?? 'categoria'}`}>
            <button className={!seg ? 'on' : ''} aria-pressed={!seg} onClick={() => pickSeg('')}>
              Todas
            </button>
            {segments.map((s) => (
              <button key={s} className={seg === s ? 'on' : ''} aria-pressed={seg === s} onClick={() => pickSeg(s)}>
                {s}
              </button>
            ))}
          </ScrollRow>
        )}

        {list.length === 0 && <p className="muted center">Nenhum produto encontrado.</p>}
        <div className="grid">
          {list.map((p) => (
            <article key={p.id} className="card">
              <Link to={productPath(p)}>
                {p.featured && <span className="tag">Destaque</span>}
                <Thumb p={p} />
                <h4>{p.name}</h4>
                <Stars rating={ratings[p.id]} small />
                <p className="notes">{p.notes.slice(0, 3).join(' · ')}</p>
              </Link>
              <div className="card-foot">
                <Price p={p} />
                <button className="round" disabled={p.stock <= 0} onClick={() => {
                    add(p)
                    track('add_to_cart', { produto: p.name, quantidade: 1 })
                  }} aria-label={`Adicionar ${p.name} ao pedido`}>
                  <Icon name="plus" />
                </button>
              </div>
              {p.stock <= 0 && <div className="sold">{comingSoon(p) ? 'Em breve' : 'Esgotado'}</div>}
            </article>
          ))}
        </div>
      </div>
      <CartBar />
    </>
  )
}
