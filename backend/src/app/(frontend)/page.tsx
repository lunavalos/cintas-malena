import React from 'react'
import Link from 'next/link'

export default function BackendHomePage() {
  return (
    <main
      style={{
        maxWidth: '520px',
        padding: '2.5rem',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '16px',
        backgroundColor: '#121212',
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#EA1F22',
          fontWeight: 700,
          marginBottom: '0.75rem',
        }}
      >
        Cintas Malena · Payload CMS
      </div>
      <h1 style={{ margin: '0 0 0.75rem', fontSize: '1.75rem', fontWeight: 700 }}>
        Backend de Blog Activo
      </h1>
      <p style={{ margin: '0 0 1.75rem', color: '#C4BDBA', lineHeight: 1.6 }}>
        Este servicio gestiona exclusivamente el blog dinámico de Cintas Malena mediante Payload
        CMS y expone su API REST en <code style={{ color: '#FFFFFF' }}>/api/posts</code>.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Link
          href="/admin"
          style={{
            backgroundColor: '#EA1F22',
            color: '#FFFFFF',
            padding: '0.75rem 1.25rem',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          Abrir Panel Admin →
        </Link>
        <a
          href="/api/posts"
          style={{
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#FFFFFF',
            padding: '0.75rem 1.25rem',
            borderRadius: '999px',
            textDecoration: 'none',
            fontWeight: 500,
            fontSize: '0.9rem',
          }}
        >
          Ver API /api/posts
        </a>
      </div>
    </main>
  )
}
