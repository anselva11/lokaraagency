import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import BrandCarousel from '../components/BrandCarousel.jsx';
import { brandsData } from '../data/brands.js';

export default function BrandsSection({ onSelectBrand }) {
  return (
    <section
      id="brands"
      className="relative overflow-hidden py-16 sm:py-24 md:py-28 rounded-[34px] md:rounded-[46px] mx-2 sm:mx-4 md:mx-6"
      style={{
        background: 'linear-gradient(180deg, #F3FFE0 0%, #E1FFAD 55%, #F7FFEB 100%)',
      }}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12 mb-10 sm:mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-[44px] sm:text-[62px] md:text-[76px] lg:text-[84px] font-light tracking-[-0.04em] leading-[1.03] text-[#363636]">
              <span className="inline-flex items-center gap-3 sm:gap-4">
                <span>Brands</span>
                <span
                  aria-label="energy"
                  className="inline-flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#CCFF00] shadow-sm"
                >
                  <Zap className="h-6 w-6 sm:h-7 sm:w-7 fill-[#363636] text-[#363636]" />
                </span>
                <span>we</span>
              </span>
              <span className="block">work with</span>
            </h2>
          </motion.div>

          {/* Right Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pb-2"
          >
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#363636]/78 max-w-[440px]">
              We partner with ambitious brands to craft bold identities, powerful visuals, and ideas that stand out in a crowded world.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Showcase */}
      <BrandCarousel brands={brandsData} onSelectBrand={onSelectBrand} />
    </section>
  );
}
