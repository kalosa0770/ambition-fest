import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

const sectors = [
  { 
    name: "Agro-Processing", 
    desc: "Moving from primary production to high-value food innovation and export.",
    image: "https://plus.unsplash.com/premium_photo-1664299340308-edbfad9f5cd6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWdybyUyMHByb2Nlc3Npbmd8ZW58MHx8MHx8fDA%3D"
  },
  { 
    name: "MinTech", 
    desc: "Digitalizing the mineral value chain for transparency and local ownership.",
    image: "https://images.unsplash.com/photo-1736664031800-d0536b1c1ec0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWluZSUyMHRlY2h8ZW58MHx8MHx8fDA%3D"
  },
  { 
    name: "Renewable Energy", 
    desc: "Powering the new economy through sustainable, decentralized energy systems.",
    image: "https://plus.unsplash.com/premium_photo-1679917152396-4b18accacb9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmVuZXdhYmxlJTIwZW5lcmd5fGVufDB8fDB8fHww"
  },
  { 
    name: "Creative Economy", 
    desc: "Monetizing national narrative through film, design, and digital media.",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop"
  }
];

export default function VisionGrounding() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden border-t border-zinc-900">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
        <Compass size={400} strokeWidth={1} className="text-gold" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
          <div className="lg:w-1/2">
            <p className="font-display text-gold text-xs tracking-[0.4em] mb-4 uppercase">
              The Zambian Context
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-none mb-8 uppercase tracking-tighter">
              GROUNDING THE <br/> <span className="text-zinc-600">VISION.</span>
            </h2>
            <p className="font-body text-zinc-400 text-lg leading-relaxed italic border-l-2 border-gold pl-6">
              "Ambition in isolation is not enough. We align with the 8th National Development Plan to catalyze the sectors that define our future."
            </p>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-2 gap-4 w-full">
            <div className="p-8 bg-surface border border-zinc-800">
              <div className="text-3xl font-display font-black text-white mb-1 tracking-tighter">60%+</div>
              <div className="text-[10px] font-display text-gold uppercase tracking-widest">Under Age 25</div>
              <p className="text-xs text-zinc-500 mt-2 font-body italic">The Demographic Imperative</p>
            </div>
            <div className="p-8 bg-surface border border-zinc-800">
              <div className="text-3xl font-display font-black text-white mb-1 tracking-tighter">8th NDP</div>
              <div className="text-[10px] font-display text-gold uppercase tracking-widest">Sector Alignment</div>
              <p className="text-xs text-zinc-500 mt-2 font-body italic">The Diversification Mandate</p>
            </div>
          </div>
        </div>

        {/* Sector Grid with Interactive Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((sector, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] overflow-hidden border border-zinc-900 group cursor-default shadow-2xl"
            >
              {/* Background Image Layer */}
              <img 
                src={sector.image} 
                alt={sector.name} 
                className="absolute inset-0 w-full h-full object-cover brightness-80 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end z-10">
                <h4 className="font-display text-sm font-bold text-white mb-3 uppercase tracking-[0.2em] group-hover:text-gold transition-colors">
                  {sector.name}
                </h4>
                <div className="h-px w-0 group-hover:w-full bg-gold/50 transition-all duration-700 mb-4" />
                <p className="font-body text-zinc-400 text-xs leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {sector.desc}
                </p>
              </div>

              {/* Sector Number Accent */}
              <div className="absolute top-6 left-6 z-20 pointer-events-none">
                 <span className="font-display text-white/10 text-4xl font-black italic">0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* The Strategic Mission Callout */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-10 bg-gold/5 border border-gold/20 text-center relative overflow-hidden"
        >
          <div className="relative z-10">
            <p className="font-display text-gold text-[10px] tracking-[0.4em] uppercase mb-4">The Strategic Mission</p>
            <p className="font-body text-zinc-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              Bridging the <strong className="text-white">"Missing Middle"</strong> by de-risking ventures and aggregating capital from corporates and the diaspora.
            </p>
          </div>
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-gold/10 blur-[100px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}