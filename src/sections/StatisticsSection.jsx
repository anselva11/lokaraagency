import { motion } from 'framer-motion';
import AnimatedCounter from '../components/AnimatedCounter.jsx';
import PowderBackground from '../components/PowderBackground.jsx';

const STATS = [
  {
    id: 'brands',
    value: 500,
    prefix: '',
    suffix: '+',
    label: 'Brands',
    color: '#3735F5', // Blue first statistic
  },
  {
    id: 'projects',
    value: 1000,
    prefix: '',
    suffix: '+',
    label: 'Projects',
    color: '#363636', // Charcoal
  },
  {
    id: 'earned',
    value: 10,
    prefix: '$',
    suffix: 'M+',
    label: 'Earned by brands',
    color: '#FA354B', // Red third statistic
  },
  {
    id: 'countries',
    value: 100,
    prefix: '',
    suffix: '+',
    label: 'Countries',
    color: '#363636', // Charcoal
  },
];

export default function StatisticsSection() {
  return (
    <section
      id="numbers"
      className="relative overflow-hidden bg-white py-20 sm:py-28 md:py-36"
    >
      {/* Light blue particle textures at the bottom */}
      <PowderBackground
        layers={[
          {
            variant: 'blue-bottom',
            className: '-bottom-24 left-1/2 -translate-x-1/2 w-[920px] md:w-[1250px] opacity-90',
            opacity: 0.9,
            duration: 18,
          },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
        {/* Centered Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[660px] text-center mb-14 sm:mb-20"
        >
          <h2 className="font-display text-[42px] sm:text-[58px] md:text-[72px] font-light tracking-[-0.04em] leading-[1.04] text-[#363636] mb-4">
            Numbers that speak
          </h2>
          <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#363636]/72">
            Impressive metrics that prove our effectiveness across strategy, design, and growth.
          </p>
        </motion.div>

        {/* Four Horizontal Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 sm:gap-x-10 text-center">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col items-center justify-center px-2 py-4"
            >
              <div
                style={{ color: stat.color }}
                className="font-display text-[48px] sm:text-[64px] md:text-[78px] font-light tracking-[-0.045em] leading-none mb-3"
              >
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-[14px] sm:text-[16px] font-normal text-[#363636]/75">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-[11px] text-[#363636]/45">
          * Illustrative agency demonstration metrics shown prior to verified portfolio publication.
        </p>
      </div>
    </section>
  );
}
