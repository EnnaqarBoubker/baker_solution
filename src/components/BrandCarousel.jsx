import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const brands = [
  { src: '/images/brand/brahimtravel.png',  name: 'Brahim Travel' },
  { src: '/images/brand/cafeamjahed.png',   name: 'Cafe Amjahed' },
  { src: '/images/brand/daramira.jpg',      name: 'Dar Amira' },
  { src: '/images/brand/colombia.png',      name: 'Colombia Shop' },
  { src: '/images/brand/eveildesign.png',   name: 'Eveil Design' },
  { src: '/images/brand/evozenith.png',     name: 'EvoZenith' },
  { src: '/images/brand/logo1-para.png',    name: 'Noon Parapharmacie' },
  { src: '/images/brand/new-mood.png',      name: 'New Mood' },
  { src: '/images/brand/paragroup5.webp',   name: 'Group 5' },
  { src: '/images/brand/leopardpharm.png',  name: 'Leopard Pharm' },
  { src: '/images/brand/smartget.png',      name: 'SmartGet' },
  { src: '/images/brand/gfpharma.webp',     name: 'GF Pharma' },
  { src: '/images/brand/alliedcar.webp',    name: 'Allied Car' },
  { src: '/images/brand/stoonevents.png',   name: 'Stoon Events' },
]

// Duplicate for seamless infinite loop
const LOOP = [...brands, ...brands]

export default function BrandCarousel() {
  const trackRef = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [paused, setPaused] = useState(false)

  // CSS animation approach for buttery smooth infinite scroll
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    // Measure single set width for animation
    const singleWidth = track.scrollWidth / 2
    track.style.setProperty('--scroll-width', `${singleWidth}px`)
  }, [])

  return (
    <section className="relative py-20 overflow-hidden bg-brand-dark">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-brand-cyan/3 rounded-full blur-3xl" />
      </div>

      {/* Heading */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-14 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-[0.25em] mb-4"
        >
          <span className="w-6 h-px bg-brand-cyan" />
          Trusted By
          <span className="w-6 h-px bg-brand-cyan" />
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-2xl md:text-3xl font-extrabold text-white"
        >
          Brands We Have Worked <span className="text-brand-cyan">With</span>
        </motion.h2>
      </div>

      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-20 bg-gradient-to-r from-brand-dark to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-20 bg-gradient-to-l from-brand-dark to-transparent pointer-events-none" />

      {/* Carousel track */}
      <div
        className="relative z-10 w-[80%] mx-auto overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => { setPaused(false); setHovered(null) }}
      >
        <div
          ref={trackRef}
          className="flex gap-8 items-center brand-scroll-track"
          style={{
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {LOOP.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex-shrink-0"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className={`
                  relative w-52 h-36 rounded-2xl overflow-hidden
                  bg-white/[0.06] backdrop-blur-sm
                  border border-white/[0.08]
                  flex items-center justify-center p-5
                  transition-all duration-500 ease-out
                  ${hovered === i
                    ? 'scale-105 bg-white/[0.12] border-brand-cyan/30'
                    : 'hover:bg-white/[0.09] hover:border-white/12'
                  }
                `}
                style={{
                  transform: hovered === i
                    ? 'perspective(800px) rotateY(0deg) scale(1.05)'
                    : 'perspective(800px) rotateY(0deg) scale(1)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Reflection / shine sweep */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-500 ${
                    hovered === i ? 'opacity-100 animate-shine' : 'opacity-0'
                  }`}
                  style={{ transform: 'skewX(-20deg) translateX(-150%)' }}
                />

                {/* Brand image */}
                <img
                  src={brand.src}
                  alt={brand.name}
                  loading="lazy"
                  className={`
                    max-h-20 max-w-[160px] w-auto h-auto object-contain
                    transition-all duration-500
                    ${hovered === i
                      ? 'brightness-125 contrast-110'
                      : 'brightness-100 opacity-80 hover:brightness-110 hover:opacity-100'
                    }
                  `}
                />

                {/* Name tooltip */}
                <div
                  className={`
                    absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap
                    text-xs font-semibold text-brand-cyan
                    bg-brand-dark/90 backdrop-blur-sm border border-brand-cyan/20
                    px-3 py-1 rounded-full
                    transition-all duration-300
                    ${hovered === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                  `}
                >
                  {brand.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
