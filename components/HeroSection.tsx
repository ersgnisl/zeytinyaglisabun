import Image from 'next/image'
import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'
import { company } from '@/data/company'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Sol: Görsel panel — Görsel 1 ana, Görsel 2 overlay doku */}
      <div className="relative h-[45vh] lg:h-auto lg:flex-[55] overflow-hidden bg-[#1a2410]">
        {/* Görsel 1 — hero ana fotoğraf, mix-blend kaldırıldı, temiz görüntü
            Dosyayı /public/images/gorsel1.jpg olarak ekleyin */}
        <Image
          src="/images/gorsel1.jpg"
          alt="Zeytinyağlı sabun el yapımı geleneksel üretim Gaziantep"
          fill
          className="object-cover"
          priority
        />

        {/* Görsel 2 — opsiyonel ince doku overlay (çok düşük opacity)
            Dosyayı /public/images/gorsel2.jpg olarak ekleyin */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('/images/gorsel2.jpg')" }}
          aria-hidden="true"
        />

        {/* Sadece alt kısımda hafif soluklaşma */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Kuruluş yılı — dekoratif */}
        <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 select-none pointer-events-none">
          <p className="font-playfair text-[5rem] lg:text-[7rem] font-bold leading-none text-white/15 tracking-tight">
            {company.founded}
          </p>
        </div>
      </div>

      {/* Sağ: İçerik paneli */}
      <div className="flex-1 lg:flex-[45] flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-20 bg-background pt-8 pb-12 lg:py-0">
        <FadeIn delay={0.1} direction="none">
          <p className="font-montserrat text-[10px] tracking-[0.32em] uppercase text-accent mb-5">
            {tr.hero.eyebrow}
          </p>
        </FadeIn>

        <FadeIn delay={0.25}>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-primary leading-[1.08] mb-5">
            {tr.hero.title}
            <br />
            <span className="italic text-accent">{tr.hero.titleAccent}</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.38}>
          <div className="w-10 h-px bg-accent mb-6" />
        </FadeIn>

        <FadeIn delay={0.48}>
          <p className="font-montserrat text-base text-primary/75 leading-[1.8] mb-10 max-w-sm">
            {tr.hero.description}
          </p>
        </FadeIn>

        <FadeIn delay={0.62}>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={company.links.loles}
              target="_blank"
              rel="noopener noreferrer"
              className="font-montserrat text-[11px] font-semibold tracking-[0.16em] uppercase bg-primary text-white px-8 py-4 hover:bg-accent transition-colors duration-300 text-center"
            >
              {tr.hero.cta}
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.8} direction="none">
          <div className="flex items-center gap-3 mt-12 text-primary/40">
            <div className="w-6 h-px bg-primary/25" />
            <span className="font-montserrat text-[10px] tracking-[0.25em] uppercase">
              {tr.hero.scrollHint}
            </span>
            <svg
              className="w-3.5 h-3.5 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
