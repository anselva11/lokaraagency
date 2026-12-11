import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import CTAButton from './CTAButton.jsx';

const MOBILE_ITEMS = [
  { label: 'Learn More', href: '#services' },
  { label: 'Partners', href: '#cases' },
  { label: 'Brands', href: '#brands' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Locations', action: 'locations' },
];

export default function MobileNavigation({
  isOpen,
  onClose,
  onOpenLocations,
  onOpenModal,
}) {
  const handleNavigate = (item) => {
    if (item.action === 'locations') {
      onOpenLocations?.();
      return;
    }
    onClose();
    if (item.href) {
      setTimeout(() => {
        const el = document.querySelector(item.href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col bg-white p-6 md:hidden"
        >
          <div className="flex items-center justify-between pb-6 border-b border-[#363636]/10">
            <span className="font-display text-[22px] font-medium tracking-[-0.03em] text-[#363636]">
              Lokara Agency
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#363636]/15 text-[#363636]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-6">
            {MOBILE_ITEMS.map((item, idx) => (
              <motion.button
                key={item.label}
                type="button"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.3 }}
                onClick={() => handleNavigate(item)}
                className="flex items-center justify-between text-left font-display text-[32px] font-light tracking-[-0.03em] text-[#363636] hover:text-[#3735F5]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-6 w-6 opacity-40" />
              </motion.button>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-[#363636]/10">
            <CTAButton
              variant="secondary"
              className="w-full"
              onClick={() => onOpenModal?.('contact')}
            >
              Contact us
            </CTAButton>
            <CTAButton
              variant="primary"
              className="w-full"
              onClick={() => onOpenModal?.('apply')}
            >
              Apply now
            </CTAButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
