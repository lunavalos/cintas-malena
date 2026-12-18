'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'

interface MotionContextValue {
  paused: boolean
  togglePaused: () => void
}

const MotionContext = createContext<MotionContextValue>({
  paused: false,
  togglePaused: () => {},
})

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (paused) {
      root.classList.add('animations-paused')
    } else {
      root.classList.remove('animations-paused')
    }
  }, [paused])

  const togglePaused = () => setPaused((prev) => !prev)

  return (
    <MotionContext.Provider value={{ paused, togglePaused }}>
      <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  )
}

export function useMotionControls() {
  return useContext(MotionContext)
}
