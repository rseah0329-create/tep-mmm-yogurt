'use client'
import { motion } from 'framer-motion'
import { Barbell, Flame, Bone, Heartbeat, Timer, ShieldCheck } from '@phosphor-icons/react'

const benefits = [
  { icon: Barbell, title: 'High Protein', desc: 'Packed with muscle-building protein and casein for sustained release.' },
  { icon: Flame, title: 'Supports Fat Loss', desc: 'Low-calorie and filling. The perfect guilt-free snack.' },
  { icon: Bone, title: 'Rich in Calcium', desc: 'A natural source of calcium for strong bones and teeth.' },
  { icon: Heartbeat, title: 'Gut-Friendly Probiotics', desc: 'Live active cultures that support digestive health.' },
  { icon: Timer, title: 'Post-Workout Fuel', desc: 'Quick protein hit after training. No blender required.' },
  { icon: ShieldCheck, title: 'Zero Additives', desc: 'Nothing artificial. No thickeners, no sweeteners, no shortcuts.' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 18 },
  },
}

export default function Benefits() {
  return (
    <section id="benefits" className="py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          {/* Sticky header side */}
          <motion.div
            className="md:sticky md:top-32"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 18 }}
          >
            <span className="text-xs font-semibold text-rose uppercase tracking-widest mb-4 block">
              Why Greek yogurt
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight text-charcoal mb-6">
              Nutrient-dense.{' '}
              <span className="text-charcoal-light">Naturally.</span>
            </h2>
            <p className="text-charcoal-light text-base md:text-lg leading-relaxed max-w-[50ch]">
              Our 48-hour cold-straining process removes excess whey, concentrating
              protein, calcium, and probiotics into every spoonful. No artificial
              enrichment needed.
            </p>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
              {[
                { value: '3.6%+', label: 'Milk Fat' },
                { value: '3.2%+', label: 'Protein' },
                { value: '48h', label: 'Cold-Strained' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 80, damping: 18 }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-charcoal tracking-tight">{stat.value}</p>
                  <p className="text-xs text-charcoal-light-light font-medium uppercase tracking-wider mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits list */}
          <motion.div
            className="grid grid-cols-1 gap-0 divide-y divide-cream-dark"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {benefits.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={itemVariants}
                className="group flex items-start gap-5 py-6"
              >
                <motion.div
                  className="w-11 h-11 rounded-xl bg-cream-dark flex items-center justify-center shrink-0 group-hover:bg-rose-light transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <Icon size={22} className="text-charcoal-light group-hover:text-rose transition-colors" weight="duotone" />
                </motion.div>
                <div>
                  <h3 className="text-base font-semibold text-charcoal mb-1 tracking-tight">{title}</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
