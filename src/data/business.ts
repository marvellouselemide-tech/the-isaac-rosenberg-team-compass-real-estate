export interface AdvisoryPillar {
  index: string;
  title: string;
  description: string;
}

export interface RouteMeta {
  path: '/' | '/properties' | '/about' | '/contact';
  label: string;
  title: string;
  description: string;
}

export const BUSINESS_INFO = {
  name: 'The Isaac Rosenberg Team',
  brokerage: 'Compass Real Estate',
  fullName: 'The Isaac Rosenberg Team – Compass Real Estate',
  addressLine1: '110 5th Ave',
  addressLine2: 'New York, NY 10011, USA',
  fullAddress: '110 5th Ave, New York, NY 10011, USA',
  phoneDisplay: '+1 (718) 916-1556',
  phoneHref: 'tel:+17189161556',
  googleMapsUrl: 'https://maps.app.goo.gl/vhMogLVdyXq4nnJb9',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=110+5th+Ave,+New+York,+NY+10011&output=embed',
  googleRating: '5.0',
  googleReviewCount: 88,
  googleReviewSource: 'Google',
  marketArea: 'New York City & Surrounding Markets',
  defaultSiteUrl: 'https://isaacrosenbergteam.example.com',
} as const;

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'The Isaac Rosenberg Team – Compass Real Estate | New York',
    description:
      'Discover exceptional homes and a more personal approach to luxury real estate in New York with The Isaac Rosenberg Team at Compass, 110 5th Ave.',
  },
  {
    path: '/properties',
    label: 'Properties',
    title: 'Architectural Showcase Portfolio | The Isaac Rosenberg Team – Compass',
    description:
      'Explore representative architectural demonstration residences showcasing how The Isaac Rosenberg Team – Compass Real Estate presents distinguished New York homes.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Our Advisory Approach | The Isaac Rosenberg Team – Compass',
    description:
      'Learn about The Isaac Rosenberg Team at Compass Real Estate in New York: personalized guidance, local market insight, and a 5.0 rating from 88 Google reviews.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact & Consultation | The Isaac Rosenberg Team – Compass Real Estate',
    description:
      'Connect with The Isaac Rosenberg Team – Compass Real Estate at 110 5th Ave, New York, NY 10011 or call +1 (718) 916-1556 for a private consultation.',
  },
];

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    index: '01',
    title: 'Personalized Guidance',
    description:
      'Every buyer and seller receives dedicated, one-on-one strategic attention tailored to architectural preferences, lifestyle requirements, and long-term goals.',
  },
  {
    index: '02',
    title: 'Local Market Knowledge',
    description:
      'Grounded at 110 5th Ave in Manhattan, our advisory tracks neighborhood nuances, building histories, and pricing dynamics across New York City.',
  },
  {
    index: '03',
    title: 'Negotiation Support',
    description:
      'Disciplined preparation, transparent communication, and calm representation at the table—protecting your position from initial offer through closing.',
  },
  {
    index: '04',
    title: 'Thoughtful Buying & Selling Experience',
    description:
      'From architectural visual presentation and Compass marketing reach to discreet private showings, every detail is handled with measured care.',
  },
];

export const SERVICES_LIST: AdvisoryPillar[] = [
  {
    index: '01',
    title: 'Buyer Representation',
    description:
      'Targeted residence sourcing, private viewing coordination, comparative pricing analysis, and board package or contract preparation across New York.',
  },
  {
    index: '02',
    title: 'Seller Advisory & Presentation',
    description:
      'Architectural visual storytelling, thoughtful staging direction, bespoke digital showcase production, and curated Compass distribution.',
  },
  {
    index: '03',
    title: 'Private Consultations',
    description:
      'Confidential valuation conversations and portfolio planning for homeowners considering an upcoming move in Manhattan, Brooklyn, or nearby enclaves.',
  },
];
