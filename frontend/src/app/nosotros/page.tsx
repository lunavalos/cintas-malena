import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { SITE_IMAGES, SITE_VIDEOS } from '@/data/images'
import { Reveal, SplitLine } from '@/components/motion/Reveal'
import { NosotrosCtaBanner } from '@/components/nosotros/NosotrosCtaBanner'

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'Conoce Cintas Malena S.A. de C.V., empresa 100% poblana con más de 40 años fabricando cinta rígida tejida a la medida.',
}

const HIGHLIGHTS = [
  {
    number: '01',
    value: '+40 años',
    label: 'Manufactura textil en Puebla con personal calificado y capacitado.',
  },
  {
    number: '02',
    value: '5 mm – 5 cm',
    label: 'Anchos tejidos a la medida en poliéster, algodón y polipropileno.',
  },
  {
    number: '03',
    value: 'Traje a la medida',
    label: 'Adaptamos materiales, colores, diseños y cabeteado a cada proyecto.',
  },
  {
    number: '04',
    value: 'Cobertura nacional',
    label: 'Enviamos pedidos a toda la República Mexicana con atención directa.',
  },
]

export default function NosotrosPage() {
  return (
    <div>
      {/* Full-bleed Dark Editorial Hero with background video — flush at y=0 */}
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
                Más de 40 años
              </SplitLine>
              <SplitLine index={1} immediate className="mt-1" innerClassName="text-[#EA1F22]">
                tejiendo cintas a tu medida.
              </SplitLine>
            </h1>

            <Reveal immediate delay={0.28}>
              <p className="mt-7 max-w-xl text-base leading-relaxed font-normal text-white/80 sm:text-lg">
                {COMPANY.origin} especializada en la fabricación de cinta rígida tejida, elástico
                entorchado, agujetas, cordón e hilaza en poliéster, algodón y polipropileno.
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

      {/* Philosophy & History Section */}
      <section id="historia" className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl lg:text-[2.35rem]">
                <SplitLine index={0}>Hacemos un traje</SplitLine>
                <SplitLine index={1} className="mt-1" innerClassName="text-[#EA1F22]">
                  a la medida de cada cliente.
                </SplitLine>
              </h2>

              <Reveal delay={0.14}>
                <div className="mt-6 space-y-4 text-base leading-relaxed font-light text-black/75">
                  <p>
                    En {COMPANY.legalName} nos caracterizamos por desarrollar productos a la medida
                    de las necesidades de cada proyecto. Más que limitarnos a un catálogo
                    prefabricado, adaptamos materiales, colores, diseños y medidas desde 5 mm hasta
                    5 cm de ancho.
                  </p>
                  <p>
                    Contamos con personal calificado y capacitado, manteniéndonos a la vanguardia
                    dentro del mercado para ofrecer insumos confiables en confección de ropa,
                    industria textil, calzado, sector automotriz, bolsas, maletas y aplicaciones
                    quirúrgicas u ortopédicas.
                  </p>
                  <p>
                    Además de nuestra línea de cinta rígida y elástico entorchado, brindamos el
                    servicio especializado de colocación de puntas de acetato (cabeteado) para
                    agujetas, cintas y cordones listos para tu línea de producción.
                  </p>
                </div>

                <ul className="mt-7 space-y-3">
                  {[
                    'Amplia variedad de colores, diseños y medidas de 5 mm hasta 5 cm.',
                    'Atención personalizada y asesoría técnica antes de adquirir tus productos.',
                    'Envíos a toda la República Mexicana.',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm font-medium text-black"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA1F22]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="grid gap-5 lg:col-span-6">
              <Reveal delay={0.12}>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={SITE_IMAGES.workshopSpools}
                    alt="Carretes de cinta rígida tejida de algodón y poliéster"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.045]"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={SITE_IMAGES.cabeteadoLaces}
                    alt="Detalle de agujetas, cordones y cabeteado con puntas de acetato"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.045]"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* 4-Column Swiss Hairline Highlights Row */}
          <Reveal delay={0.14}>
            <div className="mt-20 grid divide-y divide-black/15 border-y border-black/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.number}
                  className="py-7 lg:px-7 first:lg:pl-0 last:lg:pr-0"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                      {item.number}
                    </span>
                    <span className="ml-1 text-lg font-bold tracking-tight text-black">
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-black/65">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA — miguelrecio.es dark architectural banner with rotating verb */}
      <NosotrosCtaBanner />
    </div>
  )
}
