import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageCircle } from 'lucide-react';

const testimonials = [
  {
    name: "Kate Davis",
    handle: "friable_captain_8",
    content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
    rating: 4.9,
    logo: "hulu"
  },
  {
    name: "Martin Kazlauskas",
    handle: "sartorial_statue_59",
    content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
    rating: 3.2,
    logo: "HBO max"
  },
  {
    name: "Sanjay Sharma",
    handle: "voracious_rainbows_68",
    content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
    rating: 4.9,
    logo: "Disney+"
  },
  {
    name: "Tawanna Afumba",
    handle: "intransigent_toejam_15",
    content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
    rating: 3.2,
    logo: "STARZ"
  },
  {
    name: "Larry King",
    handle: "pendulous_unicorn_46",
    content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
    rating: 4.9,
    logo: "VIX"
  },
  {
    name: "Fatima Mohamed",
    handle: "salubrious_artist_72",
    content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
    rating: 3.2,
    logo: "prime video"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 px-6 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Our trusted <span className="px-4 py-1 bg-rose-500 text-white rounded-xl">Patients</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Our mission is to drive progress and enhance the lives of our patients by delivering 
            superior dental services that exceed expectations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5, rotate: i % 2 === 0 ? 1 : -1 }}
              className="p-8 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xl font-bold italic opacity-80">{t.logo}</span>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold">{t.rating}</span>
                  <Star size={14} className="text-emerald-500 fill-emerald-500" />
                </div>
              </div>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-8 italic">
                "{t.content}"
              </p>
              
              <div>
                <div className="font-bold text-lg">{t.name}</div>
                <div className="text-xs text-gray-400 font-mono">{t.handle}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a 
            href="https://wa.me/9783539764"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:bg-[#20ba5a] transition-all shadow-lg shadow-green-500/20"
          >
            <MessageCircle size={20} className="fill-white/20" />
            Join Our Happy Patients
          </a>
        </motion.div>
      </div>
    </section>
  );
};
