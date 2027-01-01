import { SlidersHorizontal } from 'lucide-react';
import { useEasing } from '@/lib/easing';
import { PRESETS } from '@/lib/easing';

const LIBS = [
  { name: 'liquid-glass-react', role: 'Glass refraction in the navbar & material lens' },
  { name: 'Motion', role: 'layoutId shared elements, layout shifts & path interpolation' },
  { name: 'NumberFlow', role: 'Rolling tier prices & totals (synchronized timeline)' },
  { name: 'dnd kit', role: 'Drag-to-rank sample box priority' },
  { name: 'Animate UI', role: 'Switch / LiquidButton / icon micro-interactions' },
  { name: 'React Bits', role: 'SplitText masked reveal & Aurora glow' },
  { name: 'Magic UI', role: 'MagicCard / Shimmer / Ripple / progress ring' },
  { name: 'bezier-easing', role: 'One global cubic-bezier easing hub' },
];

export function Footer() {
  const { setLabOpen, presetId } = useEasing();

  return (
    <footer className="border-t border-white/10 bg-espresso pt-14 pb-28 text-[#cbb79d]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-brass/15 font-serif text-xl font-bold text-brass-light ring-1 ring-brass/30">
                S
              </span>
              <div>
                <div className="font-serif text-lg font-bold text-[#fbf3e4]">SUGE ATELIER</div>
                <div className="text-xs text-[#9e8e7b]">Custom PU leather keychains & accessories · OEM / ODM</div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#9e8e7b]">
              Dongguan, Guangdong · 2,800 m² in-house leather production · 300+ PU colors and 120 cutting dies in stock. Small mixed batches for concept stores, brand anniversaries and IP collaborations.
            </p>
            <button
              type="button"
              onClick={() => setLabOpen(true)}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-brass/35 bg-brass/10 px-4 py-2 text-xs font-semibold text-brass-light transition-colors hover:bg-brass/20"
            >
              <SlidersHorizontal className="size-3.5" />
              Tune the site-wide easing (current: {presetId === 'custom' ? 'Custom' : PRESETS[presetId].name})
            </button>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-3 text-[11px] font-semibold tracking-widest text-[#9e8e7b] uppercase">
              Powered by 8 Motion Libraries · Chosen for real scenarios, not decoration
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {LIBS.map((l) => (
                <div key={l.name} className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5">
                  <div className="font-mono text-xs font-semibold text-brass-light">{l.name}</div>
                  <div className="mt-0.5 text-[11px] text-[#a89987]">{l.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/8 pt-6 text-[11px] text-[#8c7d6c] sm:flex-row">
          <span>© 2027 SUGE ATELIER · B2B Motion Showcase Demo</span>
          <span>React 19 + Vite + Tailwind CSS v4 · All graphics and motion run offline</span>
        </div>
      </div>
    </footer>
  );
}
