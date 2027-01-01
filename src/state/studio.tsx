import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  HARDWARE,
  INITIAL_SAMPLES,
  LEATHER_COLORS,
  LOGO_METHODS,
  SILHOUETTES,
  computeQuote,
  type HardwareId,
  type HardwareFinish,
  type LeatherColor,
  type LogoMethod,
  type SampleItem,
  type ShapeId,
  type Silhouette,
} from '@/data/product';

export interface StudioContextValue {
  shape: ShapeId;
  setShape: (s: ShapeId) => void;
  silhouette: Silhouette;
  leatherId: string;
  setLeatherId: (id: string) => void;
  leather: LeatherColor;
  hardwareId: HardwareId;
  setHardwareId: (id: HardwareId) => void;
  hardware: HardwareFinish;
  method: LogoMethod;
  setMethod: (m: LogoMethod) => void;
  logoText: string;
  setLogoText: (t: string) => void;
  crafts: string[];
  toggleCraft: (id: string, checked?: boolean) => void;
  qty: number;
  setQty: (q: number) => void;
  customDie: boolean;
  setCustomDie: (v: boolean) => void;
  quote: ReturnType<typeof computeQuote>;
  samples: SampleItem[];
  setSamples: (s: SampleItem[]) => void;
  activeSampleItems: SampleItem[];
  sampleTotal: number;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [shape, setShape] = useState<ShapeId>('rect');
  const [leatherId, setLeatherId] = useState('cognac');
  const [hardwareId, setHardwareId] = useState<HardwareId>('brass');
  const [method, setMethod] = useState<LogoMethod>('foil');
  const [logoText, setLogoText] = useState('SUGE');
  const [crafts, setCrafts] = useState<string[]>(['edge', 'stitch']);
  const [qty, setQtyState] = useState(1000);
  const [customDie, setCustomDie] = useState(false);
  const [samples, setSamples] = useState<SampleItem[]>(INITIAL_SAMPLES);

  const silhouette = useMemo(() => SILHOUETTES.find((s) => s.id === shape) ?? SILHOUETTES[0], [shape]);
  const leather = useMemo(() => LEATHER_COLORS.find((l) => l.id === leatherId) ?? LEATHER_COLORS[0], [leatherId]);
  const hardware = useMemo(() => HARDWARE.find((h) => h.id === hardwareId) ?? HARDWARE[0], [hardwareId]);

  const setQty = useCallback((q: number) => {
    setQtyState(Math.max(100, Math.min(20000, Math.round(q))));
  }, []);

  const toggleCraft = useCallback((id: string, checked?: boolean) => {
    setCrafts((prev) => {
      const nextChecked = checked ?? !prev.includes(id);
      if (nextChecked) return prev.includes(id) ? prev : [...prev, id];
      return prev.filter((c) => c !== id);
    });
  }, []);

  const quote = useMemo(
    () =>
      computeQuote({
        qty,
        leather,
        hardware,
        method,
        crafts,
        customDie,
        moqFloor: silhouette.moq,
      }),
    [qty, leather, hardware, method, crafts, customDie, silhouette.moq],
  );

  const activeSampleItems = useMemo(() => samples.filter((s) => s.enabled), [samples]);
  const sampleTotal = useMemo(() => activeSampleItems.reduce((acc, s) => acc + s.price, 0), [activeSampleItems]);

  const value: StudioContextValue = {
    shape,
    setShape,
    silhouette,
    leatherId,
    setLeatherId,
    leather,
    hardwareId,
    setHardwareId,
    hardware,
    method,
    setMethod,
    logoText,
    setLogoText,
    crafts,
    toggleCraft,
    qty,
    setQty,
    customDie,
    setCustomDie,
    quote,
    samples,
    setSamples,
    activeSampleItems,
    sampleTotal,
  };

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
