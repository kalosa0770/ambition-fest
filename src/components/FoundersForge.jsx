import React from 'react';
import { motion } from 'framer-motion';
import { Hammer, Target, TrendingUp, Shield } from 'lucide-react';

const weeks = [
  { 
    number: "01", 
    title: "The Inner Foundation", 
    focus: "Identity & Purpose",
    desc: "Forging the character and resilience needed to lead a national-scale venture." 
  },
  { 
    number: "02", 
    title: "Systemic Scaling", 
    focus: "Governance & Infrastructure",
    desc: "Building the organizational 'engine' that institutional investors trust." 
  },
  { 
    number: "03", 
    title: "Frontier Execution", 
    focus: "Market Category Design",
    desc: "Navigating the 8th NDP sectors to create new markets in the Zambian economy." 
  },
  { 
    number: "04", 
    title: "The Transaction", 
    focus: "Investment Readiness",
    desc: "Refining the deal for the Ambition Deal Room—from pitch to commitment." 
  }
];

export default function FoundersForge() {
  return (
    <section id="forge" className="py-24 bg-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <p className="font-display text-gold text-xs tracking-[0.4em] mb-4 uppercase">Pillar II: The Founder's Forge</p>
          <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase">
            A CRUCIBLE FOR <br/> <span className="text-gold">SCALE-UP FOUNDERS.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: The Journey Map */}
          <div className="lg:col-span-8 space-y-4">
            {weeks.map((week, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex items-start gap-8 p-8 bg-surface border border-zinc-800 hover:border-gold/30 transition-all"
              >
                <div className="font-display text-4xl font-black text-zinc-800 group-hover:text-gold transition-colors">
                  {week.number}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display text-xl font-bold text-white uppercase">{week.title}</h4>
                    <span className="text-[10px] text-gold font-bold tracking-widest px-2 py-1 bg-gold/10 rounded">
                      {week.focus}
                    </span>
                  </div>
                  <p className="font-body text-zinc-500 text-sm max-w-xl leading-relaxed">
                    {week.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: The Intake Stats */}
          <div className="lg:col-span-4 bg-gold p-10 flex flex-col justify-between">
            <div>
              <Hammer size={40} className="text-black mb-8" />
              <h3 className="font-display text-3xl font-black text-black leading-tight mb-6">
                ONLY 60 SEATS <br/> IN THE FORGE.
              </h3>
              <p className="font-body text-black/70 text-sm mb-8 font-medium">
                We are looking for founders with validated models, existing revenue, and the ambition to become a "Builder of Consequence."
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="border-t border-black/20 pt-6">
                <div className="text-4xl font-display font-black text-black">ZMW 17,500</div>
                <div className="text-[10px] font-display font-bold text-black/50 tracking-widest uppercase">Visionary Tier Access</div>
              </div>
              <button className="w-full bg-black text-white font-display font-black py-4 tracking-widest hover:bg-zinc-900 transition-colors">
                APPLY FOR THE FORGE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}