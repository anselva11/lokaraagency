import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, MapPin, Play } from 'lucide-react';
import CTAButton from './CTAButton.jsx';

const STUDIO_LOCATIONS = [
  { city: 'New York', address: '142 Mercer St, SoHo, NY 10012', timezone: 'EST (UTC-5)' },
  { city: 'London', address: '28 Redchurch St, Shoreditch, E2 7DP', timezone: 'GMT (UTC+0)' },
  { city: 'Tokyo', address: '5-7-21 Minami-Aoyama, Minato-ku', timezone: 'JST (UTC+9)' },
  { city: 'Berlin', address: 'Torstraße 112, Mitte, 10119', timezone: 'CET (UTC+1)' },
];

const SERVICE_OPTIONS = [
  'Web Design',
  'Mobile App Design',
  'Marketing',
  'Logo & Brand Identity',
  'Mobile Apps Development',
  'Application Development',
];

export default function InteractiveModal({ modalState, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Web Design',
    notes: '',
  });

  useEffect(() => {
    setSubmitted(false);
    if (modalState?.defaultService) {
      setFormData((prev) => ({ ...prev, service: modalState.defaultService }));
    }
  }, [modalState]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (modalState) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [modalState, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {modalState && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-[560px] rounded-[32px] bg-white p-7 sm:p-9 shadow-[0_30px_80px_rgba(0,0,0,0.22)] max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#363636]/15 text-[#363636] transition-colors hover:bg-[#363636] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Contact / Apply Inquiry Form */}
            {(modalState.type === 'contact' || modalState.type === 'apply') && (
              <div>
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#DDE8FF] text-[#3735F5]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-[28px] font-light tracking-[-0.03em] text-[#363636] mb-2">
                      We’ve received your brief
                    </h3>
                    <p className="text-[15px] text-[#363636]/70 max-w-[380px] mx-auto mb-6">
                      Thank you, {formData.name || 'partner'}. Our creative directors will review your{' '}
                      <span className="font-medium text-[#363636]">{formData.service}</span> request and reply within 24 hours.
                    </p>
                    <CTAButton variant="primary" onClick={onClose}>
                      Back to Lokara Agency
                    </CTAButton>
                  </div>
                ) : (
                  <>
                    <span className="inline-block rounded-full bg-[#CCFF00] px-3.5 py-1 text-[12px] font-medium text-[#363636] mb-3">
                      {modalState.type === 'apply' ? 'Start a Partnership' : 'Direct Studio Line'}
                    </span>
                    <h3 className="font-display text-[30px] sm:text-[34px] font-light tracking-[-0.03em] text-[#363636] mb-2">
                      {modalState.type === 'apply' ? 'Apply to work with us' : 'Let’s talk about your brand'}
                    </h3>
                    <p className="text-[14px] text-[#363636]/70 mb-6">
                      Share your goals and timeline. We partner selectively on identity, web, mobile, and growth campaigns.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[12px] font-medium text-[#363636]/75 mb-1.5">
                            Your Name
                          </label>
                          <input
                            required
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Alex Morgan"
                            className="w-full rounded-2xl border border-[#363636]/15 px-4 py-3 text-[14px] text-[#363636] outline-none focus:border-[#3735F5]"
                          />
                        </div>
                        <div>
                          <label className="block text-[12px] font-medium text-[#363636]/75 mb-1.5">
                            Work Email
                          </label>
                          <input
                            required
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="alex@brand.com"
                            className="w-full rounded-2xl border border-[#363636]/15 px-4 py-3 text-[14px] text-[#363636] outline-none focus:border-[#3735F5]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#363636]/75 mb-1.5">
                          Primary Service
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full rounded-2xl border border-[#363636]/15 bg-white px-4 py-3 text-[14px] text-[#363636] outline-none focus:border-[#3735F5]"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#363636]/75 mb-1.5">
                          Project Scope
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          placeholder="Tell us what makes your brand ambitious..."
                          className="w-full rounded-2xl border border-[#363636]/15 px-4 py-3 text-[14px] text-[#363636] outline-none focus:border-[#3735F5] resize-none"
                        />
                      </div>

                      <div className="pt-2 flex items-center justify-end gap-3">
                        <CTAButton variant="secondary" onClick={onClose}>
                          Cancel
                        </CTAButton>
                        <CTAButton type="submit" variant="primary">
                          {modalState.type === 'apply' ? 'Submit Application' : 'Send Message'}
                        </CTAButton>
                      </div>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* Studio Locations */}
            {modalState.type === 'locations' && (
              <div>
                <span className="inline-block rounded-full bg-[#DDE8FF] px-3.5 py-1 text-[12px] font-medium text-[#3735F5] mb-3">
                  Global Presence
                </span>
                <h3 className="font-display text-[30px] font-light tracking-[-0.03em] text-[#363636] mb-2">
                  Our Creative Studios
                </h3>
                <p className="text-[14px] text-[#363636]/70 mb-6">
                  Operating across 100+ countries with core creative hubs in four cultural capitals.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {STUDIO_LOCATIONS.map((loc) => (
                    <div
                      key={loc.city}
                      className="rounded-2xl bg-[#F7F9FF] p-4 border border-[#363636]/5"
                    >
                      <div className="flex items-center gap-2 text-[#3735F5] mb-1">
                        <MapPin className="h-4 w-4" />
                        <span className="font-display text-[17px] font-medium text-[#363636]">
                          {loc.city}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#363636]/75 leading-snug mb-1">
                        {loc.address}
                      </p>
                      <span className="text-[11px] font-medium text-[#363636]/50">
                        {loc.timezone}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <CTAButton variant="primary" onClick={onClose}>
                    Close
                  </CTAButton>
                </div>
              </div>
            )}

            {/* Brand Campaign Preview */}
            {modalState.type === 'brand' && modalState.brand && (
              <div>
                <div className="relative h-[220px] sm:h-[260px] w-full overflow-hidden rounded-[22px] mb-5">
                  <img
                    src={modalState.brand.image}
                    alt={modalState.brand.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[#363636]">
                    <Play className="h-3 w-3 fill-[#FA354B] text-[#FA354B]" />
                    <span>Campaign Spotlight</span>
                  </div>
                </div>
                <span className="text-[12px] font-medium uppercase tracking-wider text-[#3735F5]">
                  {modalState.brand.category}
                </span>
                <h3 className="font-display text-[32px] font-light tracking-[-0.03em] text-[#363636] mt-1 mb-2">
                  {modalState.brand.name}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#363636]/75 mb-5">
                  {modalState.brand.campaignSummary}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {modalState.brand.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#CCFF00] px-3.5 py-1.5 text-[12px] font-medium text-[#363636]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex justify-end">
                  <CTAButton variant="primary" onClick={onClose}>
                    Close Preview
                  </CTAButton>
                </div>
              </div>
            )}

            {/* Legal: Terms & Policies */}
            {modalState.type === 'legal' && (
              <div>
                <span className="inline-block rounded-full bg-[#CCFF00] px-3.5 py-1 text-[12px] font-medium text-[#363636] mb-3">
                  Lokara Agency Legal
                </span>
                <h3 className="font-display text-[28px] font-light tracking-[-0.03em] text-[#363636] mb-3">
                  {modalState.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#363636]/75 mb-4">
                  Lokara Agency respects client confidentiality and intellectual property across every creative engagement. Project metrics, testimonials, and sample case concepts displayed on this showcase represent demonstration agency work until verified partner publication.
                </p>
                <p className="text-[14px] leading-[1.7] text-[#363636]/75 mb-6">
                  Any inquiry details submitted through our Contact or Application forms are used solely to respond to your project brief and are never shared with third parties.
                </p>
                <div className="flex justify-end">
                  <CTAButton variant="primary" onClick={onClose}>
                    Understood
                  </CTAButton>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
