import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import { MotionProvider } from '@/components/motion/MotionContext'
import { SiteChrome } from '@/components/layout/SiteChrome'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Cintas Malena | Fabricantes de Cinta Rígida Tejida en Puebla',
    template: '%s | Cintas Malena',
  },
  description:
    'Empresa 100% poblana con más de 40 años fabricando cinta rígida tejida, elástico entorchado, agujetas, cordón e hilaza a la medida. Envíos a toda la República Mexicana.',
  icons: {
    icon: [{ url: '/brand/favicon.png', type: 'image/png' }],
    shortcut: '/brand/favicon.png',
    apple: '/brand/favicon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={outfit.variable}>
      <body className="min-h-screen bg-white text-black antialiased">
        <MotionProvider>
          <SiteChrome>{children}</SiteChrome>
        </MotionProvider>
      </body>
    </html>
  )
}
