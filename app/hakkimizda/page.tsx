import type { Metadata } from 'next'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import { tr } from '@/lib/i18n'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description:
    '1964\'ten bu yana 3. kuşak tarafından yönetilen Diora Kimya\'nın hikayesi. Gaziantep\'teki üretim tesisimizden 60+ ülkeye ihracat, 5 marka, 100+ ürün.',
}

const milestones = [
  { year: '1964', text: 'Aile işletmesi olarak Gaziantep\'te kuruluş.' },
  { year: '2. Kuşak', text: 'Üretim kapasitesi ve ihracat ağı genişletildi.' },
  { year: '3. Kuşak', text: 'Loles markası doğdu; e-ticaret ve 60+ ülke ihracatı.' },
]

export default function HakkimizdaPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn direction="none">
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-accent mb-4">
              {tr.about.eyebrow}
            </p>
            <h1 className="font-playfair text-5xl sm:text-6xl font-bold mb-4 leading-tight">
              {tr.about.title}
              <br />
              <span className="italic text-accent">{tr.about.titleAccent}</span>
            </h1>
            <p className="font-montserrat text-sm text-white/50 max-w-xl mx-auto mt-4">
              Gaziantep merkezli, 3. kuşak aile şirketi · 5 marka · 100+ ürün · 60+ ülke ihracat
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Ana hikaye */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <p className="font-montserrat text-base sm:text-lg text-primary/70 leading-relaxed mb-8">
              {tr.about.intro}
            </p>
            <p className="font-montserrat text-base text-primary/70 leading-relaxed mb-8">
              Üretimimiz <strong className="text-primary">Gaziantep</strong>&apos;teki modern tesisimizde,
              geleneksel kazan pişirme yöntemiyle sürdürülmektedir. Her sabun; seçkin zeytinyağı temini,
              geleneksel bakır kazan pişirme (72–96 saat), elle kesim ve en az altı aylık güneşte kurutma
              aşamalarından geçer. Sabır, en önemli hammaddemizdir.
            </p>
            <p className="font-montserrat text-base text-primary/70 leading-relaxed">
              Bugün 5 farklı marka altında 100&apos;den fazla ürünle faaliyet gösteren Diora Kimya,
              Kanada&apos;dan Japonya&apos;ya uzanan ihracat ağıyla geleneksel Türk sabun geleneğini
              dünyaya taşımaktadır.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Kilometre taşları (timeline) */}
      <section className="py-16 px-4 bg-background border-t border-primary/8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-playfair text-3xl font-bold text-primary mb-10">
              Kilometre Taşları
            </h2>
          </FadeIn>
          <div className="relative border-l-2 border-accent/30 pl-8 space-y-10">
            {milestones.map((m, i) => (
              <FadeIn key={m.year} delay={i * 0.12} direction="left">
                <div className="relative">
                  {/* Nokta */}
                  <div className="absolute -left-10 top-1 w-3 h-3 rounded-full bg-accent" />
                  <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-accent mb-1">
                    {m.year}
                  </p>
                  <p className="font-montserrat text-sm text-primary/65 leading-relaxed">
                    {m.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* İstatistikler */}
      <section className="py-16 px-4 bg-primary">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {company.stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="font-playfair text-4xl sm:text-5xl font-bold text-accent mb-2">
                    {stat.value}
                  </p>
                  <p className="font-montserrat text-xs text-white/50 uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* İhracat */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-4">
              {tr.about.exportTitle}
            </h2>
            <p className="font-montserrat text-base text-primary/60 leading-relaxed mb-8">
              {tr.about.exportDesc}
            </p>
          </FadeIn>
          <div className="flex flex-wrap gap-3">
            {company.exportCountriesList.map((country, i) => (
              <FadeIn key={country} delay={i * 0.05}>
                <span className="font-montserrat text-sm bg-accent/10 text-accent px-4 py-2 rounded-full border border-accent/20">
                  {country}
                </span>
              </FadeIn>
            ))}
            <FadeIn delay={company.exportCountriesList.length * 0.05}>
              <span className="font-montserrat text-sm bg-primary/5 text-primary/50 px-4 py-2 rounded-full border border-primary/10">
                +{company.exportCountriesCount - company.exportCountriesList.length} ülke daha
              </span>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Değerler */}
      <section className="py-20 px-4 bg-background border-t border-primary/8">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-12">
              {tr.about.valuesTitle}
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {tr.about.values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.15}>
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="font-playfair text-xl font-bold text-primary mb-2">
                    {value.title}
                  </h3>
                  <p className="font-montserrat text-sm text-primary/60 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — Tek çıkış: Loles satın al */}
      <section className="py-20 px-4 bg-primary text-white text-center">
        <FadeIn>
          <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-accent mb-4">
            Ürünü Keşfedin
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold mb-4">
            Loles Zeytinyağlı Doğal Sabun
          </h2>
          <p className="font-montserrat text-sm text-white/50 max-w-lg mx-auto mb-10">
            60 yıllık ustanın tarifiyle üretilen sabunu Loles.com.tr üzerinden satın alabilirsiniz.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/tarihce"
              className="font-montserrat text-sm font-medium tracking-[0.12em] uppercase border border-white/30 text-white px-8 py-3.5 hover:border-white/70 hover:bg-white/5 transition-colors"
            >
              {tr.about.ctaHistory}
            </Link>
            <a
              href={company.links.loles}
              target="_blank"
              rel="noopener noreferrer"
              className="font-montserrat text-sm font-semibold tracking-[0.12em] uppercase bg-accent text-white px-8 py-3.5 hover:bg-accent/90 transition-colors"
            >
              {tr.about.ctaBuy} ↗
            </a>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </div>
  )
}
