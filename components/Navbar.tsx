'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { navigation } from '@/data/navigation'
import { company } from '@/data/company'
import { tr } from '@/lib/i18n'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-background shadow-md border-b border-primary/20'
          : 'bg-background/95 backdrop-blur-md border-b border-primary/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo — logo1.png /public/images/logo1.png olarak ekleyin */}
          <Link href="/" className="flex items-center gap-3 leading-none">
            {/* Görsel logo (logo1.png mevcut değilse text fallback görünür) */}
            <div className="relative w-14 h-14 shrink-0">
              <Image
                src="/images/logo1.png"
                alt="Diora Kimya zeytinyağlı sabun logosu"
                fill
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-lg font-bold text-primary tracking-[0.04em] leading-tight">
                {company.name}
              </span>
              <span className="font-montserrat text-[9px] tracking-[0.28em] uppercase text-accent">
                Est. {company.founded}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-montserrat text-[11px] font-semibold tracking-[0.14em] uppercase text-primary/70 hover:text-primary transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={company.links.loles}
              target="_blank"
              rel="noopener noreferrer"
              className="font-montserrat text-[11px] font-semibold tracking-[0.14em] uppercase bg-primary text-white px-6 py-2.5 hover:bg-accent transition-colors duration-300"
            >
              {tr.nav.buyNow}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-1"
            aria-label="Menüyü aç/kapat"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="md:hidden bg-background border-t border-primary/10 py-6 px-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 font-montserrat text-[11px] tracking-[0.14em] uppercase text-primary/70 hover:text-primary transition-colors font-semibold"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={company.links.loles}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 font-montserrat text-[11px] font-semibold tracking-[0.14em] uppercase bg-primary text-white px-6 py-3 hover:bg-accent transition-colors"
            >
              {tr.nav.buyNow}
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
