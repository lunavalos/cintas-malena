'use client'

import { useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ExternalLink,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  LayoutGrid,
  Megaphone,
  Plus,
  Save,
  Send,
  Star,
  Trash2,
  X,
} from 'lucide-react'
import {
  type AdminCategory,
  type AdminMedia,
  type AdminPost,
  type AdminPostBlock,
  type EditableRichBlock,
  blocksToLexical,
  cmsFetch,
  extractId,
  isPostDraft,
  lexicalToBlocks,
  resolveMediaUrl,
  slugifyText,
} from './types'
import { LexicalBlockEditor } from './LexicalBlockEditor'
import { MediaPickerDialog } from './MediaPickerDialog'

type PostTab = 'general' | 'blocks'

type EditableLayoutBlock =
  | {
      blockType: 'richText'
      richBlocks: EditableRichBlock[]
    }
  | {
      blockType: 'imageText'
      title: string
      text: string
      imageId: string | number | null
      imageUrl: string
      imagePosition: 'right' | 'left'
    }
  | {
      blockType: 'cta'
      eyebrow: string
      title: string
      description: string
      buttonLabel: string
      buttonUrl: string
      theme: 'dark' | 'light'
    }
  | {
      blockType: 'features'
      title: string
      items: Array<{ title: string; description: string }>
    }
  | {
      blockType: 'faq'
      title: string
      items: Array<{ question: string; answer: string }>
    }

interface PostFormState {
  title: string
  slug: string
  excerpt: string
  coverImageId: string | number | null
  coverImageUrl: string
  categoryId: string | number | null
  authorName: string
  readingTime: number
  publishedAt: string
  status: 'draft' | 'published'
  featured: boolean
  layout: EditableLayoutBlock[]
}

function toDateInputValue(iso?: string | null): string {
  if (!iso) return new Date().toISOString().slice(0, 10)
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 10)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function convertPayloadBlocks(doc: AdminPost): EditableLayoutBlock[] {
  const rawLayout = Array.isArray(doc.layout) ? doc.layout : []

  if (rawLayout.length === 0 && doc.content) {
    return [
      {
        blockType: 'richText',
        richBlocks: lexicalToBlocks(doc.content),
      },
    ]
  }

  return rawLayout.map((block: AdminPostBlock): EditableLayoutBlock => {
    switch (block.blockType) {
      case 'richText':
        return {
          blockType: 'richText',
          richBlocks: lexicalToBlocks(block.content),
        }
      case 'imageText':
        return {
          blockType: 'imageText',
          title: block.title || '',
          text: block.text || '',
          imageId: extractId(block.image),
          imageUrl: block.imageUrl || '',
          imagePosition: block.imagePosition === 'left' ? 'left' : 'right',
        }
      case 'cta':
        return {
          blockType: 'cta',
          eyebrow: block.eyebrow || '',
          title: block.title || '',
          description: block.description || '',
          buttonLabel: block.buttonLabel || 'Cotizar proyecto',
          buttonUrl: block.buttonUrl || '/contacto',
          theme: block.theme === 'light' ? 'light' : 'dark',
        }
      case 'features':
        return {
          blockType: 'features',
          title: block.title || '',
          items:
            Array.isArray(block.items) && block.items.length > 0
              ? block.items.map((item) => ({
                  title: item.title || '',
                  description: item.description || '',
                }))
              : [{ title: '', description: '' }],
        }
      case 'faq':
        return {
          blockType: 'faq',
          title: block.title || 'Preguntas frecuentes',
          items:
            Array.isArray(block.items) && block.items.length > 0
              ? block.items.map((item) => ({
                  question: item.question || '',
                  answer: item.answer || '',
                }))
              : [{ question: '', answer: '' }],
        }
    }
  })
}

function buildInitialPostState(doc: AdminPost | null): PostFormState {
  if (!doc) {
    return {
      title: '',
      slug: '',
      excerpt: '',
      coverImageId: null,
      coverImageUrl: '',
      categoryId: null,
      authorName: 'Equipo Cintas Malena',
      readingTime: 4,
      publishedAt: toDateInputValue(),
      status: 'published',
      featured: false,
      layout: [
        {
          blockType: 'richText',
          richBlocks: [{ kind: 'paragraph', text: '' }],
        },
      ],
    }
  }

  return {
    title: doc.title || '',
    slug: doc.slug || '',
    excerpt: doc.excerpt || '',
    coverImageId: extractId(doc.coverImage),
    coverImageUrl: doc.coverImageUrl || '',
    categoryId: extractId(doc.category),
    authorName: doc.authorName || 'Equipo Cintas Malena',
    readingTime: typeof doc.readingTime === 'number' ? doc.readingTime : 4,
    publishedAt: toDateInputValue(doc.publishedAt),
    status: isPostDraft(doc) ? 'draft' : 'published',
    featured: Boolean(doc.featured),
    layout: convertPayloadBlocks(doc),
  }
}

interface PostEditorProps {
  post: AdminPost | null
  categories: AdminCategory[]
  mediaList: AdminMedia[]
  onMediaUploaded: (media: AdminMedia) => void
  onSaved: (doc: AdminPost) => Promise<void>
  onCancel: () => void
  onNotify: (message: string, tone?: 'success' | 'error') => void
}

export function PostEditor({
  post,
  categories,
  mediaList,
  onMediaUploaded,
  onSaved,
  onCancel,
  onNotify,
}: PostEditorProps) {
  const isNew = !post
  const [form, setForm] = useState<PostFormState>(() => buildInitialPostState(post))
  const [slugTouched, setSlugTouched] = useState(!isNew)
  const [activeTab, setActiveTab] = useState<PostTab>('general')
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [pickerState, setPickerState] = useState<{
    open: boolean
    selectedId: string | number | null
    onSelect: (media: AdminMedia) => void
  }>({
    open: false,
    selectedId: null,
    onSelect: () => {},
  })

  const updateForm = (updater: (prev: PostFormState) => PostFormState) => {
    setForm(updater)
    setDirty(true)
    if (error) setError(null)
  }

  const addBlock = (type: EditableLayoutBlock['blockType']) => {
    let nextBlock: EditableLayoutBlock
    switch (type) {
      case 'richText':
        nextBlock = {
          blockType: 'richText',
          richBlocks: [{ kind: 'paragraph', text: '' }],
        }
        break
      case 'imageText':
        nextBlock = {
          blockType: 'imageText',
          title: '',
          text: '',
          imageId: null,
          imageUrl: '',
          imagePosition: 'right',
        }
        break
      case 'features':
        nextBlock = {
          blockType: 'features',
          title: 'Características clave',
          items: [{ title: '', description: '' }],
        }
        break
      case 'faq':
        nextBlock = {
          blockType: 'faq',
          title: 'Preguntas frecuentes',
          items: [{ question: '', answer: '' }],
        }
        break
      case 'cta':
        nextBlock = {
          blockType: 'cta',
          eyebrow: 'FABRICACIÓN A LA MEDIDA',
          title: '¿Necesitas cinta rígida a la medida?',
          description:
            'Fabricamos en poliéster, algodón y polipropileno desde 5 mm hasta 5 cm con envíos a toda la República Mexicana.',
          buttonLabel: 'Cotizar proyecto',
          buttonUrl: '/contacto',
          theme: 'dark',
        }
        break
    }

    updateForm((prev) => ({ ...prev, layout: [...prev.layout, nextBlock] }))
  }

  const moveBlock = (idx: number, dir: -1 | 1) => {
    const target = idx + dir
    if (target < 0 || target >= form.layout.length) return
    updateForm((prev) => {
      const next = [...prev.layout]
      const [removed] = next.splice(idx, 1)
      next.splice(target, 0, removed)
      return { ...prev, layout: next }
    })
  }

  const savePost = async (targetStatus: 'draft' | 'published') => {
    setError(null)

    if (!form.title.trim()) {
      setActiveTab('general')
      setError('Escribe el título del artículo.')
      return
    }

    if (targetStatus === 'published' && !form.excerpt.trim()) {
      setActiveTab('general')
      setError('Escribe un resumen / extracto antes de publicar.')
      return
    }

    // Validate & serialize Payload blocks
    const serializedLayout: unknown[] = []
    for (let i = 0; i < form.layout.length; i += 1) {
      const block = form.layout[i]
      if (block.blockType === 'richText') {
        serializedLayout.push({
          blockType: 'richText',
          content: blocksToLexical(block.richBlocks),
        })
      } else if (block.blockType === 'imageText') {
        if (targetStatus === 'published' && (!block.title.trim() || !block.text.trim())) {
          setActiveTab('blocks')
          setError(`Completa el título y texto del bloque "Imagen y Texto" #${i + 1}.`)
          return
        }
        serializedLayout.push({
          blockType: 'imageText',
          title: block.title.trim(),
          text: block.text.trim(),
          image: block.imageId || null,
          imageUrl: block.imageUrl.trim() || undefined,
          imagePosition: block.imagePosition,
        })
      } else if (block.blockType === 'features') {
        const cleanItems = block.items
          .map((item) => ({
            title: item.title.trim(),
            description: item.description.trim(),
          }))
          .filter((item) => item.title || item.description)

        if (targetStatus === 'published' && (!block.title.trim() || cleanItems.length === 0)) {
          setActiveTab('blocks')
          setError(
            `Completa el título y al menos una característica en el bloque #${i + 1}.`,
          )
          return
        }
        serializedLayout.push({
          blockType: 'features',
          title: block.title.trim(),
          items: cleanItems.length > 0 ? cleanItems : [{ title: 'Característica', description: '' }],
        })
      } else if (block.blockType === 'faq') {
        const cleanItems = block.items
          .map((item) => ({
            question: item.question.trim(),
            answer: item.answer.trim(),
          }))
          .filter((item) => item.question || item.answer)

        if (targetStatus === 'published' && (!block.title.trim() || cleanItems.length === 0)) {
          setActiveTab('blocks')
          setError(
            `Completa el título y al menos una pregunta en el bloque FAQ #${i + 1}.`,
          )
          return
        }
        serializedLayout.push({
          blockType: 'faq',
          title: block.title.trim() || 'Preguntas frecuentes',
          items: cleanItems.length > 0 ? cleanItems : [{ question: 'Pregunta', answer: '' }],
        })
      } else if (block.blockType === 'cta') {
        if (
          targetStatus === 'published' &&
          (!block.title.trim() || !block.buttonLabel.trim() || !block.buttonUrl.trim())
        ) {
          setActiveTab('blocks')
          setError(`Completa título, botón y enlace en el bloque CTA #${i + 1}.`)
          return
        }
        serializedLayout.push({
          blockType: 'cta',
          eyebrow: block.eyebrow.trim() || undefined,
          title: block.title.trim(),
          description: block.description.trim() || undefined,
          buttonLabel: block.buttonLabel.trim() || 'Cotizar proyecto',
          buttonUrl: block.buttonUrl.trim() || '/contacto',
          theme: block.theme,
        })
      }
    }

    const publishedIso = form.publishedAt
      ? new Date(`${form.publishedAt}T12:00:00.000Z`).toISOString()
      : new Date().toISOString()

    const body = {
      title: form.title.trim(),
      slug: slugifyText(form.slug || form.title),
      excerpt: form.excerpt.trim() || 'Borrador en edición',
      coverImage: form.coverImageId || null,
      coverImageUrl: form.coverImageUrl.trim() || '',
      category: form.categoryId || null,
      authorName: form.authorName.trim() || 'Equipo Cintas Malena',
      readingTime: Math.min(60, Math.max(1, Number(form.readingTime) || 4)),
      publishedAt: publishedIso,
      featured: form.featured,
      layout: serializedLayout,
      status: targetStatus,
      _status: targetStatus,
    }

    setSaving(true)
    const qs = targetStatus === 'draft' ? 'depth=1&draft=true' : 'depth=1'
    const endpoint = isNew ? `posts?${qs}` : `posts/${post.id}?${qs}`
    const res = await cmsFetch<{ doc?: AdminPost }>(endpoint, {
      method: isNew ? 'POST' : 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    setSaving(false)

    if (!res.ok || !res.data?.doc) {
      const msg = res.errorMessage || 'No se pudo guardar el artículo.'
      setError(msg)
      onNotify(msg, 'error')
      return
    }

    setDirty(false)
    setForm((prev) => ({ ...prev, status: targetStatus }))
    onNotify(
      targetStatus === 'draft'
        ? 'Borrador guardado correctamente.'
        : isNew
          ? 'Artículo publicado en el blog.'
          : 'Artículo actualizado y publicado.',
    )
    await onSaved(res.data.doc)
  }

  const coverPreviewUrl = resolveMediaUrl(
    form.coverImageId,
    mediaList,
    form.coverImageUrl,
  )
  const coverMedia = mediaList.find(
    (m) => String(m.id) === String(form.coverImageId),
  )

  const tabs: Array<{ id: PostTab; label: string; count?: number }> = [
    { id: 'general', label: '1. Datos, Portada y SEO' },
    { id: 'blocks', label: '2. Bloques de Contenido', count: form.layout.length },
  ]

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        void savePost('published')
      }}
      className="space-y-6 pb-16"
    >
      {/* Sticky Top Action Bar */}
      <div className="sticky top-0 z-20 -mx-4 border-b border-black/10 bg-[#F6F5F3]/95 px-4 py-3.5 backdrop-blur-md sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onCancel}
              aria-label="Volver a artículos del blog"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-black/15 bg-white text-black transition-colors hover:bg-black hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-lg font-bold text-black sm:text-xl">
                  {isNew ? 'Nuevo Artículo' : form.title || 'Editar Artículo'}
                </h1>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    form.status === 'published'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {form.status === 'published' ? 'Publicado' : 'Borrador'}
                </span>
                {form.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EA1F22]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#EA1F22]">
                    <Star aria-hidden="true" className="h-3 w-3 fill-current" />
                    Destacado
                  </span>
                )}
                {dirty && (
                  <span className="rounded-full bg-black/8 px-2 py-0.5 text-[11px] font-semibold text-black/70">
                    Sin guardar
                  </span>
                )}
              </div>
              <p className="truncate text-xs text-black/55">
                {form.slug ? `/blog/${form.slug}` : 'Completa los datos para publicar'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isNew && post.slug && (
              <a
                href={
                  form.status === 'draft'
                    ? `/blog/${post.slug}?preview=true`
                    : `/blog/${post.slug}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-black/15 bg-white px-3 text-sm font-semibold text-black transition-colors hover:border-black"
              >
                <span>{form.status === 'draft' ? 'Vista previa' : 'Ver'}</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={() => void savePost('draft')}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-black/20 bg-white px-3.5 text-sm font-semibold text-black transition-colors hover:bg-black/5 disabled:opacity-60"
            >
              <Save aria-hidden="true" className="h-4 w-4" />
              <span>Guardar borrador</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#EA1F22] px-4.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#B8211F] disabled:opacity-60"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              <span>{saving ? 'Guardando...' : 'Publicar'}</span>
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Secciones del artículo"
          className="mt-3.5 flex gap-2 overflow-x-auto pb-0.5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white'
                    : 'border border-black/12 bg-white text-black/65 hover:text-black'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-[#EA1F22] text-white' : 'bg-[#F6F5F3] text-black/65'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {/* TAB 1: GENERAL & METADATA */}
      <div hidden={activeTab !== 'general'} className="space-y-5">
        <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-6 shadow-xs">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="post-title" className="block text-sm font-semibold text-black">
                Título del Artículo <span aria-hidden="true" className="text-[#EA1F22]">*</span>
              </label>
              <input
                id="post-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const val = e.target.value
                  updateForm((prev) => ({
                    ...prev,
                    title: val,
                    slug: slugTouched ? prev.slug : slugifyText(val),
                  }))
                }}
                placeholder="ej. Cinta rígida a la medida: cómo elegir el ancho ideal"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3.5 text-base text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <div>
              <label htmlFor="post-slug" className="block text-sm font-semibold text-black">
                Slug (URL)
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-black/15 bg-[#F6F5F3] focus-within:outline-2 focus-within:outline-[#EA1F22]">
                <span className="select-none pl-3.5 text-sm text-black/50">/blog/</span>
                <input
                  id="post-slug"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    updateForm((prev) => ({ ...prev, slug: e.target.value }))
                  }}
                  placeholder="cinta-rigida-a-la-medida"
                  className="min-h-[46px] w-full bg-transparent pr-3.5 pl-1 text-base text-black focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="post-cat" className="block text-sm font-semibold text-black">
                Categoría
              </label>
              <select
                id="post-cat"
                value={form.categoryId ? String(form.categoryId) : ''}
                onChange={(e) => {
                  const found = categories.find((c) => String(c.id) === e.target.value)
                  updateForm((prev) => ({ ...prev, categoryId: found ? found.id : null }))
                }}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              >
                <option value="">Sin categoría</option>
                {categories.map((c) => (
                  <option key={String(c.id)} value={String(c.id)}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="post-author" className="block text-sm font-semibold text-black">
                Autor
              </label>
              <input
                id="post-author"
                type="text"
                value={form.authorName}
                onChange={(e) =>
                  updateForm((prev) => ({ ...prev, authorName: e.target.value }))
                }
                placeholder="Equipo Cintas Malena"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <div>
              <label htmlFor="post-reading" className="block text-sm font-semibold text-black">
                Lectura (min)
              </label>
              <input
                id="post-reading"
                type="number"
                min={1}
                max={60}
                value={form.readingTime}
                onChange={(e) =>
                  updateForm((prev) => ({
                    ...prev,
                    readingTime: Number(e.target.value) || 1,
                  }))
                }
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <div>
              <label htmlFor="post-date" className="block text-sm font-semibold text-black">
                Fecha de publicación
              </label>
              <input
                id="post-date"
                type="date"
                value={form.publishedAt}
                onChange={(e) =>
                  updateForm((prev) => ({ ...prev, publishedAt: e.target.value }))
                }
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#F6F5F3]/75 px-4 py-3">
            <input
              id="post-featured"
              type="checkbox"
              checked={form.featured}
              onChange={(e) =>
                updateForm((prev) => ({ ...prev, featured: e.target.checked }))
              }
              className="h-4 w-4 cursor-pointer accent-[#EA1F22]"
            />
            <label
              htmlFor="post-featured"
              className="cursor-pointer text-sm font-semibold text-black"
            >
              Marcar como artículo destacado en el blog
            </label>
          </div>

          <div>
            <label htmlFor="post-excerpt" className="block text-sm font-semibold text-black">
              Resumen / Extracto <span aria-hidden="true" className="text-[#EA1F22]">*</span>
            </label>
            <textarea
              id="post-excerpt"
              rows={3}
              value={form.excerpt}
              onChange={(e) => updateForm((prev) => ({ ...prev, excerpt: e.target.value }))}
              placeholder="Extracto visible en las tarjetas del blog y metadatos del artículo..."
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#F6F5F3] p-3.5 text-base text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
            />
          </div>

          {/* Cover Image (Upload or fallback URL) */}
          <div>
            <span className="block text-sm font-semibold text-black">
              Imagen Destacada (Hero)
            </span>
            <div className="mt-2.5 flex flex-col gap-4 rounded-xl border border-black/12 bg-[#F6F5F3] p-4 sm:flex-row sm:items-center">
              <div className="h-[112px] w-[176px] shrink-0 overflow-hidden rounded-xl border border-black/10 bg-black/5">
                {coverPreviewUrl ? (
                  <img
                    src={coverPreviewUrl}
                    alt={coverMedia?.alt || form.title || 'Portada'}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-1 text-black/45">
                    <ImageIcon aria-hidden="true" className="h-5 w-5" />
                    <span className="text-xs">Sin imagen</span>
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPickerState({
                        open: true,
                        selectedId: form.coverImageId,
                        onSelect: (media) =>
                          updateForm((prev) => ({ ...prev, coverImageId: media.id })),
                      })
                    }
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-[#0A0A0A] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#EA1F22]"
                  >
                    <ImageIcon aria-hidden="true" className="h-3.5 w-3.5" />
                    {form.coverImageId ? 'Cambiar imagen de biblioteca' : 'Elegir o subir imagen'}
                  </button>

                  {form.coverImageId && (
                    <button
                      type="button"
                      onClick={() =>
                        updateForm((prev) => ({ ...prev, coverImageId: null }))
                      }
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-black/15 bg-white px-3 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <X aria-hidden="true" className="h-3.5 w-3.5" />
                      Quitar
                    </button>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="post-cover-url"
                    className="block text-xs font-medium text-black/60"
                  >
                    URL alternativa de portada (opcional si no se usa Multimedia)
                  </label>
                  <input
                    id="post-cover-url"
                    type="text"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={form.coverImageUrl}
                    onChange={(e) =>
                      updateForm((prev) => ({ ...prev, coverImageUrl: e.target.value }))
                    }
                    placeholder="/images/... o https://..."
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-black/15 bg-white px-3 text-xs text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TAB 2: DYNAMIC PAYLOAD BLOCKS */}
      <div hidden={activeTab !== 'blocks'} className="space-y-4">
        <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-xs">
          <p className="text-sm font-bold text-black">
            Agregar bloque dinámico al artículo
          </p>
          <p className="mt-0.5 text-xs text-black/60">
            Combina texto enriquecido, secciones de imagen y texto, características, preguntas frecuentes y llamados a la acción en el orden que desees.
          </p>

          <div className="mt-3.5 flex flex-wrap gap-2">
            {(
              [
                { type: 'richText', label: '+ Texto Enriquecido', Icon: FileText },
                { type: 'imageText', label: '+ Imagen y Texto', Icon: ImageIcon },
                { type: 'features', label: '+ Características', Icon: LayoutGrid },
                { type: 'faq', label: '+ Preguntas Frecuentes', Icon: HelpCircle },
                { type: 'cta', label: '+ Llamado a la Acción (CTA)', Icon: Megaphone },
              ] as const
            ).map(({ type, label, Icon }) => (
              <button
                key={type}
                type="button"
                onClick={() => addBlock(type)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-black/15 bg-[#F6F5F3] px-3.5 py-2.5 text-xs font-bold text-black transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-[#EA1F22]" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {form.layout.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-black/20 bg-white py-12 text-center text-sm text-black/60">
            Aún no hay bloques de contenido. Usa los botones superiores para armar el artículo.
          </div>
        ) : (
          <div className="space-y-4">
            {form.layout.map((block, idx) => (
              <div
                key={idx}
                className="space-y-4 rounded-2xl border border-black/12 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-[#EA1F22]" />
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-black">
                      {idx + 1}.{' '}
                      {block.blockType === 'richText' && 'Texto Enriquecido'}
                      {block.blockType === 'imageText' && 'Sección de Imagen y Texto'}
                      {block.blockType === 'features' && 'Características (Features)'}
                      {block.blockType === 'faq' && 'Preguntas Frecuentes (FAQ)'}
                      {block.blockType === 'cta' && 'Llamado a la Acción (CTA)'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveBlock(idx, -1)}
                      aria-label="Subir bloque"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-black/60 hover:bg-[#F6F5F3] disabled:opacity-25"
                    >
                      <ArrowUp aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === form.layout.length - 1}
                      onClick={() => moveBlock(idx, 1)}
                      aria-label="Bajar bloque"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-black/60 hover:bg-[#F6F5F3] disabled:opacity-25"
                    >
                      <ArrowDown aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateForm((prev) => ({
                          ...prev,
                          layout: prev.layout.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Eliminar bloque"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* BLOCK 1: RICH TEXT */}
                {block.blockType === 'richText' && (
                  <LexicalBlockEditor
                    hint="Agrega párrafos, subtítulos H2/H3 y listas."
                    blocks={block.richBlocks}
                    onChange={(nextRich) =>
                      updateForm((prev) => {
                        const next = [...prev.layout]
                        next[idx] = { blockType: 'richText', richBlocks: nextRich }
                        return { ...prev, layout: next }
                      })
                    }
                  />
                )}

                {/* BLOCK 2: IMAGE + TEXT */}
                {block.blockType === 'imageText' && (
                  <div className="grid gap-4 sm:grid-cols-12">
                    <div className="space-y-2.5 sm:col-span-4">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-black/12 bg-[#F6F5F3]">
                        {resolveMediaUrl(block.imageId, mediaList, block.imageUrl) ? (
                          <img
                            src={
                              resolveMediaUrl(block.imageId, mediaList, block.imageUrl)!
                            }
                            alt={block.title || 'Imagen del bloque'}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-black/45">
                            Sin imagen
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setPickerState({
                            open: true,
                            selectedId: block.imageId,
                            onSelect: (media) =>
                              updateForm((prev) => {
                                const next = [...prev.layout]
                                next[idx] = { ...block, imageId: media.id }
                                return { ...prev, layout: next }
                              }),
                          })
                        }
                        className="w-full cursor-pointer rounded-xl border border-black/20 py-2 text-xs font-bold text-black hover:bg-[#F6F5F3]"
                      >
                        Elegir imagen de biblioteca
                      </button>
                      <input
                        type="text"
                        value={block.imageUrl}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = { ...block, imageUrl: e.target.value }
                            return { ...prev, layout: next }
                          })
                        }
                        placeholder="O URL alternativa (/images/...)"
                        className="min-h-[38px] w-full rounded-lg border border-black/15 bg-[#F6F5F3] px-2.5 text-xs text-black"
                      />
                    </div>

                    <div className="space-y-3 sm:col-span-8">
                      <input
                        type="text"
                        value={block.title}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = { ...block, title: e.target.value }
                            return { ...prev, layout: next }
                          })
                        }
                        placeholder="Título de la sección *"
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm font-semibold text-black"
                      />
                      <textarea
                        rows={4}
                        value={block.text}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = { ...block, text: e.target.value }
                            return { ...prev, layout: next }
                          })
                        }
                        placeholder="Descripción / Contenido *"
                        className="w-full rounded-xl border border-black/15 bg-[#F6F5F3] p-3 text-sm text-black"
                      />
                      <select
                        value={block.imagePosition}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = {
                              ...block,
                              imagePosition: e.target.value === 'left' ? 'left' : 'right',
                            }
                            return { ...prev, layout: next }
                          })
                        }
                        className="min-h-[40px] rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-xs font-semibold text-black"
                      >
                        <option value="right">Imagen a la derecha / Texto a la izquierda</option>
                        <option value="left">Imagen a la izquierda / Texto a la derecha</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* BLOCK 3: FEATURES */}
                {block.blockType === 'features' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={block.title}
                      onChange={(e) =>
                        updateForm((prev) => {
                          const next = [...prev.layout]
                          next[idx] = { ...block, title: e.target.value }
                          return { ...prev, layout: next }
                        })
                      }
                      placeholder="Título de la sección (ej. Rangos de ancho más solicitados) *"
                      className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm font-semibold text-black"
                    />

                    <div className="space-y-2.5">
                      {block.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="grid gap-2.5 rounded-xl border border-black/10 bg-[#F6F5F3]/70 p-3 sm:grid-cols-12"
                        >
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) =>
                                updateForm((prev) => {
                                  const next = [...prev.layout]
                                  const items = [...block.items]
                                  items[itemIdx] = { ...item, title: e.target.value }
                                  next[idx] = { ...block, items }
                                  return { ...prev, layout: next }
                                })
                              }
                              placeholder={`Título #${itemIdx + 1} (ej. 5 mm a 15 mm)`}
                              className="min-h-[40px] w-full rounded-lg border border-black/15 bg-white px-3 text-sm font-semibold text-black"
                            />
                          </div>
                          <div className="flex gap-2 sm:col-span-8">
                            <textarea
                              rows={2}
                              value={item.description}
                              onChange={(e) =>
                                updateForm((prev) => {
                                  const next = [...prev.layout]
                                  const items = [...block.items]
                                  items[itemIdx] = { ...item, description: e.target.value }
                                  next[idx] = { ...block, items }
                                  return { ...prev, layout: next }
                                })
                              }
                              placeholder="Descripción de la característica..."
                              className="w-full rounded-lg border border-black/15 bg-white p-2.5 text-sm text-black"
                            />
                            <button
                              type="button"
                              disabled={block.items.length <= 1}
                              onClick={() =>
                                updateForm((prev) => {
                                  const next = [...prev.layout]
                                  next[idx] = {
                                    ...block,
                                    items: block.items.filter((_, i) => i !== itemIdx),
                                  }
                                  return { ...prev, layout: next }
                                })
                              }
                              aria-label="Eliminar característica"
                              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-25"
                            >
                              <Trash2 aria-hidden="true" className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        updateForm((prev) => {
                          const next = [...prev.layout]
                          next[idx] = {
                            ...block,
                            items: [...block.items, { title: '', description: '' }],
                          }
                          return { ...prev, layout: next }
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-bold text-black hover:bg-[#F6F5F3]"
                    >
                      <Plus aria-hidden="true" className="h-3.5 w-3.5 text-[#EA1F22]" />
                      Agregar característica
                    </button>
                  </div>
                )}

                {/* BLOCK 4: FAQ */}
                {block.blockType === 'faq' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={block.title}
                      onChange={(e) =>
                        updateForm((prev) => {
                          const next = [...prev.layout]
                          next[idx] = { ...block, title: e.target.value }
                          return { ...prev, layout: next }
                        })
                      }
                      placeholder="Título de la sección FAQ *"
                      className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm font-semibold text-black"
                    />

                    <div className="space-y-2.5">
                      {block.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="space-y-2 rounded-xl border border-black/10 bg-[#F6F5F3]/70 p-3"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={item.question}
                              onChange={(e) =>
                                updateForm((prev) => {
                                  const next = [...prev.layout]
                                  const items = [...block.items]
                                  items[itemIdx] = { ...item, question: e.target.value }
                                  next[idx] = { ...block, items }
                                  return { ...prev, layout: next }
                                })
                              }
                              placeholder={`Pregunta #${itemIdx + 1}`}
                              className="min-h-[40px] w-full rounded-lg border border-black/15 bg-white px-3 text-sm font-semibold text-black"
                            />
                            <button
                              type="button"
                              disabled={block.items.length <= 1}
                              onClick={() =>
                                updateForm((prev) => {
                                  const next = [...prev.layout]
                                  next[idx] = {
                                    ...block,
                                    items: block.items.filter((_, i) => i !== itemIdx),
                                  }
                                  return { ...prev, layout: next }
                                })
                              }
                              aria-label="Eliminar pregunta"
                              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-25"
                            >
                              <Trash2 aria-hidden="true" className="h-4 w-4" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            value={item.answer}
                            onChange={(e) =>
                              updateForm((prev) => {
                                const next = [...prev.layout]
                                const items = [...block.items]
                                items[itemIdx] = { ...item, answer: e.target.value }
                                next[idx] = { ...block, items }
                                return { ...prev, layout: next }
                              })
                            }
                            placeholder="Respuesta..."
                            className="w-full rounded-lg border border-black/15 bg-white p-2.5 text-sm text-black"
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        updateForm((prev) => {
                          const next = [...prev.layout]
                          next[idx] = {
                            ...block,
                            items: [...block.items, { question: '', answer: '' }],
                          }
                          return { ...prev, layout: next }
                        })
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-black/15 bg-white px-3 py-1.5 text-xs font-bold text-black hover:bg-[#F6F5F3]"
                    >
                      <Plus aria-hidden="true" className="h-3.5 w-3.5 text-[#EA1F22]" />
                      Agregar pregunta
                    </button>
                  </div>
                )}

                {/* BLOCK 5: CTA */}
                {block.blockType === 'cta' && (
                  <div className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={block.eyebrow}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = { ...block, eyebrow: e.target.value }
                            return { ...prev, layout: next }
                          })
                        }
                        placeholder="Subtítulo superior (ej. FABRICACIÓN DIRECTA EN PUEBLA)"
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black"
                      />
                      <select
                        value={block.theme}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = {
                              ...block,
                              theme: e.target.value === 'light' ? 'light' : 'dark',
                            }
                            return { ...prev, layout: next }
                          })
                        }
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm font-semibold text-black"
                      >
                        <option value="dark">Estilo visual: Oscuro (#141414)</option>
                        <option value="light">Estilo visual: Claro (#F6F5F3)</option>
                      </select>
                    </div>

                    <input
                      type="text"
                      value={block.title}
                      onChange={(e) =>
                        updateForm((prev) => {
                          const next = [...prev.layout]
                          next[idx] = { ...block, title: e.target.value }
                          return { ...prev, layout: next }
                        })
                      }
                      placeholder="Título principal del CTA *"
                      className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm font-semibold text-black"
                    />

                    <textarea
                      rows={2}
                      value={block.description}
                      onChange={(e) =>
                        updateForm((prev) => {
                          const next = [...prev.layout]
                          next[idx] = { ...block, description: e.target.value }
                          return { ...prev, layout: next }
                        })
                      }
                      placeholder="Descripción (opcional)"
                      className="w-full rounded-xl border border-black/15 bg-[#F6F5F3] p-3 text-sm text-black"
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={block.buttonLabel}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = { ...block, buttonLabel: e.target.value }
                            return { ...prev, layout: next }
                          })
                        }
                        placeholder="Texto del botón (ej. Cotizar proyecto) *"
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black"
                      />
                      <input
                        type="text"
                        value={block.buttonUrl}
                        onChange={(e) =>
                          updateForm((prev) => {
                            const next = [...prev.layout]
                            next[idx] = { ...block, buttonUrl: e.target.value }
                            return { ...prev, layout: next }
                          })
                        }
                        placeholder="Enlace del botón (ej. /contacto) *"
                        className="min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <MediaPickerDialog
        open={pickerState.open}
        mediaList={mediaList}
        selectedId={pickerState.selectedId}
        onSelect={pickerState.onSelect}
        onUploaded={onMediaUploaded}
        onClose={() => setPickerState((prev) => ({ ...prev, open: false }))}
      />
    </form>
  )
}
