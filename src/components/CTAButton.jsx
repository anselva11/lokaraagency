import { motion } from 'framer-motion';

/**
 * Reusable pill-shaped CTA button matching Muse.Studio visual specs.
 * Supports primary (Electric Blue #3735F5) and secondary (White with subtle border) variants.
 */
export default function CTAButton({
  children,
  variant = 'primary',
  onClick,
  href,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3735F5] focus-visible:ring-offset-2';

  const variantStyles = {
    primary:
      'bg-[#3735F5] text-white hover:bg-[#2927D9] active:bg-[#2220B8]',
    secondary:
      'bg-white text-[#363636] border border-[#D9D9D9] hover:border-[#363636] hover:bg-[#FAFAFA]',
    dark:
      'bg-[#363636] text-white hover:bg-[#1F1F1F]',
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={`${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`}
    >
      {children}
    </Component>
  );
}
