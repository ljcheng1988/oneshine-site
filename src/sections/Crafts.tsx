import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { Check, Gift, PackageCheck, Sparkles, Stamp, Trash2, Wrench } from 'lucide-react';
import SplitText from '@/components/reactbits/SplitText';
import { AnimatedCircularProgressBar } from '@/components/magicui/AnimatedCircularProgressBar';
import { RippleButton } from '@/components/magicui/RippleButton';
import { Switch, SwitchThumb } from '@/components/animate-ui/switch';
import { LiquidButton } from '@/components/animate-ui/liquid-button';
import { KeychainArt } from '@/components/KeychainArt';
import { CRAFTS } from '@/data/product';
import { useStudio } from '@/state/studio';
import { useEasing } from '@/lib/easing';
import { cn } from '@/lib/utils';

type FilterId = 'all' | 'surface' | 'packing';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All crafts & packaging' },
  { id: 'surface', label: 'Surface & stitching' },
  { id: 'packing', label: 'Branding & packaging' },
];

const PACKING_IDS = ['tag', 'card', 'box'];

export function Crafts() {
  const {
    crafts,
    toggleCraft,
    logoText,
    leather,
    hardware,
    hardwareId,
    method,
    shape,
    qty,
    quote,
    customDie,
    setCustomDie,
    activeSampleItems,
  } = useStudio();
  const { transition, css, flowTransform, flowSpin } = useEasing();
  const [filter, setFilter] = useState<FilterId>('all');

  const visibleCrafts = CRAFTS.filter((c) => {
    if (filter === 'all') return true;
    return filter === 'packing' ? PACKING_IDS.includes(c.id) : !PACKING_IDS.includes(c.id);
  });

  // Readiness score (0 - 100) tied to genuine B2B quotation readiness
  const moqScore = Math.round(Math.min(1, qty / quote.moq) * 40);
  const materialScore = 15;
  const logoScore = logoText.trim().length > 0 ? 15 : 0;
  const craftScore = crafts.length > 0 ? 15 : 0;
  const sampleScore = activeSampleItems.length > 0 ? 15 : 0;
  const readiness = moqScore + materialScore + logoScore + craftScore + sampleScore;

  return (
    <section id="crafts" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold tracking-[0.24em] text-cognac uppercase">03 / Craft & Packaging</div>
            <SplitText
              tag="h2"
              text="Crafts and packaging, as easy as ticking options"
              splitType="words, chars"
              trigger="view"
              effect="rise"
              delay={24}
              duration={0.9}
              textAlign="left"
              className="mt-2 font-serif text-3xl font-bold text-espresso sm:text-4xl lg:text-[44px]"
            />
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mocha sm:text-base">
              Toggle a craft to stack it on; adjacent cards make room for the details with Motion <code className="font-mono text-xs">layout</code>; switching categories also drives RippleButton&apos;s ripple with the global bezier.
            </p>
          </div>

          {/* RippleButton filter tabs */}
          <div className="flex flex-wrap items-center gap-2 self-start rounded-full border border-[#ded3c3] bg-[#fbf8f2] p-1.5 md:self-auto">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <RippleButton
                  key={f.id}
                  rippleColor={active ? '#e7c88a' : '#a95828'}
                  duration="560ms"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'relative h-9 rounded-full px-4 text-xs font-semibold',
                    active ? 'text-[#fff8ee]' : 'text-mocha hover:text-espresso',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="craft-filter-pill"
                      transition={transition}
                      className="absolute inset-0 -z-10 rounded-full bg-espresso"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </RippleButton>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Switch cards with layout */}
          <motion.div layout className="lg:col-span-8">
            <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visibleCrafts.map((c) => {
                  const enabled = crafts.includes(c.id);
                  return (
                    <motion.div
                      layout
                      key={c.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={transition}
                      className={cn(
                        'overflow-hidden rounded-3xl border p-5',
                        enabled ? 'border-cognac/50 bg-[#fbf8f2] shadow-[0_18px_40px_-28px_rgba(169,88,40,0.45)]' : 'border-[#e2d8c8] bg-[#fbf8f2]/75',
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className={cn(
                              'grid size-10 shrink-0 place-items-center rounded-2xl transition-colors',
                              enabled ? 'bg-cognac text-white' : 'bg-[#ece2d3] text-mocha',
                            )}
                          >
                            {PACKING_IDS.includes(c.id) ? <Gift className="size-5" /> : c.id === 'stitch' || c.id === 'edge' ? <Wrench className="size-5" /> : <Stamp className="size-5" />}
                          </span>
                          <div>
                            <div className="text-sm font-bold text-espresso">{c.name}</div>
                            <div className="mt-0.5 font-mono text-[10px] text-mocha uppercase">{c.en}</div>
                          </div>
                        </div>

                        <Switch
                          checked={enabled}
                          onCheckedChange={(checked) => toggleCraft(c.id, checked)}
                          aria-label={c.name}
                          style={{ transitionProperty: 'background-color', transitionDuration: '0.32s', transitionTimingFunction: css }}
                          className={cn(
                            'flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5',
                            enabled ? 'bg-cognac' : 'bg-[#d8ccbc]',
                          )}
                        >
                          <SwitchThumb
                            pressedAnimation={{ width: 24 }}
                            className="block h-5 w-5 rounded-full bg-white shadow-[0_2px_6px_rgba(28,20,15,0.25)]"
                          />
                        </Switch>
                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="text-mocha">{c.summary}</span>
                        <span className="font-mono font-semibold text-cognac">+${c.surcharge.toFixed(2)}</span>
                      </div>

                      {/* Smooth height reveal via layout */}
                      <AnimatePresence initial={false}>
                        {enabled && (
                          <motion.div
                            key="specs"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: transition.duration, ease: transition.ease }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-2 border-t border-dashed border-[#d9cbb6] pt-3">
                              {c.specs.map((s) => (
                                <div key={s} className="flex items-center gap-2 text-xs text-mocha">
                                  <Check className="size-3.5 shrink-0 text-cognac" /> {s}
                                </div>
                              ))}
                              <div className="flex items-center justify-between pt-1 text-[11px]">
                                <span className="text-mocha">Craft MOQ {c.minMoq} pcs</span>
                                {c.leadAdd > 0 && <span className="text-cognac">Lead time +{c.leadAdd} days</span>}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Right: Readiness gauge + summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-[28px] border border-[#e2d8c8] bg-[#fbf8f2] p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-espresso">RFQ readiness</h3>
                  <PackageCheck className="size-4 text-cognac" />
                </div>

                <div className="mt-4 flex flex-col items-center text-center">
                  <AnimatedCircularProgressBar
                    value={readiness}
                    gaugePrimaryColor={readiness >= 90 ? '#3c5a3f' : '#a95828'}
                    gaugeSecondaryColor="#e8dfd2"
                    easing={css}
                    className="size-44 text-2xl"
                  >
                    <div className="flex flex-col items-center">
                      <NumberFlow
                        value={readiness}
                        suffix="%"
                        transformTiming={flowTransform}
                        spinTiming={flowSpin}
                        isolate
                        className="font-serif text-3xl font-bold text-espresso"
                      />
                      <span className="mt-0.5 text-[10px] font-medium text-mocha">READY</span>
                    </div>
                  </AnimatedCircularProgressBar>

                  <p className="mt-3 text-xs text-mocha">
                    {readiness >= 90 ? 'Complete — ready to send to the factory for pricing' : readiness >= 60 ? 'Basics ready; add a sample box for a sharper quote' : 'Add MOQ and custom lettering for a better quote'}
                  </p>
                </div>

                {/* Live mini preview strip */}
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#f4efe7] p-3">
                  <div className="h-16 w-16 shrink-0">
                    <KeychainArt
                      shape={shape}
                      leatherHex={leather.hex}
                      edgeHex={leather.edge}
                      hardwareId={hardwareId}
                      method={method}
                      logoText={logoText}
                      compact
                      crafts={[]}
                    />
                  </div>
                  <div className="min-w-0 flex-1 text-xs">
                    <div className="font-semibold text-espresso">{crafts.length} extra crafts selected</div>
                    <div className="mt-1 text-mocha">MOQ contribution {moqScore}/40</div>
                    {customDie && (
                      <div className="mt-1 font-medium text-cognac">
                         Custom die {quote.toolFee === 0 ? 'free' : '$' + quote.toolFee}
                      </div>
                    )}
                  </div>
                </div>

                {/* Custom die switch */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#e6ddd0] bg-white/70 px-3.5 py-3">
                  <div className="text-xs">
                    <div className="font-semibold text-espresso">Custom exclusive die</div>
                    <div className="mt-0.5 text-[11px] text-mocha">$53 · waived at ≥2,000 pcs</div>
                  </div>
                  <Switch
                    checked={customDie}
                    onCheckedChange={setCustomDie}
                    aria-label="Custom exclusive die"
                    style={{ transitionProperty: 'background-color', transitionDuration: '0.32s', transitionTimingFunction: css }}
                    className={cn(
                      'flex h-7 w-12 cursor-pointer items-center rounded-full p-0.5',
                      customDie ? 'bg-cognac' : 'bg-[#d8ccbc]',
                    )}
                  >
                    <SwitchThumb
                      pressedAnimation={{ width: 24 }}
                      className="block h-5 w-5 rounded-full bg-white shadow-md"
                    />
                  </Switch>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <LiquidButton
                    fillColor="#a95828"
                    textColor="#a95828"
                    hoverTextColor="#fff8ee"
                    bgColor="#f4efe7"
                    fillHeight="2px"
                    onClick={() => crafts.forEach((id) => toggleCraft(id, false))}
                    className="h-10 px-4 text-xs"
                  >
                    <Trash2 className="size-3.5" /> Clear add-ons
                  </LiquidButton>
                  <button
                    type="button"
                    onClick={() => document.getElementById('rfq')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-cognac hover:underline"
                  >
                    <Sparkles className="size-3.5" /> Add to RFQ →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
