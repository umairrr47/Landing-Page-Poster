import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Banner() {
  return (
    <section className="relative w-full max-w-[1920px] mx-auto h-[600px] overflow-hidden rounded-3xl my-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/95 via-purple-900/80 to-transparent z-10" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1657969391422-56fc99d247aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwbGlmZXN0eWxlfGVufDF8fHx8MTc2MTM4Mzc1Nnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Lifestyle experiences"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-10 right-40 w-80 h-80 bg-gradient-to-br from-cyan-400/40 to-blue-500/40 rounded-full blur-3xl z-0"
      />

      {/* Content Container */}
      <div className="relative z-20 h-full flex items-center px-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <div className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
              <span className="text-amber-300" style={{ fontSize: '0.875rem', fontWeight: 600, letterSpacing: '0.05em' }}>
                ✨ LIMITED TIME OFFER
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 text-white leading-tight"
            style={{ fontSize: '3.5rem', fontWeight: 700 }}
          >
            Get More From Every Experience —{' '}
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-pink-400 bg-clip-text text-transparent">
              Annual Subscription Now Live!
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-purple-100/90 mb-8 max-w-2xl"
            style={{ fontSize: '1.25rem', lineHeight: 1.6 }}
          >
            Transform your daily routine with unlimited access to yoga classes, live music events, and personalized wellness coaching.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <button className="group px-10 py-5 rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 hover:from-amber-300 hover:via-orange-400 hover:to-pink-400 transition-all duration-300 shadow-2xl hover:shadow-amber-500/50 hover:scale-105 active:scale-95">
              <span className="flex items-center gap-3 text-white" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                Subscribe Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </motion.div>

          {/* Price Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 flex items-center gap-4"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-white/50 line-through" style={{ fontSize: '1.25rem' }}>
                $299
              </span>
              <span className="text-white" style={{ fontSize: '2rem', fontWeight: 700 }}>
                $199
              </span>
              <span className="text-purple-200/70">/year</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-green-500/20 border border-green-400/30">
              <span className="text-green-300" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                Save 33%
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-tl from-purple-500/20 to-transparent rounded-tl-full blur-3xl" />
    </section>
  );
}
