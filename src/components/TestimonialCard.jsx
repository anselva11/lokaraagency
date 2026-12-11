import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * Premium editorial testimonial card with floating circular/rounded portrait above the card,
 * five-star rating row, and highlighted red active state vs pastel light blue side state.
 */
export default function TestimonialCard({ testimonial, isCenter = false, onClick }) {
  const isRed = isCenter || testimonial.variant === 'red';

  return (
    <motion.article
      layout
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col justify-between rounded-[30px] md:rounded-[34px] px-7 pb-8 pt-14 sm:px-9 sm:pb-10 sm:pt-16 transition-all duration-300 cursor-pointer select-none ${
        isRed
          ? 'bg-[#FA354B] text-white shadow-[0_28px_64px_rgba(250,53,75,0.22)]'
          : 'bg-[#DDE8FF] text-[#363636]'
      } ${isCenter ? 'min-h-[340px] sm:min-h-[370px]' : 'min-h-[300px] sm:min-h-[320px] opacity-90 hover:opacity-100'}`}
    >
      {/* Floating Portrait Image Above Card */}
      <div className="absolute -top-9 left-7 sm:left-9 h-[72px] w-[72px] overflow-hidden rounded-[22px] border-4 border-white bg-white shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
        <img
          src={testimonial.avatar}
          alt={`${testimonial.name} portrait`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* 5-Star Rating */}
      <div>
        <div
          aria-label={`${testimonial.rating} out of 5 stars`}
          className="mb-5 flex items-center gap-1"
        >
          {Array.from({ length: testimonial.rating }).map((_, idx) => (
            <Star
              key={idx}
              className={`h-4 w-4 fill-current ${
                isRed ? 'text-white' : 'text-[#FA354B]'
              }`}
            />
          ))}
        </div>

        {/* Review Quote */}
        <p
          className={`leading-[1.65] tracking-[-0.01em] ${
            isCenter
              ? 'text-[16px] sm:text-[18px] font-normal'
              : 'text-[14px] sm:text-[15px] font-normal text-[#363636]/85'
          }`}
        >
          “{testimonial.review}”
        </p>
      </div>

      {/* Author Attribution */}
      <div className="mt-7 pt-5 border-t border-current/15">
        <p className="font-display text-[17px] font-medium tracking-[-0.02em]">
          {testimonial.name}
        </p>
        <p
          className={`text-[13px] ${
            isRed ? 'text-white/80' : 'text-[#363636]/65'
          }`}
        >
          {testimonial.position}
        </p>
      </div>
    </motion.article>
  );
}
