import { motion } from 'framer-motion';
import { Flame, Users } from 'lucide-react';
import PowderBackground from '../components/PowderBackground.jsx';
import FloatingImage from '../components/FloatingImage.jsx';
import CTAButton from '../components/CTAButton.jsx';
import personalBrand1 from '../assets/images/personal-brand-1.jpg';
import personalBrand2 from '../assets/images/personal-brand-2.jpg';

export default function PersonalBrandingSection({ onApply }) {
  return (
    <section id="personal-branding" className="py-10 sm:py-14 px-2 sm:px-4 md:px-6 bg-white">
      <div className="relative mx-auto max-w-[1340px] overflow-hidden rounded-[34px] md:rounded-[46px] bg-[#CCFF00] px-5 py-16 sm:px-10 sm:py-24 md:px-16 md:py-28">
        {/* Neon green powder texture around edges */}
        <PowderBackground
          layers={[
            {
              variant: 'neon-tl',
              className: '-top-20 -left-20 w-[440px] opacity-85 mix-blend-soft-light',
              opacity: 0.85,
              duration: 15,
            },
            {
              variant: 'neon-left',
              className: '-bottom-24 -right-24 rotate-180 w-[460px] opacity-80 mix-blend-soft-light',
              opacity: 0.8,
              duration: 18,
            },
          ]}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] text-center">
          {/* Floating social media campaign images & icon badges (desktop positioning + mobile clean row) */}
          <div className="mb-8 flex items-center justify-center gap-4 lg:hidden">
            <div className="h-20 w-20 overflow-hidden rounded-2xl border-2 border-white shadow-md -rotate-3">
              <img src={personalBrand1} alt="Creator campaign" className="h-full w-full object-cover" />
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FA354B] text-white shadow-md">
              <Flame className="h-5 w-5" />
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3735F5] text-white shadow-md">
              <Users className="h-5 w-5" />
            </span>
            <div className="h-20 w-24 overflow-hidden rounded-2xl border-2 border-white shadow-md rotate-3">
              <img src={personalBrand2} alt="Social feed flatlay" className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Desktop floating accents */}
          <div className="hidden lg:block">
            <FloatingImage
              src={personalBrand1}
              alt="Personal brand studio editorial campaign"
              rotate={-6}
              delay={0.15}
              floatDistance={7}
              className="absolute -left-4 -top-6 w-[148px] h-[182px] border-4 border-white"
            />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-12 bottom-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FA354B] text-white shadow-[0_14px_30px_rgba(250,53,75,0.3)] -rotate-6"
            >
              <Flame className="h-6 w-6" />
            </motion.div>

            <FloatingImage
              src={personalBrand2}
              alt="Personal brand social grid and desk flatlay"
              rotate={5}
              delay={0.25}
              floatDistance={8}
              className="absolute -right-4 bottom-2 w-[170px] h-[138px] border-4 border-white"
            />
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-14 -top-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3735F5] text-white shadow-[0_14px_30px_rgba(55,53,245,0.3)] rotate-6"
            >
              <Users className="h-6 w-6" />
            </motion.div>
          </div>

          {/* Oversized Charcoal Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[820px] font-display text-[32px] sm:text-[48px] md:text-[58px] lg:text-[64px] font-light tracking-[-0.04em] leading-[1.09] text-[#363636]"
          >
            We help you build
            <br className="hidden sm:inline" /> a strong personal brand
            <br className="hidden sm:inline" /> while growing a loyal
            <br className="hidden sm:inline" /> and engaged audience around it
          </motion.h2>

          {/* Centered Apply Now CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-10 sm:mt-12 flex justify-center"
          >
            <CTAButton variant="primary" onClick={onApply}>
              Apply now
            </CTAButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
