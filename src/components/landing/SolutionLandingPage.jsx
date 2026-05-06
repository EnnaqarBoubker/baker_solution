import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeading from '../SectionHeading'
import MagneticButton from '../MagneticButton'

export default function SolutionLandingPage({ data }) {
  return (
    <div className="bg-brand-dark font-montserrat">
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <div
          className="absolute -top-32 -left-16 w-[420px] h-[420px] rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: data.accentColor }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04)_0%,transparent_35%),radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.08),transparent_35%)]" />

        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] font-semibold mb-5"
              style={{ color: data.accentColor }}
            >
              <span className="w-7 h-px" style={{ backgroundColor: data.accentColor }} />
              {data.heroTag}
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-2xl">
              {data.headline}
            </h1>
            <p className="mt-6 text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
              {data.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <MagneticButton
                as="a"
                href="mailto:hello@bakersolution.com?subject=Free%20Demo%20Request"
                cursorText="Demo"
                cursorScale={1.9}
                className="px-7 py-3 rounded-md text-brand-dark font-bold text-sm tracking-wide transition-all duration-300"
                style={{ backgroundColor: data.accentColor }}
              >
                {data.ctaPrimary}
              </MagneticButton>

              <MagneticButton
                as="a"
                href="mailto:hello@bakersolution.com?subject=Book%20a%20Call"
                cursorText="Call"
                cursorScale={1.9}
                className="px-7 py-3 rounded-md border border-white/20 text-white font-semibold text-sm hover:border-white/40 transition-all duration-300"
              >
                {data.ctaSecondary}
              </MagneticButton>
            </div>

            <p className="mt-4 text-xs text-gray-400 uppercase tracking-[0.16em]">
              Target Audience: {data.audience}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
          >
            <img src={data.heroImage} alt={`${data.productName} dashboard`} className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 border-y border-white/5 bg-brand-navy/20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-white/10 bg-brand-dark/60 p-8">
            <SectionHeading
              centered={false}
              tag="Problem"
              title={data.problemTitle}
              subtitle=""
            />
            <ul className="space-y-3 text-gray-300">
              {data.problems.map((problem) => (
                <li key={problem} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: data.accentColor }} />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-brand-dark/60 p-8">
            <SectionHeading
              centered={false}
              tag="Solution"
              title={data.solutionTitle}
              subtitle=""
            />
            <ul className="space-y-3 text-gray-300">
              {data.solutionPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: data.accentColor }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Features"
            title="Everything You Need in One Platform"
            subtitle="Simple, practical features designed for daily operations."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.features.map((feature) => (
              <div key={feature} className="rounded-xl border border-white/10 bg-brand-navy/30 p-6">
                <p className="text-white font-semibold">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-brand-navy/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Benefits"
            title="Results That Matter to Your Business"
            subtitle="We focus on outcomes, not just features."
          />

          <div className="grid sm:grid-cols-2 gap-5">
            {data.benefits.map((benefit) => (
              <div key={benefit} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-gray-200">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Pricing"
            title="Choose the Right Package"
            subtitle="Transparent packages designed for every stage of growth."
          />

          <div className="grid lg:grid-cols-3 gap-6">
            {data.pricing.map((pack) => (
              <div
                key={pack.name}
                className={`rounded-2xl border p-7 ${pack.highlighted
                  ? 'border-brand-cyan/40 bg-gradient-to-b from-brand-cyan/10 to-brand-dark'
                  : 'border-white/10 bg-brand-navy/30'}`}
              >
                <p className="text-sm uppercase tracking-widest text-gray-300">{pack.name}</p>
                <p className="mt-2 text-3xl font-extrabold text-white">{pack.price}</p>
                <p className="mt-3 text-gray-400 text-sm">{pack.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-300">
                  {pack.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: data.accentColor }} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-brand-navy/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-brand-dark/60 p-7">
            <SectionHeading
              centered={false}
              tag="Offer"
              title="Start Risk-Free"
              subtitle=""
            />
            <ul className="space-y-3 text-gray-300">
              {data.offer.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: data.accentColor }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-brand-dark/60 p-7">
            <SectionHeading
              centered={false}
              tag="Testimonials"
              title="Trusted by Teams Like Yours"
              subtitle=""
            />
            <div className="space-y-4">
              {data.testimonials.map((t) => (
                <div key={t.name} className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="text-gray-200 text-sm leading-relaxed">"{t.quote}"</p>
                  <p className="mt-3 text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Social Proof"
            title="Inside the Product"
            subtitle="Real screenshots of the system in action."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {data.socialScreenshots.map((img, i) => (
              <div key={`${img}-${i}`} className="rounded-2xl border border-white/10 overflow-hidden">
                <img src={img} alt={`${data.productName} screenshot ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-gradient-to-br from-brand-navy to-brand-dark p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-20" style={{ backgroundColor: data.accentColor }} />

          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            {data.finalCtaTitle}
          </h2>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            {data.finalCtaSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <MagneticButton
              as="a"
              href="mailto:hello@bakersolution.com?subject=Get%20Started"
              cursorText="Start"
              cursorScale={1.9}
              className="px-7 py-3 rounded-md text-brand-dark font-bold text-sm tracking-wide"
              style={{ backgroundColor: data.accentColor }}
            >
              Get Started
            </MagneticButton>
            <MagneticButton
              as="a"
              href="mailto:hello@bakersolution.com?subject=Book%20Demo"
              cursorText="Demo"
              cursorScale={1.9}
              className="px-7 py-3 rounded-md border border-white/20 text-white font-semibold text-sm hover:border-white/40 transition-all duration-300"
            >
              Book Demo
            </MagneticButton>
            <Link to="/projects" className="w-full mt-2 text-xs uppercase tracking-[0.18em] text-gray-400 hover:text-white transition-colors">
              Back to projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
