'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { TelegramLogo, ArrowDown } from '@phosphor-icons/react'

const floatingImages = [
  { src: '/images/hero-cup-berries.jpg', alt: 'Berry yogurt cup', className: 'w-48 md:w-64 rounded-3xl' },
  { src: '/images/hero-cup-matcha.jpg', alt: 'Matcha yogurt cup', className: 'w-40 md:w-56 rounded-3xl' },
  { src: '/images/hero-cup-mulberry.jpg', alt: 'Mulberry yogurt cup', className: 'w-44 md:w-60 rounded-3xl' },
]

function FloatingImage({ src, alt, className, delay, xOffset, yOffset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.85, rotate: -3 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      transition={{ delay, type: 'spring', stiffness: 70, damping: 18 }}
      className={`absolute ${xOffset} ${yOffset} hidden lg:block`}
    >
      <motion.img
        src={src}
        alt={alt}
        className={`${className} object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)]`}
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 4 + delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </motion.div>
  )
}

function MobileProductStrip() {
  const images = [
    { src: '/images/hero-cup-matcha.jpg', alt: 'Matcha yogurt', rotate: -4 },
    { src: '/images/hero-cup-berries.jpg', alt: 'Berry yogurt', rotate: 2 },
    { src: '/images/hero-cup-mulberry.jpg', alt: 'Mulberry yogurt', rotate: -3 },
  ]
  return (
    <motion.div
      className="flex items-center justify-center gap-3 lg:hidden mt-2 mb-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, type: 'spring', stiffness: 60, damping: 18 }}
    >
      {images.map((img, i) => (
        <motion.img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl object-cover shadow-[0_12px_24px_-8px_rgba(0,0,0,0.12)]"
          style={{ rotate: img.rotate }}
          animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
          transition={{
            duration: 3.5 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </motion.div>
  )
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
    >
      <span className="sr-only">Scroll down</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={18} className="text-charcoal-light-light" weight="bold" />
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -60])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Warm gradient background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-rose-light/60 via-cream to-cream"
        style={{ y: bgY }}
      />

      {/* Floating product images — desktop only */}
      <FloatingImage
        src={floatingImages[0].src}
        alt={floatingImages[0].alt}
        className={floatingImages[0].className}
        delay={0.6}
        xOffset="left-8 xl:left-16"
        yOffset="top-32"
      />
      <FloatingImage
        src={floatingImages[1].src}
        alt={floatingImages[1].alt}
        className={floatingImages[1].className}
        delay={0.8}
        xOffset="right-8 xl:right-20"
        yOffset="top-28"
      />
      <FloatingImage
        src={floatingImages[2].src}
        alt={floatingImages[2].alt}
        className={floatingImages[2].className}
        delay={1.0}
        xOffset="right-12 xl:right-24"
        yOffset="bottom-36"
      />

      {/* Center content */}
      <motion.div
        className="relative z-10 text-center px-5 sm:px-6 max-w-3xl mx-auto pt-20 pb-16 lg:pt-0 lg:pb-0"
        style={{ opacity: textOpacity, y: textY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 80, damping: 20 }}
          className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-rose-muted/30 rounded-full px-4 py-1.5 mb-5 sm:mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-rose animate-pulse" />
          <span className="text-xs font-medium text-charcoal-light tracking-wide">
            Handcrafted in Phnom Penh
          </span>
        </motion.div>

        <motion.h1
          className="text-[2rem] leading-[1.1] sm:text-5xl md:text-7xl font-bold tracking-tighter text-charcoal mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, type: 'spring', stiffness: 60, damping: 18 }}
        >
          Greek Yogurt,{' '}
          <span className="text-rose">Cold-Strained</span>{' '}
          to Perfection
        </motion.h1>

        <motion.p
          className="text-base sm:text-lg md:text-xl text-charcoal-light leading-relaxed max-w-xl mx-auto mb-6 sm:mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 60, damping: 18 }}
        >
          100% natural. Zero additives. 48 hours of slow cold extraction
          for the thickest, creamiest yogurt you have ever tasted.
        </motion.p>

        {/* Mobile product images — inline between text and CTAs */}
        <MobileProductStrip />

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, type: 'spring', stiffness: 60, damping: 18 }}
        >
          <motion.a
            href="https://h5.fbmpos.com/r/1633VUg5JMPsAXxw0mDe"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-charcoal text-white font-semibold w-full sm:w-auto px-10 py-3.5 sm:py-4 rounded-full text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            Order Now
          </motion.a>
          <motion.a
            href="https://t.me/Tep3MYogurt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 bg-white/70 backdrop-blur-sm border border-charcoal/10 text-charcoal font-semibold w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-full text-base"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <TelegramLogo size={20} weight="fill" />
            Message Us
          </motion.a>
        </motion.div>
      </motion.div>

      <ScrollIndicator />
    </section>
  )
}
