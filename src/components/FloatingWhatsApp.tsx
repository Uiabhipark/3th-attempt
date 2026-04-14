import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useWindowScroll } from 'react-use';

export const FloatingWhatsApp: React.FC = () => {
  const { y } = useWindowScroll();
  const isVisible = y > 400;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href="https://wa.me/9783539764"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-6 py-4 bg-[#25D366] text-white rounded-full shadow-2xl shadow-green-500/40 md:hidden"
        >
          <MessageCircle size={20} className="fill-white/20" />
          <span className="font-bold">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};
