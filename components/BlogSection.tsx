import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import { tr } from '@/lib/i18n'

export default function BlogSection() {
  const cards = tr.blog.cards

  return (
    <section className="py-20 px-4 bg-background border-t border-primary/8">
      <div className="max-w-7xl mx-auto">
        <FadeIn direction="none">
          <p className="font-montserrat text-[10px] tracking-[0.32em] uppercase text-accent mb-3">
            {tr.blog.eyebrow}
          </p>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-primary mb-14">
            {tr.blog.title}{' '}
            <span className="italic text-accent">{tr.blog.titleAccent}</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <FadeIn key={card.badge} delay={index * 0.1} direction="up">
              <Link
                href={`/blog/${card.slug}`}
                className="group flex flex-col h-full border border-primary/8 hover:border-accent/30 transition-colors duration-300 rounded-xl overflow-hidden hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-primary/10">
                  <Image
                    src={`/images/gorsel${10 + index}.jpg`}
                    alt={card.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="font-montserrat text-[9px] font-semibold tracking-[0.15em] uppercase bg-accent text-white px-2.5 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1 bg-white">
                  <p className="font-montserrat text-[9px] text-primary/40 uppercase tracking-[0.18em] mb-2">
                    {card.era}
                  </p>
                  <h3 className="font-playfair text-lg font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors duration-200">
                    {card.title}
                  </h3>
                  <p className="font-montserrat text-sm text-primary/65 leading-relaxed flex-1">
                    {card.excerpt}
                  </p>
                  <span className="font-montserrat text-[10px] font-semibold tracking-[0.12em] uppercase text-accent group-hover:text-primary transition-colors mt-4 inline-block">
                    {tr.blog.readMore}
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
