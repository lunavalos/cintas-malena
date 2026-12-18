import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { SITE_IMAGES, SITE_VIDEOS } from '@/data/images'
import { Reveal, SplitLine } from '@/components/motion/Reveal'
import { ProductCatalogClient } from '@/components/productos/ProductCatalogClient'
import { NosotrosCtaBanner } from '@/components/nosotros/NosotrosCtaBanner'

export const metadata: Metadata = {
  title: 'Catálogo de Productos',
  description:
    'Catálogo completo de cintas rígidas tejidas, elástico entorchado, agujetas, cordón, hilaza, tapacosturas y servicio de cabeteado en Puebla.',
}

const SAMPLES = [
  { src: SITE_IMAGES.colorStacks, label: 'Gama de colores' },
  { src: SITE_IMAGES.palmitaPespunte, label: 'Palmita con pespunte' },
  { src: SITE_IMAGES.stripedRibbons, label: 'Cintas con diseño' },
  { src: SITE_IMAGES.cordSpools, label: 'Cordón y elástico' },
]

export default function ProductosPage() {
  return (
    <div>
      {/* Dark Editorial Hero with background video — flush at y=0 */}
      <section className="relative overflow-hidden bg-[#0F0F0F] pt-36 pb-24 text-white sm:pt-44 sm:pb-32">
        <div className="pointer-events-none absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-45"
          >
            <source src={SITE_VIDEOS.heroInternas} type="video/webm" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/70 to-[#0F0F0F]/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase sm:text-5xl lg:text-[3.5rem]">
              <SplitLine index={0} immediate innerClassName="text-white">
                Alta calidad en
              </SplitLine>
              <SplitLine index={1} immediate className="mt-1" innerClassName="text-[#EA1F22]">
                cinta rígida a tu medida.
              </SplitLine>
            </h1>

            <Reveal immediate delay={0.28}>
              <p className="mt-7 max-w-xl text-base leading-relaxed font-normal text-white/80 sm:text-lg">
                Fabricamos en poliéster, algodón y polipropileno desde 5 mm hasta 5 cm de ancho,
                además de elástico entorchado, agujetas, cordón, hilaza y servicio de cabeteado.
              </p>
            </Reveal>

            <Reveal immediate delay={0.38}>
              <div className="mt-9">
                <a
                  href={COMPANY.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#EA1F22] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
                >
                  Cotiza tu proyecto
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clean Real Samples Strip */}
      <section className="border-b border-black/15 bg-[#F6F5F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SAMPLES.map((sample, idx) => (
              <Reveal key={sample.label} delay={idx * 0.08} className="h-full">
                <div className="group h-full overflow-hidden rounded-none border border-black/15 bg-white">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={sample.src}
                      alt={sample.label}
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                  <div className="border-t border-black/10 px-3.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/75">
                    {sample.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Catalog */}
      <section id="catalogo" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogClient />
        </div>
      </section>

      {/* Bottom Full-Width Dark CTA Banner */}
      <NosotrosCtaBanner />
    </div>
  )
}
