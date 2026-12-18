'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/productos', label: 'Productos' },
  { href: '/blog', label: 'Blog' },
  { href: '/contacto', label: 'Contacto' },
]

export function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6 lg:px-8">
      <div className="pointer-events-auto mx-auto max-w-7xl rounded-lg border border-black/8 bg-white/98 shadow-[0_10px_32px_rgba(0,0,0,0.12)] backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-7 sm:py-3.5">
          {/* Official Positive Color Logo on White Surface (Brand Manual p.07) */}
          <Link
            href="/"
            aria-label="Cintas Malena — Inicio"
            className="inline-flex min-w-0 items-center py-0.5"
          >
            <img
              src="/brand/cintasmalena-horizontal-logo-512.png"
              alt="Cintas Malena"
              className="h-4 w-auto max-w-[185px] object-contain sm:h-6 sm:max-w-none"
            />
          </Link>

          {/* Right-aligned Uppercase Navigation + Compact Cotizar Accent */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-bold tracking-[0.16em] uppercase transition ${
                    active
                      ? 'text-[#EA1F22]'
                      : 'text-black/80 hover:text-[#EA1F22]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}

            <Link
              href="/contacto"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA1F22] px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
            >
              Cotizar
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-black/15 text-black transition hover:border-[#EA1F22] hover:text-[#EA1F22] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown inside floating bar */}
        {mobileOpen && (
          <div className="border-t border-black/10 px-5 pt-3 pb-5 lg:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-md px-3 py-2.5 text-xs font-bold tracking-[0.16em] uppercase transition ${
                      active
                        ? 'bg-[#EA1F22]/10 text-[#EA1F22]'
                        : 'text-black/80 hover:bg-black/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-4 border-t border-black/10 pt-4">
              <Link
                href="/contacto"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#EA1F22] px-5 py-2.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
              >
                Cotizar
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
