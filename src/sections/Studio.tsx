import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import LiquidGlass from 'liquid-glass-react';
import { Check, Layers, Palette, ScanSearch, Sparkles } from 'lucide-react';
import SplitText from '@/components/reactbits/SplitText';
import { MagicCard } from '@/components/magicui/MagicCard';
import { Switch, SwitchThumb } from '@/components/animate-ui/switch';
import { KeychainArt } from '@/components/KeychainArt';
import { HARDWARE, LEATHER_COLORS, LOGO_METHODS, SILHOUETTES, mixHex, type ShapeId } from '@/data/product';
import { useStudio } from '@/state/studio';
import { useEasing } from '@/lib/easing';
import { cn } from '@/lib/utils';

export function Studio() {
  const {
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
    quote,
  } = useStudio();
  const { transition, glassElasticity } = useEasing();

  const [followPointer, setFollowPointer] = useState(true);
  const [pointerInside, setPointerInside] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 210, y: 220 });
  const [stageSize, setStageSize] = useState({ w: 440, h: 520 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const lensTarget = useMemo(() => {
    if (followPointer && pointerInside) {
      return {
        x: Math.max(8, Math.min(stageSize.w - 236, lensPos.x - 110)),
        y: Math.max(56, Math.min(stageSize.h - 176, lensPos.y + 24)),
      };
    }
    // Idle dock sits well clear of the bottom hardware bar (leaves ~44px breathing room)
    return { x: Math.max(12, stageSize.w - 244), y: Math.max(70, stageSize.h - 188) };
  }, [followPointer, pointerInside, lensPos, stageSize]);

  return (
    <section id="studio" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold tracking-[0.24em] text-cognac uppercase">01 / Live Atelier</div>
            <SplitText
              tag="h2"
              text="Configuration Studio · Live preview"
              splitType="words, chars"
              trigger="view"
              effect="rise"
              delay={28}
              duration={0.9}
              ease="power3.out"
              textAlign="left"
              className="mt-2 font-serif text-3xl font-bold text-espresso sm:text-4xl lg:text-[44px]"
            />
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mocha sm:text-base">
              Switch silhouette, leather, hardware and logo method; the tag on the left renders stitching, edge paint and metal sheen in real time. Hover the preview to inspect grain and specs up close with the material lens.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start rounded-full border border-[#dfd4c4] bg-[#fbf8f2] px-4 py-2.5 shadow-sm md:self-auto">
            <ScanSearch className="size-4 text-cognac" />
            <span className="text-xs font-medium text-espresso">Material lens follows pointer</span>
            <Switch
              checked={followPointer}
              onCheckedChange={setFollowPointer}
              aria-label="Material lens follows pointer"
              className={cn(
                'flex h-6 w-11 cursor-pointer items-center rounded-full p-0.5 data-[checked]:bg-cognac data-[unchecked]:bg-[#d8ccbc]',
                followPointer && 'bg-cognac',
              )}
            >
              <SwitchThumb className="block size-5 rounded-full bg-white shadow-md" />
            </Switch>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Sticky live preview stage */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div
                ref={stageRef}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setLensPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                }}
                onPointerEnter={() => setPointerInside(true)}
                onPointerLeave={() => setPointerInside(false)}
                className="measure-grid relative h-[500px] w-full overflow-hidden rounded-[28px] border border-[#ded3c3] bg-[#f8f3ea] shadow-[0_24px_60px_-30px_rgba(65,40,18,0.28)] sm:h-[540px]"
              >
                {/* Top overlay info */}
                <div className="absolute top-4 right-4 left-4 z-20 flex items-start justify-between gap-2">
                  <div className="rounded-2xl border border-white/70 bg-white/75 px-3.5 py-2 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-espresso">
                      <Layers className="size-3.5 text-cognac" /> {silhouette.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-mocha">{silhouette.sizeLabel} · {leather.code}</div>
                  </div>
                  <div className="rounded-full bg-espresso px-3 py-1.5 font-mono text-[11px] font-medium text-brass-light shadow-sm">
                    MOQ {quote.moq}
                  </div>
                </div>

                {/* Leather swatch background plate under keychain */}
                <div
                  className="pointer-events-none absolute top-1/2 left-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl transition-colors duration-500"
                  style={{ background: leather.hex }}
                />

                <KeychainArt
                  shape={shape}
                  leatherHex={leather.hex}
                  edgeHex={leather.edge}
                  hardwareId={hardwareId}
                  method={method}
                  logoText={logoText}
                  crafts={crafts}
                  leatherLight={leather.light}
                  showScale
                  className="relative z-10 h-full w-full"
                />

                {/* Pointer-following Liquid Glass material lens */}
                <motion.div
                  animate={{ x: lensTarget.x, y: lensTarget.y, scale: pointerInside && followPointer ? 1.03 : 1 }}
                  transition={{ duration: 0.36, ease: transition.ease }}
                  className="pointer-events-none absolute top-0 left-0 z-30 w-[228px]"
                >
                  <div className="relative h-[116px] w-full">
                    <LiquidGlass
                      style={{ position: 'absolute', left: '50%', top: '50%', width: 'max-content' }}
                      padding="11px 13px"
                      cornerRadius={20}
                      displacementScale={64}
                      blurAmount={0.05}
                      saturation={180}
                      elasticity={glassElasticity}
                      overLight
                    >
                      <div className="lg-lens-inner w-[202px] text-espresso">
                        <div className="flex items-center gap-2.5 rounded-2xl bg-[#fbf8f2]/86 p-2 shadow-sm">
                          <span
                            className="relative size-12 shrink-0 rounded-xl border border-black/10 shadow-inner"
                            style={{
                              background: `radial-gradient(circle at 30% 25%, ${mixHex(leather.hex, '#ffffff', 0.25)}, ${leather.hex} 65%, ${leather.edge})`,
                            }}
                          >
                            <span
                              className="absolute inset-1.5 rounded-lg border border-dashed"
                              style={{ borderColor: mixHex(leather.hex, '#ffffff', 0.45) }}
                            />
                          </span>
                          <div className="min-w-0 flex-1 leading-tight">
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-xs font-bold text-espresso">{leather.name}</span>
                              <span className="font-mono text-[9px] text-cognac">{leather.code}</span>
                            </div>
                            <div className="mt-1 text-[10px] text-mocha">{leather.finish}</div>
                            <div className="mt-1 flex items-center justify-between text-[10px] font-medium text-cognac">
                              <span>1.8mm · water-based PU</span>
                              <span className="font-mono">+¥{leather.priceAdd.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </LiquidGlass>
                  </div>
                </motion.div>

                {/* Bottom bar */}
                <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between rounded-2xl border border-[#e3d8c7] bg-[#fbf8f2]/90 px-4 py-2.5 text-xs backdrop-blur-md">
                  <span className="font-medium text-espresso">{hardware.name} · {hardware.saltSpray}</span>
                  <span className="font-mono font-semibold text-cognac">Est. {quote.leadDays} days</span>
                </div>
              </div>

              <p className="mt-3 flex items-center gap-2 px-1 text-xs text-mocha">
                <Sparkles className="size-3.5 text-brass" />
                Tip: the lens card uses <code className="rounded bg-black/5 px-1 font-mono text-[11px]">position:absolute + outer motion transform</code> to avoid clashing with LiquidGlass&apos;s built-in transform.
              </p>
            </div>
          </div>

          {/* Right: Configurator controls */}
          <div className="space-y-7 lg:col-span-7">
            {/* Step 1: Silhouette */}
            <div className="rounded-3xl border border-[#e2d8c8] bg-[#fbf8f2] p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2.5 text-base font-bold text-espresso">
                  <span className="grid size-6 place-items-center rounded-full bg-cognac/12 text-xs font-bold text-cognac">1</span>
                  Cutting die silhouette <span className="text-xs font-normal text-mocha">4 stock dies, die fee waived</span>
                </h3>
                {silhouette.moq > 300 && <span className="text-xs text-cognac">MOQ 500 pcs for this shape</span>}
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SILHOUETTES.map((s) => {
                  const active = s.id === shape;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShape(s.id as ShapeId)}
                      className={cn(
                        'group relative cursor-pointer rounded-2xl border p-3.5 text-left transition-colors',
                        active ? 'border-cognac/50 bg-cognac/[0.04]' : 'border-[#e6ddd0] bg-white/70 hover:border-cognac/25',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="shape-card-glow"
                          transition={transition}
                          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-cognac"
                        />
                      )}
                      <div className="mx-auto flex h-16 w-full items-center justify-center">
                        <svg viewBox="0 0 80 64" className="h-14 w-16 overflow-visible">
                          <circle cx="40" cy="7" r="5" fill="none" stroke={active ? '#a95828' : '#9c8c7b'} strokeWidth="2" />
                          <rect
                            x={40 - 30}
                            y="18"
                            width="60"
                            height={s.id === 'circle' ? 42 : s.id === 'arch' ? 40 : 36}
                            rx={s.id === 'rect' ? 8 : s.id === 'circle' ? 21 : s.id === 'oval' ? 20 : 18}
                            fill={active ? 'rgba(169,88,40,0.16)' : 'rgba(110,85,60,0.06)'}
                            stroke={active ? '#a95828' : '#7d6b59'}
                            strokeWidth="1.6"
                          />
                        </svg>
                      </div>
                      <div className="mt-1 text-sm font-semibold text-espresso">{s.name}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-mocha">{s.sizeLabel}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Leather colors with MagicCard */}
            <div className="rounded-3xl border border-[#e2d8c8] bg-[#fbf8f2] p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2.5 text-base font-bold text-espresso">
                  <span className="grid size-6 place-items-center rounded-full bg-cognac/12 text-xs font-bold text-cognac">2</span>
                  PU leather swatches <span className="text-xs font-normal text-mocha">8 colors in stock · Pantone matching available</span>
                </h3>
                <Palette className="size-4 text-mocha" />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {LEATHER_COLORS.map((c) => {
                  const active = c.id === leatherId;
                  return (
                    <MagicCard
                      key={c.id}
                      mode="gradient"
                      gradientFrom="#c98a4b"
                      gradientTo="#e7c88a"
                      gradientColor="rgba(218, 172, 104, 0.16)"
                      gradientOpacity={active ? 1 : 0.85}
                      className={cn('rounded-2xl', active && 'ring-2 ring-cognac')}
                      style={{ '--color-background': active ? '#fbf2e6' : '#fbf8f2' } as React.CSSProperties}
                    >
                      <button
                        type="button"
                        onClick={() => setLeatherId(c.id)}
                        className="flex w-full cursor-pointer flex-col p-3.5 text-left"
                        aria-pressed={active}
                      >
                        <div className="flex w-full items-start justify-between">
                          <span
                            className="size-11 rounded-xl border border-black/10 shadow-[inset_0_1px_3px_rgba(255,255,255,0.3)]"
                            style={{
                              background: `linear-gradient(135deg, ${mixHex(c.hex, '#ffffff', 0.16)}, ${c.hex} 60%, ${mixHex(c.hex, '#000000', 0.16)})`,
                            }}
                          />
                          {active && (
                            <span className="grid size-5 place-items-center rounded-full bg-cognac text-white">
                              <Check className="size-3.5" strokeWidth={3} />
                            </span>
                          )}
                        </div>
                        <div className="mt-3 text-sm font-semibold text-espresso">{c.name}</div>
                        <div className="mt-0.5 font-mono text-[10px] text-mocha">{c.code}</div>
                        <div className="mt-1.5 text-[11px] font-medium text-cognac">
                          {c.priceAdd === 0 ? 'Base color · +¥0.00' : `Custom color +¥${c.priceAdd.toFixed(2)}`}
                        </div>
                      </button>
                    </MagicCard>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Hardware */}
            <div className="rounded-3xl border border-[#e2d8c8] bg-[#fbf8f2] p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2.5 text-base font-bold text-espresso">
                <span className="grid size-6 place-items-center rounded-full bg-cognac/12 text-xs font-bold text-cognac">3</span>
                Hardware plating & findings
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {HARDWARE.map((h) => {
                  const active = h.id === hardwareId;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setHardwareId(h.id)}
                      className={cn(
                        'relative flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-colors',
                        active ? 'border-cognac bg-cognac/[0.06]' : 'border-[#e6ddd0] bg-white/70 hover:border-cognac/30',
                      )}
                    >
                      <span
                        className="size-9 shrink-0 rounded-full border border-black/15 shadow-inner"
                        style={{
                          background: `conic-gradient(from 40deg, ${h.stops[0]}, ${h.stops[1]}, ${h.stops[2]}, ${h.stops[3]}, ${h.stops[0]})`,
                        }}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-espresso">{h.name}</div>
                        <div className="mt-0.5 text-[10px] text-mocha">{h.saltSpray}</div>
                        <div className="mt-0.5 font-mono text-[10px] text-cognac">+¥{h.surcharge.toFixed(2)}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Logo method & text */}
            <div className="rounded-3xl border border-[#e2d8c8] bg-[#fbf8f2] p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2.5 text-base font-bold text-espresso">
                  <span className="grid size-6 place-items-center rounded-full bg-cognac/12 text-xs font-bold text-cognac">4</span>
                  Logo method & lettering
                </h3>
                <span className="text-xs text-mocha">Artwork accepted: AI / CDR / PDF vector files</span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#eee6d9] p-1.5">
                {LOGO_METHODS.map((m) => {
                  const active = m.id === method;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className={cn(
                        'relative cursor-pointer rounded-xl px-2 py-2.5 text-xs font-semibold transition-colors sm:text-sm',
                        active ? 'text-[#fff8ee]' : 'text-mocha hover:text-espresso',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="logo-method-pill"
                          transition={transition}
                          className="absolute inset-0 rounded-xl bg-espresso shadow-sm"
                        />
                      )}
                      <span className="relative z-10 block">{m.name}</span>
                      <span className={cn('relative z-10 mt-0.5 block font-mono text-[10px] font-normal', active ? 'text-brass-light' : 'text-mocha/80')}>
                        +¥{m.surcharge.toFixed(2)} / pc
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-xs text-mocha">
                {LOGO_METHODS.find((m) => m.id === method)?.note}
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="relative flex-1">
                  <span className="sr-only">Logo text</span>
                  <input
                    value={logoText}
                    maxLength={12}
                    onChange={(e) => setLogoText(e.target.value.toUpperCase())}
                    placeholder="Enter brand lettering (e.g. SUGE)"
                    className="h-12 w-full rounded-xl border border-[#d9cbb8] bg-white px-4 pr-16 font-serif text-lg font-bold tracking-[0.2em] text-espresso uppercase outline-none transition-shadow focus:border-cognac focus:ring-3 focus:ring-cognac/15"
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-[11px] text-mocha">
                    {logoText.length}/12
                  </span>
                </label>
                <div className="flex items-center gap-2">
                  {['SUGE', 'ATELIER', 'N°07'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setLogoText(preset)}
                      className="cursor-pointer rounded-full border border-[#dfd4c4] bg-white px-3 py-2 font-mono text-xs text-cognac transition-colors hover:border-cognac hover:bg-cognac/5"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
