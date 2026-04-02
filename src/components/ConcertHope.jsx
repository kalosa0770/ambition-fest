import React from 'react';
import { motion } from 'framer-motion';
import { Music, Heart, Sparkles, Anchor } from 'lucide-react';

export default function ConcertHope() {
  return (
    <section id="concert" className="relative py-32 bg-dark overflow-hidden">
      {/* Cinematic Background: Golden Dust Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_10%,_var(--color-gold)_0%,_transparent_50%)] opacity-10" />
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <span className="font-display text-gold text-xs tracking-[0.5em] uppercase px-6 py-2 border border-gold/20 rounded-full">
              Pillar V: The Spiritual Crescendo
            </span>
          </motion.div>
          
          <h2 className="font-display text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-8">
            CONCERT OF HOPE <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold">
              RENAISSANCE.
            </span>
          </h2>
          
          <p className="font-body text-zinc-400 text-lg md:text-2xl max-w-3xl mx-auto font-light leading-relaxed italic">
            "A covenant of shared hope and responsibility. The spiritual anchor and social legacy of the Ambition Odyssey."
          </p>
        </div>

        {/* Feature Grid: The Impact */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Social Legacy",
              desc: "Directly supporting youth mental health initiatives across Zambia through the Consequence Collective.",
              icon: <Heart size={24} className="text-gold" />
            },
            {
              title: "National Covenant",
              desc: "A symbolic gathering of builders, creators, and citizens to anchor national progress.",
              icon: <Anchor size={24} className="text-gold" />
            },
            {
              title: "The Renaissance",
              desc: "A high-production cultural experience celebrating the emergence of the new national economy.",
              icon: <Sparkles size={24} className="text-gold" />
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="p-10 bg-surface/30 border border-zinc-800 backdrop-blur-sm hover:border-gold/40 transition-all text-center"
            >
              <div className="flex justify-center mb-6 opacity-80">{item.icon}</div>
              <h4 className="font-display text-xl font-bold text-white mb-4 uppercase tracking-tight">{item.title}</h4>
              <p className="font-body text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Final Date Callout */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center border-t border-zinc-900 pt-16"
        >
          <div className="font-display text-zinc-500 text-[10px] tracking-[0.4em] mb-4 uppercase">Grand Finale</div>
          <div className="text-white text-4xl font-black font-display tracking-widest mb-8">JUNE 07, 2026</div>
          <button className="bg-white hover:bg-gold text-black font-display font-black py-5 px-16 tracking-[0.3em] transition-all duration-500">
            JOIN THE RENAISSANCE
          </button>
        </motion.div>
      </div>
    </section>
  );
}