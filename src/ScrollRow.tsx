import { useCallback, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { Icon } from './components'

/**
 * Fileira que rola para o lado (categorias, segmentos, sugestões) com uma seta de cada lado.
 * Cada seta só aparece quando há mais conteúdo naquela direção; arrastar e rolar com o dedo continuam valendo.
 */
export function ScrollRow({
  className = '',
  children,
  prevLabel = 'Ver anteriores',
  nextLabel = 'Ver próximos',
  ...rest
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode; prevLabel?: string; nextLabel?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const start = el.scrollLeft <= 2
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
    setEdge((cur) => (cur.start === start && cur.end === end ? cur : { start, end }))
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    for (const c of el.children) ro.observe(c)
    return () => ro.disconnect()
  }, [update, children])

  const go = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * Math.max(120, el.clientWidth * 0.7), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className={`scroll-row${edge.start ? '' : ' can-prev'}${edge.end ? '' : ' can-next'}`}>
      <div ref={ref} className={className} onScroll={update} {...rest}>
        {children}
      </div>
      {!edge.start && (
        <button type="button" className="row-arrow prev" onClick={() => go(-1)} aria-label={prevLabel}>
          <Icon name="arrow" />
        </button>
      )}
      {!edge.end && (
        <button type="button" className="row-arrow next" onClick={() => go(1)} aria-label={nextLabel}>
          <Icon name="arrow" />
        </button>
      )}
    </div>
  )
}
