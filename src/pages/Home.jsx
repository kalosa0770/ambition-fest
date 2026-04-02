import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import NarrativeSoul from '../components/NarrativeSoul'; // Pillar I
import FoundersForge from '../components/FoundersForge'; // Pillar II
import CorporateEngine from '../components/CorporateEngine'; // Pillar III
import DealRoom from '../components/DealRoom'; // Pillar IV
import ConcertHope from '../components/ConcertHope'; // Pillar V
import VisionGrounding from '../components/VisionGrounding'; // Context
import Partners from '../components/Partners';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-dark">
      <Navbar />
      <Hero />
      <NarrativeSoul />
      <FoundersForge />
      <CorporateEngine />
      <VisionGrounding />
      <DealRoom />
      <ConcertHope />
      <Partners />
      <Footer />
    </div>
  );
}