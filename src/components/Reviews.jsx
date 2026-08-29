import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { loadReviewData, starIconSrc } from '../data/reviews';

const { reviews: baseReviews, featuredClients } = loadReviewData();

const Reviews = () => {
  const reviewCount = baseReviews.length;
  const extendedReviews = useMemo(() => {
    if (reviewCount === 0) return [];
    return [...baseReviews, ...baseReviews, ...baseReviews];
  }, [reviewCount]);

  const [currentIndex, setCurrentIndex] = useState(reviewCount);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const resetTimerRef = useRef(null);

  const resetPosition = useCallback((targetIndex) => {
    setIsTransitioning(false);
    setCurrentIndex(targetIndex);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
    });
  }, []);

  const handleNext = useCallback(() => {
    if (reviewCount === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => {
      const next = prev + 1;
      clearTimeout(resetTimerRef.current);
      if (next >= reviewCount * 2) {
        resetTimerRef.current = setTimeout(() => {
          resetPosition(next - reviewCount);
        }, 520);
      }
      return next;
    });
  }, [resetPosition, reviewCount]);

  const handlePrev = useCallback(() => {
    if (reviewCount === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => {
      const next = prev - 1;
      clearTimeout(resetTimerRef.current);
      if (next < reviewCount) {
        resetTimerRef.current = setTimeout(() => {
          resetPosition(next + reviewCount);
        }, 520);
      }
      return next;
    });
  }, [resetPosition, reviewCount]);

  useEffect(() => {
    const startTimer = () => {
      clearInterval(timerRef.current);
      if (!isPaused && !document.hidden && reviewCount > 0) {
        timerRef.current = setInterval(handleNext, 4000);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearInterval(timerRef.current);
      } else {
        setCurrentIndex((prev) => {
          if (reviewCount === 0) return 0;
          if (prev >= reviewCount * 2 || prev < reviewCount) {
            return (prev % reviewCount) + reviewCount;
          }
          return prev;
        });
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(timerRef.current);
      clearTimeout(resetTimerRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [handleNext, isPaused, reviewCount]);

  return (
    <section id="reviews" className="py-20 bg-[#1c1b18] border-y border-amber-500/30 relative overflow-hidden">
      <div className="max-w-[1700px] mx-auto px-4 md:px-12">
        <h2 className="text-2xl md:text-4xl font-sans font-normal text-white text-center tracking-wide mb-10">
          Trusted by the best of minecraft community!
        </h2>

        {featuredClients.length > 0 && (
          <div className="flex items-center justify-center flex-wrap gap-8 md:gap-14 mb-16">
            {featuredClients.map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="group relative flex items-center justify-center transition-transform duration-300 hover:scale-110"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-16 md:h-20 w-auto object-contain drop-shadow-md mix-blend-lighten filter brightness-95 group-hover:brightness-110 transition-all"
                />
              </div>
            ))}
          </div>
        )}

        <div
          className="relative px-8 md:px-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            onClick={handlePrev}
            className="absolute left-0 md:left-2 top-1/2 -translate-y-1/2 z-20 text-amber-500 hover:text-amber-400 hover:scale-125 transition-all focus:outline-none cursor-pointer disabled:opacity-30"
            aria-label="Previous Review"
            disabled={reviewCount === 0}
          >
            <ChevronLeft size={44} strokeWidth={2.5} />
          </button>

          <div className="overflow-hidden w-full rounded-2xl">
            {reviewCount === 0 ? (
              <p className="text-center text-neutral-400 py-16">
                No reviews yet. Add entries in Reviews/Reviews.yml
              </p>
            ) : (
              <div
                className={`flex gap-6 ${isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}`}
                style={{
                  transform: `translateX(calc(-${currentIndex} * (100% / 4 + 6px)))`,
                }}
              >
                {extendedReviews.map((item, idx) => (
                  <article
                    key={`${item.id}-${idx}`}
                    className="flex-none w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] min-h-[240px] rounded-[18px] px-6 py-5 flex flex-col justify-between border"
                    style={{
                      backgroundColor: item.colors.background,
                      borderColor: item.colors.border,
                    }}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <h3 className="text-white text-[17px] font-bold leading-tight">
                          Client: {item.client}
                        </h3>
                        {item.logo && (
                          <img
                            src={item.logo}
                            alt=""
                            className="h-9 w-9 object-contain shrink-0 mix-blend-lighten"
                          />
                        )}
                      </div>
                      <p className="text-[#cfc8be] text-[13.5px] leading-[1.55]">
                        "{item.text}"
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-[3px] mt-6">
                      {Array.from({ length: item.stars }).map((_, i) => (
                        <img
                          key={i}
                          src={starIconSrc}
                          alt=""
                          className="h-[18px] w-[18px] object-contain mix-blend-lighten"
                        />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleNext}
            className="absolute right-0 md:right-2 top-1/2 -translate-y-1/2 z-20 text-amber-500 hover:text-amber-400 hover:scale-125 transition-all focus:outline-none cursor-pointer disabled:opacity-30"
            aria-label="Next Review"
            disabled={reviewCount === 0}
          >
            <ChevronRight size={44} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
