export const PAYLOAD_BASE_URL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL?.replace(/\/$/, '') || 'http://localhost:3001'

export interface AdminUser {
  id: string | number
  name: string
  email: string
  role?: 'admin' | 'editor' | null
  createdAt?: string
  updatedAt?: string
}

export interface AdminMedia {
  id: string | number
  alt: string
  filename?: string | null
  url?: string | null
  thumbnailURL?: string | null
  mimeType?: string | null
  filesize?: number | null
  width?: number | null
  height?: number | null
  createdAt?: string
  updatedAt?: string
}

export type MediaRef = AdminMedia | string | number | null | undefined

export interface AdminCategory {
  id: string | number
  name: string
  slug: string
  description?: string | null
  createdAt?: string
  updatedAt?: string
}

export type RichBlockKind = 'paragraph' | 'h2' | 'h3' | 'bullet' | 'number'

export interface EditableRichBlock {
  kind: RichBlockKind
  text: string
}

export type AdminPostBlock =
  | {
      id?: string | null
      blockType: 'richText'
      content?: unknown
    }
  | {
      id?: string | null
      blockType: 'imageText'
      title: string
      text: string
      image?: MediaRef
      imageUrl?: string | null
      imagePosition?: 'right' | 'left' | null
    }
  | {
      id?: string | null
      blockType: 'cta'
      eyebrow?: string | null
      title: string
      description?: string | null
      buttonLabel: string
      buttonUrl: string
      theme?: 'dark' | 'light' | null
    }
  | {
      id?: string | null
      blockType: 'features'
      title: string
      items: Array<{ id?: string | null; title: string; description: string }>
    }
  | {
      id?: string | null
      blockType: 'faq'
      title: string
      items: Array<{ id?: string | null; question: string; answer: string }>
    }

export interface AdminPost {
  id: string | number
  title: string
  slug: string
  excerpt: string
  coverImage?: MediaRef
  coverImageUrl?: string | null
  layout?: AdminPostBlock[] | null
  content?: unknown
  category?: AdminCategory | string | number | null
  authorName?: string | null
  readingTime?: number | null
  publishedAt: string
  status: 'draft' | 'published'
  _status?: 'draft' | 'published' | null
  featured?: boolean | null
  createdAt?: string
  updatedAt?: string
}

export function resolveMediaUrl(
  media: MediaRef,
  mediaList?: AdminMedia[],
  fallbackUrl?: string | null,
): string | null {
  if (media) {
    const target =
      typeof media === 'object'
        ? media
        : mediaList?.find((m) => String(m.id) === String(media))

    if (target) {
      const rawUrl =
        target.thumbnailURL ||
        target.url ||
        (target.filename ? `/api/media/file/${target.filename}` : null)

      if (rawUrl) {
        if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
          return rawUrl
        }
        if (rawUrl.startsWith('/api/')) {
          return `/api/cms/${rawUrl.slice('/api/'.length)}`
        }
        return `${PAYLOAD_BASE_URL}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`
      }
    }
  }

  if (typeof fallbackUrl === 'string' && fallbackUrl.trim()) {
    return fallbackUrl.trim()
  }

  return null
}

export function extractId(
  ref: { id: string | number } | string | number | null | undefined,
): string | number | null {
  if (ref === null || ref === undefined || ref === '') return null
  if (typeof ref === 'object' && 'id' in ref) return ref.id
  return ref
}

export function slugifyText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatFileSize(bytes?: number | null): string {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatShortDate(iso?: string | null): string {
  if (!iso) return 'Sin fecha'
  try {
    return new Intl.DateTimeFormat('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function isPostDraft(post: Pick<AdminPost, 'status' | '_status'>): boolean {
  return post.status === 'draft' || post._status === 'draft'
}

// --- Lexical <-> Editable Rich Blocks Conversion ---

interface LexicalNode {
  type?: string
  tag?: string
  listType?: string
  text?: string
  children?: LexicalNode[]
}

function collectPlainText(node: LexicalNode): string {
  if (typeof node.text === 'string') return node.text
  if (Array.isArray(node.children)) {
    return node.children.map(collectPlainText).join('')
  }
  return ''
}

export function lexicalToBlocks(lexical: unknown): EditableRichBlock[] {
  if (!lexical) return [{ kind: 'paragraph', text: '' }]
  if (typeof lexical === 'string') {
    const plain = lexical.replace(/<[^>]+>/g, '').trim()
    return [{ kind: 'paragraph', text: plain }]
  }

  const root = (lexical as { root?: { children?: LexicalNode[] } })?.root
  if (!root || !Array.isArray(root.children) || root.children.length === 0) {
    return [{ kind: 'paragraph', text: '' }]
  }

  const blocks: EditableRichBlock[] = []
  for (const child of root.children) {
    if (child.type === 'heading') {
      const kind: RichBlockKind = child.tag === 'h3' || child.tag === 'h4' ? 'h3' : 'h2'
      blocks.push({ kind, text: collectPlainText(child) })
    } else if (child.type === 'list') {
      const kind: RichBlockKind = child.listType === 'number' ? 'number' : 'bullet'
      const lines = (child.children || [])
        .map((li) => collectPlainText(li).trim())
        .filter(Boolean)
      blocks.push({ kind, text: lines.join('\n') })
    } else {
      const text = collectPlainText(child)
      if (text.trim() || blocks.length === 0) {
        blocks.push({ kind: 'paragraph', text })
      }
    }
  }

  return blocks.length > 0 ? blocks : [{ kind: 'paragraph', text: '' }]
}

function makeTextNode(text: string) {
  return {
    type: 'text',
    version: 1,
    text,
    detail: 0,
    format: 0,
    mode: 'normal',
    style: '',
  }
}

export function blocksToLexical(blocks: EditableRichBlock[]) {
  const children: unknown[] = []

  for (const block of blocks) {
    const trimmed = block.text.trim()
    if (!trimmed) continue

    if (block.kind === 'h2' || block.kind === 'h3') {
      children.push({
        type: 'heading',
        tag: block.kind,
        version: 1,
        direction: 'ltr',
        format: '',
        indent: 0,
        children: [makeTextNode(trimmed)],
      })
    } else if (block.kind === 'bullet' || block.kind === 'number') {
      const lines = trimmed
        .split('\n')
        .map((line) => line.replace(/^[-*•\d.]+\s*/, '').trim())
        .filter(Boolean)

      if (lines.length > 0) {
        children.push({
          type: 'list',
          listType: block.kind,
          tag: block.kind === 'number' ? 'ol' : 'ul',
          start: 1,
          version: 1,
          direction: 'ltr',
          format: '',
          indent: 0,
          children: lines.map((line, index) => ({
            type: 'listitem',
            value: index + 1,
            version: 1,
            direction: 'ltr',
            format: '',
            indent: 0,
            children: [makeTextNode(line)],
          })),
        })
      }
    } else {
      const paragraphs = trimmed
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
      for (const p of paragraphs) {
        children.push({
          type: 'paragraph',
          version: 1,
          direction: 'ltr',
          format: '',
          indent: 0,
          textFormat: 0,
          textStyle: '',
          children: [makeTextNode(p)],
        })
      }
    }
  }

  if (children.length === 0) {
    children.push({
      type: 'paragraph',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      textFormat: 0,
      textStyle: '',
      children: [makeTextNode('')],
    })
  }

  return {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children,
    },
  }
}

// --- API Helpers ---

export async function cmsFetch<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
): Promise<{ ok: boolean; status: number; data: T; errorMessage?: string }> {
  const res = await fetch(`/api/cms/${endpoint.replace(/^\/+/, '')}`, {
    credentials: 'include',
    ...options,
  })

  let data: unknown = null
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    data = await res.json().catch(() => null)
  }

  if (!res.ok) {
    const obj = data as {
      message?: string
      errors?: Array<{ message?: string; data?: Array<{ message?: string }> }>
    } | null
    const nested = obj?.errors?.[0]?.data?.[0]?.message || obj?.errors?.[0]?.message
    const errorMessage =
      nested || obj?.message || `Error del servidor (código ${res.status})`
    return { ok: false, status: res.status, data: data as T, errorMessage }
  }

  return { ok: true, status: res.status, data: data as T }
}

export async function uploadMediaFile(
  file: File,
  alt: string,
): Promise<{ ok: boolean; doc?: AdminMedia; errorMessage?: string }> {
  const formData = new FormData()
  formData.append('file', file)
  formData.append(
    '_payload',
    JSON.stringify({
      alt: alt.trim() || file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
    }),
  )

  const res = await cmsFetch<{ doc?: AdminMedia }>('media', {
    method: 'POST',
    body: formData,
  })

  if (!res.ok || !res.data?.doc) {
    return {
      ok: false,
      errorMessage: res.errorMessage || 'No se pudo subir la imagen.',
    }
  }

  return { ok: true, doc: res.data.doc }
}
