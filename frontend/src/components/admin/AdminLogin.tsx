'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react'
import { type AdminUser, cmsFetch } from './types'

interface AdminLoginProps {
  onSuccess: (user: AdminUser) => void
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const emailId = useId()
  const passwordId = useId()
  const errorId = useId()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSubmitting(true)

    const res = await cmsFetch<{ user?: AdminUser }>('users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), password }),
    })

    setSubmitting(false)

    if (!res.ok || !res.data?.user) {
      setError(
        res.status === 401
          ? 'Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.'
          : res.errorMessage || 'No se pudo iniciar sesión.',
      )
      return
    }

    onSuccess(res.data.user)
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-[#0A0A0A] px-4 py-12 text-black">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, rgba(234, 31, 34, 0.2) 0%, rgba(10, 10, 10, 0) 58%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[440px]">
        <div className="mb-7 flex flex-col items-center text-center">
          <img
            src="/brand/cintasmalena-horizontal-logo-white.svg"
            alt="Cintas Malena"
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#EA1F22]/45 bg-[#EA1F22]/15 px-3 py-1 text-[11px] font-bold tracking-[0.16em] uppercase text-white">
            <Lock aria-hidden="true" className="h-3 w-3 text-[#EA1F22]" />
            Panel de Administración
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white p-7 shadow-2xl sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-black">
            Iniciar sesión
          </h1>
          <p className="mt-1 text-sm text-black/60">
            Administra los artículos del blog, categorías, biblioteca multimedia y usuarios de Cintas Malena.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" method="POST">
            <div>
              <label htmlFor={emailId} className="block text-sm font-semibold text-black">
                Correo electrónico <span aria-hidden="true" className="text-[#EA1F22]">*</span>
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                required
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError(null)
                }}
                placeholder="admin@cintasmalena.com.mx"
                className="mt-1.5 min-h-[48px] w-full rounded-xl border border-black/20 bg-[#F6F5F3] px-3.5 text-base text-black placeholder:text-black/40 focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
              />
            </div>

            <div>
              <label htmlFor={passwordId} className="block text-sm font-semibold text-black">
                Contraseña <span aria-hidden="true" className="text-[#EA1F22]">*</span>
              </label>
              <div className="relative mt-1.5">
                <input
                  id={passwordId}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  enterKeyHint="done"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="••••••••••••"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  className="min-h-[48px] w-full rounded-xl border border-black/20 bg-[#F6F5F3] pl-3.5 pr-12 text-base text-black placeholder:text-black/40 focus-visible:outline-2 focus-visible:outline-[#EA1F22]"
                />
                <button
                  type="button"
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-black/55 transition-colors hover:bg-black/8 hover:text-black"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Eye aria-hidden="true" className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                id={errorId}
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] w-full cursor-pointer rounded-xl bg-[#EA1F22] px-5 text-sm font-bold tracking-[0.12em] uppercase text-white shadow-sm transition-colors hover:bg-[#B8211F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA1F22] disabled:opacity-60"
            >
              {submitting ? 'Ingresando...' : 'Entrar al panel'}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-[#EA1F22]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Volver a Cintas Malena
          </Link>
        </div>
      </div>
    </div>
  )
}
