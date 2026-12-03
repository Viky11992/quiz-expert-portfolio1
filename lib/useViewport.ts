'use client';

import { useEffect, useState } from 'react';

export type ScreenTier = 'mobile' | 'tablet' | 'desktop' | 'ultrawide';

export interface ViewportState {
  width: number;
  height: number;
  aspect: number;
  tier: ScreenTier;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isPortrait: boolean;
  isTouch: boolean;
  isShortLandscape: boolean;
}

function getTier(width: number): ScreenTier {
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  if (width < 1600) return 'desktop';
  return 'ultrawide';
}

function measureViewport(): ViewportState {
  if (typeof window === 'undefined') {
    return {
      width: 1280,
      height: 800,
      aspect: 1.6,
      tier: 'desktop',
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      isPortrait: false,
      isTouch: false,
      isShortLandscape: false,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight || 1;
  const aspect = width / height;
  const tier = getTier(width);
  const isTouch =
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0;

  return {
    width,
    height,
    aspect,
    tier,
    isMobile: tier === 'mobile',
    isTablet: tier === 'tablet',
    isDesktop: tier === 'desktop' || tier === 'ultrawide',
    isPortrait: height > width,
    isTouch,
    isShortLandscape: width > height && height < 520,
  };
}

/**
 * Tracks viewport dimensions, aspect ratio, screen tier, and touch capability
 * so both 3D camera framing and UI overlays adapt smoothly to any screen size.
 */
export function useViewport(): ViewportState {
  const [viewport, setViewport] = useState<ViewportState>(measureViewport);

  useEffect(() => {
    const update = () => setViewport(measureViewport());
    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return viewport;
}
