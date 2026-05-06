import { motion } from 'framer-motion'

export default function SectionHeading({ tag, title, subtitle, centered = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7 }}
      className={`mb-14 ${centered ? 'text-center' : ''}`}
    >
      {tag && (
        <span className="inline-block text-brand-cyan text-xs font-semibold uppercase tracking-[0.2em] mb-3">
          {tag}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`mt-5 h-0.5 w-16 bg-brand-cyan rounded-full ${centered ? 'mx-auto' : ''}`} />
    </motion.div>
  )
}
