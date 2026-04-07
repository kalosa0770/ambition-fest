import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, Zap } from 'lucide-react';
// Assets
import portrait1 from '../assets/portrait1.jpg';
import portrait2 from '../assets/portrait2.jpg';
import portrait3 from '../assets/portrait3.jpg';

const features = [
  { icon: <Zap size={18} />, title: "High-Velocity Execution", text: "Moving from idea to infrastructure in 12 weeks." },
  { icon: <Users size={18} />, title: "Peer Advisory", text: "Direct access to Zambia's top 1% of technical founders." },
  { icon: <Trophy size={18} />, title: "The Deal Room", text: "Automatic entry into the final investment selection." }
];

export default function AmbitionClass() {
  return (
    <section className="py-24 bg-dark border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT SIDE: The Curriculum & Mandate */}
        <div className="lg:col-span-5 space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="font-display text-gold text-[10px] tracking-[0.4em] uppercase">The Masterclass</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.85] mb-8">
              Ambition <br /> <span className="text-zinc-700 underline decoration-gold/30">Class.</span>
            </h2>
            <p className="font-body text-zinc-400 text-lg leading-relaxed italic">
              "A high-stakes learning environment where the curriculum is dictated by the market, and the grades are measured in capital commitments."
            </p>
          </motion.div>

          <div className="space-y-6">
            {features.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-4 items-start group"
              >
                <div className="p-3 bg-zinc-900 text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-500">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-display text-white text-sm font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                  <p className="font-body text-zinc-500 text-xs leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="w-full md:w-auto bg-white hover:bg-gold text-black font-display font-black py-5 px-12 tracking-[0.2em] transition-all duration-500 uppercase text-[10px]">
            Download Syllabus
          </button>
        </div>

        {/* RIGHT SIDE: The Visual Collage */}
        <div className="lg:col-span-7 relative h-[600px]">
          {/* Main Large Image (The Focus) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute top-0 right-0 w-4/5 h-4/5 border border-zinc-800 overflow-hidden"
          >
            <img src={portrait1} alt="Class Session" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                <span className="font-display text-gold text-[10px] tracking-widest mb-2 uppercase">Session 04</span>
                <p className="font-display text-white text-2xl font-black uppercase tracking-tighter">Capital Structure & Exit</p>
            </div>
          </motion.div>

          {/* Overlapping Small Image 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="absolute bottom-10 left-0 w-1/2 h-1/2 border-4 border-dark z-20 overflow-hidden shadow-2xl"
          >
            <img src={portrait2} alt="Founder Collab" className="w-full h-full object-cover grayscale" />
          </motion.div>

          {/* Overlapping Small Image 2 (Accent) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute top-1/2 -right-4 w-1/3 h-1/3 border-4 border-dark z-30 overflow-hidden shadow-2xl hidden md:block"
          >
            <img src={portrait3} alt="Technical Pitch" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
          </motion.div>

          {/* Decorative Text */}
          <div className="absolute -bottom-6 right-0 text-zinc-900 font-display text-8xl font-black opacity-30 select-none">
            2026
          </div>
        </div>

      </div>
    </section>
  );
}