import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useImageModal } from '../context/ImageModalContext';

const highlightImages = [
  '/assets/Highlights/2026-05-02_00.08.10.png',
  '/assets/Highlights/2024-12-05_13.14.15.png',
  '/assets/Highlights/2025-05-17_14.38.02.png',
  '/assets/Highlights/2025-05-28_00.50.23.png',
  '/assets/Highlights/2025-11-10_22.34.45.png',
  '/assets/Highlights/2025-12-21_11.18.59.png',
  '/assets/Highlights/2026-03-07_22.09.50.png',
  '/assets/Highlights/2026-04-02_22.41.01.png',
  '/assets/Highlights/2026-04-02_22.51.45.png',
  '/assets/Highlights/2026-04-16_02.21.21.png',
  '/assets/Highlights/2026-05-08_21.26.21.png',
  '/assets/Highlights/2026-05-09_20.28.01.png',
  '/assets/Highlights/2026-07-16_02.35.59.png',
  '/assets/Highlights/2026-07-16_02.38.51.png',
  '/assets/Highlights/2026-07-24_15.04.24.png',
];

const AUTOPLAY_INTERVAL = 4500; // Slower, relaxed interval

const Highlights = () => {
  const { openGallery } = useImageModal();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const intervalRef = useRef(null);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === highlightImages.length - 1 ? 0 : prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? highlightImages.length - 1 : prev - 1));
  }, []);

  // Auto-play (runs only when modal is closed)
  const startAutoPlay = useCallback(() => {
    clearInterval(intervalRef.current);
    if (!isModalOpen) {
      intervalRef.current = setInterval(goNext, AUTOPLAY_INTERVAL);
    }
  }, [goNext, isModalOpen]);

  useEffect(() => {
    if (isModalOpen) {
      clearInterval(intervalRef.current);
    } else {
      startAutoPlay();
    }
    return () => clearInterval(intervalRef.current);
  }, [startAutoPlay, isModalOpen]);

  const handlePrev = () => {
    goPrev();
    startAutoPlay();
  };

  const handleNext = () => {
    goNext();
    startAutoPlay();
  };

  const handleImageClick = () => {
    setIsModalOpen(true);
    clearInterval(intervalRef.current);

    openGallery({
      images: highlightImages,
      currentIndex: currentIndex,
      onChange: (newIdx) => {
        setCurrentIndex(newIdx);
      },
      onClose: () => {
        setIsModalOpen(false);
      },
    });
  };

  return (
    <section id="highlights" className="py-24 bg-[#18181a] relative text-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Title */}
        <h2 className="text-3xl md:text-5xl font-sans text-center text-white mb-12 tracking-tight">
          Highlights
        </h2>

        {/* Gallery Container with Arrows Outside */}
        <div className="relative flex items-center justify-center">
          
          {/* Left Arrow */}
          <button 
            onClick={handlePrev}
            className="absolute -left-6 md:-left-12 lg:-left-16 z-20 hover:scale-125 transition-all focus:outline-none p-2"
            style={{ color: '#C9A84C' }}
            aria-label="Previous Highlight"
          >
            <ChevronLeft size={48} strokeWidth={2.5} />
          </button>

          {/* Central Image Box with Ultra-Smooth Crossfade */}
          <div
            className="w-full max-w-4xl rounded-sm overflow-hidden aspect-video relative bg-neutral-900"
            style={{ border: '2px solid #C9A84C' }}
          >
            <AnimatePresence>
              <motion.img
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0, ease: 'easeInOut' }}
                src={highlightImages[currentIndex]}
                alt={`Highlight showcase ${currentIndex + 1}`}
                onClick={handleImageClick}
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              />
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button 
            onClick={handleNext}
            className="absolute -right-6 md:-right-12 lg:-right-16 z-20 hover:scale-125 transition-all focus:outline-none p-2"
            style={{ color: '#C9A84C' }}
            aria-label="Next Highlight"
          >
            <ChevronRight size={48} strokeWidth={2.5} />
          </button>

        </div>

      </div>
    </section>
  );
};

export default Highlights;
