import React from 'react';
import { motion } from 'framer-motion';

export default function Partners() {
  // Using the logo provided in your earlier request
  const partnerLogo = "https://res.cloudinary.com/dn7esger9/image/upload/v1774347397/Untitled_1_bdxhz1.png";

  return (
    <section className="py-20 bg-white border-y border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Label */}
        <div className="text-center mb-12">
          <p className="font-display text-zinc-400 text-[10px] md:text-xs tracking-[0.5em] uppercase font-bold">
            Strategic Alliance Partners
          </p>
        </div>

        {/* Logo Flex Container */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="group"
          >
            <img 
              src={partnerLogo} 
              alt="BOC Strategic Partners" 
              className="h-10 md:h-14 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-70 group-hover:opacity-100 scale-100 group-hover:scale-105"
            />
          </motion.div>
          
          {/* Placeholder for additional partners - mirroring the same style */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.2 }}
             viewport={{ once: true }}
             className="h-8 w-px bg-zinc-200 hidden md:block" 
          />

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="font-display text-zinc-300 text-lg font-black tracking-tighter"
          >
            STUDIO X CAPITAL
          </motion.div>

          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.4 }}
             viewport={{ once: true }}
             className="h-8 w-px bg-zinc-200 hidden md:block" 
          />

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="font-display text-zinc-300 text-lg font-black tracking-tighter"
          >
            STRATOSPHERE
          </motion.div>
        </div>

        {/* Closing Narrative from Slide 33 */}
        <div className="mt-16 text-center">
          <p className="font-body text-zinc-400 text-xs italic max-w-xl mx-auto">
            "A self-reinforcing system aligning boardroom strategy with spiritual resolve to build national progress collectively."
          </p>
        </div>
      </div>
    </section>
  );
}