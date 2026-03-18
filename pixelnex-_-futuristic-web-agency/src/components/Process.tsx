import { motion } from 'motion/react';
import { PhoneCall, PenTool, Rocket } from 'lucide-react';

const steps = [
  {
    title: 'Contact',
    description: 'We discuss your business goals and vision for your new website.',
    icon: PhoneCall,
    color: 'brand-blue',
  },
  {
    title: 'Design',
    description: 'Our expert designers create a high-end, custom layout for your brand.',
    icon: PenTool,
    color: 'brand-purple',
  },
  {
    title: 'Launch',
    description: 'We deploy your site and ensure everything is optimized for success.',
    icon: Rocket,
    color: 'brand-blue',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 relative overflow-hidden bg-bg-navy/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Our <span className="text-brand-purple">Streamlined</span> Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/50 max-w-2xl mx-auto"
          >
            We've perfected our workflow to deliver high-end results in record time.
          </motion.p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 hidden md:block -translate-y-1/2 z-0" />
          
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className={`w-24 h-24 rounded-full glass flex items-center justify-center mb-8 border-2 border-${step.color}/30 bg-bg-dark shadow-[0_0_30px_rgba(0,240,255,0.1)] group hover:scale-110 transition-transform duration-300`}>
                <step.icon className={`text-${step.color}`} size={36} />
                
                {/* Step Number */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-bg-dark font-bold flex items-center justify-center text-sm">
                  0{i + 1}
                </div>
              </div>

              <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed max-w-xs">
                {step.description}
              </p>

              {/* Glowing Connector (Desktop) */}
              {i < steps.length - 1 && (
                <div className="absolute top-1/2 -right-6 w-12 h-0.5 bg-gradient-to-r from-brand-blue to-brand-purple hidden md:block -translate-y-1/2 animate-pulse" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
