import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, MessageCircle } from 'lucide-react';

export const Booking: React.FC = () => {
  return (
    <section id="booking" className="py-24 px-6">
      <div className="max-w-5xl mx-auto relative rounded-[3rem] overflow-hidden bg-black text-white p-12 md:p-24 text-center">
        {/* Animated Background for CTA */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#25D366,transparent_70%)]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest mb-8">
            <MessageCircle size={14} />
            Instant Booking
          </div>
          
          <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Ready for your <br />
            best smile yet?
          </h2>
          
          <p className="text-gray-400 max-w-xl mx-auto mb-12 text-lg">
            Join thousands of happy patients who have transformed their lives 
            with GlowDent. Start your journey with a free WhatsApp consultation.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://wa.me/9783539764"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto px-10 py-5 bg-[#25D366] text-white rounded-full font-bold flex items-center justify-center gap-3 group shadow-2xl shadow-green-500/20"
            >
              Consult on WhatsApp
              <MessageCircle size={24} className="group-hover:scale-110 transition-transform fill-white/20" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
