import { motion } from 'motion/react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Iron Core Gym',
    category: 'Fitness & Wellness',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    description: 'High-performance website for a local premium gym with class booking and membership management.',
  },
  {
    title: 'Luxe Salon & Spa',
    category: 'Beauty & Lifestyle',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop',
    description: 'Elegant, mobile-first booking experience for a high-end salon, focusing on visual appeal and ease of use.',
  },
  {
    title: 'The Daily Grind Cafe',
    category: 'Food & Beverage',
    image: 'https://images.unsplash.com/photo-1501339819358-ee5969a2f242?q=80&w=1000&auto=format&fit=crop',
    description: 'Vibrant, high-converting website for a local cafe with online ordering and loyalty program integration.',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              Our <span className="text-brand-blue">Success</span> Stories
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/50"
            >
              We take pride in every project we deliver. Here are some of our 
              recent works that helped local businesses thrive online.
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center gap-2 text-brand-blue font-bold text-lg hover:text-white transition-colors"
          >
            View All Projects
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass border-white/10 mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                
                <div className="absolute top-6 right-6">
                  <button className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-brand-blue hover:text-bg-dark transition-all duration-300">
                    <ExternalLink size={20} />
                  </button>
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-blue/20 text-brand-blue text-xs font-bold uppercase tracking-widest mb-3 border border-brand-blue/30">
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-display font-bold text-white mb-2">
                    {project.title}
                  </h3>
                </div>
              </div>
              <p className="text-white/50 leading-relaxed px-2">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
