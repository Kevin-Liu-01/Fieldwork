import type { Transition } from 'motion/react';

export const FRAME_SPRING: Transition = {
  type: 'spring',
  stiffness: 630,
  damping: 36,
  mass: 0.65
};

export const FRAME_FADE: Transition = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1]
};

export const FRAME_REDUCED: Transition = {
  duration: 0
};
