import { motion } from 'framer-motion';
import { Gem } from 'lucide-react';
import CaseCarousel from '../components/CaseCarousel.jsx';
import { casesData } from '../data/cases.js';

export default function CasesSection() {
  return (
    <section id="cases" className="relative bg-white py-20 sm:py-28 md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
        {/* Header Row */}
        <div className="mb-12 sm:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <h2 className="font-display text-[44px] sm:text-[64px] md:text-[78px] font-light tracking-[-0.04em] leading-[1.03] text-[#363636]">
              Our cases
            </h2>
            {/* Red rounded square with diamond icon */}
            <span className="inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#FA354B] text-white shadow-[0_12px_28px_rgba(250,53,75,0.28)]">
              <Gem className="h-6 w-6 sm:h-7 sm:w-7 stroke-[1.75]" />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pb-2"
          >
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#363636]/78 max-w-[420px]">
              A clear strategy, consistent execution, and measurable brand growth.
            </p>
          </motion.div>
        </div>

        {/* Interactive Case Study Carousel */}
        <CaseCarousel cases={casesData} />
      </div>
    </section>
  );
}
