import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import useCursorHover from '../hooks/useCursorHover'
import MagneticButton from '../components/MagneticButton'

const services = [
  {
    id: 1,
    icon: '⚡',
    title: 'Web Development',
    tagline: 'Fast, scalable, and future-proof',
    shortDesc: 'Full-stack web applications built with modern frameworks for performance and scalability.',
    fullDesc: 'We architect and build blazing-fast web applications using React, Next.js, Node.js, and cloud-native infrastructure. From single-page apps to complex enterprise platforms, we deliver production-ready code that scales with your business.',
    tags: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL'],
    color: 'from-blue-900/40 to-brand-navy',
    accentColor: '#00e5ff',
  },
  {
    id: 2,
    icon: '🎨',
    title: 'UI/UX Design',
    tagline: 'Design that converts and delights',
    shortDesc: 'Intuitive, beautiful interfaces grounded in user research and conversion science.',
    fullDesc: 'Our design team combines aesthetic excellence with deep UX principles. We create wireframes, prototypes, and polished UI systems that guide users naturally, increase engagement, and drive business outcomes — backed by data and real user feedback.',
    tags: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Accessibility'],
    color: 'from-purple-900/40 to-brand-navy',
    accentColor: '#a855f7',
  },
  {
    id: 3,
    icon: '🌐',
    title: '3D & Interactive Experiences',
    tagline: 'Immersive digital realities',
    shortDesc: 'Three.js, WebGL, and React Three Fiber experiences that captivate and differentiate.',
    fullDesc: 'We craft immersive 3D web experiences using Three.js, React Three Fiber, and WebGL. From interactive product visualizations to full 3D environments and spatial computing interfaces — we bring dimensions to life that set brands apart in a crowded digital landscape.',
    tags: ['Three.js', 'WebGL', 'React Three Fiber', 'Drei', 'GSAP'],
    color: 'from-cyan-900/40 to-brand-navy',
    accentColor: '#00e5ff',
  },
  {
    id: 4,
    icon: '📱',
    title: 'Mobile Applications',
    tagline: 'Native performance, cross-platform reach',
    shortDesc: 'iOS and Android apps that feel native, look premium, and perform flawlessly.',
    fullDesc: 'Using React Native and Expo, we build cross-platform mobile applications with native-level performance. From MVPs to enterprise apps, we handle design, development, testing, and App Store deployment — delivering apps your users will love.',
    tags: ['React Native', 'Expo', 'iOS', 'Android', 'Firebase'],
    color: 'from-green-900/30 to-brand-navy',
    accentColor: '#22c55e',
  },
  {
    id: 5,
    icon: '🧭',
    title: 'Digital Strategy & Consulting',
    tagline: 'Clarity in the digital age',
    shortDesc: 'Strategic guidance to navigate digital transformation and technology decisions.',
    fullDesc: 'We help businesses define their digital roadmap. From technology audits and architecture consulting to go-to-market strategy and product roadmapping — our experts provide the strategic clarity you need to make confident, impactful decisions in a rapidly evolving digital landscape.',
    tags: ['Tech Audits', 'Roadmapping', 'Architecture', 'Consulting', 'GTM Strategy'],
    color: 'from-orange-900/30 to-brand-navy',
    accentColor: '#f97316',
  },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'We deep-dive into your business, goals, and audience to build a clear strategic foundation.' },
  { step: '02', title: 'Design', desc: 'Our designers craft pixel-perfect wireframes and interactive prototypes aligned with your brand.' },
  { step: '03', title: 'Develop', desc: 'Engineers build your solution with clean, tested, production-grade code.' },
  { step: '04', title: 'Launch', desc: 'We deploy, monitor, and optimize — ensuring a flawless go-live experience.' },
]

function ServiceModal({ service, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        className={`relative max-w-lg w-full rounded-2xl bg-gradient-to-br ${service.color} border border-white/10 p-8 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-lg"
        >
          ×
        </button>

        <div className="text-4xl mb-3">{service.icon}</div>
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: service.accentColor }}>
          {service.tagline}
        </span>
        <h3 className="text-white text-2xl font-extrabold mt-1 mb-4">{service.title}</h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">{service.fullDesc}</p>


      </motion.div>
    </motion.div>
  )
}

export default function Services() {
  const [activeModal, setActiveModal] = useState(null)
  const cardHover = useCursorHover('View', 1.8)

  return (
    <div className="bg-brand-dark font-montserrat">
      {/* ─── HERO ──────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-[0.25em] mb-5"
          >
            <span className="w-6 h-px bg-brand-cyan" />
            What We Offer
            <span className="w-6 h-px bg-brand-cyan" />
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
          >
            Services Built for <span className="text-brand-cyan glow-text">Impact</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-5 text-gray-400 text-base md:text-lg leading-relaxed"
          >
            End-to-end digital services that transform ideas into market-leading products. Click any service to learn more.
          </motion.p>
        </div>
      </section>

      {/* ─── SERVICES GRID ─────────────────────────────────────── */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6, scale: 1.015 }}
                onClick={() => setActiveModal(svc)}
                {...cardHover}
                className={`group relative cursor-pointer p-8 rounded-2xl bg-gradient-to-br ${svc.color} border border-white/5 hover:border-white/15 transition-all duration-300 overflow-hidden`}
              >
                {/* Glowing corner accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: svc.accentColor }}
                />

                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                  style={{ backgroundImage: 'linear-gradient(#ffffff11 1px, transparent 1px), linear-gradient(90deg, #ffffff11 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    <span className="text-4xl">{svc.icon}</span>
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0"
                      style={{ background: svc.accentColor + '22', color: svc.accentColor }}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
                      </svg>
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: svc.accentColor }}>
                    {svc.tagline}
                  </p>
                  <h3 className="text-white text-xl font-extrabold mb-3 group-hover:text-white transition-colors duration-300">
                    {svc.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{svc.shortDesc}</p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ color: svc.accentColor }}>
                    Learn more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ───────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-brand-navy/20">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="How We Work"
            title="Our Proven Process"
            subtitle="A structured, transparent approach that delivers results every time."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* connector line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-brand-cyan/15" />

            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 rounded-full bg-brand-navy border border-brand-cyan/30 flex items-center justify-center mx-auto mb-5 relative z-10 shadow-lg shadow-brand-cyan/10">
                  <span className="text-brand-cyan font-extrabold text-xl">{p.step}</span>
                </div>
                <h4 className="text-white font-bold text-base mb-2">{p.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Ready to Start Your <span className="text-brand-cyan">Project?</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Let's discuss your goals and craft a solution that drives real results.
            </p>
            <MagneticButton
              as="a"
              href="mailto:hello@bakersolution.com"
              cursorText="Send"
              cursorScale={2}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-brand-cyan text-brand-dark font-bold text-sm tracking-wide hover:bg-brand-cyan-dim transition-all duration-300 shadow-lg shadow-brand-cyan/30 hover:-translate-y-0.5"
            >
              Start a Conversation
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <ServiceModal service={activeModal} onClose={() => setActiveModal(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
