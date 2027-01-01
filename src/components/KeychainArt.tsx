import { useId, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HARDWARE, LOGO_METHODS, mixHex, SILHOUETTES, type HardwareId, type LogoMethod, type ShapeId } from '@/data/product';
import { useEasing } from '@/lib/easing';

const KAPPA = 0.55228475;

/**
 * Builds a closed cubic-bezier rounded path with identical command topology
 * (`M L C L C L C L C Z`) so Motion can interpolate `d` smoothly across shapes.
 */
export function buildTagPath(
  cx: number,
  cy: number,
  w: number,
  h: number,
  rxTop: number,
  ryTop: number,
  rxBot: number,
  ryBot: number,
  inset = 0,
): string {
  const hw = w / 2 - inset;
  const hh = h / 2 - inset;
  const rxt = Math.max(0, Math.min(hw, rxTop - inset));
  const ryt = Math.max(0, Math.min(hh, ryTop - inset));
  const rxb = Math.max(0, Math.min(hw, rxBot - inset));
  const ryb = Math.max(0, Math.min(hh, ryBot - inset));
  const L = cx - hw;
  const R = cx + hw;
  const T = cy - hh;
  const B = cy + hh;
  const f = (n: number) => Math.round(n * 100) / 100;

  return [
    `M ${f(L + rxt)} ${f(T)}`,
    `L ${f(R - rxt)} ${f(T)}`,
    `C ${f(R - rxt + rxt * KAPPA)} ${f(T)} ${f(R)} ${f(T + ryt - ryt * KAPPA)} ${f(R)} ${f(T + ryt)}`,
    `L ${f(R)} ${f(B - ryb)}`,
    `C ${f(R)} ${f(B - ryb + ryb * KAPPA)} ${f(R - rxb + rxb * KAPPA)} ${f(B)} ${f(R - rxb)} ${f(B)}`,
    `L ${f(L + rxb)} ${f(B)}`,
    `C ${f(L + rxb - rxb * KAPPA)} ${f(B)} ${f(L)} ${f(B - ryb + ryb * KAPPA)} ${f(L)} ${f(B - ryb)}`,
    `L ${f(L)} ${f(T + ryt)}`,
    `C ${f(L)} ${f(T + ryt - ryt * KAPPA)} ${f(L + rxt - rxt * KAPPA)} ${f(T)} ${f(L + rxt)} ${f(T)}`,
    'Z',
  ].join(' ');
}

interface KeychainArtProps {
  shape: ShapeId;
  leatherHex: string;
  edgeHex: string;
  hardwareId: HardwareId;
  method: LogoMethod;
  logoText: string;
  crafts?: string[];
  leatherLight?: boolean;
  showScale?: boolean;
  compact?: boolean;
  className?: string;
}

export function KeychainArt({
  shape,
  leatherHex,
  edgeHex,
  hardwareId,
  method,
  logoText,
  crafts = [],
  leatherLight,
  showScale = false,
  compact = false,
  className,
}: KeychainArtProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const reduce = useReducedMotion();
  const { transition, duration } = useEasing();

  const sil = SILHOUETTES.find((s) => s.id === shape) ?? SILHOUETTES[0];
  const hwFinish = HARDWARE.find((h) => h.id === hardwareId) ?? HARDWARE[0];
  const methodInfo = LOGO_METHODS.find((m) => m.id === method) ?? LOGO_METHODS[0];

  const [w, h, rxt, ryt, rxb, ryb] = sil.geom;
  const cx = 210;
  const cy = 272;
  const bodyTop = cy - h / 2;
  const eyeletY = bodyTop + 30;

  const d = useMemo(() => buildTagPath(cx, cy, w, h, rxt, ryt, rxb, ryb, 0), [w, h, rxt, ryt, rxb, ryb]);
  const stitchD = useMemo(
    () => buildTagPath(cx, cy, w, h, rxt, ryt, rxb, ryb, 14),
    [w, h, rxt, ryt, rxb, ryb],
  );

  const metalId = `m-${rawId}`;
  const foilId = `f-${rawId}`;
  const faceId = `l-${rawId}`;
  const sheenId = `s-${rawId}`;
  const clipId = `c-${rawId}`;
  const shadowId = `sh-${rawId}`;
  const grainId = `g-${rawId}`;
  const patternId = `p-${rawId}`;
  const embossPatId = `ep-${rawId}`;

  const hasStitch = crafts.includes('stitch');
  const hasEmboss = crafts.includes('emboss');
  const hasTag = crafts.includes('tag');
  const hasCard = crafts.includes('card');

  const isLight = leatherLight ?? (parseInt(leatherHex.slice(1, 3), 16) * 0.299 + parseInt(leatherHex.slice(3, 5), 16) * 0.587 + parseInt(leatherHex.slice(5, 7), 16) * 0.114 > 150);
  const threadColor = hasStitch ? (isLight ? '#b45a2d' : '#f3dfb9') : mixHex(leatherHex, '#ffffff', 0.36);
  const cleanLogo = (logoText || 'SUGE').slice(0, 12).toUpperCase();

  const sizeParts = sil.sizeLabel.split('×');
  const widthMm = sizeParts.length === 2 ? sizeParts[0].trim() : 'Ø 46';
  const heightMm = sizeParts.length === 2 ? sizeParts[1].trim() : '';

  return (
    <svg
      viewBox={compact ? '20 30 380 390' : '0 10 420 440'}
      className={className}
      role="img"
      aria-label={`${sil.name} keychain preview, ${methodInfo.name}, lettering ${cleanLogo}`}
    >
      <defs>
        <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={hwFinish.stops[0]} />
          <stop offset="38%" stopColor={hwFinish.stops[1]} />
          <stop offset="72%" stopColor={hwFinish.stops[2]} />
          <stop offset="100%" stopColor={hwFinish.stops[3]} />
        </linearGradient>
        <linearGradient id={foilId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff5cf" />
          <stop offset="35%" stopColor="#e5bc63" />
          <stop offset="52%" stopColor="#fff0b8" />
          <stop offset="75%" stopColor="#c48e35" />
          <stop offset="100%" stopColor="#f0d289" />
        </linearGradient>
        <linearGradient id={faceId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={mixHex(leatherHex, '#ffffff', isLight ? 0.16 : 0.12)} />
          <stop offset="48%" stopColor={leatherHex} />
          <stop offset="100%" stopColor={mixHex(leatherHex, '#000000', 0.16)} />
        </linearGradient>
        <radialGradient id={sheenId} cx="32%" cy="22%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={isLight ? 0.34 : 0.2} />
          <stop offset="55%" stopColor="#ffffff" stopOpacity={0.03} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.08} />
        </radialGradient>
        <filter id={shadowId} x="-30%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#1c0e04" floodOpacity="0.28" />
        </filter>
        {/* Pattern-tiled grain: rasterized once per tile, cheap even while path morphs */}
        <filter id={grainId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="7" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" />
        </filter>
        <pattern id={`gp-${rawId}`} patternUnits="userSpaceOnUse" width="120" height="120">
          <rect width="120" height="120" filter={`url(#${grainId})`} opacity="0.28" />
        </pattern>
        <pattern id={embossPatId} patternUnits="userSpaceOnUse" width="22" height="22" patternTransform="rotate(45)">
          <path d="M 0 11 L 22 11 M 11 0 L 11 22" stroke={mixHex(leatherHex, '#000000', 0.34)} strokeWidth="1.6" opacity="0.55" />
          <path d="M 0 12.5 L 22 12.5 M 12.5 0 L 12.5 22" stroke={mixHex(leatherHex, '#ffffff', 0.32)} strokeWidth="1" opacity="0.4" />
        </pattern>
        <clipPath id={clipId}>
          <motion.path
            animate={{ d }}
            initial={false}
            transition={reduce ? { duration: 0 } : transition}
          />
        </clipPath>
        <mask id={`hm-${rawId}`}>
          <motion.rect
            y={bodyTop}
            height={h}
            fill="white"
            initial={{ x: cx - w * 1.5, width: w }}
            animate={{ x: cx - w / 2, width: w }}
            transition={reduce ? { duration: 0 } : transition}
          />
        </mask>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx={cx} cy={444} rx={118} ry={11} fill="#1c1008" opacity="0.12" />

      {/* Keyring & clasp assembly (static in position so morph feels anchored) */}
      <g>
        {/* Back half of keyring */}
        <circle cx={cx} cy={76} r="48" fill="none" stroke={hwFinish.stops[2]} strokeWidth="12" opacity="0.65" />
        {/* Connector link from ring bottom to eyelet */}
        <rect x={cx - 13} y={114} width="26" height="46" rx="13" fill="none" stroke={`url(#${metalId})`} strokeWidth="9" />
        <rect x={cx - 15} y={142} width="30" height="34" rx="8" fill={`url(#${metalId})`} stroke={hwFinish.stops[2]} strokeWidth="1" />
        <line x1={cx - 13} y1="150" x2={cx + 13} y2="150" stroke={hwFinish.stops[2]} strokeWidth="2" opacity="0.7" />
      </g>

      {/* Leather body stack */}
      <g filter={`url(#${shadowId})`}>
        {/* Edge paint thickness (slightly offset down = 3D edge band) */}
        <motion.path
          animate={{ d, y: 4 }}
          initial={{ d }}
          transition={reduce ? { duration: 0 } : transition}
          fill={edgeHex}
          stroke={edgeHex}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {/* Main leather face */}
        <motion.path
          animate={{ d }}
          initial={{ d }}
          transition={reduce ? { duration: 0 } : transition}
          fill={`url(#${faceId})`}
          stroke={mixHex(edgeHex, leatherHex, 0.45)}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </g>

      {/* Clipped surface treatments */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="20" y="140" width="380" height="260" fill={`url(#sheenId)`} />
        <rect x="20" y="140" width="380" height="260" fill={`url(#gp-${rawId})`} style={{ mixBlendMode: 'overlay' }} />

        {/* Edge polish dark rim */}
        <motion.path
          animate={{ d }}
          initial={{ d }}
          transition={reduce ? { duration: 0 } : transition}
          fill="none"
          stroke={edgeHex}
          strokeWidth="7"
          opacity="0.55"
        />

        <AnimatePresence>
          {hasEmboss && (
            <motion.rect
              key="emboss"
              x="20"
              y="140"
              width="380"
              height="260"
              fill={`url(#${embossPatId})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration * 0.7, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </g>

      {/* Stitched seam (two-layer thread shadow + top stitch) */}
      <motion.path
        animate={{ d: stitchD }}
        initial={{ d: stitchD }}
        transition={reduce ? { duration: 0 } : transition}
        fill="none"
        stroke="#1b0d04"
        strokeOpacity="0.28"
        strokeWidth={hasStitch ? 3.2 : 2.4}
        strokeDasharray={hasStitch ? '7 4.6' : '3.5 5'}
        strokeLinecap="round"
        transform="translate(0, 1.2)"
      />
      <motion.path
        animate={{ d: stitchD }}
        initial={{ d: stitchD }}
        transition={reduce ? { duration: 0 } : transition}
        fill="none"
        stroke={threadColor}
        strokeWidth={hasStitch ? 2.5 : 1.8}
        strokeDasharray={hasStitch ? '7 4.6' : '3.5 5'}
        strokeLinecap="round"
      />

      {/* Front half of keyring arc drawn over connector for realism */}
      <path d={`M ${cx - 45} 60 A 48 48 0 1 1 ${cx - 45} 60`} fill="none" stroke="none" />
      <path
        d={`M ${cx - 41.5} 100.5 A 48 48 0 1 1 ${cx + 41.5} 100.5`}
        fill="none"
        stroke={`url(#${metalId})`}
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - 40} 101 A 47 47 0 1 1 ${cx + 40} 101`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.32"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Brass eyelet / grommet */}
      <g>
        <circle cx={cx} cy={eyeletY} r="14.5" fill={`url(#${metalId})`} stroke={hwFinish.stops[2]} strokeWidth="1.2" />
        <circle cx={cx} cy={eyeletY} r="9.5" fill="none" stroke={hwFinish.stops[0]} strokeWidth="1.2" opacity="0.65" />
        <circle cx={cx} cy={eyeletY} r="8.2" fill="#23150c" />
        <ellipse cx={cx} cy={eyeletY + 1.5} rx="6.4" ry="4.5" fill="#120a05" />
        <path
          d={`M ${cx - 12} ${eyeletY - 3} A 12.5 12.5 0 0 1 ${cx + 6} ${eyeletY - 11}`}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>

      {/* Woven label accessory */}
      <AnimatePresence>
        {hasTag && (
          <motion.g
            key="wlabel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={transition}
          >
            <rect x={cx + w / 2 - 6} y={cy - 26} width="42" height="30" rx="2" fill="#f3ead8" stroke="#cbb896" strokeWidth="1" />
            <rect x={cx + w / 2 + 3} y={cy - 20} width="27" height="3" fill="#3a2618" />
            <rect x={cx + w / 2 + 3} y={cy - 13} width="18" height="2" fill="#8b6b47" />
            <line x1={cx + w / 2} y1={cy - 26} x2={cx + w / 2} y2={cy + 4} stroke="#d9cbb0" strokeDasharray="2 2" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* Logo imprint */}
      <g mask={`url(#hm-${rawId})`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.g
            key={method}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 3 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.03, y: -2 }}
            transition={reduce ? { duration: 0 } : { duration: duration * 0.55, ease: 'easeOut' }}
            style={{ transformOrigin: `${cx}px ${cy + 18}px` }}
          >
            {method === 'deboss' && (
              <>
                <text
                  x={cx}
                  y={cy + 26}
                  textAnchor="middle"
                  fontFamily="Georgia, 'Times New Roman', serif"
                  fontWeight={700}
                  fontSize={cleanLogo.length > 7 ? 27 : 35}
                  letterSpacing="4"
                  fill={mixHex(leatherHex, '#ffffff', 0.38)}
                  opacity="0.62"
                >
                  {cleanLogo}
                </text>
                <text
                  x={cx}
                  y={cy + 24.6}
                  textAnchor="middle"
                  fontFamily="Georgia, 'Times New Roman', serif"
                  fontWeight={700}
                  fontSize={cleanLogo.length > 7 ? 27 : 35}
                  letterSpacing="4"
                  fill={mixHex(leatherHex, '#000000', 0.38)}
                >
                  {cleanLogo}
                </text>
              </>
            )}
            {method === 'foil' && (
              <text
                x={cx}
                y={cy + 25}
                textAnchor="middle"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight={700}
                fontSize={cleanLogo.length > 7 ? 27 : 35}
                letterSpacing="4"
                fill={`url(#${foilId})`}
                stroke="#6b4413"
                strokeWidth="0.5"
              >
                {cleanLogo}
              </text>
            )}
            {method === 'print' && (
              <text
                x={cx}
                y={cy + 25}
                textAnchor="middle"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontWeight={700}
                fontSize={cleanLogo.length > 7 ? 27 : 35}
                letterSpacing="4"
                fill={isLight ? '#2d1d11' : '#f8efe0'}
              >
                {cleanLogo}
              </text>
            )}
            <text
              x={cx}
              y={cy + 47}
              textAnchor="middle"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontSize="9"
              fontWeight={600}
              letterSpacing="3.2"
              fill={
                method === 'foil'
                  ? '#e7c88a'
                  : method === 'print'
                    ? isLight
                      ? 'rgba(45,29,17,0.75)'
                      : 'rgba(248,239,224,0.78)'
                    : mixHex(leatherHex, isLight ? '#000000' : '#ffffff', 0.32)
              }
            >
              {method === 'foil' ? 'GOLD FOIL 12K' : method === 'print' ? 'SCREEN PRINT' : 'BLIND DEBOSS'}
            </text>
          </motion.g>
        </AnimatePresence>
      </g>

      {/* Paper belly band accessory */}
      <AnimatePresence>
        {hasCard && (
          <motion.g
            key="band"
            clipPath={`url(#${clipId})`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -90 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -90 }}
            transition={transition}
          >
            <rect x={cx - 170} y={cy + h / 2 - 56} width="340" height="38" fill="#f5efe3" />
            <line x1={cx - 170} y1={cy + h / 2 - 52} x2={cx + 170} y2={cy + h / 2 - 52} stroke="#c9b48e" strokeWidth="1" />
            <line x1={cx - 170} y1={cy + h / 2 - 22} x2={cx + 170} y2={cy + h / 2 - 22} stroke="#c9b48e" strokeWidth="1" />
            <text
              x={cx - 28}
              y={cy + h / 2 - 32}
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontSize="10.5"
              fontWeight={700}
              letterSpacing="2"
              fill="#332115"
            >
              SUGE ATELIER
            </text>
            {Array.from({ length: 14 }).map((_, i) => (
              <rect
                key={i}
                x={cx + 56 + i * 3}
                y={cy + h / 2 - 46}
                width={i % 3 === 0 ? 1.8 : 1}
                height="20"
                fill="#3a2a1e"
              />
            ))}
          </motion.g>
        )}
      </AnimatePresence>

      {/* Technical scale callouts */}
      {showScale && (
        <g fontFamily="ui-monospace, monospace" fontSize="10.5" fill="#7c6a58">
          <line x1={cx - w / 2} y1="418" x2={cx + w / 2} y2="418" stroke="#b8a48c" strokeWidth="1" />
          <line x1={cx - w / 2} y1="412" x2={cx - w / 2} y2="424" stroke="#b8a48c" strokeWidth="1" />
          <line x1={cx + w / 2} y1="412" x2={cx + w / 2} y2="424" stroke="#b8a48c" strokeWidth="1" />
          <rect x={cx - 34} y="409" width="68" height="18" rx="4" fill="#f8f3eb" />
          <text x={cx} y="422" textAnchor="middle">{widthMm} mm</text>
          {heightMm && (
            <>
              <line x1="386" y1={cy - h / 2} x2="386" y2={cy + h / 2} stroke="#b8a48c" strokeWidth="1" />
              <line x1="380" y1={cy - h / 2} x2="392" y2={cy - h / 2} stroke="#b8a48c" strokeWidth="1" />
              <line x1="380" y1={cy + h / 2} x2="392" y2={cy + h / 2} stroke="#b8a48c" strokeWidth="1" />
            </>
          )}
        </g>
      )}
    </svg>
  );
}

/* Also export a compact standalone thumbnail for sample cards (no motion state needed) */
export function SampleThumb({ item }: { item: { shape: ShapeId; colorHex: string; edge: string; craftTag: string } }) {
  const sil = SILHOUETTES.find((s) => s.id === item.shape) ?? SILHOUETTES[0];
  const [w, h, rxt, ryt, rxb, ryb] = sil.geom;
  const scale = 0.72;
  const d = buildTagPath(110, 128, w * scale, h * scale, rxt * scale, ryt * scale, rxb * scale, ryb * scale);
  const stitch = buildTagPath(110, 128, w * scale, h * scale, rxt * scale, ryt * scale, rxb * scale, ryb * scale, 9);
  const metal =
    /nickel|black|silver|gunmetal/i.test(item.craftTag) ? '#5a6068' : /gold|champagne/i.test(item.craftTag) ? '#d7b566' : '#c19448';

  return (
    <svg viewBox="0 0 220 240" className="h-full w-full">
      <defs>
        <linearGradient id={`st-${item.colorHex.replace('#', '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={mixHex(item.colorHex, '#ffffff', 0.14)} />
          <stop offset="100%" stopColor={mixHex(item.colorHex, '#000000', 0.14)} />
        </linearGradient>
      </defs>
      <circle cx="110" cy="46" r="26" fill="none" stroke={metal} strokeWidth="7.5" />
      <rect x="102" y="64" width="16" height="24" rx="7" fill="none" stroke={metal} strokeWidth="5" />
      <path d={d} transform="translate(0, 3)" fill={item.edge} stroke={item.edge} strokeWidth="4" />
      <path d={d} fill={`url(#st-${item.colorHex.replace('#', '')})`} stroke={item.edge} strokeWidth="1.5" />
      <path d={stitch} fill="none" stroke="rgba(255,245,225,0.5)" strokeWidth="1.4" strokeDasharray="3 4" strokeLinecap="round" />
      <circle cx="110" cy="94" r="7" fill={metal} />
      <circle cx="110" cy="94" r="4" fill="#23150c" />
      <text
        x="110"
        y={128 + h * scale * 0.14}
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="17"
        letterSpacing="3"
        fill="rgba(248,238,220,0.88)"
      >
        SUGE
      </text>
    </svg>
  );
}
