import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import StudioMockup from './StudioMockup.jsx';

/**
 * Editorial overlapping service card with large numbered heading, description,
 * detailed service capabilities list, and floating representative visual mockup.
 */
export default function ServiceCard({ service, index, onInquire }) {
  const isRight = service.align === 'right';

  return (
    <motion.article
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backgroundColor: service.background,
        color: service.textColor,
        zIndex: 10 + index,
      }}
      className={`relative w-full ${service.widthClass} ${
        isRight ? 'lg:ml-auto' : 'lg:mr-auto'
      } ${service.overlapClass} ${
        service.borderClass
      } rounded-[30px] md:rounded-[38px] p-7 sm:p-10 md:p-12 lg:p-14 transition-shadow duration-300`}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ${
          isRight ? '' : ''
        }`}
      >
        {/* Text Content */}
        <div
          className={`lg:col-span-7 ${
            isRight ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="flex items-baseline gap-4 mb-4">
            <span
              style={{ color: service.mutedColor }}
              className="font-display text-[18px] md:text-[22px] font-medium tracking-[-0.02em]"
            >
              {service.number}
            </span>
            <h3 className="font-display text-[32px] sm:text-[40px] md:text-[48px] font-light tracking-[-0.035em] leading-[1.06]">
              {service.title}
            </h3>
          </div>

          <p
            style={{ color: service.mutedColor }}
            className="text-[15px] sm:text-[16px] leading-[1.65] max-w-[540px] mb-7"
          >
            {service.description}
          </p>

          {/* Detailed Service List */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
            {service.services.map((item, idx) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 + idx * 0.04 }}
                style={{ backgroundColor: service.pillBg }}
                className="flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{
                    backgroundColor:
                      service.textColor === '#FFFFFF' ? '#FFFFFF' : '#3735F5',
                  }}
                />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onInquire?.(service)}
            className={`inline-flex items-center gap-2 text-[14px] font-medium tracking-[-0.01em] transition-opacity hover:opacity-75 ${
              service.textColor === '#FFFFFF' ? 'text-white' : 'text-[#3735F5]'
            }`}
          >
            <span>Start a {service.title} project</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Floating Representative Project Image / Mockup */}
        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className={`lg:col-span-5 flex items-center justify-center ${
            isRight ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {service.mockupType === 'image' ? (
            <div className="w-full max-w-[360px] overflow-hidden rounded-[24px] shadow-[0_24px_54px_rgba(38,38,38,0.12)]">
              <img
                src={service.mockupImage}
                alt={`${service.title} representative mockup`}
                loading="lazy"
                className="h-[240px] sm:h-[260px] w-full object-cover"
              />
            </div>
          ) : (
            <StudioMockup type={service.mockupType} />
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
