import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { getBlogPosts } from '@/lib/payload'
import { Reveal, SplitLine } from '@/components/motion/Reveal'
import { BlogListClient } from '@/components/blog/BlogListClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog Técnico',
  description:
    'Artículos y guías técnicas sobre cintas rígidas, materiales textiles, cabeteado y fabricación a la medida por Cintas Malena.',
}

export default async function BlogPage() {
  const { posts } = await getBlogPosts(24)

  return (
    <div>
      {/* Dark Editorial Hero — matching Nosotros & Productos guide, flush at y=0 */}
      <section className="bg-[#0F0F0F] pt-36 pb-24 text-white sm:pt-44 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase sm:text-5xl lg:text-[3.5rem]">
              <SplitLine index={0} immediate innerClassName="text-white">
                Conocimiento textil,
              </SplitLine>
              <SplitLine index={1} immediate className="mt-1" innerClassName="text-[#EA1F22]">
                guías y novedades.
              </SplitLine>
            </h1>

            <Reveal immediate delay={0.28}>
              <p className="mt-7 max-w-xl text-base leading-relaxed font-normal text-white/80 sm:text-lg">
                Artículos sobre selección de fibras, medidas de 5 mm a 5 cm, acabados de cabeteado y
                soluciones textiles a la medida para tu industria.
              </p>
            </Reveal>

            <Reveal immediate delay={0.38}>
              <div className="mt-9">
                <a
                  href={COMPANY.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#EA1F22] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
                >
                  Cotiza tu proyecto
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dynamic Articles Section (Payload CMS) */}
      <section id="articulos" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={posts} />
        </div>
      </section>
    </div>
  )
}
