import React from 'react';
import { motion } from 'framer-motion';

const portraits = [
  {
    id: '01',
    title: "The Tech Architect",
    tag: "MinTech & Systems",
    quote: "Traditional engines are no longer sufficient. We are the new infrastructure.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: '02',
    title: "The Agro-Processor",
    tag: "Diversification Mandate",
    quote: "Building beyond the balance sheet to feed a nation in transition.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: '03',
    title: "The Creative Engine",
    tag: "Cultural Capital",
    quote: "Narrative is the most undervalued asset in the Zambian economy.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=800"
  }
];

export default function NarrativeSoul() {
  return (
    <section id="odyssey" className="py-24 bg-dark overflow-hidden">
      <div className="px-6 mb-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-display text-gold text-xs tracking-[0.4em] mb-4 uppercase">
              Pillar I: The Narrative Soul
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter">
              Portraits of <br/> <span className="text-zinc-600">Ambition.</span>
            </h2>
          </div>
          <p className="font-body text-zinc-500 max-w-sm text-sm leading-relaxed italic border-l border-zinc-800 pl-6">
            "Actively writing a new national story. An exhibition providing the inspiration and talent pipeline for the builders of tomorrow."
          </p>
        </div>
      </div>

      {/* Side-Scrolling Container */}
      <div className="flex gap-8 overflow-x-auto px-6 pb-12 no-scrollbar cursor-grab active:cursor-grabbing">
        {portraits.map((portrait) => (
          <motion.div 
            key={portrait.id}
            whileHover={{ y: -10 }}
            className="relative flex-shrink-0 w-[300px] md:w-[450px] aspect-[3/4] bg-surface border border-zinc-800 group overflow-hidden"
          >
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80" />
            
            <img 
              src={portrait.image} 
              alt={portrait.title}
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            />

            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
              <span className="font-display text-gold text-[10px] tracking-widest uppercase mb-2">
                {portrait.tag}
              </span>
              <h3 className="font-display text-2xl font-black text-white mb-4 group-hover:text-gold transition-colors">
                {portrait.title}
              </h3>
              <p className="font-body text-zinc-300 text-sm italic leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                "{portrait.quote}"
              </p>
            </div>

            <div className="absolute top-6 right-6 z-20">
              <span className="font-display text-zinc-700 text-6xl font-black">{portrait.id}</span>
            </div>
          </motion.div>
        ))}
        
        {/* Call to Action Card at the end of the scroll */}
        <div className="flex-shrink-0 w-[300px] md:w-[450px] aspect-[3/4] border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center p-12 text-center group hover:border-gold transition-colors">
          <h4 className="font-display text-white text-xl font-bold mb-4 uppercase tracking-tighter">Are you a builder of consequence?</h4>
          <p className="font-body text-zinc-500 text-sm mb-8">Submit your narrative for the 2026 Exhibition.</p>
          <button className="text-gold font-display text-xs tracking-widest border-b border-gold pb-2 hover:text-white hover:border-white transition-all">
            SUBMIT STORY
          </button>
        </div>
      </div>
    </section>
  );
}