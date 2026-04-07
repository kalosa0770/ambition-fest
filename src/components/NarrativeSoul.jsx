import React from 'react';
import { motion } from 'framer-motion';
// Local assets are already imported
import portrait1 from '../assets/portrait1.jpg';
import portrait2 from '../assets/portrait2.jpg';
import portrait3 from '../assets/portrait3.jpg';

const portraits = [
  {
    id: '01',
    title: "The Tech Architect",
    tag: "MinTech & Systems",
    quote: "Traditional engines are no longer sufficient. We are the new infrastructure.",
    image: portrait1
  },
  {
    id: '02',
    title: "The Agro-Processor",
    tag: "Diversification Mandate",
    quote: "Building beyond the balance sheet to feed a nation in transition.",
    image: portrait2
  },
  {
    id: '03',
    title: "The Creative Engine",
    tag: "Cultural Capital",
    quote: "Narrative is the most undervalued asset in the Zambian economy.",
    image: portrait3
  }
];

export default function NarrativeSoul() {
  return (
    <section id="odyssey" className="py-24 bg-dark overflow-hidden border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT SIDE: The Portrait Collage (Grid CSS) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 xl:col-span-7 relative grid grid-cols-12 grid-rows-12 gap-2 h-[60vh] md:h-[80vh] w-full"
        >
          {/* Portrait 1: Tech Architect (Large, Main Focus) */}
          <motion.div 
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className="col-span-8 row-span-8 bg-surface border border-zinc-800 overflow-hidden relative group"
          >
            <img src={portraits[0].image} alt={portraits[0].title} className="w-full h-full object-fill group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <span className="font-display text-gold text-[10px] tracking-widest uppercase">{portraits[0].tag}</span>
              <h4 className="font-display text-lg font-black text-white">{portraits[0].title}</h4>
            </div>
          </motion.div>

          {/* Portrait 2: Agro-Processor (Overlapping Middle) */}
          <motion.div 
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className="col-span-6 row-span-6 col-start-7 row-start-4 bg-surface border border-zinc-800 overflow-hidden relative group z-10"
          >
            <img src={portraits[1].image} alt={portraits[1].title} className="w-full h-full object-cover group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <span className="font-display text-gold text-[10px] tracking-widest uppercase">{portraits[1].tag}</span>
              <h4 className="font-display text-lg font-black text-white">{portraits[1].title}</h4>
            </div>
          </motion.div>

          {/* Portrait 3: Creative Engine (Bottom Left, Accent) */}
          <motion.div 
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className="col-span-5 row-span-5 col-start-2 row-start-8 bg-surface border border-zinc-800 overflow-hidden relative group"
          >
            <img src={portraits[2].image} alt={portraits[2].title} className="w-full h-full object-cover group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <span className="font-display text-gold text-[10px] tracking-widest uppercase">{portraits[2].tag}</span>
              <h4 className="font-display text-lg font-black text-white">{portraits[2].title}</h4>
            </div>
          </motion.div>

          {/* Background ID (01 reference) */}
          <div className="absolute top-0 right-10 text-[180px] font-display font-black text-zinc-800 opacity-20 pointer-events-none">
            01
          </div>
        </motion.div>

        {/* RIGHT SIDE: The Narrative Text */}
        <div className="lg:col-span-6 xl:col-span-5 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-gold text-xs tracking-[0.4em] mb-4 uppercase">
              Pillar I: The Narrative Soul
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter mb-8">
              Portraits of <br/> <span className="text-zinc-600">Ambition.</span>
            </h2>
            <p className="font-body text-zinc-400 text-lg leading-relaxed max-w-xl">
              Actively writing a new national story. The festival’s central exhibition showcases the faces and mandates of Zambia’s emerging economy, providing inspiration and a talent pipeline for the builders of tomorrow.
            </p>
          </motion.div>

          {/* The Quotes from Slide 9-11 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6 pt-12 border-t border-zinc-900"
          >
            {portraits.map((portrait, i) => (
                <div key={portrait.id} className="flex gap-4 p-4 border border-zinc-900 bg-surface/50 hover:border-zinc-800 transition-colors group">
                    <span className="font-display text-gold text-sm pt-1">/{portrait.id}</span>
                    <div>
                        <p className="font-body text-zinc-500 text-sm group-hover:text-zinc-300 transition-colors italic">
                            "{portrait.quote}"
                        </p>
                        <p className="font-display text-zinc-300 text-[10px] tracking-widest uppercase mt-2">
                           — {portrait.tag}
                        </p>
                    </div>
                </div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.button 
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.6 }}
            className="w-full md:w-auto bg-gold hover:bg-white text-black font-display font-black py-4 px-10 tracking-[0.2em] transition-all duration-500 uppercase text-xs"
          >
            Submit Story
          </motion.button>
        </div>
      </div>
    </section>
  );
}