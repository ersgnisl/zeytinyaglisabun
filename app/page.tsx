import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import StatsBand from '@/components/StatsBand'
import ProcessSection from '@/components/ProcessSection'
import FeaturesSection from '@/components/FeaturesSection'
import GlobalHeritage from '@/components/GlobalHeritage'
import BlogSection from '@/components/BlogSection'
import ProductSpotlight from '@/components/ProductSpotlight'
import SeoSection from '@/components/SeoSection'
import ContactBanner from '@/components/ContactBanner'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Zeytinyağlı Sabun | Diora Kimya – 1964\'ten Beri Doğal Üretim',
  description:
    '1964\'ten beri Gaziantep\'te geleneksel kazan pişirme ve güneşte kurutma yöntemiyle üretilen doğal zeytinyağlı sabun. Loles markasıyla satışta.',
}

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero — Görsel 1 + Görsel 2 */}
      <HeroSection />

      {/* 2. Kanıt bandı — 1964 / 60+ / 3. Kuşak / 6 Ay · Görsel 8 doku */}
      <StatsBand />

      {/* 3. Üretim süreci — 4 adım · Görsel 3–6 */}
      <ProcessSection />

      {/* 4. Neden Diora? — USP kartları · Görsel 7 + Görsel 14 ikonlar · Görsel 8 bg */}
      <FeaturesSection />

      {/* 5. Global Bir Miras — ülke chip'leri · Görsel 9 */}
      <GlobalHeritage />

      {/* 6. Tarihçe / Blog kartları — Görsel 10–13 */}
      <BlogSection />

      {/* 7. Ürün Spotlight — Loles sabun · Görsel 16 */}
      <ProductSpotlight />

      {/* 8. SEO bölümleri — "Zeytinyağlı sabun nedir?" + SSS */}
      <SeoSection />

      {/* 9. İletişim / CTA banner — Görsel 15 arka plan */}
      <ContactBanner />

      {/* 10. Footer */}
      <Footer />
    </main>
  )
}
