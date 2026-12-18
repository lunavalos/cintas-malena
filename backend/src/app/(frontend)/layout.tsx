import React from 'react'

export const metadata = {
  title: 'Cintas Malena · Payload CMS',
  description: 'Backend desacoplado de Payload CMS para el blog de Cintas Malena.',
}

export default function FrontendRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          backgroundColor: '#0A0A0A',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  )
}
