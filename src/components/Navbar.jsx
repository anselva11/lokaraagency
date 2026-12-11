import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import MobileNavigation from './MobileNavigation.jsx';

const LEFT_LINKS = [
  { label: 'Learn More', href: '#services' },
  { label: 'Partners', href: '#cases' },
];

const RIGHT_LINKS = [
  { label: 'Brands', href: '#brands' },
  { label: 'Locations', action: 'locations' },
];

export default function Navbar({ onOpenLocations, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, item) => {
    if (item.action === 'locations') {
      e.preventDefault();
      onOpenLocations?.();
      return;
    }
    if (item.href?.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 rounded-t-[28px] md:rounded-t-[40px] ${
          scrolled
            ? 'bg-white/92 backdrop-blur-md border-b border-[#363636]/5'
            : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-5 sm:px-8 md:px-12 md:py-6"
        >
          {/* Left Desktop Links */}
          <div className="hidden md:flex items-center gap-9 lg:gap-12 flex-1">
            {LEFT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className="group relative text-[14px] font-normal tracking-[-0.01em] text-[#363636]/85 transition-colors hover:text-[#3735F5]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#3735F5] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex md:hidden flex-1">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#363636]/15 bg-white/80 text-[#363636] transition-colors hover:border-[#3735F5] hover:text-[#3735F5]"
            >
              <Menu className="h-5 w-5 stroke-[1.75]" />
            </button>
          </div>

          {/* Centered Brand Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => handleLinkClick(e, { href: '#hero' })}
            whileHover={{ scale: 1.02 }}
            className="font-display text-[20px] sm:text-[22px] font-medium tracking-[-0.03em] text-[#363636] select-none"
          >
            Lokara Agency
          </motion.a>

          {/* Right Desktop Links */}
          <div className="hidden md:flex items-center justify-end gap-9 lg:gap-12 flex-1">
            {RIGHT_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href || '#locations'}
                onClick={(e) => handleLinkClick(e, item)}
                className="group relative text-[14px] font-normal tracking-[-0.01em] text-[#363636]/85 transition-colors hover:text-[#3735F5]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#3735F5] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Mobile Right Quick Action */}
          <div className="flex md:hidden flex-1 justify-end">
            <button
              type="button"
              onClick={() => onOpenModal?.('apply')}
              className="rounded-full bg-[#3735F5] px-4 py-2 text-[12px] font-medium text-white transition-transform active:scale-95"
            >
              Apply
            </button>
          </div>
        </nav>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenLocations={() => {
          setMobileOpen(false);
          onOpenLocations?.();
        }}
        onOpenModal={(type) => {
          setMobileOpen(false);
          onOpenModal?.(type);
        }}
      />
    </>
  );
}
