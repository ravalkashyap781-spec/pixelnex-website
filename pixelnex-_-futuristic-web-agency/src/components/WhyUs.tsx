import { motion } from 'motion/react';
import { CheckCircle2, Zap, DollarSign, Target } from 'lucide-react';

const reasons = [
  {
    title: 'Modern UI that converts',
    description: 'We focus on aesthetics that drive user action and business growth.',
    icon: Target,
  },
  {
    title: 'Fast delivery (2–5 days)',
    description: 'Get your business online in record time without compromising quality.',
    icon: Zap,
  },
  {
    title: 'Affordable for local businesses',
    description: 'Premium quality at a price that makes sense for your bottom line.',
    icon: DollarSign,
  },
  {
    title: 'Designed to bring real customers',
    description: 'Every pixel is optimized for conversion and customer acquisition.',
    icon: CheckCircle2,
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-bg-navy/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
              Why Choose <br />
              <span className="text-brand-purple">PixelNex</span> for Your Business?
            </h2>
            <p className="text-lg text-white/50 mb-12 max-w-lg">
              We understand the local market and what it takes to stand out. 
              Our process is streamlined to get you results, fast.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-purple/10 flex items-center justify-center border border-brand-purple/20">
                    <reason.icon className="text-brand-purple" size={24} />
                  </div>
                  <h3 className="text-xl font-display font-bold">{reason.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 to-brand-purple/20 rounded-3xl blur-3xl animate-pulse" />
            <div className="relative glass rounded-3xl p-8 border-white/10 overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue to-brand-purple" />
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-xs font-mono text-white/30">pixelnex.agency</div>
              </div>
              
              <div className="space-y-6">
                <div className="h-8 w-3/4 bg-white/5 rounded-lg animate-pulse" />
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-24 bg-brand-blue/10 rounded-xl border border-brand-blue/20 animate-pulse" />
                  <div className="h-24 bg-brand-purple/10 rounded-xl border border-brand-purple/20 animate-pulse delay-150" />
                  <div className="h-24 bg-white/5 rounded-xl animate-pulse delay-300" />
                </div>
                <div className="h-32 w-full bg-white/5 rounded-xl animate-pulse delay-500" />
                <div className="flex justify-center">
                  <div className="h-10 w-32 bg-gradient-to-r from-brand-blue to-brand-purple rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
