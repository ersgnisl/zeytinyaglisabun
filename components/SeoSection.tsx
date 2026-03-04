import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'

export default function SeoSection() {
  const s = tr.seo

  return (
    <section className="py-20 px-4 bg-background border-t border-primary/8">
      <div className="max-w-4xl mx-auto">

        {/* Bölüm 1 — Zeytinyağlı Sabun Nedir? */}
        <FadeIn direction="none">
          <div className="mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-6">
              {s.whatTitle}
            </h2>
            <p className="font-montserrat text-base text-primary/75 leading-[1.9]">
              {s.whatText}
            </p>
          </div>
        </FadeIn>

        {/* Bölüm 2 — SSS */}
        <FadeIn direction="none">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-8">
            {s.faqTitle}
          </h2>
        </FadeIn>

        <div className="space-y-3">
          {s.faqs.map((faq, i) => (
            <FadeIn key={i} delay={Math.min(i * 0.04, 0.4)}>
              <details className="group border border-primary/10 open:border-accent/25 transition-colors rounded-lg">
                <summary className="flex items-start justify-between p-5 cursor-pointer list-none gap-4">
                  <h3 className="font-playfair text-[1.05rem] font-bold text-primary leading-snug">
                    {faq.q}
                  </h3>
                  <svg
                    className="w-4 h-4 text-accent shrink-0 mt-1 group-open:rotate-180 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5">
                  <p className="font-montserrat text-sm text-primary/72 leading-[1.85]">
                    {faq.a}
                  </p>
                </div>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
