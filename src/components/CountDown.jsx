import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    // Target date: April 27, 2026
    const targetDate = new Date('2026-04-27T09:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          secs: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-6">
      <span className="font-display text-gold text-[9px] tracking-[0.3em] uppercase opacity-70">
        The Odyssey Begins In:
      </span>
      <div className="flex gap-3 font-display font-black text-white text-xs tracking-widest">
        <div className="flex gap-1"><span>{timeLeft.days}</span><span className="text-gold/50">D</span></div>
        <div className="flex gap-1"><span>{timeLeft.hours}</span><span className="text-gold/50">H</span></div>
        <div className="flex gap-1"><span>{timeLeft.mins}</span><span className="text-gold/50">M</span></div>
        <div className="flex gap-1 w-8"><span>{timeLeft.secs}</span><span className="text-gold">S</span></div>
      </div>
    </div>
  );
}