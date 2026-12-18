'use client'

import React from 'react'
import { useLivePreview } from '@payloadcms/live-preview-react'
import { User } from 'lucide-react'
import {
  normalizePost,
  PAYLOAD_URL,
  type BlogPost,
} from '@/lib/payload'
import { LexicalRenderer } from './LexicalRenderer'
import { BlockRenderer } from './BlockRenderer'

interface BlogPostLiveViewProps {
  initialPost: BlogPost
  rawDoc: Record<string, unknown> | null
  isPreview?: boolean
}

/**
 * Renders the blog article at full site width (max-w-7xl) with the cover image
 * as the dark Hero backdrop, subscribing to Payload CMS Live Preview updates.
 */
export function BlogPostLiveView({
  initialPost,
  rawDoc,
  isPreview = false,
}: BlogPostLiveViewProps) {
  const { data } = useLivePreview<Record<string, unknown>>({
    initialData: rawDoc ?? (initialPost as unknown as Record<string, unknown>),
    serverURL: PAYLOAD_URL,
    depth: 2,
  })

  const hasLiveData = Boolean(data && Object.keys(data).length > 0)
  const post =
    (isPreview || rawDoc) && hasLiveData ? normalizePost(data) : initialPost
  const hasBlocks = Array.isArray(post.layout) && post.layout.length > 0

  return (
    <article className="bg-white">
      {/* Article Hero with Cover Image Backdrop — flush at y=0, full max-w-7xl site width */}
      <header className="relative overflow-hidden bg-[#0F0F0F] pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
        {post.coverImage && (
          <div className="pointer-events-none absolute inset-0">
            <img
              src={post.coverImage}
              alt={post.title || 'Portada del artículo'}
              className="h-full w-full object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/75 to-[#0F0F0F]/65" />
          </div>
        )}

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            {post.category?.name && (
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-white">
                <span className="inline-block h-1.5 w-1.5 bg-[#EA1F22]" />
                <span>{post.category.name}</span>
              </div>
            )}

            <h1 className="mt-5 max-w-5xl text-3xl font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem]">
              {post.title || 'Sin título'}
            </h1>

            {post.excerpt && (
              <p className="mt-5 max-w-3xl text-base leading-relaxed font-normal text-white/80 sm:text-lg">
                {post.excerpt}
              </p>
            )}

            <div className="mt-6 flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-white/65">
              <User className="h-3.5 w-3.5 text-[#EA1F22]" />
              <span>Por {post.authorName || 'Equipo Cintas Malena'}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Dynamic Blocks / Rich Text Body — clean full max-w-7xl site width */}
      <div className="w-full px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          {hasBlocks && post.layout ? (
            <BlockRenderer blocks={post.layout} />
          ) : post.content ? (
            <LexicalRenderer content={post.content} />
          ) : null}
        </div>
      </div>
    </article>
  )
}
