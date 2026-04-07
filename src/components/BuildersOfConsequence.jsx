import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight} from 'lucide-react';
// Assets
import portrait1 from '../assets/portrait1.jpg';
import portrait2 from '../assets/portrait2.jpg';
import portrait3 from '../assets/portrait3.jpg';

const builders = [
  { 
    id: "01", 
    name: "The Tech Architect", 
    sector: "Infrastructure & Systems",
    desc: "Redefining the digital rails of the Zambian economy through high-scale systems.",
    img: portrait1
  },
  { 
    id: "02", 
    name: "The Agro-Processor", 
    sector: "Industrial Value Addition",
    desc: "Moving beyond raw exports to institutional-grade processing and supply chains.",
    img: portrait2
  }
];

export default function BuildersOfConsequence() {
  return (
    <section id="forge" className="py-24 bg-dark relative overflow-hidden border-t border-zinc-900">
      {/* Structural Watermark */}
      <div className="absolute -bottom-10 -left-20 text-[200px] font-display font-black text-white/[0.02] select-none pointer-events-none">
        FORGE
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <p className="font-display text-gold text-xs tracking-[0.4em] mb-4 uppercase">Pillar II: The Founder's Forge</p>
          <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase">
            Builders of <br/> <span className="text-gold">Consequence.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT SIDE: The Mandate (Gold Card) */}
          <div className="lg:col-span-5 bg-gold p-12 flex flex-col justify-between relative order-2 lg:order-1">
            <div className="relative z-10">
              <Shield size={44} className="text-black mb-10 opacity-90" />
              <h3 className="font-display text-4xl font-black text-black leading-tight mb-8 tracking-tighter">
                FORGING THE <br/> NEW INSTITUTIONS.
              </h3>
              <div className="space-y-6 font-body text-black/80 text-sm font-medium leading-relaxed max-w-sm">
                <p>
                  Pillar II is the refinery. We select 60 founders with validated models and the grit to become the backbone of the 8th National Development Plan.
                </p>
                <p className="border-l-2 border-black/20 pl-6 italic font-bold">
                  "Consequence is measured in longevity, not just liquidity."
                </p>
              </div>
            </div>
            
            <div className="relative z-10 mt-12 pt-8 border-t border-black/10">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-display font-bold text-black/50 tracking-widest uppercase mb-1">Access Tier</p>
                  <p className="text-3xl font-display font-black text-black">ZMW 17,500</p>
                </div>
                <button className="bg-black text-white p-4 hover:bg-zinc-900 transition-colors">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: The Builder Showcase (Collage) */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {builders.map((builder, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group relative aspect-[3/4] bg-surface overflow-hidden border border-zinc-900 shadow-2xl"
                >
                  <img 
                    src={builder.img} 
                    alt={builder.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end opacity-90">
                    <span className="font-display text-gold text-[10px] tracking-widest uppercase mb-2">{builder.sector}</span>
                    <h4 className="font-display text-2xl font-black text-white uppercase tracking-tighter mb-2">{builder.name}</h4>
                    <p className="font-body text-zinc-400 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                        {builder.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Collective Image (The Foundation) */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="relative h-48 bg-zinc-900 border border-zinc-800 overflow-hidden group"
            >
              <img 
                src={portrait3} 
                className="w-full h-full object-cover grayscale opacity-20 group-hover:opacity-50 transition-opacity duration-700" 
                alt="Collective" 
              />
              <div className="absolute inset-0 flex items-center justify-between px-10">
                <h5 className="font-display text-white text-xl font-black uppercase tracking-tighter max-w-[200px]">
                  The Collective <span className="text-gold">Refinery.</span>
                </h5>
                <div className="hidden md:block h-px w-24 bg-zinc-800" />
                <p className="hidden md:block font-body text-zinc-500 text-[10px] tracking-widest uppercase">
                    Selection Phase: 2026
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}