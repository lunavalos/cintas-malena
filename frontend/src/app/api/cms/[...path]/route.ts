import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

const ALLOWED_ROOTS = new Set(['users', 'media', 'categories', 'posts'])

function getPayloadBaseUrl(): string {
  // Read via dynamic lookup so Next.js never freezes a stale build-time value on the server
  const env = process.env
  const raw =
    env['PAYLOAD_INTERNAL_URL'] ||
    env['PAYLOAD_URL'] ||
    env['NEXT_PUBLIC_PAYLOAD_URL'] ||
    'http://localhost:3001'
  return raw.replace(/\/$/, '')
}

function normalizeSetCookie(cookie: string): string {
  return cookie.replace(/;\s*Domain=[^;]*/gi, '')
}

async function handleProxy(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params

  if (!path || path.length === 0 || !ALLOWED_ROOTS.has(path[0])) {
    return NextResponse.json({ message: 'Ruta no permitida' }, { status: 403 })
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const incomingSecFetch = req.headers.get('sec-fetch-site')
    if (incomingSecFetch === 'cross-site') {
      return NextResponse.json(
        { message: 'Solicitud cross-site bloqueada' },
        { status: 403 },
      )
    }
  }

  const payloadBaseUrl = getPayloadBaseUrl()
  const targetUrl = new URL(`/api/${path.join('/')}`, payloadBaseUrl)
  targetUrl.search = req.nextUrl.search

  const forwardHeaders = new Headers()
  const cookie = req.headers.get('cookie')
  if (cookie) forwardHeaders.set('cookie', cookie)

  const contentType = req.headers.get('content-type')
  if (contentType) forwardHeaders.set('content-type', contentType)

  const accept = req.headers.get('accept')
  if (accept) forwardHeaders.set('accept', accept)

  const origin = req.headers.get('origin') || req.nextUrl.origin
  if (origin) forwardHeaders.set('origin', origin)

  const secFetchSite = req.headers.get('sec-fetch-site')
  if (secFetchSite) forwardHeaders.set('sec-fetch-site', secFetchSite)

  const init: RequestInit = {
    method: req.method,
    headers: forwardHeaders,
    cache: 'no-store',
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const bodyBuffer = await req.arrayBuffer()
    if (bodyBuffer.byteLength > 0) {
      init.body = bodyBuffer
    }
  }

  let upstream: Response
  try {
    upstream = await fetch(targetUrl.toString(), init)
  } catch (err) {
    console.error(`[api/cms] Error connecting to Payload (${payloadBaseUrl}):`, err)
    return NextResponse.json(
      {
        message:
          'No se pudo conectar con el servidor de Payload. Verifica que el backend de Cintas Malena esté encendido.',
      },
      { status: 503 },
    )
  }

  const responseBody = await upstream.arrayBuffer()
  const responseHeaders = new Headers()

  const upstreamContentType = upstream.headers.get('content-type')
  if (upstreamContentType) {
    responseHeaders.set('content-type', upstreamContentType)
  }

  const setCookies =
    typeof upstream.headers.getSetCookie === 'function'
      ? upstream.headers.getSetCookie()
      : []

  for (const rawCookie of setCookies) {
    responseHeaders.append('set-cookie', normalizeSetCookie(rawCookie))
  }

  if (
    upstream.ok &&
    (req.method === 'POST' || req.method === 'PATCH' || req.method === 'DELETE')
  ) {
    try {
      revalidatePath('/', 'layout')
      if (path[0] === 'posts' || path[0] === 'categories' || path[0] === 'media') {
        revalidatePath('/blog', 'layout')
      }
    } catch {
      // Ignore revalidation errors outside ISR
    }
  }

  return new NextResponse(responseBody, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  })
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return handleProxy(req, context)
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return handleProxy(req, context)
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return handleProxy(req, context)
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return handleProxy(req, context)
}
