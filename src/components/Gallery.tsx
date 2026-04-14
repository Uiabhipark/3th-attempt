import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const transformations = [
  {
    title: "Smile Restoration",
    before: "https://picsum.photos/seed/before1/600/400",
    after: "https://picsum.photos/seed/after1/600/400",
    category: "Cosmetic"
  },
  {
    title: "Teeth Whitening",
    before: "https://picsum.photos/seed/before2/600/400",
    after: "https://picsum.photos/seed/after2/600/400",
    category: "Whitening"
  },
  {
    title: "Invisalign Treatment",
    before: "https://picsum.photos/seed/before3/600/400",
    after: "https://picsum.photos/seed/after3/600/400",
    category: "Orthodontics"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Real results. <br />
          <span className="italic font-normal">Real smiles.</span>
        </h2>
        <p className="text-gray-500 max-w-md">
          Witness the life-changing transformations our patients have experienced 
          through our specialized treatments.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {transformations.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden mb-6">
              <img 
                src={item.after} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="px-6 py-3 bg-white rounded-full text-sm font-bold">View Transformation</div>
              </div>
              <div className="absolute top-6 left-6 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest">
                {item.category}
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">{item.title}</h3>
            <p className="text-sm text-gray-400 font-mono">Case Study #{1024 + i}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
