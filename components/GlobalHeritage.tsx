import Image from 'next/image'
import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'
import { company } from '@/data/company'

// Görsel 9 — ülkeler bölümü arka plan / yan görsel
// Dosyayı /public/images/gorsel9.jpg olarak ekleyin

export default function GlobalHeritage() {
  return (
    <section className="relative py-20 px-4 bg-background overflow-hidden">
      {/* Görsel 9 — sağ kenarda dekoratif görsel */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block pointer-events-none">
        <Image
          src="/images/gorsel9.jpg"
          alt="Dünya haritası zeytinyağlı sabun ihracat ülkeleri"
          fill
          className="object-cover opacity-10"
        />
        {/* Soldaki fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent" />
      </div>

      <div className="relative max-w-5xl mx-auto">
        <FadeIn direction="none">
          <p className="font-montserrat text-[10px] tracking-[0.32em] uppercase text-accent mb-3">
            {tr.globalHeritage.eyebrow}
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-primary mb-4">
            {tr.globalHeritage.title}
          </h2>
          <p className="font-montserrat text-base text-primary/60 leading-relaxed mb-10 max-w-xl">
            {tr.globalHeritage.desc}
          </p>
        </FadeIn>

        {/* Ülke chip'leri */}
        <div className="flex flex-wrap gap-3">
          {company.exportCountriesList.map((country, i) => (
            <FadeIn key={country} delay={i * 0.04} direction="none">
              <span className="font-montserrat text-sm bg-accent/10 text-accent px-4 py-2 rounded-full border border-accent/20 hover:bg-accent/20 transition-colors">
                {country}
              </span>
            </FadeIn>
          ))}
          <FadeIn delay={company.exportCountriesList.length * 0.04} direction="none">
            <span className="font-montserrat text-sm bg-primary/5 text-primary/50 px-4 py-2 rounded-full border border-primary/10">
              {tr.globalHeritage.extra}
            </span>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
