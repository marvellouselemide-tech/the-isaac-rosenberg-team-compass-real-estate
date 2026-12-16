export interface PropertyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface DemonstrationProperty {
  id: string;
  slug: string;
  title: string;
  location: string;
  boroughOrRegion: 'Manhattan' | 'Brooklyn' | 'Hudson Valley' | 'Tri-State';
  propertyType: 'Glass Villa' | 'Penthouse' | 'Townhouse' | 'Estate';
  priceDisplay: string;
  priceValue: number;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  isDemonstration: true;
  demonstrationLabel: string;
  summary: string;
  architecturalHighlights: string[];
  heroImage: PropertyImage;
  gallery: PropertyImage[];
}

export const VILLA_MEDIA = {
  exterior: {
    src: '/src/assets/images/villa_exterior_twilight_1797451215857.jpg',
    alt: 'Modern two-storey glass, matte black steel, and travertine villa at twilight beside a mirror-still infinity pool',
    caption: 'Twilight Exterior & Infinity Pool Terrace',
  },
  entranceLiving: {
    src: '/src/assets/images/villa_entrance_living_1797451215185.jpg',
    alt: 'Glass pivot entrance looking into double-height living room with Calacatta marble fireplace and smoked oak soffits',
    caption: 'Pivot Glass Entrance & Double-Height Living Room',
  },
  kitchenDining: {
    src: '/src/assets/images/villa_kitchen_dining_1797451219460.jpg',
    alt: 'Open-plan architectural kitchen with monolithic honed marble island, walnut cabinetry, and formal dining pavilion',
    caption: 'Monolithic Marble Kitchen & Dining Pavilion',
  },
  bedroom: {
    src: '/src/assets/images/villa_primary_bedroom_1797451217382.jpg',
    alt: 'Serene primary bedroom suite with fluted walnut paneling, warm architectural cove lighting, and private terrace glass',
    caption: 'Primary Suite & Private Dusk Terrace',
  },
  bathroom: {
    src: '/src/assets/images/villa_spa_bathroom_1797451216481.jpg',
    alt: 'Primary spa bathroom with freestanding matte white stone soaking tub beside floor-to-ceiling courtyard glass',
    caption: 'Architectural Spa Bath & Bamboo Courtyard',
  },
  dressing: {
    src: '/src/assets/images/villa_dressing_gallery_1797451218621.jpg',
    alt: 'Custom smoked walnut walk-in dressing gallery with illuminated bronze glass vitrines and travertine center island',
    caption: 'Bespoke Walnut Dressing Gallery',
  },
} as const;

export const DEMONSTRATION_PROPERTIES: DemonstrationProperty[] = [
  {
    id: 'demo-villa-01',
    slug: 'the-glass-travertine-pavilion',
    title: 'The Glass & Travertine Pavilion',
    location: 'Hudson Valley, NY · Architectural Showcase',
    boroughOrRegion: 'Hudson Valley',
    propertyType: 'Glass Villa',
    priceDisplay: '$8,950,000 (Illustrative)',
    priceValue: 8950000,
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 6800,
    isDemonstration: true,
    demonstrationLabel: 'Demonstration Showcase · Featured Residence',
    summary:
      'Representative architectural showcase featured in our interactive walkthrough. Demonstrates two-storey cantilevered steel geometry, honed travertine walls, a mirror-still pool terrace, and seamless indoor-outdoor flow.',
    architecturalHighlights: [
      'Double-height Calacatta marble hearth & glass pivot entry',
      'Monolithic honed stone island & fluted walnut culinary wing',
      'Freestanding stone soaking tub overlooking private bamboo court',
      'Illuminated bronze-glass dressing gallery & cove-lit primary suite',
    ],
    heroImage: VILLA_MEDIA.exterior,
    gallery: [
      VILLA_MEDIA.exterior,
      VILLA_MEDIA.entranceLiving,
      VILLA_MEDIA.kitchenDining,
      VILLA_MEDIA.bedroom,
      VILLA_MEDIA.bathroom,
      VILLA_MEDIA.dressing,
    ],
  },
  {
    id: 'demo-manhattan-02',
    slug: 'fifth-avenue-sky-atelier',
    title: 'Fifth Avenue Architectural Duplex',
    location: 'Flatiron / Fifth Ave Corridor, Manhattan',
    boroughOrRegion: 'Manhattan',
    propertyType: 'Penthouse',
    priceDisplay: '$11,400,000 (Illustrative)',
    priceValue: 11400000,
    bedrooms: 4,
    bathrooms: 4.5,
    areaSqFt: 4950,
    isDemonstration: true,
    demonstrationLabel: 'Demonstration Showcase',
    summary:
      'An illustrative Manhattan residence concept highlighting dramatic double-height living volumes, book-matched stone fireplaces, and architectural steel framing tailored for collector-grade city living.',
    architecturalHighlights: [
      'Double-height reception salon with custom smoked oak ceiling soffits',
      'Floor-to-ceiling black-steel glazing along full entertaining span',
      'Private dressing corridor with lit bronze vitrines & travertine island',
      'Warm indirect cove illumination throughout principal rooms',
    ],
    heroImage: VILLA_MEDIA.entranceLiving,
    gallery: [
      VILLA_MEDIA.entranceLiving,
      VILLA_MEDIA.kitchenDining,
      VILLA_MEDIA.dressing,
      VILLA_MEDIA.bedroom,
    ],
  },
  {
    id: 'demo-tribeca-03',
    slug: 'mercer-culinary-loft',
    title: 'Tribeca Limestone & Steel Loft',
    location: 'Tribeca, Manhattan',
    boroughOrRegion: 'Manhattan',
    propertyType: 'Penthouse',
    priceDisplay: '$7,250,000 (Illustrative)',
    priceValue: 7250000,
    bedrooms: 3,
    bathrooms: 3.5,
    areaSqFt: 3820,
    isDemonstration: true,
    demonstrationLabel: 'Demonstration Showcase',
    summary:
      'Representative downtown loft showcase emphasizing monumental culinary entertaining, custom fluted walnut millwork, and expansive steel-framed industrial proportions.',
    architecturalHighlights: [
      'Monolithic sculptural marble kitchen island with integrated induction',
      'Eight-seat travertine dining salon beneath linear bronze lighting',
      'Honed limestone spa bath with architectural courtyard perspective',
      'Quiet primary wing separated from main entertaining volume',
    ],
    heroImage: VILLA_MEDIA.kitchenDining,
    gallery: [
      VILLA_MEDIA.kitchenDining,
      VILLA_MEDIA.bathroom,
      VILLA_MEDIA.bedroom,
      VILLA_MEDIA.entranceLiving,
    ],
  },
  {
    id: 'demo-brooklyn-04',
    slug: 'cobble-hill-courtyard-house',
    title: 'Brooklyn Heights Courtyard Residence',
    location: 'Brooklyn Heights, Brooklyn',
    boroughOrRegion: 'Brooklyn',
    propertyType: 'Townhouse',
    priceDisplay: '$6,400,000 (Illustrative)',
    priceValue: 6400000,
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 4200,
    isDemonstration: true,
    demonstrationLabel: 'Demonstration Showcase',
    summary:
      'An illustrative townhouse concept demonstrating tranquil interior sanctuaries, private bamboo-framed spa baths, and warm natural wood finishes within a historic Brooklyn streetscape.',
    architecturalHighlights: [
      'Full-floor primary sanctuary opening onto landscaped rear terrace',
      'Private garden-facing spa bath with freestanding stone vessel tub',
      'Bespoke smoked walnut dressing gallery & central stone island',
      'Seamless architectural sightlines from foyer to private garden',
    ],
    heroImage: VILLA_MEDIA.bathroom,
    gallery: [
      VILLA_MEDIA.bathroom,
      VILLA_MEDIA.bedroom,
      VILLA_MEDIA.dressing,
      VILLA_MEDIA.exterior,
    ],
  },
  {
    id: 'demo-west-village-05',
    slug: 'west-village-walnut-sanctuary',
    title: 'West Village Gallery Townhouse',
    location: 'West Village, Manhattan',
    boroughOrRegion: 'Manhattan',
    propertyType: 'Townhouse',
    priceDisplay: '$13,800,000 (Illustrative)',
    priceValue: 13800000,
    bedrooms: 5,
    bathrooms: 5.5,
    areaSqFt: 5600,
    isDemonstration: true,
    demonstrationLabel: 'Demonstration Showcase',
    summary:
      'Representative West Village architectural residence showcase uniting gallery-grade dressing suites, herringbone oak floors, and private terrace living.',
    architecturalHighlights: [
      'Museum-grade dressing room & private collection gallery corridor',
      'Fluted walnut primary suite with warm recessed ceiling coves',
      'Direct private terrace transition with outdoor fireplace lounge',
      'Double-height marble entertaining room at parlor level',
    ],
    heroImage: VILLA_MEDIA.dressing,
    gallery: [
      VILLA_MEDIA.dressing,
      VILLA_MEDIA.bedroom,
      VILLA_MEDIA.entranceLiving,
      VILLA_MEDIA.kitchenDining,
    ],
  },
  {
    id: 'demo-tristate-06',
    slug: 'bedford-horizon-estate',
    title: 'Tri-State Horizon Glass Estate',
    location: 'Westchester / Tri-State Enclave',
    boroughOrRegion: 'Tri-State',
    propertyType: 'Estate',
    priceDisplay: '$9,750,000 (Illustrative)',
    priceValue: 9750000,
    bedrooms: 6,
    bathrooms: 6.5,
    areaSqFt: 7400,
    isDemonstration: true,
    demonstrationLabel: 'Demonstration Showcase',
    summary:
      'Representative country retreat showcase pairing elevated twilight glass architecture, manicured stone terraces, and warm interior oak and travertine craftsmanship.',
    architecturalHighlights: [
      'Elevated primary suite cantilevered above stone terrace & fire feature',
      'Zero-edge pool terrace framed by dark basalt & sculpted plantings',
      'Open-span dining pavilion with unobstructed dusk horizon views',
      'Turnkey spa wing with natural stone and brushed bronze fixtures',
    ],
    heroImage: VILLA_MEDIA.bedroom,
    gallery: [
      VILLA_MEDIA.bedroom,
      VILLA_MEDIA.exterior,
      VILLA_MEDIA.kitchenDining,
      VILLA_MEDIA.bathroom,
    ],
  },
];
