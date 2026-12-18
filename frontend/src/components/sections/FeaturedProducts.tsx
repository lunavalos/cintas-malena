'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PRODUCT_CATALOG } from '@/data/products'
import { COMPANY } from '@/data/company'
import { Reveal, SplitLine } from '@/components/motion/Reveal'

export function FeaturedProducts() {
  const featured = PRODUCT_CATALOG.filter((p) => p.featured)

  return (
    <section className="bg-[#F6F5F3] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.25rem] xl:text-[2.45rem]">
              <SplitLine index={0} innerClassName="lg:whitespace-nowrap">
                Alta calidad en cinta rígida
              </SplitLine>
              <SplitLine
                index={1}
                className="mt-1"
                innerClassName="text-[#EA1F22] lg:whitespace-nowrap"
              >
                y acabados textiles a medida.
              </SplitLine>
            </h2>
          </div>

          <Reveal delay={0.14}>
            <Link
              href="/productos"
              className="group inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-black transition hover:text-[#EA1F22]"
            >
              Ver los 20 tipos de cintas
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delay={(idx % 3) * 0.09} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-none border border-black/20 bg-[#F6F5F3] transition-colors duration-300 hover:border-[#EA1F22] hover:bg-white">
                <div>
                  {product.image && (
                    <div className="aspect-[16/10] overflow-hidden border-b border-black/15 bg-white">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                      />
                    </div>
                  )}

                  <div className="p-6 pb-0">
                    <h3 className="text-lg font-bold tracking-tight text-black transition-colors group-hover:text-[#EA1F22] sm:text-xl">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed font-normal text-black/65">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-black/15 p-6 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {product.materials.map((m) => (
                        <span
                          key={m}
                          className="rounded-none border border-black/15 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase text-black/75"
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    <a
                      href={COMPANY.whatsapp.getUrl(
                        `Hola Cintas Malena, me interesa cotizar: ${product.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#EA1F22] transition hover:text-[#B8211F]"
                    >
                      Cotizar
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
