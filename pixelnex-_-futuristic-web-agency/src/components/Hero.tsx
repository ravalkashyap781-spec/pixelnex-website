import { motion } from 'motion/react';
import { ChevronRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-white/10 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-brand-blue animate-ping" />
          <span className="text-xs font-bold tracking-widest uppercase text-white/60">
            Next-Gen Digital Solutions
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-8"
        >
          We Build Websites That <br />
          <span className="bg-gradient-to-r from-brand-blue via-brand-purple to-brand-blue bg-[length:200%_auto] animate-gradient text-transparent bg-clip-text">
            Bring You Customers
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12 leading-relaxed"
        >
          PixelNex helps local businesses dominate online with modern, 
          high-converting websites that look expensive but drive real results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-8 py-4 rounded-full bg-white text-bg-dark font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center gap-2">
            Get Your Website
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 rounded-full glass text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-blue/20 flex items-center justify-center">
              <Play size={16} className="text-brand-blue fill-brand-blue" />
            </div>
            View Demo
          </button>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-20 -right-20 hidden lg:block"
        >
          <div className="w-64 h-64 glass rounded-3xl rotate-12 flex items-center justify-center border-brand-blue/20">
             <div className="w-48 h-32 bg-brand-blue/10 rounded-xl border border-brand-blue/30" />
          </div>
        </motion.div>

        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-20 -left-20 hidden lg:block"
        >
          <div className="w-48 h-48 glass rounded-full -rotate-12 flex items-center justify-center border-brand-purple/20">
             <div className="w-24 h-24 bg-brand-purple/10 rounded-full border border-brand-purple/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
