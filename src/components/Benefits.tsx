import { motion } from 'motion/react';
import { Calendar, Gift, Sparkles } from 'lucide-react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

const benefits = [
  {
    icon: Calendar,
    title: 'Unlimited Access to All Events',
    description: 'Attend every yoga session, music performance, and wellness workshop without restrictions.',
    gradient: 'from-cyan-400 to-blue-500',
    glowColor: 'cyan-400/20'
  },
  {
    icon: Gift,
    title: 'Member-only Discounts',
    description: 'Enjoy exclusive savings on premium merchandise, partner services, and special experiences.',
    gradient: 'from-amber-400 to-orange-500',
    glowColor: 'amber-400/20'
  },
  {
    icon: Sparkles,
    title: 'Personalized Recommendations',
    description: 'Get AI-powered suggestions tailored to your interests, goals, and lifestyle preferences.',
    gradient: 'from-pink-400 to-purple-500',
    glowColor: 'pink-400/20'
  }
];

function BenefitCard({ benefit, index }: { benefit: typeof benefits[0], index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const Icon = benefit.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative"
    >
      {/* Glow Effect on Hover */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${benefit.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
      
      {/* Card */}
      <div className="relative h-full p-8 rounded-3xl bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105">
        {/* Icon Container */}
        <motion.div
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
          className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${benefit.gradient} mb-6`}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        {/* Title */}
        <h3 className="mb-4 text-white" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
          {benefit.title}
        </h3>

        {/* Description */}
        <p className="text-purple-200/80 dark:text-purple-200/80" style={{ lineHeight: 1.6 }}>
          {benefit.description}
        </p>

        {/* Decorative Corner */}
        <div className={`absolute top-4 right-4 w-20 h-20 bg-gradient-to-br ${benefit.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
      </div>
    </motion.div>
  );
}

export function Benefits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-transparent via-indigo-950/50 to-transparent">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(236,72,153,0.1),transparent_50%)]" />

      <div ref={ref} className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 mb-4">
            <span className="text-purple-300" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
              PREMIUM BENEFITS
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-4 bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
            Why Go Premium?
          </h2>
          <p className="text-xl text-purple-200/70 max-w-2xl mx-auto" style={{ lineHeight: 1.6 }}>
            Unlock a world of exclusive benefits designed to elevate your lifestyle
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-purple-200/80 mb-6" style={{ fontSize: '1.125rem' }}>
            Ready to transform your lifestyle?
          </p>
          <button className="group px-10 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95">
            <span className="text-white" style={{ fontWeight: 600 }}>
              View All Benefits
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
