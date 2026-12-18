import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import { MotionProvider } from '@/components/motion/MotionContext'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat'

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
    icon: '/brand/cintasmalena-isotype-512.png',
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
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
      </body>
    </html>
  )
}
