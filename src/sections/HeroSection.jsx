import { motion } from 'framer-motion';
import PowderBackground from '../components/PowderBackground.jsx';
import FloatingImage from '../components/FloatingImage.jsx';
import CTAButton from '../components/CTAButton.jsx';
import heroBillboard from '../assets/images/hero-billboard.jpg';
import heroLaptop from '../assets/mockups/hero-laptop.jpg';
import heroPoster from '../assets/images/hero-poster.jpg';

const lineVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay: 0.08 + i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function HeroSection({ onContact, onApply }) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-14 sm:pb-28 md:pt-16 md:pb-36"
    >
      {/* Organic Neon Green (upper-left & left) and Bright Red (bottom-right) Powder Particle Textures */}
      <PowderBackground
        layers={[
          {
            variant: 'neon-tl',
            className: '-top-24 -left-24 w-[420px] sm:w-[580px] md:w-[680px] opacity-90',
            opacity: 0.9,
            duration: 16,
          },
          {
            variant: 'neon-left',
            className: 'top-[28%] -left-28 w-[340px] sm:w-[480px] md:w-[560px] opacity-80',
            opacity: 0.8,
            duration: 19,
          },
          {
            variant: 'red-br',
            className: '-bottom-24 -right-24 w-[420px] sm:w-[580px] md:w-[700px] opacity-85',
            opacity: 0.85,
            duration: 17,
          },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 md:px-12">
        {/* Editorial Three-Line Oversized Headline with Integrated Floating Image Cards */}
        <h1 className="mx-auto text-center font-display font-light text-[#363636] tracking-[-0.045em] leading-[1.06] text-[44px] sm:text-[66px] md:text-[86px] lg:text-[108px] xl:text-[124px]">
          {/* Line 1: Creative [Billboard] agency */}
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 md:gap-x-7 gap-y-2"
          >
            <span>Creative</span>
            <FloatingImage
              src={heroBillboard}
              alt="Lokara Agency creative outdoor advertising billboard"
              rotate={-4}
              delay={0.22}
              floatDistance={7}
              floatDuration={6.4}
              priority
              className="inline-block w-[86px] h-[56px] sm:w-[135px] sm:h-[86px] md:w-[175px] md:h-[112px] lg:w-[215px] lg:h-[136px] shrink-0"
            />
            <span>agency</span>
          </motion.span>

          {/* Line 2: that [Laptop] makes brands */}
          <motion.span
            custom={1}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 md:gap-x-7 gap-y-2"
          >
            <span>that</span>
            <FloatingImage
              src={heroLaptop}
              alt="Laptop displaying modern brand website design"
              rotate={3.5}
              delay={0.34}
              floatDistance={8}
              floatDuration={7.2}
              priority
              className="inline-block w-[78px] h-[62px] sm:w-[118px] sm:h-[92px] md:w-[152px] md:h-[118px] lg:w-[186px] lg:h-[144px] shrink-0"
            />
            <span>makes brands</span>
          </motion.span>

          {/* Line 3: stand [Beauty] out */}
          <motion.span
            custom={2}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 md:gap-x-7 gap-y-2"
          >
            <span>stand</span>
            <FloatingImage
              src={heroPoster}
              alt="Lokara Digital neon green geometric brand poster"
              rotate={-3}
              delay={0.46}
              floatDistance={6}
              floatDuration={6.8}
              priority
              className="inline-block w-[68px] h-[80px] sm:w-[104px] sm:h-[122px] md:w-[134px] md:h-[156px] lg:w-[162px] lg:h-[188px] shrink-0"
            />
            <span>out</span>
          </motion.span>
        </h1>

        {/* Centered CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="mt-11 sm:mt-14 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          <CTAButton variant="secondary" onClick={onContact}>
            Contact us
          </CTAButton>
          <CTAButton variant="primary" onClick={onApply}>
            Apply now
          </CTAButton>
        </motion.div>
      </div>
    </section>
  );
}
