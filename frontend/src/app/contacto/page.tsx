import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { COMPANY } from '@/data/company'
import { Reveal, SplitLine } from '@/components/motion/Reveal'
import { ContactFormClient } from '@/components/contacto/ContactFormClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Contáctanos en Puebla para cotizar cinta rígida tejida, elástico entorchado, agujetas, cordones y cabeteado. Envíos a toda la República Mexicana.',
}

export default function ContactoPage() {
  const recaptchaSiteKey =
    process.env['NEXT_PUBLIC_RECAPTCHA_SITE_KEY'] ||
    process.env['RECAPTCHA_SITE_KEY'] ||
    ''

  return (
    <div>
      {/* Dark Editorial Hero — matching Nosotros, Productos & Blog guide, flush at y=0 */}
      <section className="bg-[#0F0F0F] pt-36 pb-24 text-white sm:pt-44 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase sm:text-5xl lg:text-[3.5rem]">
              <SplitLine index={0} immediate innerClassName="text-white">
                Cotiza tu proyecto
              </SplitLine>
              <SplitLine index={1} immediate className="mt-1" innerClassName="text-[#EA1F22]">
                a la medida.
              </SplitLine>
            </h1>

            <Reveal immediate delay={0.28}>
              <p className="mt-7 max-w-xl text-base leading-relaxed font-normal text-white/80 sm:text-lg">
                En {COMPANY.legalName} fabricamos cintas rígidas, elástico entorchado, cordones y
                cabeteado para tu industria. {COMPANY.shippingCoverage}.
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
                  Escribir por WhatsApp
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Details + Architectural Form */}
      <section id="formulario" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Swiss Hairline Contact Index */}
            <Reveal className="lg:col-span-5">
              <div className="divide-y divide-black/15 border-y border-black/15">
                {/* 01 Teléfonos y WhatsApp */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                      01
                    </span>
                    <h2 className="ml-1 text-base font-bold tracking-tight text-black">
                      Teléfonos y WhatsApp
                    </h2>
                  </div>
                  <div className="mt-3 flex flex-col gap-1 text-sm text-black/80">
                    {COMPANY.phones.map((p) => (
                      <a
                        key={p.display}
                        href={p.href}
                        className="w-fit transition hover:text-[#EA1F22]"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                  <a
                    href={COMPANY.whatsapp.getUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#EA1F22] hover:text-[#B8211F]"
                  >
                    WhatsApp {COMPANY.whatsapp.display}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* 02 Correo electrónico */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                      02
                    </span>
                    <h2 className="ml-1 text-base font-bold tracking-tight text-black">
                      Correo electrónico
                    </h2>
                  </div>
                  <div className="mt-3 flex flex-col gap-1 text-sm text-black/80">
                    <a
                      href={`mailto:${COMPANY.emails.primary}`}
                      className="w-fit transition hover:text-[#EA1F22]"
                    >
                      {COMPANY.emails.primary}
                    </a>
                    <a
                      href={`mailto:${COMPANY.emails.brand}`}
                      className="w-fit text-black/65 transition hover:text-[#EA1F22]"
                    >
                      {COMPANY.emails.brand}
                    </a>
                  </div>
                </div>

                {/* 03 Planta Puebla */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                      03
                    </span>
                    <h2 className="ml-1 text-base font-bold tracking-tight text-black">
                      Visítanos en Puebla
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-black/75">
                    {COMPANY.address.full}
                  </p>
                  <a
                    href={COMPANY.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#EA1F22] hover:underline"
                  >
                    Abrir en Google Maps
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* 04 Horarios */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                      04
                    </span>
                    <h2 className="ml-1 text-base font-bold tracking-tight text-black">
                      Horarios de atención
                    </h2>
                  </div>
                  <div className="mt-3 space-y-1 text-sm font-normal text-black/75">
                    {COMPANY.hours.map((h) => (
                      <div key={h.days}>
                        {h.days}: {h.time}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 05 Formas de Pago */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#EA1F22]" />
                    <span className="font-mono text-xs font-semibold tracking-wider text-black/55">
                      05
                    </span>
                    <h2 className="ml-1 text-base font-bold tracking-tight text-black">
                      Formas de pago
                    </h2>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COMPANY.paymentMethods.map((m) => (
                      <span
                        key={m}
                        className="rounded-none border border-black/15 bg-[#F6F5F3] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-black/80"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Quote Form */}
            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="rounded-none border border-black/20 bg-[#F6F5F3] p-7 sm:p-10">
                <h2 className="text-3xl font-extrabold leading-[0.98] tracking-[-0.03em] uppercase text-black sm:text-4xl">
                  <SplitLine index={0}>Mándanos</SplitLine>
                  <SplitLine index={1} className="mt-1" innerClassName="text-[#EA1F22]">
                    un mensaje.
                  </SplitLine>
                </h2>
                <p className="mt-3 text-sm text-black/65">
                  Compártenos los detalles de tu cinta, material o acabado y te responderemos a la
                  brevedad.
                </p>

                <div className="mt-8">
                  <ContactFormClient recaptchaSiteKey={recaptchaSiteKey} />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Embedded Google Map */}
          <Reveal delay={0.14}>
            <div className="mt-16 overflow-hidden border border-black/15 bg-[#F6F5F3]">
              <iframe
                title="Ubicación Cintas Malena en Puebla"
                src={COMPANY.address.embedUrl}
                className="h-80 w-full sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
