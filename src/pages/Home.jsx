import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import NarrativeSoul from '../components/NarrativeSoul';
import FoundersForge from '../components/BuildersOfConsequence';
import CorporateEngine from '../components/CorporateEngine';
import DealRoom from '../components/DealRoom';
import ConcertHope from '../components/ConcertHope';
import VisionGrounding from '../components/VisionGrounding';
import Partners from '../components/Partners';
import Footer from '../components/Footer';
import Countdown from '../components/CountDown'; // Ensure casing matches filename
import AmbitionClass from '../components/AmbitionClass';

export default function Home() {

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-dark min-h-screen">
      {/* GLOBAL HEADER: Pinned to the top */}
      <header className="fixed top-0 left-0 w-full z-[100]">
        {/* Top Strip: Countdown */}
        <div className={` ${isScrolled ? 'bg-dark/95 backdrop-blur-xl' : 'bg-dark/70 backdrop-blur-xl'} py-2.5 border-b border-transparent flex justify-center items-center`}>
          <Countdown />
        </div>
        
        {/* Main Nav: Sits below Countdown */}
        <Navbar />
      </header>
      
      {/* Main Content: 
        We add pt-32 (padding-top) so the Hero isn't hidden 
        under the fixed header.
      */}
      <main className="pt-0">
        <Hero />
        <NarrativeSoul />
        <FoundersForge />
        <AmbitionClass />
        <CorporateEngine />
        <VisionGrounding />
        <DealRoom />
        <ConcertHope />
        <Partners />
      </main>

      <Footer />
    </div>
  );
}