import { useState } from 'react'
import { motion } from 'framer-motion'

const WHATSAPP_NUMBER = '212689519190'
const WHATSAPP_DISPLAY = '+212 6 89 51 91 90'

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.65, ease: 'easeOut' },
  }),
}

const contactCards = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.525 5.845L.057 23.617a.75.75 0 00.92.92L6.74 23.07A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.116-1.41l-.368-.217-3.813 1.001 1.018-3.718-.237-.382A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY,
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    accentColor: '#22c55e',
    cta: 'Open Chat',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@bakersolution.com',
    href: 'mailto:hello@bakersolution.com',
    accentColor: '#00e5ff',
    cta: 'Send Email',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Morocco',
    href: null,
    accentColor: '#a855f7',
    cta: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const { name, email, subject, message } = form
    const text = `Hello Baker Solution!%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Subject:* ${encodeURIComponent(subject)}%0A%0A${encodeURIComponent(message)}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="bg-brand-dark font-montserrat">

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-cyan/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-600/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-[0.25em] mb-5"
          >
            <span className="w-6 h-px bg-brand-cyan" />
            Contact Us
            <span className="w-6 h-px bg-brand-cyan" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
          >
            Let&apos;s Build Something{' '}
            <span className="text-brand-cyan glow-text">Together</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-5 text-gray-400 text-base md:text-lg leading-relaxed"
          >
            Have a project in mind? Reach out and we&apos;ll get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* ─── CONTACT CARDS ─────────────────────────────────────── */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {contactCards.map((card, i) => (
            <motion.div
              key={card.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="relative rounded-2xl p-6 border border-white/[0.07] flex flex-col gap-4 overflow-hidden"
              style={{ background: '#0d1b2e' }}
            >
              <div
                className="absolute top-0 inset-x-0 h-[2px]"
                style={{ background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)` }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${card.accentColor}18`, color: card.accentColor, border: `1px solid ${card.accentColor}33` }}
              >
                {card.icon}
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-1">{card.label}</p>
                <p className="text-white font-bold text-sm">{card.value}</p>
              </div>
              {card.href && card.cta && (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest transition-all duration-300 hover:gap-3 w-fit"
                  style={{ color: card.accentColor }}
                >
                  {card.cta}
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-5.25-5.25M19.5 12l-5.25 5.25" />
                  </svg>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── FORM + WHATSAPP ──────────────────────────────────── */}
      <section className="pb-28 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 rounded-2xl p-8 border border-white/[0.07] flex flex-col gap-5"
            style={{ background: '#0d1b2e' }}
          >
            <div
              className="absolute top-0 inset-x-0 h-[2px] pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, #00e5ff, transparent)' }}
            />
            <h2 className="text-white font-black text-xl mb-1">Send a Message</h2>
            <p className="text-gray-600 text-[13px] leading-relaxed -mt-2">
              Fill in the form below — it will open a WhatsApp chat with your message pre-filled.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="bg-brand-navy/60 border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-brand-cyan/50 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="bg-brand-navy/60 border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-brand-cyan/50 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Subject</label>
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="What's it about?"
                className="bg-brand-navy/60 border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-brand-cyan/50 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                className="bg-brand-navy/60 border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-brand-cyan/50 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-cyan text-brand-dark font-black text-sm tracking-wide hover:bg-brand-cyan-dim transition-all duration-300 shadow-xl shadow-brand-cyan/25 hover:-translate-y-0.5"
            >
              {sent ? (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Opening WhatsApp…
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.525 5.845L.057 23.617a.75.75 0 00.92.92L6.74 23.07A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.116-1.41l-.368-.217-3.813 1.001 1.018-3.718-.237-.382A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  Send via WhatsApp
                </>
              )}
            </button>
          </motion.form>

          {/* Side info */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* WhatsApp direct */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="group relative rounded-2xl p-7 border border-white/[0.07] hover:border-green-500/30 transition-all duration-500 flex flex-col gap-4 overflow-hidden"
              style={{ background: '#0d1b2e' }}
            >
              <div className="absolute top-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #22c55e, transparent)' }}
              />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700"
                style={{ background: '#22c55e' }}
              />
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: '#22c55e18', border: '1px solid #22c55e33' }}>
                <svg className="w-7 h-7 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.525 5.845L.057 23.617a.75.75 0 00.92.92L6.74 23.07A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.94 9.94 0 01-5.116-1.41l-.368-.217-3.813 1.001 1.018-3.718-.237-.382A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-1">Chat Directly</p>
                <p className="text-white font-black text-lg leading-tight">{WHATSAPP_DISPLAY}</p>
                <p className="text-gray-600 text-xs mt-1">Usually replies within minutes</p>
              </div>
              <span className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-green-400 w-fit transition-all duration-300 group-hover:gap-3">
                Open WhatsApp
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-5.25-5.25M19.5 12l-5.25 5.25" />
                </svg>
              </span>
            </a>

            {/* Response promise */}
            <div
              className="rounded-2xl p-6 border border-white/[0.07] flex flex-col gap-4"
              style={{ background: '#0d1b2e' }}
            >
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">What to expect</p>
              {[
                { icon: '⚡', text: 'Response within 24 hours' },
                { icon: '🎯', text: 'Free initial consultation' },
                { icon: '🔒', text: 'NDA available on request' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-gray-400 text-[13px]">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
