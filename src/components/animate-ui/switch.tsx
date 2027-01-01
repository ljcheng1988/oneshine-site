'use client';

/**
 * Adapted from Animate UI registry: primitives-base-switch
 * Source: https://animate-ui.com/r/primitives-base-switch.json
 * Adaptation:
 *  - `@base-ui-components/react/switch` -> `@base-ui/react/switch` (renamed official package)
 *  - Local `cn` + lightweight strict-context / controlled-state helpers (no extra registry deps)
 *  - `nativeButton={true}` since Root renders a real `motion.button` (avoids span/button mismatch)
 *  - `layoutDependency` bound to `isChecked` + reduced-motion respect
 */
import * as React from 'react';
import { Switch as SwitchPrimitives } from '@base-ui/react/switch';
import {
  motion,
  useReducedMotion,
  type TargetAndTransition,
  type VariantLabels,
  type HTMLMotionProps,
  type LegacyAnimationControls,
  type Transition,
} from 'motion/react';

function getStrictContext<T>(name: string): readonly [
  React.FC<{ value: T; children: React.ReactNode }>,
  () => T,
] {
  const ctx = React.createContext<T | undefined>(undefined);
  ctx.displayName = name;
  function Provider({ value, children }: { value: T; children: React.ReactNode }) {
    return <ctx.Provider value={value}>{children}</ctx.Provider>;
  }
  function useCtx() {
    const v = React.useContext(ctx);
    if (v === undefined) throw new Error(`${name} must be used within ${name}Provider`);
    return v;
  }
  return [Provider, useCtx] as const;
}

function useControlledState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}): [T, (next: T | ((prev: T) => T)) => void] {
  const [internal, setInternal] = React.useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? (value as T) : internal;

  const setValue = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(current) : next;
      if (!isControlled) setInternal(resolved);
      onChange?.(resolved);
    },
    [current, isControlled, onChange],
  );

  return [current, setValue];
}

type SwitchContextType = {
  isChecked: boolean;
  setIsChecked: (checked: boolean) => void;
  isPressed: boolean;
  setIsPressed: (isPressed: boolean) => void;
};

const [SwitchProvider, useSwitch] =
  getStrictContext<SwitchContextType>('SwitchContext');

type SwitchProps = Omit<HTMLMotionProps<'button'>, 'onChange' | 'checked' | 'defaultChecked'> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  id?: string;
};

function Switch({
  name,
  defaultChecked = false,
  checked,
  onCheckedChange,
  disabled,
  readOnly,
  id,
  onKeyDown,
  onKeyUp,
  ...props
}: SwitchProps) {
  const [isPressed, setIsPressed] = React.useState(false);
  const [isChecked, setIsChecked] = useControlledState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const reduce = useReducedMotion();

  return (
    <SwitchProvider
      value={{ isChecked, setIsChecked: (v: boolean) => setIsChecked(v), isPressed, setIsPressed }}
    >
      <SwitchPrimitives.Root
        nativeButton
        name={name}
        id={id}
        checked={isChecked}
        onCheckedChange={(next: boolean) => setIsChecked(next)}
        disabled={disabled}
        readOnly={readOnly}
        render={
          <motion.button
            type="button"
            data-slot="switch"
            whileTap={reduce ? undefined : 'tap'}
            initial={false}
            onTapStart={() => setIsPressed(true)}
            onTapCancel={() => setIsPressed(false)}
            onTap={() => setIsPressed(false)}
            onBlur={() => setIsPressed(false)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') setIsPressed(true);
              onKeyDown?.(e);
            }}
            onKeyUp={(e) => {
              setIsPressed(false);
              onKeyUp?.(e);
            }}
            {...props}
          />
        }
      />
    </SwitchProvider>
  );
}

type SwitchThumbProps = Omit<
  React.ComponentProps<typeof SwitchPrimitives.Thumb>,
  'render' | 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'
> & {
  pressedAnimation?: TargetAndTransition | VariantLabels | boolean | LegacyAnimationControls;
  transition?: Transition;
};

function SwitchThumb({
  pressedAnimation = { width: 26 },
  transition = { type: 'spring', stiffness: 320, damping: 26 },
  className,
  ...props
}: SwitchThumbProps) {
  const { isPressed, isChecked } = useSwitch();
  const reduce = useReducedMotion();

  const pressTarget =
    !reduce && isPressed && pressedAnimation && typeof pressedAnimation === 'object' && !Array.isArray(pressedAnimation)
      ? (pressedAnimation as TargetAndTransition)
      : undefined;

  return (
    <SwitchPrimitives.Thumb
      render={
        <motion.span
          data-slot="switch-thumb"
          layout
          layoutDependency={isChecked}
          transition={reduce ? { duration: 0 } : transition}
          animate={reduce ? undefined : pressTarget ?? { width: 20, scaleX: 1, scaleY: 1 }}
          className={[isChecked ? 'ml-auto' : 'ml-0', className].filter(Boolean).join(' ')}
          {...(props as HTMLMotionProps<'span'>)}
        />
      }
    />
  );
}

type SwitchIconPosition = 'left' | 'right' | 'thumb';

type SwitchIconProps = HTMLMotionProps<'div'> & {
  position: SwitchIconPosition;
};

function SwitchIcon({
  position,
  transition = { type: 'spring', bounce: 0 },
  ...props
}: SwitchIconProps) {
  const { isChecked } = useSwitch();

  const isAnimated = React.useMemo(() => {
    if (position === 'right') return !isChecked;
    if (position === 'left') return isChecked;
    if (position === 'thumb') return true;
    return false;
  }, [position, isChecked]);

  return (
    <motion.div
      data-slot={`switch-${position}-icon`}
      animate={isAnimated ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={transition}
      {...props}
    />
  );
}

export {
  Switch,
  SwitchThumb,
  SwitchIcon,
  useSwitch,
  type SwitchProps,
  type SwitchThumbProps,
  type SwitchIconProps,
  type SwitchIconPosition,
  type SwitchContextType,
};
