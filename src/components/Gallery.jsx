'use client'
import { motion } from 'framer-motion'

const images = [
  { src: '/images/bowl-strawberry.jpg', alt: 'Strawberry Greek yogurt bowl with fresh berries and pistachios' },
  { src: '/images/hero-cup-matcha.jpg', alt: 'Matcha Oreo yogurt cup' },
  { src: '/images/flavors-grid.jpg', alt: 'Eight colorful yogurt flavors from above' },
  { src: '/images/lifestyle-cafe.jpg', alt: 'Yogurt bowl served in a warm cafe setting' },
  { src: '/images/fruit-boxes.jpg', alt: 'Fresh fruit toppings for yogurt bowls' },
  { src: '/images/yogurt-can.jpg', alt: 'Bottled Yogurt Can drink with mango' },
  { src: '/images/bowl-mango.jpg', alt: 'Mango Greek yogurt bowl with kiwi and star fruit' },
  { src: '/images/flavors-cups-dark.jpg', alt: 'Assorted yogurt cup flavors with spoons' },
  { src: '/images/scoop-texture.jpg', alt: 'Thick Greek yogurt texture being scooped' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        >
          <span className="text-xs font-semibold text-rose tracking-widest mb-3 block">
            Gallery
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-charcoal">
            Made with care, served with joy
          </h2>
        </motion.div>

        {/* Row 1: 2 + 1 */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-3 md:gap-4 mb-3 md:mb-4">
          <GalleryImage img={images[0]} index={0} aspect="aspect-[4/3]" />
          <GalleryImage img={images[1]} index={1} aspect="aspect-[3/4]" />
        </div>

        {/* Row 2: 3 equal */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-3 md:mb-4">
          <GalleryImage img={images[2]} index={2} aspect="aspect-square" />
          <GalleryImage img={images[3]} index={3} aspect="aspect-square" />
          <GalleryImage img={images[4]} index={4} aspect="aspect-square" className="col-span-2 md:col-span-1" />
        </div>

        {/* Row 3: 1 + 2 */}
        <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-3 md:gap-4 mb-3 md:mb-4">
          <GalleryImage img={images[5]} index={5} aspect="aspect-[3/4]" />
          <GalleryImage img={images[6]} index={6} aspect="aspect-[4/3]" />
        </div>

        {/* Row 4: 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <GalleryImage img={images[7]} index={7} aspect="aspect-[16/10]" />
          <GalleryImage img={images[8]} index={8} aspect="aspect-[16/10]" />
        </div>
      </div>
    </section>
  )
}

function GalleryImage({ img, index, aspect, className = '' }) {
  return (
    <motion.div
      className={`overflow-hidden rounded-2xl ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        delay: index * 0.05,
        type: 'spring',
        stiffness: 90,
        damping: 20,
      }}
    >
      <motion.img
        src={img.src}
        alt={img.alt}
        className={`w-full ${aspect} object-cover`}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  )
}
