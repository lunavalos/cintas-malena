'use client'

import React from 'react'
import { Pause, Play } from 'lucide-react'
import { useMotionControls } from './MotionContext'

const TOP_ITEMS = [
  'CINTA RÍGIDA TEJIDA',
  '5 MM A 5 CM DE ANCHO',
  'POLIÉSTER · ALGODÓN · POLIPROPILENO',
  'ELÁSTICO ENTORCHADO',
  'CABETEADO CON PUNTAS DE ACETATO',
  'FABRICACIÓN A LA MEDIDA',
]

const BOTTOM_ITEMS = [
  'INDUSTRIA TEXTIL',
  'AUTOMOTRIZ',
  'QUIRÚRGICA Y MÉDICA',
  'CALZADO Y MARROQUINERÍA',
  'CONFECCIÓN DE ROPA',
  'ENVÍOS A TODA LA REPÚBLICA MEXICANA',
]

export function KineticMarquee() {
  const { paused, togglePaused } = useMotionControls()

  return (
    <section
      aria-label="Capacidades e industrias de Cintas Malena"
      className="relative border-y border-black/10 bg-white"
    >
      {/* Top Dark Strip */}
      <div className="overflow-hidden bg-[#0A0A0A] py-3.5 text-white">
        <div className="animate-marquee-left flex w-max items-center whitespace-nowrap">
          {[...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center">
              <span className="px-6 text-xs font-bold tracking-[0.2em] uppercase sm:text-sm">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 bg-[#EA1F22]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Light Editorial Strip */}
      <div className="overflow-hidden bg-[#F6F5F3] py-3 text-black">
        <div className="animate-marquee-right flex w-max items-center whitespace-nowrap">
          {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center">
              <span className="px-6 text-xs font-semibold tracking-[0.18em] uppercase text-black/80 sm:text-sm">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-6 rounded-full bg-[#EA1F22]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Pause Animations Control (inspired by miguelrecio.es) */}
      <div className="absolute right-4 -bottom-4 z-10 sm:right-8">
        <button
          type="button"
          onClick={togglePaused}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-black shadow-sm transition hover:border-[#EA1F22] hover:text-[#EA1F22]"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3 fill-current" />
              Reanudar animaciones
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" />
              Pausar animaciones
            </>
          )}
        </button>
      </div>
    </section>
  )
}
