import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/FadeIn'
import Footer from '@/components/Footer'
import { company } from '@/data/company'

export const metadata: Metadata = {
  title: 'Zeytinyağlı Sabun Faydaları',
  description:
    'Zeytinyağlı sabunun cilt için faydaları, doğal gliserin içeriği, SLS-paraben içermemesi ve neden en iyi doğal sabun seçeneği olduğu. Bilimsel ve tarihsel kanıtlarla.',
}

const benefits = [
  {
    number: '01',
    title: 'Doğal Gliserin Nemlendirmesi',
    desc: 'Geleneksel kazan pişirme yöntemiyle üretilen zeytinyağlı sabun, saponifikasyon sürecinde oluşan doğal gliserini tamamen bünyesinde tutar. Endüstriyel sabunlarda çıkarılan bu madde, cilt nem dengesini korur ve kuruluğu önler.',
  },
  {
    number: '02',
    title: 'SLS ve Paraben İçermez',
    desc: 'Sodyum Lauril Sülfat, paraben veya sentetik koku kullanılmaz. Kimyasal katkısız formülü sayesinde hassas, atopik ve bebek ciltlerinde güvenle kullanılabilir.',
  },
  {
    number: '03',
    title: 'Oleik Asit ile Derin Beslenme',
    desc: 'Zeytinyağındaki yüksek oleik asit (%55–83) içeriği, cilt lipid bariyerine benzer yapısıyla deri içine kolayca penetre olur. Yüzeysel değil, derinlemesine besler.',
  },
  {
    number: '04',
    title: 'Antioksidan Polifenoller',
    desc: 'Erken hasat zeytinyağında yoğun bulunan polifenoller (hidroksitirozsol, oleokantal) serbest radikallere karşı antioksidan koruma sağlar. Cilt yaşlanmasını yavaşlatır.',
  },
  {
    number: '05',
    title: 'pH Dengeli Formül',
    desc: 'En az 6 ay güneşte olgunlaştırma sürecinde sabunun pH\'ı 8–9 bandına iner. Bu değer, derinin kendi asidik mantosuyla (pH 4,5–5,5) en uyumlu değerdir.',
  },
  {
    number: '06',
    title: '3000 Yıllık Klinik Kanıt',
    desc: 'Mezopotamya\'dan Halep\'e, Roma\'dan Marsilya\'ya: zeytinyağlı sabun binlerce yıl boyunca hem temizlik hem tıbbi bakım aracı olarak kullanılmıştır. Tarih en iyi klinik çalışmadır.',
  },
]

export default function FaydalarPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* Hero — faydalar-hero.jpg arka plan */}
      <section className="relative min-h-[65vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/faydalar-hero.jpg"
            alt="Zeytinyağlı sabun faydaları doğal içerik"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 pt-40 pb-24 w-full">
          <FadeIn direction="none">
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Bilimsel & Geleneksel
            </p>
            <h1 className="font-playfair text-5xl sm:text-6xl font-bold mb-4 leading-tight text-white">
              Zeytinyağlı Sabunun
              <br />
              <span className="italic text-accent">Cildinize Faydaları</span>
            </h1>
            <p className="font-montserrat text-base text-white/70 max-w-lg leading-relaxed">
              Doğal gliserinden polifenollere, pH dengesinden 3000 yıllık geçmişe kadar — zeytinyağlı sabunun neden en iyi doğal sabun seçeneği olduğunun kanıtları.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 6 Fayda Grid */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <FadeIn direction="none">
            <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-3 text-center">
              Neden Zeytinyağlı Sabun?
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary text-center mb-14 leading-snug">
              6 Temel Fayda
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <FadeIn key={b.number} delay={i * 0.07}>
                <div className="border border-primary/10 p-7 rounded-xl hover:border-accent/30 hover:bg-accent/3 transition-all h-full flex flex-col">
                  <span className="font-playfair text-3xl font-bold text-accent/30 block mb-3 leading-none">
                    {b.number}
                  </span>
                  <div className="w-6 h-px bg-accent mb-4" />
                  <h3 className="font-playfair text-lg font-bold text-primary mb-3 leading-snug">
                    {b.title}
                  </h3>
                  <p className="font-montserrat text-sm text-primary/65 leading-relaxed flex-1">
                    {b.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Cilt için bölüm — faydalar1.jpg */}
      <section className="py-20 px-4 bg-primary/3">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              {/* Görsel */}
              <div className="w-full lg:w-56 shrink-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md bg-primary/8">
                  <Image
                    src="/images/faydalar1.jpg"
                    alt="Zeytinyağlı sabun cilt bakımı faydaları"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white/50 to-transparent" />
                </div>
              </div>

              {/* Metin */}
              <div className="flex-1">
                <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-3">
                  Cilt Bakımı
                </p>
                <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-6 leading-snug">
                  Zeytinyağlı Sabun
                  <br />
                  <span className="italic">Cilt için Neden Farklı?</span>
                </h2>
                <div className="space-y-4 font-montserrat text-base text-primary/70 leading-[1.85]">
                  <p>
                    Normal sabunlar cilt yüzeyindeki yağ tabakasını tamamen söküp alır. Bu kısa vadede temiz hissi verse de uzun vadede cildi kuru, pullu ve hassas bırakır. Özellikle kış aylarında ya da ısıtmalı iç mekânlarda bu etki katlanarak artar.
                  </p>
                  <p>
                    Zeytinyağlı sabunun oleik asit yapısı, insan derisinin kendi yağ asitleriyle neredeyse özdeştir. Bu kimyasal benzerlik sayesinde sabun, cildi temizlerken nem dengesini bozmaz; aksine yağ bariyerini güçlendirir.
                  </p>
                  <p>
                    Egzama, sedef ve atopik dermatit gibi kronik cilt problemlerinde doğal gliserinin semptomları belirgin biçimde hafifletebildiğini bilimsel çalışmalar göstermektedir. Hassas ciltler için zeytinyağlı sabun bir tercih değil, bir çözümdür.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Fiyat & En İyi Seçim bölümü */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn direction="none">
            <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-3 text-center">
              En İyi Doğal Sabun
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-primary text-center mb-6 leading-snug">
              Kalite ile Fiyat Arasında
              <br />
              <span className="italic text-accent">Doğru Denge</span>
            </h2>
            <p className="font-montserrat text-base text-primary/65 text-center max-w-2xl mx-auto leading-[1.85] mb-14">
              Zeytinyağlı sabun fiyatını değerlendirirken günlük kullanım maliyetini hesaba katmak gerekir. Doğal gliserin içeriği sayesinde ayrıca nemlendirici almak gerekmez. Uzun olgunlaşma süresiyle daha yavaş erir, uzun ömürlü kullanım sağlar.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: 'Uzun Ömürlü',
                desc: '6 ay güneşte olgunlaşan sabun, endüstriyel sabuna kıyasla çok daha yavaş erir. Daha az sıklıkla satın alırsınız.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: 'Nemlendirici Tasarrufu',
                desc: 'Doğal gliserin nemlendirmesi sayesinde ayrıca vücut losyonu veya nemlendirici satın alma ihtiyacı azalır.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: 'Cilt Sağlığı Yatırımı',
                desc: 'Tahriş edici içeriklerden arınmış formül, uzun vadede cilt problemleri için harcanan ek bakım masraflarını azaltır.',
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="text-accent mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="font-playfair text-lg font-bold text-primary mb-3">{item.title}</h3>
                  <p className="font-montserrat text-sm text-primary/60 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SSS — SEO için */}
      <section className="py-16 px-4 bg-primary/3">
        <div className="max-w-3xl mx-auto">
          <FadeIn direction="none">
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-primary mb-10 text-center">
              Sıkça Sorulan Sorular
            </h2>
          </FadeIn>
          <div className="space-y-6">
            {[
              {
                q: 'Zeytinyağlı sabun her gün kullanılabilir mi?',
                a: 'Evet. pH dengesi 8–9 aralığında olan olgunlaşmış zeytinyağlı sabun, günlük kullanıma uygundur. Özellikle hassas ve kuru ciltler için diğer sabun türlerine kıyasla çok daha naziktir.',
              },
              {
                q: 'Zeytinyağlı sabun saçlara da uygulanabilir mi?',
                a: 'Uygulanabilir. Doğal gliserin içeriği saçı besler ve nemlendirirken SLS içermemesi saç derisini tahriş etmez. Ancak sert su bölgelerinde kireç birikimi oluşabilir; bu durumda seyreltilmiş elma sirkesiyle durulama önerilir.',
              },
              {
                q: 'Zeytinyağlı sabun bebek için güvenli mi?',
                a: 'Paraben, SLS ve yapay koku içermeyen zeytinyağlı sabun, bebek cildinin hassas yapısına uygundur. Ancak her bebek cildi farklıdır; ilk kullanımda küçük bir bölgede test etmek önerilir.',
              },
              {
                q: 'Zeytinyağlı sabun ne kadar süre kullanılır?',
                a: '6 ay güneşte olgunlaştırılmış sert bir zeytinyağlı sabun, endüstriyel sabunun 2–3 katı süre dayanır. Sabunluğa tam oturmadan ve suyun içinde bırakmadan muhafaza etmek ömrünü uzatır.',
              },
              {
                q: 'Zeytinyağlı sabun yüz temizliği için kullanılır mı?',
                a: 'Evet, özellikle yağlı ve karma ciltler için oldukça etkilidir. Oleik asit gözeneklere nüfuz ederek yüzeydeki sebumu çözer. Kuru ciltler için de sağlıklıdır çünkü temizlik sonrasında nem kaybetmezsiniz.',
              },
            ].map((faq, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div className="border-b border-primary/10 pb-6">
                  <h3 className="font-montserrat text-sm font-semibold text-primary mb-2 leading-snug">
                    {faq.q}
                  </h3>
                  <p className="font-montserrat text-sm text-primary/65 leading-[1.8]">
                    {faq.a}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* İlgili içerikler */}
      <section className="py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn direction="none">
            <p className="font-montserrat text-[10px] tracking-[0.28em] uppercase text-accent mb-6 text-center">
              Daha Fazlası
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Doğal vs Sentetik', href: '/dogal-vs-sentetik', desc: 'İki sabun türü arasındaki farklar' },
                { label: 'Tarihçe', href: '/tarihce', desc: '3000 yıllık miras ve üretim süreci' },
                { label: 'Gliserin Bilimi', href: '/blog/gliserin', desc: 'Doğal gliserinin cilt sırrı' },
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
            Tüm bu faydaları bir arada deneyin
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
