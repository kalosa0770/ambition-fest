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
  return (
    <div className="bg-dark min-h-screen">
      {/* GLOBAL HEADER: Pinned to the top */}
      <header className="fixed top-0 left-0 w-full z-[100]">
        {/* Top Strip: Countdown */}
        <div className="bg-black py-2.5 border-b border-zinc-900 flex justify-center items-center">
          <Countdown />
        </div>
        
        {/* Main Nav: Sits below Countdown */}
        <Navbar />
      </header>
      
      {/* Main Content: 
        We add pt-32 (padding-top) so the Hero isn't hidden 
        under the fixed header.
      */}
      <main className="pt-20 md:pt-32">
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