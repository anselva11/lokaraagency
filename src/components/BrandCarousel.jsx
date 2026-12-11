import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import BrandCard from './BrandCard.jsx';

/**
 * Horizontal draggable & scrollable brand showcase with prev/next controls.
 */
export default function BrandCarousel({ brands, onSelectBrand }) {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const scrollByAmount = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.72, 420);
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const onMouseDown = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.3;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    scrollRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  const handleCardSelect = (brand) => {
    if (dragState.current.moved) return;
    onSelectBrand?.(brand);
  };

  return (
    <div className="relative">
      {/* Carousel Controls */}
      <div className="mb-6 flex items-center justify-end gap-3 px-5 sm:px-8 md:px-12">
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Previous brands"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#363636]/15 bg-white text-[#363636] transition-all hover:border-[#3735F5] hover:bg-[#3735F5] hover:text-white active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Next brands"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3735F5] text-white transition-all hover:bg-[#2927D9] active:scale-95"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Horizontal Drag & Snap Track */}
      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`no-scrollbar flex items-start gap-6 md:gap-8 overflow-x-auto px-5 sm:px-8 md:px-12 pb-8 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {brands.map((brand, idx) => (
          <BrandCard
            key={brand.id}
            brand={brand}
            index={idx}
            onSelect={handleCardSelect}
          />
        ))}
      </div>
    </div>
  );
}
