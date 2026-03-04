import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import { company } from '@/data/company'

// Görsel 15 — iletişim banner arka planı
// Dosyayı /public/images/gorsel15.jpg olarak ekleyin

export default function ContactBanner() {
  return (
    <section className="relative py-24 px-4 overflow-hidden bg-primary text-white text-center">
      {/* Görsel 15 — arka plan */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/gorsel15.jpg"
          alt="Zeytinyağlı sabun iletişim arka plan görseli"
          fill
          className="object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      <div className="relative max-w-2xl mx-auto">
        <FadeIn direction="none">
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Loles Zeytinyağlı Sabun
          </h2>
          <p className="font-montserrat text-sm text-white/55 leading-relaxed mb-10 max-w-lg mx-auto">
            60 yıllık geleneğin sabununu deneyin. Geleneksel kazan pişirme, en az 6 ay güneşte kurutma.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} direction="up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary — Satın Al (UTM'li) */}
            <a
              href={company.links.loles}
              target="_blank"
              rel="noopener noreferrer"
              className="font-montserrat text-[11px] font-semibold tracking-[0.2em] uppercase bg-accent text-white px-10 py-4 hover:bg-accent/90 transition-colors duration-300"
            >
              Satın Al — Loles.com.tr ↗
            </a>
            {/* Secondary — İletişim */}
            <Link
              href="/iletisim"
              className="font-montserrat text-[11px] font-medium tracking-[0.18em] uppercase border border-white/30 text-white px-10 py-4 hover:border-white/70 hover:bg-white/5 transition-colors duration-300"
            >
              Bize Ulaşın
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
