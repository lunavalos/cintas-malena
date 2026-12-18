'use client'

import { useId, useState } from 'react'
import { FolderKanban, Pencil, Plus, Trash2, X } from 'lucide-react'
import {
  type AdminCategory,
  type AdminPost,
  cmsFetch,
  extractId,
  slugifyText,
} from './types'
import { ConfirmDialog } from './ConfirmDialog'

interface CategoriesManagerProps {
  categories: AdminCategory[]
  posts: AdminPost[]
  onRefresh: () => Promise<void>
  onNotify: (message: string, tone?: 'success' | 'error') => void
}

export function CategoriesManager({
  categories,
  posts,
  onRefresh,
  onNotify,
}: CategoriesManagerProps) {
  const nameId = useId()
  const slugId = useId()
  const descId = useId()

  const [editId, setEditId] = useState<string | number | null>(null)
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [description, setDescription] = useState('')
  const [saving, setSaving] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null)
  const [deleting, setDeleting] = useState(false)

  const resetForm = () => {
    setEditId(null)
    setName('')
    setSlug('')
    setDescription('')
  }

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      onNotify('Escribe el nombre de la categoría.', 'error')
      return
    }

    setSaving(true)
    const body = {
      name: name.trim(),
      slug: slugifyText(slug || name),
      description: description.trim() || undefined,
    }

    const res = await cmsFetch(editId ? `categories/${editId}` : 'categories', {
      method: editId ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    setSaving(false)
    if (!res.ok) {
      onNotify(res.errorMessage || 'No se pudo guardar la categoría.', 'error')
      return
    }

    const wasEdit = Boolean(editId)
    resetForm()
    await onRefresh()
    onNotify(wasEdit ? 'Categoría actualizada.' : 'Categoría creada correctamente.')
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    const res = await cmsFetch(`categories/${deleteTarget.id}`, { method: 'DELETE' })
    setDeleting(false)

    if (!res.ok) {
      onNotify(
        res.errorMessage || 'No se pudo eliminar (puede estar en uso en artículos).',
        'error',
      )
      setDeleteTarget(null)
      return
    }

    if (String(editId) === String(deleteTarget.id)) {
      resetForm()
    }
    setDeleteTarget(null)
    await onRefresh()
    onNotify('Categoría eliminada.')
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#EA1F22]">
          ORGANIZACIÓN EDITORIAL
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-black sm:text-3xl">
          Categorías del Blog
        </h1>
        <p className="mt-1 text-sm text-black/60">
          Clasifica tus artículos técnicos y guías para facilitar la búsqueda a tus clientes.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {categories.map((cat) => {
            const count = posts.filter(
              (p) => String(extractId(p.category)) === String(cat.id),
            ).length

            return (
              <div
                key={String(cat.id)}
                className="flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-xs"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-bold text-black">{cat.name}</p>
                    <span className="rounded-full bg-[#F6F5F3] px-2.5 py-0.5 text-[11px] font-semibold text-black/65">
                      {count} {count === 1 ? 'artículo' : 'artículos'}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-black/45">
                    /{cat.slug}
                  </p>
                  {cat.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-black/65">
                      {cat.description}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditId(cat.id)
                      setName(cat.name)
                      setSlug(cat.slug || '')
                      setDescription(cat.description || '')
                    }}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-black/15 px-3 text-xs font-semibold text-black hover:bg-[#F6F5F3]"
                  >
                    <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(cat)}
                    aria-label={`Eliminar ${cat.name}`}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-red-600 hover:bg-red-50"
                  >
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}

          {categories.length === 0 && (
            <div className="rounded-2xl border border-dashed border-black/20 bg-white py-12 text-center text-sm text-black/60">
              <FolderKanban aria-hidden="true" className="mx-auto h-8 w-8 opacity-35" />
              <p className="mt-2">Todavía no hay categorías registradas.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={handleSave}
            className="space-y-4 rounded-2xl border border-black/12 bg-white p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-black">
                {editId ? 'Editar categoría' : 'Nueva categoría'}
              </h2>
              {editId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-black/60 hover:text-black"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                  Cancelar
                </button>
              )}
            </div>

            <div>
              <label htmlFor={nameId} className="block text-xs font-semibold text-black">
                Nombre <span aria-hidden="true" className="text-[#EA1F22]">*</span>
              </label>
              <input
                id={nameId}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="ej. Guías Técnicas"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <div>
              <label htmlFor={slugId} className="block text-xs font-semibold text-black">
                Slug (opcional, se genera automáticamente)
              </label>
              <input
                id={slugId}
                type="text"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="guias-tecnicas"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <div>
              <label htmlFor={descId} className="block text-xs font-semibold text-black">
                Descripción breve (opcional)
              </label>
              <textarea
                id={descId}
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe qué tipo de artículos agrupa esta categoría..."
                className="mt-1 w-full rounded-xl border border-black/15 bg-[#F6F5F3] p-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#EA1F22] text-sm font-bold text-white transition-colors hover:bg-[#B8211F] disabled:opacity-60"
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              {saving ? 'Guardando...' : editId ? 'Guardar cambios' : 'Crear categoría'}
            </button>
          </form>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="¿Eliminar esta categoría?"
        description={`Se eliminará "${deleteTarget?.name || ''}". Los artículos asociados quedarán sin categoría.`}
        confirmLabel="Sí, eliminar"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
