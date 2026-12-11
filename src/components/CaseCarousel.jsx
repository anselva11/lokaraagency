import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import CaseStudyCard from './CaseStudyCard.jsx';

/**
 * Interactive case study carousel featuring pink decorative side panels,
 * light blue central showcase container, and electric blue circular controls.
 */
export default function CaseCarousel({ cases }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % cases.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  const currentStudy = cases[activeIndex];

  return (
    <div className="relative flex items-center justify-center gap-4 lg:gap-6">
      {/* Left Neon Green Decorative Side Panel (desktop preview hint) */}
      <motion.button
        type="button"
        onClick={handlePrev}
        aria-label="Preview previous case"
        whileHover={{ scale: 1.03 }}
        className="hidden xl:flex h-[420px] w-[72px] shrink-0 items-center justify-center rounded-[32px] bg-[#CCFF00]/75 transition-colors hover:bg-[#CCFF00]"
      >
        <ArrowLeft className="h-5 w-5 text-[#363636]/70" />
      </motion.button>

      {/* Main Light Blue Rounded Container */}
      <div className="relative w-full max-w-[1060px] rounded-[34px] md:rounded-[44px] bg-[#DDE8FF] px-5 py-10 sm:px-10 sm:py-14 md:px-16 md:py-16 overflow-hidden">
        {/* Electric Blue Circular Navigation Buttons */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous case study"
          className="hidden sm:flex absolute left-7 top-1/2 -translate-y-1/2 z-30 h-12 w-12 items-center justify-center rounded-full bg-[#3735F5] text-white shadow-[0_10px_25px_rgba(55,53,245,0.28)] transition-transform hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next case study"
          className="hidden sm:flex absolute right-7 top-1/2 -translate-y-1/2 z-30 h-12 w-12 items-center justify-center rounded-full bg-[#3735F5] text-white shadow-[0_10px_25px_rgba(55,53,245,0.28)] transition-transform hover:scale-105 active:scale-95"
        >
          <ArrowRight className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStudy.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 36 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="px-1 sm:px-12"
          >
            <CaseStudyCard study={currentStudy} />
          </motion.div>
        </AnimatePresence>

        {/* Mobile Prev/Next + Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous case study"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-full bg-[#3735F5] text-white active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-center gap-2.5">
            {cases.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDirection(idx > activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                aria-label={`View ${item.brand} case study`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#3735F5]'
                    : 'w-2 bg-[#363636]/20 hover:bg-[#363636]/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next case study"
            className="flex sm:hidden h-10 w-10 items-center justify-center rounded-full bg-[#3735F5] text-white active:scale-95"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Right Neon Green Decorative Side Panel (desktop preview hint) */}
      <motion.button
        type="button"
        onClick={handleNext}
        aria-label="Preview next case"
        whileHover={{ scale: 1.03 }}
        className="hidden xl:flex h-[420px] w-[72px] shrink-0 items-center justify-center rounded-[32px] bg-[#CCFF00]/75 transition-colors hover:bg-[#CCFF00]"
      >
        <ArrowRight className="h-5 w-5 text-[#363636]/70" />
      </motion.button>
    </div>
  );
}
