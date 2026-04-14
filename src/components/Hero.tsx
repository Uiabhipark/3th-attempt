import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 pt-24 pb-12 overflow-hidden">
      <div className="flex-1 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[1.1] md:leading-[0.9] mb-8">
            Caring for Your <br className="hidden sm:block" />
            <span className="italic font-normal">Smile</span>, One Visit <br className="hidden sm:block" />
            at a Time.
          </h1>
          <p className="text-lg text-gray-500 max-w-md mb-10 leading-relaxed">
            Your smile is more than just an expression, it's a reflection of your 
            confidence, health, and happiness. Experience dental care redefined.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="https://wa.me/9783539764"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-[#25D366] text-white rounded-full font-bold flex items-center gap-3 group relative overflow-hidden shadow-xl shadow-green-500/20"
            >
              <MessageCircle size={24} className="fill-white/20" />
              <span className="relative z-10">Free Consultation on WhatsApp</span>
              <ArrowUpRight size={20} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-12 md:mt-20 flex flex-wrap items-center gap-6 md:gap-12 opacity-30 grayscale"
        >
          <span className="text-xl font-bold italic">Basecamp</span>
          <span className="text-xl font-bold italic">DocuSign</span>
          <span className="text-xl font-bold italic">hopin</span>
          <span className="text-xl font-bold italic">attentive</span>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 relative mt-12 md:mt-0"
      >
        <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] md:aspect-square group">
          <img 
            src="https://picsum.photos/seed/glowdent-hero-woman/1200/1500" 
            alt="Confident young woman with a natural, warm smile in a modern dental clinic setting" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          
          {/* Floating UI Element inspired by reference */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 p-4 glass rounded-2xl max-w-[200px]"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-mono ml-auto opacity-50">GlowDent Product</span>
            </div>
            <div className="text-sm font-medium italic mb-1">Glowing Toothbrush</div>
            <div className="grid grid-cols-2 gap-2 text-[10px] opacity-60">
              <div>Bristle Type: <br /><span className="text-black font-medium">Soft</span></div>
              <div>Handle: <br /><span className="text-black font-medium">Ergonomic</span></div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
