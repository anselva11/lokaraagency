import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import TestimonialCard from './TestimonialCard.jsx';

/**
 * Horizontal testimonial carousel with center-focused red card and partially visible side blue cards.
 */
export default function TestimonialCarousel({ testimonials }) {
  // Start with Marcus Carter (index 1) centered so Marcus is the red center card and Daniel/Aaron flank him
  const [centerIdx, setCenterIdx] = useState(1);

  const prevIdx = (centerIdx - 1 + testimonials.length) % testimonials.length;
  const nextIdx = (centerIdx + 1) % testimonials.length;

  const handlePrev = () => setCenterIdx(prevIdx);
  const handleNext = () => setCenterIdx(nextIdx);

  const ordered = [
    { item: testimonials[prevIdx], role: 'left', idx: prevIdx },
    { item: testimonials[centerIdx], role: 'center', idx: centerIdx },
    { item: testimonials[nextIdx], role: 'right', idx: nextIdx },
  ];

  return (
    <div className="relative w-full">
      {/* Desktop / Tablet 3-Card Stage with edge bleed look */}
      <div className="mx-auto max-w-[1440px] pt-12 pb-6 px-4 sm:px-6 lg:-mx-6 xl:-mx-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-7">
          {ordered.map(({ item, role, idx }) => {
            const isCenter = role === 'center';
            const spanClass = isCenter
              ? 'lg:col-span-6 z-20'
              : 'lg:col-span-3 hidden lg:block z-10';

            return (
              <motion.div
                key={`${item.id}-${role}`}
                layout
                initial={{ opacity: 0, scale: isCenter ? 0.96 : 0.92 }}
                animate={{
                  opacity: 1,
                  scale: isCenter ? 1 : 0.94,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={spanClass}
              >
                <TestimonialCard
                  testimonial={item}
                  isCenter={isCenter}
                  onClick={() => !isCenter && setCenterIdx(idx)}
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#363636]/15 bg-white text-[#363636] transition-all hover:border-[#3735F5] hover:bg-[#3735F5] hover:text-white active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCenterIdx(i)}
              aria-label={`Show ${t.name}'s testimonial`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === centerIdx ? 'w-7 bg-[#FA354B]' : 'w-2 bg-[#363636]/20'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3735F5] text-white transition-all hover:bg-[#2927D9] active:scale-95"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
