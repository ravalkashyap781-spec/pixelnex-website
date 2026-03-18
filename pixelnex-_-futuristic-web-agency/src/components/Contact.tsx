import { motion } from 'motion/react';
import { MessageCircle, Send, Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
              Let's Build Your <br />
              <span className="text-brand-blue">Digital</span> Future
            </h2>
            <p className="text-lg text-white/50 mb-12 max-w-lg">
              Ready to take your business online? Contact us today for a free 
              consultation and let's discuss how we can help you grow.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-brand-blue/20 group-hover:bg-brand-blue/10 transition-all duration-300">
                  <Phone className="text-brand-blue" size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-bold mb-1">Call Us</p>
                  <p className="text-xl font-display font-bold">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-brand-purple/20 group-hover:bg-brand-purple/10 transition-all duration-300">
                  <Mail className="text-brand-purple" size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-bold mb-1">Email Us</p>
                  <p className="text-xl font-display font-bold">hello@pixelnex.agency</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-brand-blue/20 group-hover:bg-brand-blue/10 transition-all duration-300">
                  <MapPin className="text-brand-blue" size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-widest font-bold mb-1">Visit Us</p>
                  <p className="text-xl font-display font-bold">Silicon Valley, CA</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/10 to-brand-purple/10 rounded-3xl blur-3xl animate-pulse" />
            <div className="relative glass rounded-3xl p-8 md:p-12 border-white/10">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/60">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-brand-blue focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/60">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-brand-blue focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60">Service Interested In</label>
                  <select className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-brand-blue focus:outline-none transition-colors appearance-none">
                    <option className="bg-bg-dark">Website Design</option>
                    <option className="bg-bg-dark">Business Setup</option>
                    <option className="bg-bg-dark">Mobile Optimization</option>
                    <option className="bg-bg-dark">Speed Optimization</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60">Your Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-brand-blue focus:outline-none transition-colors"
                  />
                </div>

                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group">
                  Send Message
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
