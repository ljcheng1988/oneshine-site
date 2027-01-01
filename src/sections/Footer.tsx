import { SlidersHorizontal } from 'lucide-react';
import { useEasing } from '@/lib/easing';
import { PRESETS } from '@/lib/easing';

const LIBS = [
  { name: 'liquid-glass-react', role: '导航栏玻璃折射 & 材质透镜' },
  { name: 'Motion', role: 'layoutId 共享元素 & 布局让位 & 路径插值' },
  { name: 'NumberFlow', role: '阶梯单价/总额滚动 (同步 Timeline)' },
  { name: 'dnd kit', role: '样品盒优先级拖拽排序' },
  { name: 'Animate UI', role: 'Switch / LiquidButton / 图标微交互' },
  { name: 'React Bits', role: 'SplitText 逐字遮罩 & Aurora 极光' },
  { name: 'Magic UI', role: 'MagicCard / Shimmer / Ripple / 进度环' },
  { name: 'bezier-easing', role: '全局统一三次贝塞尔缓动中枢' },
];

export function Footer() {
  const { setLabOpen, presetId } = useEasing();

  return (
    <footer className="border-t border-white/10 bg-espresso pt-14 pb-28 text-[#cbb79d]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-brass/15 font-serif text-xl font-bold text-brass-light ring-1 ring-brass/30">
                S
              </span>
              <div>
                <div className="font-serif text-lg font-bold text-[#fbf3e4]">素革工坊 · SUGE ATELIER</div>
                <div className="text-xs text-[#9e8e7b]">PU 皮革钥匙扣与皮革饰品定制 OEM / ODM</div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#9e8e7b]">
              广东省东莞市 · 自有 2,800m² 皮具产线 · 常备 300+ PU 色号与 120 套刀模。支持买手店小单混批、品牌周年礼赠、IP 周边联名定制。
            </p>
            <button
              type="button"
              onClick={() => setLabOpen(true)}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-brass/35 bg-brass/10 px-4 py-2 text-xs font-semibold text-brass-light transition-colors hover:bg-brass/20"
            >
              <SlidersHorizontal className="size-3.5" />
              调校全站缓动曲线（当前：{presetId === 'custom' ? '自定义' : PRESETS[presetId].name}）
            </button>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-3 text-[11px] font-semibold tracking-widest text-[#9e8e7b] uppercase">
              Powered by 8 Motion Libraries · 真实场景选型而非堆砌
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {LIBS.map((l) => (
                <div key={l.name} className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5">
                  <div className="font-mono text-xs font-semibold text-brass-light">{l.name}</div>
                  <div className="mt-0.5 text-[11px] text-[#a89987]">{l.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/8 pt-6 text-[11px] text-[#8c7d6c] sm:flex-row">
          <span>© 2027 SUGE ATELIER 素革工坊 · B2B Motion Showcase Demo</span>
          <span>React 19 + Vite + Tailwind CSS v4 · 全部图形与动效离线可运行</span>
        </div>
      </div>
    </footer>
  );
}
