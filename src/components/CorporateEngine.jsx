import React from 'react';
import { motion } from 'framer-motion';
import { Building2, BarChart3, ShieldCheck, Zap, Users, TrendingUp, Network, BookOpen } from 'lucide-react';

const stats = [
  { label: 'C-Suite Leaders', value: '30', icon: <Users size={20} /> },
  { label: 'Scaling Capacity', value: 'High', icon: <TrendingUp size={20} /> },
  { label: 'Market Access', value: 'Global', icon: <Building2 size={20} /> }
];

export default function CorporateEngine() {
  const corporateFeatures = [
    { 
      title: "From Balance Sheets to Legacy", 
      desc: "Aligning corporate resources with national development priorities to deliver both financial returns and national impact.",
      icon: <ShieldCheck className="text-gold" size={24} />
    },
    { 
      title: "Venture Structuring Playbooks", 
      desc: "Frameworks for spin-offs, joint ventures, M&A, and strategic partnerships to drive innovation from within.",
      icon: <BookOpen className="text-gold" size={24} />
    },
    { 
      title: "The 'Corp-Ups' Model", 
      desc: "Equipping leaders to partner with, acquire, or scale alongside innovators to launch market-creating ventures.",
      icon: <Zap className="text-gold" size={24} />
    },
    { 
      title: "Public-Private Nexus", 
      desc: "Navigating Public-Private Partnerships (PPPs) and development finance to catalyze large-scale national projects.",
      icon: <Network className="text-gold" size={24} />
    }
  ];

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
              The Corporate <br/>Engine
            </h2>
           
            {/* Strategic Role Callout */}
            <div className="p-8 bg-zinc-900/50 border-l-2 border-gold relative overflow-hidden">
               <h5 className="text-gold font-display text-[10px] tracking-[0.3em] uppercase mb-4">Strategic Role</h5>
               <p className="font-body text-zinc-300 text-sm leading-relaxed italic relative z-10">
                "Mobilizes the capital, market access, and strategic capacity of Zambia’s corporate sector, turning passive clients into active co-architects of the new economy with clear mandates for the Deal Room."
               </p>
               <div className="absolute top-[-20%] right-[-10%] text-[120px] font-black text-white/[0.02] pointer-events-none">ROLE</div>
            </div>
          </motion.div>

          {/* Right Side: Features List */}
          <div className="space-y-4">
            {corporateFeatures.map((item, index) => (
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
                    <h4 className="font-display text-xs font-bold text-white mb-2 uppercase tracking-tight group-hover:text-gold transition-colors">
                      {item.title}
                    </h4>
                    <p className="font-body text-zinc-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}