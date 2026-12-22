import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import path from 'path'
import fs from 'fs'
import { COMPANY } from '@/data/company'

export const runtime = 'nodejs'

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

interface RecaptchaVerifyResponse {
  success?: boolean
  score?: number
  action?: string
  'error-codes'?: string[]
}

async function verifyRecaptcha(token: string, secretKey: string, minScore: number) {
  const params = new URLSearchParams({
    secret: secretKey,
    response: token,
  })

  const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
    cache: 'no-store',
  })

  if (!res.ok) {
    return { ok: false, reason: `HTTP ${res.status}` }
  }

  const data = (await res.json()) as RecaptchaVerifyResponse

  if (!data.success) {
    return {
      ok: false,
      reason: `reCAPTCHA rechazado (${(data['error-codes'] || []).join(', ') || 'unknown'})`,
    }
  }

  if (data.action && data.action !== 'contact_form') {
    return { ok: false, reason: `Acción inesperada (${data.action})` }
  }

  if (typeof data.score === 'number' && data.score < minScore) {
    return { ok: false, reason: `Puntuación insuficiente (${data.score})` }
  }

  return { ok: true, score: data.score }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string
      email?: string
      phone?: string
      sector?: string
      message?: string
      website?: string
      recaptchaToken?: string
    }

    // Silent honeypot drop for spam bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true })
    }

    const name = (body.name || '').trim().slice(0, 120)
    const email = (body.email || '').trim().slice(0, 160)
    const phone = (body.phone || '').trim().slice(0, 40)
    const sector = (body.sector || 'Otro proyecto a la medida').trim().slice(0, 80)
    const message = (body.message || '').trim().slice(0, 3000)
    const recaptchaToken = (body.recaptchaToken || '').trim()

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Por favor completa todos los campos obligatorios.' },
        { status: 400 },
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Por favor ingresa un correo electrónico válido.' },
        { status: 400 },
      )
    }

    // Dynamic runtime env lookups (never frozen at build time)
    const env = process.env
    const recaptchaSecret = env['RECAPTCHA_SECRET_KEY']?.trim()
    const minScore = Number(env['RECAPTCHA_MIN_SCORE'] || '0.5')

    if (recaptchaSecret) {
      if (!recaptchaToken) {
        return NextResponse.json(
          { error: 'No se pudo verificar reCAPTCHA. Recarga la página e intenta de nuevo.' },
          { status: 400 },
        )
      }

      const check = await verifyRecaptcha(recaptchaToken, recaptchaSecret, minScore)
      if (!check.ok) {
        console.warn('[api/contact] reCAPTCHA verification failed:', check.reason)
        return NextResponse.json(
          {
            error:
              'La verificación de seguridad (reCAPTCHA) no pudo validarse. Intenta de nuevo o escríbenos por WhatsApp.',
          },
          { status: 400 },
        )
      }
    }

    const rawSmtpHost = (env['SMTP_HOST'] || 'smtp.hostinger.com').trim()
    // Guard against accidentally pasting Hostinger's IMAP host instead of SMTP
    const smtpHost =
      rawSmtpHost.toLowerCase() === 'imap.hostinger.com'
        ? 'smtp.hostinger.com'
        : rawSmtpHost
    if (rawSmtpHost.toLowerCase() === 'imap.hostinger.com') {
      console.warn(
        '[api/contact] SMTP_HOST estaba configurado como imap.hostinger.com; usando smtp.hostinger.com para envío saliente.',
      )
    }

    const smtpPort = Number(env['SMTP_PORT'] || '465')
    const smtpSecure =
      env['SMTP_SECURE'] !== undefined
        ? env['SMTP_SECURE'].toLowerCase() === 'true'
        : smtpPort === 465
    const smtpUser = (env['SMTP_USER'] || 'noreply@cintasmalena.com').trim()
    const smtpPass = env['SMTP_PASS']?.trim()
    const receiverEmail = (
      env['CONTACT_RECEIVER_EMAIL'] || 'admin@cintasmalena.com'
    ).trim()

    if (!smtpUser || !smtpPass) {
      console.error('[api/contact] Faltan credenciales SMTP (SMTP_USER / SMTP_PASS).')
      return NextResponse.json(
        {
          error:
            'El servicio de correo aún no tiene configuradas las credenciales SMTP en el servidor.',
        },
        { status: 500 },
      )
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    const logoPath = path.join(
      process.cwd(),
      'public',
      'brand',
      'cintasmalena-horizontal-logo-512.png',
    )
    const logoAttachments = fs.existsSync(logoPath)
      ? [
          {
            filename: 'cintasmalena-logo.png',
            path: logoPath,
            cid: 'cintas-malena-logo',
          },
        ]
      : []

    const logoHeaderHtml = logoAttachments.length
      ? `
          <div style="background-color: #ffffff; padding: 24px 24px 18px; text-align: center; border-bottom: 1px solid #eeeeee;">
            <img src="cid:cintas-malena-logo" alt="Cintas Malena" style="max-width: 240px; height: auto; display: inline-block;" />
          </div>
        `
      : ''

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safePhone = escapeHtml(phone)
    const safeSector = escapeHtml(sector)
    const safeMessage = escapeHtml(message)
    const cleanPhoneDigits = phone.replace(/\D/g, '')
    const waClientHref = cleanPhoneDigits
      ? `https://wa.me/${cleanPhoneDigits.length === 10 ? `52${cleanPhoneDigits}` : cleanPhoneDigits}`
      : null

    // 1. Notificación interna para Cintas Malena (admin@cintasmalena.com)
    await transporter.sendMail({
      from: `"Sitio Web Cintas Malena" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `Nueva cotización web (${sector}) — ${name}`,
      attachments: logoAttachments,
      text: `
Nueva solicitud de cotización desde el sitio web de Cintas Malena:

Nombre: ${name}
Correo electrónico: ${email}
Teléfono / WhatsApp: ${phone}
Sector / Industria: ${sector}

Mensaje y especificaciones:
${message}
      `.trim(),
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; background-color: #ffffff;">
          ${logoHeaderHtml}
          <div style="background-color: #0A0A0A; padding: 24px; color: #ffffff; border-bottom: 3px solid #EA1F22;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #EA1F22; font-weight: bold;">PLANTA PUEBLA · COTIZACIÓN WEB</p>
            <h2 style="margin: 8px 0 0; font-size: 20px; color: #ffffff;">Nueva Solicitud de Cotización</h2>
          </div>
          <div style="padding: 24px; color: #141414;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed; font-weight: bold; width: 170px; color: #0A0A0A;">Nombre / Empresa:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed; font-weight: bold; color: #0A0A0A;">Correo electrónico:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed;"><a href="mailto:${safeEmail}" style="color: #EA1F22; text-decoration: none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed; font-weight: bold; color: #0A0A0A;">Teléfono:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed;">
                  <a href="tel:${safePhone}" style="color: #0A0A0A; text-decoration: none;">${safePhone}</a>
                  ${
                    waClientHref
                      ? `&nbsp;•&nbsp;<a href="${waClientHref}" style="color: #16a34a; font-weight: bold; text-decoration: none;">Abrir WhatsApp</a>`
                      : ''
                  }
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed; font-weight: bold; color: #0A0A0A;">Sector / Industria:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0efed; font-weight: bold;">${safeSector}</td>
              </tr>
            </table>
            <div style="margin-top: 20px;">
              <p style="font-weight: bold; color: #0A0A0A; margin: 0 0 8px; font-size: 14px;">Mensaje y especificaciones:</p>
              <div style="background-color: #F6F5F3; padding: 16px; border-left: 3px solid #EA1F22; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</div>
            </div>
          </div>
          <div style="background-color: #F6F5F3; padding: 14px 24px; font-size: 12px; color: #666666; text-align: center;">
            Puedes responder directamente a este correo para escribirle a <strong>${safeName}</strong> (${safeEmail}).
          </div>
        </div>
      `,
    })

    // 2. Confirmación automática para el cliente
    await transporter.sendMail({
      from: `"Cintas Malena" <${smtpUser}>`,
      to: email,
      replyTo: receiverEmail,
      subject: `Recibimos tu solicitud de cotización — Cintas Malena`,
      attachments: logoAttachments,
      text: `
¡Hola ${name}!

Gracias por contactar a ${COMPANY.legalName}. Hemos recibido tu solicitud de cotización para el sector "${sector}" y nuestro equipo de planta en Puebla te responderá a la brevedad.

Resumen de tu mensaje:
- Teléfono: ${phone}
- Sector: ${sector}
- Especificaciones: ${message}

Si necesitas atención inmediata, también puedes escribirnos por WhatsApp al ${COMPANY.whatsapp.display}.

Atentamente,
${COMPANY.legalName}
${COMPANY.address.full}
      `.trim(),
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; background-color: #ffffff;">
          ${logoHeaderHtml}
          <div style="background-color: #0A0A0A; padding: 24px; color: #ffffff; border-bottom: 3px solid #EA1F22;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #EA1F22; font-weight: bold;">FABRICANTES DE CINTA RÍGIDA · PUEBLA</p>
            <h2 style="margin: 8px 0 0; font-size: 20px; color: #ffffff;">¡Gracias por contactarnos, ${safeName}!</h2>
          </div>
          <div style="padding: 24px; color: #141414; font-size: 14px; line-height: 1.6;">
            <p style="margin-top: 0;">Hemos recibido tu solicitud de cotización en <strong>${escapeHtml(COMPANY.legalName)}</strong>. Nuestro equipo revisará las especificaciones de tu proyecto y se pondrá en contacto contigo a la brevedad.</p>
            <div style="background-color: #F6F5F3; padding: 16px; border-left: 3px solid #EA1F22; margin: 20px 0;">
              <p style="margin: 0 0 8px; font-weight: bold; color: #0A0A0A;">Resumen de tu solicitud:</p>
              <p style="margin: 4px 0;"><strong>Sector / Industria:</strong> ${safeSector}</p>
              <p style="margin: 4px 0;"><strong>Teléfono:</strong> ${safePhone}</p>
              <p style="margin: 4px 0; white-space: pre-wrap;"><strong>Especificaciones:</strong> ${safeMessage}</p>
            </div>
            <p>Si deseas atención inmediata de planta, escríbenos por WhatsApp al <a href="${COMPANY.whatsapp.getUrl()}" style="color: #EA1F22; font-weight: bold; text-decoration: none;">${escapeHtml(COMPANY.whatsapp.display)}</a>.</p>
          </div>
          <div style="background-color: #F6F5F3; padding: 14px 24px; font-size: 12px; color: #666666; text-align: center;">
            ${escapeHtml(COMPANY.legalName)} • ${escapeHtml(COMPANY.address.full)}
          </div>
        </div>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[api/contact] Error al enviar correo de cotización:', error)
    return NextResponse.json(
      {
        error:
          'No pudimos enviar tu mensaje en este momento. Por favor intenta de nuevo o contáctanos por WhatsApp.',
      },
      { status: 500 },
    )
  }
}
