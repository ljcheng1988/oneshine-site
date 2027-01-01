import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LiquidGlass from 'liquid-glass-react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEasing } from '@/lib/easing';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'studio', label: 'Configurator' },
  { id: 'pricing', label: 'Tiered Pricing' },
  { id: 'crafts', label: 'Crafts & Packaging' },
  { id: 'samples', label: 'Sample Box' },
  { id: 'rfq', label: 'Request a Quote' },
];

export function Navbar() {
  const [active, setActive] = useState('studio');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { glassElasticity, transition } = useEasing();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 sm:top-4">
      <div className="relative mx-auto w-[calc(100%-20px)] max-w-[1020px]">
        {/* Fixed-height stage so LiquidGlass absolute siblings all stack at the exact centre */}
        <div className="pointer-events-auto relative h-[60px] w-full">
          <LiquidGlass
            style={{ position: 'absolute', left: '50%', top: '50%', width: 'max-content' }}
            padding="6px 8px 6px 14px"
            cornerRadius={999}
            displacementScale={52}
            blurAmount={0.085}
            saturation={165}
            aberrationIntensity={2}
            elasticity={glassElasticity}
          >
            <div className="lg-nav-inner flex items-center gap-1 rounded-full bg-[#f8f2e7]/80 px-2 py-1 text-[#231a14]">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="mr-1 flex cursor-pointer items-center gap-2 rounded-full pr-2 text-left"
              >
                <span className="grid size-8 place-items-center rounded-full bg-espresso font-serif text-base font-bold text-brass-light ring-1 ring-brass/50">
                  S
                </span>
                <span className="hidden leading-tight sm:block">
                  <span className="block text-[13px] font-bold tracking-wider">SUGE ATELIER</span>
                  <span className="block font-mono text-[9px] tracking-[0.16em] text-mocha">CUSTOM LEATHER GOODS</span>
                </span>
              </button>

              <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(item.id)}
                      className={cn(
                        'relative cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors',
                        isActive ? 'text-[#fff8ee]' : 'text-[#332419] hover:text-cognac',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={transition}
                          className="absolute inset-0 rounded-full bg-espresso"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => goTo('rfq')}
                className="ml-auto hidden cursor-pointer items-center gap-1 rounded-full bg-cognac px-4 py-2 text-xs font-semibold text-[#fff8ee] transition-colors hover:bg-cognac-deep sm:inline-flex"
              >
                Get a Quote <ArrowUpRight className="size-3.5" />
              </button>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileOpen((v) => !v)}
                className="ml-auto grid size-9 cursor-pointer place-items-center rounded-full text-espresso hover:bg-black/5 md:hidden"
              >
                {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </LiquidGlass>
        </div>

        {/* Mobile dropdown outside the glass stage */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={transition}
              className="pointer-events-auto absolute inset-x-1 top-[68px] rounded-3xl border border-[#ded3c3] bg-[#fbf8f2]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium',
                    active === item.id ? 'bg-espresso text-[#fff8ee]' : 'text-espresso hover:bg-black/5',
                  )}
                >
                  {item.label}
                  <ArrowUpRight className="size-4 opacity-60" />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
