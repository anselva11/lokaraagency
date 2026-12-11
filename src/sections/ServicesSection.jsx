import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard.jsx';
import { servicesData } from '../data/services.js';

export default function ServicesSection({ onInquireService }) {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 md:py-36 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="font-display text-[44px] sm:text-[62px] md:text-[78px] font-light tracking-[-0.04em] leading-[1.02] text-[#363636]">
            Our Services
          </h2>
          <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#363636]/70 max-w-[380px]">
            Six integrated creative and engineering disciplines designed to elevate modern brands from identity to product scale.
          </p>
        </motion.div>

        {/* Overlapping Alternating Editorial Cards */}
        <div className="relative flex flex-col gap-7 lg:gap-0">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onInquire={onInquireService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
