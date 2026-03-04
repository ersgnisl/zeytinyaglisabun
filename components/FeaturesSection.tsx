import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'
import { features } from '@/data/process'

export default function FeaturesSection() {
  return (
    <section className="relative py-24 px-4 bg-primary overflow-hidden">
      {/* Görsel 8 — arka plan doku (çok düşük opacity) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5 pointer-events-none"
        style={{ backgroundImage: "url('/images/gorsel8.jpg')" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl w-full mx-auto">
        {/* Header */}
        <FadeIn direction="none">
          <p className="font-montserrat text-[10px] tracking-[0.32em] uppercase text-accent text-center mb-3">
            {tr.features.eyebrow}
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white text-center mb-2">
            {tr.features.title}
          </h2>
          <p className="font-montserrat text-sm text-white/60 text-center max-w-lg mx-auto mb-14">
            {tr.features.subtitle}
          </p>
        </FadeIn>

        {/* Feature cards — görseller kaldırıldı, rakamlar eklendi */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/8">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.12} direction="up">
              <div className="group bg-primary p-7 sm:p-9 hover:bg-white/5 transition-colors duration-300 h-full">
                {/* Büyük rakam */}
                <span className="font-playfair text-5xl font-bold text-accent/25 block mb-4 group-hover:text-accent/45 transition-colors duration-300 leading-none">
                  {index + 1}
                </span>
                {/* Accent line */}
                <div className="w-6 h-px bg-accent mb-5 group-hover:w-10 transition-all duration-300" />
                <h3 className="font-playfair text-lg font-bold text-white mb-3 leading-snug">
                  {feature.title}
                </h3>
                <p className="font-montserrat text-sm text-white/65 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
