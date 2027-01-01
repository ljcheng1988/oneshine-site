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
  { id: 'rect', name: '圆角方牌', en: 'Classic Tag', sizeLabel: '58 × 40 mm', moq: 300, geom: [280, 192, 26, 26, 26, 26] },
  { id: 'oval', name: '椭圆吊牌', en: 'Oval Charm', sizeLabel: '56 × 38 mm', moq: 300, geom: [292, 198, 146, 99, 146, 99] },
  { id: 'arch', name: '拱形门牌', en: 'Arch Plaque', sizeLabel: '54 × 42 mm', moq: 500, geom: [262, 216, 131, 108, 22, 22] },
  { id: 'circle', name: '圆形皮牌', en: 'Round Coin', sizeLabel: 'Ø 46 mm', moq: 500, geom: [236, 236, 118, 118, 118, 118] },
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
  { id: 'cognac', name: '干邑棕', en: 'Cognac', code: 'SG-PU-041', hex: '#a95828', edge: '#5b250d', light: false, grain: 1.25, priceAdd: 0, finish: '荔枝纹半哑光' },
  { id: 'espresso', name: '焦茶棕', en: 'Espresso', code: 'SG-PU-019', hex: '#4b2b1d', edge: '#26120a', light: false, grain: 1.15, priceAdd: 0.1, finish: '平纹细摔纹' },
  { id: 'nero', name: '经典黑', en: 'Nero Black', code: 'SG-PU-001', hex: '#262321', edge: '#0f0e0d', light: false, grain: 1.1, priceAdd: 0, finish: '十字纹细纹' },
  { id: 'sand', name: '燕麦米', en: 'Oat Sand', code: 'SG-PU-077', hex: '#d3bda0', edge: '#8a7050', light: true, grain: 0.95, priceAdd: 0.15, finish: '纳帕纹柔雾面' },
  { id: 'bordeaux', name: '勃艮第红', en: 'Bordeaux', code: 'SG-PU-052', hex: '#6d2329', edge: '#380e12', light: false, grain: 1.2, priceAdd: 0.12, finish: '油蜡感微亮面' },
  { id: 'moss', name: '苔藓绿', en: 'Moss Green', code: 'SG-PU-063', hex: '#49543d', edge: '#232b1c', light: false, grain: 1.3, priceAdd: 0.15, finish: '荔枝纹哑光' },
  { id: 'slate', name: '雾灰蓝', en: 'Mist Slate', code: 'SG-PU-086', hex: '#5b6774', edge: '#2c353e', light: false, grain: 1.0, priceAdd: 0.18, finish: '细腻羊仔纹' },
  { id: 'apricot', name: '奶油杏', en: 'Cream Apricot', code: 'SG-PU-091', hex: '#d89e77', edge: '#8b4e2d', light: true, grain: 1.05, priceAdd: 0.12, finish: '小羊纹柔光' },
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
  { id: 'brass', name: '拉丝黄铜', en: 'Brushed Brass', stops: ['#f4e1ad', '#c19448', '#7e5720', '#ecd08b'], surcharge: 0, saltSpray: '48h 盐雾测试' },
  { id: 'gold', name: '浅香槟金', en: 'Pale Gold', stops: ['#fff4d2', '#d7b566', '#9b782d', '#f7e6b6'], surcharge: 0.15, saltSpray: '72h 盐雾测试' },
  { id: 'gunmetal', name: '枪灰黑镍', en: 'Gunmetal', stops: ['#888e96', '#454a51', '#202327', '#6f757e'], surcharge: 0.18, saltSpray: '72h 盐雾测试' },
  { id: 'silver', name: '哑光镍银', en: 'Satin Nickel', stops: ['#f5f6f8', '#bcc2ca', '#7d8590', '#e4e7ec'], surcharge: 0.08, saltSpray: '48h 盐雾测试' },
];

export type LogoMethod = 'deboss' | 'foil' | 'print';

export const LOGO_METHODS: { id: LogoMethod; name: string; en: string; surcharge: number; note: string }[] = [
  { id: 'deboss', name: '盲压凹印', en: 'Blind Deboss', surcharge: 0, note: '无色压凹 0.2mm，低调内敛，铜模压印' },
  { id: 'foil', name: '黄铜烫金', en: 'Gold Foil', surcharge: 0.35, note: '进口电化铝烫箔，12 色金属箔可选' },
  { id: 'print', name: '单色丝印', en: 'Screen Print', surcharge: 0.22, note: '高附着力 PU 专用油墨，百格测试 5B' },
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
    name: '手工三遍油边',
    en: 'Triple Edge Paint',
    surcharge: 0.25,
    minMoq: 300,
    leadAdd: 0,
    summary: '边油饱满圆润，弯折不开裂',
    specs: ['环保水性 PU 边油 · RoHS 认证', '打磨→涂刷→烘烤 循环 3 次', '耐曲折测试 20,000 次无裂纹'],
  },
  {
    id: 'stitch',
    name: '鞍式双针车线',
    en: 'Saddle Stitch',
    surcharge: 0.3,
    minMoq: 300,
    leadAdd: 0,
    summary: '高士邦邦迪线，针距均匀挺括',
    specs: ['8 针/英寸 · 针距公差 ±0.15mm', '邦迪尼龙线 · 耐磨不起毛', '支持撞色线 / 同色系线定制'],
  },
  {
    id: 'emboss',
    name: '满版几何暗纹',
    en: 'Pattern Emboss',
    surcharge: 0.4,
    minMoq: 500,
    leadAdd: 2,
    summary: '老花/菱格压纹增加皮面辨识度',
    specs: ['精雕黄铜模具 · 纹深 0.18mm', '恒温 165°C 高周波定型', '支持来稿定制专属老花底纹'],
  },
  {
    id: 'tag',
    name: '品牌织唛挂袢',
    en: 'Woven Label',
    surcharge: 0.35,
    minMoq: 300,
    leadAdd: 1,
    summary: '皮牌顶部拼接高密品牌织唛',
    specs: ['100D 高密涤纶纱 · 不掉色', '木梭机织唛边缘不毛边', '支持对折/三角折/挂耳三种折法'],
  },
  {
    id: 'card',
    name: '特种纸腰封',
    en: 'Paper Belly Band',
    surcharge: 0.45,
    minMoq: 300,
    leadAdd: 2,
    summary: '买手店/快闪店到手即可上架',
    specs: ['350g 意大利触感纸 · 压细布纹', 'CMYK 四色 + 局部 UV 工艺', '可印品牌条形码与护理说明'],
  },
  {
    id: 'box',
    name: '抽屉礼盒包装',
    en: 'Drawer Gift Box',
    surcharge: 1.2,
    minMoq: 500,
    leadAdd: 3,
    summary: '企业礼赠/周年庆首选配置',
    specs: ['牛皮纸抽屉盒 + 绒布内托', '盒盖烫金 Logo + 丝带拉手', '单盒独立OPP袋防尘包装'],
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
  { id: 'starter', label: '初创试单档', min: 300, max: 499, discount: 1, leadDays: 15, perks: ['免费打样 1 款 (大货退样品费)', '标准刀模免刀模费', '普通 OPP 独立袋'] },
  { id: 'standard', label: '品牌量产档', min: 500, max: 1999, discount: 0.9, leadDays: 12, perks: ['免费色卡寄样', '支持混色混款 (每色≥100)', '专属跟单质检报告'] },
  { id: 'volume', label: '渠道集采档', min: 2000, max: 4999, discount: 0.8, leadDays: 16, perks: ['免费开专属私模刀模', 'FOB 深圳/广州港口价', 'SGS 出货前抽检'] },
  { id: 'oem', label: '年度 OEM 档', min: 5000, max: Infinity, discount: 0.7, leadDays: 22, perks: ['年度锁价协议', '专属产线排期', '定制防伪吊牌与溯源码'] },
];

export const SAMPLE_RETAIL_UNIT = 29.8;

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
  const baseAt300 = 6.9 + opts.leather.priceAdd + opts.hardware.surcharge + methodAdd + craftAdd;
  const unitPrice = Math.round(baseAt300 * tier.discount * 100) / 100;
  const savingPct = Math.max(0, Math.min(100, ((SAMPLE_RETAIL_UNIT - unitPrice) / SAMPLE_RETAIL_UNIT) * 100));
  const moq = Math.max(opts.moqFloor ?? 300, ...enabledCrafts.map((c) => c.minMoq));
  const toolFee = opts.customDie ? (opts.qty >= 2000 ? 0 : 380) : 0;
  const sampleFee = 120;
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
  { id: 's1', sku: 'SG-KC-101', title: '干邑荔枝纹钥匙扣', material: '1.8mm PU · 黄铜环', colorHex: '#a95828', edge: '#5b250d', shape: 'rect', craftTag: '盲压凹印', leadDays: 3, price: 18, enabled: true },
  { id: 's2', sku: 'SG-LT-204', title: '燕麦米椭圆行李牌', material: '2.2mm PU · 镍银扣', colorHex: '#d3bda0', edge: '#8a7050', shape: 'oval', craftTag: '丝印+纸卡', leadDays: 4, price: 26, enabled: true },
  { id: 's3', sku: 'SG-KC-118', title: '勃艮第烫金门牌', material: '1.6mm PU · 香槟金', colorHex: '#6d2329', edge: '#380e12', shape: 'arch', craftTag: '烫金 Logo', leadDays: 3, price: 22, enabled: true },
  { id: 's4', sku: 'SG-BC-309', title: '苔藓绿迷你挂饰', material: '1.5mm PU · 枪黑环', colorHex: '#49543d', edge: '#232b1c', shape: 'circle', craftTag: '织唛拼接', leadDays: 5, price: 28, enabled: false },
  { id: 's5', sku: 'SG-KC-126', title: '雾灰蓝几何纹扣', material: '1.8mm PU · 黑镍环', colorHex: '#5b6774', edge: '#2c353e', shape: 'rect', craftTag: '几何暗纹', leadDays: 4, price: 24, enabled: true },
  { id: 's6', sku: 'SG-KC-130', title: '焦茶油蜡复古牌', material: '2.0mm PU · 黄铜环', colorHex: '#4b2b1d', edge: '#26120a', shape: 'arch', craftTag: '烫银+礼盒', leadDays: 5, price: 32, enabled: false },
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
