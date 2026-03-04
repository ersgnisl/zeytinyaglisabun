'use client'

import { useState, FormEvent } from 'react'
import { tr } from '@/lib/i18n'

interface FormState {
  name: string
  email: string
  message: string
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async submission
    await new Promise((res) => setTimeout(res, 800))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-accent/10 border border-accent/20 rounded-2xl p-10 text-center">
        <span className="text-4xl block mb-4">✓</span>
        <h3 className="font-playfair text-2xl font-bold text-primary mb-2">
          {tr.contact.successTitle}
        </h3>
        <p className="font-montserrat text-sm text-primary/60">
          {tr.contact.successDesc}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <input
          type="text"
          required
          placeholder={tr.contact.namePlaceholder}
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          className="w-full font-montserrat text-sm bg-white border border-primary/15 rounded-xl px-5 py-3.5 text-primary placeholder-primary/35 focus:outline-none focus:border-accent transition-colors"
        />
      </div>
      <div>
        <input
          type="email"
          required
          placeholder={tr.contact.emailPlaceholder}
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          className="w-full font-montserrat text-sm bg-white border border-primary/15 rounded-xl px-5 py-3.5 text-primary placeholder-primary/35 focus:outline-none focus:border-accent transition-colors"
        />
      </div>
      <div>
        <textarea
          required
          rows={5}
          placeholder={tr.contact.messagePlaceholder}
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          className="w-full font-montserrat text-sm bg-white border border-primary/15 rounded-xl px-5 py-3.5 text-primary placeholder-primary/35 focus:outline-none focus:border-accent transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full font-montserrat text-sm font-semibold bg-accent text-white py-3.5 rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Gönderiliyor...' : tr.contact.sendBtn}
      </button>
    </form>
  )
}
