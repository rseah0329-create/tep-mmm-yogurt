'use client'
import { motion } from 'framer-motion'
import { FacebookLogo, TelegramLogo, WhatsappLogo } from '@phosphor-icons/react'

export default function Footer() {
  return (
    <footer className="bg-cream-dark border-t border-warm-gray-light/15 py-10 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <img
              src="/images/logo.jpg"
              alt="Tep Mmm Yogurt logo"
              className="w-7 h-7 rounded-full"
            />
            <span className="text-sm font-medium text-warm-gray">
              Tep Mmm Yogurt &middot; Phnom Penh, Cambodia
            </span>
          </motion.div>

          <div className="flex items-center gap-3">
            {[
              { icon: FacebookLogo, href: 'https://facebook.com/yogurtoasis2025', label: 'Facebook' },
              { icon: TelegramLogo, href: 'https://t.me/Tep3MYogurt', label: 'Telegram' },
              { icon: WhatsappLogo, href: 'https://api.whatsapp.com/send?phone=85599999336', label: 'WhatsApp' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-charcoal/5 flex items-center justify-center text-warm-gray hover:text-charcoal hover:bg-charcoal/10 transition-colors"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                aria-label={label}
              >
                <Icon size={16} weight="fill" />
              </motion.a>
            ))}
          </div>

          <p className="text-xs text-warm-gray-light">
            No additives. 100% natural. Handcrafted.
          </p>
        </div>
      </div>
    </footer>
  )
}
