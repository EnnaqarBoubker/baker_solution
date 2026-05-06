import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import MagneticButton from '../components/MagneticButton'
import useCursorHover from '../hooks/useCursorHover'

import ContactModal from '../components/ContactModal'

const HeroScene      = lazy(() => import('../components/three/HeroScene'))
const GlobeScene     = lazy(() => import('../components/three/GlobeScene'))
const ServicesScene  = lazy(() => import('../components/three/ServicesScene'))

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: 'easeOut' },
  }),
}

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    title: 'Web Development',
    desc: 'Blazing-fast, scalable web applications built with React, Next.js, and modern cloud infrastructure.',
    gradient: 'from-blue-500/20 to-transparent',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    title: 'UI/UX Design',
    desc: 'Intuitive, research-driven interfaces that delight users and maximize conversion rates.',
    gradient: 'from-purple-500/20 to-transparent',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
      </svg>
    ),
    title: '3D & WebGL Experiences',
    desc: 'Immersive Three.js and WebGL experiences that set your brand apart in the digital world.',
    gradient: 'from-cyan-500/20 to-transparent',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
    title: 'Mobile Apps',
    desc: 'Cross-platform React Native mobile applications with native performance and premium feel.',
    gradient: 'from-green-500/20 to-transparent',
  },
]

const featuredProjects = [
  {
    title: 'GestionCar',
    category: 'SaaS · Fleet Management',
    desc: 'Complete car rental management system with real-time fleet tracking, automated billing, maintenance scheduling, and client management — serving rental agencies across Morocco.',
    image: '/images/project/getrentalcar/image.png',
    image2: '/images/project/getrentalcar/image1.png',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    color: 'from-blue-900/60 to-brand-dark',
    accentColor: '#3b82f6',
    featured: true,
  },
  {
    title: 'SmartGet',
    category: 'E-Commerce · Platform',
    desc: 'Smart e-commerce platform with integrated inventory management, analytics dashboard, and multi-vendor support.',
    image: '/images/project/smartget-project/image.jpg',
    tags: ['Next.js', 'PostgreSQL', 'Stripe'],
    color: 'from-cyan-900/50 to-brand-dark',
    accentColor: '#00e5ff',
  },
  {
    title: 'GetSnooker',
    category: 'Sports · Booking App',
    desc: 'Real-time snooker club booking system with live table availability, tournament management, and player ranking integration.',
    image: '/images/project/getsnooker/image.png',
    tags: ['React', 'Firebase', 'WebSocket'],
    color: 'from-green-900/50 to-brand-dark',
    accentColor: '#22c55e',
  },
]

const stats = [
  { value: '50+', label: 'Projects Delivered', icon: '📦' },
  { value: '30+', label: 'Happy Clients', icon: '🤝' },
  { value: '5+', label: 'Years Experience', icon: '⚡' },
  { value: '99%', label: 'Client Satisfaction', icon: '🏆' },
]

const techStack = [
  'React', 'Next.js', 'Three.js', 'Node.js', 'TypeScript', 'Tailwind CSS',
  'MongoDB', 'PostgreSQL', 'Firebase', 'React Native', 'Figma', 'WebGL',
]

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const [isMusicMuted, setIsMusicMuted] = useState(true)
  const [svcIdx, setSvcIdx] = useState(0)
  const [projIdx, setProjIdx] = useState(0)
  const touchStartX = useRef(null)
  const projTouchStart = useRef(null)
  const cardHover = useCursorHover('Open', 1.5)
  const projectHover = useCursorHover('View', 1.6)
  const featuredRef = useRef(null)
  const audioCtxRef = useRef(null)
  const gainNodeRef = useRef(null)
  const loopTimerRef = useRef(null)
  const noteIndexRef = useRef(0)
  const { scrollYProgress } = useScroll({ target: featuredRef, offset: ['start end', 'end start'] })
  const featuredY = useTransform(scrollYProgress, [0, 1], [60, -60])

  useEffect(() => {
    const melody = [
      ['C5', 1], ['E5', 1], ['G5', 1], ['E5', 1],
      ['D5', 1], ['F5', 1], ['A5', 1], ['F5', 1],
      ['E5', 1], ['G5', 1], ['B5', 1], ['G5', 1],
      ['D5', 1], ['G5', 1], ['A5', 1], ['F5', 1],
    ]
    const notes = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
    }

    const clearLoop = () => {
      if (loopTimerRef.current) {
        clearTimeout(loopTimerRef.current)
        loopTimerRef.current = null
      }
    }

    const stopMusic = () => {
      clearLoop()
      const ctx = audioCtxRef.current
      const gain = gainNodeRef.current
      if (ctx && gain) {
        gain.gain.cancelScheduledValues(ctx.currentTime)
        gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.09)
      }
    }

    if (isMusicMuted) {
      stopMusic()
      return
    }

    let cancelled = false

    const startMusic = async () => {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }

      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }

      if (!gainNodeRef.current) {
        gainNodeRef.current = ctx.createGain()
        gainNodeRef.current.gain.value = 0.0001
        gainNodeRef.current.connect(ctx.destination)
      }

      const gain = gainNodeRef.current
      gain.gain.cancelScheduledValues(ctx.currentTime)
      gain.gain.setTargetAtTime(0.14, ctx.currentTime, 0.2)

      const playStep = () => {
        if (cancelled) return

        const [note, beats] = melody[noteIndexRef.current % melody.length]
        noteIndexRef.current += 1

        const osc = ctx.createOscillator()
        const noteGain = ctx.createGain()

        osc.type = 'triangle'
        osc.frequency.value = notes[note] || 440
        noteGain.gain.setValueAtTime(0.0001, ctx.currentTime)
        noteGain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.03)
        noteGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.36)

        osc.connect(noteGain)
        noteGain.connect(gain)

        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.38)

        const nextMs = beats * 420
        loopTimerRef.current = setTimeout(playStep, nextMs)
      }

      clearLoop()
      playStep()
    }

    startMusic()

    return () => {
      cancelled = true
      stopMusic()
    }
  }, [isMusicMuted])

  useEffect(() => {
    return () => {
      if (loopTimerRef.current) clearTimeout(loopTimerRef.current)
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  return (
    <div className="bg-brand-dark font-montserrat">
      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen overflow-hidden px-6 pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="w-full h-full bg-brand-dark" />}>
            <HeroScene />
          </Suspense>
        </div>

        <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_20%_20%,rgba(0,229,255,0.16),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.12),transparent_45%),linear-gradient(to_bottom,rgba(5,9,22,0.65),rgba(5,9,22,0.9))]" />

        <div className="absolute right-6 top-24 z-20">
          <button
            type="button"
            onClick={() => setIsMusicMuted((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand-navy/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-brand-cyan hover:text-brand-cyan"
          >
            <span className={`h-2.5 w-2.5 rounded-full ${isMusicMuted ? 'bg-gray-500' : 'bg-emerald-400 animate-pulse'}`} />
            {isMusicMuted ? 'Unmute Classic' : 'Mute Classic'}
          </button>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-end min-h-[72vh]">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="lg:col-span-8"
            >
              <span className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-[0.25em] mb-6">
                <span className="w-7 h-px bg-brand-cyan" />
                Digital Solution Agency
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[0.96] tracking-tight max-w-4xl">
                We Build Digital Products That
                <span className="text-brand-cyan glow-text"> Grow Your Business</span>
              </h1>

              <p className="mt-6 text-gray-300/90 text-base md:text-lg leading-relaxed max-w-2xl">
                From strategy and design to development and launch, Baker Solution helps ambitious brands ship faster,
                convert better, and scale with confidence.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <MagneticButton
                  as="button"
                  type="button"
                  cursorText="Start"
                  cursorScale={2}
                  onClick={() => setModalOpen(true)}
                  className="px-8 py-3.5 rounded-md bg-brand-cyan text-brand-dark font-extrabold text-sm tracking-wide hover:bg-brand-cyan-dim transition-all duration-300 shadow-xl shadow-brand-cyan/30 hover:-translate-y-0.5"
                >
                  Start Your Project
                </MagneticButton>

                <MagneticButton
                  as={Link}
                  to="/projects"
                  cursorText="View"
                  cursorScale={2}
                  className="px-8 py-3.5 rounded-md border border-white/20 text-white font-semibold text-sm hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300"
                >
                  Explore Work
                </MagneticButton>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {['Conversion-focused UX', 'Fast delivery cycles', 'Scalable architecture'].map((pill) => (
                  <span
                    key={pill}
                    className="text-xs md:text-sm px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-200"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-gray-400">
                Move your cursor to control the live 3D background.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              className="lg:col-span-4"
            >
              <div className="rounded-2xl border border-white/10 bg-brand-navy/55 backdrop-blur-md p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-brand-cyan font-semibold">Proven Outcomes</p>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  {[
                    { value: '50+', label: 'Projects' },
                    { value: '30+', label: 'Clients' },
                    { value: '99%', label: 'Satisfaction' },
                    { value: '5+', label: 'Years' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-white/10 bg-white/5 px-3 py-4 text-center">
                      <p className="text-2xl font-extrabold text-white">{item.value}</p>
                      <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-gray-300 leading-relaxed">
                  Trusted by startups and growing companies to design and deliver products that perform in the real world.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-dark to-transparent z-10" />
      </section>

      {/* ─── STATS ────────────────────────────────────────────── */}
      <section className="py-20 border-y border-white/5 bg-brand-navy/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <p className="text-3xl md:text-4xl font-extrabold text-brand-cyan glow-text">{stat.value}</p>
                <p className="mt-1 text-sm text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECT — GESTIONCAR ────────────────────── */}
      <section ref={featuredRef} className="py-28 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Featured Project"
            title="GestionCar — Fleet Management Redefined"
            subtitle="A complete SaaS platform for car rental agencies with real-time fleet tracking, automated maintenance scheduling, and smart billing."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mt-4">
            {/* Screenshots */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/10">
                <img
                  src="/images/project/getrentalcar/image.png"
                  alt="GestionCar Dashboard"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              <motion.div
                style={{ y: featuredY }}
                className="absolute -bottom-8 -right-8 z-20 w-[55%] rounded-xl overflow-hidden border border-white/15 shadow-xl shadow-brand-cyan/10"
              >
                <img
                  src="/images/project/getrentalcar/image1.png"
                  alt="GestionCar Cars Management"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </motion.div>
              {/* Glow blobs */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/15 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-cyan/10 rounded-full blur-3xl" />
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                SaaS · Fleet Management
              </span>

              <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                Complete Car Rental <span className="text-brand-cyan">Management System</span>
              </h3>

              <p className="text-gray-400 leading-relaxed">
                GestionCar is a comprehensive platform built for car rental agencies to manage their entire fleet operation — from vehicle inventory and client records to reservations, contracts, maintenance tracking, and revenue analytics. All in one beautiful, intuitive dashboard.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Fleet Tracking', value: 'Real-time' },
                  { label: 'Maintenance', value: 'Automated' },
                  { label: 'Billing', value: 'Smart Invoicing' },
                  { label: 'Calendar', value: 'Visual Planning' },
                ].map((feat) => (
                  <div key={feat.label} className="p-3 rounded-lg bg-brand-navy/60 border border-white/5">
                    <p className="text-brand-cyan text-xs font-semibold uppercase tracking-wider">{feat.label}</p>
                    <p className="text-white text-sm font-bold mt-1">{feat.value}</p>
                  </div>
                ))}
              </div>

              <MagneticButton
                as={Link}
                to="/projects"
                cursorText="View"
                cursorScale={2}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-brand-cyan/40 text-white font-semibold text-sm hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300 mt-2"
              >
                View Full Case Study
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ─────────────────────────────────── */}
      <section className="relative py-24 px-6 bg-brand-navy/20 overflow-hidden">
        {/* Three.js background */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <ServicesScene />
          </Suspense>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionHeading
            tag="What We Do"
            title="Services That Drive Results"
            subtitle="From concept to launch, we deliver end-to-end digital solutions tailored to your business goals."
          />

          {/* ── Mobile carousel ───────────────────────────── */}
          <div className="sm:hidden">
            <div
              className="relative overflow-hidden"
              onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return
                const delta = touchStartX.current - e.changedTouches[0].clientX
                if (Math.abs(delta) > 40) {
                  setSvcIdx((prev) =>
                    delta > 0
                      ? Math.min(prev + 1, services.length - 1)
                      : Math.max(prev - 1, 0)
                  )
                }
                touchStartX.current = null
              }}
            >
              <motion.div
                key={svcIdx}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="group relative p-7 rounded-2xl bg-brand-navy/80 backdrop-blur-sm border border-white/5 overflow-hidden"
              >
                <div className={`absolute inset-0 opacity-60 bg-gradient-to-br ${services[svcIdx].gradient} rounded-2xl`} />
                <div className="relative z-10">
                  <div className="text-brand-cyan mb-5">{services[svcIdx].icon}</div>
                  <h3 className="text-brand-cyan font-bold mb-2 text-base">{services[svcIdx].title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{services[svcIdx].desc}</p>
                  <div className="mt-5 h-0.5 w-16 bg-brand-cyan rounded-full" />
                </div>
              </motion.div>
            </div>

            {/* Dots + arrows */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                onClick={() => setSvcIdx((p) => Math.max(p - 1, 0))}
                disabled={svcIdx === 0}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
                aria-label="Previous service"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex gap-2">
                {services.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSvcIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === svcIdx ? 'w-6 bg-brand-cyan' : 'w-1.5 bg-white/30'
                    }`}
                    aria-label={`Go to service ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setSvcIdx((p) => Math.min(p + 1, services.length - 1))}
                disabled={svcIdx === services.length - 1}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
                aria-label="Next service"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* ── Desktop/tablet grid ───────────────────────────── */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.02 }}
                {...cardHover}
                className="group relative p-7 rounded-2xl bg-brand-navy/80 backdrop-blur-sm border border-white/5 hover:border-brand-cyan/40 transition-all duration-300 cursor-default overflow-hidden"
              >
                {/* gradient on hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${svc.gradient} rounded-2xl`} />
                <div className="relative z-10">
                  <div className="text-brand-cyan mb-5">{svc.icon}</div>
                  <h3 className="text-white font-bold mb-2 text-base group-hover:text-brand-cyan transition-colors duration-300">
                    {svc.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{svc.desc}</p>
                  <div className="mt-5 h-0.5 w-8 bg-brand-cyan/40 group-hover:w-16 group-hover:bg-brand-cyan transition-all duration-500 rounded-full" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="mt-10 flex justify-center"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-brand-cyan font-semibold text-sm hover:gap-4 transition-all duration-300"
            >
              Explore all services
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── MORE PROJECTS ────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Our Work"
            title="Projects That Speak for Themselves"
            subtitle="A glimpse into the real-world digital products we've built for our clients."
          />

          {/* ── Mobile carousel ─────────────────────────────────── */}
          <div className="md:hidden">
            <div
              onTouchStart={(e) => { projTouchStart.current = e.touches[0].clientX }}
              onTouchEnd={(e) => {
                if (projTouchStart.current === null) return
                const delta = projTouchStart.current - e.changedTouches[0].clientX
                if (Math.abs(delta) > 40) {
                  setProjIdx((prev) =>
                    delta > 0
                      ? Math.min(prev + 1, featuredProjects.length - 1)
                      : Math.max(prev - 1, 0)
                  )
                }
                projTouchStart.current = null
              }}
            >
              <motion.div
                key={projIdx}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${featuredProjects[projIdx].color} border border-white/5 flex flex-col`}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={featuredProjects[projIdx].image}
                    alt={featuredProjects[projIdx].title}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: featuredProjects[projIdx].accentColor + '22',
                        color: featuredProjects[projIdx].accentColor,
                        border: `1px solid ${featuredProjects[projIdx].accentColor}44`,
                      }}
                    >
                      {featuredProjects[projIdx].category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col">
                  <h3 className="text-white font-extrabold text-xl mb-2">{featuredProjects[projIdx].title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{featuredProjects[projIdx].desc}</p>
                </div>
              </motion.div>
            </div>

            {/* Dots + arrows */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                onClick={() => setProjIdx((p) => Math.max(p - 1, 0))}
                disabled={projIdx === 0}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
                aria-label="Previous project"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex gap-2">
                {featuredProjects.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setProjIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === projIdx ? 'w-6 bg-brand-cyan' : 'w-1.5 bg-white/30'
                    }`}
                    aria-label={`Go to project ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setProjIdx((p) => Math.min(p + 1, featuredProjects.length - 1))}
                disabled={projIdx === featuredProjects.length - 1}
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
                aria-label="Next project"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* ── Desktop/tablet grid ──────────────────────────────── */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {featuredProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ y: -8 }}
                {...projectHover}
                className={`group relative rounded-2xl overflow-hidden bg-gradient-to-br ${p.color} border border-white/5 hover:border-brand-cyan/30 transition-all duration-300 flex flex-col`}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent" />
                  {/* Top badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: p.accentColor + '22',
                        color: p.accentColor,
                        border: `1px solid ${p.accentColor}44`,
                      }}
                    >
                      {p.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-white font-extrabold text-xl mb-2 group-hover:text-brand-cyan transition-colors duration-300">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{p.desc}</p>

                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="mt-12 flex justify-center"
          >
            <MagneticButton
              as={Link}
              to="/projects"
              cursorText="View"
              cursorScale={2}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-brand-cyan/40 text-white font-semibold text-sm hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300"
            >
              View All Projects
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* ─── TECH STACK ───────────────────────────────────────── */}
      <section className="py-20 px-6 bg-brand-navy/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[700px] w-full"
          >
            <Suspense fallback={<div className="w-full h-full bg-brand-navy/20 rounded-2xl" />}>
              <GlobeScene height={700} />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden p-10 md:p-16 text-center border border-brand-cyan/20 bg-gradient-to-br from-brand-navy to-brand-dark"
          >
            {/* Glow blobs */}
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-brand-cyan/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-5"
              style={{ backgroundImage: 'linear-gradient(#00e5ff 1px, transparent 1px), linear-gradient(90deg, #00e5ff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative z-10">
              <span className="inline-block text-brand-cyan text-xs font-semibold uppercase tracking-[0.2em] mb-4">
                Let's Collaborate
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to Build Something <span className="text-brand-cyan">Extraordinary?</span>
              </h2>
              <p className="text-gray-400 text-base mb-8 max-w-lg mx-auto">
                Tell us about your project. We'll help you turn your vision into a world-class digital experience.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <MagneticButton
                  as="button"
                  type="button"
                  cursorText="Go"
                  cursorScale={2}
                  onClick={() => setModalOpen(true)}
                  className="px-8 py-3.5 rounded-md bg-brand-cyan text-brand-dark font-bold text-sm tracking-wide hover:bg-brand-cyan-dim transition-all duration-300 shadow-lg shadow-brand-cyan/30 hover:-translate-y-0.5"
                >
                  Get Started Today
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href="mailto:hello@bakersolution.com"
                  cursorText="Send"
                  cursorScale={2}
                  className="px-8 py-3.5 rounded-md border border-brand-cyan/40 text-white font-semibold text-sm hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300"
                >
                  Contact Us
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
