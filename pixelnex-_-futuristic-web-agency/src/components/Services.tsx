import { motion } from 'motion/react';
import { Layout, Globe, Smartphone, Zap } from 'lucide-react';

const services = [
  {
    title: 'Website Design',
    description: 'Bespoke, high-end designs that reflect your brand identity and captivate your audience.',
    icon: Layout,
    color: 'brand-blue',
  },
  {
    title: 'Business Setup',
    description: 'Complete digital infrastructure setup, from domain to hosting and professional email.',
    icon: Globe,
    color: 'brand-purple',
  },
  {
    title: 'Mobile Optimization',
    description: 'Flawless performance across all devices, ensuring your customers can find you anywhere.',
    icon: Smartphone,
    color: 'brand-blue',
  },
  {
    title: 'Speed Optimization',
    description: 'Lightning-fast load times to keep your bounce rate low and your conversion rate high.',
    icon: Zap,
    color: 'brand-purple',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Our <span className="text-brand-blue">Premium</span> Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/50 max-w-2xl mx-auto"
          >
            We don't just build websites; we build digital experiences that 
            elevate your business to the next level.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-3xl glass glass-hover overflow-hidden"
            >
              {/* Card Glow */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 bg-${service.color}/10 rounded-full blur-[60px] group-hover:bg-${service.color}/20 transition-all duration-500`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-${service.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-${service.color}/20`}>
                <service.icon className={`text-${service.color}`} size={28} />
              </div>

              <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-white/50 leading-relaxed">
                {service.description}
              </p>

              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-${service.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
