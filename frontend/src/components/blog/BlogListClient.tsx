'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import { formatSpanishDate, type BlogPost } from '@/lib/payload'
import { SITE_IMAGES } from '@/data/images'
import { Reveal, SplitLine } from '@/components/motion/Reveal'

export function BlogListClient({ posts }: { posts: BlogPost[] }) {
  return (
    <div>
      {/* Section Heading */}
      <div className="mb-12">
        <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.35rem]">
          <SplitLine index={0}>Artículos recientes</SplitLine>
          <SplitLine index={1} className="mt-1" innerClassName="text-[#EA1F22]">
            de la industria textil.
          </SplitLine>
        </h2>
      </div>

      {/* Articles Grid — matching FeaturedProducts square equal-height cards */}
      <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, idx) => (
          <Reveal key={post.id} delay={(idx % 3) * 0.09} className="h-full">
            <Link
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-none border border-black/20 bg-[#F6F5F3] transition-colors duration-300 hover:border-[#EA1F22] hover:bg-white"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden border-b border-black/15 bg-white">
                  <img
                    src={post.coverImage || SITE_IMAGES.workshopSpools}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                  />
                </div>

                <div className="p-6 pb-0">
                  {post.category?.name && (
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-black/55">
                        {post.category.name}
                      </span>
                    </div>
                  )}

                  <h3 className="mt-3.5 text-lg font-bold leading-snug tracking-tight text-black transition-colors group-hover:text-[#EA1F22] sm:text-xl">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed font-normal text-black/65">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/15 p-6 pt-4">
                <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.08em] uppercase text-black/50">
                  <span>{formatSpanishDate(post.publishedAt)}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readingTime ?? 4} min
                  </span>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#EA1F22] transition group-hover:text-[#B8211F]">
                  Leer
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
