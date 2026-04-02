import React from 'react';
import { motion } from 'framer-motion';
import { Building2, BarChart3, ShieldCheck, Zap, Users, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'C-Suite Leaders', value: '30+', icon: <Users size={20} /> },
  { label: 'Scaling Capacity', value: 'High', icon: <TrendingUp size={20} /> },
  { label: 'Investment Focus', value: 'B2B/ESG', icon: <Building2 size={20} /> }
];

export default function CorporateEngine() {
  return (
    <section id="corporate" className="py-24 bg-dark relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Strategic Narrative */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display text-gold text-xs tracking-[0.4em] mb-6 uppercase">
              Pillar III: The Corporate Engine
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-none mb-8 uppercase tracking-tighter">
              Institutional <br/> <span className="text-zinc-600">Ambition.</span>
            </h2>
            <p className="font-body text-zinc-400 text-lg leading-relaxed mb-10 max-w-xl">
              "Will you be the corporation that builds beyond its balance sheet?" 
              <br/><br/>
              A specialized immersion for 30 C-suite leaders and senior executives, aligning boardroom strategy with national progress through the <strong>Corp-Up Model</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="p-6 bg-surface border border-zinc-800 rounded-sm">
                  <div className="text-gold mb-3">{stat.icon}</div>
                  <div className="text-2xl font-display font-black text-white">{stat.value}</div>
                  <div className="text-[10px] font-display text-zinc-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: The "Corp-Up" Features */}
          <div className="space-y-4">
            {[
              { 
                title: "The Corporate Forge", 
                desc: "Equipping leaders to navigate the 'Missing Middle' and integrate startup agility into corporate structures.",
                icon: <Zap className="text-gold" size={24} />
              },
              { 
                title: "Supply Chain Integration", 
                desc: "Direct pathways for scaling local ventures through institutional procurement and ESG alignment.",
                icon: <BarChart3 className="text-gold" size={24} />
              },
              { 
                title: "Governance & Legacy", 
                desc: "Transitioning from traditional CSR to systemic impact and generational wealth creation.",
                icon: <ShieldCheck className="text-gold" size={24} />
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 bg-surface/50 border border-zinc-800 hover:border-gold/50 transition-all cursor-default"
              >
                <div className="flex gap-6 items-start">
                  <div className="mt-1 p-3 bg-dark border border-zinc-800 group-hover:border-gold/30 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-white mb-2 uppercase tracking-tight group-hover:text-gold transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-body text-zinc-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            <div className="pt-6">
              <button className="w-full py-5 bg-white text-black font-display font-black text-xs tracking-[0.3em] hover:bg-gold transition-all uppercase">
                Download Corporate Prospectus
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}