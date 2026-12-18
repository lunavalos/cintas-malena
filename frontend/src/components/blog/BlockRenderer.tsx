'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import {
  resolveMediaUrl,
  type CtaBlockData,
  type FaqBlockData,
  type FeaturesBlockData,
  type ImageTextBlockData,
  type PostBlock,
} from '@/lib/payload'
import { LexicalRenderer } from './LexicalRenderer'

function ImageTextBlockView({ block }: { block: ImageTextBlockData }) {
  const imageSrc = resolveMediaUrl(block.image, block.imageUrl)
  const imageLeft = block.imagePosition === 'left'

  return (
    <section className="my-12 grid items-center gap-8 border-y border-black/15 py-10 md:grid-cols-12">
      {imageSrc && (
        <div
          className={`overflow-hidden border border-black/15 bg-[#F6F5F3] md:col-span-6 ${
            imageLeft ? 'md:order-1' : 'md:order-2'
          }`}
        >
          <img
            src={imageSrc}
            alt={block.title || 'Imagen del artículo'}
            className="aspect-[4/3] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.045]"
          />
        </div>
      )}

      <div
        className={`${imageSrc ? 'md:col-span-6' : 'md:col-span-12'} ${
          imageLeft ? 'md:order-2' : 'md:order-1'
        }`}
      >
        {block.title && (
          <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] uppercase text-black sm:text-3xl">
            {block.title}
          </h2>
        )}
        {block.text && (
          <p className="mt-4 text-base leading-relaxed font-normal text-black/75">
            {block.text}
          </p>
        )}
      </div>
    </section>
  )
}

function CtaBlockView({ block }: { block: CtaBlockData }) {
  const isDark = block.theme !== 'light'
  const href = block.buttonUrl || '/contacto'
  const isExternal = href.startsWith('http')

  return (
    <section
      className={`my-12 px-7 py-10 sm:px-10 sm:py-12 ${
        isDark
          ? 'bg-[#141414] text-white'
          : 'border border-black/20 bg-[#F6F5F3] text-black'
      }`}
    >
      <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <div className="max-w-xl">
          {block.eyebrow && (
            <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="inline-block h-1.5 w-1.5 bg-[#EA1F22]" />
              <span className={isDark ? 'text-white/60' : 'text-black/55'}>
                {block.eyebrow}
              </span>
            </div>
          )}

          {block.title && (
            <h2
              className={`mt-3 text-2xl font-extrabold leading-[1.02] tracking-[-0.02em] uppercase sm:text-3xl ${
                isDark ? 'text-white' : 'text-black'
              }`}
            >
              {block.title}
            </h2>
          )}

          {block.description && (
            <p
              className={`mt-3 text-sm leading-relaxed ${
                isDark ? 'text-white/75' : 'text-black/70'
              }`}
            >
              {block.description}
            </p>
          )}
        </div>

        {block.buttonLabel &&
          (isExternal ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#EA1F22] px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
            >
              {block.buttonLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          ) : (
            <Link
              href={href}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#EA1F22] px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
            >
              {block.buttonLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ))}
      </div>
    </section>
  )
}

function FeaturesBlockView({ block }: { block: FeaturesBlockData }) {
  const items = block.items ?? []
  if (items.length === 0) return null

  return (
    <section className="my-12">
      {block.title && (
        <h2 className="mb-6 text-2xl font-extrabold tracking-[-0.02em] uppercase text-black sm:text-3xl">
          {block.title}
        </h2>
      )}

      <div className="grid divide-y divide-black/15 border-y border-black/15 md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map((item, idx) => (
          <div
            key={item.id ?? idx}
            className="py-6 md:px-6 first:md:pl-0 last:md:pr-0"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
              <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                {String(idx + 1).padStart(2, '0')}
              </span>
              {item.title && (
                <h3 className="ml-1 text-base font-bold tracking-tight text-black">
                  {item.title}
                </h3>
              )}
            </div>
            {item.description && (
              <p className="mt-3 text-sm leading-relaxed text-black/65">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function FaqBlockView({ block }: { block: FaqBlockData }) {
  const items = block.items ?? []
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (items.length === 0) return null

  return (
    <section className="my-12">
      {block.title && (
        <h2 className="mb-6 text-2xl font-extrabold tracking-[-0.02em] uppercase text-black sm:text-3xl">
          {block.title}
        </h2>
      )}

      <div className="divide-y divide-black/15 border-y border-black/15">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={item.id ?? idx} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="flex items-center gap-3 text-base font-bold text-black">
                  <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                  <span>{item.question}</span>
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-black/20 text-[#EA1F22]">
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>

              {isOpen && item.answer && (
                <p className="mt-3 pl-5 text-sm leading-relaxed text-black/70">
                  {item.answer}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function BlockRenderer({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div>
      {blocks.map((block, index) => {
        const key = block.id ?? `${block.blockType}-${index}`
        switch (block.blockType) {
          case 'richText':
            return block.content ? (
              <div key={key} className="my-6">
                <LexicalRenderer content={block.content} />
              </div>
            ) : null
          case 'imageText':
            return <ImageTextBlockView key={key} block={block} />
          case 'cta':
            return <CtaBlockView key={key} block={block} />
          case 'features':
            return <FeaturesBlockView key={key} block={block} />
          case 'faq':
            return <FaqBlockView key={key} block={block} />
          default:
            return null
        }
      })}
    </div>
  )
}
