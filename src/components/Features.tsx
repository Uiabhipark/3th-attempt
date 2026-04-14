import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Heart, MessageCircle } from 'lucide-react';

const features = [
  {
    title: "Advanced - Tech",
    description: "State-of-the-art diagnostic tools and treatment technology for precise and painless procedures.",
    icon: Zap,
    color: "from-blue-500 to-cyan-400"
  },
  {
    title: "Compassionate - Care",
    description: "A patient-first approach that prioritizes your comfort and peace of mind during every visit.",
    icon: Heart,
    color: "from-rose-500 to-pink-400"
  },
  {
    title: "Guaranteed - Safety",
    description: "Rigorous sterilization protocols and safety standards that exceed industry requirements.",
    icon: Shield,
    color: "from-emerald-500 to-teal-400"
  }
];

export const Features: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-[10px] font-bold uppercase tracking-wider mb-6">
          <Zap size={12} className="text-blue-600" />
          Explore Services
        </div>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Elevate your health: <br />
          explore <span className="text-blue-600">all-in-one</span> care.
        </h2>
        <p className="text-gray-500 max-w-md">
          Comprehensive dental solutions tailored to your unique needs, 
          from routine checkups to advanced restorative procedures.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group p-8 rounded-[2rem] border border-gray-100 bg-white hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500"
          >
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform duration-500`}>
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {feature.description}
            </p>
            
            <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Learn More</span>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                <Zap size={14} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
