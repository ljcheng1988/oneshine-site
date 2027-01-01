'use client';

/**
 * Combines:
 *  - Animate UI registry `icons-lucide-copy` variants (rect/path nudge on hover: merge / default)
 *  - Animate UI overlap icon morph (Copy -> Check)
 *  - Magic UI `RippleButton` surface (ripples + copper-tint wave)
 */
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { Check } from 'lucide-react';
import { RippleButton } from '@/components/magicui/RippleButton';
import { cn } from '@/lib/utils';

const copyAnimations = {
  default: {
    rect: {
      initial: { x: 0, y: 0, transition: { duration: 0.3, ease: 'easeInOut' } },
      animate: { x: 1, y: 1, transition: { duration: 0.3, ease: 'easeInOut' } },
    },
    path: {
      initial: { x: 0, y: 0, transition: { duration: 0.3, ease: 'easeInOut' } },
      animate: { x: -1, y: -1, transition: { duration: 0.3, ease: 'easeInOut' } },
    },
  },
  merge: {
    rect: {
      initial: { y: 0, x: 0 },
      animate: {
        y: -3,
        x: -3,
        transition: { duration: 0.3, ease: 'easeInOut' },
      },
    },
    path: {
      initial: { y: 0, x: 0 },
      animate: {
        y: 3,
        x: 3,
        transition: { duration: 0.3, ease: 'easeInOut' },
      },
    },
  },
} as const satisfies Record<string, Record<'rect' | 'path', Variants>>;

interface CopyActionButtonProps {
  getText: () => string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyActionButton({
  getText,
  label = 'Copy RFQ text',
  copiedLabel = 'Copied · ready to send',
  className,
}: CopyActionButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const text = getText();
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const variantKey = hovered && !copied ? 'merge' : 'default';
  const active = hovered || copied;

  return (
    <RippleButton
      rippleColor="#b8893e"
      duration="650ms"
      onClick={() => {
        void handleCopy();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-live="polite"
      className={cn(
        'h-13 gap-2.5 rounded-full border-[1.5px] border-espresso/20 bg-espresso px-6 text-sm font-semibold text-[#f6efe4] hover:border-brass/70',
        copied && 'border-[#3c5a3f]/60 bg-[#2c4330] text-[#e9f3e6]',
        className,
      )}
    >
      <span className="inline-flex items-center gap-2.5">
        <span className="grid size-5 place-items-center [grid-template-areas:'overlap']">
          <AnimatePresence initial={false}>
            {copied ? (
              <motion.span
                key="check"
                style={{ gridArea: 'overlap' }}
                initial={reduce ? { opacity: 0 } : { scale: 0.3, rotate: -45, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { scale: 0.3, rotate: 30, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              >
                <Check className="size-5 text-[#a6e3a1]" strokeWidth={2.6} />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                style={{ gridArea: 'overlap' }}
                initial={reduce ? { opacity: 0 } : { scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { scale: 0.3, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              >
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <motion.rect
                    width={14}
                    height={14}
                    x={8}
                    y={8}
                    rx={2}
                    ry={2}
                    variants={copyAnimations[variantKey].rect}
                    initial="initial"
                    animate={active ? 'animate' : 'initial'}
                  />
                  <motion.path
                    d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
                    variants={copyAnimations[variantKey].path}
                    initial="initial"
                    animate={active ? 'animate' : 'initial'}
                  />
                </motion.svg>
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span>{copied ? copiedLabel : label}</span>
      </span>
    </RippleButton>
  );
}
