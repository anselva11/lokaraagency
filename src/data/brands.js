import magicCactusImg from '../assets/images/brand-magic-cactus.jpg';
import lokaraImg from '../assets/images/brand-lokara.jpg';
import ivoraImg from '../assets/images/brand-ivora.jpg';
import primeImg from '../assets/images/brand-prime.jpg';

export const brandsData = [
  {
    id: 'magic-cactus',
    name: 'Magic Cactus',
    category: 'Food & Beverage',
    image: magicCactusImg,
    aspectClass: 'w-[280px] sm:w-[310px] lg:w-[330px] h-[380px] sm:h-[420px]',
    offsetClass: 'md:mt-0',
    campaignSummary:
      'Playful botanical packaging, 3D motion launch films, and retail shelf identity for a sparkling functional beverage.',
    deliverables: ['Packaging System', 'Campaign Film', 'Art Direction'],
  },
  {
    id: 'lokara-digital',
    name: 'LOKARA',
    category: 'Digital & Identity',
    image: lokaraImg,
    aspectClass: 'w-[300px] sm:w-[340px] lg:w-[380px] h-[310px] sm:h-[340px]',
    offsetClass: 'md:mt-16',
    campaignSummary:
      'Bold acid-green geometric visual identity, kinetic web architecture, and flagship digital campaign system.',
    deliverables: ['Brand Identity', 'Digital System', 'Art Direction'],
  },
  {
    id: 'ivora-fashion',
    name: 'IVORA Studio',
    category: 'Menswear Fashion',
    image: ivoraImg,
    aspectClass: 'w-[270px] sm:w-[300px] lg:w-[320px] h-[390px] sm:h-[440px]',
    offsetClass: 'md:mt-4',
    campaignSummary:
      'Tailored menswear editorial lookbook, architectural studio direction, and global launch assets.',
    deliverables: ['Digital Lookbook', 'Creative Direction', 'Social Launch'],
  },
  {
    id: 'prime',
    name: 'Prime!',
    category: 'Beverage',
    image: primeImg,
    aspectClass: 'w-[280px] sm:w-[320px] lg:w-[340px] h-[335px] sm:h-[370px]',
    offsetClass: 'md:mt-20',
    campaignSummary:
      'High-impact beverage launch campaign combining bold chromatic packaging with creator-led social video.',
    deliverables: ['Visual Identity', 'Motion Ads', 'Retail Rollout'],
  },
];
