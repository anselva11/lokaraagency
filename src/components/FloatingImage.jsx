import { motion, useReducedMotion } from 'framer-motion';

/**
 * Editorial floating image card integrated into headlines or showcases.
 * Supports initial stagger reveal, rotation, and smooth floating animation.
 */
export default function FloatingImage({
  src,
  alt,
  className = '',
  rotate = 0,
  delay = 0.2,
  floatDistance = 6,
  floatDuration = 6,
  priority = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.92, rotate }}
      animate={
        shouldReduceMotion
          ? { opacity: 1, rotate }
          : {
              opacity: 1,
              y: [0, -floatDistance, 0],
              scale: 1,
              rotate: [rotate, rotate + 1.2, rotate],
            }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0.3 }
          : {
              opacity: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
              y: {
                duration: floatDuration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: delay + 0.4,
              },
              rotate: {
                duration: floatDuration * 1.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: delay + 0.4,
              },
            }
      }
      whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: rotate * 0.4 }}
      className={`overflow-hidden rounded-[18px] md:rounded-[22px] shadow-[0_14px_34px_rgba(0,0,0,0.08)] bg-white ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}
