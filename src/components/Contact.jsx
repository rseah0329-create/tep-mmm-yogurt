'use client'
import { motion } from 'framer-motion'
import { TelegramLogo, WhatsappLogo, EnvelopeSimple, MapPin, Clock } from '@phosphor-icons/react'

const contactMethods = [
  {
    icon: TelegramLogo,
    label: 'Telegram',
    value: '@Tep3MYogurt',
    href: 'https://t.me/Tep3MYogurt',
    accent: true,
  },
  {
    icon: WhatsappLogo,
    label: 'WhatsApp',
    value: '+855 99 999 336',
    href: 'https://api.whatsapp.com/send?phone=85599999336',
  },
  {
    icon: EnvelopeSimple,
    label: 'Email',
    value: 'tmmmyogurt@gmail.com',
    href: 'mailto:tmmmyogurt@gmail.com',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-28 md:py-40 px-6 md:px-12 bg-cream-dark relative overflow-hidden">
      {/* Subtle warm background tint instead of jarring dark jump */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream-dark via-cream-dark to-cream-dark/80" />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        >
          <span className="text-xs font-semibold text-rose tracking-widest mb-3 block">
            Get in touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight text-charcoal mb-4">
            Ready to taste{' '}
            <span className="text-rose">the difference?</span>
          </h2>
          <p className="text-charcoal-light text-base md:text-lg leading-relaxed max-w-[55ch] mx-auto">
            Order through Telegram for the fastest response. We offer
            delivery, dine-in, and online booking across Phnom Penh.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          {/* Left: Location + CTA */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 60, damping: 18, delay: 0.1 }}
          >
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <motion.a
                href="https://h5.fbmpos.com/r/1633VUg5JMPsAXxw0mDe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-charcoal text-white font-semibold px-10 py-4 rounded-full text-base"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                Order Online
              </motion.a>
              <motion.a
                href="https://t.me/Tep3MYogurt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white/60 border border-charcoal/10 text-charcoal font-semibold px-8 py-4 rounded-full text-base"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              >
                <TelegramLogo size={20} weight="fill" />
                Message on Telegram
              </motion.a>
            </div>

            {/* Location details */}
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-warm-gray-light shrink-0 mt-0.5" weight="fill" />
                <div>
                  <p className="text-sm font-medium text-charcoal">BKK 1, No. 7D Street 278</p>
                  <p className="text-sm text-warm-gray">Phnom Penh, Cambodia 120000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-warm-gray-light shrink-0 mt-0.5" weight="fill" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Delivery, dine-in, online booking</p>
                  <p className="text-sm text-warm-gray">Contact us for current hours</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {contactMethods.map(({ icon: Icon, label, value, href, accent }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-4 p-5 rounded-2xl border transition-colors ${
                  accent
                    ? 'bg-rose-light/60 border-rose-muted/30 hover:bg-rose-light'
                    : 'bg-white/60 border-cream/80 hover:bg-white'
                }`}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 18 } },
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  accent ? 'bg-rose/10' : 'bg-cream-dark'
                }`}>
                  <Icon
                    size={20}
                    className={accent ? 'text-rose' : 'text-warm-gray group-hover:text-charcoal transition-colors'}
                    weight="fill"
                  />
                </div>
                <div>
                  <p className="text-[11px] text-warm-gray-light font-medium tracking-wider mb-0.5">{label}</p>
                  <p className={`text-sm font-semibold ${accent ? 'text-rose-deep' : 'text-charcoal'}`}>{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
