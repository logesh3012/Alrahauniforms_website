import logoImg from '../assets/logo.png';
import hero1 from '../assets/hero-1.jpg';
import hero2 from '../assets/hero-2.jpg';
import hero3 from '../assets/hero-3.jpg';
import hero4 from '../assets/hero-4.jpg';
import hero5 from '../assets/hero-5.jpg';
import studioImg from '../assets/studio.jpg';
import productCorporate from '../assets/product-1.jpg';
import productEmbroidery from '../assets/product-2.jpg';
import productHospitality from '../assets/product-hospitality.jpg';
import productMedical from '../assets/product-medical.jpg';
import productSchool from '../assets/product-school.jpg';
import productIndustrial from '../assets/product-industrial.jpg';
import pdfDtf from '../assets/pdf-dtf.jpg';
import pdfClients from '../assets/pdf-clients.jpg';
import pdfThreads from '../assets/pdf-threads.jpg';

/**
 * Company Profile Data for alrahauniforms
 * Extracted directly from the company profile PDF + verified contact details.
 */

export const companyInfo = {
  logo: logoImg,
  name: 'alrahauniforms',
  shortName: 'alrahauniforms',
  legalName: 'AL RAHA SILK SCREEN TRADING LLC',
  tagline: 'Experience The Best',
  description:
    'alrahauniforms is a uniform industry with over 22 years of quality experience established in the Middle East — leading manufacturers and suppliers of uniforms and protective work wear, providing Silk Screening, Computerized Embroidery, and DTF Printing.',
  address: 'New Industrial Area 2, P.O. Box: 2749',
  cityCountry: 'Ajman - UAE',
  phone: '+971 55 947 3665',
  phones: [
    '+971 55 947 3665',
    '+971 54 712 8606',
    '+971 6 526 6029',
  ],
  whatsappNumber: '971559473665',
  email: 'info@newalrahauniforms.com',
  emails: [
    'info@newalrahauniforms.com',
    'Ganeshram@newalrahauniforms.com',
    'udhayas63@gmail.com',
    'ganeshram1515@gmail.com',
  ],
  website: 'www.alrahauniforms.com',
  mapEmbedUrl:
    'https://www.google.com/maps?q=New+Industrial+Area+2+Ajman+UAE&output=embed',
  socialHandle: 'AL RAHA SILK SCREEN TRADING LLC',
  clientsSheetImage: pdfClients,
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'clients', label: 'Our Clients' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const heroSlides = [
  {
    id: 1,
    image: hero1,
    alt: 'alrahauniforms multi-sector uniforms and garment stitching',
    eyebrow: 'alrahauniforms • Over 22 Years in the Middle East',
    headline: 'Leading Manufacturers & Suppliers of Uniforms and Protective Work Wear',
    description:
      'Extensive range of Corporate Wears, Hotels & Restaurants Uniform, Hospitality Uniform, Medical Uniform, School Uniform, Industrial Uniform, and Security Uniforms manufactured in our Ajman factory.',
    primaryCta: { label: 'Explore Our Company', target: '#about' },
    secondaryCta: { label: 'Our Services', target: '#services' },
  },
  {
    id: 2,
    image: hero2,
    alt: 'Corporate Wear uniform team from alrahauniforms company profile',
    eyebrow: 'Corporate Wear',
    headline: 'Custom Designed Corporate Uniforms for Your Business',
    description:
      'Tailored Suiting & Shirting, Formal Trousers, Skirts, and Polo T Shirts manufactured in-house with 100% defect-free Quality Control.',
    primaryCta: { label: 'View Products', target: '#products' },
    secondaryCta: { label: 'Contact Us', target: '#contact' },
  },
  {
    id: 3,
    image: hero3,
    alt: 'Hotel and Hospitality Uniform team from alrahauniforms company profile',
    eyebrow: 'Hotel & Hospitality Uniform',
    headline: 'Complete Hospitality & Kitchen Uniform Solutions',
    description:
      'Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform designed for hotels, restaurants, and hospitality teams.',
    primaryCta: { label: 'View Products', target: '#products' },
    secondaryCta: { label: 'Contact Us', target: '#contact' },
  },
  {
    id: 4,
    image: hero4,
    alt: 'Industrial and Security Uniform personnel from alrahauniforms company profile',
    eyebrow: 'Industrial & Security Uniform',
    headline: 'Custom Made Industrial & Security Uniforms',
    description:
      'Coverall, Safety Jackets, Boiler Suit, Oil and Waterproof Suit, Safety Vest, Safety Hat, Safety Shoes, Safety Socks, Safety Belt, Pilot Shirt, Security Shirt, Trouser, Viper Security Jacket & Security Accessories.',
    primaryCta: { label: 'View Products', target: '#products' },
    secondaryCta: { label: 'Our Services', target: '#services' },
  },
  {
    id: 5,
    image: hero5,
    alt: 'Computerized embroidery machines from alrahauniforms company profile',
    eyebrow: 'In-House Ajman Factory',
    headline: 'Silk Screen Printing, Computerized Embroidery & DTF Printing',
    description:
      'Embroidery machines with capacity of 1,000 pcs per day and printing machines with capacity of 1,500 pcs per day, plus monthly garment production of 25,000–50,000 pieces.',
    primaryCta: { label: 'Our Services', target: '#services' },
    secondaryCta: { label: 'Contact Us', target: '#contact' },
  },
];

export const aboutData = {
  eyebrow: 'We Are • Experience The Best',
  title: 'Over 22 Years of Quality Experience in the Middle East',
  intro:
    'alrahauniforms is one of the leading manufacturers and suppliers of uniforms and protective work wear in the Middle East.',
  background:
    'We offer an extensive range of work wear covering Corporate Wears, Hotels & Restaurants Uniform, Hospitality Uniform, Medical Uniform, School Uniform, Industrial Uniform, and Security Uniforms. We specialize in custom-designed uniforms for all types of business manufactured in our own factory, and also provide Silk Screening, Embroidery & DTF Printing.',
  image: studioImg,
  imageAlt: 'alrahauniforms team and garment production operations',
  mission:
    'Our Quality Control team closely inspects each semi-finished and finished product, ensuring that only 100% defect-free products reach you. We have technically qualified staff at every stage of production and have never compromised Quality for Quantity.',
  vision:
    'By manufacturing in our own Ajman factory, we provide the best possible service, take utmost care to deliver goods on time, and avoid the lengthy delays that can occur by merely importing products.',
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
        'Qualified staff at every stage of production to get the best possible product.',
    },
    {
      title: 'On-Time Delivery',
      description:
        'We have never compromised Quality for Quantity and deliver goods on time.',
    },
  ],
  achievements: [
    {
      year: 'Ajman Factory',
      title: 'Manpower of 25',
      detail: 'In-house factory in New Industrial Area 2, Ajman - UAE.',
    },
    {
      year: 'Monthly Production',
      title: '25,000 – 50,000 Pieces',
      detail: 'Monthly production capacity of about 25,000–50,000 pieces.',
    },
    {
      year: 'Embroidery Machines',
      title: '1,000 Pcs / Day',
      detail: 'Embroidery machines with capacity of making 1,000 pcs per day.',
    },
    {
      year: 'Printing Machines',
      title: '1,500 Pcs / Day',
      detail: 'Printing machines with capacity of printing 1,500 pcs per day, plus silk screening.',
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
      'Custom designed corporate uniforms covering Suiting & Shirting, Trousers, Skirts, and Polo T Shirt.',
    fullDescription:
      'Corporate Wears manufactured in our Ajman factory with Quality Control inspection at semi-finished and finished stages.',
    highlights: ['Suiting & Shirting', 'Trousers', 'Skirts', 'Polo T Shirt'],
  },
  {
    id: 'srv-2',
    icon: 'UtensilsCrossed',
    badge: 'Uniforms',
    title: 'Hotel & Hospitality Uniform',
    description:
      'Hotels & Restaurants and Hospitality uniforms including Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform.',
    fullDescription:
      'Complete Hotel Uniform and Hospitality Uniform range manufactured in our Ajman factory.',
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
      'Medical Uniform range inspected at every production stage to ensure 100% defect-free quality.',
    highlights: ['Scrub Suit', 'Nurse Uniform', 'Lab Coat', 'Patient Uniform'],
  },
  {
    id: 'srv-4',
    icon: 'GraduationCap',
    badge: 'Uniforms',
    title: 'School Uniform',
    description:
      "School uniforms covering Polo's Shirts, Blazers, Trouser, Shorts & Skirts.",
    fullDescription:
      "Custom designed School Uniform manufacturing including Polo's Shirts - Blazers and Trouser - Shorts & Skirts.",
    highlights: ["Polo's Shirts", 'Blazers', 'Trouser', 'Shorts & Skirts'],
  },
  {
    id: 'srv-5',
    icon: 'HardHat',
    badge: 'Workwear & Security',
    title: 'Industrial & Security Uniform',
    description:
      'We provide custom made industrial uniforms for women & men and complete security uniforms with security accessories.',
    fullDescription:
      'Industrial Uniform and Security Uniform manufacturing covering protective coveralls, safety accessories, pilot shirts, and Viper security jackets.',
    highlights: [
      'Coverall, Red Coverall, Boiler Suit & Oil and Waterproof Suit',
      'Safety Jackets, Safety Vest, Safety Hat, Safety Shoes, Safety Socks & Safety Belt',
      'Pilot Shirt, Security Shirt, Trouser & Security Vest',
      'Viper Security Jacket & Security Accessories',
    ],
  },
  {
    id: 'srv-6',
    icon: 'Cpu',
    badge: '1,000–1,500 / Day',
    title: 'Silk Screen Printing, Computerized Embroidery & DTF Printing',
    description:
      'Embroidery machines making 1,000 pcs per day and printing machines printing 1,500 pcs per day, plus silk screening and DTF printing.',
    fullDescription:
      'In-house Silk Screen Printing, Computerized Embroidery, and DTF Printing for corporate apparel, caps, aprons, safety vests, and patches.',
    highlights: [
      'Silk Screen Printing',
      'Computerized Embroidery (1,000 pcs/day)',
      'Printing Machines (1,500 pcs/day)',
      'DTF Printing',
    ],
  },
];

export const productCategories = [
  'All',
  'Corporate Wear',
  'Hotel & Hospitality',
  'Medical Uniform',
  'School Uniform',
  'Industrial & Security',
  'Embroidery & Printing',
];

export const productsData = [
  {
    id: 'prod-1',
    category: 'Corporate Wear',
    badge: 'Corporate Wear',
    title: 'Corporate Wear',
    subtitle: 'Suiting & Shirting • Trousers • Skirts • Polo T Shirt',
    image: productCorporate,
    description:
      'Suiting & Shirting, Trousers, Skirts, and Polo T Shirt.',
    fullDescription:
      'Custom designed Corporate Wear manufactured in our Ajman factory with 100% defect-free inspection.',
    highlights: ['Suiting & Shirting', 'Trousers', 'Skirts', 'Polo T Shirt'],
  },
  {
    id: 'prod-2',
    category: 'Hotel & Hospitality',
    badge: 'Hotel & Hospitality',
    title: 'Hotel & Hospitality Uniform',
    subtitle: 'Vest Coat • Shirts • Chef Caps • Chef Jackets • Chef Trouser • Apron • Staff Uniform',
    image: productHospitality,
    description:
      'Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron, and Staff Uniform.',
    fullDescription:
      'Hotels & Restaurants Uniform and Hospitality Uniform range manufactured in-house.',
    highlights: [
      'Vest Coat & Shirts',
      'Chef Caps & Chef Jackets',
      'Chef Trouser & Apron',
      'Staff Uniform',
    ],
  },
  {
    id: 'prod-3',
    category: 'Medical Uniform',
    badge: 'Medical Uniform',
    title: 'Medical Uniform',
    subtitle: 'Scrub Suit • Nurse Uniform • Lab Coat • Patient Uniform',
    image: productMedical,
    description:
      'Scrub Suit, Nurse Uniform, Lab Coat, and Patient Uniform.',
    fullDescription:
      'Medical Uniform range inspected at semi-finished and finished stages for 100% defect-free quality.',
    highlights: ['Scrub Suit', 'Nurse Uniform', 'Lab Coat', 'Patient Uniform'],
  },
  {
    id: 'prod-4',
    category: 'School Uniform',
    badge: 'School Uniform',
    title: 'School Uniform',
    subtitle: "Polo's Shirts - Blazers • Trouser - Shorts & Skirts",
    image: productSchool,
    description:
      "Polo's Shirts - Blazers, Trouser - Shorts & Skirts.",
    fullDescription:
      'Custom manufactured School Uniform sets inspected at every stage of production.',
    highlights: ["Polo's Shirts", 'Blazers', 'Trouser', 'Shorts & Skirts'],
  },
  {
    id: 'prod-5',
    category: 'Industrial & Security',
    badge: 'Industrial & Security',
    title: 'Industrial & Security Uniform',
    subtitle: 'Custom Made Industrial Uniforms for Women & Men • Security Accessories',
    image: productIndustrial,
    description:
      'Coverall, Safety Jackets, Red Coverall, Boiler Suit, Oil and Waterproof Suit, Safety Vest, Safety Hat, Safety Shoes, Safety Socks, Safety Belt, Pilot Shirt, Security Shirt, Trouser, Viper Security Jacket & Security Accessories.',
    fullDescription:
      'We provide custom made industrial uniforms for women & men and security uniforms with security accessories.',
    highlights: [
      'Coverall, Red Coverall, Boiler Suit & Oil and Waterproof Suit',
      'Safety Jackets, Safety Vest, Safety Hat, Safety Shoes, Safety Socks & Safety Belt',
      'Pilot Shirt, Security Shirt, Trouser & Security Vest',
      'Viper Security Jacket & Security Accessories',
    ],
  },
  {
    id: 'prod-6',
    category: 'Embroidery & Printing',
    badge: 'Embroidery & Screen Printing',
    title: 'Computerized Embroidery & Screen Printing',
    subtitle: '1,000 Pcs/Day Embroidery • 1,500 Pcs/Day Printing',
    image: productEmbroidery,
    description:
      'Computerized Embroidery, Screen Printing, and custom patches on polos, caps, aprons, safety vests, and bags.',
    fullDescription:
      'In-house embroidery machines with capacity of making 1,000 pcs per day and printing machines having capacity of printing 1,500 pcs per day.',
    highlights: [
      'Computerized Embroidery (1,000 pcs/day)',
      'Screen Printing (1,500 pcs/day)',
      'Custom Caps, Polos, Vests & Aprons',
      'Embroidered Badges & Patches',
    ],
  },
  {
    id: 'prod-7',
    category: 'Embroidery & Printing',
    badge: 'DTF Printing',
    title: 'DTF Printing & Custom Apparel Printing',
    subtitle: 'In-House DTF Printing Equipment',
    image: pdfDtf,
    description:
      'In-house DTF Printing alongside Silk Screening and Computerized Embroidery.',
    fullDescription:
      'Direct-to-Film (DTF) printing equipment in our Ajman facility supporting fast custom uniform branding.',
    highlights: [
      'DTF Printing',
      'Silk Screening',
      'Printing Machines (1,500 pcs/day)',
      'Custom Apparel Graphics',
    ],
  },
];

export const whyChooseUsData = {
  eyebrow: 'In-House Capacity & Quality Control',
  title: 'Over 22 Years Experience & Ajman In-House Factory',
  subtitle:
    'Factory in Ajman with manpower of 25, monthly production capacity of about 25,000–50,000 pieces, and Quality Control at every stage.',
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
    isCatalogSheet: false,
    title: 'Multi-Sector Uniforms & Stitching',
    category: 'alrahauniforms',
    caption: 'Corporate, Medical, Hospitality, Industrial & Security Uniforms.',
  },
  {
    id: 'g-2',
    src: hero2,
    isCatalogSheet: false,
    title: 'Corporate Wear Team',
    category: 'Corporate Wear',
    caption: 'Tailored corporate uniforms from our company profile.',
  },
  {
    id: 'g-3',
    src: hero3,
    isCatalogSheet: false,
    title: 'Hotel & Hospitality Team',
    category: 'Hospitality',
    caption: 'Chef jackets, vest coats, dress shirts, and hospitality staff attire.',
  },
  {
    id: 'g-4',
    src: hero4,
    isCatalogSheet: false,
    title: 'Industrial & Safety Engineers',
    category: 'Industrial',
    caption: 'High-visibility safety jackets and hard hats.',
  },
  {
    id: 'g-5',
    src: hero5,
    isCatalogSheet: false,
    title: 'Computerized Embroidery Machines',
    category: 'Embroidery',
    caption: 'Multi-head embroidery machines with 1,000 pcs/day capacity.',
  },
  {
    id: 'g-6',
    src: pdfDtf,
    isCatalogSheet: true,
    title: 'DTF & Apparel Printing Machine',
    category: 'Printing',
    caption: 'DTF printing and apparel printing capacity of 1,500 pcs/day.',
  },
  {
    id: 'g-7',
    src: studioImg,
    isCatalogSheet: false,
    title: 'alrahauniforms Team',
    category: 'Company',
    caption: 'Ajman factory with manpower of 25 and 25,000–50,000 pcs monthly output.',
  },
  {
    id: 'g-8',
    src: pdfThreads,
    isCatalogSheet: false,
    title: 'Tailoring Threads & Cutting',
    category: 'Manufacturing',
    caption: 'In-house cutting, sewing, and finishing materials.',
  },
  {
    id: 'g-9',
    src: productCorporate,
    isCatalogSheet: true,
    title: 'Corporate Wear Catalogue',
    category: 'Catalogue',
    caption: 'Suiting & Shirting, Trousers, Skirts & Polo T Shirt.',
  },
  {
    id: 'g-10',
    src: productHospitality,
    isCatalogSheet: true,
    title: 'Hotel & Hospitality Catalogue',
    category: 'Catalogue',
    caption: 'Vest Coat, Shirts, Chef Caps, Chef Jackets, Chef Trouser, Apron & Staff Uniform.',
  },
  {
    id: 'g-11',
    src: productMedical,
    isCatalogSheet: true,
    title: 'Medical Uniform Catalogue',
    category: 'Catalogue',
    caption: 'Scrub Suit, Nurse Uniform, Lab Coat & Patient Uniform.',
  },
  {
    id: 'g-12',
    src: productSchool,
    isCatalogSheet: true,
    title: 'School Uniform Catalogue',
    category: 'Catalogue',
    caption: "Polo's Shirts - Blazers, Trouser - Shorts & Skirts.",
  },
  {
    id: 'g-13',
    src: productIndustrial,
    isCatalogSheet: true,
    title: 'Industrial & Security Catalogue',
    category: 'Catalogue',
    caption: 'Coveralls, Boiler Suits, Safety Gear, Pilot Shirts & Security Uniforms.',
  },
  {
    id: 'g-14',
    src: productEmbroidery,
    isCatalogSheet: true,
    title: 'Embroidery & Screen Printing Samples',
    category: 'Catalogue',
    caption: 'Embroidered polos, caps, patches, aprons, vests & screen printing.',
  },
  {
    id: 'g-15',
    src: pdfClients,
    isCatalogSheet: true,
    title: 'Our Clients',
    category: 'Clients',
    caption: 'Client logos featured in the company profile.',
  },
];
