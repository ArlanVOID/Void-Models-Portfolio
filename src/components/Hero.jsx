import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col justify-between overflow-hidden"
      style={{ backgroundImage: `url('/assets/Hero Section/2026-08-31_12.18.58.png')` }}
    >
      {/* Dark overlay gradients for text readability & visual depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-neutral-950 pointer-events-none" />

      {/* Spacer to push content below fixed header */}
      <div className="pt-32" />

      {/* Hero Content / Ambient Subtle Floating Details */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-end pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs md:text-sm font-semibold tracking-wider uppercase backdrop-blur-md mb-4 shadow-lg shadow-amber-950/40">
            Professional Minecraft 3D Modeler
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-outfit drop-shadow-2xl leading-tight">
            Crafting Immersive <br />
            <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              Minecraft Experiences
            </span>
          </h1>
          <p className="mt-4 text-base md:text-lg text-neutral-200 drop-shadow max-w-xl">
            Custom 3D models, high-tier armor sets, fantasy weapons & tools, custom plugin implementations built for premier Minecraft servers.
          </p>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="relative z-10 pb-8 flex flex-col items-center justify-center pointer-events-none"
      >
        <a
          href="#reviews"
          className="pointer-events-auto flex flex-col items-center text-amber-400/80 hover:text-amber-300 transition-colors group"
        >
          <span className="text-xs uppercase tracking-widest font-mono text-neutral-400 mb-1 group-hover:text-amber-300 transition-colors">Scroll Down</span>
          <ChevronDown className="animate-bounce h-6 w-6 text-amber-400" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
