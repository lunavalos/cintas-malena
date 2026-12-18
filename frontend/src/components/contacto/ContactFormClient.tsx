'use client'

import React, { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { COMPANY } from '@/data/company'

export function ContactFormClient() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [sector, setSector] = useState('Confección y Ropa')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const buildWhatsAppSummary = () => {
    const text = `Hola Cintas Malena, soy ${name || 'un cliente'}. Sector: ${sector}. Tel: ${phone}. Correo: ${email}. Detalle: ${message}`
    return COMPANY.whatsapp.getUrl(text)
  }

  if (submitted) {
    return (
      <div className="border border-[#EA1F22]/40 bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EA1F22] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-black">
          ¡Gracias por contactarnos, {name}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-black/70">
          Hemos registrado tu solicitud de cotización. Si deseas atención inmediata de planta,
          también puedes enviarnos este mismo mensaje directo por WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={buildWhatsAppSummary()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#EA1F22] px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-white transition hover:bg-[#B8211F]"
          >
            Enviar también por WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setName('')
              setEmail('')
              setPhone('')
              setMessage('')
            }}
            className="cursor-pointer rounded-full border border-black/25 bg-white px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase text-black transition hover:border-black"
          >
            Enviar otro mensaje
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
          >
            Nombre *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre o empresa"
            className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-sm text-black placeholder:text-black/40 focus:border-[#EA1F22] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
          >
            Teléfono *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="222 000 0000"
            className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-sm text-black placeholder:text-black/40 focus:border-[#EA1F22] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
          >
            Correo electrónico *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-sm text-black placeholder:text-black/40 focus:border-[#EA1F22] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-sector"
            className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
          >
            Sector / Industria
          </label>
          <select
            id="contact-sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-sm text-black focus:border-[#EA1F22] focus:outline-none"
          >
            <option>Confección y Ropa</option>
            <option>Industria Textil</option>
            <option>Automotriz</option>
            <option>Quirúrgica / Médica</option>
            <option>Calzado y Marroquinería</option>
            <option>Otro proyecto a la medida</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
        >
          Mensaje y especificaciones (ancho, material, color, metros) *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntanos qué tipo de cinta, elástico, agujeta o cabeteado necesitas..."
          className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-sm text-black placeholder:text-black/40 focus:border-[#EA1F22] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button
          type="submit"
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#EA1F22] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F]"
        >
          Enviar mensaje
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <a
          href={COMPANY.whatsapp.getUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-b border-black/35 pb-1 font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-black/80 transition hover:border-[#EA1F22] hover:text-[#EA1F22]"
        >
          Cotizar por WhatsApp
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </form>
  )
}
