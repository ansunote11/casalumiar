import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { INSTAGRAM, STORE_ADDRESS, STORE_CNPJ, STORE_LEGAL_NAME, STORE_NAME, WHATSAPP } from './lib/config'
import { getConsent, openConsent, setConsent } from './lib/track'

const phone = `(${WHATSAPP.slice(2, 4)}) ${WHATSAPP.slice(4, 5)} ${WHATSAPP.slice(5, 9)}-${WHATSAPP.slice(9)}`

/** Rodapé de todas as páginas do catálogo: quem é a loja, contato e as políticas. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Informações">
        <Link to="/sobre">Sobre e entregas</Link>
        <Link to="/trocas">Trocas e devoluções</Link>
        <Link to="/privacidade">Privacidade</Link>
        <button type="button" className="link-btn" onClick={openConsent}>
          Cookies
        </button>
      </nav>
      <p>
        <b>{STORE_LEGAL_NAME || STORE_NAME}</b>
        {STORE_CNPJ && <> · CNPJ {STORE_CNPJ}</>}
        {STORE_ADDRESS && <> · {STORE_ADDRESS}</>}
        <br />
        WhatsApp{' '}
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
          {phone}
        </a>{' '}
        ·{' '}
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
      </p>
      <p className="small">
        © {new Date().getFullYear()} {STORE_NAME}. Pedidos confirmados pelo WhatsApp.
      </p>
    </footer>
  )
}

/** Aviso de cookies: aparece na primeira visita e quando a pessoa toca em "Cookies". */
export function ConsentBanner() {
  const [open, setOpen] = useState(() => getConsent() === null)
  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('lumiar:consent-open', show)
    return () => window.removeEventListener('lumiar:consent-open', show)
  }, [])
  if (!open) return null
  const pick = (c: 'all' | 'essential') => {
    setConsent(c)
    setOpen(false)
  }
  return (
    <div className="consent-bar" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
      <p>
        Guardamos seu pedido no navegador para facilitar sua compra e, com seu aceite, analisamos como você nos conheceu para
        aprimorar sua experiência. Sem propagandas. <Link to="/privacidade">Saiba mais</Link>
      </p>
      <div>
        <button type="button" className="btn light" onClick={() => pick('essential')}>
          Só o necessário
        </button>
        <button type="button" className="btn dark" onClick={() => pick('all')}>
          Aceitar
        </button>
      </div>
    </div>
  )
}
