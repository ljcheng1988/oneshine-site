/** All monetary values on this site are in USD (reference rate: 1 USD ≈ 7.14 CNY). */
export type ShapeId = 'rect' | 'oval' | 'arch' | 'circle';

export interface Silhouette {
  id: ShapeId;
  name: string;
  en: string;
  sizeLabel: string;
  moq: number;
  /** [width, height, rxTop, ryTop, rxBot, ryBot] in SVG px (identical cubic command structure for smooth morph) */
  geom: [number, number, number, number, number, number];
}

export const SILHOUETTES: Silhouette[] = [
  { id: 'rect', name: 'Classic Tag', en: 'Classic Tag', sizeLabel: '58 × 40 mm', moq: 300, geom: [280, 192, 26, 26, 26, 26] },
  { id: 'oval', name: 'Oval Charm', en: 'Oval Charm', sizeLabel: '56 × 38 mm', moq: 300, geom: [292, 198, 146, 99, 146, 99] },
  { id: 'arch', name: 'Arch Plaque', en: 'Arch Plaque', sizeLabel: '54 × 42 mm', moq: 500, geom: [262, 216, 131, 108, 22, 22] },
  { id: 'circle', name: 'Round Coin', en: 'Round Coin', sizeLabel: 'Ø 46 mm', moq: 500, geom: [236, 236, 118, 118, 118, 118] },
];

export interface LeatherColor {
  id: string;
  name: string;
  en: string;
  code: string;
  hex: string;
  edge: string;
  light: boolean;
  grain: number;
  priceAdd: number;
  finish: string;
}

export const LEATHER_COLORS: LeatherColor[] = [
  { id: 'cognac', name: 'Cognac', en: 'Cognac', code: 'SG-PU-041', hex: '#a95828', edge: '#5b250d', light: false, grain: 1.25, priceAdd: 0, finish: 'Lychee grain · semi-matte' },
  { id: 'espresso', name: 'Espresso', en: 'Espresso', code: 'SG-PU-019', hex: '#4b2b1d', edge: '#26120a', light: false, grain: 1.15, priceAdd: 0.01, finish: 'Smooth grain · tumbled' },
  { id: 'nero', name: 'Nero Black', en: 'Nero Black', code: 'SG-PU-001', hex: '#262321', edge: '#0f0e0d', light: false, grain: 1.1, priceAdd: 0, finish: 'Cross-hatch fine grain' },
  { id: 'sand', name: 'Oat Sand', en: 'Oat Sand', code: 'SG-PU-077', hex: '#d3bda0', edge: '#8a7050', light: true, grain: 0.95, priceAdd: 0.02, finish: 'Nappa grain · soft matte' },
  { id: 'bordeaux', name: 'Bordeaux', en: 'Bordeaux', code: 'SG-PU-052', hex: '#6d2329', edge: '#380e12', light: false, grain: 1.2, priceAdd: 0.02, finish: 'Waxed finish · light sheen' },
  { id: 'moss', name: 'Moss Green', en: 'Moss Green', code: 'SG-PU-063', hex: '#49543d', edge: '#232b1c', light: false, grain: 1.3, priceAdd: 0.02, finish: 'Lychee grain · matte' },
  { id: 'slate', name: 'Mist Slate', en: 'Mist Slate', code: 'SG-PU-086', hex: '#5b6774', edge: '#2c353e', light: false, grain: 1.0, priceAdd: 0.03, finish: 'Fine lambskin grain' },
  { id: 'apricot', name: 'Cream Apricot', en: 'Cream Apricot', code: 'SG-PU-091', hex: '#d89e77', edge: '#8b4e2d', light: true, grain: 1.05, priceAdd: 0.02, finish: 'Lamb grain · soft sheen' },
];

export type HardwareId = 'brass' | 'gold' | 'gunmetal' | 'silver';

export interface HardwareFinish {
  id: HardwareId;
  name: string;
  en: string;
  stops: [string, string, string, string];
  surcharge: number;
  saltSpray: string;
}

export const HARDWARE: HardwareFinish[] = [
  { id: 'brass', name: 'Brushed Brass', en: 'Brushed Brass', stops: ['#f4e1ad', '#c19448', '#7e5720', '#ecd08b'], surcharge: 0, saltSpray: '48h salt-spray tested' },
  { id: 'gold', name: 'Pale Gold', en: 'Pale Gold', stops: ['#fff4d2', '#d7b566', '#9b782d', '#f7e6b6'], surcharge: 0.02, saltSpray: '72h salt-spray tested' },
  { id: 'gunmetal', name: 'Gunmetal', en: 'Gunmetal', stops: ['#888e96', '#454a51', '#202327', '#6f757e'], surcharge: 0.03, saltSpray: '72h salt-spray tested' },
  { id: 'silver', name: 'Satin Nickel', en: 'Satin Nickel', stops: ['#f5f6f8', '#bcc2ca', '#7d8590', '#e4e7ec'], surcharge: 0.01, saltSpray: '48h salt-spray tested' },
];

export type LogoMethod = 'deboss' | 'foil' | 'print';

export const LOGO_METHODS: { id: LogoMethod; name: string; en: string; surcharge: number; note: string }[] = [
  { id: 'deboss', name: 'Blind Deboss', en: 'Blind Deboss', surcharge: 0, note: 'Colorless 0.2mm deboss, understated and refined, pressed with a brass die' },
  { id: 'foil', name: 'Gold Foil', en: 'Gold Foil', surcharge: 0.05, note: 'Imported metallic foil, 12 metallic colors available' },
  { id: 'print', name: 'Screen Print', en: 'Screen Print', surcharge: 0.03, note: 'High-adhesion ink for PU, cross-hatch tape test 5B' },
];

export interface CraftOption {
  id: string;
  name: string;
  en: string;
  surcharge: number;
  minMoq: number;
  leadAdd: number;
  summary: string;
  specs: string[];
}

export const CRAFTS: CraftOption[] = [
  {
    id: 'edge',
    name: 'Triple Edge Paint',
    en: 'Triple Edge Paint',
    surcharge: 0.04,
    minMoq: 300,
    leadAdd: 0,
    summary: 'Plump, rounded edge paint that will not crack when bent',
    specs: ['Water-based PU edge paint · RoHS certified', 'Sanding → painting → baking, 3 cycles', 'Flex test: 20,000 bends without cracking'],
  },
  {
    id: 'stitch',
    name: 'Saddle Stitch',
    en: 'Saddle Stitch',
    surcharge: 0.04,
    minMoq: 300,
    leadAdd: 0,
    summary: 'Bonded thread with an even, crisp stitch pitch',
    specs: ['8 stitches/inch · pitch tolerance ±0.15mm', 'Bonded nylon thread · abrasion-resistant, no fuzz', 'Contrast or tonal thread available'],
  },
  {
    id: 'emboss',
    name: 'Pattern Emboss',
    en: 'Pattern Emboss',
    surcharge: 0.06,
    minMoq: 500,
    leadAdd: 2,
    summary: 'Monogram or diamond embossing for a distinctive surface',
    specs: ['Engraved brass die · 0.18mm depth', 'Constant 165°C high-frequency forming', 'Custom artwork for your own house pattern'],
  },
  {
    id: 'tag',
    name: 'Woven Label',
    en: 'Woven Label',
    surcharge: 0.05,
    minMoq: 300,
    leadAdd: 1,
    summary: 'High-density woven label joined at the top of the tag',
    specs: ['100D high-density polyester · colorfast', 'Shuttle-loom edges, no fraying', 'Center fold / triangle fold / loop fold'],
  },
  {
    id: 'card',
    name: 'Paper Belly Band',
    en: 'Paper Belly Band',
    surcharge: 0.06,
    minMoq: 300,
    leadAdd: 2,
    summary: 'Shelf-ready for concept stores and pop-ups',
    specs: ['350g Italian textured paper · fine cloth emboss', 'CMYK four-color + spot UV', 'Printable barcode and care instructions'],
  },
  {
    id: 'box',
    name: 'Drawer Gift Box',
    en: 'Drawer Gift Box',
    surcharge: 0.17,
    minMoq: 500,
    leadAdd: 3,
    summary: 'The go-to for corporate gifting and anniversaries',
    specs: ['Kraft drawer box + velvet insert', 'Foil-stamped logo on lid + ribbon pull', 'Each box in an individual OPP dust bag'],
  },
];

export interface PriceTier {
  id: string;
  label: string;
  min: number;
  max: number;
  discount: number;
  leadDays: number;
  perks: string[];
}

export const PRICE_TIERS: PriceTier[] = [
  { id: 'starter', label: 'Starter Trial', min: 300, max: 499, discount: 1, leadDays: 15, perks: ['1 free sample (credited back on bulk order)', 'Standard die fee waived', 'Standard individual OPP bag'] },
  { id: 'standard', label: 'Brand Production', min: 500, max: 1999, discount: 0.9, leadDays: 12, perks: ['Free swatch card samples', 'Mixed colors/styles (min 100 per color)', 'Dedicated merchandiser QC report'] },
  { id: 'volume', label: 'Channel Volume', min: 2000, max: 4999, discount: 0.8, leadDays: 16, perks: ['Free custom die', 'FOB Shenzhen / Guangzhou port pricing', 'Pre-shipment SGS inspection'] },
  { id: 'oem', label: 'Annual OEM', min: 5000, max: Infinity, discount: 0.7, leadDays: 22, perks: ['Annual price-lock agreement', 'Dedicated production line scheduling', 'Custom anti-counterfeit hangtag & traceability code'] },
];

export const SAMPLE_RETAIL_UNIT = 4.17;

export function getActiveTier(qty: number): PriceTier {
  return PRICE_TIERS.find((t) => qty >= t.min && qty <= t.max) ?? PRICE_TIERS[0];
}

export function computeQuote(opts: {
  qty: number;
  leather: LeatherColor;
  hardware: HardwareFinish;
  method: LogoMethod;
  crafts: string[];
  customDie: boolean;
  moqFloor?: number;
}) {
  const tier = getActiveTier(opts.qty);
  const enabledCrafts = CRAFTS.filter((c) => opts.crafts.includes(c.id));
  const methodInfo = LOGO_METHODS.find((m) => m.id === opts.method) ?? LOGO_METHODS[0];
  const craftAdd = enabledCrafts.reduce((acc, c) => acc + c.surcharge, 0);
  const methodAdd = methodInfo.surcharge;
  // Base blank PU tag with standard ring + basic machine stitching at 300 pcs:
  const baseAt300 = 0.97 + opts.leather.priceAdd + opts.hardware.surcharge + methodAdd + craftAdd;
  const unitPrice = Math.round(baseAt300 * tier.discount * 100) / 100;
  const savingPct = Math.max(0, Math.min(100, ((SAMPLE_RETAIL_UNIT - unitPrice) / SAMPLE_RETAIL_UNIT) * 100));
  const moq = Math.max(opts.moqFloor ?? 300, ...enabledCrafts.map((c) => c.minMoq));
  const toolFee = opts.customDie ? (opts.qty >= 2000 ? 0 : 53) : 0;
  const sampleFee = 17;
  const total = Math.round(unitPrice * opts.qty + toolFee);
  const leadDays = tier.leadDays + enabledCrafts.reduce((acc, c) => acc + c.leadAdd, 0);

  const nextTier = PRICE_TIERS.find((t) => t.min > opts.qty);
  const toNextTier = nextTier ? nextTier.min - opts.qty : 0;

  return {
    tier,
    baseAt300,
    craftAdd,
    unitPrice,
    savingPct: Math.round(savingPct * 10) / 10,
    discountOff: Math.round((1 - tier.discount) * 1000) / 10,
    moq,
    toolFee,
    sampleFee,
    total,
    leadDays,
    toNextTier,
    nextTierLabel: nextTier?.label ?? null,
    enabledCrafts,
  };
}

export interface SampleItem {
  id: string;
  sku: string;
  title: string;
  material: string;
  colorHex: string;
  edge: string;
  shape: ShapeId;
  craftTag: string;
  leadDays: number;
  price: number;
  enabled: boolean;
}

export const INITIAL_SAMPLES: SampleItem[] = [
  { id: 's1', sku: 'SG-KC-101', title: 'Cognac Lychee Keychain', material: '1.8mm PU · brass ring', colorHex: '#a95828', edge: '#5b250d', shape: 'rect', craftTag: 'Blind Deboss', leadDays: 3, price: 2.52, enabled: true },
  { id: 's2', sku: 'SG-LT-204', title: 'Oat Sand Oval Luggage Tag', material: '2.2mm PU · nickel snap', colorHex: '#d3bda0', edge: '#8a7050', shape: 'oval', craftTag: 'Screen print + card', leadDays: 4, price: 3.64, enabled: true },
  { id: 's3', sku: 'SG-KC-118', title: 'Bordeaux Foil Arch Plaque', material: '1.6mm PU · pale gold', colorHex: '#6d2329', edge: '#380e12', shape: 'arch', craftTag: 'Foil logo', leadDays: 3, price: 3.08, enabled: true },
  { id: 's4', sku: 'SG-BC-309', title: 'Moss Green Mini Charm', material: '1.5mm PU · gunmetal ring', colorHex: '#49543d', edge: '#232b1c', shape: 'circle', craftTag: 'Woven label', leadDays: 5, price: 3.92, enabled: false },
  { id: 's5', sku: 'SG-KC-126', title: 'Mist Slate Geometric Tag', material: '1.8mm PU · black nickel ring', colorHex: '#5b6774', edge: '#2c353e', shape: 'rect', craftTag: 'Geometric emboss', leadDays: 4, price: 3.36, enabled: true },
  { id: 's6', sku: 'SG-KC-130', title: 'Espresso Waxed Vintage Tag', material: '2.0mm PU · brass ring', colorHex: '#4b2b1d', edge: '#26120a', shape: 'arch', craftTag: 'Silver foil + gift box', leadDays: 5, price: 4.48, enabled: false },
];

/* ---------- Color helpers ---------- */
export function mixHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - t) + ((pb >> 16) & 255) * t);
  const g = Math.round(((pa >> 8) & 255) * (1 - t) + ((pb >> 8) & 255) * t);
  const bl = Math.round((pa & 255) * (1 - t) + (pb & 255) * t);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
}
