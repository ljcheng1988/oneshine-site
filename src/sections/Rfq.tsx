import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { CheckCircle2, FileText, Mail, MessageSquare, Send } from 'lucide-react';
import SplitText from '@/components/reactbits/SplitText';
import { RippleButton } from '@/components/magicui/RippleButton';
import { AsyncButton, type AsyncStatus } from '@/components/animate-ui/async-button';
import { CopyActionButton } from '@/components/animate-ui/copy-button';
import { useStudio } from '@/state/studio';
import { useEasing } from '@/lib/easing';
import { cn } from '@/lib/utils';

const TRADE_TERMS = ['EXW', 'FOB', 'DDP'] as const;

export function Rfq() {
  const {
    shape,
    silhouette,
    leatherId,
    leather,
    hardwareId,
    hardware,
    method,
    logoText,
    crafts,
    qty,
    quote,
    customDie,
    activeSampleItems,
  } = useStudio();
  const { transition, flowTransform, flowSpin, css } = useEasing();

  const [company, setCompany] = useState('Qimu Lifestyle Concept Store');
  const [contact, setContact] = useState('buyer@qimu-retail.example');
  const [terms, setTerms] = useState<(typeof TRADE_TERMS)[number]>('FOB');
  const [notes, setNotes] = useState('Please match the edge paint and foil logo to Pantone 19-1532 TCX. Prioritize the sample box in the listed order.');
  const [status, setStatus] = useState<AsyncStatus>('idle');
  const [rfqNo, setRfqNo] = useState('SG-RFQ-2027-0108');
  const [error, setError] = useState('');

  // Reset success state automatically when configuration changes
  const configHash = `${shape}|${leatherId}|${hardwareId}|${method}|${logoText}|${crafts.join(',')}|${qty}|${customDie}|${activeSampleItems.map((s) => s.id).join(',')}`;
  useEffect(() => {
    setStatus((s) => (s === 'success' ? 'idle' : s));
  }, [configHash]);

  const methodLabel = method === 'foil' ? 'Gold Foil' : method === 'deboss' ? 'Blind Deboss' : 'Screen Print';
  const craftLabels = quote.enabledCrafts.map((c) => c.name);
  const sampleOrderText = activeSampleItems.length
    ? activeSampleItems.map((s, i) => `${i + 1}.${s.title}(${s.leadDays}d)`).join(' → ')
    : 'No samples selected';
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const buildRfqText = () =>
    [
      '[SUGE ATELIER · B2B Custom RFQ]',
      `RFQ No.: ${rfqNo} (${today})`,
      `Company / Brand: ${company}`,
      `Contact: ${contact}`,
      `Trade terms: ${terms}`,
      '----------------------------------------',
      `Silhouette: ${silhouette.name} (${silhouette.sizeLabel})`,
      `Leather: ${leather.name} ${leather.code} (${leather.finish})`,
      `Hardware: ${hardware.name} (${hardware.saltSpray})`,
      `Logo method: ${methodLabel} | Lettering: ${logoText || 'SUGE'}`,
      `Extra crafts: ${craftLabels.length ? craftLabels.join(', ') : 'Standard configuration (no add-ons)'}`,
      `Custom die: ${customDie ? (quote.toolFee === 0 ? 'Yes (free at 2,000+ pcs)' : `Yes ($${quote.toolFee})`) : 'Standard stock die'}`,
      `Quantity: ${qty} pcs (MOQ ${quote.moq} pcs)`,
      `Estimated unit price: $${quote.unitPrice.toFixed(2)} / pc (USD)`,
      `Estimated total: $${quote.total.toLocaleString('en-US')}`,
      `Estimated lead time: ~${quote.leadDays} days`,
      `Sampling priority: ${sampleOrderText}`,
      `Notes: ${notes || 'None'}`,
      '----------------------------------------',
      'Please send a formal tax-inclusive quotation, swatch dispatch timing and sampling schedule. Thank you!',
    ].join('\n');

  const handleSubmit = () => {
    if (!company.trim() || !contact.trim()) {
      setError('Please enter your company name and contact details so we can send back a formal quotation.');
      return;
    }
    setError('');
    setStatus('loading');
    window.setTimeout(() => {
      const serial = String(Math.floor(1000 + Math.random() * 9000));
      setRfqNo(`SG-RFQ-2027-${serial}`);
      setStatus('success');
    }, 1100);
  };

  return (
    <section id="rfq" className="relative overflow-hidden bg-espresso py-20 text-[#f7efe2] lg:py-28">
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(760px 460px at 88% 12%, rgba(169,88,40,0.24), transparent 70%), radial-gradient(600px 420px at 10% 90%, rgba(184,137,62,0.14), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 max-w-3xl">
          <div className="text-xs font-semibold tracking-[0.24em] text-brass-light uppercase">05 / Request For Quotation</div>
          <SplitText
            tag="h2"
            text="Generate a professional RFQ in one click"
            splitType="words, chars"
            trigger="view"
            effect="rise"
            delay={28}
            duration={0.9}
            textAlign="left"
            className="mt-2 font-serif text-3xl font-bold text-[#fbf3e4] sm:text-4xl lg:text-[44px]"
          />
          <p className="mt-3 text-sm leading-relaxed text-[#cbb79d] sm:text-base">
            Your leather, hardware, crafts, quantity and sample-box priority are compiled automatically. Copy the formatted text to send to your sourcing contact, or submit it to receive a dedicated RFQ number.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: form */}
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-[#d8cab8]">
                  Company / Brand name <span className="text-cognac">*</span>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Northwind Brand Trading Co."
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-espresso/60 px-3.5 text-sm text-[#fbf3e4] outline-none transition-colors focus:border-brass-light"
                  />
                </label>
                <label className="block text-xs font-medium text-[#d8cab8]">
                  Email / WhatsApp <span className="text-cognac">*</span>
                  <input
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="So we can send the formal quotation"
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-espresso/60 px-3.5 text-sm text-[#fbf3e4] outline-none transition-colors focus:border-brass-light"
                  />
                </label>
              </div>

              <div className="mt-5">
                <div className="mb-2 text-xs font-medium text-[#d8cab8]">Trade terms (Incoterms)</div>
                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-espresso/70 p-1.5 ring-1 ring-white/10">
                  {TRADE_TERMS.map((t) => {
                    const active = terms === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTerms(t)}
                        className={cn(
                          'relative cursor-pointer rounded-xl py-2.5 text-xs font-semibold transition-colors',
                          active ? 'text-espresso' : 'text-[#cbb79d] hover:text-white',
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="trade-term-pill"
                            transition={transition}
                            className="absolute inset-0 rounded-xl bg-brass-light"
                          />
                        )}
                        <span className="relative z-10">{t}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="mt-5 block text-xs font-medium text-[#d8cab8]">
                Requirements / Pantone reference / packaging notes
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/12 bg-espresso/60 p-3.5 text-sm leading-relaxed text-[#fbf3e4] outline-none transition-colors focus:border-brass-light"
                />
              </label>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 text-xs text-amber-300"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <AsyncButton
                  status={status}
                  idleText="Submit RFQ · Get pricing"
                  loadingText="Calculating die & tier pricing…"
                  successText="RFQ submitted · Number generated"
                  onClick={handleSubmit}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                />
                <CopyActionButton getText={buildRfqText} className="border-white/20 bg-white/[0.06] hover:bg-white/12" />
              </div>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={transition}
                    className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-100"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                    <div>
                      <div className="font-semibold">RFQ entered the priority pricing queue (demo)</div>
                      <div className="mt-1 text-emerald-100/80">
                        Reference number <span className="font-mono font-bold text-emerald-200">{rfqNo}</span> · A senior account manager will reply within 2 business hours with a tax-inclusive quote and free swatch dispatch link. Changing the configuration above resets this to pending.
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="px-2 text-[11px] leading-relaxed text-[#9e8e7b]">
              Motion notes: AsyncButton uses Animate UI overlapping icon/text slots (grid overlap) to avoid layout jank; CopyActionButton layers the official icons-lucide-copy rect/path shift over a RippleButton ripple.
            </p>
          </div>

          {/* Right: invoice paper preview */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={transition}
              className="overflow-hidden rounded-[28px] bg-[#fbf8f2] text-espresso shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-center justify-between border-b border-[#e6ddd0] bg-[#f4efe7] px-6 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-xl bg-espresso font-serif text-lg font-bold text-brass-light">S</div>
                  <div>
                    <div className="font-serif text-base font-bold">SUGE ATELIER · Custom RFQ</div>
                    <div className="font-mono text-[10px] tracking-widest text-mocha uppercase">Request For Quotation</div>
                  </div>
                </div>
                <div className="text-right font-mono text-[10px] leading-relaxed text-mocha">
                  <div className="font-semibold text-cognac">{rfqNo}</div>
                  <div>DATE {today}</div>
                </div>
              </div>

              <div className="px-6 py-6 sm:px-8">
                <dl className="divide-y divide-[#efe7db] text-xs sm:text-[13px]">
                  <Row label="Bill to">{company || '—'}</Row>
                  <Row label="Contact">{contact || '—'}</Row>
                  <Row label="Trade terms">
                    <span className="rounded-md bg-cognac/10 px-2 py-0.5 font-semibold text-cognac">{terms}</span>
                  </Row>
                  <Row label="Silhouette">
                    {silhouette.name} <span className="ml-1 font-mono text-xs text-mocha">({silhouette.sizeLabel})</span>
                  </Row>
                  <Row label="Leather">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-3 rounded-full ring-1 ring-black/15" style={{ background: leather.hex }} />
                      {leather.name} · {leather.code}
                    </span>
                  </Row>
                  <Row label="Hardware & logo">
                    {hardware.name} · {methodLabel} · “{logoText || 'SUGE'}”
                  </Row>
                  <Row label="Extra crafts">
                    {craftLabels.length ? craftLabels.join(' · ') : 'Standard blank configuration'}
                  </Row>
                  <Row label="Sampling priority">
                    <span className="text-xs leading-relaxed">{sampleOrderText}</span>
                  </Row>
                </dl>

                <div className="mt-6 rounded-2xl bg-espresso p-5 text-[#f7efe2]">
                  <div className="flex items-center justify-between text-xs text-[#cbb79d]">
                    <span>Quantity</span>
                    <NumberFlow
                      value={qty}
                      locales="en-US"
                      format={{ useGrouping: true }}
                      suffix=" pcs"
                      transformTiming={flowTransform}
                      spinTiming={flowSpin}
                      className="font-mono font-bold text-[#f3e6d0]"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <div className="text-[10px] text-[#a89987]">Est. ex-works total</div>
                      <NumberFlow
                        value={quote.total}
                        locales="en-US"
                        prefix="$"
                        format={{ useGrouping: true, maximumFractionDigits: 0 }}
                        transformTiming={flowTransform}
                        spinTiming={flowSpin}
                        className="font-serif text-3xl font-bold text-brass-light"
                      />
                    </div>
                    <div className="text-right text-[11px] text-[#cbb79d]">
                      Unit ${quote.unitPrice.toFixed(2)} · ~{quote.leadDays} days
                    </div>
                  </div>
                </div>

                {notes && <p className="mt-4 text-xs leading-relaxed text-mocha">Notes: {notes}</p>}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#d9cbb6] pt-5">
                  <div className="flex items-center gap-2 text-[11px] text-mocha">
                    <Mail className="size-3.5 text-cognac" /> Send by email / WeChat / WhatsApp
                  </div>
                  <RippleButton
                    rippleColor="#a95828"
                    duration="600ms"
                    onClick={() => {
                      const blob = new Blob([buildRfqText()], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${rfqNo}.txt`;
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
                    }}
                    className="h-9 rounded-full border border-[#d5c6b1] bg-white px-3.5 text-xs font-semibold text-espresso"
                  >
                    <span className="flex items-center gap-1.5">
                      <FileText className="size-3.5 text-cognac" /> Download .txt RFQ
                    </span>
                  </RippleButton>
                </div>
              </div>
            </motion.div>

            <div className="mt-4 flex items-center justify-between px-2 text-[11px] text-[#9e8e7b]">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="size-3.5" /> Real factory, real line, video audit available
              </span>
              <span className="flex items-center gap-1 font-mono">
                <Send className="size-3" /> {css}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center sm:gap-4">
      <dt className="shrink-0 font-medium text-mocha">{label}</dt>
      <dd className="font-semibold text-espresso sm:text-right">{children}</dd>
    </div>
  );
}

