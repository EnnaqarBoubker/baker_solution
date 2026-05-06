import { Suspense, lazy, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import MagneticButton from '../components/MagneticButton'
import ContactModal from '../components/ContactModal'

const AboutScene = lazy(() => import('../components/three/AboutScene'))

const fadeUp = {
  hidden:  { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: 'easeOut' },
  }),
}

const stats = [
  { value: '50+',  label: 'Projects Delivered' },
  { value: '30+',  label: 'Happy Clients'      },
  { value: '99%',  label: 'Satisfaction Rate'  },
  { value: '5+',   label: 'Years of Mastery'   },
]

const differentiators = [
  {
    number: '01',
    title: 'Strategy Before Execution',
    desc: 'We never write a single line of code before we deeply understand your market, your users, and your goals. Every decision is intentional.',
    color: 'from-cyan-500/10 to-transparent',
    border: 'hover:border-brand-cyan/40',
    accent: 'text-brand-cyan',
  },
  {
    number: '02',
    title: 'Design-Engineering Fusion',
    desc: 'Our designers and engineers work in the same room, not in separate silos. The result? Products that are beautiful and bulletproof.',
    color: 'from-blue-500/10 to-transparent',
    border: 'hover:border-blue-400/40',
    accent: 'text-blue-400',
  },
  {
    number: '03',
    title: 'Outcomes Over Deliverables',
    desc: 'Most agencies hand you a website. We hand you a growth machine — measured by conversions, retention, and real business impact.',
    color: 'from-indigo-500/10 to-transparent',
    border: 'hover:border-indigo-400/40',
    accent: 'text-indigo-400',
  },
]

const process = [
  {
    step: '01',
    title: 'Discover',
    desc: 'Deep-dive into your product, market, and users. We map problems before we propose solutions.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Strategize',
    desc: 'We define architecture, user flows, and a roadmap aligned to your business objectives and growth metrics.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Design',
    desc: 'User-centered interfaces crafted at pixel precision — wireframes, prototypes, and design systems that scale.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Build',
    desc: 'Clean, tested, performant code. React, Next.js, Node.js, Three.js — whatever the job demands, we ship it right.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    step: '05',
    title: 'Scale',
    desc: 'Launch is day one, not the finish line. We optimize, iterate, and grow your product alongside your business.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
]

/* ── reusable mobile carousel nav ─────────────────────────── */
function CarouselNav({ idx, total, setIdx, touchRef }) {
  return (
    <div className="mt-5 flex items-center justify-center gap-4">
      <button
        onClick={() => setIdx((p) => Math.max(p - 1, 0))}
        disabled={idx === 0}
        className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
        aria-label="Previous"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <div className="flex gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-brand-cyan' : 'w-1.5 bg-white/30'}`}
            aria-label={`Go to item ${i + 1}`}
          />
        ))}
      </div>
      <button
        onClick={() => setIdx((p) => Math.min(p + 1, total - 1))}
        disabled={idx === total - 1}
        className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 text-white disabled:opacity-30 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
        aria-label="Next"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

/* ── component ─────────────────────────────────────────────── */
export default function About() {
  const [modalOpen, setModalOpen] = useState(false)
  const [diffIdx, setDiffIdx]   = useState(0)
  const [procIdx, setProcIdx]   = useState(0)
  const diffTouch = useRef(null)
  const procTouch = useRef(null)

  function swipeHandler(touchRef, setIdx, total) {
    return {
      onTouchStart: (e) => { touchRef.current = e.touches[0].clientX },
      onTouchEnd:   (e) => {
        if (touchRef.current === null) return
        const delta = touchRef.current - e.changedTouches[0].clientX
        if (Math.abs(delta) > 40)
          setIdx((p) => delta > 0 ? Math.min(p + 1, total - 1) : Math.max(p - 1, 0))
        touchRef.current = null
      },
    }
  }

  return (
    <div className="bg-brand-dark font-montserrat">
      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 px-6">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-brand-cyan/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/8 rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-[0.25em] mb-6"
            >
              <span className="w-7 h-px bg-brand-cyan" />
              The Solution Agency
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.75 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
            >
              We Don&apos;t Build<br />
              Websites.<br />
              <span className="text-brand-cyan glow-text">We Build Competitive<br />Advantages.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.7 }}
              className="mt-7 text-gray-300 text-base md:text-lg leading-relaxed max-w-xl"
            >
              Baker Solution is a full-stack digital agency at the intersection of strategy, design, and engineering.
              We partner with ambitious brands to ship products that perform in the real world — not just look good in a Figma file.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.7 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <MagneticButton
                as="button"
                type="button"
                cursorText="Let's Talk"
                cursorScale={2}
                onClick={() => setModalOpen(true)}
                className="px-8 py-3.5 rounded-md bg-brand-cyan text-brand-dark font-extrabold text-sm tracking-wide hover:bg-brand-cyan-dim shadow-xl shadow-brand-cyan/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Start a Conversation
              </MagneticButton>
              <MagneticButton
                as={Link}
                to="/projects"
                cursorText="Work"
                cursorScale={2}
                className="px-8 py-3.5 rounded-md border border-white/20 text-white font-semibold text-sm hover:border-brand-cyan hover:bg-brand-cyan/10 transition-all duration-300"
              >
                See Our Work
              </MagneticButton>
            </motion.div>
          </div>

          {/* 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.9, ease: 'easeOut' }}
            className="h-[460px] lg:h-[520px] w-full"
          >
            <Suspense fallback={<div className="w-full h-full rounded-2xl bg-brand-navy/30 animate-pulse" />}>
              <AboutScene height={520} />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────── */}
      <section className="py-16 border-y border-white/5 bg-brand-navy/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                custom={i}
                className="text-center"
              >
                <p className="text-4xl font-black text-brand-cyan glow-text">{s.value}</p>
                <p className="mt-1 text-sm text-gray-400 font-medium">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MANIFESTO ────────────────────────────────────────── */}
      <section className="py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-brand-cyan/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-cyan mb-6"
          >
            Our Belief
          </motion.p>
          <motion.h2
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Most agencies deliver{' '}
            <span className="text-gray-500 line-through decoration-brand-cyan">code.</span>
            <br />
            <span className="text-brand-cyan">We deliver outcomes.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
            className="mt-8 text-gray-400 text-lg leading-relaxed max-w-3xl"
          >
            There are thousands of agencies that can ship a website. Very few can look you in the eye and say:
            &ldquo;We understand your market, your users, and your growth levers — and we built this product to win at all three.&rdquo;
            That is exactly what Baker Solution does. Every engagement starts with questions, not tools.
            Every decision is tied to a metric that matters to your business.
          </motion.p>
        </div>
      </section>

      {/* ─── WHAT MAKES US DIFFERENT ─────────────────────────── */}
      <section className="py-24 px-6 bg-brand-navy/20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Why Us"
            title="Built Different. On Purpose."
            subtitle="Three principles that separate exceptional agencies from the rest — and why we built our entire practice around them."
          />
          {/* mobile carousel */}
          <div className="md:hidden" {...swipeHandler(diffTouch, setDiffIdx, differentiators.length)}>
            <motion.div
              key={diffIdx}
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}
              className={`relative p-8 rounded-2xl bg-gradient-to-br ${differentiators[diffIdx].color} bg-brand-navy/60 backdrop-blur border border-white/5 overflow-hidden`}
            >
              <p className={`text-6xl font-black ${differentiators[diffIdx].accent} opacity-10 absolute -top-3 -right-2 leading-none select-none`}>{differentiators[diffIdx].number}</p>
              <p className={`text-xs font-bold uppercase tracking-widest ${differentiators[diffIdx].accent} mb-4`}>{differentiators[diffIdx].number}</p>
              <h3 className="text-white font-extrabold text-xl mb-3 leading-tight">{differentiators[diffIdx].title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{differentiators[diffIdx].desc}</p>
            </motion.div>
            <CarouselNav idx={diffIdx} total={differentiators.length} setIdx={setDiffIdx} />
          </div>
          {/* desktop grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {differentiators.map((d, i) => (
              <motion.div
                key={d.number}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className={`relative p-8 rounded-2xl bg-gradient-to-br ${d.color} bg-brand-navy/60 backdrop-blur border border-white/5 ${d.border} transition-all duration-300 overflow-hidden group`}
              >
                <p className={`text-6xl font-black ${d.accent} opacity-10 absolute -top-3 -right-2 leading-none select-none group-hover:opacity-20 transition-opacity duration-300`}>
                  {d.number}
                </p>
                <p className={`text-xs font-bold uppercase tracking-widest ${d.accent} mb-4`}>{d.number}</p>
                <h3 className="text-white font-extrabold text-xl mb-3 leading-tight">{d.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW WE WORK ─────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Our Process"
            title="From Brief to Breakthrough"
            subtitle="A repeatable, transparent methodology that takes your product from fuzzy idea to market-ready reality."
          />
          {/* mobile carousel */}
          <div className="sm:hidden mt-2" {...swipeHandler(procTouch, setProcIdx, process.length)}>
            <motion.div
              key={procIdx}
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}
              className="relative p-6 rounded-xl bg-brand-navy/70 border border-brand-cyan/20"
            >
              <div className="text-brand-cyan mb-4">{process[procIdx].icon}</div>
              <p className="text-brand-cyan text-xs font-bold uppercase tracking-widest mb-1">{process[procIdx].step}</p>
              <h4 className="text-white font-extrabold text-base mb-2">{process[procIdx].title}</h4>
              <p className="text-gray-400 text-xs leading-relaxed">{process[procIdx].desc}</p>
            </motion.div>
            <CarouselNav idx={procIdx} total={process.length} setIdx={setProcIdx} />
          </div>
          {/* desktop grid */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-2">
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className="relative group p-6 rounded-xl bg-brand-navy/70 border border-white/5 hover:border-brand-cyan/30 transition-all duration-300"
              >
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-2.5 w-5 h-px bg-brand-cyan/30 z-10" />
                )}
                <div className="text-brand-cyan mb-4 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <p className="text-brand-cyan text-xs font-bold uppercase tracking-widest mb-1">{step.step}</p>
                <h4 className="text-white font-extrabold text-base mb-2">{step.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
