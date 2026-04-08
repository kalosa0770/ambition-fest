import React from 'react';
import { motion } from 'framer-motion';
import nationArtsLogo from '../assets/national-arts-logo.jpg';
import studioXLogo from '../assets/studio-x-logo.jpg';
import stratosphereLogo from '../assets/statrosphere-logo.jpg';
import pragmaLogo from '../assets/pragma-logo.jpg';
import oneLifeLogo from '../assets/onelife-logo.jpg';
import zbanLogo from '../assets/zban-logo.jpg';
import fortitudeLogo from '../assets/fortitude-logo.jpg';
import disruptionAgencyLogo from '../assets/disruption-agency-logo.jpg';
import anitaReedLogo from '../assets/anita-reed-logo.jpg';
import abbaLogo from '../assets/abba-logo-100.jpg';

export default function Partners() {
  const logos = [
    nationArtsLogo,
    studioXLogo,
    stratosphereLogo,
    pragmaLogo,
    oneLifeLogo,
    zbanLogo,
    fortitudeLogo,
    disruptionAgencyLogo,
    anitaReedLogo,
    abbaLogo
  ];

  return (
    <section className="py-24 bg-gold border-y border-transparent">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-display text-white text-[10px] md:text-xs tracking-[0.5em] uppercase font-bold">
            Our Partners
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-16 items-center">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="flex justify-center items-center"
            >
              <img
                src={logo}
                alt={`Partner Logo ${index + 1}`}
                className="max-h-16 md:max-h-20 w-auto object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}