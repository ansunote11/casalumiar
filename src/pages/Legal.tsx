import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon, PageShade, TopBar } from '../components'
import { INSTAGRAM, LEGAL_UPDATED, STORE_ADDRESS, STORE_CNPJ, STORE_EMAIL, STORE_LEGAL_NAME, STORE_NAME, WHATSAPP } from '../lib/config'
import { openConsent } from '../lib/track'
import { pageMeta, useMeta } from '../lib/useMeta'

const phone = `(${WHATSAPP.slice(2, 4)}) ${WHATSAPP.slice(4, 5)} ${WHATSAPP.slice(5, 9)}-${WHATSAPP.slice(9)}`
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <TopBar wave="a" />
      <PageShade side="left" />
      <article className="page about legal">
        <h2 className="page-title">{title}</h2>
        <p className="small muted">Atualizado em {LEGAL_UPDATED}.</p>
        {children}
        <div className="about-cta">
          <a className="btn light" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Falar no WhatsApp
          </a>
          <Link className="btn dark" to="/produtos">
            Voltar ao catálogo
          </Link>
        </div>
      </article>
    </>
  )
}

const who = [STORE_LEGAL_NAME || STORE_NAME, STORE_CNPJ && `CNPJ ${STORE_CNPJ}`, STORE_ADDRESS].filter(Boolean).join(', ')

/** Política de Privacidade (LGPD): o que o catálogo coleta, por quê, onde fica e como pedir acesso ou exclusão. */
export function Privacy() {
  useMeta(pageMeta('/privacidade', 'Política de Privacidade — Casa Lumiar', 'Como a Casa Lumiar usa e protege os seus dados ao fazer um pedido pelo catálogo.'))
  return (
    <Shell title="Política de Privacidade">
      <p>
        Esta política explica como a {STORE_NAME} ({who}) cuida dos seus dados quando você usa o nosso catálogo e faz pedidos pelo
        WhatsApp, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>

      <h3>Quais dados coletamos</h3>
      <ul className="steps">
        <li>
          <b>Ao enviar um pedido:</b> nome, WhatsApp, forma de receber (entrega ou retirada), endereço com ponto de referência e CEP
          quando há entrega, forma de pagamento escolhida, observações e os produtos do pedido.
        </li>
        <li>
          <b>Avaliações por estrelas:</b> só a nota, sem nome nem contato.
        </li>
        <li>
          <b>Não coletamos</b> número de cartão, senha ou documentos. O pagamento é combinado pelo WhatsApp ou feito por link seguro.
        </li>
      </ul>

      <h3>Para que usamos</h3>
      <p>
        Só para atender o seu pedido: confirmar disponibilidade, frete, prazo e pagamento, fazer a entrega ou separar a retirada e
        falar com você sobre a compra. A base legal é a execução do pedido que você mesmo pediu (art. 7º, V, da LGPD). Não vendemos
        nem alugamos seus dados, e não mandamos propaganda sem você pedir.
      </p>

      <h3>Com quem compartilhamos</h3>
      <p>
        Com quem faz a entrega, apenas nome, endereço e telefone. Os pedidos ficam guardados no nosso sistema de gestão (Supabase,
        serviço de banco de dados em nuvem) e a conversa acontece no WhatsApp, que tem a sua própria política de privacidade.
      </p>

      <h3>Por quanto tempo guardamos</h3>
      <p>
        Pelo tempo necessário para atender e dar suporte à compra, e por até 5 anos para cumprir obrigações legais e de defesa do
        consumidor. Depois disso os dados são apagados.
      </p>

      <h3>Cookies e armazenamento no aparelho</h3>
      <p>Não usamos cookies de propaganda. O site guarda no seu próprio aparelho:</p>
      <ul className="steps">
        <li>
          <b>Necessários:</b> os itens do seu pedido, as notas que você já deu e a sua escolha no aviso de cookies.
        </li>
        <li>
          <b>Medição (só se você aceitar):</b> de qual campanha você chegou (por exemplo, um post do Instagram) e eventos simples
          como "adicionou ao pedido", sem nome, telefone ou endereço. Isso nos ajuda a saber quais divulgações funcionam.
        </li>
      </ul>
      <p>
        <button type="button" className="link-btn" onClick={openConsent}>
          Mudar minha escolha de cookies
        </button>
      </p>

      <h3>Seus direitos</h3>
      <p>
        Você pode pedir, a qualquer momento e sem custo, para ver, corrigir ou apagar os seus dados, saber com quem foram
        compartilhados ou retirar o consentimento da medição. É só chamar no WhatsApp {phone}
        {STORE_EMAIL ? ` ou escrever para ${STORE_EMAIL}` : ''}. Respondemos em até 15 dias.
      </p>
      <p>
        <a href={wa('Olá, Casa Lumiar! Quero falar sobre os meus dados (privacidade).')} target="_blank" rel="noopener noreferrer">
          Pedir pelo WhatsApp
        </a>
      </p>

      <h3>Mudanças nesta política</h3>
      <p>Quando mudarmos algo importante, a data no topo desta página é atualizada.</p>
    </Shell>
  )
}

const FAQ: [string, ReactNode][] = [
  [
    'Me arrependi da compra. Posso devolver?',
    <>
      Sim. Como a compra é feita a distância (catálogo e WhatsApp), você tem <b>7 dias a partir do recebimento</b> para desistir,
      sem precisar explicar o motivo (art. 49 do Código de Defesa do Consumidor). O produto deve voltar lacrado e sem uso, na
      embalagem original. Devolvemos o valor pago, incluindo o frete.
    </>,
  ],
  [
    'Abri o perfume e não gostei do cheiro. Posso trocar?',
    <>
      Por higiene e segurança, perfumes, body splash, home sprays e difusores abertos ou usados não podem ser trocados por gosto
      pessoal. Se tiver dúvida sobre a fragrância, pergunte no WhatsApp antes de comprar: descrevemos as notas e a fixação.
    </>,
  ],
  [
    'O produto chegou com defeito ou quebrado. E agora?',
    <>
      Avise pelo WhatsApp o quanto antes, com fotos do produto e da embalagem. Você tem até <b>30 dias</b> para reclamar de defeito
      (art. 26 do CDC). Trocamos o produto ou devolvemos o valor, como você preferir.
    </>,
  ],
  [
    'Recebi um produto diferente do que pedi.',
    <>Fale com a gente pelo WhatsApp com o código do pedido. Buscamos ou trocamos sem custo para você.</>,
  ],
  [
    'Como recebo o reembolso?',
    <>
      Pela mesma forma de pagamento: Pix devolvido para a sua chave, cartão estornado na fatura (o prazo depende da operadora) e
      dinheiro devolvido por Pix. Fazemos o reembolso em até 7 dias depois de recebermos o produto de volta.
    </>,
  ],
  [
    'Como peço troca ou devolução?',
    <>
      Mande no WhatsApp o código do pedido (começa com CL-), o produto e o motivo. Combinamos a coleta ou a entrega na loja, sem
      custo nos casos de arrependimento, defeito ou erro nosso.
    </>,
  ],
]

/** Trocas, devoluções e reembolso (com perguntas frequentes) e termos de uso do catálogo. */
export function Returns() {
  useMeta(
    pageMeta(
      '/trocas',
      'Trocas, devoluções e reembolso — Casa Lumiar',
      'Prazos e como pedir troca, devolução ou reembolso nas compras da Casa Lumiar: 7 dias para desistir, 30 dias para defeitos.',
    ),
  )
  return (
    <Shell title="Trocas, devoluções e reembolso">
      <p className="lead">Comprar com tranquilidade também faz parte da experiência.</p>
      <div className="faq">
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>

      <h3>Termos de uso do catálogo</h3>
      <ul className="steps">
        <li>
          O catálogo mostra produtos, preços e condições. O pedido enviado pelo WhatsApp é uma <b>solicitação</b>: ele só fica
          confirmado quando respondemos com disponibilidade, frete, prazo e forma de pagamento.
        </li>
        <li>Preços e estoque podem mudar sem aviso; vale o valor confirmado na conversa. Promoções valem enquanto durar o estoque.</li>
        <li>O frete mostrado é uma estimativa por região e é confirmado antes do pagamento.</li>
        <li>
          Fotos são ilustrativas e as cores podem variar conforme a tela. Nossos perfumes são inspirados em fragrâncias conhecidas e
          não têm relação com as marcas citadas, que pertencem aos seus donos.
        </li>
        <li>
          Os seus dados são tratados como explica a <Link to="/privacidade">Política de Privacidade</Link>.
        </li>
      </ul>
      <p className="small muted">
        Dúvidas? Fale com a gente no WhatsApp {phone} ou pelo{' '}
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        .
      </p>
    </Shell>
  )
}
