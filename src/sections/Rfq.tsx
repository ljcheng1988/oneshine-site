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

const TRADE_TERMS = ['EXW 出厂价', 'FOB 港口价', 'DDP 包税到门'] as const;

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

  const [company, setCompany] = useState('杭州栖木生活方式买手店');
  const [contact, setContact] = useState('buyer@qimu-retail.example');
  const [terms, setTerms] = useState<(typeof TRADE_TERMS)[number]>('FOB 港口价');
  const [notes, setNotes] = useState('希望皮牌边缘油边与 Logo 烫金对色卡 Pantone 19-1532TCX，样品盒按清单顺序优先打样。');
  const [status, setStatus] = useState<AsyncStatus>('idle');
  const [rfqNo, setRfqNo] = useState('SG-RFQ-2027-0108');
  const [error, setError] = useState('');

  // Reset success state automatically when configuration changes
  const configHash = `${shape}|${leatherId}|${hardwareId}|${method}|${logoText}|${crafts.join(',')}|${qty}|${customDie}|${activeSampleItems.map((s) => s.id).join(',')}`;
  useEffect(() => {
    setStatus((s) => (s === 'success' ? 'idle' : s));
  }, [configHash]);

  const methodLabel = method === 'foil' ? '黄铜烫金' : method === 'deboss' ? '盲压凹印' : '单色丝印';
  const craftLabels = quote.enabledCrafts.map((c) => c.name);
  const sampleOrderText = activeSampleItems.length
    ? activeSampleItems.map((s, i) => `${i + 1}.${s.title}(${s.leadDays}d)`).join(' → ')
    : '暂未勾选样品';
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const buildRfqText = () =>
    [
      '【素革工坊 SUGE ATELIER · B2B 定制询价单】',
      `单据编号：${rfqNo}（${today}）`,
      `公司/品牌：${company}`,
      `联系方式：${contact}`,
      `贸易条款：${terms}`,
      '----------------------------------------',
      `刀模廓形：${silhouette.name} (${silhouette.sizeLabel})`,
      `皮料色号：${leather.name} ${leather.code} (${leather.finish})`,
      `五金电镀：${hardware.name} (${hardware.saltSpray})`,
      `Logo 工艺：${methodLabel}｜字样：${logoText || 'SUGE'}`,
      `附加工艺：${craftLabels.length ? craftLabels.join('、') : '标准配置（无加项）'}`,
      `私模刀模：${customDie ? (quote.toolFee === 0 ? '需要（已达 2000 件免费）' : `需要 (¥${quote.toolFee})`) : '标准公模'}`,
      `采购数量：${qty} 件（MOQ ${quote.moq} 件）`,
      `预估单价：¥${quote.unitPrice.toFixed(2)} / 件`,
      `预估总额：¥${quote.total.toLocaleString()}`,
      `预计交期：约 ${quote.leadDays} 天`,
      `打样优先顺序：${sampleOrderText}`,
      `补充备注：${notes || '无'}`,
      '----------------------------------------',
      '请提供正式含税报价、色卡寄送时效与打样排期，谢谢！',
    ].join('\n');

  const handleSubmit = () => {
    if (!company.trim() || !contact.trim()) {
      setError('请填写品牌名称与联系方式，方便我们回传正式报价单。');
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
            text="一键生成专业询价单"
            splitType="words, chars"
            trigger="view"
            effect="rise"
            delay={28}
            duration={0.9}
            textAlign="left"
            className="mt-2 font-serif text-3xl font-bold text-[#fbf3e4] sm:text-4xl lg:text-[44px]"
          />
          <p className="mt-3 text-sm leading-relaxed text-[#cbb79d] sm:text-base">
            已自动汇总皮料、五金、工艺、数量与样品盒优先级。可直接复制格式化文本发给采购/微信客户，或模拟提交获取专属 RFQ 编号。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: form */}
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-[#d8cab8]">
                  公司 / 品牌名称 <span className="text-cognac">*</span>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="如：XX 品牌贸易公司"
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-espresso/60 px-3.5 text-sm text-[#fbf3e4] outline-none transition-colors focus:border-brass-light"
                  />
                </label>
                <label className="block text-xs font-medium text-[#d8cab8]">
                  邮箱 / WhatsApp <span className="text-cognac">*</span>
                  <input
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="便于接收正式报价单"
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-espresso/60 px-3.5 text-sm text-[#fbf3e4] outline-none transition-colors focus:border-brass-light"
                  />
                </label>
              </div>

              <div className="mt-5">
                <div className="mb-2 text-xs font-medium text-[#d8cab8]">报价贸易条款</div>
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
                补充需求 / Pantone 色号 / 包装说明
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
                  idleText="提交询价单 · 获取核价"
                  loadingText="正在核算刀模与阶梯价…"
                  successText="询价单已提交 · 已生成编号"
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
                      <div className="font-semibold">询价单已进入快速核价队列（演示）</div>
                      <div className="mt-1 text-emerald-100/80">
                        专属编号 <span className="font-mono font-bold text-emerald-200">{rfqNo}</span> · 资深大客户经理将在 2 个工作小时内回复含税报价单与免费色卡寄送链接。修改上方配置会自动重置为待提交状态。
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="px-2 text-[11px] leading-relaxed text-[#9e8e7b]">
              动效拆解：AsyncButton 采用 Animate UI 图标/文本重叠插槽（grid overlap）避免布局抖动；CopyActionButton 把官方 icons-lucide-copy 的 rect/path 位移变体与 RippleButton 涟漪叠加在同一层。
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
                    <div className="font-serif text-base font-bold">素革工坊 · 定制询价单</div>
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
                  <Row label="采购主体">{company || '—'}</Row>
                  <Row label="联系方式">{contact || '—'}</Row>
                  <Row label="贸易条款">
                    <span className="rounded-md bg-cognac/10 px-2 py-0.5 font-semibold text-cognac">{terms}</span>
                  </Row>
                  <Row label="刀模廓形">
                    {silhouette.name} <span className="ml-1 font-mono text-xs text-mocha">({silhouette.sizeLabel})</span>
                  </Row>
                  <Row label="皮料规格">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-3 rounded-full ring-1 ring-black/15" style={{ background: leather.hex }} />
                      {leather.name} · {leather.code}
                    </span>
                  </Row>
                  <Row label="五金与 Logo">
                    {hardware.name} · {methodLabel}「{logoText || 'SUGE'}」
                  </Row>
                  <Row label="附加工艺">
                    {craftLabels.length ? craftLabels.join(' · ') : '标准素胚配置'}
                  </Row>
                  <Row label="打样优先级">
                    <span className="text-xs leading-relaxed">{sampleOrderText}</span>
                  </Row>
                </dl>

                <div className="mt-6 rounded-2xl bg-espresso p-5 text-[#f7efe2]">
                  <div className="flex items-center justify-between text-xs text-[#cbb79d]">
                    <span>采购数量</span>
                    <NumberFlow
                      value={qty}
                      format={{ useGrouping: true }}
                      suffix=" 件"
                      transformTiming={flowTransform}
                      spinTiming={flowSpin}
                      className="font-mono font-bold text-[#f3e6d0]"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      <div className="text-[10px] text-[#a89987]">预估出厂总额</div>
                      <NumberFlow
                        value={quote.total}
                        prefix="¥"
                        format={{ useGrouping: true, maximumFractionDigits: 0 }}
                        transformTiming={flowTransform}
                        spinTiming={flowSpin}
                        className="font-serif text-3xl font-bold text-brass-light"
                      />
                    </div>
                    <div className="text-right text-[11px] text-[#cbb79d]">
                      单价 ¥{quote.unitPrice.toFixed(2)} · 约 {quote.leadDays} 天
                    </div>
                  </div>
                </div>

                {notes && <p className="mt-4 text-xs leading-relaxed text-mocha">备注：{notes}</p>}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#d9cbb6] pt-5">
                  <div className="flex items-center gap-2 text-[11px] text-mocha">
                    <Mail className="size-3.5 text-cognac" /> 支持邮件 / 微信 / WhatsApp 直接发送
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
                      <FileText className="size-3.5 text-cognac" /> 下载 .txt 单据
                    </span>
                  </RippleButton>
                </div>
              </div>
            </motion.div>

            <div className="mt-4 flex items-center justify-between px-2 text-[11px] text-[#9e8e7b]">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="size-3.5" /> 真工厂、真产线、可视频验厂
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

