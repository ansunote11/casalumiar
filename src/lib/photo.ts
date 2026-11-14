// Prepara a foto escolhida no painel antes de enviar: corrige a rotação do celular, reduz o tamanho
// e converte para JPEG. Gera duas versões, como as fotos de public/produtos:
//  - `card`: a do catálogo e da página do produto (lado maior até 1000 px)
//  - `full`: a foto ampliada do visualizador (lado maior até 1800 px), salva como `<nome>-inteira.jpg`

export type PreparedPhoto = { card: Blob; full: Blob }

const MAX_BYTES = 25 * 1024 * 1024

async function decode(file: File): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    throw new Error('Não consegui abrir esta imagem. Use uma foto em JPG, PNG ou WEBP.')
  }
}

function toJpeg(img: ImageBitmap, maxSide: number, quality: number): Promise<Blob> {
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
  const w = Math.round(img.width * scale)
  const h = Math.round(img.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  // fundo creme: PNG com transparência não vira preto no JPEG
  ctx.fillStyle = '#f5efe3'
  ctx.fillRect(0, 0, w, h)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, 0, 0, w, h)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Não consegui preparar a foto.'))), 'image/jpeg', quality),
  )
}

export async function preparePhoto(file: File): Promise<PreparedPhoto> {
  if (!file.type.startsWith('image/')) throw new Error('Escolha um arquivo de imagem.')
  if (file.size > MAX_BYTES) throw new Error('Foto muito grande (máximo de 25 MB).')
  const img = await decode(file)
  try {
    return { card: await toJpeg(img, 1000, 0.85), full: await toJpeg(img, 1800, 0.88) }
  } finally {
    img.close()
  }
}

/** Nome de arquivo a partir do nome do produto: "Deusa Dourada" → "deusa-dourada-lx3k9a". */
export function photoSlug(name: string) {
  const base = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50)
  return `${base || 'produto'}-${Date.now().toString(36)}`
}

export const blobToDataUrl = (b: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result as string)
    r.onerror = () => reject(new Error('Não consegui ler a foto.'))
    r.readAsDataURL(b)
  })
