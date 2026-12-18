'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface RibbonDividerProps {
  color?: 'red' | 'white' | 'dark'
  className?: string
}

/**
 * Sweeping ribbon wave accent inspired by Page 09 of the Brand Manual.
 */
export function RibbonDivider({ color = 'red', className = '' }: RibbonDividerProps) {
  const strokeMain =
    color === 'red' ? '#EA1F22' : color === 'white' ? 'rgba(255,255,255,0.28)' : '#000000'
  const strokeBack =
    color === 'red' ? '#B8211F' : color === 'white' ? 'rgba(255,255,255,0.12)' : '#C4BDBA'

  return (
    <div aria-hidden="true" className={`w-full overflow-hidden leading-none ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16 md:h-20"
      >
        <motion.path
          d="M-40 66 C 240 12, 460 116, 760 58 C 1060 0, 1240 102, 1480 48"
          stroke={strokeBack}
          strokeWidth="26"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M-40 60 C 240 6, 460 110, 760 52 C 1060 -6, 1240 96, 1480 42"
          stroke={strokeMain}
          strokeWidth="22"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        />
      </svg>
    </div>
  )
}
