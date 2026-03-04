import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import { tr } from '@/lib/i18n'
import { company } from '@/data/company'
import { historyArticle } from '@/data/history'

export const metadata: Metadata = {
  title: 'Tarihçe',
  description:
    'Zeytinyağlı sabunun antik Mezopotamya\'dan günümüze uzanan 3000 yıllık hikayesi. Diora Kimya\'nın Gaziantep\'teki geleneksel üretim felsefesi ve doğal sabunun bilimsel üstünlükleri.',
}

// Tarihçe bölüm görselleri — tarihce1.jpg … tarihce5.jpg
// Dosyaları /public/images/ klasörüne ekleyin (3:4 oran)
const sectionImages = [
  '/images/tarihce1.jpg',
  '/images/tarihce2.jpg',
  '/images/tarihce3.jpg',
  '/images/tarihce4.jpg',
  '/images/tarihce5.jpg',
]

export default function TarihcePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero — görsel katman, metin üstte */}
      <section className="relative min-h-[72vh] flex flex-col justify-end overflow-hidden">
        {/* Arka plan görseli */}
        <div className="absolute inset-0">
          <Image
            src="/images/gorsel13.jpg"
            alt="Diora Kimya zeytinyağlı sabun üretim mirası tarihçe"
            fill
            className="object-cover"
            priority
          />
          {/* Üstten koyu geçiş — metin okunurluğu */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/55 to-transparent" />
          {/* Alttan beyaz geçiş — sayfaya karışır */}
          <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Metin içeriği */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 pt-44 pb-28 w-full">
          <FadeIn direction="none">
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-accent mb-4">
              {tr.history.eyebrow}
            </p>
            <h1 className="font-playfair text-5xl sm:text-6xl font-bold mb-4 leading-tight text-white">
              {historyArticle.title}
            </h1>
            <p className="font-montserrat text-base text-white/70 mb-4">
              {historyArticle.subtitle}
            </p>
            <div className="flex items-center gap-4 text-white/50">
              <span className="font-montserrat text-xs">{historyArticle.readTime}</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Bölümler — 5 metin, sol tarafta 3:4 görsel */}
      <article className="py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-20">
          {historyArticle.sections.map((section, index) => (
            <FadeIn key={section.id} delay={index * 0.05}>
              <div className={`flex flex-col lg:flex-row gap-10 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Görsel — sabit küçük genişlik, her iki yanda eşit */}
                <div className="w-full lg:w-48 shrink-0">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md bg-primary/8">
                    <Image
                      src={sectionImages[index]}
                      alt={`${section.era} — ${section.title} zeytinyağlı sabun tarihi`}
                      fill
                      className="object-cover"
                    />
                    {/* Era badge */}
                    <div className="absolute top-3 left-3">
                      <span className="font-montserrat text-[9px] font-semibold tracking-[0.15em] uppercase bg-accent text-white px-2.5 py-1 rounded-full">
                        {section.era}
                      </span>
                    </div>
                    {/* Alt beyaz geçiş */}
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/65 to-transparent" />
                  </div>
                </div>

                {/* Metin — serbest, tam içerik görünür */}
                <div className="flex-1 flex flex-col justify-center">
                  <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-primary mb-4 leading-snug">
                    {section.title}
                  </h2>
                  <p className="font-montserrat text-base text-primary/75 leading-[1.85] mb-6">
                    {section.content}
                  </p>
                  <Link
                    href={`/blog/${section.slug}`}
                    className="inline-flex items-center gap-2 font-montserrat text-[11px] font-semibold tracking-[0.14em] uppercase text-accent hover:text-primary transition-colors group"
                  >
                    Detaylı Oku
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>

              {index < historyArticle.sections.length - 1 && (
                <div className="mt-12 border-t border-primary/8" />
              )}
            </FadeIn>
          ))}
        </div>
      </article>

      {/* Doğal Sabunun Üstünlükleri — emoji kaldırıldı, rakamlar eklendi, eşit boyut kartlar */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-5xl mx-auto">
          <FadeIn direction="none">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-center mb-12">
              {tr.history.advantagesTitle}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {historyArticle.advantages.map((adv, i) => (
              <FadeIn key={adv.title} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 p-7 h-full flex flex-col">
                  {/* Rakam */}
                  <span className="font-playfair text-4xl font-bold text-accent/40 block mb-4 leading-none">
                    {adv.number}
                  </span>
                  {/* Accent line */}
                  <div className="w-6 h-px bg-accent mb-5" />
                  <h3 className="font-playfair text-xl font-bold text-white mb-3 leading-snug">
                    {adv.title}
                  </h3>
                  <p className="font-montserrat text-sm text-white/70 leading-relaxed flex-1">
                    {adv.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <FadeIn>
          <p className="font-montserrat text-sm text-primary/65 mb-6">
            Bu mirası deneyimlemek ister misiniz?
          </p>
          <a
            href={company.links.loles}
            target="_blank"
            rel="noopener noreferrer"
            className="font-montserrat text-sm font-semibold bg-accent text-white px-8 py-3.5 hover:bg-accent/90 transition-colors inline-block"
          >
            Satın Al — Loles.com.tr ↗
          </a>
          <div className="mt-8">
            <Link
              href="/"
              className="font-montserrat text-xs text-primary/45 hover:text-primary/70 transition-colors"
            >
              ← {tr.history.backLink}
            </Link>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </div>
  )
}
