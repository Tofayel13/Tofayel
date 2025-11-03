
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { Pricing } from './components/Pricing';
import { AuditForm } from './components/AuditForm';
import { Reviews } from './components/Reviews';
import { Quotes } from './components/Quotes';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { BackgroundParticles } from './components/BackgroundParticles';

function App() {
  const [isChatbotVisible, setChatbotVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show chatbot after scrolling halfway down the first screen height
      if (window.scrollY > window.innerHeight / 2) {
        setChatbotVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-gradient-to-b from-violet-950 via-black to-black text-gray-200 font-sans relative overflow-x-hidden">
      <BackgroundParticles />
      <Header />
      <main className="relative z-10">
        <Services />
        <CaseStudies />
        <Pricing />
        <AuditForm />
        <Reviews />
        <Quotes />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      {isChatbotVisible && <Chatbot />}
    </div>
  );
}

export default App;
