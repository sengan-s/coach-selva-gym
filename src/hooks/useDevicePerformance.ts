import { useEffect, useState } from 'react';

export interface PerformanceProfile {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  particleCount: number;
  dpr: [number, number];
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDevicePerformance(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(() => {
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    const prefersReducedMotion =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    const webglSupported = checkWebGLSupport();

    return {
      isMobile,
      prefersReducedMotion,
      webglSupported,
      particleCount: prefersReducedMotion ? 0 : isMobile ? 35 : 95,
      dpr: isMobile ? [1, 1.5] : [1, 2],
    };
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const isMobile = window.innerWidth < 768;
      const prefersReducedMotion = mq.matches;
      setProfile((prev) => ({
        ...prev,
        isMobile,
        prefersReducedMotion,
        particleCount: prefersReducedMotion ? 0 : isMobile ? 35 : 95,
        dpr: isMobile ? [1, 1.5] : [1, 2],
      }));
    };

    mq.addEventListener('change', update);
    window.addEventListener('resize', update);
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return profile;
}
