import Image from 'next/image'
import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'
import { company } from '@/data/company'

// Görsel 16 — ürün fotoğrafı (Loles Zeytinyağlı Doğal Sabun 200g)
// Dosyayı /public/images/gorsel16.jpg olarak ekleyin

export default function ProductSpotlight() {
  const p = tr.product

  return (
    <section className="py-20 px-4 bg-primary overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Görsel alanı */}
          <FadeIn direction="right">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0 overflow-hidden bg-white/5">
              <Image
                src={`/images/${p.image}.jpg`}
                alt={p.imageAlt}
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>

          {/* İçerik */}
          <FadeIn direction="left">
            <div>
              <p className="font-montserrat text-[10px] tracking-[0.32em] uppercase text-accent mb-4">
                {p.eyebrow}
              </p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight">
                {p.name}
              </h2>
              <p className="font-montserrat text-sm text-white/40 mb-8 tracking-wider">
                {p.weight}
              </p>

              {/* Bullet faydalar */}
              <ul className="space-y-4 mb-10">
                {p.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                    <span className="font-montserrat text-sm text-white/70 leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA — Loles UTM'li */}
              <a
                href={company.links.loles}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-montserrat text-[11px] font-semibold tracking-[0.2em] uppercase bg-accent text-white px-10 py-4 hover:bg-accent/90 transition-colors duration-300"
              >
                {p.cta} — Loles.com.tr ↗
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
