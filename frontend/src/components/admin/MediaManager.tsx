'use client'

import { useId, useMemo, useRef, useState } from 'react'
import {
  Check,
  Copy,
  Image as ImageIcon,
  Pencil,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import {
  type AdminMedia,
  cmsFetch,
  formatFileSize,
  resolveMediaUrl,
  uploadMediaFile,
} from './types'
import { ConfirmDialog } from './ConfirmDialog'

interface MediaManagerProps {
  mediaList: AdminMedia[]
  onRefresh: () => Promise<void>
  onNotify: (message: string, tone?: 'success' | 'error') => void
}

export function MediaManager({ mediaList, onRefresh, onNotify }: MediaManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const searchId = useId()
  const altInputId = useId()

  const [query, setQuery] = useState('')
  const [uploadAlt, setUploadAlt] = useState('')
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)

  const [editingId, setEditingId] = useState<string | number | null>(null)
  const [editingAlt, setEditingAlt] = useState('')
  const [savingAlt, setSavingAlt] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState<AdminMedia | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return mediaList
    return mediaList.filter(
      (item) =>
        item.alt?.toLowerCase().includes(q) ||
        item.filename?.toLowerCase().includes(q),
    )
  }, [mediaList, query])

  const processUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    setUploading(true)

    let uploadedCount = 0
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue
      const alt =
        files.length === 1 && uploadAlt.trim()
          ? uploadAlt.trim()
          : file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')

      const result = await uploadMediaFile(file, alt)
      if (result.ok) {
        uploadedCount += 1
      } else {
        onNotify(result.errorMessage || `No se pudo subir ${file.name}`, 'error')
      }
    }

    setUploading(false)
    setUploadAlt('')
    if (fileInputRef.current) fileInputRef.current.value = ''

    if (uploadedCount > 0) {
      await onRefresh()
      onNotify(
        uploadedCount === 1
          ? 'Imagen subida correctamente.'
          : `${uploadedCount} imágenes subidas correctamente.`,
      )
    }
  }

  const handleSaveMeta = async (item: AdminMedia) => {
    if (!editingAlt.trim()) return
    setSavingAlt(true)
    const res = await cmsFetch(`media/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ alt: editingAlt.trim() }),
    })
    setSavingAlt(false)
    if (!res.ok) {
      onNotify(res.errorMessage || 'No se pudo actualizar la imagen.', 'error')
      return
    }
    setEditingId(null)
    await onRefresh()
    onNotify('Texto alternativo actualizado.')
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    const res = await cmsFetch(`media/${deleteTarget.id}`, { method: 'DELETE' })
    setDeleting(false)

    if (!res.ok) {
      onNotify(
        res.errorMessage || 'No se pudo eliminar (puede estar en uso en un artículo).',
        'error',
      )
      setDeleteTarget(null)
      return
    }

    setDeleteTarget(null)
    await onRefresh()
    onNotify('Imagen eliminada.')
  }

  const copyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      onNotify('URL copiada al portapapeles.')
    } catch {
      onNotify('No se pudo copiar la URL.', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#EA1F22]">
            BIBLIOTECA CENTRAL
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-black sm:text-3xl">
            Multimedia
          </h1>
          <p className="mt-1 text-sm text-black/60">
            {mediaList.length}{' '}
            {mediaList.length === 1 ? 'archivo disponible' : 'archivos disponibles'} para portadas y bloques del blog.
          </p>
        </div>

        <search className="w-full sm:w-[290px]">
          <label htmlFor={searchId} className="sr-only">
            Buscar imágenes
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre o texto alt..."
              className="min-h-[44px] w-full rounded-xl border border-black/15 bg-white pl-10 pr-3.5 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
            />
          </div>
        </search>
      </div>

      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          void processUpload(e.dataTransfer.files)
        }}
        className={`rounded-2xl border-2 border-dashed p-5 transition-colors ${
          dragging ? 'border-[#EA1F22] bg-[#EA1F22]/5' : 'border-black/18 bg-white'
        }`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EA1F22]/12 text-[#EA1F22]">
              <Upload aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-black">Subir nuevas imágenes</h2>
              <p className="text-xs text-black/60">
                Arrastra una o varias fotos aquí (JPG, PNG, WebP) o elígelas desde tu equipo.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <div>
              <label htmlFor={altInputId} className="block text-xs font-medium text-black/60">
                Texto alternativo SEO (opcional)
              </label>
              <input
                id={altInputId}
                type="text"
                value={uploadAlt}
                onChange={(e) => setUploadAlt(e.target.value)}
                placeholder="ej. Cinta rígida poliéster 25 mm"
                className="mt-1 min-h-[42px] w-full rounded-xl border border-black/15 bg-[#F6F5F3] px-3 text-sm sm:w-[240px]"
              />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => void processUpload(e.target.files)}
              className="sr-only"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EA1F22] px-4.5 text-sm font-bold text-white transition-colors hover:bg-[#B8211F] disabled:opacity-60"
            >
              <Upload aria-hidden="true" className="h-4 w-4" />
              <span>{uploading ? 'Subiendo...' : 'Elegir archivos'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Media Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-black/10 bg-white py-14 text-center">
          <ImageIcon aria-hidden="true" className="mx-auto h-10 w-10 text-black/25" />
          <p className="mt-3 text-sm font-medium text-black/60">
            No hay imágenes en la biblioteca todavía.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => {
            const url = resolveMediaUrl(item)
            const isEditing = String(editingId) === String(item.id)

            return (
              <article
                key={String(item.id)}
                className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F5F3]">
                  {url ? (
                    <img
                      src={url}
                      alt={item.alt || item.filename || 'Imagen'}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-black/50">
                      Sin vista previa
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5">
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editingAlt}
                        onChange={(e) => setEditingAlt(e.target.value)}
                        placeholder="Texto alternativo (SEO)"
                        className="min-h-[38px] w-full rounded-lg border border-black px-2.5 text-xs"
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={savingAlt}
                          onClick={() => void handleSaveMeta(item)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#0A0A0A] py-1.5 text-xs font-bold text-white"
                        >
                          <Check aria-hidden="true" className="h-3.5 w-3.5" />
                          Guardar
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-black/15 px-2.5 py-1.5 text-xs text-black/60"
                        >
                          <X aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className="line-clamp-2 text-sm font-semibold text-black">
                          {item.alt || 'Sin texto alternativo'}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-black/50">
                          {item.filename}
                          {item.filesize ? ` · ${formatFileSize(item.filesize)}` : ''}
                          {item.width && item.height ? ` · ${item.width}×${item.height}` : ''}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-black/8 pt-2.5">
                        {url ? (
                          <button
                            type="button"
                            onClick={() => void copyUrl(url)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-black/60 hover:bg-[#F6F5F3] hover:text-black"
                          >
                            <Copy aria-hidden="true" className="h-3 w-3" />
                            URL
                          </button>
                        ) : (
                          <span />
                        )}

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(item.id)
                              setEditingAlt(item.alt || '')
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-black/65 hover:bg-[#F6F5F3] hover:text-black"
                          >
                            <Pencil aria-hidden="true" className="h-3 w-3" />
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            <Trash2 aria-hidden="true" className="h-3 w-3" />
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="¿Eliminar esta imagen?"
        description={`Se eliminará "${deleteTarget?.alt || deleteTarget?.filename || ''}" de la biblioteca de Payload.`}
        confirmLabel="Sí, eliminar"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
