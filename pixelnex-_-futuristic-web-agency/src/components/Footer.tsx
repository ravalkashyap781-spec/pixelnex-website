import { motion } from 'motion/react';
import { Github, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-lg rotate-45" />
              <div className="absolute inset-0.5 bg-bg-dark rounded-lg rotate-45" />
              <div className="relative z-10 w-3 h-3 bg-gradient-to-tr from-brand-blue to-brand-purple rounded-sm" />
            </div>
            <span className="text-xl font-display font-bold tracking-tighter">
              Pixel<span className="text-brand-blue">Nex</span>
            </span>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Cookie Policy</a>
          </div>

          <div className="flex items-center gap-4">
            {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/40 hover:text-brand-blue hover:border-brand-blue/50 transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="text-center text-sm text-white/20">
          © {new Date().getFullYear()} PixelNex Digital Agency. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
