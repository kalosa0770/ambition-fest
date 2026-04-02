import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-dark overflow-hidden pt-20">
      {/* Background Layer: Subtle Grid & Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_var(--color-surface)_0%,_transparent_100%)] opacity-60" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")` }} 
        />
      </div>

      <div className="container mx-auto px-6 z-10 text-center">
        {/* Date & Location Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-block"
        >
          <span className="font-display text-gold text-[10px] md:text-xs tracking-[0.5em] uppercase border border-gold/30 px-4 py-2 rounded-full bg-gold/5">
            April 27 — June 7, 2026 • Lusaka, Zambia
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-display text-6xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8">
            AMBITION <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
              INTO CONSEQUENCE
            </span>
          </h1>
        </motion.div>

        {/* The Sub-headline from PPT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-body text-zinc-400 text-lg md:text-2xl max-w-3xl mx-auto font-light leading-relaxed mb-12 italic"
        >
          "A curated national odyssey where ambition is transformed into the builders of Zambia’s new economy."
        </motion.p>

        {/* CTA Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="w-full md:w-auto bg-gold hover:bg-white text-black font-display font-black py-5 px-12 tracking-[0.2em] transition-all duration-500 group">
            BEGIN THE ODYSSEY 
          </button>
          <button className="w-full md:w-auto border border-zinc-800 hover:border-gold text-white font-display font-bold py-5 px-12 tracking-[0.2em] transition-all">
            VIEW THE 5 PILLARS
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50"
      >
        <ArrowDown size={32} strokeWidth={1} />
      </motion.div>

      {/* Left side vertical text: "ZAMBIA AT THE CROSSROADS" */}
      <div className="hidden lg:block absolute left-10 bottom-24 origin-left -rotate-90">
        <span className="font-display text-[10px] tracking-[0.6em] text-zinc-700 uppercase whitespace-nowrap">
          Zambia at the Crossroads — The Defining Inflection Point
        </span>
      </div>
    </section>
  );
}