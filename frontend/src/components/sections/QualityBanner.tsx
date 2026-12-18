'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { Reveal, SplitLine } from '@/components/motion/Reveal'

const QUALITY_POINTS = [
  {
    number: '01',
    title: 'Fabricación a la Medida',
    text: 'Más que un catálogo prefabricado, adaptamos materiales, colores, diseños y anchos de 5 mm a 5 cm a cada proyecto.',
  },
  {
    number: '02',
    title: 'Cobertura Nacional',
    text: `${COMPANY.shippingCoverage} con atención personalizada para cada comprador.`,
  },
  {
    number: '03',
    title: 'Más de 40 Años en Puebla',
    text: 'Empresa 100% poblana con personal calificado y capacitado para ofrecer cintas y acabados de alta calidad.',
  },
]

export function QualityBanner() {
  return (
    <section className="bg-white py-24 text-black sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Row: Two-Line Black/Red SplitLine Headline + Sweep Pill CTA */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.35rem] xl:text-[2.6rem]">
              <SplitLine index={0} innerClassName="lg:whitespace-nowrap">
                La perfección en cada cinta
              </SplitLine>
              <SplitLine
                index={1}
                className="mt-1"
                innerClassName="text-[#EA1F22] lg:whitespace-nowrap"
              >
                conserva tu preferencia.
              </SplitLine>
            </h2>

            <Reveal delay={0.14}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed font-light text-black/70">
                Cada metro de cinta fabricado en nuestra planta de Puebla pasa por estrictos
                estándares de calidad, resistencia y seguridad textil.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="flex lg:col-span-4 lg:justify-end">
            <Link
              href="/contacto"
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-black px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-black transition-colors duration-300 hover:border-[#EA1F22] hover:text-white"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-[#EA1F22] transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-x-0"
              />
              <span className="relative z-10 inline-flex items-center gap-2.5 whitespace-nowrap">
                ¡Llámanos y cotiza!
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Bottom 3-Column Swiss Hairline Divided Row */}
        <Reveal delay={0.1}>
          <div className="mt-14 grid divide-y divide-black/15 border-y border-black/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {QUALITY_POINTS.map((point) => (
              <div
                key={point.number}
                className="py-8 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]"
                  />
                  <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                    {point.number}
                  </span>
                  <h3 className="ml-1 text-lg font-bold tracking-tight text-black">
                    {point.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-black/65">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
