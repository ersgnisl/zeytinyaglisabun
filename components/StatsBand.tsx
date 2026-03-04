import FadeIn from '@/components/FadeIn'
import { company } from '@/data/company'

// Görsel 8 — stats band arka plan dokusu (koyu arka plana hafif doku)
// Dosyayı /public/images/gorsel8.jpg olarak ekleyin

export default function StatsBand() {
  return (
    <section className="relative py-14 px-4 bg-primary overflow-hidden">
      {/* Görsel 8 — arka plan doku */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-8 pointer-events-none"
        style={{ backgroundImage: "url('/images/gorsel8.jpg')" }}
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
          {company.stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1} direction="up">
              <div className="text-center">
                <p className="font-playfair text-4xl sm:text-5xl font-bold text-accent mb-2 leading-none">
                  {stat.value}
                </p>
                <p className="font-montserrat text-[10px] text-white/50 uppercase tracking-[0.18em]">
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
