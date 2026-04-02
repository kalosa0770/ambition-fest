import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'The Odyssey', href: '#odyssey' },
    { name: 'Founder Forge', href: '#forge' },
    { name: 'Corporate Engine', href: '#corporate' },
    { name: 'Deal Room', href: '#deal-room' },
    { name: 'The Concert', href: '#concert' },
  ];

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-500 px-6 md:px-12 ${
        isScrolled ? 'py-4 bg-dark/90 backdrop-blur-xl border-b border-zinc-800' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <img 
            src="https://res.cloudinary.com/dn7esger9/image/upload/v1774406117/BOC-Black_tedsrz.png" 
            alt="Ambition Fest 2026" 
            className="h-8 md:h-10 w-auto object-contain"
          />
          <div className="hidden lg:block h-6 w-[1px] bg-zinc-800 mx-2" />
          <span className="hidden lg:block font-display text-[10px] tracking-[0.3em] text-zinc-500 mt-1">
            LUSAKA • 2026
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-display text-[11px] font-bold tracking-[0.2em] text-zinc-400 hover:text-gold transition-colors uppercase relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          
          <button className="group flex items-center gap-2 bg-gold text-black font-display font-black text-[11px] tracking-widest px-8 py-3 hover:bg-white transition-all duration-300">
            APPLY NOW <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 h-screen bg-dark z-[-1] flex flex-col justify-center px-10"
          >
            <div className="space-y-8">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-display text-3xl font-black text-white hover:text-gold uppercase tracking-tighter"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="w-full py-5 bg-gold text-black font-display font-black tracking-widest mt-10"
              >
                SECURE YOUR SEAT
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}