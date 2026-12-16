import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VILLA_MEDIA } from '../data/properties';
import {
  CameraFrameState,
  VillaImageKey,
  computeCameraFrameState,
} from '../utils/houseScrollLogic';

gsap.registerPlugin(ScrollTrigger);

export type LoadedImageMap = Record<VillaImageKey, HTMLImageElement>;

const IMAGE_SOURCE_MAP: Record<VillaImageKey, string> = {
  exterior: VILLA_MEDIA.exterior.src,
  entranceLiving: VILLA_MEDIA.entranceLiving.src,
  kitchenDining: VILLA_MEDIA.kitchenDining.src,
  bedroom: VILLA_MEDIA.bedroom.src,
  bathroom: VILLA_MEDIA.bathroom.src,
  dressing: VILLA_MEDIA.dressing.src,
};

export function preloadVillaImages(
  onProgress?: (loaded: number, total: number) => void
): Promise<LoadedImageMap> {
  const entries = Object.entries(IMAGE_SOURCE_MAP) as [VillaImageKey, string][];
  let loadedCount = 0;

  return new Promise((resolve, reject) => {
    const result = {} as LoadedImageMap;
    let settled = false;

    entries.forEach(([key, src]) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        loadedCount += 1;
        result[key] = img;
        onProgress?.(loadedCount, entries.length);
        if (loadedCount === entries.length && !settled) {
          settled = true;
          resolve(result);
        }
      };
      img.onerror = () => {
        if (!settled) {
          settled = true;
          reject(new Error(`Failed to load architectural scene asset: ${src}`));
        }
      };
      img.src = src;
    });
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  panX: number,
  panY: number,
  alpha: number
) {
  if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.001) return;

  ctx.save();
  ctx.globalAlpha = alpha;

  const canvasAspect = width / height;
  const imgAspect = img.naturalWidth / img.naturalHeight;

  let baseW = width;
  let baseH = height;
  if (imgAspect > canvasAspect) {
    baseH = height;
    baseW = height * imgAspect;
  } else {
    baseW = width;
    baseH = width / imgAspect;
  }

  const drawW = baseW * scale;
  const drawH = baseH * scale;

  const offsetX = (width - drawW) * 0.5 - panX * width * 0.55;
  const offsetY = (height - drawH) * 0.5 - panY * height * 0.55;

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

export function renderHouseJourneyFrame(
  ctx: CanvasRenderingContext2D,
  images: Partial<LoadedImageMap>,
  width: number,
  height: number,
  state: CameraFrameState
) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#060606';
  ctx.fillRect(0, 0, width, height);

  const primaryImg = images[state.primaryImageKey];
  const secondaryImg = state.secondaryImageKey
    ? images[state.secondaryImageKey]
    : undefined;

  if (primaryImg) {
    drawCoverImage(
      ctx,
      primaryImg,
      width,
      height,
      state.scale,
      state.panX,
      state.panY,
      1 - state.blendFactor
    );
  }

  if (secondaryImg && state.blendFactor > 0.001) {
    // Incoming scene slightly scales into place for seamless optical continuity
    const incomingScale = 1.04 - 0.02 * state.blendFactor;
    drawCoverImage(
      ctx,
      secondaryImg,
      width,
      height,
      incomingScale,
      -state.panX * 0.35,
      0,
      state.blendFactor
    );
  }

  // Subtle architectural lighting sheen over infinity pool / water chapters
  if (state.waterSheenAmount > 0.01) {
    const sheenGrad = ctx.createLinearGradient(0, height * 0.58, width, height);
    sheenGrad.addColorStop(0, `rgba(255, 224, 178, ${0.06 * state.waterSheenAmount})`);
    sheenGrad.addColorStop(0.5, `rgba(186, 220, 255, ${0.08 * state.waterSheenAmount})`);
    sheenGrad.addColorStop(1, 'rgba(6, 6, 6, 0.12)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, height * 0.55, width, height * 0.45);
  }

  // Warm interior architectural ambient glow
  if (state.warmGlowAmount > 0.01) {
    const glowGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.44,
      width * 0.06,
      width * 0.5,
      height * 0.44,
      width * 0.65
    );
    glowGrad.addColorStop(0, `rgba(255, 210, 155, ${0.07 * state.warmGlowAmount})`);
    glowGrad.addColorStop(1, 'rgba(6, 6, 6, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, width, height);
  }

  // Chapter 4 architectural glass pivot threshold effect: parting steel mullions as camera enters
  if (state.portalOpenAmount > 0.01 && state.portalOpenAmount < 0.99) {
    const opening = state.portalOpenAmount;
    const frameWidth = Math.max(10, width * 0.014);
    const leftX = width * (0.34 - opening * 0.4);
    const rightX = width * (0.66 + opening * 0.4);

    ctx.save();
    // Subtle glass reflection panes moving outward
    ctx.fillStyle = `rgba(12, 16, 24, ${0.32 * (1 - opening)})`;
    ctx.fillRect(0, 0, Math.max(0, leftX), height);
    ctx.fillRect(rightX, 0, Math.max(0, width - rightX), height);

    // Matte black architectural steel stiles
    ctx.fillStyle = `rgba(10, 10, 12, ${0.9 * (1 - opening * 0.85)})`;
    ctx.fillRect(leftX - frameWidth, 0, frameWidth, height);
    ctx.fillRect(rightX, 0, frameWidth, height);
    ctx.restore();
  }

  // Measured cinematic scrim & vignette so editorial captions always maintain >4.5:1 contrast
  const bottomScrim = ctx.createLinearGradient(0, height * 0.48, 0, height);
  bottomScrim.addColorStop(0, 'rgba(6, 6, 6, 0)');
  bottomScrim.addColorStop(0.65, 'rgba(6, 6, 6, 0.58)');
  bottomScrim.addColorStop(1, 'rgba(6, 6, 6, 0.88)');
  ctx.fillStyle = bottomScrim;
  ctx.fillRect(0, height * 0.48, width, height * 0.52);

  const topScrim = ctx.createLinearGradient(0, 0, 0, height * 0.28);
  topScrim.addColorStop(0, `rgba(6, 6, 6, ${0.65 * state.vignetteStrength + 0.25})`);
  topScrim.addColorStop(1, 'rgba(6, 6, 6, 0)');
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, width, height * 0.28);
}

export interface HouseJourneyControllerOptions {
  triggerEl: HTMLElement;
  canvasEl: HTMLCanvasElement;
  images: Partial<LoadedImageMap>;
  onStateChange: (state: CameraFrameState) => void;
}

export interface HouseJourneyController {
  scrollToProgress: (progress: number) => void;
  destroy: () => void;
}

export function initHouseScrollAnimation({
  triggerEl,
  canvasEl,
  images,
  onStateChange,
}: HouseJourneyControllerOptions): HouseJourneyController {
  const ctx = canvasEl.getContext('2d', { alpha: false });
  const stateProxy = { progress: 0 };
  let scrollTriggerInstance: ScrollTrigger | null = null;
  let rafId: number | null = null;

  const drawAtProgress = (progress: number) => {
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvasEl.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));
    if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
      canvasEl.width = targetW;
      canvasEl.height = targetH;
    }

    const frameState = computeCameraFrameState(progress);
    renderHouseJourneyFrame(ctx, images, canvasEl.width, canvasEl.height, frameState);
    onStateChange(frameState);
  };

  const scheduleDraw = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      drawAtProgress(stateProxy.progress);
    });
  };

  const gsapCtx = gsap.context(() => {
    const tween = gsap.to(stateProxy, {
      progress: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top top',
        end: '+=520%',
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          stateProxy.progress = self.progress;
          scheduleDraw();
        },
      },
    });
    scrollTriggerInstance = tween.scrollTrigger ?? null;
  }, triggerEl);

  const handleResize = () => {
    scheduleDraw();
    ScrollTrigger.refresh();
  };

  window.addEventListener('resize', handleResize);
  drawAtProgress(0);

  return {
    scrollToProgress: (targetProgress: number) => {
      const clamped = Math.max(0, Math.min(1, targetProgress));
      if (scrollTriggerInstance) {
        const y =
          scrollTriggerInstance.start +
          (scrollTriggerInstance.end - scrollTriggerInstance.start) * clamped;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    },
    destroy: () => {
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      gsapCtx.revert();
    },
  };
}
