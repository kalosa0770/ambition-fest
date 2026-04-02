import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, ArrowUpRight, Zap, Briefcase } from 'lucide-react';

export default function DealRoom() {
  const dealFeatures = [
    {
      title: "The Ambition Deal Book",
      desc: "A curated portfolio of investment-ready scale-ups from the Founder’s Forge.",
      icon: <Briefcase size={20} />
    },
    {
      title: "Specialized Deal Floors",
      desc: "Sector-specific environments for MinTech, Agro-processing, and Renewable Energy.",
      icon: <PieChart size={20} />
    },
    {
      title: "Done-For-You Labs",
      desc: "Technical advisory services to de-risk and finalize transactional structures.",
      icon: <Zap size={20} />
    }
  ];

  return (
    <section id="deal-room" className="py-24 bg-dark relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Strategic Overview */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-display text-gold text-xs tracking-[0.4em] mb-6 uppercase">
                Pillar IV: The Transaction Engine
              </p>
              <h2 className="text-5xl md:text-8xl font-black text-white leading-[0.85] tracking-tighter mb-8">
                THE AMBITION <br />
                <span className="text-gold">DEAL ROOM.</span>
              </h2>
              <p className="font-body text-zinc-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
                "Where preparation meets opportunity. Converting forged ambition into signed deals, invested capital, and launched partnerships."
              </p>

              <div className="space-y-4">
                {dealFeatures.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 border-l border-zinc-800 hover:border-gold transition-colors group">
                    <div className="text-zinc-600 group-hover:text-gold transition-colors mt-1">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-white uppercase tracking-tight">
                        {feature.title}
                      </h4>
                      <p className="font-body text-zinc-500 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side: The Capital Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            {/* Decorative background glow */}
            <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full" />
            
            <div className="relative bg-surface border-2 border-zinc-800 p-10 md:p-14 rounded-sm">
              <div className="flex justify-between items-start mb-12">
                <BarChart3 className="text-gold" size={32} />
                <span className="font-display text-[10px] text-zinc-500 tracking-[0.3em] uppercase">
                  Institutional Target
                </span>
              </div>

              <div className="mb-12">
                <h3 className="font-display text-zinc-400 text-xs tracking-widest uppercase mb-4">
                  Targeted Commitments
                </h3>
                <div className="text-6xl md:text-7xl font-black text-white tracking-tighter">
                  <span className="text-gold text-3xl md:text-4xl align-top mr-1">$</span>
                  15—25M
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
                  <span className="font-body text-zinc-500 text-sm uppercase tracking-widest">Market Context</span>
                  <span className="font-display text-white text-sm">8th NDP Alignment</span>
                </div>
                <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
                  <span className="font-body text-zinc-500 text-sm uppercase tracking-widest">Timeline</span>
                  <span className="font-display text-white text-sm">12-Month Pipeline</span>
                </div>
                
                <button className="w-full mt-8 group flex items-center justify-center gap-3 bg-gold text-black font-display font-black py-5 px-8 tracking-[0.2em] transition-all hover:bg-white uppercase text-xs">
                  Register as Investor <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}