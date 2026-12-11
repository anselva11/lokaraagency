import { motion } from 'framer-motion';

/**
 * Case study visual presentation inside the light-blue rounded rectangle.
 * Displays 3 overlapping presentation images above centered brand name and description.
 */
export default function CaseStudyCard({ study }) {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Three overlapping brand presentation images */}
      <div className="relative mx-auto mb-8 sm:mb-10 flex w-full max-w-[780px] items-center justify-center pt-2 sm:pt-4 pb-4 sm:pb-6 min-h-[200px] sm:min-h-[320px]">
        {/* Left tilted card */}
        <motion.div
          initial={{ opacity: 0, x: -30, rotate: -7 }}
          animate={{ opacity: 1, x: 0, rotate: -6 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          whileHover={{ y: -8, rotate: -3 }}
          className="relative z-10 -mr-6 sm:-mr-12 mt-5 sm:mt-6 w-[104px] sm:w-[210px] md:w-[240px] h-[142px] sm:h-[250px] overflow-hidden rounded-[18px] sm:rounded-[22px] bg-white shadow-[0_20px_45px_rgba(38,38,38,0.12)] border-[3px] sm:border-4 border-white"
        >
          <img
            src={study.images[0].src}
            alt={study.images[0].alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Center primary hero card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55 }}
          whileHover={{ y: -10, scale: 1.03 }}
          className="relative z-20 w-[134px] sm:w-[255px] md:w-[290px] h-[176px] sm:h-[300px] overflow-hidden rounded-[20px] sm:rounded-[26px] bg-white shadow-[0_28px_60px_rgba(38,38,38,0.16)] border-[3px] sm:border-4 border-white"
        >
          <img
            src={study.images[1].src}
            alt={study.images[1].alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Right tilted card */}
        <motion.div
          initial={{ opacity: 0, x: 30, rotate: 7 }}
          animate={{ opacity: 1, x: 0, rotate: 6 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          whileHover={{ y: -8, rotate: 3 }}
          className="relative z-10 -ml-6 sm:-ml-12 mt-6 sm:mt-8 w-[104px] sm:w-[210px] md:w-[240px] h-[142px] sm:h-[250px] overflow-hidden rounded-[18px] sm:rounded-[22px] bg-white shadow-[0_20px_45px_rgba(38,38,38,0.12)] border-[3px] sm:border-4 border-white"
        >
          <img
            src={study.images[2].src}
            alt={study.images[2].alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>

      {/* Category & Metric Tag */}
      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-[12px] font-medium text-[#3735F5]">
        <span>{study.category}</span>
        <span className="h-1 w-1 rounded-full bg-[#3735F5]/40" />
        <span className="text-[#363636]">{study.metrics}</span>
      </div>

      {/* Main Brand Name Centered */}
      <h3 className="font-display text-[36px] sm:text-[48px] md:text-[56px] font-medium tracking-[-0.04em] text-[#363636] mb-3">
        {study.brand}
      </h3>

      {/* Description Underneath */}
      <p className="mx-auto max-w-[580px] text-[15px] sm:text-[16px] leading-[1.65] text-[#363636]/78">
        {study.description}
      </p>
    </div>
  );
}
