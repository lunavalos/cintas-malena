'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Check, Search, Upload, X } from 'lucide-react'
import {
  type AdminMedia,
  resolveMediaUrl,
  uploadMediaFile,
} from './types'

interface MediaPickerDialogProps {
  open: boolean
  mediaList: AdminMedia[]
  selectedId?: string | number | null
  onSelect: (media: AdminMedia) => void
  onUploaded: (media: AdminMedia) => void
  onClose: () => void
}

export function MediaPickerDialog({
  open,
  mediaList,
  selectedId,
  onSelect,
  onUploaded,
  onClose,
}: MediaPickerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const searchId = useId()
  const altId = useId()

  const [query, setQuery] = useState('')
  const [uploadAlt, setUploadAlt] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      setQuery('')
      setUploadAlt('')
      setUploadError(null)
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Fallback for browsers without native closedby="any" support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !open) return
    if (
      typeof HTMLDialogElement !== 'undefined' &&
      'closedBy' in HTMLDialogElement.prototype
    ) {
      return
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
    }

    let pressedOutside = false
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close()
    }

    dialog.addEventListener('pointerdown', onDown)
    dialog.addEventListener('pointerup', onUp)
    return () => {
      dialog.removeEventListener('pointerdown', onDown)
      dialog.removeEventListener('pointerup', onUp)
    }
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return mediaList
    return mediaList.filter(
      (item) =>
        item.alt?.toLowerCase().includes(q) ||
        item.filename?.toLowerCase().includes(q),
    )
  }, [mediaList, query])

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)
    setUploadError(null)

    const defaultAlt =
      uploadAlt.trim() ||
      file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')

    const result = await uploadMediaFile(file, defaultAlt)
    setUploading(false)
    if (fileInputRef.current) fileInputRef.current.value = ''

    if (!result.ok || !result.doc) {
      setUploadError(result.errorMessage || 'Error al subir la imagen.')
      return
    }

    onUploaded(result.doc)
    onSelect(result.doc)
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = ''
        if (open) onClose()
      }}
      className="cm-dialog m-auto max-h-[88dvh] w-[min(56rem,calc(100dvw-2rem))] overflow-hidden rounded-2xl border border-black/15 bg-white p-0 text-black shadow-2xl"
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
          <div>
            <h1 id={titleId} className="text-lg font-bold text-black">
              Seleccionar o subir imagen
            </h1>
            <p className="text-xs text-black/60">
              Elige una imagen de la biblioteca de Payload o sube una nueva desde tu equipo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar selector de imágenes"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-black/12 text-black/60 transition-colors hover:bg-[#F6F5F3] hover:text-black"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-3 border-b border-black/10 bg-[#F6F5F3] px-6 py-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-5">
            <label htmlFor={altId} className="block text-xs font-semibold text-black">
              Texto alternativo SEO (opcional)
            </label>
            <input
              id={altId}
              type="text"
              value={uploadAlt}
              onChange={(e) => setUploadAlt(e.target.value)}
              placeholder="ej. Carrete de cinta rígida roja"
              className="mt-1 min-h-[42px] w-full rounded-xl border border-black/15 bg-white px-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
            />
          </div>

          <div className="sm:col-span-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#EA1F22] px-4 text-sm font-bold text-white transition-colors hover:bg-[#B8211F] disabled:opacity-60"
            >
              <Upload aria-hidden="true" className="h-4 w-4" />
              <span>{uploading ? 'Subiendo...' : 'Subir imagen'}</span>
            </button>
          </div>

          <search className="sm:col-span-4">
            <label htmlFor={searchId} className="block text-xs font-semibold text-black">
              Buscar en biblioteca
            </label>
            <div className="relative mt-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45"
              />
              <input
                id={searchId}
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nombre o texto alt..."
                className="min-h-[42px] w-full rounded-xl border border-black/15 bg-white pl-9 pr-3 text-sm text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>
          </search>

          {uploadError && (
            <p role="alert" className="text-xs font-medium text-red-600 sm:col-span-12">
              {uploadError}
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-black/20 py-12 text-center text-sm text-black/60">
              No se encontraron imágenes. Puedes subir una nueva arriba.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const url = resolveMediaUrl(item)
                const isSelected =
                  selectedId !== undefined &&
                  selectedId !== null &&
                  String(selectedId) === String(item.id)

                return (
                  <button
                    key={String(item.id)}
                    type="button"
                    onClick={() => {
                      onSelect(item)
                      onClose()
                    }}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-[#EA1F22] ${
                      isSelected
                        ? 'border-[#EA1F22] ring-2 ring-[#EA1F22]/40'
                        : 'border-black/12 hover:border-black/45'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F5F3]">
                      {url ? (
                        <img
                          src={url}
                          alt={item.alt || item.filename || 'Imagen'}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-black/50">
                          Sin vista previa
                        </div>
                      )}

                      {isSelected && (
                        <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EA1F22] text-white shadow">
                          <Check aria-hidden="true" className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                      )}
                    </div>

                    <div className="p-2.5">
                      <span className="block truncate text-xs font-semibold text-black">
                        {item.alt || item.filename}
                      </span>
                      {item.filename && (
                        <span className="mt-0.5 block truncate text-[11px] text-black/55">
                          {item.filename}
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
