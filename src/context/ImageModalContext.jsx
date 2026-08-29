import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const ImageModalContext = createContext({
  openImage: () => {},
  openGallery: () => {},
  closeImage: () => {},
});

export const useImageModal = () => useContext(ImageModalContext);

export const ImageModalProvider = ({ children }) => {
  const [modalData, setModalData] = useState(null); 
  // modalData:
  // Single image: { type: 'single', src, alt }
  // Gallery: { type: 'gallery', images: [...], currentIndex: number, onChange: (idx) => void, onClose: () => void }

  const openImage = (src, alt = '') => {
    if (!src) return;
    setModalData({ type: 'single', src, alt });
  };

  const openGallery = ({ images, currentIndex = 0, onChange, onClose }) => {
    if (!images || images.length === 0) return;
    setModalData({
      type: 'gallery',
      images,
      currentIndex,
      onChange,
      onClose,
    });
  };

  const closeImage = useCallback(() => {
    if (modalData?.onClose) {
      modalData.onClose();
    }
    setModalData(null);
  }, [modalData]);

  const goNext = useCallback((e) => {
    if (e) e.stopPropagation();
    if (!modalData || modalData.type !== 'gallery') return;
    const nextIdx = modalData.currentIndex === modalData.images.length - 1 ? 0 : modalData.currentIndex + 1;
    setModalData((prev) => ({ ...prev, currentIndex: nextIdx }));
    if (modalData.onChange) {
      modalData.onChange(nextIdx);
    }
  }, [modalData]);

  const goPrev = useCallback((e) => {
    if (e) e.stopPropagation();
    if (!modalData || modalData.type !== 'gallery') return;
    const prevIdx = modalData.currentIndex === 0 ? modalData.images.length - 1 : modalData.currentIndex - 1;
    setModalData((prev) => ({ ...prev, currentIndex: prevIdx }));
    if (modalData.onChange) {
      modalData.onChange(prevIdx);
    }
  }, [modalData]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeImage();
      } else if (e.key === 'ArrowRight' && modalData?.type === 'gallery') {
        goNext();
      } else if (e.key === 'ArrowLeft' && modalData?.type === 'gallery') {
        goPrev();
      }
    };

    if (modalData) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalData, closeImage, goNext, goPrev]);

  const currentSrc = modalData?.type === 'gallery'
    ? modalData.images[modalData.currentIndex]
    : modalData?.src;

  const currentAlt = modalData?.type === 'gallery'
    ? `Gallery showcase ${modalData.currentIndex + 1}`
    : modalData?.alt || 'Visualização ampliada';

  return (
    <ImageModalContext.Provider value={{ openImage, openGallery, closeImage }}>
      {children}

      <AnimatePresence>
        {modalData && (
          <div className="fixed inset-0 z-[9999] select-none">
            
            {/* 1. DEDICATED FULLSCREEN BLUR LAYER (Pure full-screen blur, no darkening, disappears on close) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeImage}
              className="absolute inset-0 backdrop-blur-xl bg-black/10 cursor-zoom-out"
            />

            {/* 2. FOREGROUND LAYER (Contains only the crisp clean image and controls) */}
            <div 
              onClick={closeImage}
              className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 md:p-10 cursor-zoom-out pointer-events-auto"
            >
              
              {/* Gallery Left Arrow (Highlights only) */}
              {modalData.type === 'gallery' && (
                <button
                  onClick={goPrev}
                  aria-label="Imagem Anterior"
                  className="absolute left-3 sm:left-6 md:left-10 z-50 p-2 sm:p-3 text-amber-400 hover:text-amber-300 hover:scale-125 active:scale-95 transition-all duration-200 focus:outline-none drop-shadow cursor-pointer"
                >
                  <ChevronLeft size={48} strokeWidth={2.8} />
                </button>
              )}

              {/* Central Image Wrapper (Clean, no shadows, no borders, no dark boxes) */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative inline-flex items-center justify-center max-w-[88vw] max-h-[84vh] cursor-default"
              >
                {/* Golden Close Button placed OUTSIDE the image at top-right */}
                <button
                  onClick={closeImage}
                  aria-label="Fechar Imagem"
                  className="absolute -top-10 -right-2 sm:-top-11 sm:-right-6 md:-top-11 md:-right-10 z-50 p-1.5 text-amber-400 hover:text-amber-300 hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none cursor-pointer drop-shadow"
                >
                  <X size={36} strokeWidth={2.8} />
                </button>

                {/* Pure Clean Image */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSrc}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    src={currentSrc}
                    alt={currentAlt}
                    className="max-w-[88vw] max-h-[84vh] w-auto h-auto object-contain pointer-events-none"
                  />
                </AnimatePresence>
              </motion.div>

              {/* Gallery Right Arrow (Highlights only) */}
              {modalData.type === 'gallery' && (
                <button
                  onClick={goNext}
                  aria-label="Próxima Imagem"
                  className="absolute right-3 sm:right-6 md:right-10 z-50 p-2 sm:p-3 text-amber-400 hover:text-amber-300 hover:scale-125 active:scale-95 transition-all duration-200 focus:outline-none drop-shadow cursor-pointer"
                >
                  <ChevronRight size={48} strokeWidth={2.8} />
                </button>
              )}

            </div>

          </div>
        )}
      </AnimatePresence>
    </ImageModalContext.Provider>
  );
};
