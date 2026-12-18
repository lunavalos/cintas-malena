'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SITE_IMAGES } from '@/data/images'
import { Reveal, SplitLine } from '@/components/motion/Reveal'

const PILLARS = [
  {
    number: '01',
    title: 'Traje a la medida',
    text: 'Más que un catálogo prefabricado, desarrollamos el ancho, color, densidad y material exacto que tu producción requiere.',
  },
  {
    number: '02',
    title: 'Desde 5 mm hasta 5 cm',
    text: 'Tejido de precisión en poliéster, algodón y polipropileno, además de elástico entorchado, cordón e hilaza.',
  },
  {
    number: '03',
    title: 'Cabeteado profesional',
    text: 'Colocación de puntas de acetato listas para pants, sudaderas, agujetas y bolsas directo a tu línea de confección.',
  },
]

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.25rem] xl:text-[2.45rem]">
              <SplitLine index={0} innerClassName="lg:whitespace-nowrap">
                Fabricamos cintas rígidas
              </SplitLine>
              <SplitLine
                index={1}
                className="mt-1"
                innerClassName="text-[#EA1F22] lg:whitespace-nowrap"
              >
                a la medida de tu empresa.
              </SplitLine>
            </h2>

            <Reveal delay={0.14}>
              <p className="mt-6 text-base leading-relaxed font-light text-black/75 sm:text-lg">
                Somos una empresa 100% poblana con más de 40 años de experiencia dedicada a la
                fabricación de cinta rígida tejida y soluciones textiles especializadas.
              </p>
              <p className="mt-4 text-base leading-relaxed font-light text-black/75">
                Nos distinguimos por la excelencia en nuestros materiales, personal altamente
                capacitado y atención personalizada para resolver los retos técnicos de las
                industrias textil, automotriz, quirúrgica, de calzado y confección.
              </p>

              <div className="mt-8">
                <Link
                  href="/nosotros"
                  className="group relative inline-flex items-center overflow-hidden rounded-full border border-black px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-black transition-colors duration-300 hover:border-[#EA1F22] hover:text-white"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-[#EA1F22] transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-x-0"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2.5">
                    Conoce nuestra historia
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Clean Borderless Image */}
          <div className="lg:col-span-6">
            <Reveal delay={0.18}>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={SITE_IMAGES.industrialLoom}
                  alt="Telar industrial tejiendo cintas rígidas de Cintas Malena"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.045]"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* 3 Swiss Editorial Divided Cells (top/bottom hairline rules + vertical dividers) */}
        <Reveal delay={0.1}>
          <div className="mt-16 grid divide-y divide-black/15 border-y border-black/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 transition-colors md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]"
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                    {pillar.number}
                  </span>
                  <h3 className="ml-1 text-lg font-bold tracking-tight text-black sm:text-xl">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed font-normal text-black/65">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
