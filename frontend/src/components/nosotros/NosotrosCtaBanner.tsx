'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { useMotionControls } from '@/components/motion/MotionContext'
import { EASE_IO, Reveal, SplitLine } from '@/components/motion/Reveal'

const ROTATING_VERBS = ['TEJER', 'FABRICAR', 'DISEÑAR', 'CREAR']

export function NosotrosCtaBanner() {
  const [wordIndex, setWordIndex] = useState(0)
  const { paused } = useMotionControls()

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_VERBS.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section className="w-full bg-[#141414] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Massive 3-Line Display Headline with Rotating Red Verb */}
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-extrabold leading-[0.96] tracking-[-0.03em] uppercase text-white sm:text-6xl lg:text-[4.5rem]">
              <span className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
                <span>Vamos a</span>
                <span className="relative inline-block overflow-hidden align-bottom text-[#EA1F22]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_VERBS[wordIndex]}
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-105%', opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE_IO }}
                      className="inline-block will-change-transform"
                    >
                      {ROTATING_VERBS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
              <SplitLine index={1}>la cinta</SplitLine>
              <SplitLine index={2}>a tu medida.</SplitLine>
            </h2>
          </div>

          {/* Right Meta + Red Pill CTA + Copy Email */}
          <Reveal delay={0.15} className="lg:col-span-4">
            <div className="flex flex-col items-start lg:pl-6">
              <div className="font-mono text-[10px] leading-relaxed tracking-[0.14em] uppercase text-white/55">
                <div>ATENCIÓN DIRECTA DE PLANTA · PUEBLA</div>
                <div>ENVÍOS A TODA LA REPÚBLICA MEXICANA</div>
              </div>

              <div className="mt-5">
                <Link
                  href="/contacto"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#EA1F22] px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
                >
                  Cotizar proyecto
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <a
                href={`mailto:${COMPANY.emails.primary}`}
                className="mt-5 inline-flex items-center gap-2 border-b border-white/35 pb-1 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-white/80 transition hover:border-[#EA1F22] hover:text-white"
              >
                <span>{COMPANY.emails.primary}</span>
                <Mail className="h-3.5 w-3.5 text-white/60" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
