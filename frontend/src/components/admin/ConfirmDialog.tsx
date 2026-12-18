'use client'

import { useEffect, useId, useRef } from 'react'
import { AlertTriangle } from 'lucide-react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  busy?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Eliminar',
  cancelLabel = 'Cancelar',
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = () => {
    const dialog = dialogRef.current
    if (dialog) dialog.returnValue = ''
    if (open) onCancel()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      className="cm-dialog m-auto w-[min(28rem,calc(100dvw-2rem))] rounded-2xl border border-black/15 bg-white p-6 text-black shadow-2xl"
    >
      <div className="flex items-start gap-3.5">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#EA1F22]">
          <AlertTriangle aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h1 id={titleId} className="text-lg font-bold text-black">
            {title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-black/65">{description}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <button
          type="button"
          autoFocus
          disabled={busy}
          onClick={onCancel}
          className="min-h-[42px] cursor-pointer rounded-xl border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#F6F5F3] focus-visible:outline-2 focus-visible:outline-black disabled:opacity-60"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onConfirm}
          className="min-h-[42px] cursor-pointer rounded-xl bg-[#EA1F22] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B8211F] focus-visible:outline-2 focus-visible:outline-[#EA1F22] disabled:opacity-60"
        >
          {busy ? 'Eliminando...' : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
