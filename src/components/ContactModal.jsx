import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const RECIPIENT = 'boubker@gmail.com'

const initialForm = { name: '', phone: '', email: '', message: '' }

export default function ContactModal({ isOpen, onClose }) {
  const [form, setForm]       = useState(initialForm)
  const [errors, setErrors]   = useState({})
  const [sent, setSent]       = useState(false)
  const firstInputRef         = useRef(null)

  /* trap focus & close on Esc */
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    setTimeout(() => firstInputRef.current?.focus(), 150)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  /* reset when reopened */
  useEffect(() => {
    if (isOpen) { setForm(initialForm); setErrors({}); setSent(false) }
  }, [isOpen])

  function validate() {
    const e = {}
    if (!form.name.trim())                          e.name    = 'Name is required.'
    if (!form.phone.trim())                         e.phone   = 'Phone number is required.'
    if (!form.email.trim())                         e.email   = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.message.trim())                       e.message = 'Message is required.'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    const subject = encodeURIComponent(`New project inquiry from ${form.name}`)
    const body    = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{   opacity: 0, scale: 0.92, y: 30  }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-lg bg-[#0d1b2e]/95 border border-brand-cyan/20 rounded-2xl shadow-2xl shadow-brand-cyan/10 overflow-hidden">

              {/* Glow decoration */}
              <div className="absolute -top-16 -left-16 w-60 h-60 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -right-16 w-60 h-60 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-7">
                  <div>
                    <span className="text-brand-cyan text-xs font-semibold uppercase tracking-[0.2em]">
                      Let's Collaborate
                    </span>
                    <h2 id="modal-title" className="mt-1 text-2xl font-extrabold text-white">
                      Start Your Project
                    </h2>
                  </div>
                  <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="text-gray-500 hover:text-brand-cyan transition-colors duration-200 mt-1"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center"
                  >
                    <div className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-brand-cyan/40 bg-brand-cyan/10 mx-auto mb-4">
                      <svg className="w-7 h-7 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-white font-bold text-lg mb-1">Your email client is opening!</p>
                    <p className="text-gray-400 text-sm">Complete the send in your email app to reach us at <span className="text-brand-cyan">{RECIPIENT}</span>.</p>
                    <button
                      onClick={onClose}
                      className="mt-6 px-6 py-2.5 rounded-md bg-brand-cyan text-brand-dark font-bold text-sm hover:bg-brand-cyan/80 transition-colors duration-200"
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Name */}
                    <Field
                      ref={firstInputRef}
                      id="name" name="name" label="Full Name"
                      type="text" placeholder="John Doe"
                      value={form.name} onChange={handleChange}
                      error={errors.name}
                    />

                    {/* Phone */}
                    <Field
                      id="phone" name="phone" label="Phone Number"
                      type="tel" placeholder="+1 555 000 0000"
                      value={form.phone} onChange={handleChange}
                      error={errors.phone}
                    />

                    {/* Email */}
                    <Field
                      id="email" name="email" label="Email Address"
                      type="email" placeholder="you@example.com"
                      value={form.email} onChange={handleChange}
                      error={errors.email}
                    />

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="message" name="message"
                        rows={4}
                        placeholder="Tell us about your project..."
                        value={form.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-brand-cyan transition-colors duration-200 resize-none ${
                          errors.message ? 'border-red-500/70' : 'border-white/10 hover:border-brand-cyan/30 focus:border-brand-cyan'
                        }`}
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-md bg-brand-cyan text-brand-dark font-bold text-sm tracking-wide hover:bg-brand-cyan/85 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-brand-cyan/25 mt-2"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ─── Reusable input field ─── */
import { forwardRef } from 'react'

const Field = forwardRef(function Field({ id, name, label, type, placeholder, value, onChange, error }, ref) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <input
        ref={ref}
        id={id} name={name} type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete="off"
        className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-brand-cyan transition-colors duration-200 ${
          error ? 'border-red-500/70' : 'border-white/10 hover:border-brand-cyan/30 focus:border-brand-cyan'
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  )
})
