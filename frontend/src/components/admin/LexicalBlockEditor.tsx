'use client'

import {
  ArrowDown,
  ArrowUp,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Pilcrow,
  Trash2,
} from 'lucide-react'
import type { EditableRichBlock, RichBlockKind } from './types'

interface LexicalBlockEditorProps {
  label?: string
  hint?: string
  blocks: EditableRichBlock[]
  onChange: (next: EditableRichBlock[]) => void
}

const KIND_LABELS: Record<RichBlockKind, string> = {
  paragraph: 'Párrafo',
  h2: 'Subtítulo H2',
  h3: 'Subtítulo H3',
  bullet: 'Lista con viñetas (una por línea)',
  number: 'Lista numerada (una por línea)',
}

export function LexicalBlockEditor({
  label,
  hint,
  blocks,
  onChange,
}: LexicalBlockEditorProps) {
  const addBlock = (kind: RichBlockKind) => {
    onChange([...blocks, { kind, text: '' }])
  }

  const updateBlock = (index: number, patch: Partial<EditableRichBlock>) => {
    const next = [...blocks]
    next[index] = { ...next[index], ...patch }
    onChange(next)
  }

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= blocks.length) return
    const next = [...blocks]
    const [removed] = next.splice(index, 1)
    next.splice(target, 0, removed)
    onChange(next)
  }

  const removeBlock = (index: number) => {
    const next = blocks.filter((_, i) => i !== index)
    onChange(next.length > 0 ? next : [{ kind: 'paragraph', text: '' }])
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2.5">
        {(label || hint) && (
          <div>
            {label && <span className="block text-sm font-bold text-black">{label}</span>}
            {hint && <p className="mt-0.5 text-xs text-black/60">{hint}</p>}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { kind: 'paragraph', label: 'Párrafo', Icon: Pilcrow },
              { kind: 'h2', label: 'H2', Icon: Heading2 },
              { kind: 'h3', label: 'H3', Icon: Heading3 },
              { kind: 'bullet', label: 'Lista', Icon: List },
              { kind: 'number', label: 'Numerada', Icon: ListOrdered },
            ] as const
          ).map(({ kind, label: btnLabel, Icon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => addBlock(kind)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-black/15 bg-[#F6F5F3] px-2.5 py-1.5 text-xs font-semibold text-black transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              <span>+ {btnLabel}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {blocks.map((block, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-black/12 bg-[#F6F5F3]/75 p-3.5"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <select
                value={block.kind}
                aria-label={`Tipo de fragmento ${idx + 1}`}
                onChange={(e) =>
                  updateBlock(idx, { kind: e.target.value as RichBlockKind })
                }
                className="rounded-lg border border-black/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              >
                {Object.entries(KIND_LABELS).map(([k, text]) => (
                  <option key={k} value={k}>
                    {text}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  aria-label="Subir fragmento"
                  onClick={() => moveBlock(idx, -1)}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-black/60 hover:bg-black/8 disabled:opacity-25"
                >
                  <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === blocks.length - 1}
                  aria-label="Bajar fragmento"
                  onClick={() => moveBlock(idx, 1)}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-black/60 hover:bg-black/8 disabled:opacity-25"
                >
                  <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Eliminar fragmento"
                  onClick={() => removeBlock(idx)}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {block.kind === 'h2' || block.kind === 'h3' ? (
              <input
                type="text"
                value={block.text}
                onChange={(e) => updateBlock(idx, { text: e.target.value })}
                placeholder={
                  block.kind === 'h2'
                    ? 'Escribe un subtítulo principal...'
                    : 'Escribe un subtítulo secundario...'
                }
                className={`min-h-[44px] w-full rounded-lg border border-black/15 bg-white px-3 text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22] ${
                  block.kind === 'h2' ? 'text-lg font-bold' : 'text-base font-bold'
                }`}
              />
            ) : (
              <textarea
                rows={4}
                value={block.text}
                onChange={(e) => updateBlock(idx, { text: e.target.value })}
                placeholder={
                  block.kind === 'paragraph'
                    ? 'Escribe el contenido del párrafo...'
                    : 'Escribe cada elemento en una línea separada...'
                }
                className="w-full rounded-lg border border-black/15 bg-white p-3 text-base leading-relaxed text-black focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
