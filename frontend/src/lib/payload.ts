import { SITE_IMAGES } from '@/data/images'

export interface BlogCategory {
  id: string | number
  name: string
  slug: string
  description?: string
}

export interface LexicalNode {
  type?: string
  tag?: string
  text?: string
  format?: number | string
  listType?: 'bullet' | 'number'
  url?: string
  children?: LexicalNode[]
}

export interface LexicalRichText {
  root?: {
    children?: LexicalNode[]
  }
}

export interface RichTextBlockData {
  id?: string
  blockType: 'richText'
  content?: LexicalRichText
}

export interface ImageTextBlockData {
  id?: string
  blockType: 'imageText'
  title?: string
  text?: string
  image?: { url?: string; alt?: string } | string | null
  imageUrl?: string
  imagePosition?: 'left' | 'right'
}

export interface CtaBlockData {
  id?: string
  blockType: 'cta'
  eyebrow?: string
  title?: string
  description?: string
  buttonLabel?: string
  buttonUrl?: string
  theme?: 'dark' | 'light'
}

export interface FeaturesBlockData {
  id?: string
  blockType: 'features'
  title?: string
  items?: Array<{ id?: string; title?: string; description?: string }>
}

export interface FaqBlockData {
  id?: string
  blockType: 'faq'
  title?: string
  items?: Array<{ id?: string; question?: string; answer?: string }>
}

export type PostBlock =
  | RichTextBlockData
  | ImageTextBlockData
  | CtaBlockData
  | FeaturesBlockData
  | FaqBlockData

export interface BlogPost {
  id: string | number
  title: string
  slug: string
  excerpt: string
  publishedAt: string
  authorName?: string
  readingTime?: number
  featured?: boolean
  category?: BlogCategory | null
  coverImage?: string
  layout?: PostBlock[]
  content?: LexicalRichText
}

export const PAYLOAD_URL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL?.replace(/\/$/, '') || 'http://localhost:3001'

function getServerPayloadUrl(): string {
  const env = process.env
  const raw =
    env['PAYLOAD_INTERNAL_URL'] ||
    env['PAYLOAD_URL'] ||
    env['NEXT_PUBLIC_PAYLOAD_URL'] ||
    PAYLOAD_URL
  return raw.replace(/\/$/, '')
}

function makeFallbackLexical(blocks: Array<{ type: 'h2' | 'p'; text: string }>): LexicalRichText {
  return {
    root: {
      children: blocks.map((b) =>
        b.type === 'h2'
          ? { type: 'heading', tag: 'h2', children: [{ type: 'text', text: b.text }] }
          : { type: 'paragraph', children: [{ type: 'text', text: b.text }] },
      ),
    },
  }
}

export const FALLBACK_POSTS: BlogPost[] = [
  {
    id: 'fallback-1',
    title: 'Cinta rígida a la medida: cómo elegir el ancho ideal de 5 mm a 5 cm',
    slug: 'cinta-rigida-a-la-medida-como-elegir-ancho-ideal',
    excerpt:
      'Guía práctica para definir el ancho, tejido y material adecuado según el uso en confección, calzado, industria automotriz o sector quirúrgico.',
    publishedAt: '2026-03-10T12:00:00.000Z',
    authorName: 'Equipo Técnico Cintas Malena',
    readingTime: 4,
    featured: true,
    category: {
      id: 'cat-1',
      name: 'Fabricación a la Medida',
      slug: 'fabricacion-a-la-medida',
    },
    coverImage: SITE_IMAGES.redSpool,
    layout: [
      {
        blockType: 'richText',
        content: makeFallbackLexical([
          {
            type: 'p',
            text: 'En Cintas Malena S.A. de C.V. fabricamos cintas rígidas tejidas en medidas que van desde los 5 mm hasta los 5 cm de ancho. Seleccionar el ancho correcto influye directamente en la resistencia, el costo y la estética del producto terminado.',
          },
        ]),
      },
      {
        blockType: 'features',
        title: 'Rangos de ancho más solicitados',
        items: [
          {
            title: '5 mm a 15 mm',
            description:
              'Ideales para tapacosturas, cintas para hombros, jaretas, compresas y cinta umbilical.',
          },
          {
            title: '20 mm a 35 mm',
            description:
              'Recomendados para mochilas, jaladeras, fajas, cabestrillos y confección deportiva.',
          },
          {
            title: '38 mm a 5 cm',
            description:
              'Máximo soporte para maletas, cinturones, asientos automotrices y maquinaria textil.',
          },
        ],
      },
      {
        blockType: 'cta',
        eyebrow: 'FABRICACIÓN DIRECTA EN PUEBLA',
        title: '¿Necesitas un ancho o color especial?',
        description:
          'Desarrollamos cintas rígidas a la medida en poliéster, algodón y polipropileno con envíos a toda la República Mexicana.',
        buttonLabel: 'Cotizar proyecto',
        buttonUrl: '/contacto',
        theme: 'dark',
      },
    ],
  },
  {
    id: 'fallback-2',
    title: 'Poliéster, algodón o polipropileno: cómo elegir la cinta rígida ideal',
    slug: 'poliester-algodon-o-polipropileno-como-elegir-cinta-rigida',
    excerpt:
      'Comparamos resistencia a la tracción, tacto, absorción y durabilidad de los tres materiales más solicitados en medidas desde 5 mm hasta 5 cm de ancho.',
    publishedAt: '2026-02-24T12:00:00.000Z',
    authorName: 'Ingeniería Textil · Puebla',
    readingTime: 5,
    featured: false,
    category: {
      id: 'cat-2',
      name: 'Guías Técnicas',
      slug: 'guias-tecnicas',
    },
    coverImage: SITE_IMAGES.workshopSpools,
    layout: [
      {
        blockType: 'richText',
        content: makeFallbackLexical([
          {
            type: 'p',
            text: 'Elegir la fibra correcta determina el desempeño mecánico y estético de tu producto. En Cintas Malena fabricamos cintas rígidas a la medida desde 5 mm hasta 5 cm de ancho en poliéster, algodón y polipropileno.',
          },
          {
            type: 'h2',
            text: 'Poliéster: alta resistencia y estabilidad dimensional',
          },
          {
            type: 'p',
            text: 'El poliéster destaca por su excelente resistencia a la abrasión, baja deformación bajo tensión y retención de color. Es ideal para cintas tapacosturas, mochilas, calzado y aplicaciones automotrices.',
          },
        ]),
      },
      {
        blockType: 'imageText',
        title: 'Algodón y polipropileno según tu industria',
        text: 'El algodón es el favorito en confección de prendas, compresas, cintas umbilicales y ropa quirúrgica donde la suavidad es prioridad. Por su parte, el polipropileno es ligero, resistente a la humedad y brilla en bolsas, maletas, loncheras y jaladeras.',
        imageUrl: SITE_IMAGES.rainbowWebbing,
        imagePosition: 'right',
      },
    ],
  },
  {
    id: 'fallback-3',
    title: 'Cabeteado profesional: el detalle que eleva cordones, agujetas y prendas deportivas',
    slug: 'cabeteado-profesional-puntas-de-acetato-cordones-agujetas',
    excerpt:
      'Conoce cómo la colocación de puntas de acetato evita el deshilachado, acelera el ensamble en línea y mejora el acabado de pants, sudaderas, bolsas y calzado.',
    publishedAt: '2026-02-05T12:00:00.000Z',
    authorName: 'Equipo Cintas Malena',
    readingTime: 3,
    featured: false,
    category: {
      id: 'cat-3',
      name: 'Industria y Procesos',
      slug: 'industria-y-procesos',
    },
    coverImage: SITE_IMAGES.cabeteadoLaces,
    layout: [
      {
        blockType: 'richText',
        content: makeFallbackLexical([
          {
            type: 'p',
            text: 'Un cordón o agujeta sin un terminado limpio pierde durabilidad desde el primer lavado. El servicio de cabeteado consiste en aplicar puntas de acetato con precisión industrial sobre cintas, jaretas y cordones planos o redondos.',
          },
        ]),
      },
      {
        blockType: 'faq',
        title: 'Preguntas frecuentes sobre cabeteado',
        items: [
          {
            question: '¿Sobre qué productos se puede aplicar el cabeteado?',
            answer:
              'Aplicamos puntas de acetato en agujetas planas y redondas, jaretas para pants, cordones de sudaderas, bolsas y cintas textiles.',
          },
          {
            question: '¿Pueden fabricar el cordón y entregarlo ya cortado y cabeteado?',
            answer:
              'Sí, fabricamos el cordón o cinta en el material y color que necesites y lo entregamos cortado a la medida exacta con puntas de acetato.',
          },
        ],
      },
    ],
  },
]

export function resolveMediaUrl(
  media: unknown,
  fallbackUrl?: string,
): string | undefined {
  const legacyImageMap: Record<string, string> = {
    '/images/hero-ribbons.jpg': SITE_IMAGES.redSpool,
    '/images/spools-industrial.jpg': SITE_IMAGES.workshopSpools,
    '/images/cabeteado-detail.jpg': SITE_IMAGES.cabeteadoLaces,
  }

  if (media && typeof media === 'object' && 'url' in media) {
    const url = (media as { url?: string }).url
    if (url) {
      if (url.startsWith('http')) return url
      if (url.startsWith('/api/')) return `/api/cms/${url.slice('/api/'.length)}`
      return `${PAYLOAD_URL}${url}`
    }
  }

  if (typeof fallbackUrl === 'string' && fallbackUrl.trim()) {
    return legacyImageMap[fallbackUrl] ?? fallbackUrl
  }

  return undefined
}

export function normalizePost(doc: Record<string, unknown>): BlogPost {
  const coverImage =
    resolveMediaUrl(doc.coverImage, doc.coverImageUrl as string | undefined) ||
    SITE_IMAGES.workshopSpools

  const rawCategory = doc.category as BlogCategory | null | undefined
  const category =
    rawCategory && typeof rawCategory === 'object' && 'name' in rawCategory
      ? rawCategory
      : null

  const layout = Array.isArray(doc.layout) ? (doc.layout as PostBlock[]) : []

  return {
    id: (doc.id as string | number) ?? '',
    title: String(doc.title ?? ''),
    slug: String(doc.slug ?? ''),
    excerpt: String(doc.excerpt ?? ''),
    publishedAt: String(doc.publishedAt ?? new Date().toISOString()),
    authorName: doc.authorName ? String(doc.authorName) : 'Equipo Cintas Malena',
    readingTime: typeof doc.readingTime === 'number' ? doc.readingTime : 4,
    featured: Boolean(doc.featured),
    category,
    coverImage,
    layout,
    content: (doc.content as LexicalRichText | undefined) ?? undefined,
  }
}

export async function getBlogPosts(limit = 20): Promise<{
  posts: BlogPost[]
  source: 'payload' | 'fallback'
}> {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3500)

    const url = `${getServerPayloadUrl()}/api/posts?where[status][equals]=published&sort=-publishedAt&limit=${limit}&depth=2`
    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
    })

    clearTimeout(timeout)

    if (!res.ok) {
      throw new Error(`Payload returned ${res.status}`)
    }

    const data = (await res.json()) as { docs?: Array<Record<string, unknown>> }
    if (!data.docs || data.docs.length === 0) {
      return { posts: FALLBACK_POSTS.slice(0, limit), source: 'fallback' }
    }

    return {
      posts: data.docs.map(normalizePost),
      source: 'payload',
    }
  } catch {
    return {
      posts: FALLBACK_POSTS.slice(0, limit),
      source: 'fallback',
    }
  }
}

export async function getBlogPostBySlug(
  slug: string,
  includeDraft = false,
): Promise<{
  post: BlogPost | null
  rawDoc: Record<string, unknown> | null
  source: 'payload' | 'fallback'
}> {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3500)

    const statusQuery = includeDraft
      ? '&draft=true'
      : '&where[status][equals]=published'
    const url = `${getServerPayloadUrl()}/api/posts?where[slug][equals]=${encodeURIComponent(
      slug,
    )}${statusQuery}&limit=1&depth=2`

    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
    })

    clearTimeout(timeout)

    if (!res.ok) {
      throw new Error(`Payload returned ${res.status}`)
    }

    const data = (await res.json()) as { docs?: Array<Record<string, unknown>> }
    if (data.docs && data.docs.length > 0) {
      return {
        post: normalizePost(data.docs[0]),
        rawDoc: data.docs[0],
        source: 'payload',
      }
    }
  } catch {
    // Fall through to fallback lookup
  }

  const fallback = FALLBACK_POSTS.find((p) => p.slug === slug) ?? null
  return { post: fallback, rawDoc: null, source: 'fallback' }
}

export function formatSpanishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}
