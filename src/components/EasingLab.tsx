import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { Check, Copy, Play, RotateCcw, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { PRESETS, useEasing, type BezierPoints, type PresetId } from '@/lib/easing';
import { cn } from '@/lib/utils';

const SVG_W = 300;
const SVG_H = 286;
const PAD_X = 44;
const BOX_W = 212;
const BOX_H = 200;
const Y_MIN = -0.4;
const Y_MAX = 1.6;

function toPx(x: number, y: number): [number, number] {
  const px = PAD_X + x * BOX_W;
  const py = PAD_X + (1 - (y - Y_MIN) / (Y_MAX - Y_MIN)) * BOX_H;
  return [px, py];
}

function CurveMini({ points, className }: { points: BezierPoints; className?: string }) {
  const w = 64;
  const h = 48;
  const px = (x: number) => 6 + x * (w - 12);
  const py = (y: number) => h - 8 - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (h - 16);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className}>
      <line x1={px(0)} y1={py(0)} x2={px(1)} y2={py(1)} stroke="#d8cab8" strokeDasharray="2 2" strokeWidth="1" />
      <path
        d={`M ${px(0)} ${py(0)} C ${px(points[0])} ${py(points[1])} ${px(points[2])} ${py(points[3])} ${px(1)} ${py(1)}`}
        fill="none"
        stroke="#a95828"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EasingLab() {
  const {
    presetId,
    points,
    duration,
    css,
    transition,
    flowTransform,
    glassElasticity,
    applyPreset,
    setPoints,
    labOpen,
    setLabOpen,
  } = useEasing();

  const [dragging, setDragging] = useState<'p1' | 'p2' | null>(null);
  const [tick, setTick] = useState(0);
  const [trackW, setTrackW] = useState(240);
  const [copied, setCopied] = useState(false);
  const [benchValue, setBenchValue] = useState(1280);
  const svgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const measure = useCallback(() => {
    if (trackRef.current) {
      setTrackW(Math.max(120, trackRef.current.clientWidth - 44));
    }
  }, []);

  useEffect(() => {
    if (!labOpen) return;
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLabOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      ro.disconnect();
      window.removeEventListener('keydown', onKey);
    };
  }, [labOpen, measure, setLabOpen]);

  useEffect(() => {
    if (!labOpen) return;
    setBenchValue((v) => (v === 1280 ? 48600 : 1280));
  }, [tick, labOpen]);

  const updateFromClient = useCallback(
    (which: 'p1' | 'p2', clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const sx = ((clientX - rect.left) / rect.width) * SVG_W;
      const sy = ((clientY - rect.top) / rect.height) * SVG_H;
      const x = Math.min(1, Math.max(0, (sx - PAD_X) / BOX_W));
      const yRaw = (1 - (sy - PAD_X) / BOX_H) * (Y_MAX - Y_MIN) + Y_MIN;
      const yClamped = Math.min(Y_MAX, Math.max(Y_MIN, yRaw));
      const next: BezierPoints = [...points];
      if (which === 'p1') {
        next[0] = x;
        next[1] = yClamped;
      } else {
        next[2] = x;
        next[3] = yClamped;
      }
      setPoints(next);
    },
    [points, setPoints],
  );

  const [p1x, p1y] = toPx(points[0], points[1]);
  const [p2x, p2y] = toPx(points[2], points[3]);
  const [x0, y0] = toPx(0, 0);
  const [x1, y1] = toPx(1, 1);
  const [, yOvershootTop] = toPx(0, 1.4);
  const [, yUnitLine] = toPx(0, 1);
  const [, yZeroLine] = toPx(0, 0);

  const handleCopyCss = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  const presets = [PRESETS.precision, PRESETS.liquid, PRESETS.atelier];

  return (
    <>
      {/* Floating entry pill */}
      <motion.button
        type="button"
        onClick={() => setLabOpen(true)}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
        transition={transition}
        aria-label="Open motion & easing hub"
        className="fixed right-4 bottom-4 z-40 flex cursor-pointer items-center gap-2.5 rounded-full border border-brass/40 bg-espresso/95 py-2.5 pr-4 pl-2.5 text-[#f6efe4] shadow-[0_12px_36px_-8px_rgba(28,20,15,0.55)] backdrop-blur-md sm:right-6 sm:bottom-6"
      >
        <span className="grid size-8 place-items-center rounded-full bg-brass/20 text-brass-light">
          <SlidersHorizontal className="size-4" />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-xs font-semibold tracking-wide">Easing Hub</span>
          <span className="block font-mono text-[10px] text-[#cbb79d]">
            {presetId === 'custom' ? 'Custom curve' : PRESETS[presetId].name}
          </span>
        </span>
        <CurveMini points={points} className="h-8 w-10 rounded bg-white/5" />
      </motion.button>

      <AnimatePresence>
        {labOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration * 0.45 }}
              onClick={() => setLabOpen(false)}
              className="fixed inset-0 z-50 bg-espresso/40 backdrop-blur-[3px]"
            />
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label="Motion & easing hub"
              initial={{ x: '104%' }}
              animate={{ x: 0 }}
              exit={{ x: '104%' }}
              transition={{ duration, ease: transition.ease }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-[450px] flex-col border-l border-[#ded3c3] bg-[#fbf8f2] shadow-[-24px_0_80px_-20px_rgba(28,20,15,0.4)]"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#e8dfd2] bg-[#f4efe7] px-6 py-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-cognac uppercase">
                    <Sparkles className="size-3.5" /> bezier-easing · Single Source
                  </div>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-espresso">Motion & Easing Hub</h2>
                  <p className="mt-1 text-xs leading-relaxed text-mocha">
                    Drag the P1 / P2 handles (y can go outside [0,1] for overshoot); the same curve is injected live into Motion, GSAP, CSS, NumberFlow, dnd-kit and the progress ring.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLabOpen(false)}
                  aria-label="Close easing hub"
                  className="mt-1 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#ded3c3] bg-white/70 text-espresso transition-colors hover:bg-white"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
                {/* Presets */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold tracking-wider text-mocha uppercase">01 · Scenario presets</h3>
                    <span className="font-mono text-[11px] text-cognac">{duration.toFixed(2)}s</span>
                  </div>
                  <div className="space-y-2">
                    {presets.map((p) => {
                      const active = presetId === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => applyPreset(p.id)}
                          className={cn(
                            'relative flex w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-colors',
                            active
                              ? 'border-cognac/60 bg-[#f6e7d6]/70'
                              : 'border-[#e5dccd] bg-white/70 hover:border-cognac/30 hover:bg-white',
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="lab-preset-bar"
                              transition={transition}
                              className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full bg-cognac"
                            />
                          )}
                          <CurveMini points={p.points} className="size-12 shrink-0 rounded-lg bg-[#fbf8f2]" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-espresso">{p.name}</span>
                              <span className="font-mono text-[10px] text-mocha">{p.duration}s</span>
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed text-mocha">{p.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Interactive editor */}
                <section className="rounded-2xl border border-[#e5dccd] bg-white/80 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-xs font-semibold tracking-wider text-mocha uppercase">02 · Cubic-bezier editor</h3>
                    <button
                      type="button"
                      onClick={() => applyPreset('precision')}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-cognac hover:underline"
                    >
                      <RotateCcw className="size-3" /> Reset
                    </button>
                  </div>

                  <svg ref={svgRef} viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="w-full touch-none select-none">
                    {/* Overshoot / undershoot tint bands */}
                    <rect x={PAD_X} y={yOvershootTop} width={BOX_W} height={yUnitLine - yOvershootTop} fill="#e7c88a" opacity="0.18" />
                    <rect x={PAD_X} y={yZeroLine} width={BOX_W} height={SVG_H - PAD_X - yZeroLine} fill="#a95828" opacity="0.06" />

                    {/* Unit box & grid */}
                    <rect x={PAD_X} y={yUnitLine} width={BOX_W} height={yZeroLine - yUnitLine} fill="#fbf8f2" stroke="#d8cab8" strokeWidth="1" />
                    {[0.25, 0.5, 0.75].map((t) => (
                      <g key={t} stroke="#eee6da" strokeWidth="1">
                        <line x1={PAD_X + t * BOX_W} y1={yUnitLine} x2={PAD_X + t * BOX_W} y2={yZeroLine} />
                        <line x1={PAD_X} y1={toPx(0, t)[1]} x2={PAD_X + BOX_W} y2={toPx(0, t)[1]} />
                      </g>
                    ))}
                    <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#cbbda9" strokeDasharray="4 4" />
                    <text x={x0 - 8} y={y0 + 4} textAnchor="end" fontSize="9" fill="#8c7b69" fontFamily="monospace">0</text>
                    <text x={x0 - 8} y={y1 + 4} textAnchor="end" fontSize="9" fill="#8c7b69" fontFamily="monospace">1</text>
                    <text x={PAD_X + BOX_W - 24} y={yUnitLine - 8} fontSize="9" fill="#a95828" fontFamily="monospace">Overshoot</text>

                    {/* Handles */}
                    <line x1={x0} y1={y0} x2={p1x} y2={p1y} stroke="#b8893e" strokeWidth="2" />
                    <line x1={x1} y1={y1} x2={p2x} y2={p2y} stroke="#3a2a1e" strokeWidth="2" />
                    <path
                      d={`M ${x0} ${y0} C ${p1x} ${p1y} ${p2x} ${p2y} ${x1} ${y1}`}
                      fill="none"
                      stroke="#a95828"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />

                    {/* Draggable P1 */}
                    <g
                      className={cn(dragging === 'p1' ? 'cursor-grabbing' : 'cursor-grab')}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setDragging('p1');
                      }}
                      onPointerMove={(e) => {
                        if (dragging === 'p1') updateFromClient('p1', e.clientX, e.clientY);
                      }}
                      onPointerUp={() => setDragging(null)}
                      onPointerCancel={() => setDragging(null)}
                    >
                      <circle cx={p1x} cy={p1y} r="22" fill="transparent" />
                      <circle cx={p1x} cy={p1y} r={dragging === 'p1' ? 11 : 9} fill="#b8893e" stroke="#fff" strokeWidth="2.5" />
                      <text x={p1x + 13} y={p1y - 10} fontSize="10" fontWeight="700" fill="#8a621f" fontFamily="monospace">P1</text>
                    </g>

                    {/* Draggable P2 */}
                    <g
                      className={cn(dragging === 'p2' ? 'cursor-grabbing' : 'cursor-grab')}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setDragging('p2');
                      }}
                      onPointerMove={(e) => {
                        if (dragging === 'p2') updateFromClient('p2', e.clientX, e.clientY);
                      }}
                      onPointerUp={() => setDragging(null)}
                      onPointerCancel={() => setDragging(null)}
                    >
                      <circle cx={p2x} cy={p2y} r="22" fill="transparent" />
                      <circle cx={p2x} cy={p2y} r={dragging === 'p2' ? 11 : 9} fill="#2d2017" stroke="#fff" strokeWidth="2.5" />
                      <text x={p2x + 13} y={p2y - 10} fontSize="10" fontWeight="700" fill="#2d2017" fontFamily="monospace">P2</text>
                    </g>
                  </svg>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f4efe7] px-3 py-2.5">
                    <code className="font-mono text-xs font-semibold text-espresso">{css}</code>
                    <button
                      type="button"
                      onClick={() => void handleCopyCss()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-medium text-cognac shadow-sm"
                    >
                      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-mocha">
                     Current liquid-glass elasticity <code className="font-mono text-cognac">elasticity = {glassElasticity.toFixed(2)}</code>
                    (linked to y₁ overshoot: more overshoot makes the glass lens follow the pointer with more spring).
                  </p>
                </section>

                {/* Live bench */}
                <section className="rounded-2xl border border-[#e5dccd] bg-white/80 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold tracking-wider text-mocha uppercase">03 · Live track preview</h3>
                    <button
                      type="button"
                      onClick={() => {
                        setTick((t) => t + 1);
                        measure();
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-espresso px-3 py-1.5 text-xs font-medium text-[#f6efe4]"
                    >
                      <Play className="size-3" /> Play test
                    </button>
                  </div>
                  <div ref={trackRef} className="space-y-3">
                    <div className="rounded-xl bg-[#f4efe7] p-2.5">
                      <div className="mb-1.5 flex justify-between text-[11px] text-mocha">
                        <span>Translate track · Motion</span>
                        <span className="font-mono">duration {duration}s</span>
                      </div>
                      <div key={`pos-${tick}`} className="h-8">
                        <motion.div
                          initial={{ x: 0 }}
                          animate={{ x: trackW }}
                          transition={{ duration, ease: transition.ease }}
                          className="size-8 rounded-lg bg-gradient-to-br from-cognac to-cognac-deep shadow-md"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#f4efe7] p-2.5">
                      <div>
                        <div className="text-[11px] text-mocha">Number roll · NumberFlow</div>
                        <div className="mt-0.5 text-[10px] text-mocha/70">spinTiming &amp; transformTiming share the curve</div>
                      </div>
                      <NumberFlow
                        value={benchValue}
                        format={{ useGrouping: true }}
                        transformTiming={flowTransform}
                        spinTiming={flowTransform}
                        className="font-mono text-xl font-bold text-espresso"
                      />
                    </div>
                    <div className="rounded-xl bg-[#f4efe7] p-2.5">
                      <div className="mb-1.5 text-[11px] text-mocha">Scale spring</div>
                      <div className="flex justify-center py-1" key={`scale-${tick}`}>
                        <motion.div
                          initial={{ scaleX: 0.45, opacity: 0.45 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          transition={{ duration: duration * 1.1, ease: transition.ease }}
                          className="h-3 w-4/5 origin-left rounded-full bg-gradient-to-r from-brass via-cognac to-brass"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLabOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      window.setTimeout(() => window.dispatchEvent(new CustomEvent('suge:replay-split')), 450);
                    }}
                    className="mt-3 w-full cursor-pointer rounded-xl border border-cognac/30 bg-cognac/5 py-2 text-xs font-semibold text-cognac hover:bg-cognac/10"
                  >
                    Back to top · Replay Hero headline with this curve (GSAP)
                  </button>
                </section>

                {/* Engine mapping table */}
                <section className="rounded-2xl border border-[#e5dccd] bg-[#1c140f] p-4 text-[#e8dccb]">
                  <h3 className="mb-3 text-xs font-semibold tracking-wider text-brass-light uppercase">04 · Live parameter distribution</h3>
                  <dl className="space-y-2 font-mono text-[11px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#a89987]">Motion ease</dt>
                      <dd className="truncate">[{points.map((n) => n.toFixed(2)).join(', ')}]</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#a89987]">CSS --ease-brand</dt>
                      <dd className="truncate text-brass-light">{css}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#a89987]">GSAP ease</dt>
                      <dd className="truncate">fn(t) ← bezier-easing</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#a89987]">NumberFlow</dt>
                      <dd className="truncate">{String(flowTransform.duration)}ms · bezier</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#a89987]">dnd-kit</dt>
                      <dd className="truncate">transform {Math.round(duration * 640)}ms</dd>
                    </div>
                  </dl>
                </section>

                <PresetIdBadge presetId={presetId} />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function PresetIdBadge({ presetId }: { presetId: PresetId }) {
  return (
    <p className="pb-2 text-center text-[11px] text-mocha/70">
      Easing ID: <span className="font-mono">{presetId}</span> · Tip: use “Precision” for B2B quote numbers and “Liquid Bounce” for gift-box switches
    </p>
  );
}
