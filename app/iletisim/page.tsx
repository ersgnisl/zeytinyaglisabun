import type { Metadata } from 'next'
import Image from 'next/image'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import { tr } from '@/lib/i18n'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'İletişim',
  description:
    'Diora Kimya ile iletişime geçin. Gaziantep üretim tesisi, özel üretim talepleri ve ihracat soruları için bilgilerimiz.',
}

// Görsel 9 — iletişim sayfası arka planı
// Dosyayı /public/images/gorsel9.jpg olarak ekleyin

const contactInfo = [
  {
    label: tr.contact.addressLabel,
    value: `${company.address.street}, ${company.address.district}, ${company.address.city} ${company.address.postalCode}`,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: tr.contact.phoneLabel,
    value: company.contact.phone,
    href: `tel:${company.contact.phone}`,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: tr.contact.emailLabel,
    value: company.contact.email,
    href: `mailto:${company.contact.email}`,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

export default function IletisimPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero — Görsel 9 tam sayfa arka planı */}
      <section className="relative min-h-screen flex flex-col justify-center px-4 overflow-hidden">
        {/* Görsel 9 — arka plan */}
        <div className="absolute inset-0">
          <Image
            src="/images/gorsel9.jpg"
            alt="Zeytinyağlı sabun iletişim arka planı"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/75" />
        </div>

        <div className="relative max-w-4xl mx-auto w-full pt-32 pb-20">
          <FadeIn direction="none">
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-accent mb-4">
              {tr.contact.eyebrow}
            </p>
            <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {tr.contact.title}
            </h1>
            <p className="font-montserrat text-base text-white/70 max-w-lg leading-relaxed mb-14">
              {tr.contact.subtitle}
            </p>
          </FadeIn>

          {/* İletişim kartları — 4 kart, aynı stil */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {contactInfo.map((info, i) => (
              <FadeIn key={info.label} delay={i * 0.1} direction="up">
                <div className="bg-white/10 backdrop-blur-sm border border-white/15 p-6 rounded-xl hover:bg-white/15 transition-colors h-full">
                  <div className="text-accent mb-3">{info.icon}</div>
                  <p className="font-montserrat text-[10px] text-white/50 uppercase tracking-widest mb-2">
                    {info.label}
                  </p>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="font-montserrat text-sm text-white hover:text-accent transition-colors leading-relaxed"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="font-montserrat text-sm text-white leading-relaxed">
                      {info.value}
                    </p>
                  )}
                </div>
              </FadeIn>
            ))}

            {/* Üretim Tesisi — aynı kart stili */}
            <FadeIn delay={0.3} direction="up">
              <div className="bg-white/10 backdrop-blur-sm border border-white/15 p-6 rounded-xl hover:bg-white/15 transition-colors h-full">
                <div className="text-accent mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <p className="font-montserrat text-[10px] text-white/50 uppercase tracking-widest mb-2">
                  Üretim Tesisi
                </p>
                <p className="font-montserrat text-sm text-white leading-relaxed">
                  Gaziantep Organize Sanayi Bölgesi — Türkiye
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Hızlı bağlantılar */}
          <FadeIn delay={0.4}>
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="font-montserrat text-xs text-white/50 uppercase tracking-widest mb-4">
                Hızlı Bağlantılar
              </p>
              <a
                href={company.links.loles}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-montserrat text-[11px] font-semibold tracking-[0.16em] uppercase bg-accent text-white px-8 py-3.5 hover:bg-accent/90 transition-colors"
              >
                Loles Satış Sayfası ↗
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  )
}
