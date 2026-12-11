import { motion } from 'framer-motion';
import PowderBackground from '../components/PowderBackground.jsx';
import FloatingImage from '../components/FloatingImage.jsx';
import CTAButton from '../components/CTAButton.jsx';
import footerCard1 from '../assets/images/footer-card-1.jpg';
import footerCard2 from '../assets/images/footer-card-2.jpg';

const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  x: 'https://x.com',
};

export default function FooterSection({ onContact, onApply, onOpenLegal }) {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-white pt-20 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-20 rounded-b-[28px] md:rounded-b-[40px]"
    >
      {/* Neon green powder texture on the left, Red powder texture on bottom-right */}
      <PowderBackground
        layers={[
          {
            variant: 'neon-left',
            className: '-left-28 top-6 w-[440px] sm:w-[600px] opacity-85',
            opacity: 0.85,
            duration: 18,
          },
          {
            variant: 'red-br',
            className: '-bottom-24 -right-24 w-[440px] sm:w-[620px] opacity-85',
            opacity: 0.85,
            duration: 16,
          },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
        {/* Centered Brand Name at the Top */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10 sm:mb-14"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#363636] hover:text-[#3735F5] transition-colors"
          >
            Lokara Agency
          </a>
        </motion.div>

        {/* Main Editorial Headline with Two Floating Visual Cards */}
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto text-center font-display font-light text-[#363636] tracking-[-0.045em] leading-[1.08] text-[42px] sm:text-[64px] md:text-[84px] lg:text-[102px] mb-16 sm:mb-24"
        >
          <span className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2">
            <span>Shape</span>
            <FloatingImage
              src={footerCard1}
              alt="Serene creative vision photography"
              rotate={-4}
              delay={0.15}
              floatDistance={6}
              className="inline-block w-[84px] h-[58px] sm:w-[132px] sm:h-[88px] md:w-[172px] md:h-[112px] shrink-0"
            />
            <span>the future</span>
          </span>
          <span className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2">
            <span>with</span>
            <FloatingImage
              src={footerCard2}
              alt="Sculptural 3D abstract studio art"
              rotate={4}
              delay={0.25}
              floatDistance={7}
              className="inline-block w-[82px] h-[58px] sm:w-[128px] sm:h-[88px] md:w-[164px] md:h-[112px] shrink-0"
            />
            <span>our agency</span>
          </span>
        </motion.h2>

        {/* Bottom Footer Bar: LEFT Terms/Policies, CENTER Contact/Apply, RIGHT Instagram/X */}
        <div className="pt-8 border-t border-[#363636]/10 grid grid-cols-1 md:grid-cols-3 items-center gap-6">
          {/* Left: Terms & Policies */}
          <div className="flex items-center justify-center md:justify-start gap-6 text-[13px] text-[#363636]/70">
            <button
              type="button"
              onClick={() => onOpenLegal?.('Terms of Use')}
              className="transition-colors hover:text-[#3735F5]"
            >
              Terms of use
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal?.('Privacy & Studio Policies')}
              className="transition-colors hover:text-[#3735F5]"
            >
              Policies
            </button>
          </div>

          {/* Center: Contact us & Apply now */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <CTAButton variant="secondary" onClick={onContact}>
              Contact us
            </CTAButton>
            <CTAButton variant="primary" onClick={onApply}>
              Apply now
            </CTAButton>
          </div>

          {/* Right: Instagram & X icons */}
          <div className="flex items-center justify-center md:justify-end gap-3">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lokara Agency on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#363636]/15 bg-white text-[#363636] transition-all hover:border-[#3735F5] hover:bg-[#3735F5] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5"
                width="18"
                height="18"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lokara Agency on X"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#363636]/15 bg-white text-[#363636] transition-all hover:border-[#3735F5] hover:bg-[#3735F5] hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
