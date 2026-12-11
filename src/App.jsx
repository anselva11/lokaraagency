import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import InteractiveModal from './components/InteractiveModal.jsx';
import HeroSection from './sections/HeroSection.jsx';
import BrandsSection from './sections/BrandsSection.jsx';
import ServicesSection from './sections/ServicesSection.jsx';
import StatisticsSection from './sections/StatisticsSection.jsx';
import CasesSection from './sections/CasesSection.jsx';
import PersonalBrandingSection from './sections/PersonalBrandingSection.jsx';
import TestimonialsSection from './sections/TestimonialsSection.jsx';
import FooterSection from './sections/FooterSection.jsx';

export default function App() {
  const [modalState, setModalState] = useState(null);

  const openContact = () => setModalState({ type: 'contact' });
  const openApply = (defaultService) =>
    setModalState({
      type: 'apply',
      defaultService: typeof defaultService === 'string' ? defaultService : undefined,
    });
  const openLocations = () => setModalState({ type: 'locations' });
  const openBrandPreview = (brand) => setModalState({ type: 'brand', brand });
  const openLegal = (title) => setModalState({ type: 'legal', title });

  return (
    /* Dark charcoal outer background with ~20px outer desktop margin */
    <div className="min-h-screen bg-[#232323] p-2.5 sm:p-4 md:p-5">
      {/* Large rounded white main website container */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1440px] rounded-[28px] md:rounded-[40px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.35)] overflow-x-clip"
      >
        <Navbar onOpenLocations={openLocations} onOpenModal={(type) => setModalState({ type })} />

        <main>
          <HeroSection onContact={openContact} onApply={() => openApply()} />

          <BrandsSection onSelectBrand={openBrandPreview} />

          <ServicesSection
            onInquireService={(service) => openApply(service.title)}
          />

          <StatisticsSection />

          <CasesSection />

          <PersonalBrandingSection onApply={() => openApply('Logo & Brand Identity')} />

          <TestimonialsSection />
        </main>

        <FooterSection
          onContact={openContact}
          onApply={() => openApply()}
          onOpenLegal={openLegal}
        />
      </motion.div>

      <InteractiveModal
        modalState={modalState}
        onClose={() => setModalState(null)}
      />
    </div>
  );
}
