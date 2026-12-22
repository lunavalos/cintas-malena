'use client'

import React, { useState } from 'react'
import Script from 'next/script'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react'
import { COMPANY } from '@/data/company'

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void
      execute: (siteKey: string, options: { action: string }) => Promise<string>
    }
  }
}

interface ContactFormClientProps {
  recaptchaSiteKey?: string
}

async function getRecaptchaToken(siteKey: string): Promise<string> {
  if (!siteKey || typeof window === 'undefined') return ''

  // Wait briefly if the script is still finishing initialization
  const waitForGrecaptcha = () =>
    new Promise<typeof window.grecaptcha>((resolve) => {
      if (window.grecaptcha) {
        resolve(window.grecaptcha)
        return
      }
      let attempts = 0
      const interval = window.setInterval(() => {
        attempts += 1
        if (window.grecaptcha || attempts >= 30) {
          window.clearInterval(interval)
          resolve(window.grecaptcha)
        }
      }, 100)
    })

  const grecaptcha = await waitForGrecaptcha()
  if (!grecaptcha) return ''

  return new Promise<string>((resolve, reject) => {
    grecaptcha.ready(() => {
      grecaptcha
        .execute(siteKey, { action: 'contact_form' })
        .then(resolve)
        .catch(reject)
    })
  })
}

export function ContactFormClient({ recaptchaSiteKey = '' }: ContactFormClientProps) {
  const siteKey =
    recaptchaSiteKey || process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [sector, setSector] = useState('Confección y Ropa')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // Honeypot anti-spam
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return

    setError(null)
    setSubmitting(true)

    try {
      let recaptchaToken = ''
      if (siteKey) {
        recaptchaToken = await getRecaptchaToken(siteKey)
        if (!recaptchaToken) {
          setError(
            'No se pudo inicializar Google reCAPTCHA. Recarga la página e intenta de nuevo.',
          )
          setSubmitting(false)
          return
        }
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          sector,
          message: message.trim(),
          website,
          recaptchaToken,
        }),
      })

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean
        error?: string
      } | null

      if (!res.ok || !data?.ok) {
        setError(
          data?.error ||
            'No pudimos enviar tu mensaje en este momento. Intenta de nuevo o escríbenos por WhatsApp.',
        )
        setSubmitting(false)
        return
      }

      setSubmitted(true)
    } catch {
      setError(
        'Error de conexión al enviar tu solicitud. Verifica tu internet o escríbenos por WhatsApp.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const buildWhatsAppSummary = () => {
    const text = `Hola Cintas Malena, soy ${name || 'un cliente'}. Sector: ${sector}. Tel: ${phone}. Correo: ${email}. Detalle: ${message}`
    return COMPANY.whatsapp.getUrl(text)
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#EA1F22]/40 bg-white p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EA1F22] text-white">
          <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-black">
          ¡Gracias por contactarnos, {name}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-black/70">
          Hemos enviado tu solicitud de cotización a nuestro equipo de planta en Puebla y te
          mandamos una copia de confirmación a <strong>{email}</strong>. Si deseas atención
          inmediata, también puedes enviarnos este mismo mensaje directo por WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={buildWhatsAppSummary()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#EA1F22] px-6 py-3 text-xs font-bold tracking-[0.14em] uppercase text-white transition hover:bg-[#B8211F]"
          >
            Enviar también por WhatsApp
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              setName('')
              setEmail('')
              setPhone('')
              setMessage('')
              setError(null)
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
    <>
      {siteKey && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`}
          strategy="afterInteractive"
        />
      )}

      <form onSubmit={handleSubmit} method="POST" className="space-y-5">
        {/* Honeypot anti-spam field hidden from users and assistive tech */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] opacity-0">
          <label htmlFor="contact-website">Sitio web</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
            >
              Nombre <span aria-hidden="true" className="text-[#EA1F22]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError(null)
              }}
              placeholder="Tu nombre o empresa"
              className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-base text-black placeholder:text-black/40 focus:border-[#EA1F22] focus-visible:outline-2 focus-visible:outline-[#EA1F22] sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
            >
              Teléfono <span aria-hidden="true" className="text-[#EA1F22]">*</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              enterKeyHint="next"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                if (error) setError(null)
              }}
              placeholder="222 000 0000"
              className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-base text-black placeholder:text-black/40 focus:border-[#EA1F22] focus-visible:outline-2 focus-visible:outline-[#EA1F22] sm:text-sm"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-black/65"
            >
              Correo electrónico <span aria-hidden="true" className="text-[#EA1F22]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (error) setError(null)
              }}
              placeholder="nombre@empresa.com"
              className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-base text-black placeholder:text-black/40 focus:border-[#EA1F22] focus-visible:outline-2 focus-visible:outline-[#EA1F22] sm:text-sm"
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
              name="sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-base text-black focus:border-[#EA1F22] focus-visible:outline-2 focus-visible:outline-[#EA1F22] sm:text-sm"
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
            Mensaje y especificaciones (ancho, material, color, metros){' '}
            <span aria-hidden="true" className="text-[#EA1F22]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              if (error) setError(null)
            }}
            placeholder="Cuéntanos qué tipo de cinta, elástico, agujeta o cabeteado necesitas..."
            className="w-full rounded-none border border-black/20 bg-white px-4 py-3 text-base text-black placeholder:text-black/40 focus:border-[#EA1F22] focus-visible:outline-2 focus-visible:outline-[#EA1F22] sm:text-sm"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-5 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#EA1F22] px-7 py-3.5 text-xs font-bold tracking-[0.16em] uppercase text-white transition hover:bg-[#B8211F] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {submitting ? (
              <>
                <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                Enviar mensaje
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </>
            )}
          </button>

          <a
            href={COMPANY.whatsapp.getUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-black/35 pb-1 font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-black/80 transition hover:border-[#EA1F22] hover:text-[#EA1F22]"
          >
            Cotizar por WhatsApp
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>

        {siteKey && (
          <p className="flex items-center gap-1.5 pt-1 text-[11px] leading-relaxed text-black/50">
            <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-black/45" />
            <span>
              Protegido por reCAPTCHA de Google (
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-black"
              >
                Privacidad
              </a>{' '}
              y{' '}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-black"
              >
                Términos
              </a>
              ).
            </span>
          </p>
        )}
      </form>
    </>
  )
}
