'use client';

/**
 * Animate UI button pattern:
 *  - `hoverScale` / `tapScale` from primitives-buttons-button
 *  - overlapping icon slots via CSS grid `[grid-template-areas:'overlap']` (icons never shift layout)
 *  - AnimatePresence label + icon state transitions
 */
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion, type Transition } from 'motion/react';
import { Check, Loader2, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AsyncStatus = 'idle' | 'loading' | 'success';

interface AsyncButtonProps {
  status?: AsyncStatus;
  idleText?: string;
  loadingText?: string;
  successText?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  transition?: Transition;
}

export function AsyncButton({
  status = 'idle',
  idleText = 'Generate RFQ',
  loadingText = 'Calculating die & tier pricing…',
  successText = 'RFQ generated',
  onClick,
  disabled,
  className,
  transition,
}: AsyncButtonProps) {
  const reduce = useReducedMotion();
  const iconTransition: Transition = transition ?? {
    type: 'spring',
    stiffness: 420,
    damping: 28,
  };
  const textTransition: Transition = transition ?? { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

  return (
    <motion.button
      type="button"
      layout
      whileHover={reduce || disabled || status === 'loading' ? undefined : { scale: 1.02 }}
      whileTap={reduce || disabled || status === 'loading' ? undefined : { scale: 0.965 }}
      transition={transition}
      onClick={onClick}
      disabled={disabled || status === 'loading'}
      aria-busy={status === 'loading'}
      className={cn(
        'inline-flex h-13 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-cognac px-7 text-sm font-semibold tracking-wide text-[#fff8ee] shadow-[0_10px_28px_-10px_rgba(169,88,40,0.65)] transition-colors hover:bg-cognac-deep focus-visible:ring-3 focus-visible:ring-cognac/40 focus-visible:outline-none disabled:cursor-wait',
        status === 'success' && 'bg-[#3c5a3f] shadow-[0_10px_28px_-10px_rgba(60,90,63,0.55)]',
        className,
      )}
    >
      {/* Overlap grid keeps icon slot width fixed during state morph */}
      <span className="grid size-5 place-items-center [grid-template-areas:'overlap']">
        <AnimatePresence initial={false}>
          {status === 'idle' && (
            <motion.span
              key="idle"
              style={{ gridArea: 'overlap' }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -35, y: 6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: 30, y: -6 }}
              transition={iconTransition}
            >
              <ArrowUpRight className="size-5" strokeWidth={2.2} />
            </motion.span>
          )}
          {status === 'loading' && (
            <motion.span
              key="loading"
              style={{ gridArea: 'overlap' }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
              transition={iconTransition}
            >
              <Loader2 className="size-5 animate-spin" strokeWidth={2.2} />
            </motion.span>
          )}
          {status === 'success' && (
            <motion.span
              key="success"
              style={{ gridArea: 'overlap' }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -40 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: 30 }}
              transition={iconTransition}
            >
              <Check className="size-5" strokeWidth={2.6} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {/* Label slide-swap */}
      <span className="relative inline-grid overflow-hidden [grid-template-areas:'overlap']">
        <AnimatePresence initial={false}>
          <motion.span
            key={status}
            style={{ gridArea: 'overlap' }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: '105%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: '-105%' }}
            transition={textTransition}
            className="whitespace-nowrap"
          >
            {status === 'idle' && idleText}
            {status === 'loading' && loadingText}
            {status === 'success' && successText}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
