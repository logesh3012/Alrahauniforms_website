import hero1 from '../assets/hero-1.jpg';
import hero2 from '../assets/hero-2.jpg';
import hero3 from '../assets/hero-3.jpg';
import hero4 from '../assets/hero-4.jpg';
import hero5 from '../assets/hero-5.jpg';
import studioImg from '../assets/studio.jpg';
import productCorporate from '../assets/product-1.jpg';
import productBatches from '../assets/product-2.jpg';
import productHospitality from '../assets/product-hospitality.jpg';
import productMedical from '../assets/product-medical.jpg';
import productSchool from '../assets/product-school.jpg';
import productIndustrial from '../assets/product-industrial.jpg';

/**
 * Company Profile Data — Strictly extracted from the 12-page
 * NEW AL RAHA Uniforms (AL RAHA SILK SCREEN TRADING LLC) PDF.
 */

export const companyInfo = {
  name: 'NEW AL RAHA Uniforms',
  arabicName: 'نيو الراحة يونيورمس',
  shortName: 'NEW AL RAHA Uniforms',
  legalName: 'AL RAHA SILK SCREEN TRADING LLC',
  tagline: 'Experience The Best',
  description:
    'NEW AL RAHA uniform industry with over 22 years of quality experience established in the Middle East. One of the leading manufacturers and suppliers of uniforms and protective work wear, providing Silk Screening, Computerized Embroidery, and DTF Printing.',
  address: 'New Industrial Area 2, P.O. Box: 2749',
  cityCountry: 'Ajman - UAE',
  phone: '+971 55 947 3665',
  secondaryPhone: '+971 54 712 8606',
  whatsappNumber: '971559473665',
  email: 'udhayas63@gmail.com',
  secondaryEmail: 'ganeshram1515@gmail.com',
  website: 'www.alrahauniforms.com',
  mapEmbedUrl:
    'https://www.google.com/maps?q=New+Industrial+Area+2+Ajman+UAE&output=embed',
  socialHandle: 'AL RAHA SILK SCREEN TRADING LLC',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'projects', label: 'Categories' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const heroSlides = [
  {
    id: 1,
    image: hero1,
    alt: 'Corporate, medical, hospitality, and industrial uniforms by NEW AL RAHA Uniforms',
    eyebrow: 'Over 22 Years in the Middle East',
    headline: 'Leading Manufacturers & Suppliers of Uniforms and Protective Work Wear',
    description:
      'NEW AL RAHA Uniforms offers Corporate Wears, Hotels & Restaurants Uniform, Hospitality Uniform, Medical Uniform, School Uniform, Industrial Uniform, and Security Uniforms manufactured in our Ajman factory.',
    primaryCta: { label: 'Explore Our Company', target: '#about' },
    secondaryCta: { label: 'Our Services', target: '#services' },
  },
  {
    id: 2,
    image: hero2,
    alt: 'Hotel and hospitality uniforms including vest coat, shirts, chef jackets, and aprons',
    eyebrow: 'Hotel & Hospitality Uniform',
    headline: 'Uniforms for Hotels, Restaurants & Hospitality Teams',
    description:
      'Complete hospitality uniform range covering Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform.',
    primaryCta: { label: 'Explore Products', target: '#products' },
    secondaryCta: { label: 'Contact Us', target: '#contact' },
  },
  {
    id: 3,
    image: hero3,
    alt: 'Industrial protective uniforms and security uniforms',
    eyebrow: 'Industrial & Security Uniform',
    headline: 'Custom-Made Industrial & Security Uniforms',
    description:
      'Coverall, Safety Jackets, Boiler Suit, Oil and Waterproof Suit, Safety Vest, Safety Hat, Safety Shoes, Safety Socks, Safety Belt, Pilot Shirt, Security Shirt, Trouser, Viper Security Jacket, and Security Accessories.',
    primaryCta: { label: 'View Products', target: '#products' },
    secondaryCta: { label: 'Our Services', target: '#services' },
  },
  {
    id: 4,
    image: hero4,
    alt: 'Silk screen printing, computerized embroidery, and DTF printing facility',
    eyebrow: 'Branding & Printing Services',
    headline: 'Silk Screen Printing, Computerized Embroidery & DTF Printing',
    description:
      'In-house embroidery machines with capacity of 1,000 pcs per day and printing machines with capacity of 1,500 pcs per day alongside silk screening.',
    primaryCta: { label: 'Our Services', target: '#services' },
    secondaryCta: { label: 'Contact Us', target: '#contact' },
  },
  {
    id: 5,
    image: hero5,
    alt: 'NEW AL RAHA Uniforms factory in Ajman, UAE',
    eyebrow: 'Ajman Factory • 25,000–50,000 Pcs / Month',
    headline: 'In-House Manufacturing & 100% Defect-Free Quality Control',
    description:
      'Factory in Ajman with manpower of 25 and monthly production capacity of about 25,000–50,000 pieces—delivering on time and avoiding delays from merely importing products.',
    primaryCta: { label: 'Explore Our Company', target: '#about' },
    secondaryCta: { label: 'Contact Us', target: '#contact' },
  },
];

export const aboutData = {
  eyebrow: 'We Are • Experience The Best',
  title: 'Over 22 Years of Quality Experience in the Middle East',
  intro:
    'NEW AL RAHA uniform industry is a leading manufacturer and supplier of uniforms and protective work wear established in the Middle East.',
  background:
    'We offer an extensive range of work wear covering Corporate Wears, Hotels & Restaurants Uniform, Hospitality Uniform, Medical Uniform, School Uniform, Industrial Uniform, and Security Uniforms. We specialize in custom-designed uniforms for all types of business manufactured in our own factory, and also provide Silk Screening, Embroidery & DTF Printing.',
  image: studioImg,
  imageAlt: 'NEW AL RAHA Uniforms design and pattern studio',
  mission:
    'Our Quality Control team closely inspects each semi-finished and finished product, ensuring that only 100% defect-free products reach you. Technically qualified staff oversee every stage of production, and we never compromise Quality for Quantity.',
  vision:
    'By manufacturing in our own Ajman factory, we provide the best possible service, deliver goods on time, and avoid the lengthy delays that can occur by merely importing products.',
  coreValues: [
    {
      title: '100% Defect-Free Products',
      description:
        'Quality Control team closely inspects each semi-finished and finished product.',
    },
    {
      title: 'Avoid Import Delays',
      description:
        'Custom designed uniforms manufactured directly in our Ajman factory.',
    },
    {
      title: 'Technically Qualified Staff',
      description:
        'Qualified staff at every stage of production to ensure the best possible product.',
    },
    {
      title: 'Quality & On-Time Delivery',
      description:
        'We have never compromised Quality for Quantity and take utmost care to deliver goods on time.',
    },
  ],
  achievements: [
    {
      year: 'Ajman Factory',
      title: 'Manpower of 25',
      detail: 'In-house factory located in New Industrial Area 2, Ajman - UAE.',
    },
    {
      year: 'Monthly Production',
      title: '25,000 – 50,000 Pieces',
      detail: 'Monthly production capacity of about 25,000–50,000 pieces.',
    },
    {
      year: 'Embroidery Machines',
      title: '1,000 Pcs / Day',
      detail: 'In-house computerized embroidery machines making 1,000 pcs per day.',
    },
    {
      year: 'Printing Machines',
      title: '1,500 Pcs / Day',
      detail: 'In-house silk screening, printing, and DTF printing capacity of 1,500 pcs per day.',
    },
  ],
  manufacturingFlow: [
    'Design',
    'Pattern Making',
    'Fit Sample Making',
    'Production Pattern Making',
    'Grading',
    'Marker Making',
    'Fabric Spreading',
    'Fabric Cutting',
    'Cutting Parts Sorting or Bundling',
    'Sewing',
    'Garments Inspection',
    'Garments Ironing and Finishing',
    'Final Inspection',
    'Garments Packing',
    'Cartooning Shipment',
  ],
};

export const servicesData = [
  {
    id: 'srv-1',
    icon: 'Briefcase',
    badge: 'Uniforms',
    title: 'Corporate Wears',
    description:
      'Custom designed corporate uniforms covering Suiting & Shirting, Trousers, Skirts, and Polo T Shirts.',
    fullDescription:
      'Custom designed Corporate Wears manufactured in our Ajman factory with Quality Control inspection at every stage.',
    highlights: [
      'Suiting & Shirting',
      'Trousers',
      'Skirts',
      'Polo T Shirt',
    ],
  },
  {
    id: 'srv-2',
    icon: 'UtensilsCrossed',
    badge: 'Uniforms',
    title: 'Hotel & Hospitality Uniform',
    description:
      'Hotels & Restaurants and Hospitality uniforms including Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform.',
    fullDescription:
      'Extensive range of Hotels & Restaurants and Hospitality uniforms manufactured in-house for kitchen and staff teams.',
    highlights: [
      'Vest Coat & Shirts',
      'Chef Caps & Chef Jackets',
      'Chef Trouser & Apron',
      'Staff Uniform',
    ],
  },
  {
    id: 'srv-3',
    icon: 'Stethoscope',
    badge: 'Uniforms',
    title: 'Medical Uniform',
    description:
      'Medical uniforms covering Scrub Suit, Nurse Uniform, Lab Coat, and Patient Uniform.',
    fullDescription:
      'Manufactured in our Ajman factory with semi-finished and finished quality control inspection to ensure 100% defect-free medical uniforms.',
    highlights: [
      'Scrub Suit',
      'Nurse Uniform',
      'Lab Coat',
      'Patient Uniform',
    ],
  },
  {
    id: 'srv-4',
    icon: 'GraduationCap',
    badge: 'Uniforms',
    title: 'School Uniform',
    description:
      'School uniforms covering Polo Shirts, Blazers, Trousers, Shorts, and Skirts.',
    fullDescription:
      'Complete School Uniform manufacturing including Polo Shirts, Blazers, Trousers, Shorts & Skirts.',
    highlights: [
      "Polo's Shirts & Blazers",
      'Trouser',
      'Shorts & Skirts',
      'Custom Designed School Uniforms',
    ],
  },
  {
    id: 'srv-5',
    icon: 'HardHat',
    badge: 'Workwear & Security',
    title: 'Industrial & Security Uniform',
    description:
      'Custom made industrial uniforms for women & men and security uniforms with full safety and security accessories.',
    fullDescription:
      'We provide custom made industrial uniforms for women & men alongside Security Uniforms and security accessories.',
    highlights: [
      'Coverall, Boiler Suit & Oil and Waterproof Suit',
      'Safety Jackets, Safety Vest, Safety Hat, Safety Shoes, Socks & Belt',
      'Pilot Shirt, Security Shirt, Trouser & Security Vest',
      'Viper Security Jacket & Security Accessories',
    ],
  },
  {
    id: 'srv-6',
    icon: 'Cpu',
    badge: 'Branding & Print',
    title: 'Silk Screen Printing, Computerized Embroidery & DTF Printing',
    description:
      'In-house Silk Screen Printing (1,500 pcs/day), Computerized Embroidery (1,000 pcs/day), and DTF Printing.',
    fullDescription:
      'In-house embroidery machines with capacity of 1,000 pcs per day and printing machines with capacity of 1,500 pcs per day, plus silk screening and DTF printing.',
    highlights: [
      'Silk Screen Printing',
      'Computerized Embroidery (1,000 pcs/day)',
      'DTF Printing',
      'Printing Machines (1,500 pcs/day)',
    ],
  },
];

export const productsData = [
  {
    id: 'prod-1',
    badge: 'Corporate Wear',
    title: 'Corporate Wear',
    subtitle: 'Suiting & Shirting • Trousers • Skirts • Polo T Shirt',
    image: productCorporate,
    description:
      'Corporate Wear range covering Suiting & Shirting, Trousers, Skirts, and Polo T Shirts.',
    fullDescription:
      'Custom designed Corporate Wear manufactured in our Ajman factory, inspected for 100% defect-free quality.',
    highlights: [
      'Suiting & Shirting',
      'Trousers',
      'Skirts',
      'Polo T Shirt',
    ],
  },
  {
    id: 'prod-2',
    badge: 'Hospitality',
    title: 'Hotel & Hospitality Uniform',
    subtitle: 'Vest Coat • Chef Jackets • Staff Uniform',
    image: productHospitality,
    description:
      'Hotel & Hospitality Uniform covering Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform.',
    fullDescription:
      'Manufactured in our Ajman factory covering front-of-house, kitchen, and staff uniform items.',
    highlights: [
      'Vest Coat & Shirts',
      'Chef Caps & Chef Jackets',
      'Chef Trouser & Apron',
      'Staff Uniform',
    ],
  },
  {
    id: 'prod-3',
    badge: 'Medical',
    title: 'Medical Uniform',
    subtitle: 'Scrub Suit • Nurse Uniform • Lab Coat • Patient Uniform',
    image: productMedical,
    description:
      'Medical Uniform range covering Scrub Suit, Nurse Uniform, Lab Coat, and Patient Uniform.',
    fullDescription:
      'Medical Uniform items manufactured under strict Quality Control checks on semi-finished and finished garments.',
    highlights: [
      'Scrub Suit',
      'Nurse Uniform',
      'Lab Coat',
      'Patient Uniform',
    ],
  },
  {
    id: 'prod-4',
    badge: 'School',
    title: 'School Uniform',
    subtitle: "Polo's Shirts - Blazers • Trouser - Shorts & Skirts",
    image: productSchool,
    description:
      "School Uniform range covering Polo's Shirts, Blazers, Trousers, Shorts & Skirts.",
    fullDescription:
      'Custom manufactured School Uniform sets inspected at every production stage.',
    highlights: [
      "Polo's Shirts",
      'Blazers',
      'Trouser',
      'Shorts & Skirts',
    ],
  },
  {
    id: 'prod-5',
    badge: 'Industrial & Security',
    title: 'Industrial & Security Uniform',
    subtitle: 'Custom Made for Women & Men • Security Accessories',
    image: productIndustrial,
    description:
      'Coverall, Safety Jackets, Red Coverall, Boiler Suit, Oil and Waterproof Suit, Safety Vest, Safety Hat, Safety Shoes, Safety Socks, Safety Belt, Pilot Shirt, Security Shirt, Trouser, Viper Security Jacket & Security Accessories.',
    fullDescription:
      'We provide custom made industrial uniforms for women & men and complete security uniforms with security accessories.',
    highlights: [
      'Coverall, Red Coverall, Boiler Suit & Oil and Waterproof Suit',
      'Safety Jackets, Safety Vest, Safety Hat, Safety Shoes, Safety Socks & Safety Belt',
      'Pilot Shirt, Security Shirt, Trouser & Security Vest',
      'Viper Security Jacket & Security Accessories',
    ],
  },
  {
    id: 'prod-6',
    badge: 'Embroidery & Printing',
    title: 'Computerized Embroidery, Screen & DTF Printing',
    subtitle: '1,000 Pcs/Day Embroidery • 1,500 Pcs/Day Printing',
    image: hero4,
    description:
      'In-house Computerized Embroidery, Silk Screen Printing, and DTF Printing for uniforms, caps, vests, aprons, bags, and patches.',
    fullDescription:
      'We have embroidery machines with capacity of 1,000 pcs per day and printing machines with capacity of 1,500 pcs per day, plus silk screening and DTF printing.',
    highlights: [
      'Computerized Embroidery (1,000 pcs/day)',
      'Silk Screen Printing (1,500 pcs/day)',
      'DTF Printing',
      'Custom Caps, Patches, Aprons & Vests',
    ],
  },
];

export const whyChooseUsData = {
  eyebrow: 'In-House Capacity & Quality Control',
  title: 'Over 22 Years Experience & Ajman In-House Factory',
  subtitle:
    'Factory in Ajman with manpower of 25, monthly production capacity of 25,000–50,000 pieces, and Quality Control at every production stage.',
  strengths: [
    {
      icon: 'Clock',
      title: 'Over 22 Years Experience',
      description:
        'Established in the Middle East as a leading manufacturer and supplier of uniforms and protective work wear.',
    },
    {
      icon: 'Users',
      title: 'Ajman Factory (Manpower 25)',
      description:
        'Own factory in New Industrial Area 2, Ajman producing 25,000–50,000 pieces monthly without import delays.',
    },
    {
      icon: 'Award',
      title: '100% Defect-Free QC',
      description:
        'Quality Control team closely inspects each semi-finished and finished product; technically qualified staff at every stage.',
    },
    {
      icon: 'HeartHandshake',
      title: 'On-Time Delivery',
      description:
        'We have never compromised Quality for Quantity and take the utmost care to deliver goods on time.',
    },
  ],
  stats: [
    { value: 22, suffix: '+', label: 'Years Experience in Middle East' },
    { value: 50000, suffix: '', label: 'Monthly Piece Capacity (25,000–50,000)' },
    { value: 1000, suffix: '/day', label: 'Embroidery Machine Capacity' },
    { value: 1500, suffix: '/day', label: 'Printing Machine Capacity' },
  ],
};

export const projectCategories = [
  'All',
  'Corporate Wear',
  'Hotel & Hospitality',
  'Medical Uniform',
  'School Uniform',
  'Industrial & Security',
];

export const projectsData = [
  {
    id: 'proj-1',
    category: 'Corporate Wear',
    badge: 'Corporate Wear',
    title: 'Corporate Wear',
    subtitle: 'NEW AL RAHA Uniforms',
    image: productCorporate,
    description:
      'Suiting & Shirting, Trousers, Skirts, and Polo T Shirts.',
    fullDescription:
      'Custom designed Corporate Wears manufactured in our Ajman factory.',
    highlights: [
      'Suiting & Shirting',
      'Trousers',
      'Skirts',
      'Polo T Shirt',
    ],
  },
  {
    id: 'proj-2',
    category: 'Hotel & Hospitality',
    badge: 'Hotel & Hospitality Uniform',
    title: 'Hotel & Hospitality Uniform',
    subtitle: 'NEW AL RAHA Uniforms',
    image: hero2,
    description:
      'Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform.',
    fullDescription:
      'Hotels & Restaurants Uniform and Hospitality Uniform range manufactured in our factory.',
    highlights: [
      'Vest Coat & Shirts',
      'Chef Caps & Chef Jackets',
      'Chef Trouser & Apron',
      'Staff Uniform',
    ],
  },
  {
    id: 'proj-3',
    category: 'Medical Uniform',
    badge: 'Medical Uniform',
    title: 'Medical Uniform',
    subtitle: 'NEW AL RAHA Uniforms',
    image: productMedical,
    description:
      'Scrub Suit, Nurse Uniform, Lab Coat, and Patient Uniform.',
    fullDescription:
      'Medical Uniform range inspected at semi-finished and finished stages for 100% defect-free quality.',
    highlights: [
      'Scrub Suit',
      'Nurse Uniform',
      'Lab Coat',
      'Patient Uniform',
    ],
  },
  {
    id: 'proj-4',
    category: 'School Uniform',
    badge: 'School Uniform',
    title: 'School Uniform',
    subtitle: 'NEW AL RAHA Uniforms',
    image: productSchool,
    description:
      "Polo's Shirts - Blazers, Trouser - Shorts & Skirts.",
    fullDescription:
      'School Uniform collection manufactured in our Ajman factory.',
    highlights: [
      "Polo's Shirts",
      'Blazers',
      'Trouser',
      'Shorts & Skirts',
    ],
  },
  {
    id: 'proj-5',
    category: 'Industrial & Security',
    badge: 'Industrial & Security Uniform',
    title: 'Industrial & Security Uniform',
    subtitle: 'NEW AL RAHA Uniforms',
    image: hero3,
    description:
      'Custom made industrial uniforms for women & men and security uniforms with security accessories.',
    fullDescription:
      'Industrial Uniform and Security Uniform items including Coverall, Boiler Suit, Safety Jackets, Safety Vest, Safety Hat, Safety Shoes, Safety Socks, Safety Belt, Pilot Shirt, Security Shirt, Trouser, and Viper Security Jacket.',
    highlights: [
      'Coverall, Red Coverall, Boiler Suit & Oil and Waterproof Suit',
      'Safety Jackets, Safety Vest, Safety Hat, Safety Shoes, Safety Socks & Safety Belt',
      'Pilot Shirt, Security Shirt, Trouser & Security Vest',
      'Viper Security Jacket & Security Accessories',
    ],
  },
  {
    id: 'proj-6',
    category: 'Corporate Wear',
    badge: 'Embroidery & Printing',
    title: 'Computerized Embroidery & Screen Printing',
    subtitle: 'NEW AL RAHA Uniforms',
    image: hero4,
    description:
      'Silk Screen Printing, Computerized Embroidery (1,000 pcs/day), Printing Machines (1,500 pcs/day), and DTF Printing.',
    fullDescription:
      'In-house Silk Screening, Computerized Embroidery, and DTF Printing services.',
    highlights: [
      'Computerized Embroidery (1,000 pcs/day)',
      'Printing Machines (1,500 pcs/day)',
      'Silk Screen Printing',
      'DTF Printing',
    ],
  },
];

// Client names exactly from Page 11 ("Our Clients") of the PDF
export const clientsList = [
  'NESTO',
  'al dhafra paper manufacturing',
  'MARK & SAVE',
  'ECC',
  'Al Ain Mills',
  'Ajman Independent Studios L.L.C.',
  'Al Murad Mall',
  'AIR WIN SHIPPING L.L.C.',
  'union paper mills',
  'EQUIPTEC',
  'M.A.H.Y. KHOORY & CO.',
  'ChickQueen',
  'VET PLUS',
  'MZ',
  'AL-BAHAR CAT',
  'ZUHAL',
  'MODERN',
  'Green Arabia',
  'Chicking',
  'alkhalij enterprises LLC',
];

export const galleryImages = [
  {
    id: 'g-1',
    src: hero1,
    title: 'NEW AL RAHA Uniforms',
    category: 'Overview',
    caption: 'Corporate, Hospitality, Medical, School, Industrial & Security Uniforms.',
  },
  {
    id: 'g-2',
    src: hero2,
    title: 'Hotel & Hospitality Uniform',
    category: 'Hospitality',
    caption: 'Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron & Staff Uniform.',
  },
  {
    id: 'g-3',
    src: hero3,
    title: 'Industrial & Security Uniform',
    category: 'Industrial & Security',
    caption: 'Custom made industrial uniforms for women & men and security uniforms.',
  },
  {
    id: 'g-4',
    src: hero4,
    title: 'Silk Screen, Embroidery & DTF Printing',
    category: 'Printing & Embroidery',
    caption: '1,000 pcs/day embroidery capacity & 1,500 pcs/day printing capacity.',
  },
  {
    id: 'g-5',
    src: hero5,
    title: 'Ajman Factory',
    category: 'In-House Capacity',
    caption: 'Factory in Ajman with manpower of 25 and 25,000–50,000 pieces monthly capacity.',
  },
  {
    id: 'g-6',
    src: productHospitality,
    title: 'Chef Jackets, Vest Coats & Aprons',
    category: 'Hospitality',
    caption: 'Chef Jackets, Chef Caps, Chef Trouser, Vest Coat, Shirts & Apron.',
  },
  {
    id: 'g-7',
    src: productMedical,
    title: 'Medical Uniform',
    category: 'Medical',
    caption: 'Scrub Suit, Nurse Uniform, Lab Coat & Patient Uniform.',
  },
  {
    id: 'g-8',
    src: productSchool,
    title: 'School Uniform',
    category: 'School',
    caption: "Polo's Shirts, Blazers, Trouser, Shorts & Skirts.",
  },
  {
    id: 'g-9',
    src: productIndustrial,
    title: 'Industrial Uniform & Safety Gear',
    category: 'Industrial',
    caption: 'Coverall, Boiler Suit, Safety Jackets, Safety Vest, Safety Hat & Safety Shoes.',
  },
  {
    id: 'g-10',
    src: productCorporate,
    title: 'Corporate Wear',
    category: 'Corporate',
    caption: 'Suiting & Shirting, Trousers, Skirts & Polo T Shirt.',
  },
  {
    id: 'g-11',
    src: studioImg,
    title: 'Design & Pattern Making',
    category: 'Manufacturing Flow',
    caption: 'Design, Pattern Making, Fit Sample Making, Grading & Marker Making.',
  },
  {
    id: 'g-12',
    src: productBatches,
    title: 'Cutting Parts Sorting & Packing',
    category: 'Manufacturing Flow',
    caption: 'Cutting Parts Sorting or Bundling, Sewing, Inspection & Packing.',
  },
];
