import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Owner, Glow Salon',
    image: 'https://i.pravatar.cc/150?u=sarah',
    review: 'PixelNex transformed our online presence. Our booking rate increased by 40% within the first month of launching the new site!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Founder, Iron Core Gym',
    image: 'https://i.pravatar.cc/150?u=michael',
    review: 'The team at PixelNex is incredible. They delivered a premium website in just 4 days. Highly recommended for any local business.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Manager, The Daily Grind',
    image: 'https://i.pravatar.cc/150?u=elena',
    review: 'Our new website is not only beautiful but also incredibly fast. Our customers love the new online ordering experience!',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            What Our <span className="text-brand-blue">Clients</span> Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/50 max-w-2xl mx-auto"
          >
            Don't just take our word for it. Here's what business owners like you 
            have to say about working with PixelNex.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-3xl glass glass-hover group"
            >
              <div className="absolute top-6 right-8 text-white/5 group-hover:text-brand-blue/10 transition-colors">
                <Quote size={60} />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-blue/20">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-display font-bold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-brand-blue fill-brand-blue" />
                ))}
              </div>

              <p className="text-white/60 leading-relaxed italic">
                "{testimonial.review}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
