import { motion } from 'motion/react';
import NumberFlow, { NumberFlowGroup } from '@number-flow/react';
import { ArrowRight, Check, Info, TrendingDown } from 'lucide-react';
import SplitText from '@/components/reactbits/SplitText';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { ShimmerButton } from '@/components/magicui/ShimmerButton';
import { RippleButton } from '@/components/magicui/RippleButton';
import { PRICE_TIERS, SAMPLE_RETAIL_UNIT } from '@/data/product';
import { useStudio } from '@/state/studio';
import { useEasing } from '@/lib/easing';
import { cn } from '@/lib/utils';

const QUICK_QTY = [300, 500, 1000, 2000, 5000];

export function Pricing() {
  const { qty, setQty, quote, leather, hardware, method, logoText } = useStudio();
  const { transition, flowTransform, flowSpin, flowOpacity, css } = useEasing();

  const methodAdd = { deboss: 0, foil: 0.05, print: 0.03 }[method];
  const fillPct = Math.min(100, Math.max(0, ((Math.min(qty, 10000) - 100) / (10000 - 100)) * 100));

  const flowProps = {
    locales: 'en-US',
    transformTiming: flowTransform,
    spinTiming: flowSpin,
    opacityTiming: flowOpacity,
  };

  return (
    <section id="pricing" className="relative bg-[#ece2d3] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-xs font-semibold tracking-[0.24em] text-cognac uppercase">02 / Tiered MOQ & Pricing</div>
            <SplitText
              tag="h2"
              text="Transparent tiered pricing, no hidden minimums"
              splitType="words, chars"
              trigger="view"
              effect="rise"
              delay={24}
              duration={0.9}
              textAlign="left"
              className="mt-2 font-serif text-3xl font-bold text-espresso sm:text-4xl lg:text-[44px]"
            />
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mocha sm:text-base">
              Every tier is calculated live from your selected leather, hardware and crafts. Drag the quantity slider and watch unit price and total roll smoothly across tiers.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/60 px-4 py-2 text-xs text-mocha ring-1 ring-[#d9cbb6]">
            <Info className="size-3.5 text-cognac" /> Rolling numbers driven by the bezier-easing curve
          </div>
        </div>

        <NumberFlowGroup>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Quantity & tiers */}
            <div className="space-y-6 lg:col-span-7">
              {/* Quantity card */}
              <div className="rounded-[28px] border border-[#d9cbb6] bg-[#fbf8f2] p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-mocha uppercase">Order quantity (PCS)</div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <NumberFlow
                        {...flowProps}
                        value={qty}
                        format={{ useGrouping: true }}
                        className="font-serif text-5xl font-bold text-espresso sm:text-6xl"
                      />
                      <span className="text-sm font-medium text-mocha">pcs</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {QUICK_QTY.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setQty(q)}
                        className={cn(
                          'cursor-pointer rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-colors',
                          qty === q
                            ? 'border-espresso bg-espresso text-brass-light'
                            : 'border-[#dfd4c4] bg-white text-mocha hover:border-cognac hover:text-cognac',
                        )}
                      >
                        {q >= 1000 ? `${q / 1000}k` : q}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <input
                    type="range"
                    min={100}
                    max={10000}
                    step={50}
                    value={Math.min(qty, 10000)}
                    aria-label="Order quantity slider"
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="atelier-range w-full"
                    style={{ '--fill': `${fillPct}%` } as React.CSSProperties}
                  />
                  <div className="mt-2 flex justify-between font-mono text-[11px] text-mocha">
                    <span>100</span>
                    <span>500</span>
                    <span>2,000</span>
                    <span>5,000</span>
                    <span>10,000</span>
                  </div>
                </div>

                {/* MOQ notice */}
                {qty < quote.moq ? (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                    <span>
                      Current MOQ is <strong className="font-mono">{quote.moq}</strong> pcs (set by die / specialty crafts)
                    </span>
                    <RippleButton
                      rippleColor="#a95828"
                      duration="600ms"
                      onClick={() => setQty(quote.moq)}
                      className="h-8 rounded-full bg-amber-900 px-3.5 text-xs font-semibold text-amber-50 hover:bg-amber-800"
                    >
                      Quote at MOQ
                    </RippleButton>
                  </div>
                ) : (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#eef3ea] px-4 py-3 text-xs text-[#345237]">
                    <span className="flex items-center gap-2">
                      <Check className="size-4" strokeWidth={2.6} />
                      MOQ met ({quote.moq} pcs) · Current tier: {quote.tier.label}
                    </span>
                    {quote.nextTierLabel && (
                      <span className="font-medium">
                        Add <strong className="font-mono">{quote.toNextTier.toLocaleString('en-US')}</strong> pcs to unlock “{quote.nextTierLabel}”
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Tier cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PRICE_TIERS.map((t) => {
                  const active = quote.tier.id === t.id;
                  const tierUnit = Math.round(quote.baseAt300 * t.discount * 100) / 100;
                  const rangeLabel =
                    t.id === 'oem' ? `${t.min.toLocaleString('en-US')}+ pcs` : `${t.min.toLocaleString('en-US')} – ${t.max.toLocaleString('en-US')} pcs`;

                  return (
                    <motion.button
                      key={t.id}
                      type="button"
                      onClick={() => setQty(t.min)}
                      whileTap={{ scale: 0.985 }}
                      transition={transition}
                      className={cn(
                        'relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border p-5 text-left transition-colors',
                        active
                          ? 'border-espresso bg-[#fbf8f2] shadow-[0_20px_45px_-24px_rgba(28,20,15,0.4)]'
                          : 'border-[#d9cbb6] bg-[#f7f1e7]/80 hover:border-cognac/50',
                      )}
                    >
                      {active && (
                        <motion.div
                          layoutId="tier-card-beam"
                          transition={transition}
                          className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-espresso"
                        />
                      )}
                      <div className="flex w-full items-start justify-between">
                        <div>
                          <div className="text-sm font-bold text-espresso">{t.label}</div>
                          <div className="mt-0.5 font-mono text-[11px] text-mocha">{rangeLabel}</div>
                        </div>
                        <span
                          className={cn(
                            'rounded-full px-2.5 py-1 font-mono text-[11px] font-bold',
                            active ? 'bg-cognac text-white' : 'bg-[#ece2d3] text-mocha',
                          )}
                        >
                          {t.discount === 1 ? 'List price' : `Save ${Math.round((1 - t.discount) * 100)}%`}
                        </span>
                      </div>

                      <div className="mt-4 flex items-baseline gap-1">
                        <NumberFlow
                          {...flowProps}
                          value={tierUnit}
                          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                          prefix="$"
                          className={cn('font-serif text-3xl font-bold', active ? 'text-cognac' : 'text-espresso')}
                        />
                        <span className="text-xs text-mocha">/ pc</span>
                      </div>

                      <ul className="mt-4 w-full space-y-1.5 text-xs text-mocha">
                        <li className="flex items-center gap-1.5">
                          <Check className="size-3 text-cognac" /> Bulk lead time from {t.leadDays} days
                        </li>
                        {t.perks.slice(0, 2).map((p) => (
                          <li key={p} className="flex items-start gap-1.5 leading-snug">
                            <Check className="mt-0.5 size-3 shrink-0 text-cognac" /> {p}
                          </li>
                        ))}
                      </ul>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right: Dark live quote card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 overflow-hidden rounded-[28px] bg-espresso p-7 text-[#f7efe2] shadow-[0_32px_70px_-28px_rgba(28,20,15,0.6)] sm:p-8">
                <BorderBeam size={120} duration={9} colorFrom="#e7c88a" colorTo="#a95828" borderWidth={1.5} />

                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-[0.2em] text-brass-light uppercase">Live Quote</span>
                  <span className="rounded-full border border-brass/30 bg-brass/10 px-2.5 py-1 font-mono text-[10px] text-brass-light">
                    {quote.tier.label}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="text-xs text-[#b9a892]">Estimated ex-works unit price (customized with {logoText || 'SUGE'})</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <NumberFlow
                      {...flowProps}
                      value={quote.unitPrice}
                      format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                      prefix="$"
                      className="font-serif text-6xl font-bold tracking-tight text-brass-light"
                    />
                    <span className="text-sm text-[#b9a892]">/ pc</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-[#b9a892]">
                    <span>Comparable retail reference ${SAMPLE_RETAIL_UNIT.toFixed(2)}</span>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      <TrendingDown className="size-3" />
                      <NumberFlow {...flowProps} value={quote.savingPct} format={{ maximumFractionDigits: 1 }} suffix="%" />
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs">
                  {[
                    { label: `Blank base + standard ring (300 pc tier)`, val: 0.97 },
                    { label: `Leather: ${leather.name}`, val: leather.priceAdd },
                    { label: `Hardware: ${hardware.name}`, val: hardware.surcharge },
                    { label: `Logo: ${method === 'foil' ? 'Gold Foil' : method === 'deboss' ? 'Blind Deboss' : 'Screen Print'}`, val: methodAdd },
                    { label: `Extra crafts (${quote.enabledCrafts.length})`, val: quote.craftAdd },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between text-[#d8cab8]">
                      <span>{row.label}</span>
                      <NumberFlow
                        {...flowProps}
                        value={row.val}
                        format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                        prefix="+$"
                        className="font-mono text-xs text-[#f3e6d0]"
                      />
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-1 text-brass-light">
                    <span>Volume tier discount ({quote.tier.label})</span>
                    <span className="font-mono font-semibold">-{quote.discountOff}%</span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                  <div className="flex items-center justify-between text-xs text-[#cbb79d]">
                    <span>Estimated goods total ({qty.toLocaleString('en-US')} pcs)</span>
                    <span>Lead time ~{quote.leadDays} days</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <NumberFlow
                      {...flowProps}
                      value={quote.total}
                      format={{ useGrouping: true, maximumFractionDigits: 0 }}
                      prefix="$"
                      className="font-serif text-4xl font-bold text-[#fbf3e4]"
                    />
                    {quote.toolFee > 0 && <span className="text-xs text-brass-light">Incl. die ${quote.toolFee}</span>}
                  </div>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-[#9e8e7b]">
                  * All prices in USD. Ex-works reference price, taxes excluded, international freight not included; standard custom die waived at ≥2,000 pcs. Final price subject to the signed contract and pre-production sample.
                </p>

                <ShimmerButton
                  shimmerColor="#ffe6b8"
                  shimmerDuration="3s"
                  background="linear-gradient(135deg, #b9632f 0%, #9c4c1e 100%)"
                  className="mt-6 w-full py-3.5 font-semibold"
                  onClick={() => document.getElementById('rfq')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span className="flex w-full items-center justify-center gap-2">
                    Take this configuration to RFQ <ArrowRight className="size-4" />
                  </span>
                </ShimmerButton>
                <p className="mt-3 text-center text-[10px] text-[#9e8e7b]">
                  CSS easing: <span className="font-mono">{css}</span>
                </p>
              </div>
            </div>
          </div>
        </NumberFlowGroup>
      </div>
    </section>
  );
}
