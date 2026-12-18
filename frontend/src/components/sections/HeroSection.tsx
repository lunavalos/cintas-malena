'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { SITE_IMAGES, SITE_VIDEOS } from '@/data/images'
import { useMotionControls } from '@/components/motion/MotionContext'
import { EASE_IO, Reveal, SplitLine } from '@/components/motion/Reveal'

const ROTATING_SECTORS = [
  'TEXTIL.',
  'AUTOMOTRIZ.',
  'QUIRÚRGICA.',
  'DE CALZADO.',
  'CONFECCIÓN.',
]

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0)
  const { paused } = useMotionControls()

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_SECTORS.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#0A0A0A] pt-28 pb-16 text-white">
      {/* Full-bleed background video with clean dark vignette */}
      <div className="pointer-events-none absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={SITE_IMAGES.heroBlackWave}
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-50"
        >
          <source src={SITE_VIDEOS.heroIndex} type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]/55" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-4xl">
            {/* Line-masked split reveal on load (1.1s expo-out, 90ms stagger per line) */}
            <h1 className="text-4xl font-bold leading-[1.02] tracking-tight uppercase text-white sm:text-6xl lg:text-[4.5rem]">
              <SplitLine index={0} immediate>
                Cinta rígida tejida
              </SplitLine>
              <SplitLine index={1} immediate>
                para la industria
              </SplitLine>
              <SplitLine index={2} immediate>
                <span className="relative inline-block min-h-[1.12em] overflow-hidden align-top text-[#EA1F22]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_SECTORS[wordIndex]}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-110%' }}
                      transition={{ duration: 0.55, ease: EASE_IO }}
                      className="inline-block will-change-transform"
                    >
                      {ROTATING_SECTORS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </SplitLine>
            </h1>

            <Reveal immediate delay={0.27}>
              <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-white/75 sm:text-lg">
                Fabricantes de cinta rígida, elástico entorchado, agujetas y cordón a la medida desde
                Puebla para toda la República Mexicana.
              </p>
            </Reveal>

            <Reveal immediate delay={0.36}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={COMPANY.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#EA1F22] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
                >
                  Cotiza tu proyecto
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <Link
                  href="/productos"
                  className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/55 px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition-colors duration-300 hover:border-[#EA1F22]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-[#EA1F22] transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-x-0"
                  />
                  <span className="relative z-10 inline-flex items-center gap-2.5">
                    Ver productos
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
