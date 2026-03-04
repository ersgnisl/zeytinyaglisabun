import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Zeytinyağlı Sabun vs Sentetik Sabun',
  description:
    'Doğal zeytinyağlı sabun ile endüstriyel sentetik sabun arasındaki farklar: gliserin, SLS, paraben, cilt sağlığı ve uzun vadeli etkileri karşılaştırmalı analiz.',
}

const comparison = [
  {
    konu: 'Gliserin',
    dogal: 'Saponifikasyon sırasında doğal olarak oluşur ve sabunun içinde kalır. Cildi besler ve nemlendirir.',
    sentetik: 'Üretim sırasında ayrıştırılıp kozmetik endüstrisine satılır. Geriye kurutucu bir yapı kalır.',
    dogalWin: true,
  },
  {
    konu: 'Kimyasal Katkılar',
    dogal: 'SLS, paraben, yapay koku ve sentetik boya içermez. Sadece zeytinyağı, su ve soda.',
    sentetik: 'Köpük artırmak için SLS, raf ömrünü uzatmak için paraben, koku için yapay esans içerir.',
    dogalWin: true,
  },
  {
    konu: 'Üretim Süresi',
    dogal: 'Kazan pişirme 72–96 saat, güneşte olgunlaşma en az 6 ay. Toplam 6+ aylık süreç.',
    sentetik: 'Seri üretim bantlarında saatler içinde tamamlanır. Hiçbir bekleme süresi yoktur.',
    dogalWin: true,
  },
  {
    konu: 'pH Değeri',
    dogal: '6 ay olgunlaşma ile pH 8–9 bandına iner. Deri asidik mantosuyla (pH 4,5–5,5) en uyumlu değer.',
    sentetik: 'pH genellikle 9–11 arasıdır. Cilt bariyerini zayıflatabilir, uzun vadede tahriş riskini artırır.',
    dogalWin: true,
  },
  {
    konu: 'Cilt Uyumluluğu',
    dogal: 'Oleik asit yapısı insan deri yağlarıyla örtüşür. Hassas, atopik ve bebek ciltlerine uygundur.',
    sentetik: 'SLS ve yapay koku bileşenleri hassas ciltleri tahriş edebilir. Egzama ve dermatit riskini artırır.',
    dogalWin: true,
  },
  {
    konu: 'Çevre Etkisi',
    dogal: 'Biyobozunur formül, su kaynaklarını kirletmez. Ambalaj genellikle minimal ve geri dönüştürülebilir.',
    sentetik: 'Sentetik sürfaktanlar su ekosisteminde birikir. Plastik ambalaj çevre yükü oluşturur.',
    dogalWin: true,
  },
]

export default function DogalVsSentetikPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* Hero — karsilastirma-hero.jpg arka plan */}
      <section className="relative min-h-[65vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/karsilastirma-hero.jpg"
            alt="Zeytinyağlı doğal sabun vs sentetik sabun karşılaştırma"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/55 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 pt-40 pb-24 w-full">
          <FadeIn direction="none">
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Karşılaştırmalı Analiz
            </p>
            <h1 className="font-playfair text-5xl sm:text-6xl font-bold mb-4 leading-tight text-white">
              Doğal mı, Sentetik mi?
              <br />
              <span className="italic text-accent">Fark Gerçekten Var</span>
            </h1>
            <p className="font-montserrat text-base text-white/70 max-w-lg leading-relaxed">
              Markette gördüğünüz her sabun etiketinde "doğal" yazabilir. Gerçekte ne fark eder? Bileşenler, üretim süreci ve cildiniz üzerindeki etkiler açısından madde madde karşılaştırdık.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Karşılaştırma tablosu */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <FadeIn direction="none">
            <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-3 text-center">
              6 Kritik Fark
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary text-center mb-14 leading-snug">
              Madde Madde Karşılaştırma
            </h2>
          </FadeIn>

          <div className="space-y-5">
            {/* Başlık satırı */}
            <div className="hidden lg:grid lg:grid-cols-[1fr_2fr_2fr] gap-4 px-6 pb-2 border-b border-primary/15">
              <p className="font-montserrat text-[10px] font-semibold uppercase tracking-widest text-primary/40">Konu</p>
              <p className="font-montserrat text-[10px] font-semibold uppercase tracking-widest text-accent">Doğal Zeytinyağlı Sabun</p>
              <p className="font-montserrat text-[10px] font-semibold uppercase tracking-widest text-primary/40">Endüstriyel Sentetik Sabun</p>
            </div>

            {comparison.map((row, i) => (
              <FadeIn key={row.konu} delay={i * 0.07}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_2fr] gap-4 p-6 border border-primary/8 rounded-xl hover:border-accent/25 transition-colors">
                  {/* Konu */}
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    <span className="font-montserrat text-sm font-bold text-primary">
                      {row.konu}
                    </span>
                  </div>

                  {/* Doğal */}
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="font-montserrat text-sm text-primary/75 leading-relaxed">
                      {row.dogal}
                    </p>
                  </div>

                  {/* Sentetik */}
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-primary/30 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <p className="font-montserrat text-sm text-primary/45 leading-relaxed">
                      {row.sentetik}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Geleneksel üretim bölümü — karsilastirma1.jpg */}
      <section className="py-20 px-4 bg-primary/3">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
              {/* Görsel */}
              <div className="w-full lg:w-56 shrink-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md bg-primary/8">
                  <Image
                    src="/images/karsilastirma1.jpg"
                    alt="Geleneksel kazan pişirme zeytinyağlı sabun üretimi"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/50 to-transparent" />
                </div>
              </div>

              {/* Metin */}
              <div className="flex-1">
                <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-3">
                  Geleneksel Yöntem
                </p>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-6 leading-snug">
                  Seri Üretim ile
                  <br />
                  <span className="italic">Kazan Pişirme Farkı</span>
                </h2>
                <div className="space-y-4 font-montserrat text-base text-primary/70 leading-[1.85]">
                  <p>
                    Endüstriyel sabun üretiminde süreç mümkün olduğunca hızlandırılır. Yüksek ısı ve baskıyla saatler içinde tamamlanan reaksiyon, gliserin gibi değerli yan ürünlerin ayrıştırılıp satılmasına olanak tanır. Sabunun kendisi ise yapay katkılarla "takviye edilir."
                  </p>
                  <p>
                    Geleneksel kazan pişirmede zeytinyağı ve kostik soda, bakır kazanlarda 72–96 saat boyunca kısık ateşte kaynatılır. Bu uzun süreç, saponifikasyonun eksiksiz tamamlanmasını ve gliserinin sabun hamurunda kalmasını sağlar. Pişirme sonrası sabun 6 ay boyunca güneşte olgunlaşır.
                  </p>
                  <p>
                    Sonuç; içinde yapay hiçbir şey olmayan, pH\'ı kendiliğinden dengelenmiş, doğal gliseriyle cildi besleyen bir sabundur. Sabır burada bir felsefedir.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Ne Okumalısınız Etiket Bölümü */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn direction="none">
            <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-3 text-center">
              Tüketici Rehberi
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary text-center mb-6 leading-snug">
              Sabun Etiketinde
              <br />
              <span className="italic text-accent">Nelere Dikkat Etmeli?</span>
            </h2>
            <p className="font-montserrat text-base text-primary/60 text-center max-w-2xl mx-auto leading-[1.85] mb-12">
              Birçok ürün "doğal" veya "organik" iddiasıyla satılır. Etiketi okumayı bilirseniz gerçeği görmek kolaylaşır.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                emoji: '✓',
                title: 'İyi İşaret: INCI Listesi Kısa',
                desc: '"Sodium Olivate" (zeytinyağı sabunu), "Aqua" (su) ve doğal içeriklerden oluşan kısa bir INCI listesi, gerçek doğal sabunun göstergesidir.',
                good: true,
              },
              {
                emoji: '✗',
                title: 'Dikkat: SLS / SLES Var mı?',
                desc: 'Sodium Lauryl Sulfate veya Sodium Laureth Sulfate varsa bu bir deterjan sabunudur. Köpük yapar ama cildi kurutur ve tahriş edebilir.',
                good: false,
              },
              {
                emoji: '✓',
                title: 'İyi İşaret: Glycerin Listede',
                desc: 'INCI listesinde "Glycerin" görüyorsanız, üretici gliserini sabunun içinde bırakmış demektir. Bu olumlu bir işarettir.',
                good: true,
              },
              {
                emoji: '✗',
                title: 'Dikkat: Parfum / Fragrance',
                desc: '"Parfum" veya "Fragrance" ibaresi yüzlerce farklı kimyasalı tek bir kelimeyle gizleyebilir. Hassas ciltler için kaçınılmalıdır.',
                good: false,
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08}>
                <div className={`p-6 rounded-xl border ${item.good ? 'border-accent/25 bg-accent/4' : 'border-primary/12 bg-primary/2'}`}>
                  <div className={`font-montserrat text-[10px] font-bold uppercase tracking-widest mb-3 ${item.good ? 'text-accent' : 'text-primary/40'}`}>
                    {item.emoji} {item.title}
                  </div>
                  <p className="font-montserrat text-sm text-primary/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* İlgili içerikler */}
      <section className="py-14 px-4 border-t border-primary/8">
        <div className="max-w-4xl mx-auto">
          <FadeIn direction="none">
            <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-6 text-center">
              Daha Fazlası
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Zeytinyağlı Sabun Faydaları', href: '/faydalar', desc: 'Cilt için 6 temel fayda ve SSS' },
                { label: 'Gliserin Bilimi', href: '/blog/gliserin', desc: 'Neden endüstriyel sabunda yok?' },
                { label: 'Üretim Süreci', href: '/tarihce', desc: 'Kazan pişirme ve 6 ay olgunlaşma' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group p-5 border border-primary/10 rounded-xl hover:border-accent/35 hover:bg-accent/3 transition-all text-center"
                >
                  <p className="font-playfair text-base font-bold text-primary group-hover:text-accent transition-colors mb-1">
                    {link.label}
                  </p>
                  <p className="font-montserrat text-xs text-primary/50">{link.desc}</p>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-white text-center">
        <FadeIn>
          <p className="font-montserrat text-sm text-white/60 mb-3">
            Farkı kendiniz hissedin
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-8">
            Loles Zeytinyağlı Doğal Sabun
          </h2>
          <a
            href={company.links.loles}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-montserrat text-[11px] font-semibold tracking-[0.18em] uppercase bg-accent text-white px-10 py-4 hover:bg-accent/90 transition-colors"
          >
            Satın Al — Loles.com.tr ↗
          </a>
        </FadeIn>
      </section>

      <Footer />
    </div>
  )
}
