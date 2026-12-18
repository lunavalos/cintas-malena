'use client'

import React, { useRef } from 'react'
import { motion, useInView, useScroll, useSpring } from 'framer-motion'

/** Exact easing curves from miguelrecio.es */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_IO = [0.77, 0, 0.175, 1] as const

interface RevealProps {
  children: React.ReactNode
  /** Stagger delay in seconds (miguelrecio.es uses 0.09s steps) */
  delay?: number
  y?: number
  /** Animate immediately on page load instead of waiting for scroll */
  immediate?: boolean
  className?: string
}

/**
 * Matches miguelrecio.es `[data-rv]`:
 * opacity 0 -> 1, translateY(24px) -> 0 over 0.9s cubic-bezier(.16, 1, .3, 1).
 */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  immediate = false,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.08 })
  const visible = immediate || inView

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration: 1.2, delay, ease: EASE_EXPO }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  )
}

interface SplitLineProps {
  children: React.ReactNode
  /** Line index for 90ms stagger (0, 1, 2, ...) */
  index?: number
  /** Animate immediately on page load (Hero) vs scroll-triggered (sections) */
  immediate?: boolean
  className?: string
  innerClassName?: string
}

/**
 * Matches miguelrecio.es `[data-split] .ln > span`:
 * Observes the static outer mask wrapper (never shifted) so IntersectionObserver
 * always triggers reliably, then slides the inner span from translateY(105%) -> 0%
 * over 1.1s cubic-bezier(.16, 1, .3, 1) with 90ms stagger per line.
 */
export function SplitLine({
  children,
  index = 0,
  immediate = false,
  className = '',
  innerClassName = '',
}: SplitLineProps) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(wrapperRef, { once: true, amount: 0.05 })
  const visible = immediate || inView

  return (
    <span
      ref={wrapperRef}
      className={`block overflow-hidden pb-[0.06em] ${className}`}
    >
      <motion.span
        initial={{ y: '108%' }}
        animate={visible ? { y: '0%' } : { y: '108%' }}
        transition={{
          duration: 1.45,
          delay: index * 0.14,
          ease: EASE_EXPO,
        }}
        className={`block will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Matches miguelrecio.es `.progress`:
 * Fixed 2px top scroll progress bar in Rojo Malena (#EA1F22).
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-[#EA1F22]"
    />
  )
}
