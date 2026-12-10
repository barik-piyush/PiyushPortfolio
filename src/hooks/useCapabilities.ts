import { useEffect, useState } from 'react';

export interface MediaCapabilities {
  reducedMotion: boolean;
  isMobile: boolean;
  isTouch: boolean;
  webglSupported: boolean;
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useCapabilities(): MediaCapabilities {
  const [caps, setCaps] = useState<MediaCapabilities>(() => ({
    reducedMotion:
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isTouch:
      typeof window !== 'undefined'
        ? window.matchMedia('(pointer: coarse)').matches
        : false,
    webglSupported: checkWebGLSupport(),
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const update = () => {
      setCaps((prev) => ({
        ...prev,
        reducedMotion: motionQuery.matches,
        isMobile: window.innerWidth < 768,
        isTouch: pointerQuery.matches,
      }));
    };

    update();
    motionQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return caps;
}
