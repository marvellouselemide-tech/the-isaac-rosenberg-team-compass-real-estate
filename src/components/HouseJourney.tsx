import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  HouseJourneyController,
  initHouseScrollAnimation,
  preloadVillaImages,
} from '../animations/houseScrollAnimation';
import { prefersReducedMotion } from '../animations/pageTransitions';
import { VILLA_MEDIA } from '../data/properties';
import {
  CameraFrameState,
  HOUSE_JOURNEY_CHAPTERS,
  computeCameraFrameState,
} from '../utils/houseScrollLogic';

const IMAGE_BY_KEY = {
  exterior: VILLA_MEDIA.exterior,
  entranceLiving: VILLA_MEDIA.entranceLiving,
  kitchenDining: VILLA_MEDIA.kitchenDining,
  bedroom: VILLA_MEDIA.bedroom,
  bathroom: VILLA_MEDIA.bathroom,
  dressing: VILLA_MEDIA.dressing,
} as const;

export function HouseJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<HouseJourneyController | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [frameState, setFrameState] = useState<CameraFrameState>(() =>
    computeCameraFrameState(0)
  );
  const [manualChapterIndex, setManualChapterIndex] = useState(0);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReducedMotion(isReduced);

    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = () => setReducedMotion(mq.matches);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setAssetsReady(true);
      setLoadProgress(1);
      return;
    }

    let cancelled = false;

    preloadVillaImages((loaded, total) => {
      if (!cancelled) {
        setLoadProgress(loaded / total);
      }
    })
      .then((images) => {
        if (cancelled || !sectionRef.current || !canvasRef.current) return;
        setAssetsReady(true);

        const controller = initHouseScrollAnimation({
          triggerEl: sectionRef.current,
          canvasEl: canvasRef.current,
          images,
          onStateChange: (nextState) => {
            setFrameState(nextState);
          },
        });
        controllerRef.current = controller;
      })
      .catch((err) => {
        console.error('Walkthrough media preload failed:', err);
        if (!cancelled) {
          setReducedMotion(true);
          setAssetsReady(true);
        }
      });

    return () => {
      cancelled = true;
      controllerRef.current?.destroy();
      controllerRef.current = null;
    };
  }, [reducedMotion]);

  const activeChapter = reducedMotion
    ? HOUSE_JOURNEY_CHAPTERS[manualChapterIndex]
    : frameState.chapter;

  const activeProgress = reducedMotion
    ? (manualChapterIndex + 1) / HOUSE_JOURNEY_CHAPTERS.length
    : frameState.progress;

  const handleSelectChapter = (idx: number) => {
    const bounded = Math.max(
      0,
      Math.min(HOUSE_JOURNEY_CHAPTERS.length - 1, idx)
    );
    if (reducedMotion) {
      setManualChapterIndex(bounded);
      return;
    }
    const target = HOUSE_JOURNEY_CHAPTERS[bounded];
    const midProgress =
      target.startProgress + (target.endProgress - target.startProgress) * 0.45;
    controllerRef.current?.scrollToProgress(midProgress);
  };

  if (reducedMotion) {
    const media = IMAGE_BY_KEY[activeChapter.imageKey];
    return (
      <section
        id="house-journey"
        aria-label="Architectural walkthrough (reduced motion view)"
        data-chapter={activeChapter.code}
        data-progress={activeProgress.toFixed(2)}
        className="relative min-h-[100svh] w-full bg-[#060606] text-white flex flex-col justify-between py-20 px-6 lg:px-12 border-t border-white/10"
      >
        <div className="mx-auto w-full max-w-[1440px] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#FA3030]">
                The Architectural Walkthrough · Scene {activeChapter.code} / 10
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-normal tracking-tight">
                {activeChapter.title}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSelectChapter(manualChapterIndex - 1)}
                disabled={manualChapterIndex === 0}
                aria-label="Previous architectural scene"
                className="inline-flex items-center justify-center w-11 h-11 border border-white/25 hover:border-white disabled:opacity-35 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectChapter(manualChapterIndex + 1)}
                disabled={
                  manualChapterIndex === HOUSE_JOURNEY_CHAPTERS.length - 1
                }
                aria-label="Next architectural scene"
                className="inline-flex items-center justify-center w-11 h-11 border border-white/25 hover:border-white disabled:opacity-35 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-[#111113] border border-white/12">
            <img
              src={media.src}
              alt={media.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-white/75">
                {activeChapter.subtitle}
              </p>
              <p className="mt-1.5 text-sm md:text-base text-white/90">
                {activeChapter.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {HOUSE_JOURNEY_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.code}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`text-left px-3 py-2.5 border transition-colors ${
                  idx === manualChapterIndex
                    ? 'border-[#FA3030] bg-white/10 text-white'
                    : 'border-white/12 text-white/60 hover:text-white hover:border-white/30'
                }`}
              >
                <span className="block font-mono-tabular text-[11px] text-[#FA3030]">
                  {chap.code}
                </span>
                <span className="block text-xs truncate mt-0.5">
                  {chap.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="house-journey"
      ref={sectionRef}
      aria-label="Interactive architectural house walkthrough"
      data-chapter={activeChapter.code}
      data-progress={activeProgress.toFixed(2)}
      className="relative h-[100svh] w-full overflow-hidden bg-[#060606] text-white select-none"
    >
      {/* Full-Screen Scroll-Scrubbed Canvas Stage */}
      <canvas
        ref={canvasRef}
        data-testid="house-journey-canvas"
        className="absolute inset-0 h-full w-full block"
      />

      {/* Loading Indicator until all 6 architectural frames are ready */}
      {!assetsReady && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#060606] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-white/70">
            Preparing Architectural Sequence
          </p>
          <div className="mt-4 h-[2px] w-56 bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[#FA3030] transition-transform duration-150 origin-left"
              style={{ transform: `scaleX(${Math.max(0.08, loadProgress)})` }}
            />
          </div>
        </div>
      )}

      {/* Subtle Editorial Top Bar inside Pinned Scene */}
      <div className="pointer-events-none absolute top-20 md:top-24 left-0 right-0 z-20 mx-auto max-w-[1440px] px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/80">
          <span className="font-mono-tabular text-[#FA3030]">
            {activeChapter.code} / 10
          </span>
          <span aria-hidden="true" className="text-white/35">
            ·
          </span>
          <span>The Architectural Film</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-white/70 font-mono-tabular">
          <span>{Math.round(activeProgress * 100)}%</span>
          <div className="w-24 h-[2px] bg-white/20 overflow-hidden">
            <div
              className="h-full bg-[#FA3030]"
              style={{ width: `${Math.round(activeProgress * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Narrative Caption Overlay */}
      <div className="pointer-events-none absolute bottom-8 md:bottom-12 left-0 right-0 z-20 mx-auto max-w-[1440px] px-6 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-xl space-y-2.5">
          <p className="text-xs uppercase tracking-[0.2em] text-white/75">
            {activeChapter.subtitle}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white text-balance">
            {activeChapter.title}
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-white/85">
            {activeChapter.description}
          </p>
        </div>

        {/* Interactive Chapter Rail (desktop + tablet) */}
        <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-1">
          {HOUSE_JOURNEY_CHAPTERS.map((chap, idx) => {
            const isCurrent = chap.code === activeChapter.code;
            return (
              <button
                key={chap.code}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                aria-label={`Jump to scene ${chap.code}: ${chap.title}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`px-2.5 py-2 font-mono-tabular text-[11px] border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FA3030] ${
                  isCurrent
                    ? 'border-[#FA3030] bg-[#FA3030] text-white'
                    : 'border-white/20 bg-black/50 text-white/70 hover:text-white hover:border-white/50'
                }`}
              >
                {chap.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessibility skip/mode helper */}
      <div className="sr-only" aria-live="polite">
        Scene {activeChapter.code} of 10: {activeChapter.title}.{' '}
        {activeChapter.description}
      </div>
    </section>
  );
}
