import type { Metadata } from 'next'
import { Playfair_Display, Montserrat } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Zeytinyağlı Sabun | Diora Kimya – 1964\'ten Beri Doğal Üretim',
    template: '%s | Zeytinyağlı Sabun · Diora Kimya',
  },
  description:
    '1964\'ten beri Gaziantep\'te geleneksel kazan pişirme ve güneşte kurutma yöntemiyle üretilen doğal zeytinyağlı sabun. 3. kuşak aile şirketi Diora Kimya, 60+ ülkeye ihracat yapıyor.',
  keywords: [
    'zeytinyağlı sabun',
    'doğal sabun',
    'el yapımı sabun',
    'Diora Kimya',
    'Loles sabun',
    'geleneksel sabun',
    'organik sabun',
    'Gaziantep sabun',
    'kazan pişirme sabun',
    'SLS paraben içermeyen sabun',
    'zeytinyağı sabunu faydaları',
    'doğal cilt bakım',
  ],
  openGraph: {
    title: 'Zeytinyağlı Sabun | Diora Kimya – 60 Yıllık Miras',
    description: 'Gaziantep\'te üretilen geleneksel kazan pişirme zeytinyağlı sabun. 3. kuşak aile şirketi, 60+ ülke ihracat.',
    locale: 'tr_TR',
    type: 'website',
    siteName: 'zeytinyaglisabun.com',
  },
  alternates: {
    canonical: 'https://zeytinyaglisabun.com',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
