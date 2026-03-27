'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const categories = [
  { key: 'greek', label: 'Greek Yogurt' },
  { key: 'bowls', label: 'Yogurt Bowls' },
  { key: 'drinks', label: 'Purple Rice Milk' },
  { key: 'cans', label: 'Yogurt Can' },
]

const products = {
  greek: [
    { name: 'Original', size: '100g', price: '$2.00', image: '/images/scoop-texture.jpg' },
    { name: 'Strawberry', size: '100g', price: '$2.06', originalPrice: '$2.75', image: '/images/product-strawberry-cup.jpg' },
    { name: 'Blueberry', size: '100g', price: '$2.06', originalPrice: '$2.75', image: '/images/product-blueberry.jpg' },
    { name: 'Matcha Oreo', size: '160g', price: '$3.96', originalPrice: '$4.50', image: '/images/hero-cup-matcha.jpg' },
    { name: 'Mulberry', size: '160g', price: '$4.25', image: '/images/hero-cup-mulberry.jpg' },
    { name: 'White Peach Jasmine', size: '160g', price: '$4.25', image: '/images/hero-cup-berries.jpg' },
    { name: 'Mango', size: '160g', price: '$3.74', originalPrice: '$4.25', image: '/images/product-mango-cup.jpg' },
    { name: 'Pineapple', size: '160g', price: '$3.74', image: '/images/product-original-160.jpg' },
  ],
  bowls: [
    { name: 'Strawberry Bowl', size: 'Regular', price: '$5.50', image: '/images/bowl-strawberry.jpg' },
    { name: 'Mango Bowl', size: 'Regular', price: '$5.50', image: '/images/bowl-mango.jpg' },
    { name: 'Mixed Fruit Bowl', size: 'Regular', price: '$5.50', image: '/images/bowl-fruit.jpg' },
    { name: 'Watermelon Bowl', size: 'Regular', price: '$5.50', image: '/images/product-watermelon-bowl.jpg' },
  ],
  drinks: [
    { name: 'Mango Purple Rice', size: 'Regular', price: '$4.00', image: '/images/cover-photo.jpg' },
    { name: 'Strawberry Purple Rice', size: 'Regular', price: '$4.00', image: '/images/hero-cup-berries.jpg' },
    { name: 'Blueberry Purple Rice', size: 'Regular', price: '$4.00', image: '/images/product-blueberry.jpg' },
    { name: 'Oreo Purple Rice', size: 'Regular', price: '$4.00', image: '/images/hero-cup-matcha.jpg' },
  ],
  cans: [
    { name: 'Yogurt Can (Mango)', size: 'Can', price: '$3.50', image: '/images/yogurt-can.jpg' },
  ],
}

function ProductCard({ product, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        delay: index * 0.05,
        type: 'spring',
        stiffness: 100,
        damping: 20,
      }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl mb-3 bg-cream-dark">
        <motion.img
          src={product.image}
          alt={`${product.name} yogurt`}
          className="w-full aspect-[4/5] object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <span className="text-sm font-semibold text-charcoal">{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-warm-gray-light line-through ml-1.5">{product.originalPrice}</span>
          )}
        </div>
      </div>
      <h3 className="text-sm font-semibold text-charcoal tracking-tight">{product.name}</h3>
      <p className="text-xs text-warm-gray">{product.size}</p>
    </motion.div>
  )
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('greek')

  return (
    <section id="products" className="py-28 md:py-40 px-6 md:px-12 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 60, damping: 18 }}
        >
          <span className="text-xs font-semibold text-rose tracking-widest mb-3 block">
            Our menu
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-charcoal">
            Pick your flavor
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 80, damping: 18 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.key
                  ? 'text-white'
                  : 'text-warm-gray hover:text-charcoal bg-cream'
              }`}
            >
              {activeCategory === cat.key && (
                <motion.span
                  layoutId="activeTab"
                  className="absolute inset-0 bg-charcoal rounded-full"
                  transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {products[activeCategory]?.map((product, i) => (
              <ProductCard key={`${activeCategory}-${product.name}`} product={product} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
