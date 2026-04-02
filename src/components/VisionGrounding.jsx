import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Cpu, Zap, Palette, BarChart4, Compass } from 'lucide-react';

const sectors = [
  { 
    name: "Agro-Processing", 
    desc: "Moving from primary production to high-value food innovation and export.",
    icon: <Leaf size={20} />
  },
  { 
    name: "MinTech", 
    desc: "Digitalizing the mineral value chain for transparency and local ownership.",
    icon: <Cpu size={20} />
  },
  { 
    name: "Renewable Energy", 
    desc: "Powering the new economy through sustainable, decentralized energy systems.",
    icon: <Zap size={20} />
  },
  { 
    name: "Creative Economy", 
    desc: "Monetizing national narrative through film, design, and digital media.",
    icon: <Palette size={20} />
  }
];

export default function VisionGrounding() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      {/* Background Graphic: Subtle 8th NDP Reference */}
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
          
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="p-8 bg-surface border border-zinc-800">
              <div className="text-3xl font-display font-black text-white mb-1">60%+</div>
              <div className="text-[10px] font-display text-gold uppercase tracking-widest">Under Age 25</div>
              <p className="text-xs text-zinc-500 mt-2 font-body">The Demographic Imperative</p>
            </div>
            <div className="p-8 bg-surface border border-zinc-800">
              <div className="text-3xl font-display font-black text-white mb-1">8th NDP</div>
              <div className="text-[10px] font-display text-gold uppercase tracking-widest">Sector Alignment</div>
              <p className="text-xs text-zinc-500 mt-2 font-body">The Diversification Mandate</p>
            </div>
          </div>
        </div>

        {/* Sector Grid */}
        <div className="grid md:grid-cols-4 gap-1">
          {sectors.map((sector, index) => (
            <motion.div 
              key={index}
              whileHover={{ backgroundColor: "rgba(212, 175, 55, 0.05)" }}
              className="p-10 bg-surface/50 border border-zinc-800 group transition-all"
            >
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform">
                {sector.icon}
              </div>
              <h4 className="font-display text-sm font-bold text-white mb-4 uppercase tracking-widest">
                {sector.name}
              </h4>
              <p className="font-body text-zinc-500 text-xs leading-relaxed group-hover:text-zinc-300 transition-colors">
                {sector.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* The "Missing Middle" Callout */}
        <div className="mt-16 p-8 bg-gold/5 border border-gold/20 text-center">
          <p className="font-display text-gold text-[10px] tracking-[0.3em] uppercase mb-2">The Mission</p>
          <p className="font-body text-zinc-300 text-sm max-w-2xl mx-auto">
            Bridging the <strong>"Missing Middle"</strong> by de-risking ventures and aggregating capital from corporates and the diaspora.
          </p>
        </div>
      </div>
    </section>
  );
}