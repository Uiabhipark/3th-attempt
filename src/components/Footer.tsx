import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="/" className="text-2xl font-bold tracking-tight italic">GlowDent</a>
          <p className="text-sm text-gray-400 max-w-xs text-center md:text-left">
            Modern dental care for the modern world. Excellence in every procedure.
          </p>
        </div>

        <div className="flex gap-12 text-sm font-medium text-gray-500">
          <div className="flex flex-col gap-3">
            <span className="text-black font-bold uppercase text-[10px] tracking-widest">Practice</span>
            <a href="#" className="hover:text-black transition-colors">About Us</a>
            <a href="#" className="hover:text-black transition-colors">Our Team</a>
            <a href="#" className="hover:text-black transition-colors">Careers</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-black font-bold uppercase text-[10px] tracking-widest">Support</span>
            <a href="#" className="hover:text-black transition-colors">Help Center</a>
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>

        <div className="text-center md:text-right">
          <div className="text-sm font-bold mb-2">© 2026 GlowDent Inc.</div>
          <div className="text-xs text-gray-400 font-mono tracking-tighter">
            DESIGNED BY VERCEL STYLE
          </div>
        </div>
      </div>
    </footer>
  );
};
