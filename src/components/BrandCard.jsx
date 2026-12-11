import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

/**
 * Brand portfolio card featuring staggered vertical offset, rounded brand badge,
 * top-right circular video button, and smooth hover scale transition.
 */
export default function BrandCard({ brand, index, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative shrink-0 cursor-pointer ${brand.aspectClass} ${brand.offsetClass}`}
      onClick={() => onSelect?.(brand)}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[26px] md:rounded-[30px] bg-white shadow-[0_18px_45px_rgba(54,54,54,0.08)]">
        <img
          src={brand.image}
          alt={`${brand.name} — ${brand.category}`}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle gradient overlay at bottom for crisp badge contrast */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/25 to-transparent" />

        {/* Circular video icon on top-right */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(brand);
          }}
          aria-label={`Play ${brand.name} campaign preview`}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/92 text-[#363636] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#3735F5] group-hover:text-white"
        >
          <Play className="h-4 w-4 fill-current ml-0.5" />
        </button>

        {/* White rounded brand label */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
          <div className="inline-flex flex-col rounded-2xl bg-white/95 backdrop-blur-sm px-4 py-2 shadow-sm">
            <span className="font-display text-[15px] font-medium tracking-[-0.02em] text-[#363636]">
              {brand.name}
            </span>
            <span className="text-[11px] font-normal text-[#363636]/60">
              {brand.category}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
