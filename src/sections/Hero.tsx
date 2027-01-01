import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileCheck2, ShieldCheck, Truck } from 'lucide-react';
import Aurora from '@/components/reactbits/Aurora';
import SplitText from '@/components/reactbits/SplitText';
import { ShimmerButton } from '@/components/magicui/ShimmerButton';
import { BorderBeam } from '@/components/magicui/BorderBeam';
import { AnimatedShinyText } from '@/components/magicui/AnimatedShinyText';
import { LiquidButton } from '@/components/animate-ui/liquid-button';
import { KeychainArt } from '@/components/KeychainArt';
import { useEasing } from '@/lib/easing';

export function Hero() {
  const { ease, transition } = useEasing();
  const [replayKey, setReplayKey] = useState(0);
  const [auroraActive, setAuroraActive] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const easeRef = useRef(ease);
  easeRef.current = ease;

  // Pause WebGL Aurora rendering once Hero scrolls out of view (saves GPU/CPU for quote & studio interactions)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setAuroraActive(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Stable function identity: bezier-easing stays live via ref, SplitText never remounts mid-drag
  const stableEase = useMemo(() => (t: number) => easeRef.current(t), []);

  useEffect(() => {
    const onReplay = () => setReplayKey((k) => k + 1);
    window.addEventListener('suge:replay-split', onReplay);
    return () => window.removeEventListener('suge:replay-split', onReplay);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-espresso text-[#f7efe2]">
      {/* Warm radial fallback behind Aurora so non-WebGL2 devices still get the glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 520px at 68% 24%, rgba(169,88,40,0.42), transparent 70%), radial-gradient(700px 480px at 20% 75%, rgba(184,137,62,0.22), transparent 70%), #1c140f',
        }}
      />
      <div className="absolute inset-0 opacity-95">
        <Aurora
          colorStops={['#7c3516', '#d17b32', '#e7c88a', '#a95828']}
          amplitude={1.05}
          blend={0.72}
          speed={0.34}
          height={0.56}
          glow={0.82}
          brightness={1.08}
          dpr={1}
          paused={!auroraActive}
          mouseInteraction
        />
      </div>
      {/* Legibility vignette + bottom melt into parchment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(28,20,15,0.84) 0%, rgba(28,20,15,0.52) 46%, rgba(28,20,15,0.18) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#f4efe7]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-28 sm:pt-36 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-40 lg:pb-32">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="inline-flex items-center gap-2 rounded-full border border-brass/35 bg-white/[0.06] px-4 py-1.5 backdrop-blur-md"
          >
            <span className="size-1.5 rounded-full bg-brass-light shadow-[0_0_10px_#e7c88a]" />
            <AnimatedShinyText
              shimmerWidth={110}
              className="mx-0 bg-linear-to-r from-transparent via-[#fff0c7] via-50% to-transparent text-xs font-medium tracking-widest text-[#ecd8b6]/85"
            >
              7-day sampling · MOQ from 300 pcs · Brand-exclusive dies
            </AnimatedShinyText>
          </motion.div>

          <div className="mt-7 space-y-1 sm:space-y-2">
            <SplitText
              key={`l1-${replayKey}`}
              tag="h1"
              text="Leather, with warmth."
              splitType="chars"
              trigger="load"
              mask
              hoverEffect="lift"
              from={{ yPercent: 115, opacity: 0 }}
              to={{ yPercent: 0, opacity: 1 }}
              ease={stableEase}
              duration={1.15}
              delay={42}
              textAlign="left"
              className="font-serif text-[40px] leading-[1.14] font-bold tracking-tight text-[#fbf3e4] sm:text-[58px] lg:text-[68px]"
            />
            <SplitText
              key={`l2-${replayKey}`}
              tag="h1"
              text="A mark of your own."
              splitType="chars"
              trigger="load"
              mask
              hoverEffect="lift"
              from={{ yPercent: 115, opacity: 0 }}
              to={{ yPercent: 0, opacity: 1 }}
              ease={stableEase}
              duration={1.15}
              delay={48}
              textAlign="left"
              className="font-serif text-[40px] leading-[1.14] font-bold tracking-tight text-brass-light sm:text-[58px] lg:text-[68px]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.25 }}
            className="mt-7 max-w-xl text-[15px] leading-[1.85] text-[#d8cab8] sm:text-base"
          >
            SUGE ATELIER specializes in <strong className="font-semibold text-[#fbf3e4]">custom PU leather keychains and leather accessories</strong>.
            We serve premium concept stores, automotive gifting, cultural IP and cross-border brands — from leather color selection and logo stamping to gift-box packaging, one-stop low-MOQ OEM / ODM.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ShimmerButton
              shimmerColor="#ffe6b8"
              shimmerSize="0.08em"
              shimmerDuration="2.8s"
              background="linear-gradient(135deg, #b9632f 0%, #9c4c1e 100%)"
              className="h-13 border-brass/40 px-7 text-[15px] font-semibold shadow-[0_16px_40px_-12px_rgba(185,99,47,0.75)]"
              onClick={() => scrollTo('studio')}
            >
              <span className="flex items-center gap-2">
                Start customizing <ArrowRight className="size-4" />
              </span>
            </ShimmerButton>

            <LiquidButton
              fillColor="#e7c88a"
              textColor="#f3e6d0"
              hoverTextColor="#1c140f"
              bgColor="rgba(255,255,255,0.05)"
              className="h-13 border border-brass/40 px-6 backdrop-blur-md"
              onClick={() => scrollTo('pricing')}
            >
              View tiered pricing & MOQ
            </LiquidButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {[
              { icon: ShieldCheck, k: 'BSCI / RoHS', v: 'Water-based PU · low odor' },
              { icon: FileCheck2, k: 'ISO 9001 QC', v: 'SGS colorfastness grade 4+' },
              { icon: Truck, k: 'Global delivery', v: 'DDP · FOB port terms' },
            ].map((it) => (
              <div key={it.k} className="flex items-start gap-2.5">
                <it.icon className="mt-0.5 size-4 shrink-0 text-brass-light" />
                <div>
                  <div className="text-xs font-semibold text-[#f4e8d5] sm:text-sm">{it.k}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-[#b9a892]">{it.v}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative mx-auto w-full max-w-[470px] lg:col-span-5"
        >
          <div className="relative aspect-square w-full">
            <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(231,200,138,0.26)_0%,rgba(169,88,40,0.12)_48%,transparent_72%)] blur-2xl" />
            <div className="absolute inset-[14%] rounded-full border border-brass/20" />
            <div className="absolute inset-[24%] rounded-full border border-dashed border-brass/15" />

            <motion.div
              animate={{ y: [0, -10, 0], rotate: [-2, 1.5, -2] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 h-full w-full"
            >
              <KeychainArt
                shape="rect"
                leatherHex="#a95828"
                edgeHex="#5b250d"
                hardwareId="brass"
                method="foil"
                logoText="SUGE"
                crafts={['edge', 'stitch']}
                showScale
                className="h-full w-full drop-shadow-2xl"
              />
            </motion.div>

            {/* Floating spec card with BorderBeam */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="absolute -bottom-2 left-0 z-20 w-[248px] overflow-hidden rounded-2xl border border-white/12 bg-[#231811]/85 p-4 shadow-2xl backdrop-blur-xl sm:left-2"
            >
              <BorderBeam size={90} duration={7} colorFrom="#e7c88a" colorTo="#a95828" borderWidth={1.5} />
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-widest text-brass-light uppercase">Atelier Standard</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">In-stock leather</span>
              </div>
              <div className="mt-2 font-serif text-lg font-bold text-[#fbf3e4]">Cognac Lychee × Brushed Brass</div>
              <p className="mt-1 text-xs leading-relaxed text-[#c4b39c]">SG-PU-041 · 1.8mm composite · 3× hand-painted edges</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute top-4 right-2 z-20 rounded-2xl border border-brass/30 bg-espresso/75 px-4 py-2.5 text-right backdrop-blur-md"
            >
              <div className="font-mono text-lg font-bold text-brass-light">MOQ 300</div>
              <div className="text-[10px] tracking-wider text-[#cbb79d]">from · mixed colors OK</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
