import soule1 from '../assets/images/case-soule-1.jpg';
import soule2 from '../assets/images/case-soule-2.jpg';
import soule3 from '../assets/images/case-soule-3.jpg';
import velourImg from '../assets/images/case-velour-fashion.jpg';
import heroPoster from '../assets/images/hero-poster.jpg';
import webMockup from '../assets/mockups/service-web-design.jpg';
import heroLaptop from '../assets/mockups/hero-laptop.jpg';
import heroBillboard from '../assets/images/hero-billboard.jpg';

export const casesData = [
  {
    id: 'soule',
    brand: 'SOULÉ',
    category: 'Fitness & Wellness Branding',
    description:
      'A comprehensive branding was created for a fitness brand, focusing on modern aesthetics, strong recognizability, and an emotional connection with the target audience.',
    accentBg: '#DDE8FF',
    sideTint: '#CCFF00',
    images: [
      { src: soule1, alt: 'SOULÉ sculpted bottle and training mat packaging', type: 'photo' },
      { src: soule2, alt: 'SOULÉ strength training campaign', type: 'photo' },
      { src: soule3, alt: 'SOULÉ athletic studio campaign', type: 'photo' },
    ],
    metrics: '+240% Brand Recall',
  },
  {
    id: 'lumina-branding',
    brand: 'LUMINA',
    category: 'Digital Branding',
    description:
      'A refined digital identity system built around kinetic typography, tactile packaging art direction, and a cohesive visual language across web and print.',
    accentBg: '#DDE8FF',
    sideTint: '#CCFF00',
    images: [
      { src: heroPoster, alt: 'Lumina neon geometric brand poster', type: 'photo' },
      { src: heroBillboard, alt: 'Lumina outdoor urban campaign billboard', type: 'photo' },
      { src: webMockup, alt: 'Lumina digital editorial flagships', type: 'photo' },
    ],
    metrics: '3.4x Direct Engagement',
  },
  {
    id: 'aura-ecommerce',
    brand: 'AURA',
    category: 'E-Commerce Website',
    description:
      'An editorial direct-to-consumer flagship storefront pairing frictionless checkout flows with gallery-grade product storytelling and responsive speed.',
    accentBg: '#DDE8FF',
    sideTint: '#CCFF00',
    images: [
      { src: webMockup, alt: 'Aura editorial storefront interface', type: 'photo' },
      { src: heroLaptop, alt: 'Aura responsive desktop shopping experience', type: 'photo' },
      { src: soule1, alt: 'Aura sculpted product lifestyle framing', type: 'photo' },
    ],
    metrics: '+185% Conversion Lift',
  },
  {
    id: 'kinetix-mobile',
    brand: 'KINETIX',
    category: 'Mobile Application',
    description:
      'An iOS and Android companion platform engineered for creators and daily habits, uniting fluid gesture navigation with real-time studio analytics.',
    accentBg: '#DDE8FF',
    sideTint: '#CCFF00',
    images: [
      { src: heroLaptop, alt: 'Kinetix connected ecosystem', type: 'photo' },
      { src: soule3, alt: 'Kinetix active movement tracking', type: 'photo' },
      { src: webMockup, alt: 'Kinetix companion web portal', type: 'photo' },
    ],
    metrics: '4.9 App Store Rating',
  },
  {
    id: 'maison-velour',
    brand: 'VELOUR',
    category: 'Fashion Campaign',
    description:
      'A global seasonal launch combining stark studio portraiture, digital billboard takeovers, and interactive social drops across major fashion capitals.',
    accentBg: '#DDE8FF',
    sideTint: '#CCFF00',
    images: [
      { src: velourImg, alt: 'Maison Velour editorial campaign portrait', type: 'photo' },
      { src: heroBillboard, alt: 'Maison Velour street-level takeover', type: 'photo' },
      { src: soule2, alt: 'Maison Velour outdoor lookbook movement', type: 'photo' },
    ],
    metrics: '12M+ Launch Reach',
  },
];
