import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import MagneticButton from '../components/MagneticButton'
import useCursorHover from '../hooks/useCursorHover'

const categories = ['All', 'Web App', 'Mobile', 'UI/UX', '3D / WebGL', 'E-Commerce']

const projects = [
  {
    id: 1,
    title: 'GestionCar',
    category: 'Web App',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Express'],
    shortDesc: 'Complete car rental management platform with fleet tracking, automated maintenance, smart billing, and client management.',
    fullDesc: 'GestionCar is a comprehensive SaaS platform built for car rental agencies across Morocco. It features a beautiful dashboard with real-time fleet status, automated maintenance scheduling with odometer tracking, contract generation, reservation calendar, payment tracking, and complete client management. The system handles everything from booking a car to generating invoices — all from one intuitive interface.',
    image: '/images/project/getrentalcar/image.png',
    image2: '/images/project/getrentalcar/image1.png',
    color: 'from-blue-900 to-brand-navy',
    accentColor: '#3b82f6',
    year: '2025',
    landingPath: '/solutions/gestioncar',
    featured: true,
  },
  {
    id: 2,
    title: 'SmartGet',
    category: 'E-Commerce',
    tags: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    shortDesc: 'Smart e-commerce platform with integrated inventory management, analytics, and multi-vendor support.',
    fullDesc: 'SmartGet is a modern e-commerce platform designed for multi-vendor retail. It features an intuitive product catalog, real-time inventory tracking, Stripe payment integration, order management workflows, and rich analytics dashboards. Built with Next.js for SEO-optimized performance and a seamless shopping experience across devices.',
    image: '/images/project/smartget-project/image.jpg',
    color: 'from-cyan-900 to-brand-navy',
    accentColor: '#00e5ff',
    year: '2024',
    landingPath: '/solutions/smartget',
  },
  {
    id: 3,
    title: 'GetSnooker',
    category: 'Web App',
    tags: ['React', 'Firebase', 'WebSocket', 'Real-time'],
    shortDesc: 'Real-time snooker club booking system with live table availability and tournament management.',
    fullDesc: 'GetSnooker is a real-time booking platform for snooker clubs. Featuring live table availability with WebSocket updates, tournament bracket management, player profiles with ranking systems, and an integrated POS for in-club purchases. The system keeps club owners informed with real-time analytics and revenue tracking.',
    image: '/images/project/getsnooker/image.png',
    image2: '/images/project/getsnooker/image2.png',
    color: 'from-green-900 to-brand-navy',
    accentColor: '#22c55e',
    year: '2024',
    landingPath: '/solutions/getsnooker',
  },
  {
    id: 4,
    title: 'Phone System',
    category: 'Web App',
    tags: ['React', 'Node.js', 'API Integration', 'VoIP'],
    shortDesc: 'Cloud-based phone management system with call routing, analytics, and team collaboration features.',
    fullDesc: 'A modern cloud-based phone system designed for businesses to manage their telecommunications. Features include intelligent call routing, voicemail management, real-time call analytics, team collaboration tools, and CRM integration. The platform provides a unified interface for managing all communication channels.',
    image: '/images/project/phone-system_image/image.png',
    image2: '/images/project/phone-system_image/image0.png',
    color: 'from-purple-900 to-brand-navy',
    accentColor: '#a855f7',
    year: '2024',
  },
  {
    id: 5,
    title: 'Baker Solution Portfolio',
    category: '3D / WebGL',
    tags: ['Three.js', 'React Three Fiber', 'Framer Motion', 'WebGL'],
    shortDesc: 'This immersive 3D portfolio site built with Three.js, featuring interactive particles, cursor-driven effects, and smooth animations.',
    fullDesc: 'Our own portfolio — a showcase of everything we do. Built with React Three Fiber for immersive 3D hero scenes with interactive particle fields, cursor-driven distortion shaders, custom magnetic buttons, a multi-layer custom cursor system with trail effects, and butter-smooth page transitions. Every detail is crafted for performance and delight.',
    color: 'from-indigo-900 to-brand-navy',
    accentColor: '#6366f1',
    year: '2025',
  },
  {
    id: 6,
    title: 'Brand Identity Suite',
    category: 'UI/UX',
    tags: ['Figma', 'Design Systems', 'Brand Strategy', 'UI Kit'],
    shortDesc: 'Complete design systems and brand identity kits for multiple clients including retail, pharma, and hospitality.',
    fullDesc: 'We deliver end-to-end brand identity and design systems for our clients. This includes brand guidelines, component libraries, motion design principles, responsive design tokens, and developer handoff documentation. Our design system work has served brands across retail (Colombia Shop), pharmaceutical (GF Pharma, Leopard Pharm), and hospitality (Dar Amira) sectors.',
    color: 'from-rose-900 to-brand-navy',
    accentColor: '#f43f5e',
    year: '2024',
  },
]

/* ── ProjectModal ──────────────────────────────────────────── */
function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.97 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full sm:max-w-4xl rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
        style={{
          background: '#0a0f1a',
          border: '1px solid rgba(255,255,255,0.08)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accent glow line at top */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] z-20"
          style={{ background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)` }}
        />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-9 h-9 flex items-center justify-center rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col md:grid md:grid-cols-5">
          {/* ── Screenshots panel ── */}
          <div className="md:col-span-3 bg-brand-navy/40 overflow-hidden">
            {project.image ? (
              <div className="flex flex-col">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full object-cover object-top"
                />
                {project.image2 && (
                  <img
                    src={project.image2}
                    alt={`${project.title} — view 2`}
                    className="w-full object-cover object-top border-t border-white/5"
                    loading="lazy"
                  />
                )}
              </div>
            ) : (
              <div className="h-full min-h-[260px] relative flex items-center justify-center overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.18, 0.35, 0.18] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-56 h-56 rounded-full blur-3xl"
                  style={{ background: project.accentColor }}
                />
                <span
                  className="relative z-10 text-[9rem] font-black select-none leading-none"
                  style={{ color: project.accentColor, opacity: 0.18 }}
                >
                  {project.title.charAt(0)}
                </span>
              </div>
            )}
          </div>

          {/* ── Info panel ── */}
          <div className="md:col-span-2 p-7 flex flex-col">
            <div className="flex items-center gap-2 mb-5 mt-1">
              <span
                className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                style={{ background: `${project.accentColor}20`, color: project.accentColor, border: `1px solid ${project.accentColor}44` }}
              >
                {project.category}
              </span>
              <span className="text-[10px] text-gray-600 font-semibold">{project.year}</span>
            </div>

            <h2 className="text-white text-2xl font-black mb-3 leading-tight">{project.title}</h2>
            <p className="text-gray-400 text-[13px] leading-relaxed mb-6 flex-1">{project.fullDesc}</p>

            <div className="mb-7">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-2.5">Tech Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold px-2.5 py-1 rounded-md border"
                    style={{
                      color: `${project.accentColor}cc`,
                      borderColor: `${project.accentColor}30`,
                      background: `${project.accentColor}0d`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {project.landingPath && (
              <Link
                to={project.landingPath}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2.5 w-fit px-5 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: `${project.accentColor}18`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}44`,
                  boxShadow: `0 0 0 ${project.accentColor}00`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 8px 32px ${project.accentColor}28` }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none' }}
              >
                View Dedicated Page
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Projects ──────────────────────────────────────────────── */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeModal, setActiveModal] = useState(null)
  const navigate = useNavigate()
  const cardHover = useCursorHover('Open', 1.8)
  const filterHover = useCursorHover('', 1.2)

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  function handleCard(project) {
    if (project.landingPath) navigate(project.landingPath)
    else setActiveModal(project)
  }

  return (
    <div className="bg-brand-dark font-montserrat">

      {/* ─── HERO ────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-brand-cyan/5 rounded-full blur-[120px]" />
          <div className="absolute top-32 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-[0.25em] mb-5"
          >
            <span className="w-6 h-px bg-brand-cyan" />
            Our Portfolio
            <span className="w-6 h-px bg-brand-cyan" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
          >
            Real Projects,{' '}
            <span className="text-brand-cyan glow-text">Real Results</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-5 text-gray-400 text-base md:text-lg leading-relaxed"
          >
            From fleet management platforms to e-commerce systems — every project is built with precision, passion, and cutting-edge technology.
          </motion.p>
        </div>
      </section>

      {/* ─── FILTERS ─────────────────────────────────────────── */}
      <section className="pb-14 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2.5"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                {...filterHover}
                className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand-cyan text-brand-dark shadow-lg shadow-brand-cyan/30'
                    : 'text-gray-500 bg-brand-navy/40 border border-white/8 hover:text-white hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── GRID ────────────────────────────────────────────── */}
      <section className="pb-28 px-6">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24 text-gray-600 text-sm"
            >
              No projects in this category yet.
            </motion.p>
          ) : (
            <div className="flex flex-col gap-5">

              {/* ── TOP ROW: featured (left) + second card (right) ── */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 items-stretch">

                {/* ── FEATURED CARD (horizontal split) ── */}
                <motion.div
                  key={filtered[0].id + '-f'}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  onClick={() => handleCard(filtered[0])}
                  {...cardHover}
                  className="lg:col-span-3 group relative cursor-pointer rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/[0.18] transition-all duration-500"
                  style={{ background: '#0d1b2e', minHeight: '320px' }}
                >
                  {/* Permanent top accent line */}
                  <div
                    className="absolute top-0 inset-x-0 h-[2px] z-10"
                    style={{ background: `linear-gradient(90deg, transparent, ${filtered[0].accentColor}, transparent)` }}
                  />
                  {/* Corner glow */}
                  <div
                    className="absolute -top-16 -left-16 w-64 h-64 rounded-full blur-3xl opacity-0 group-hover:opacity-[0.12] transition-opacity duration-700 pointer-events-none"
                    style={{ background: filtered[0].accentColor }}
                  />
                  {/* "FEATURED PROJECT" label */}
                  <div className="absolute top-3.5 inset-x-0 flex justify-center z-20 pointer-events-none">
                    <span
                      className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.22em]"
                      style={{ color: filtered[0].accentColor }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: filtered[0].accentColor }} />
                      Featured Project
                    </span>
                  </div>

                  {/* Horizontal layout: image left + content right */}
                  <div className="flex flex-col md:flex-row" style={{ minHeight: '320px' }}>
                    {/* Image — 57% on desktop, full-width 200px on mobile */}
                    <div className="relative overflow-hidden h-52 md:h-auto shrink-0 md:w-[57%]">
                      {filtered[0].image ? (
                        <>
                          <img
                            src={filtered[0].image}
                            alt={filtered[0].title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          {/* Bottom fade for mobile */}
                          <div
                            className="absolute inset-x-0 bottom-0 h-20 md:hidden pointer-events-none"
                            style={{ background: 'linear-gradient(to top, #0d1b2e, transparent)' }}
                          />
                          {/* Right fade for desktop */}
                          <div
                            className="absolute inset-y-0 right-0 w-24 hidden md:block pointer-events-none"
                            style={{ background: 'linear-gradient(to right, transparent, #0d1b2e)' }}
                          />
                        </>
                      ) : (
                        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${filtered[0].accentColor}18, #0d1b2e)` }}>
                          <div
                            className="absolute inset-0 opacity-[0.06]"
                            style={{
                              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                              backgroundSize: '28px 28px',
                            }}
                          />
                          <motion.div
                            animate={{ scale: [1, 1.3, 1], opacity: [0.14, 0.28, 0.14] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full blur-3xl"
                            style={{ background: filtered[0].accentColor }}
                          />
                          <span
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] font-black select-none leading-none"
                            style={{ color: filtered[0].accentColor, opacity: 0.1 }}
                          >
                            {filtered[0].title.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content — remaining width on desktop */}
                    <div className="flex flex-col justify-center flex-1 px-7 py-7 pt-10 md:pt-12">
                      <div className="flex items-center gap-2.5 mb-5">
                        <span
                          className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                          style={{
                            background: `${filtered[0].accentColor}20`,
                            color: filtered[0].accentColor,
                            border: `1px solid ${filtered[0].accentColor}44`,
                          }}
                        >
                          {filtered[0].category}
                        </span>
                        <span className="text-[10px] text-gray-500 font-semibold">{filtered[0].year}</span>
                      </div>
                      <h3 className="text-white font-black text-[2rem] mb-3 leading-tight">{filtered[0].title}</h3>
                      <p className="text-gray-400 text-[13px] leading-relaxed mb-6">{filtered[0].shortDesc}</p>
                      <span
                        className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em] group-hover:gap-3 transition-all duration-300"
                        style={{ color: filtered[0].accentColor }}
                      >
                        {filtered[0].landingPath ? 'View Dedicated Page' : 'Explore'}
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-5.25-5.25M19.5 12l-5.25 5.25" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* ── SECOND CARD (vertical) ── */}
                {filtered[1] && (
                  <motion.div
                    key={filtered[1].id}
                    layout
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ delay: 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -6 }}
                    onClick={() => handleCard(filtered[1])}
                    {...cardHover}
                    className="lg:col-span-2 group relative cursor-pointer rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/[0.2] transition-all duration-500 flex flex-col"
                    style={{ background: '#0d1b2e' }}
                  >
                    <div
                      className="absolute top-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                      style={{ background: `linear-gradient(90deg, transparent, ${filtered[1].accentColor}, transparent)` }}
                    />
                    <div
                      className="absolute -top-14 -left-14 w-52 h-52 rounded-full blur-3xl opacity-0 group-hover:opacity-[0.11] transition-opacity duration-700 pointer-events-none"
                      style={{ background: filtered[1].accentColor }}
                    />
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden shrink-0">
                      {filtered[1].image ? (
                        <>
                          <img
                            src={filtered[1].image}
                            alt={filtered[1].title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                            loading="lazy"
                          />
                          <div
                            className="absolute inset-0"
                            style={{ background: 'linear-gradient(to top, #0d1b2e 0%, rgba(13,27,46,0.2) 55%, transparent 100%)' }}
                          />
                        </>
                      ) : (
                        <>
                          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${filtered[1].accentColor}14, #0d1b2e)` }} />
                          <div
                            className="absolute inset-0 opacity-[0.07]"
                            style={{
                              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                              backgroundSize: '28px 28px',
                            }}
                          />
                          <motion.div
                            animate={{ scale: [1, 1.35, 1], opacity: [0.14, 0.28, 0.14] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full blur-3xl"
                            style={{ background: filtered[1].accentColor }}
                          />
                          <span
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[6rem] font-black select-none leading-none"
                            style={{ color: filtered[1].accentColor, opacity: 0.12 }}
                          >
                            {filtered[1].title.charAt(0)}
                          </span>
                        </>
                      )}
                      <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                        <span
                          className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm"
                          style={{ background: `${filtered[1].accentColor}22`, color: filtered[1].accentColor, border: `1px solid ${filtered[1].accentColor}55` }}
                        >
                          {filtered[1].category}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">{filtered[1].year}</span>
                      </div>
                      <span
                        className="absolute bottom-3 right-4 text-[4.5rem] font-black leading-none select-none"
                        style={{ color: filtered[1].accentColor, opacity: 0.1 }}
                      >
                        {String(filtered[1].id).padStart(2, '0')}
                      </span>
                    </div>
                    {/* Content */}
                    <div className="flex flex-col flex-1 px-6 py-5">
                      <h3 className="text-white font-black text-xl mb-2 leading-tight">{filtered[1].title}</h3>
                      <p className="text-gray-500 text-[13px] leading-relaxed mb-5 flex-1">{filtered[1].shortDesc}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                        <span
                          className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em] transition-all duration-300 group-hover:gap-3"
                          style={{ color: filtered[1].accentColor }}
                        >
                          {filtered[1].landingPath ? 'View Dedicated Page' : 'View Project'}
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-5.25-5.25M19.5 12l-5.25 5.25" />
                          </svg>
                        </span>
                        <span
                          className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
                          style={{ background: filtered[1].accentColor, boxShadow: `0 0 8px ${filtered[1].accentColor}` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* ── REMAINING CARDS (2-col grid) ── */}
              {filtered.length > 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filtered.slice(2).map((project, i) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ delay: (i + 2) * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -6 }}
                      onClick={() => handleCard(project)}
                      {...cardHover}
                      className="group relative cursor-pointer rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/[0.2] transition-all duration-500 flex flex-col"
                      style={{ background: '#0d1b2e' }}
                    >
                      <div
                        className="absolute top-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                        style={{ background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)` }}
                      />
                      <div
                        className="absolute -top-14 -left-14 w-52 h-52 rounded-full blur-3xl opacity-0 group-hover:opacity-[0.11] transition-opacity duration-700 pointer-events-none"
                        style={{ background: project.accentColor }}
                      />
                      <div className="relative h-52 overflow-hidden shrink-0">
                        {project.image ? (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                              loading="lazy"
                            />
                            <div
                              className="absolute inset-0"
                              style={{ background: 'linear-gradient(to top, #0d1b2e 0%, rgba(13,27,46,0.2) 55%, transparent 100%)' }}
                            />
                          </>
                        ) : (
                          <>
                            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${project.accentColor}14, #0d1b2e)` }} />
                            <div
                              className="absolute inset-0 opacity-[0.07]"
                              style={{
                                backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                                backgroundSize: '28px 28px',
                              }}
                            />
                            <motion.div
                              animate={{ scale: [1, 1.35, 1], opacity: [0.14, 0.28, 0.14] }}
                              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full blur-3xl"
                              style={{ background: project.accentColor }}
                            />
                            <span
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[6rem] font-black select-none leading-none"
                              style={{ color: project.accentColor, opacity: 0.12 }}
                            >
                              {project.title.charAt(0)}
                            </span>
                          </>
                        )}
                        <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                          <span
                            className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm"
                            style={{ background: `${project.accentColor}22`, color: project.accentColor, border: `1px solid ${project.accentColor}55` }}
                          >
                            {project.category}
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium">{project.year}</span>
                        </div>
                        <span
                          className="absolute bottom-3 right-4 text-[4.5rem] font-black leading-none select-none"
                          style={{ color: project.accentColor, opacity: 0.1 }}
                        >
                          {String(project.id).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex flex-col flex-1 px-6 py-5">
                        <h3 className="text-white font-black text-xl mb-2 leading-tight">{project.title}</h3>
                        <p className="text-gray-500 text-[13px] leading-relaxed mb-5 flex-1">{project.shortDesc}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                          <span
                            className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em] transition-all duration-300 group-hover:gap-3"
                            style={{ color: project.accentColor }}
                          >
                            {project.landingPath ? 'View Dedicated Page' : 'View Project'}
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-5.25-5.25M19.5 12l-5.25 5.25" />
                            </svg>
                          </span>
                          <span
                            className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"
                            style={{ background: project.accentColor, boxShadow: `0 0 8px ${project.accentColor}` }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────── */}
      <section className="py-20 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-60 bg-brand-cyan/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-brand-cyan mb-4">Work With Us</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Your Project Could Be <span className="text-brand-cyan glow-text">Next</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Ready to build something that performs? Let&apos;s talk about your vision.
            </p>
            <MagneticButton
              as="a"
              href="mailto:hello@bakersolution.com"
              cursorText="Send"
              cursorScale={2}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-brand-cyan text-brand-dark font-black text-sm tracking-wide hover:bg-brand-cyan-dim transition-all duration-300 shadow-xl shadow-brand-cyan/25 hover:-translate-y-0.5"
            >
              Let&apos;s Talk
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <ProjectModal project={activeModal} onClose={() => setActiveModal(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
