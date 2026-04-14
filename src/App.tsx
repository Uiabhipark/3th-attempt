import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';
import { BackgroundEffects } from './components/BackgroundEffects';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-black selection:text-white">
      <BackgroundEffects />
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <Gallery />
        <Testimonials />
        <Booking />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
