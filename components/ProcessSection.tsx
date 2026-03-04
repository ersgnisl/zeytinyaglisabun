import Image from 'next/image'
import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'
import { processSteps } from '@/data/process'

const stepImages = [
  { src: '/images/gorsel3.jpg', alt: 'Zeytin hasadı erken hasat zeytinyağlı sabun üretimi' },
  { src: '/images/gorsel4.jpg', alt: 'Geleneksel bakır kazan pişirme zeytinyağlı sabun' },
  { src: '/images/gorsel5.jpg', alt: 'Zeytinyağlı sabun kalıplama ve el kesimi ahşap kalıp' },
  { src: '/images/gorsel6.jpg', alt: 'Zeytinyağlı sabun güneşte kurutma havalandırmalı raf' },
]

export default function ProcessSection() {
  return (
    <section className="py-24 px-4 bg-background overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        {/* Header */}
        <FadeIn direction="none">
          <p className="font-montserrat text-[10px] tracking-[0.32em] uppercase text-accent text-center mb-3">
            {tr.process.eyebrow}
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-primary text-center mb-2">
            {tr.process.title}{' '}
            <span className="italic text-accent">{tr.process.titleAccent}</span>
          </h2>
          <p className="font-montserrat text-sm text-primary/60 text-center max-w-lg mx-auto mb-14">
            {tr.process.subtitle}
          </p>
        </FadeIn>

        {/* Steps — yan yana, rounded çerçeveli kartlar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((step, index) => (
            <FadeIn key={step.id} delay={index * 0.12} direction="up">
              <div className="group rounded-2xl overflow-hidden border border-primary/10 hover:border-accent/40 shadow-sm hover:shadow-lg transition-all duration-300 bg-white h-full flex flex-col">
                {/* Görsel alanı */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-primary/8">
                  <Image
                    src={stepImages[index].src}
                    alt={stepImages[index].alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Adım numarası badge */}
                  <div className="absolute top-3 left-3 bg-primary/85 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <span className="font-montserrat text-[10px] font-bold text-white tracking-[0.15em]">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* İçerik */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="font-playfair text-lg font-bold text-primary mb-2.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="font-montserrat text-sm text-primary/70 leading-relaxed mb-4 hidden sm:block flex-1">
                    {step.description}
                  </p>
                  <p className="font-montserrat text-[10px] tracking-[0.12em] text-accent font-semibold uppercase mt-auto pt-2 border-t border-primary/8">
                    {step.detail}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
