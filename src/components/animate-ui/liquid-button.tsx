'use client';

/**
 * Adapted from Animate UI registry: buttons-liquid
 * Source: https://animate-ui.com/r/buttons-liquid.json
 * Adaptation: removes `@animate-ui/react` runtime helpers (uses motion/react `useReducedMotion` + `cn`),
 * keeps the exact CSS variable `--liquid-button-*` bottom-fill mechanism.
 */
import * as React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps, type Transition } from 'motion/react';
import { cn } from '@/lib/utils';

const HOVER_TRANSITION: Transition = {
  transform: { duration: 0.3, ease: 'easeOut' },
  '--liquid-button-fill-width': { duration: 0 },
  '--liquid-button-fill-height': { duration: 0 },
  '--liquid-button-delay': { duration: 0 },
} as Transition;

const DEFAULT_TRANSITION: Transition = {
  transform: { type: 'spring', stiffness: 400, damping: 30 },
  default: { duration: 0.3, ease: [0.25, 0.1, 0.35, 1] },
};

type LiquidButtonProps = HTMLMotionProps<'button'> & {
  delay?: string;
  fillHeight?: string;
  hoverScale?: number;
  tapScale?: number;
  textColor?: string;
  hoverTextColor?: string;
  fillColor?: string;
  bgColor?: string;
};

function LiquidButton({
  delay = '0.3s',
  fillHeight = '3px',
  hoverScale = 1,
  tapScale = 0.97,
  textColor = '#a95828',
  hoverTextColor = '#fff8ee',
  fillColor = '#a95828',
  bgColor = 'transparent',
  transition,
  style,
  className,
  ...props
}: LiquidButtonProps) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      initial={reduce ? undefined : { transform: 'scale(1)' }}
      whileTap={reduce ? undefined : { transform: `scale(${tapScale})` }}
      whileHover={{
        ...(reduce || hoverScale === 1 ? {} : { transform: `scale(${hoverScale})` }),
        '--liquid-button-fill-width': '100%',
        '--liquid-button-fill-height': '100%',
        '--liquid-button-delay': delay,
        transition: HOVER_TRANSITION,
      }}
      transition={transition ?? DEFAULT_TRANSITION}
      data-slot="liquid-button"
      className={cn(
        'liquid-btn inline-flex h-11 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-cognac/30 disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      style={
        {
          '--liquid-button-fill-width': '-1%',
          '--liquid-button-fill-height': fillHeight,
          '--liquid-button-delay': '0s',
          '--liquid-button-background-color': bgColor,
          '--liquid-button-color': fillColor,
          '--liquid-button-text-color': textColor,
          '--liquid-button-hover-text': hoverTextColor,
          color: 'var(--liquid-button-text-color)',
          background:
            'linear-gradient(var(--liquid-button-color) 0 0) no-repeat calc(200% - var(--liquid-button-fill-width, -1%)) 100% / 200% var(--liquid-button-fill-height, 0.2em)',
          backgroundColor: 'var(--liquid-button-background-color)',
          transition: `background ${delay} var(--liquid-button-delay, 0s), color ${delay} ${delay}, background-position ${delay} calc(${delay} - var(--liquid-button-delay, 0s))`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  );
}

export { LiquidButton, type LiquidButtonProps };
