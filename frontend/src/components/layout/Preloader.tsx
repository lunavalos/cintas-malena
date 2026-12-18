'use client'

import React, { useCallback, useEffect, useId, useRef, useState } from 'react'

type PreloaderPhase = 'active' | 'exiting' | 'done'

const MIN_DISPLAY_MS = 1350
const MAX_WAIT_MS = 2200
const REDUCED_MOTION_DISPLAY_MS = 220

const RIBBON_BACK_FOLDS = [
  {
    id: 'fold-m-2',
    d: 'M107.03 10.894 C107.03 10.894 109.31 18.941 112.288 37.048 C114.815 52.409 115.832 53.14 116.833 53.188 C116.841 53.188 116.848 53.188 116.856 53.189 C116.856 53.189 119.754 54.125 125.242 35.672 C125.242 35.672 122.309 16.903 117.82 3.956 C117.82 3.956 114.255 -8.489 107.03 10.894 Z',
  },
  {
    id: 'fold-m-3',
    d: 'M147.273 9.812 C147.273 9.812 148.825 16.123 151.984 38.664 C151.984 38.664 153.572 52.626 164.119 53.09 C164.119 53.09 167.943 53.901 172.534 51.343 C172.534 51.343 164.761 50.418 162.4 21.013 C162.4 21.013 160.266 -0.592 154.269 0.021 C154.269 0.021 150.924 0.302 147.273 9.812 Z',
  },
  {
    id: 'fold-m-1',
    d: 'M68.574 15.76 C68.574 15.76 70.72 21.47 72.444 35.97 C74.168 50.469 74.974 52.738 76.952 53.235 C76.952 53.235 79.816 54.41 85.386 35.132 C85.386 35.132 84.888 23.062 81.268 14.49 C77.712 6.07 71.021 12.046 68.574 15.76 Z',
  },
  {
    id: 'fold-c-bottom',
    d: 'M55.092 36.59 C55.092 36.59 47.625 37.097 43.15 37.001 C41.159 40.605 39.1 51.532 27.659 51.669 C27.659 51.669 29.826 54.224 36.387 52.859 C40.033 52.1 43.071 51.133 46.453 48.855 C52.823 44.563 55.092 36.59 55.092 36.59 Z',
  },
  {
    id: 'fold-c-top',
    d: 'M22.378 0.642 C22.378 0.642 44.261 -2.043 47.945 6.502 C50.487 12.398 54.134 20.335 59.53 22.37 C59.53 22.37 49.184 23.348 45.99 22.456 C41.794 21.284 40.493 15.96 38.605 11.811 C36.985 8.249 33.771 1.442 22.378 0.642 Z',
  },
] as const

const RIBBON_FRONT_FACES = [
  {
    id: 'face-c-main',
    d: 'M22.279 0.602 C22.279 0.602 -0.371 0.964 0.005 28.993 C0.358 55.335 22.769 58.009 38.759 52.225 C38.759 52.225 13.874 57.187 13.257 29.561 C12.589 -0.315 35.276 0.444 35.276 0.444 C30.012 0.011 25.141 0.422 22.279 0.602 Z',
  },
  {
    id: 'face-bridge',
    d: 'M59.53 22.37 C59.53 22.37 62.762 22.576 67.666 16.816 C72.57 11.055 74.077 10.279 76.68 10.207 C76.68 10.207 68.915 9.73 64.207 10.255 C64.207 10.255 62.315 10.88 59.76 13.904 C56.686 17.541 55.545 18.135 54.336 18.272 C54.336 18.272 56 21.017 59.53 22.37 Z',
  },
  {
    id: 'face-m-1',
    d: 'M77.066 53.245 C77.066 53.245 87.421 53.182 89.912 52.979 C89.912 52.979 91.83 53.683 94.653 45.553 C97.476 37.422 105.801 11.706 110.529 3.372 C110.529 3.372 112.514 0.081 114.391 0.023 C114.391 0.023 105.868 0.064 100.678 0.444 C100.678 0.444 98.947 -0.212 95.513 7.08 C95.513 7.08 92.184 13.706 85.374 34.983 C85.374 34.983 79.977 52.241 77.066 53.245 Z',
  },
  {
    id: 'face-m-2',
    d: 'M116.833 53.188 C116.833 53.188 118.57 52.367 121.045 47.228 C123.299 42.547 131.613 16.635 131.613 16.635 C131.613 16.635 137.521 1.131 141.067 0.49 C144.613 -0.152 154.269 0.021 154.269 0.021 C154.269 0.021 150.857 0.357 147.302 9.886 C145.44 14.874 135.133 44.418 135.133 44.418 C135.133 44.418 132.607 52.792 129.932 52.925 C127.256 53.058 122.962 53.511 116.833 53.188 Z',
  },
  {
    id: 'face-m-tail',
    d: 'M166.579 53.163 C166.579 53.163 174.231 53.261 179.511 44.147 C184.791 35.033 187.347 29.805 187.347 29.805 C187.347 29.805 196.657 29.195 200.378 29.544 C200.378 29.544 191.767 51.624 181.633 52.582 C181.633 52.582 173.469 53.406 166.579 53.163 Z',
  },
] as const

type WordmarkGlyph =
  | { kind: 'path'; id: string; d: string }
  | { kind: 'rect'; id: string; x: number; y: number; width: number; height: number }
  | { kind: 'polygon'; id: string; points: string }

const WORDMARK_GLYPHS: readonly WordmarkGlyph[] = [
  {
    kind: 'path',
    id: 'letter-c',
    d: 'M241.355 46.436 C238.362 46.436 235.582 45.89 233.013 44.798 C230.445 43.706 228.21 42.169 226.309 40.187 C224.408 38.205 222.942 35.909 221.91 33.301 C220.879 30.692 220.363 27.891 220.363 24.898 C220.363 21.904 220.879 19.103 221.91 16.495 C222.942 13.886 224.398 11.611 226.279 9.669 C228.159 7.728 230.374 6.211 232.922 5.119 C235.47 4.027 238.221 3.481 241.173 3.481 C244.369 3.481 247.23 4.047 249.758 5.179 C252.286 6.312 254.501 7.869 256.402 9.851 L253.368 12.885 C251.912 11.267 250.153 10.003 248.09 9.093 C246.027 8.183 243.722 7.728 241.173 7.728 C238.827 7.728 236.674 8.152 234.712 9.002 C232.75 9.851 231.031 11.054 229.555 12.612 C228.078 14.169 226.946 15.989 226.157 18.072 C225.368 20.155 224.974 22.43 224.974 24.898 C224.974 27.365 225.379 29.65 226.188 31.753 C226.997 33.857 228.129 35.687 229.585 37.244 C231.041 38.801 232.76 40.005 234.742 40.854 C236.724 41.704 238.888 42.128 241.234 42.128 C243.904 42.128 246.28 41.663 248.363 40.733 C250.446 39.803 252.216 38.528 253.672 36.911 L256.705 40.005 C254.845 41.987 252.62 43.554 250.031 44.707 C247.443 45.86 244.551 46.436 241.355 46.436 Z',
  },
  {
    kind: 'rect',
    id: 'letter-i',
    x: 264.471,
    y: 4.087,
    width: 4.429,
    height: 41.742,
  },
  {
    kind: 'path',
    id: 'letter-n1',
    d: 'M279.578 45.829 L279.578 4.087 L282.733 4.087 L284.007 9.366 L284.007 45.829 Z M308.458 45.829 L282.066 10.033 L282.733 4.087 L309.065 39.883 Z M308.458 45.829 L307.123 40.794 L307.123 4.087 L311.613 4.087 L311.613 45.829 Z',
  },
  {
    kind: 'path',
    id: 'letter-t',
    d: 'M333.819 45.829 L333.819 5.24 L338.308 5.24 L338.308 45.829 Z M319.136 8.152 L319.136 4.087 L352.991 4.087 L352.991 8.152 Z',
  },
  {
    kind: 'path',
    id: 'letter-a1',
    d: 'M351.049 45.829 L368.159 4.087 L371.495 4.087 L388.423 45.829 L383.63 45.829 L368.887 8.941 L370.646 8.941 L355.782 45.829 Z M358.876 34.969 L358.876 31.025 L380.718 31.025 L380.718 34.969 Z',
  },
  {
    kind: 'path',
    id: 'letter-s',
    d: 'M405.714 46.436 C402.478 46.436 399.687 45.819 397.341 44.585 C394.996 43.352 392.933 41.623 391.153 39.398 L394.247 36.364 C395.663 38.346 397.311 39.823 399.192 40.794 C401.073 41.764 403.307 42.25 405.896 42.25 C408.566 42.25 410.73 41.643 412.388 40.429 C414.046 39.216 414.875 37.537 414.875 35.394 C414.875 33.735 414.491 32.37 413.723 31.298 C412.954 30.227 411.953 29.357 410.72 28.69 C409.486 28.022 408.121 27.426 406.624 26.9 C405.128 26.374 403.641 25.818 402.165 25.231 C400.689 24.645 399.323 23.907 398.07 23.017 C396.816 22.127 395.815 20.994 395.066 19.619 C394.318 18.244 393.944 16.485 393.944 14.341 C393.944 12.076 394.49 10.134 395.582 8.516 C396.674 6.898 398.171 5.655 400.072 4.785 C401.973 3.915 404.137 3.481 406.564 3.481 C409.273 3.481 411.69 4.006 413.814 5.058 C415.937 6.11 417.707 7.525 419.122 9.305 L416.089 12.339 C414.795 10.802 413.379 9.629 411.842 8.82 C410.305 8.011 408.505 7.606 406.442 7.606 C404.015 7.606 402.074 8.173 400.618 9.305 C399.162 10.438 398.434 12.015 398.434 14.037 C398.434 15.615 398.808 16.889 399.556 17.86 C400.304 18.83 401.305 19.639 402.559 20.287 C403.813 20.934 405.178 21.51 406.655 22.016 C408.131 22.521 409.617 23.077 411.114 23.684 C412.61 24.291 413.976 25.059 415.209 25.99 C416.443 26.92 417.444 28.103 418.212 29.539 C418.981 30.975 419.365 32.805 419.365 35.03 C419.365 38.63 418.142 41.431 415.695 43.433 C413.247 45.435 409.921 46.436 405.714 46.436 Z',
  },
  {
    kind: 'polygon',
    id: 'letter-m',
    points:
      '436.96,45.829 436.96,2.631 445.757,2.631 461.835,26.172 458.013,26.172 474.03,2.631 482.827,2.631 482.827,45.829 470.814,45.829 470.814,22.531 472.574,23.017 463.777,35.636 456.011,35.636 447.274,23.017 448.973,22.531 448.973,45.829',
  },
  {
    kind: 'path',
    id: 'letter-a2',
    d: 'M486.771 45.829 L503.213 2.631 L515.59 2.631 L531.85 45.829 L519.23 45.829 L507.157 9.123 L511.525 9.123 L499.148 45.829 Z M497.449 38.549 L497.449 29.084 L521.596 29.084 L521.596 38.549 Z',
  },
  {
    kind: 'path',
    id: 'letter-l',
    d: 'M535.308 45.829 L535.308 2.631 L547.442 2.631 L547.442 45.829 Z M545.198 45.829 L545.198 35.515 L565.401 35.515 L565.401 45.829 Z',
  },
  {
    kind: 'path',
    id: 'letter-e',
    d: 'M570.012 45.829 L570.012 2.631 L582.146 2.631 L582.146 45.829 Z M579.841 45.829 L579.841 35.758 L603.017 35.758 L603.017 45.829 Z M579.841 28.72 L579.841 18.891 L600.773 18.891 L600.773 28.72 Z M579.841 12.703 L579.841 2.631 L602.653 2.631 L602.653 12.703 Z',
  },
  {
    kind: 'path',
    id: 'letter-n2',
    d: 'M608.781 45.829 L608.781 2.631 L617.275 2.631 L620.915 11.732 L620.915 45.829 Z M638.51 45.829 L613.453 14.341 L617.275 2.631 L642.332 34.12 Z M638.51 45.829 L635.477 36.243 L635.477 2.631 L647.611 2.631 L647.611 45.829 Z',
  },
  {
    kind: 'path',
    id: 'letter-a3',
    d: 'M651.554 45.829 L667.996 2.631 L680.373 2.631 L696.633 45.829 L684.014 45.829 L671.94 9.123 L676.308 9.123 L663.931 45.829 Z M662.233 38.549 L662.233 29.084 L686.38 29.084 L686.38 38.549 Z',
  },
] as const

export function Preloader() {
  const [phase, setPhase] = useState<PreloaderPhase>('active')
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const exitingRef = useRef(false)
  const uid = useId().replace(/:/g, '')

  const backGradId = `cm-ribbon-back-${uid}`
  const frontGradId = `cm-ribbon-front-${uid}`
  const ribbonClipId = `cm-ribbon-clip-${uid}`
  const wordmarkClipId = `cm-wordmark-clip-${uid}`

  const beginExit = useCallback(() => {
    if (exitingRef.current) return
    exitingRef.current = true
    setPhase('exiting')
  }, [])

  // Lock page scroll while the preloader curtain is active
  useEffect(() => {
    if (phase !== 'active') return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevOverflow
    }
  }, [phase])

  // Coordinate minimum brand display + page readiness + failsafe cap
  useEffect(() => {
    if (phase !== 'active') return

    const isEmbedded = window.self !== window.top
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isEmbedded) {
      setPhase('done')
      return
    }

    const minMs = prefersReducedMotion ? REDUCED_MOTION_DISPLAY_MS : MIN_DISPLAY_MS
    let minElapsed = false
    let pageReady = document.readyState === 'complete'

    const tryExit = () => {
      if (minElapsed && pageReady) {
        beginExit()
      }
    }

    const onLoad = () => {
      pageReady = true
      tryExit()
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        beginExit()
      }
    }

    if (!pageReady) {
      window.addEventListener('load', onLoad, { once: true })
    }
    window.addEventListener('keydown', onKeyDown)

    const minTimer = window.setTimeout(() => {
      minElapsed = true
      tryExit()
    }, minMs)

    const maxTimer = window.setTimeout(() => {
      beginExit()
    }, prefersReducedMotion ? REDUCED_MOTION_DISPLAY_MS + 250 : MAX_WAIT_MS)

    return () => {
      window.removeEventListener('load', onLoad)
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(minTimer)
      window.clearTimeout(maxTimer)
    }
  }, [phase, beginExit])

  // Wait for exit transitions/animations to settle before unmounting
  useEffect(() => {
    if (phase !== 'exiting') return
    let cancelled = false

    const finish = async () => {
      const el = overlayRef.current
      if (el && typeof el.getAnimations === 'function') {
        // Wait one animation frame so the exiting data-state styles commit
        await new Promise((resolve) => requestAnimationFrame(resolve))
        const animations = el.getAnimations()
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((anim) => anim.finished)),
            new Promise((resolve) => window.setTimeout(resolve, 1100)),
          ])
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 750))
      }

      if (!cancelled) {
        setPhase('done')
      }
    }

    void finish()
    return () => {
      cancelled = true
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-busy={phase === 'active'}
      data-state={phase}
      className="cm-preloader fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0A] px-6 select-none"
    >
      <span className="sr-only">Cargando Cintas Malena</span>

      {/* Subtle ambient radial depth behind the logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_50%,rgba(234,31,34,0.11),transparent_72%)]"
      />

      {/* Centered Logo Stage */}
      <div className="cm-preloader-stage relative z-10 flex w-full max-w-[440px] flex-col items-center">
        <svg
          viewBox="0 0 696.633 54.762"
          role="img"
          aria-label="Cintas Malena"
          className="h-auto w-full max-w-[300px] overflow-visible sm:max-w-[420px]"
        >
          <defs>
            <linearGradient
              id={backGradId}
              x1="0"
              y1="0"
              x2="0"
              y2="55"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#B8211F" />
              <stop offset="100%" stopColor="#851513" />
            </linearGradient>

            <linearGradient
              id={frontGradId}
              x1="0"
              y1="0"
              x2="0"
              y2="55"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F52E31" />
              <stop offset="55%" stopColor="#EA1F22" />
              <stop offset="100%" stopColor="#C9191B" />
            </linearGradient>

            <clipPath id={ribbonClipId}>
              <rect
                x="-4"
                y="-8"
                width="212"
                height="72"
                className="cm-preloader-ribbon-mask"
              />
            </clipPath>

            <clipPath id={wordmarkClipId}>
              <rect x="214" y="0" width="486" height="55" />
            </clipPath>
          </defs>

          {/* CM Woven Ribbon Isotype */}
          <g clipPath={`url(#${ribbonClipId})`}>
            <g className="cm-preloader-ribbon">
              <g>
                {RIBBON_BACK_FOLDS.map((fold) => (
                  <path key={fold.id} d={fold.d} fill={`url(#${backGradId})`} />
                ))}
              </g>
              <g>
                {RIBBON_FRONT_FACES.map((face) => (
                  <path key={face.id} d={face.d} fill={`url(#${frontGradId})`} />
                ))}
              </g>
            </g>
          </g>

          {/* Official CINTAS MALENA Wordmark */}
          <g clipPath={`url(#${wordmarkClipId})`}>
            <g className="cm-preloader-wordmark" fill="#FFFFFF">
              {WORDMARK_GLYPHS.map((glyph, index) => {
                const style = {
                  '--cm-glyph-delay': `${260 + index * 30}ms`,
                } as React.CSSProperties

                if (glyph.kind === 'rect') {
                  return (
                    <rect
                      key={glyph.id}
                      x={glyph.x}
                      y={glyph.y}
                      width={glyph.width}
                      height={glyph.height}
                      className="cm-preloader-glyph"
                      style={style}
                    />
                  )
                }

                if (glyph.kind === 'polygon') {
                  return (
                    <polygon
                      key={glyph.id}
                      points={glyph.points}
                      className="cm-preloader-glyph"
                      style={style}
                    />
                  )
                }

                return (
                  <path
                    key={glyph.id}
                    d={glyph.d}
                    className="cm-preloader-glyph"
                    style={style}
                  />
                )
              })}
            </g>
          </g>
        </svg>

        {/* Woven Red Thread Progress Track */}
        <div
          aria-hidden="true"
          className="mt-7 h-[2px] w-full max-w-[240px] overflow-hidden rounded-full bg-white/10 sm:max-w-[300px]"
        >
          <div className="cm-preloader-thread h-full w-full origin-left bg-gradient-to-r from-[#B8211F] via-[#EA1F22] to-[#FF4A4D]" />
        </div>

        {/* Subtle Brand Heritage Tagline */}
        <p className="cm-preloader-caption mt-4 text-center text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C4BDBA] sm:text-[11px]">
          Fabricantes de cinta rígida · Puebla
        </p>
      </div>

      {/* Trailing Rojo Malena Ribbon Edge on Curtain Lift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#B8211F] via-[#EA1F22] to-[#B8211F]"
      />
    </div>
  )
}
