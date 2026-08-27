'use client';

import { ReactLenis, type LenisRef } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, type ReactNode } from 'react';

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    const sync = () => ScrollTrigger.update();
    const lenis = lenisRef.current?.lenis;

    lenis?.on('scroll', sync);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis?.off('scroll', sync);
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{ autoRaf: false, lerp: 0.095, smoothWheel: true, syncTouch: false, anchors: true }}
    >
      {children}
    </ReactLenis>
  );
}
