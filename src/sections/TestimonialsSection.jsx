import { motion } from 'framer-motion';
import TestimonialCarousel from '../components/TestimonialCarousel.jsx';
import { testimonialsData } from '../data/testimonials.js';

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-20 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="font-display text-[44px] sm:text-[62px] md:text-[74px] font-light tracking-[-0.04em] leading-[1.04] text-[#363636] mb-3">
            Testimonials
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#363636]/72">
            What our clients say about working with us.
          </p>
        </motion.div>
      </div>

      <TestimonialCarousel testimonials={testimonialsData} />

      <p className="mt-6 text-center text-[11px] text-[#363636]/45 px-4">
        * Sample client testimonials displayed for demonstration purposes.
      </p>
    </section>
  );
}
