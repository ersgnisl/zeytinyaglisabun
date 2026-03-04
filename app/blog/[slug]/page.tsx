import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import { company } from '@/data/company'
import { blogArticles, blogSlugs } from '@/data/blogArticles'

export async function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const article = blogArticles[params.slug]
  if (!article) return {}
  return {
    title: article.metaTitle,
    description: article.metaDesc,
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const article = blogArticles[params.slug]
  if (!article) notFound()

  return (
    <div className="min-h-screen bg-background">
      {/* Hero görsel — ilgili görsel tam genişlik */}
      <div className="relative w-full h-[45vh] sm:h-[55vh] bg-primary overflow-hidden mt-20">
        <Image
          src={`/images/${article.image}.jpg`}
          alt={article.alt}
          fill
          className="object-cover opacity-75"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
        {/* Badge + dönem */}
        <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-12 pb-10 max-w-4xl mx-auto">
          <span className="font-montserrat text-[10px] font-semibold tracking-[0.2em] uppercase bg-accent text-white px-3 py-1.5 rounded-full inline-block mb-4">
            {article.badge}
          </span>
          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {article.title}
          </h1>
          <p className="font-montserrat text-sm text-white/60 mt-3">{article.readTime}</p>
        </div>
      </div>

      {/* Makale içeriği */}
      <article className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Giriş */}
          <FadeIn>
            <p className="font-montserrat text-lg text-primary/80 leading-[1.85] mb-12 border-l-4 border-accent pl-6">
              {article.intro}
            </p>
          </FadeIn>

          {/* Bölümler */}
          <div className="space-y-12">
            {article.sections.map((section, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div>
                  <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-primary mb-4 leading-snug">
                    {section.heading}
                  </h2>
                  <p className="font-montserrat text-base text-primary/75 leading-[1.85]">
                    {section.body}
                  </p>
                </div>
                {i < article.sections.length - 1 && (
                  <hr className="mt-10 border-primary/8" />
                )}
              </FadeIn>
            ))}
          </div>

          {/* Sonuç */}
          <FadeIn delay={0.3}>
            <div className="mt-14 p-6 sm:p-8 bg-accent/6 border border-accent/15 rounded-xl">
              <p className="font-montserrat text-base text-primary/80 leading-[1.85] italic">
                {article.conclusion}
              </p>
            </div>
          </FadeIn>
        </div>
      </article>

      {/* İlgili Makaleler */}
      {article.related.length > 0 && (
        <section className="py-14 px-4 border-t border-primary/8">
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-6">
                Bunları da oku
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {article.related.map((relSlug) => {
                  const rel = blogArticles[relSlug]
                  if (!rel) return null
                  return (
                    <Link
                      key={relSlug}
                      href={`/blog/${relSlug}`}
                      className="group flex items-start gap-4 p-5 border border-primary/10 rounded-xl hover:border-accent/40 hover:bg-accent/3 transition-all"
                    >
                      <div className="relative w-16 h-20 shrink-0 overflow-hidden rounded-lg bg-primary/8">
                        <Image
                          src={`/images/${rel.image}.jpg`}
                          alt={rel.alt}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="font-montserrat text-[9px] font-semibold tracking-[0.18em] uppercase text-accent block mb-1">
                          {rel.badge}
                        </span>
                        <p className="font-playfair text-base font-bold text-primary leading-snug group-hover:text-accent transition-colors line-clamp-2">
                          {rel.title}
                        </p>
                        <span className="font-montserrat text-[10px] text-primary/40 mt-1 block">
                          {rel.readTime}
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-4 bg-primary text-white text-center">
        <FadeIn>
          <p className="font-montserrat text-sm text-white/60 mb-4">
            Bu mirası evinize taşıyın
          </p>
          <a
            href={company.links.loles}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-montserrat text-[11px] font-semibold tracking-[0.18em] uppercase bg-accent text-white px-10 py-4 hover:bg-accent/90 transition-colors"
          >
            Satın Al — Loles.com.tr ↗
          </a>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/tarihce"
              className="font-montserrat text-xs text-white/50 hover:text-white/80 transition-colors"
            >
              ← Tarihçeye Dön
            </Link>
            <span className="text-white/20 hidden sm:inline">·</span>
            <Link
              href="/"
              className="font-montserrat text-xs text-white/50 hover:text-white/80 transition-colors"
            >
              Ana Sayfa
            </Link>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </div>
  )
}
