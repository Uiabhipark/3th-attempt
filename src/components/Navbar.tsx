import React from 'react';
import { motion } from 'motion/react';
import { Search, Menu, MessageCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass"
    >
      <div className="flex items-center gap-8">
        <a href="/" className="text-xl font-bold tracking-tight italic">GlowDent</a>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
          <a href="#services" className="hover:text-black transition-colors">Services</a>
          <a href="#gallery" className="hover:text-black transition-colors">Gallery</a>
          <a href="#testimonials" className="hover:text-black transition-colors">Testimonials</a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Search size={20} />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors md:hidden">
          <Menu size={20} />
        </button>
        <a 
          href="https://wa.me/9783539764"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-sm font-bold rounded-full hover:bg-[#20ba5a] transition-all group shadow-lg shadow-green-500/20"
        >
          <MessageCircle size={18} className="fill-white/20" />
          Free Consultation
        </a>
      </div>
    </motion.nav>
  );
};
