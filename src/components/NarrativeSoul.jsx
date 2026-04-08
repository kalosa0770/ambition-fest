import React from 'react';
import { motion } from 'framer-motion';
import portrait1 from '../assets/portrait1.jpg';
import portrait2 from '../assets/mining.jpg';
import portrait3 from '../assets/culture.jpg';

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
    <section id="odyssey" className="py-6 bg-dark relative overflow-hidden border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center mb-20">
          
          {/* LEFT SIDE: Symmetrical Collage */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 xl:col-span-7 relative grid grid-cols-12 grid-rows-12 gap-4 h-[500px] md:h-[700px] w-full"
          >
            {/* Portrait 1: Top Left */}
            <motion.div 
              whileHover={{ scale: 1.02, zIndex: 20 }}
              className="col-span-6 row-span-6 bg-surface border border-zinc-800 overflow-hidden relative shadow-2xl"
            >
              <img src={portraits[0].image} alt={portraits[0].title} className="w-full h-full object-cover" />
            </motion.div>

            {/* Portrait 2: Bottom Right */}
            <motion.div 
              whileHover={{ scale: 1.02, zIndex: 20 }}
              className="col-span-6 row-span-6 col-start-7 row-start-7 bg-surface border border-zinc-800 overflow-hidden relative z-10 shadow-2xl"
            >
              <img src={portraits[1].image} alt={portraits[1].title} className="w-full h-full object-cover" />
            </motion.div>

            {/* Portrait 3: The "Bridge" (Centered Overlay) */}
            <motion.div 
              whileHover={{ scale: 1.02, zIndex: 20 }}
              className="col-span-6 row-span-6 col-start-4 row-start-4 bg-surface border border-zinc-700 overflow-hidden relative z-[15] shadow-2xl"
            >
              <img src={portraits[2].image} alt={portraits[2].title} className="w-full h-full object-cover" />
            </motion.div>

            {/* Large Background ID */}
            <div className="absolute -top-10 -left-10 text-[200px] font-display font-black text-zinc-800 opacity-10 pointer-events-none">
              01
            </div>
          </motion.div>

          {/* RIGHT SIDE: Narrative Text */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-12 pt-8 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-display text-gold text-xs tracking-[0.4em] mb-4 uppercase">
                Pillar I: The Narrative Soul
              </p>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-none uppercase tracking-tighter mb-8">
                Portraits of <br/>Ambition
              </h2>
              <p className="font-body text-zinc-400 text-lg leading-relaxed max-w-xl">
                Actively writing a new national story. The festival’s central exhibition showcases the faces and mandates of Zambia’s emerging economy.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 pt-4"
            >
              {portraits.map((portrait) => (
                <div key={portrait.id} className="flex gap-4 p-4 border border-zinc-900 bg-surface/50 hover:border-zinc-800 transition-colors group">
                  <span className="font-display text-gold text-sm pt-1">/{portrait.id}</span>
                  <div>
                    <p className="font-body text-zinc-400 text-sm group-hover:text-zinc-200 transition-colors italic">
                      "{portrait.quote}"
                    </p>
                    <p className="text-[10px] text-zinc-600 uppercase tracking-widest mt-2">{portrait.tag}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* CTA BUTTON: Moved Below */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <button className="w-full md:w-auto bg-gold hover:bg-white text-black font-display font-black py-5 px-16 tracking-[0.2em] transition-all duration-500 uppercase text-xs">
            Submit Your Story
          </button>
        </motion.div>
      </div>
    </section>
  );
}