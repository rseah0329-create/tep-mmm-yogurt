'use client'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Leaf, Drop, HandHeart } from '@phosphor-icons/react'

const values = [
  {
    icon: Leaf,
    title: '100% Natural',
    desc: 'Zero additives, zero preservatives. Just pure milk and live cultures.',
  },
  {
    icon: Drop,
    title: 'Cold-Strained 48h',
    desc: '48 hours of low-temperature extraction for unmatched density and flavor.',
  },
  {
    icon: HandHeart,
    title: 'Handcrafted daily',
    desc: 'Every batch is made by hand with premium raw milk sourced locally.',
  },
]

export default function About() {
  const ref = useRef(null)

  return (
    <section id="about" className="py-28 md:py-40 px-6 md:px-12" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center mb-24">
          {/* Image side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 18 }}
          >
            <div className="relative overflow-hidden rounded-[2rem]">
              <motion.img
                src="/images/scoop-texture.jpg"
                alt="Thick Greek yogurt being scooped, showing dense creamy texture"
                className="w-full aspect-[4/5] object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
              />
            </div>
            {/* Floating badge */}
            <motion.div
              className="absolute bottom-6 right-6 md:bottom-10 md:right-10 bg-white rounded-2xl shadow-[0_12px_32px_-8px_rgba(107,101,96,0.12)] px-6 py-5"
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 100, damping: 15 }}
            >
              <p className="text-[10px] text-warm-gray-light font-medium tracking-wider">Since</p>
              <p className="text-2xl font-bold text-charcoal tracking-tight">2025</p>
              <p className="text-xs text-warm-gray">Phnom Penh</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.1 }}
          >
            <span className="text-xs font-semibold text-rose tracking-widest mb-3 block">
              Our story
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight text-charcoal mb-6">
              Real yogurt takes time.{' '}
              <span className="text-warm-gray">We give it 48 hours.</span>
            </h2>
            <p className="text-charcoal-light text-base md:text-lg leading-relaxed max-w-[55ch] mb-4">
              Tep Mmm Yogurt was born from a simple belief: the best things
              are worth waiting for. Our Greek yogurt is slowly fermented for
              8 hours, then cold-strained at low temperature for a full
              48 hours until it reaches a thick, velvety texture no shortcut
              can replicate.
            </p>
            <p className="text-charcoal-light text-base md:text-lg leading-relaxed max-w-[55ch]">
              We use premium raw milk with a protein content above 3.2% and
              fat above 3.6%, combined with active probiotics. Nothing else
              goes in. No thickeners, no stabilizers, no added sugar. Just
              pure, honest yogurt made fresh every day in the heart of BKK1,
              Phnom Penh.
            </p>
          </motion.div>
        </div>

        {/* Value highlights — zig-zag layout instead of 3 equal cards */}
        <div className="space-y-0">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className={`flex items-start gap-5 py-7 border-t border-cream-dark ${
                i === values.length - 1 ? 'border-b' : ''
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                delay: i * 0.08,
                type: 'spring',
                stiffness: 80,
                damping: 18,
              }}
            >
              <motion.div
                className="w-11 h-11 rounded-xl bg-rose-light flex items-center justify-center shrink-0"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                <v.icon size={22} className="text-rose" weight="duotone" />
              </motion.div>
              <div>
                <h3 className="text-base font-semibold text-charcoal mb-1 tracking-tight">{v.title}</h3>
                <p className="text-sm text-charcoal-light leading-relaxed max-w-[45ch]">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
