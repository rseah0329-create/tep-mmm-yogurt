'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Source Premium Milk',
    desc: 'We select raw milk with fat content above 3.6% and protein above 3.2% from trusted local suppliers.',
    detail: 'Quality in, quality out',
  },
  {
    number: '02',
    title: 'Pasteurize Gently',
    desc: 'Low-temperature pasteurization preserves natural enzymes and nutrients while ensuring safety.',
    detail: 'Precision temperature control',
  },
  {
    number: '03',
    title: 'Slow Ferment for 8 Hours',
    desc: 'Active probiotic cultures transform milk into yogurt over 8 patient hours of slow fermentation.',
    detail: 'No rushing the biology',
  },
  {
    number: '04',
    title: 'Cold-Strain for 48 Hours',
    desc: 'The yogurt is slowly strained at low temperature for 2 full days, removing excess whey until ultra-thick.',
    detail: 'The secret to density',
  },
]

function StepCard({ step, index }) {
  return (
    <motion.div
      className="relative grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-start"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        delay: index * 0.1,
        type: 'spring',
        stiffness: 70,
        damping: 18,
      }}
    >
      {/* Number + line */}
      <div className="flex md:flex-col items-center gap-4">
        <motion.div
          className="w-14 h-14 rounded-2xl bg-charcoal text-white flex items-center justify-center font-bold text-lg tracking-tight shrink-0"
          whileInView={{ scale: [0.8, 1.05, 1] }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
        >
          {step.number}
        </motion.div>
        {index < steps.length - 1 && (
          <motion.div
            className="hidden md:block w-[2px] bg-cream-dark flex-1 min-h-[60px]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
            style={{ originY: 0 }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-12 md:pb-16">
        <p className="text-[10px] font-semibold text-rose uppercase tracking-[0.2em] mb-2">
          {step.detail}
        </p>
        <h3 className="text-xl md:text-2xl font-bold text-charcoal tracking-tight mb-3">
          {step.title}
        </h3>
        <p className="text-charcoal-light text-base leading-relaxed max-w-[50ch]">
          {step.desc}
        </p>
      </div>
    </motion.div>
  )
}

export default function Process() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80])

  return (
    <section id="process" ref={sectionRef} className="py-28 md:py-40 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        >
          <span className="text-xs font-semibold text-rose uppercase tracking-widest mb-4 block">
            Our process
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-charcoal mb-4">
            From milk to masterpiece
          </h2>
          <p className="text-charcoal-light text-lg max-w-[50ch] mx-auto">
            Four deliberate steps. No shortcuts. The result speaks for itself.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Steps */}
          <div>
            {steps.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </div>

          {/* Parallax image */}
          <motion.div
            className="hidden lg:block sticky top-32"
            style={{ y: imageY }}
          >
            <div className="overflow-hidden rounded-[2rem]">
              <motion.img
                src="/images/process-straining.jpg"
                alt="48-hour cold straining process comparison"
                className="w-full aspect-[9/16] object-contain bg-cream-dark"
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs text-charcoal-light-light">
                12h vs 24h vs 48h — the difference is visible
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
