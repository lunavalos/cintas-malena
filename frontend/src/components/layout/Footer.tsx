'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { HeroRibbonTransition } from '@/components/motion/HeroRibbonTransition'

export function Footer() {
  const pathname = usePathname()
  const topFillOverride =
    pathname === '/nosotros' || pathname === '/productos'
      ? '#141414'
      : undefined

  return (
    <footer className="relative overflow-hidden bg-[#0A0A0A] text-white">
      {/* Unrolling red ribbon spool dividing the section above from the dark footer */}
      <HeroRibbonTransition
        direction="light-to-dark"
        triggerOnView
        topFillOverride={topFillOverride}
      />

      <div className="mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block py-1">
              <img
                src="/brand/cintasmalena-horizontal-logo-white.svg"
                alt="Cintas Malena"
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C4BDBA]">
              {COMPANY.origin} con más de {COMPANY.yearsExperience} años de experiencia en la
              fabricación de cinta rígida tejida, elástico entorchado, cordón e hilaza a la medida
              de cada industria.
            </p>
          </div>

          {/* Sitemap */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#EA1F22]">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="transition hover:text-white">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/productos" className="transition hover:text-white">
                  Catálogo de Productos
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-white">
                  Blog Técnico
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="transition hover:text-white">
                  Contacto y Cotizaciones
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#EA1F22]">
              Contacto Directo
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EA1F22]" />
                <div className="flex flex-col gap-1">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="transition hover:text-white"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#EA1F22]" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${COMPANY.emails.primary}`}
                    className="transition hover:text-white"
                  >
                    {COMPANY.emails.primary}
                  </a>
                  <a
                    href={`mailto:${COMPANY.emails.brand}`}
                    className="text-xs text-[#C4BDBA] transition hover:text-white"
                  >
                    {COMPANY.emails.brand}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#EA1F22]" />
                <div className="text-xs leading-relaxed font-normal text-[#C4BDBA]">
                  {COMPANY.hours.map((h) => (
                    <div key={h.days}>
                      {h.days}: {h.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#EA1F22]">
              Planta Puebla
            </h3>
            <div className="mt-4 flex items-start gap-2.5 text-sm text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA1F22]" />
              <p className="leading-relaxed">
                {COMPANY.address.street}, {COMPANY.address.neighborhood},{' '}
                {COMPANY.address.city}, {COMPANY.address.state}, {COMPANY.address.postalCode}.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#C4BDBA] sm:flex-row">
          <div>
            © {new Date().getFullYear()} {COMPANY.legalName} · Todos los derechos reservados.
          </div>
          <div>
            Desarrollado por{' '}
            <a
              href="https://lunavalos.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#EA1F22] transition hover:underline"
            >
              LunAvalos
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
