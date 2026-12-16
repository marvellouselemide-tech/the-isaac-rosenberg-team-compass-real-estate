export type VillaImageKey =
  | 'exterior'
  | 'entranceLiving'
  | 'kitchenDining'
  | 'bedroom'
  | 'bathroom'
  | 'dressing';

export interface JourneyChapter {
  index: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  startProgress: number;
  endProgress: number;
  imageKey: VillaImageKey;
  cameraStart: { scale: number; panX: number; panY: number };
  cameraEnd: { scale: number; panX: number; panY: number };
  portalPass?: boolean;
  waterSheen?: boolean;
  warmGlow?: number;
}

export interface CameraFrameState {
  progress: number;
  chapterIndex: number;
  chapter: JourneyChapter;
  chapterLocalProgress: number;
  primaryImageKey: VillaImageKey;
  secondaryImageKey: VillaImageKey | null;
  blendFactor: number;
  scale: number;
  panX: number;
  panY: number;
  portalOpenAmount: number;
  waterSheenAmount: number;
  warmGlowAmount: number;
  vignetteStrength: number;
}

export const HOUSE_JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    index: 0,
    code: '01',
    title: 'Architectural Arrival',
    subtitle: 'Two-Storey Villa Exterior',
    description:
      'Cantilevered matte black steel, honed travertine masonry, and floor-to-ceiling twilight glazing.',
    startProgress: 0.0,
    endProgress: 0.1,
    imageKey: 'exterior',
    cameraStart: { scale: 1.0, panX: 0.0, panY: -0.02 },
    cameraEnd: { scale: 1.1, panX: 0.02, panY: 0.01 },
    warmGlow: 0.15,
  },
  {
    index: 1,
    code: '02',
    title: 'Pool & Landscaped Terrace',
    subtitle: 'Reflection & Glass Facade',
    description:
      'A mirror-still infinity pool bordered by dark basalt stone and sculpted twilight gardens.',
    startProgress: 0.1,
    endProgress: 0.2,
    imageKey: 'exterior',
    cameraStart: { scale: 1.1, panX: 0.02, panY: 0.01 },
    cameraEnd: { scale: 1.24, panX: 0.08, panY: 0.07 },
    waterSheen: true,
    warmGlow: 0.2,
  },
  {
    index: 2,
    code: '03',
    title: 'Approach to the Threshold',
    subtitle: 'Architectural Entry Sequence',
    description:
      'Slow camera push along the illuminated stone steps toward the monumental pivot glass entrance.',
    startProgress: 0.2,
    endProgress: 0.3,
    imageKey: 'exterior',
    cameraStart: { scale: 1.24, panX: 0.08, panY: 0.07 },
    cameraEnd: { scale: 1.46, panX: -0.08, panY: -0.02 },
    warmGlow: 0.28,
  },
  {
    index: 3,
    code: '04',
    title: 'Through the Glass Entrance',
    subtitle: 'Indoor–Outdoor Transition',
    description:
      'Passing seamlessly across the black-framed glass threshold as the foyer opens inside.',
    startProgress: 0.3,
    endProgress: 0.4,
    imageKey: 'entranceLiving',
    cameraStart: { scale: 1.02, panX: 0.0, panY: 0.01 },
    cameraEnd: { scale: 1.18, panX: 0.0, panY: -0.01 },
    portalPass: true,
    warmGlow: 0.32,
  },
  {
    index: 4,
    code: '05',
    title: 'Double-Height Living Room',
    subtitle: 'Calacatta Marble & Smoked Oak',
    description:
      'Book-matched marble hearth, tailored linen seating, and warm recessed soffit illumination.',
    startProgress: 0.4,
    endProgress: 0.52,
    imageKey: 'entranceLiving',
    cameraStart: { scale: 1.18, panX: 0.0, panY: -0.01 },
    cameraEnd: { scale: 1.34, panX: 0.04, panY: -0.03 },
    warmGlow: 0.36,
  },
  {
    index: 5,
    code: '06',
    title: 'Dining Room & Kitchen',
    subtitle: 'Monolithic Stone & Walnut',
    description:
      'Sculptural honed marble island and eight-seat travertine dining salon framed by twilight glass.',
    startProgress: 0.52,
    endProgress: 0.64,
    imageKey: 'kitchenDining',
    cameraStart: { scale: 1.04, panX: -0.05, panY: 0.01 },
    cameraEnd: { scale: 1.18, panX: 0.05, panY: -0.01 },
    warmGlow: 0.3,
  },
  {
    index: 6,
    code: '07',
    title: 'Primary Bedroom Suite',
    subtitle: 'Warm Architectural Lighting',
    description:
      'Fluted walnut millwork, indirect perimeter cove lighting, and sliding glass to a private terrace.',
    startProgress: 0.64,
    endProgress: 0.74,
    imageKey: 'bedroom',
    cameraStart: { scale: 1.04, panX: -0.04, panY: 0.02 },
    cameraEnd: { scale: 1.18, panX: 0.03, panY: -0.02 },
    warmGlow: 0.38,
  },
  {
    index: 7,
    code: '08',
    title: 'Architectural Spa Bath',
    subtitle: 'Freestanding Stone Vessel',
    description:
      'Matte sculptural soaking tub beside honed dark limestone walls and a private bamboo courtyard.',
    startProgress: 0.74,
    endProgress: 0.84,
    imageKey: 'bathroom',
    cameraStart: { scale: 1.05, panX: 0.04, panY: 0.02 },
    cameraEnd: { scale: 1.18, panX: -0.04, panY: -0.01 },
    warmGlow: 0.22,
  },
  {
    index: 8,
    code: '09',
    title: 'Walnut Dressing Gallery',
    subtitle: 'Bespoke Wood & Bronze Glass',
    description:
      'Floor-to-ceiling smoked walnut vitrines, vertical LED illumination, and a travertine center island.',
    startProgress: 0.84,
    endProgress: 0.92,
    imageKey: 'dressing',
    cameraStart: { scale: 1.02, panX: 0.0, panY: 0.01 },
    cameraEnd: { scale: 1.19, panX: 0.0, panY: -0.02 },
    warmGlow: 0.35,
  },
  {
    index: 9,
    code: '10',
    title: 'Evening Residence Pullback',
    subtitle: 'Complete Architectural Portrait',
    description:
      'Pulling back across the illuminated glass facade and reflecting pool as night settles over the grounds.',
    startProgress: 0.92,
    endProgress: 1.0,
    imageKey: 'exterior',
    cameraStart: { scale: 1.24, panX: -0.03, panY: -0.01 },
    cameraEnd: { scale: 1.0, panX: 0.0, panY: 0.0 },
    waterSheen: true,
    warmGlow: 0.18,
  },
];

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp01(t);
}

export function computeCameraFrameState(rawProgress: number): CameraFrameState {
  const progress = clamp01(rawProgress);

  let chapter = HOUSE_JOURNEY_CHAPTERS[HOUSE_JOURNEY_CHAPTERS.length - 1];
  for (const candidate of HOUSE_JOURNEY_CHAPTERS) {
    if (progress >= candidate.startProgress && progress <= candidate.endProgress) {
      chapter = candidate;
      break;
    }
  }

  const span = Math.max(0.0001, chapter.endProgress - chapter.startProgress);
  const localRaw = clamp01((progress - chapter.startProgress) / span);
  const localEased = easeInOutCubic(localRaw);

  let scale = lerp(chapter.cameraStart.scale, chapter.cameraEnd.scale, localEased);
  let panX = lerp(chapter.cameraStart.panX, chapter.cameraEnd.panX, localEased);
  let panY = lerp(chapter.cameraStart.panY, chapter.cameraEnd.panY, localEased);

  // Smooth crossfade window at the end of a chapter when the next chapter uses a different scene image
  let secondaryImageKey: VillaImageKey | null = null;
  let blendFactor = 0;
  let displayChapter = chapter;
  const nextChapter = HOUSE_JOURNEY_CHAPTERS[chapter.index + 1];

  const crossfadeZone = 0.12;
  if (
    nextChapter &&
    nextChapter.imageKey !== chapter.imageKey &&
    localRaw > 1 - crossfadeZone
  ) {
    secondaryImageKey = nextChapter.imageKey;
    blendFactor = easeInOutCubic((localRaw - (1 - crossfadeZone)) / crossfadeZone);
    if (blendFactor >= 0.5) {
      displayChapter = nextChapter;
    }
  }

  // Animated glass pivot portal pass in chapter 4 (index 3)
  const portalOpenAmount = chapter.portalPass
    ? easeInOutCubic(Math.min(1, localRaw * 1.25))
    : 0;

  const waterSheenAmount = chapter.waterSheen
    ? Math.sin(localRaw * Math.PI) * 0.85
    : 0;

  const warmGlowAmount = chapter.warmGlow ?? 0.2;
  const vignetteStrength = 0.34 + 0.14 * Math.sin(localRaw * Math.PI);

  return {
    progress,
    chapterIndex: displayChapter.index,
    chapter: displayChapter,
    chapterLocalProgress: localRaw,
    primaryImageKey: chapter.imageKey,
    secondaryImageKey,
    blendFactor,
    scale,
    panX,
    panY,
    portalOpenAmount,
    waterSheenAmount,
    warmGlowAmount,
    vignetteStrength,
  };
}
