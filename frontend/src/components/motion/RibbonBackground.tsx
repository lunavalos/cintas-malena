'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useMotionControls } from './MotionContext'

interface RibbonBackgroundProps {
  variant?: 'hero' | 'red'
  className?: string
}

/**
 * Refined, subtle wavy ribbon accent inspired by the Cintas Malena Brand Manual
 * ("Una sola cinta, un trazo continuo" — pages 01 & 09).
 * Used sparingly only in the Hero and Quality Banner.
 */
export function RibbonBackground({
  variant = 'hero',
  className = '',
}: RibbonBackgroundProps) {
  const { paused } = useMotionControls()

  const palette = {
    hero: {
      primary: '#EA1F22',
      secondary: '#B8211F',
      primaryOpacity: 0.42,
      secondaryOpacity: 0.22,
    },
    red: {
      primary: '#FFFFFF',
      secondary: '#B8211F',
      primaryOpacity: 0.14,
      secondaryOpacity: 0.35,
    },
  }[variant]

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1600 600"
        fill="none"
        preserveAspectRatio="none"
        className={`h-full w-[110%] -ml-[5%] ${
          paused ? '' : 'animate-ribbon-flow'
        }`}
      >
        <motion.path
          d="M-80 440 C 260 310, 520 510, 880 360 C 1180 235, 1380 410, 1680 270"
          stroke={palette.secondary}
          strokeOpacity={palette.secondaryOpacity}
          strokeWidth={variant === 'hero' ? 44 : 38}
          strokeLinecap="round"
          initial={{ pathLength: 0.1, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M-80 426 C 270 292, 530 492, 890 342 C 1190 218, 1390 392, 1680 252"
          stroke={palette.primary}
          strokeOpacity={palette.primaryOpacity}
          strokeWidth={variant === 'hero' ? 30 : 26}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </svg>
    </div>
  )
}
