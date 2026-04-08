import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import heroBackground from '../assets/hero-background.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col bg-dark overflow-hidden pt-20">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_var(--color-surface)_0%,_transparent_100%)] opacity-60" />
        <div 
          className="absolute inset-0 opacity-40 bg-black/30" 
          style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }} 
        />
      </div>

      <div className="container mx-auto px-6 z-10 md:py-40 py-2 flex-1 flex flex-col items-start justify-end text-left">

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-display text-3xl md:text-7xl font-black text-white leading-[0.85] tracking-normal mb-2 uppercase">
            Ambition <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gold">
              Into Consequence
            </span>
          </h1>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-body text-white text-sm md:text-xl max-w-2xl font-light leading-relaxed mb-12 italic"
        >
          "A curated national odyssey where ambition is transformed into the builders of Zambia’s new economy."
        </motion.p>

        {/* CTA Group */}
        <div className="flex flex-col md:flex-row items-center justify-start gap-6 w-full md:w-auto">
          <button className="w-full md:w-auto bg-gold hover:bg-white text-black font-display font-black py-5 px-12 tracking-[0.2em] transition-all duration-500 uppercase text-xs">
            Begin The Odyssey 
          </button>
          <button className="w-full md:w-auto border border-zinc-800 hover:border-gold text-white font-display font-bold py-5 px-12 tracking-[0.2em] transition-all uppercase text-xs">
            The 5 Pillars
          </button>
        </div>
      </div>

      <div className="hidden xl:block absolute left-10 top-1/2 -translate-y-1/2 origin-left -rotate-90">
        <span className="font-display text-[10px] tracking-[0.6em] text-zinc-800 uppercase whitespace-nowrap">
          Zambia at the Crossroads — The Defining Inflection Point
        </span>
      </div>
    </section>
  );
}