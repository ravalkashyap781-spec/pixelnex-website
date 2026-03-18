import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-12 md:p-20 rounded-[40px] overflow-hidden text-center glass border-brand-blue/20"
        >
          {/* Background Glows */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-blue/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-purple/20 rounded-full blur-[100px] animate-pulse delay-1000" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-display font-bold mb-8 leading-tight"
          >
            Ready to Take Your <br />
            <span className="text-brand-blue">Business</span> Online?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 mb-12 max-w-2xl mx-auto"
          >
            Join dozens of local businesses that have transformed their digital 
            presence with PixelNex. Let's build something extraordinary together.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="px-10 py-5 rounded-full bg-white text-bg-dark font-bold text-xl hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all duration-300 flex items-center gap-3 mx-auto group"
          >
            <MessageCircle size={24} className="text-brand-blue" />
            Chat on WhatsApp
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
