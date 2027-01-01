import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import bezier from 'bezier-easing';
import type { Transition } from 'motion/react';

export type PresetId = 'precision' | 'liquid' | 'atelier' | 'custom';
export type BezierPoints = [number, number, number, number];

export interface EasingPreset {
  id: Exclude<PresetId, 'custom'>;
  name: string;
  en: string;
  desc: string;
  points: BezierPoints;
  duration: number;
  glassElasticity: number;
}

export const PRESETS: Record<Exclude<PresetId, 'custom'>, EasingPreset> = {
  precision: {
    id: 'precision',
    name: 'Precision',
    en: 'Precision · Out-Quint',
    desc: 'Fast start, zero overshoot. Crisp as a skiving knife — ideal for rolling quotes, spec switches and dense forms.',
    points: [0.22, 1, 0.36, 1],
    duration: 0.56,
    glassElasticity: 0.1,
  },
  liquid: {
    id: 'liquid',
    name: 'Liquid Bounce',
    en: 'Liquid · Overshoot',
    desc: 'Gentle mid-course push with a light overshoot at the end (y₁≈1.42). Great for switches, drag-settling and liquid glass.',
    points: [0.3, 1.42, 0.58, 1],
    duration: 0.68,
    glassElasticity: 0.26,
  },
  atelier: {
    id: 'atelier',
    name: 'Atelier',
    en: 'Atelier · In-Out',
    desc: 'Symmetric slow-in, slow-out with a grounded, ceremonial feel. Suits wide panel resizes, drawers and headlines.',
    points: [0.65, 0, 0.35, 1],
    duration: 0.84,
    glassElasticity: 0.08,
  },
};

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/**
 * Detect software-only WebGL rasterizers (SwiftShader in CI, llvmpipe on Linux, Microsoft Basic Render over RDP).
 * Hardware GPUs get the full liquid-glass-react SVG refraction; software renderers fall back to frosted glass.
 */
function isSoftwareRenderer(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

interface EasingContextValue {
  presetId: PresetId;
  points: BezierPoints;
  duration: number;
  css: string;
  ease: (t: number) => number;
  motionEase: [number, number, number, number];
  transition: Transition;
  flowTransform: EffectTiming;
  flowSpin: EffectTiming;
  flowOpacity: EffectTiming;
  dndTransition: string;
  dndDropAnimation: { duration: number; easing: string };
  glassElasticity: number;
  applyPreset: (id: Exclude<PresetId, 'custom'>) => void;
  setPoints: (pts: BezierPoints) => void;
  labOpen: boolean;
  setLabOpen: (open: boolean) => void;
}

const EasingContext = createContext<EasingContextValue | null>(null);

export function BezierEasingProvider({ children }: { children: ReactNode }) {
  const [presetId, setPresetId] = useState<PresetId>('precision');
  const [points, setPointsState] = useState<BezierPoints>(PRESETS.precision.points);
  const [duration, setDuration] = useState<number>(PRESETS.precision.duration);
  const [glassElasticity, setGlassElasticity] = useState<number>(
    PRESETS.precision.glassElasticity,
  );
  const [labOpen, setLabOpen] = useState(false);

  const css = useMemo(
    () =>
      `cubic-bezier(${round3(points[0])}, ${round3(points[1])}, ${round3(points[2])}, ${round3(points[3])})`,
    [points],
  );

  const ease = useMemo(
    () => bezier(points[0], points[1], points[2], points[3]),
    [points],
  );

  const motionEase = useMemo<[number, number, number, number]>(
    () => [points[0], points[1], points[2], points[3]],
    [points],
  );

  const transition = useMemo<Transition>(
    () => ({ duration, ease: motionEase }),
    [duration, motionEase],
  );

  const flowTransform = useMemo<EffectTiming>(
    () => ({ duration: Math.round(duration * 920), easing: css }),
    [duration, css],
  );
  const flowSpin = useMemo<EffectTiming>(
    () => ({ duration: Math.round(duration * 1250), easing: css }),
    [duration, css],
  );
  const flowOpacity = useMemo<EffectTiming>(
    () => ({ duration: Math.round(duration * 420), easing: 'ease-out' }),
    [duration],
  );

  const dndTransition = useMemo(
    () => `transform ${Math.round(duration * 640)}ms ${css}`,
    [duration, css],
  );
  const dndDropAnimation = useMemo(
    () => ({ duration: Math.round(duration * 680), easing: css }),
    [duration, css],
  );

  const applyPreset = useCallback((id: Exclude<PresetId, 'custom'>) => {
    const p = PRESETS[id];
    setPresetId(id);
    setPointsState([...p.points]);
    setDuration(p.duration);
    setGlassElasticity(p.glassElasticity);
  }, []);

  const setPoints = useCallback((pts: BezierPoints) => {
    const clamped: BezierPoints = [
      round3(Math.min(1, Math.max(0, pts[0]))),
      round3(Math.min(1.6, Math.max(-0.5, pts[1]))),
      round3(Math.min(1, Math.max(0, pts[2]))),
      round3(Math.min(1.6, Math.max(-0.5, pts[3]))),
    ];
    setPointsState(clamped);
    setPresetId('custom');
    setDuration(0.66);
    setGlassElasticity(Math.min(0.3, Math.max(0.05, (clamped[1] - 1) * 0.35 + 0.08)));
  }, []);

  // One-time renderer capability check for glass filter quality
  useEffect(() => {
    if (isSoftwareRenderer()) document.documentElement.classList.add('glass-lite');
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--ease-brand', css);
    root.style.setProperty('--dur-brand', `${duration}s`);
    root.style.setProperty('--ease-ripple', css);
  }, [css, duration]);

  const value = useMemo<EasingContextValue>(
    () => ({
      presetId,
      points,
      duration,
      css,
      ease,
      motionEase,
      transition,
      flowTransform,
      flowSpin,
      flowOpacity,
      dndTransition,
      dndDropAnimation,
      glassElasticity,
      applyPreset,
      setPoints,
      labOpen,
      setLabOpen,
    }),
    [
      presetId,
      points,
      duration,
      css,
      ease,
      motionEase,
      transition,
      flowTransform,
      flowSpin,
      flowOpacity,
      dndTransition,
      dndDropAnimation,
      glassElasticity,
      applyPreset,
      setPoints,
      labOpen,
    ],
  );

  return <EasingContext.Provider value={value}>{children}</EasingContext.Provider>;
}

export function useEasing() {
  const ctx = useContext(EasingContext);
  if (!ctx) throw new Error('useEasing must be used within BezierEasingProvider');
  return ctx;
}
