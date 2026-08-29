import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Reviews from './components/Reviews';
import Highlights from './components/Highlights';
import LastProjects from './components/LastProjects';
import ZeroArea from './components/ZeroArea';
import MagnaArea from './components/MagnaArea';
import Footer from './components/Footer';
import { ImageModalProvider } from './context/ImageModalContext';

function App() {
  return (
    <ImageModalProvider>
      <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-amber-500 selection:text-black">
      {/* Sticky Header Navbar */}
      <Navbar />

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Review Area */}
      <Reviews />

      {/* 3. Highlights Gallery */}
      <Highlights />

      {/* 4. Last Projects Grid */}
      <LastProjects />

      {/* 5. Zero Studio Area */}
      <ZeroArea />

      {/* 6. Magnaverse Area */}
      <MagnaArea />

      {/* 7. Footer */}
      <Footer />
    </div>
  </ImageModalProvider>
  );
}

export default App;
