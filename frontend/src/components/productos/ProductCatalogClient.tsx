'use client'

import React, { useMemo, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import {
  APPLICATION_USES,
  PRODUCT_CATALOG,
  type ProductCategory,
} from '@/data/products'
import { COMPANY } from '@/data/company'
import { Reveal, SplitLine } from '@/components/motion/Reveal'

const CATEGORIES: Array<'Todos' | ProductCategory> = [
  'Todos',
  'Cintas Rígidas',
  'Elásticos y Cordones',
  'Acabados Especiales',
  'Industria Especializada',
]

export function ProductCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | ProductCategory>('Todos')
  const [query, setQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCT_CATALOG.filter((item) => {
      const matchesCat =
        selectedCategory === 'Todos' || item.category === selectedCategory
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.materials.some((m) => m.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [selectedCategory, query])

  return (
    <div>
      {/* Section Heading */}
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.35rem]">
          <SplitLine index={0}>Tipos de cintas</SplitLine>
          <SplitLine index={1} className="mt-1" innerClassName="text-[#EA1F22]">
            y acabados textiles.
          </SplitLine>
        </h2>
      </div>

      {/* Architectural Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 border-y border-black/15 py-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-none border px-4 py-2 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition ${
                  active
                    ? 'border-[#EA1F22] bg-[#EA1F22] text-white'
                    : 'border-black/15 bg-white text-black/75 hover:border-black hover:text-black'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-black/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar cinta, material, uso..."
            aria-label="Buscar producto"
            className="w-full rounded-none border border-black/20 bg-white py-2.5 pr-4 pl-10 text-sm text-black placeholder:text-black/45 focus:border-[#EA1F22] focus:outline-none"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-black/55">
        <span>
          Mostrando {filteredProducts.length} de {PRODUCT_CATALOG.length} líneas de producto
        </span>
        <span className="text-[#EA1F22]">Fabricación a la medida · 5 mm a 5 cm</span>
      </div>

      {/* Products Grid — matching FeaturedProducts architectural square cards */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 border border-dashed border-black/25 p-12 text-center">
          <p className="text-base font-semibold text-black">
            No encontramos coincidencias para “{query}”.
          </p>
          <p className="mt-2 text-sm text-black/65">
            Recuerda que fabricamos cintas a la medida: escríbenos y desarrollamos tu especificación.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col justify-between rounded-none border border-black/20 bg-[#F6F5F3] p-6 transition-colors duration-300 hover:border-[#EA1F22] hover:bg-white"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-black/55">
                    {product.category}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-black transition-colors group-hover:text-[#EA1F22]">
                  {product.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed font-normal text-black/65">
                  {product.description}
                </p>
              </div>

              <div className="mt-6 border-t border-black/15 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {product.materials.map((mat) => (
                      <span
                        key={mat}
                        className="rounded-none border border-black/15 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase text-black/75"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>

                  <a
                    href={COMPANY.whatsapp.getUrl(
                      `Hola Cintas Malena, quiero cotizar: ${product.name}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#EA1F22] transition hover:text-[#B8211F]"
                  >
                    Cotizar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* CINTAS PARA DIVERSOS USOS — Swiss Editorial Divided Grid */}
      <div className="mt-24 pt-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.35rem]">
            <SplitLine index={0}>Cintas tejidas</SplitLine>
            <SplitLine index={1} className="mt-1" innerClassName="text-[#EA1F22]">
              para diversos usos.
            </SplitLine>
          </h2>
          <Reveal delay={0.14}>
            <p className="mt-4 text-base font-light text-black/70">
              Nuestras cintas rígidas, elásticos y cordones se integran en productos de uso diario y
              alta exigencia industrial.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <div className="mt-10 grid border-t border-l border-black/15 sm:grid-cols-2 lg:grid-cols-5">
            {APPLICATION_USES.map((use, idx) => (
              <div
                key={use.id}
                className="border-r border-b border-black/15 bg-white p-5 transition-colors hover:bg-[#F6F5F3]"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                  <span className="font-mono text-[11px] font-semibold text-black/55">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold tracking-tight text-black">
                  {use.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-black/65">{use.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
