import { motion, useReducedMotion } from 'framer-motion';
import neonGreenTl from '../assets/textures/neon-green-tl.png';
import neonGreenLeft from '../assets/textures/neon-green-left.png';
import redPowderBr from '../assets/textures/red-powder-br.png';
import bluePowderBottom from '../assets/textures/blue-powder-bottom.png';

const TEXTURE_MAP = {
  'neon-tl': neonGreenTl,
  'neon-left': neonGreenLeft,
  'red-br': redPowderBr,
  'blue-bottom': bluePowderBottom,
};

/**
 * Renders organic powder particle PNG overlays with subtle ambient motion.
 */
export default function PowderBackground({ layers = [] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {layers.map((layer, index) => {
        const src = TEXTURE_MAP[layer.variant];
        if (!src) return null;

        return (
          <motion.img
            key={`${layer.variant}-${index}`}
            src={src}
            alt=""
            className={`absolute max-w-none pointer-events-none ${layer.className || ''}`}
            initial={{ opacity: layer.opacity ?? 0.9, scale: 1 }}
            animate={
              shouldReduceMotion
                ? { opacity: layer.opacity ?? 0.9 }
                : {
                    x: layer.driftX || [0, 8, -4, 0],
                    y: layer.driftY || [0, -6, 6, 0],
                    scale: [1, 1.025, 0.99, 1],
                  }
            }
            transition={{
              duration: layer.duration || 14 + index * 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}
