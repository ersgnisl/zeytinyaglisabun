import Link from 'next/link'
import { navigation } from '@/data/navigation'
import { company } from '@/data/company'
import { tr } from '@/lib/i18n'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Marka */}
          <div>
            <h3 className="font-playfair text-2xl font-bold mb-3">
              {company.name}
            </h3>
            <p className="font-montserrat text-sm text-white/75 leading-relaxed mb-4">
              {company.description}
            </p>
            <p className="font-montserrat text-xs text-white/50">
              {tr.footer.tagline}
            </p>
          </div>

          {/* Navigasyon */}
          <div>
            <h4 className="font-montserrat text-xs font-semibold uppercase tracking-widest text-white/60 mb-5">
              {tr.footer.pagesTitle}
            </h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-montserrat text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="font-montserrat text-xs font-semibold uppercase tracking-widest text-white/60 mb-5">
              İletişim
            </h4>
            <address className="not-italic space-y-2">
              <p className="font-montserrat text-sm text-white/75">
                {company.address.street}
              </p>
              <p className="font-montserrat text-sm text-white/75">
                {company.address.district}, {company.address.city}
              </p>
              <p className="font-montserrat text-sm text-white/75">
                {company.address.postalCode} · {company.address.country}
              </p>
              <p className="font-montserrat text-sm text-white/75 mt-4">
                <a
                  href={`tel:${company.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {company.contact.phone}
                </a>
              </p>
              <a
                href={`mailto:${company.contact.email}`}
                className="font-montserrat text-sm text-accent hover:text-white transition-colors block"
              >
                {company.contact.email}
              </a>
            </address>
          </div>
        </div>

        {/* Alt bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-montserrat text-xs text-white/50">
            © {new Date().getFullYear()} {company.name}. {tr.footer.rights}
          </p>
          <div className="flex gap-6 flex-wrap justify-center">
            <a
              href={company.links.loles}
              target="_blank"
              rel="noopener noreferrer"
              className="font-montserrat text-xs font-semibold text-accent hover:text-white transition-colors"
            >
              Loles Satış Sayfası ↗
            </a>
            <Link
              href="/tarihce"
              className="font-montserrat text-xs text-white/50 hover:text-white/80 transition-colors"
            >
              Tarihçe
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
