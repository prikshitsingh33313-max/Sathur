import { motion, useScroll, useSpring } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BrandStatement from './components/BrandStatement';
import FeaturedCollections from './components/FeaturedCollections';
import Craftsmanship from './components/Craftsmanship';
import SignaturePieces from './components/SignaturePieces';
import DesignProcess from './components/DesignProcess';
import SpacesTransformed from './components/SpacesTransformed';
import Testimonials from './components/Testimonials';
import AboutHouse from './components/AboutHouse';
import VisitShowroom from './components/VisitShowroom';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative w-full bg-ivory selection:bg-stone-muted selection:text-ivory">
      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-bronze origin-left z-50 mix-blend-difference"
        style={{ scaleX }}
      />
      
      <Navigation />
      
      <main>
        <Hero />
        <BrandStatement />
        <FeaturedCollections />
        <Craftsmanship />
        <SignaturePieces />
        <DesignProcess />
        <SpacesTransformed />
        <Testimonials />
        <AboutHouse />
        <VisitShowroom />
      </main>
      
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
