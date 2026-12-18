'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SECTORS } from '@/data/products'
import { COMPANY } from '@/data/company'
import { EASE_EXPO, Reveal } from '@/components/motion/Reveal'

function splitLastWord(text: string): { prefix: string; last: string } {
  const parts = text.trim().split(/\s+/)
  if (parts.length <= 1) return { prefix: '', last: text }
  const last = parts.pop() || ''
  return { prefix: parts.join(' '), last }
}

export function SectorsShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const sectionInView = useInView(sectionRef, { once: true, amount: 0.15 })
  const [activeId, setActiveId] = useState(SECTORS[0].id)
  const activeSector = SECTORS.find((s) => s.id === activeId) ?? SECTORS[0]
  const titleParts = splitLastWord(activeSector.name)

  return (
    <section ref={sectionRef} className="bg-[#0F0F0F] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Full-Width Active Sector Headline — triggers on scroll into view AND on sector switch */}
        <div className="overflow-hidden pb-1">
          <AnimatePresence mode="wait">
            <motion.h2
              key={activeSector.id}
              initial={{ y: '108%' }}
              animate={sectionInView ? { y: '0%' } : { y: '108%' }}
              exit={{ y: '-108%' }}
              transition={{ duration: 1.15, ease: EASE_EXPO }}
              className="text-4xl font-extrabold leading-none tracking-[-0.03em] uppercase text-white sm:text-5xl lg:text-6xl"
            >
              {titleParts.prefix && <>{titleParts.prefix} </>}
              <span className="text-[#EA1F22]">{titleParts.last}</span>
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Main 2-Column Split: Details & Interactive List Left, Clean Framed Photo Right */}
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, y: 24 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.95, delay: 0.08, ease: EASE_EXPO }}
              >
                <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {activeSector.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Hairline Sector Rows — click only */}
            <Reveal delay={0.14}>
              <div className="mt-8">
                <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-white/45">
                  Cinco industrias clave
                </div>

                <div className="divide-y divide-white/15 border-y border-white/15">
                  {SECTORS.map((sector) => {
                    const isActive = sector.id === activeId
                    return (
                      <button
                        key={sector.id}
                        type="button"
                        onClick={() => setActiveId(sector.id)}
                        className="group flex w-full cursor-pointer items-center justify-between py-3.5 text-left transition-colors focus:outline-none focus-visible:text-[#EA1F22]"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-block h-1.5 w-1.5 transition-colors ${
                              isActive ? 'bg-[#EA1F22]' : 'bg-white/25 group-hover:bg-[#EA1F22]'
                            }`}
                          />
                          <span
                            className={`text-sm font-semibold transition-colors sm:text-base ${
                              isActive
                                ? 'text-white'
                                : 'text-white/60 group-hover:text-white'
                            }`}
                          >
                            {sector.name}
                          </span>
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 transition-all duration-200 ${
                            isActive
                              ? 'translate-x-1 text-[#EA1F22]'
                              : 'text-white/35 group-hover:translate-x-1 group-hover:text-white'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Bottom Micro-Meta & Direct Underlined Link */}
              <div className="mt-6 flex flex-col gap-2">
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/45">
                  ANCHOS DE 5 MM A 5 CM · FABRICACIÓN A LA MEDIDA
                </div>
                <div>
                  <a
                    href={COMPANY.whatsapp.getUrl(
                      `Hola Cintas Malena, quiero cotizar cintas para el sector: ${activeSector.name}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-b border-white/40 pb-1 font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-white transition hover:border-[#EA1F22] hover:text-[#EA1F22]"
                  >
                    Cotizar para {activeSector.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Framed Product Photograph */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
                animate={
                  sectionInView
                    ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                    : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }
                }
                exit={{ opacity: 0 }}
                transition={{ duration: 1.05, delay: 0.12, ease: EASE_EXPO }}
                className="overflow-hidden bg-[#181818]"
              >
                <img
                  src={activeSector.image}
                  alt={activeSector.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.045]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Full-Width Architectural Callout Box */}
        <Reveal delay={0.14}>
          <div className="mt-14 border border-white/15 px-6 py-7 sm:px-8 sm:py-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/50">
                  ¿FABRICACIÓN ESPECIAL?
                </div>
                <div className="mt-1.5 text-2xl font-extrabold tracking-[-0.02em] uppercase text-white sm:text-3xl">
                  A LA MEDIDA
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-sm leading-relaxed text-white/70">
                  Trabajamos directo con fábricas y talleres en toda la República Mexicana:
                  desarrollamos anchos desde 5 mm hasta 5 cm, igualación de color, cabeteado con
                  puntas de acetato y producción continua bajo especificación técnica.
                </p>
              </div>

              <div className="flex lg:col-span-3 lg:justify-end">
                <Link
                  href="/productos"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#EA1F22] px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-white transition hover:bg-[#B8211F]"
                >
                  <span className="whitespace-nowrap">Ver todos los productos</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
