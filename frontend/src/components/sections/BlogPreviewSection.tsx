import React from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { formatSpanishDate, type BlogPost } from '@/lib/payload'
import { SITE_IMAGES } from '@/data/images'
import { Reveal } from '@/components/motion/Reveal'

export function BlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#EA1F22]">
                04 · Blog Técnico · Payload CMS
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-black sm:text-5xl">
                Guías, calidad y novedades
                <br />
                de la industria textil.
              </h2>
            </div>

            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-black transition hover:text-[#EA1F22]"
            >
              Explorar el blog
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {posts.slice(0, 3).map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#F6F5F3] transition-all duration-300 hover:-translate-y-1 hover:border-[#EA1F22] hover:bg-white hover:shadow-[0_16px_38px_rgba(0,0,0,0.06)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={post.coverImage || SITE_IMAGES.workshopSpools}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {post.category?.name && (
                    <span className="absolute top-3 left-3 rounded-full bg-[#EA1F22] px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase text-white">
                      {post.category.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs text-black/55">
                      <span>{formatSpanishDate(post.publishedAt)}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingTime ?? 4} min
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-black transition group-hover:text-[#EA1F22]">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-sm font-light text-black/70">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-[#EA1F22]">
                    Leer más
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
