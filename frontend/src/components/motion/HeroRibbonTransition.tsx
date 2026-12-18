'use client'

import React, { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'

const INITIAL_RIBBON_PATH =
  'M-40 106 C 240 46, 480 156, 780 90 C 1080 24, 1340 144, 1660 76'
const ALT_RIBBON_PATH =
  'M-40 86 C 260 130, 500 24, 780 80 C 1060 144, 1320 46, 1660 94'

const INITIAL_SHADOW_PATH =
  'M-40 120 C 240 60, 480 170, 780 104 C 1080 38, 1340 158, 1660 90'
const ALT_SHADOW_PATH =
  'M-40 100 C 260 144, 500 38, 780 94 C 1060 158, 1320 60, 1660 108'

const INITIAL_TOP_FILL_PATH =
  'M0 0 L1600 0 L1600 76 C 1340 144, 1080 24, 780 90 C 480 156, 240 46, 0 106 Z'
const ALT_TOP_FILL_PATH =
  'M0 0 L1600 0 L1600 94 C 1320 46, 1060 144, 780 80 C 500 24, 260 130, 0 86 Z'

interface SpoolState {
  xPct: number
  yPct: number
  radiusScale: number
  rotation: number
  opacity: number
  progress: number
}

interface RibbonSpoolTransitionProps {
  /** 'dark-to-light': #0A0A0A above, #FFFFFF below (Hero -> Nosotros)
   *  'light-to-dark': #FFFFFF above, #0A0A0A below (White section -> Footer)
   */
  direction?: 'dark-to-light' | 'light-to-dark'
  /** Wait until scrolled into view before unrolling (great for Footer) */
  triggerOnView?: boolean
  /** Optional custom upper fill color to seamlessly match a non-white section above */
  topFillOverride?: string
}

/**
 * Unrolling ribbon spool transition that physically divides a dark and white section
 * right along the undulating two-tone red ribbon (#EA1F22 / #B8211F).
 */
export function HeroRibbonTransition({
  direction = 'dark-to-light',
  triggerOnView = false,
  topFillOverride,
}: RibbonSpoolTransitionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.25 })
  const shouldStart = triggerOnView ? isInView : true

  const [unrolled, setUnrolled] = useState(false)
  const [spool, setSpool] = useState<SpoolState>({
    xPct: 0,
    yPct: 54,
    radiusScale: 1,
    rotation: 0,
    opacity: 1,
    progress: 0,
  })

  useEffect(() => {
    if (!shouldStart) return
    const pathEl = pathRef.current
    if (!pathEl) return

    const totalLength = pathEl.getTotalLength()
    const controls = animate(0, 1, {
      duration: 2.35,
      delay: 0.15,
      ease: [0.22, 0.85, 0.32, 1],
      onUpdate: (latest) => {
        const pt = pathEl.getPointAtLength(latest * totalLength)
        const radiusScale = 1 - latest * 0.68
        const rotation = latest * 960
        const opacity = latest > 0.92 ? Math.max(0, (1 - latest) / 0.08) : 1

        setSpool({
          xPct: (pt.x / 1600) * 100,
          yPct: (pt.y / 190) * 100,
          radiusScale,
          rotation,
          opacity,
          progress: latest,
        })
      },
      onComplete: () => {
        setUnrolled(true)
      },
    })

    return () => controls.stop()
  }, [shouldStart])

  const spoolSizePx = Math.round(92 * spool.radiusScale)
  const topFill =
    topFillOverride ?? (direction === 'dark-to-light' ? '#0A0A0A' : '#FFFFFF')
  const bottomBgClass = direction === 'dark-to-light' ? 'bg-white' : 'bg-[#0A0A0A]'

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative -mt-1 w-full overflow-hidden select-none ${bottomBgClass}`}
    >
      <svg
        viewBox="0 0 1600 190"
        fill="none"
        preserveAspectRatio="none"
        className="block h-28 w-full sm:h-36 md:h-40"
      >
        {/* Upper fill cleanly bounded by the wavy ribbon curve */}
        <motion.path
          d={INITIAL_TOP_FILL_PATH}
          fill={topFill}
          animate={
            unrolled
              ? { d: [INITIAL_TOP_FILL_PATH, ALT_TOP_FILL_PATH, INITIAL_TOP_FILL_PATH] }
              : { d: INITIAL_TOP_FILL_PATH }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Hidden reference path used to compute exact spool coordinates */}
        <path ref={pathRef} d={INITIAL_RIBBON_PATH} stroke="none" fill="none" />

        {/* Reverse fold shadow ribbon (Rojo Cinta #B8211F) */}
        <motion.path
          d={INITIAL_SHADOW_PATH}
          stroke="#B8211F"
          strokeWidth="34"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={unrolled ? 0 : 1 - spool.progress}
          animate={
            unrolled
              ? { d: [INITIAL_SHADOW_PATH, ALT_SHADOW_PATH, INITIAL_SHADOW_PATH] }
              : { d: INITIAL_SHADOW_PATH }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Front vibrant ribbon face (Rojo Malena #EA1F22) */}
        <motion.path
          d={INITIAL_RIBBON_PATH}
          stroke="#EA1F22"
          strokeWidth="24"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={unrolled ? 0 : 1 - spool.progress}
          animate={
            unrolled
              ? { d: [INITIAL_RIBBON_PATH, ALT_RIBBON_PATH, INITIAL_RIBBON_PATH] }
              : { d: INITIAL_RIBBON_PATH }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Perfect 1:1 Circular Rolling & Shrinking Ribbon Spool */}
      {shouldStart && !unrolled && spool.opacity > 0.01 && (
        <div
          style={{
            left: `${spool.xPct}%`,
            top: `${spool.yPct}%`,
            width: `${spoolSizePx}px`,
            height: `${spoolSizePx}px`,
            opacity: spool.opacity,
            transform: 'translate(-50%, -82%)',
          }}
          className="pointer-events-none absolute z-10 drop-shadow-[0_10px_16px_rgba(0,0,0,0.4)]"
        >
          <svg
            viewBox="-52 -52 104 104"
            className="h-full w-full"
            style={{ transform: `rotate(${spool.rotation}deg)` }}
          >
            <circle cx="0" cy="0" r="48" fill="#B8211F" />
            <circle cx="0" cy="0" r="44" fill="#EA1F22" />
            <circle
              cx="0"
              cy="0"
              r="37"
              fill="none"
              stroke="#B8211F"
              strokeWidth="2.5"
              strokeDasharray="24 6"
            />
            <circle
              cx="0"
              cy="0"
              r="30"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeDasharray="18 8"
            />
            <circle
              cx="0"
              cy="0"
              r="23"
              fill="none"
              stroke="#B8211F"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="0" r="15" fill="#C4BDBA" />
            <circle cx="0" cy="0" r="10" fill="#141414" />
            <line
              x1="-10"
              y1="0"
              x2="-15"
              y2="0"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="10"
              y1="0"
              x2="15"
              y2="0"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  )
}
