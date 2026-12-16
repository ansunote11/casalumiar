import type { Category, Product } from '../types'
import { seedPerfumes } from './perfumes'

export const seedCategories: Category[] = [
  { id: 'perfumes-femininos', name: 'Perfumes Femininos', icon: '', sort: 1 },
  { id: 'perfumes-masculinos', name: 'Perfumes Masculinos', icon: '', sort: 2 },
  { id: 'body-splash', name: 'Body Splash', icon: '', sort: 3 },
  { id: 'velas', name: 'Velas', icon: '', sort: 4 },
  { id: 'home-spray', name: 'Home Spray', icon: '', sort: 5 },
  { id: 'difusores', name: 'Difusores', icon: '', sort: 6 },
  { id: 'kits', name: 'Kits', icon: '', sort: 7 },
]

// Fragrâncias do documento de identidade. Preços de Home Spray/Difusor/Kit são provisórios.
const frag: [string, string[], string][] = [
  ['Clarear', ['Chá branco'], 'Leve e limpo, como lençol recém-lavado.'],
  ['Conforto de Criança', ['Jasmim', 'Rosa', 'Ylang Ylang'], 'Floral macio que lembra colo e cuidado.'],
  ['Amazônia Viva', ['Cupuaçu', 'Guaraná'], 'Frutas amazônicas, energia e frescor tropical.'],
  ['Delícia de Morango', ['Morango', 'Iogurte'], 'Doce cremoso e irresistível.'],
  ['Explosão Tropical', ['Laranja sanguínea', 'Mandarina verde', 'Framboesa'], 'Cítrico vibrante com fundo frutado.'],
  ['Império Oriental', ['Canela', 'Tomilho', 'Lavanda', 'Rosa', 'Menta', 'Musk', 'Patchouli', 'Madeira de guaiaco'], 'Especiado e envolvente, de presença marcante.'],
  ['Charme & Aroma', ['Folha de abacaxi', 'Notas florais', 'Âmbar cristal'], 'Frutal elegante com toque âmbar.'],
  ['Doce Dourado', ['Vanilla'], 'Baunilha quente e acolhedora.'],
  ['Doce Lar', ['Notas doces', 'Baunilha', 'Musk', 'Peônia', 'Âmbar'], 'O cheiro de casa cuidada.'],
  ['Aura Rosé', ['Abacaxi', 'Ylang Ylang', 'Patchouli'], 'Tropical sofisticado.'],
  ['Limão Siciliano', ['Limão siciliano'], 'Cítrico fresco e revigorante.'],
  ['Morango com Champanhe', ['Morango', 'Champanhe'], 'Festivo, doce e borbulhante.'],
  ['Orquídea Negra', ['Orquídea'], 'Floral profundo e misterioso.'],
  ['Maracujá Azedo', ['Maracujá'], 'Azedinho tropical e alegre.'],
  ['Lavanda Âmbar', ['Lavanda', 'Âmbar'], 'Relaxante com fundo quente.'],
  ['Bosque Boreal', ['Campanula', 'Lítsea cubeba', 'Eucalipto globulus', 'Cedro', 'Almíscar'], 'Floresta fria: verde, amadeirado e limpo.'],
]

// Fotos reais dos produtos (public/produtos/)
const PHOTOS: Record<string, string> = {
  'Vela Lavanda Âmbar': 'produtos/vela-lavanda-ambar.jpg',
  'Difusor Conforto de Criança': 'produtos/difusor-conforto-de-crianca.jpg',
  // fotos das velas (files/promo/velas)
  'Vela Conforto de Criança': 'produtos/vela-conforto-de-crianca.jpg',
  'Vela Limão Siciliano': 'produtos/vela-limao-siciliano.jpg',
  'Vela Morango com Champanhe': 'produtos/vela-morango-com-champanhe.jpg',
  'Vela Orquídea Negra': 'produtos/vela-orquidea-negra.jpg',
  'Vela Maracujá Azedo': 'produtos/vela-maracuja-azedo.jpg',
  'Vela Bosque Boreal': 'produtos/vela-bosque-boreal.jpg',
  // fotos dos difusores (files/promo/difusores)
  'Difusor Clarear': 'produtos/difusor-clarear.jpg',
  'Difusor Amazônia Viva': 'produtos/difusor-amazonia-viva.jpg',
  'Difusor Delícia de Morango': 'produtos/difusor-delicia-de-morango.jpg',
  'Difusor Explosão Tropical': 'produtos/difusor-explosao-tropical.jpg',
  'Difusor Império Oriental': 'produtos/difusor-imperio-oriental.jpg',
  'Difusor Charme & Aroma': 'produtos/difusor-charme-e-aroma.jpg',
  'Difusor Doce Dourado': 'produtos/difusor-doce-dourado.jpg',
  'Difusor Doce Lar': 'produtos/difusor-doce-lar.jpg',
  'Difusor Aura Rosé': 'produtos/difusor-aura-rose.jpg',
}
// Difusores que existem além da regra geral (i % 3)
const EXTRA_DIFUSORES = ['Conforto de Criança', 'Amazônia Viva', 'Explosão Tropical', 'Império Oriental', 'Doce Dourado', 'Doce Lar']

const aromas: Product[] = frag.flatMap(([name, notes, description], i) => {
  const base = { notes, description, image_url: null, active: true, segment: '', sizes: [], inspiration: '', pyramid: null }
  const list: Product[] = [
    { ...base, id: `vela-${i}`, sku: `VEL-${String(i + 1).padStart(3, '0')}`, name: `Vela ${name}`, category_id: 'velas', price: 62.5, pix_price: 50, stock: 12, featured: false },
  ]
  if (i % 2 === 0)
    list.push({ ...base, id: `spray-${i}`, sku: `SPR-${String(i + 1).padStart(3, '0')}`, name: `Home Spray ${name}`, category_id: 'home-spray', price: 39.9, pix_price: 35, stock: 8, featured: false })
  if (i % 3 === 0 || EXTRA_DIFUSORES.includes(name))
    list.push({ ...base, id: `dif-${i}`, sku: `DIF-${String(i + 1).padStart(3, '0')}`, name: `Difusor ${name}`, category_id: 'difusores', price: 62.5, pix_price: 50, stock: 6, featured: false })
  return list.map((p) => (PHOTOS[p.name] ? { ...p, image_url: PHOTOS[p.name] } : p))
})

// Destaques iniciais (Escolhas que encantam): os produtos com foto real. A loja muda no painel.
const FEATURED = ['Rosa Majestade', 'Magnata', 'Vela Lavanda Âmbar', 'Difusor Conforto de Criança']

// Body splash: ocultos até a loja definir preço e estoque no painel. Notas vêm do perfume de mesmo nome.
const bodySplash: Product[] = (['Império Rubi', 'Deusa Dourada'] as const).map((name, i) => {
  const perfume = seedPerfumes.find((p) => p.name === name)!
  const slug = name === 'Império Rubi' ? 'imperio-rubi' : 'deusa-dourada'
  return { ...perfume, id: `bsp-${i}`, sku: `BSP-00${i + 1}`, name: `Body Splash ${name}`, category_id: 'body-splash', price: 0, pix_price: null, stock: 0, sizes: [], image_url: `produtos/body-splash-${slug}.jpg`, active: false }
})

// Velas devocionais (segmento "Devocional" dentro de Velas). O aroma de Nazaré e São Miguel ainda será
// definido pela loja no painel.
const DEVOCIONAL_DESC = (santo: string, aroma: string) =>
  `Vela devocional artesanal com imagem de ${santo}, produzida com parafina em gel e cera de coco, proporcionando uma apresentação delicada e acolhedora.${aroma}\n\nUma expressão de fé, devoção e carinho, ideal para momentos de oração, decoração e para presentear alguém especial.`
const devocionais: Product[] = [
  { sku: 'VDC001', name: 'Vela Devocional Nossa Senhora de Aparecida', santo: 'Nossa Senhora Aparecida', notes: ['Champagne', 'Morango'], aroma: ' Aromatizada com a sofisticada fragrância de Morango com Champagne, une espiritualidade, beleza e perfumação em uma peça especial.', image_url: 'produtos/vela-devocional-nossa-senhora-aparecida.jpg', stock: 3, active: true },
  { sku: 'VDC002', name: 'Vela Devocional Nossa Senhora de Nazaré', santo: 'Nossa Senhora de Nazaré', notes: [], aroma: '', image_url: 'produtos/vela-devocional-nossa-senhora-de-nazare.jpg', stock: 3, active: true },
  { sku: 'VDC003', name: 'Vela Devocional São Miguel Arcanjo', santo: 'São Miguel Arcanjo', notes: [], aroma: '', image_url: 'produtos/vela-devocional-sao-miguel-arcanjo.jpg', stock: 3, active: true },
].map(({ santo, aroma, ...v }, i) => ({
  ...v,
  id: `vdc-${i}`,
  description: DEVOCIONAL_DESC(santo, aroma),
  category_id: 'velas',
  segment: 'Devocional',
  price: 102.5,
  pix_price: 84.66,
  sizes: [{ label: '160 g', price: 102.5, pix_price: 84.66 }],
  featured: false,
  inspiration: '',
  pyramid: null,
}))

// Áureo Parfum (lançamento de Natal): unissex, aparece nas duas categorias de perfume (segmento "Unissex").
const aureo: Product = {
  id: "perfume-aureo",
  sku: "PUN-001",
  name: "Áureo",
  description: "Uma fragrância unissex, sofisticada e luminosa, para usar aonde você quiser: no dia a dia, no trabalho, no happy hour ou numa festa elegante. Perfil olfativo: Floral, Cítrico, Amadeirado.",
  inspiration: "Vibrato, de Sospiro",
  notes: ["Floral", "Cítrico", "Amadeirado"],
  pyramid: null,
  category_id: "perfumes-femininos",
  segment: "Unissex",
  price: 209.15,
  pix_price: 177.78,
  sizes: [{ label: "100 mL", price: 209.15, pix_price: 177.78 }],
  stock: 5,
  image_url: "produtos/perfume-aureo.jpg",
  featured: false,
  active: true,
}

export const seedProducts: Product[] = [aureo, ...seedPerfumes, ...aromas, ...bodySplash, ...devocionais].map((p) => ({ ...p, segment: p.segment ?? '', featured: FEATURED.includes(p.name) }))

// Muda quando a lista inicial muda, para o modo demonstração recarregar os produtos.
export const SEED_VERSION = 12
