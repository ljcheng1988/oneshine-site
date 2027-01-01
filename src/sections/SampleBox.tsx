import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  closestCenter,
  defaultDropAnimationSideEffects,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import NumberFlow from '@number-flow/react';
import { ArrowDownUp, Check, GripVertical, Package, Timer, Zap } from 'lucide-react';
import SplitText from '@/components/reactbits/SplitText';
import { RippleButton } from '@/components/magicui/RippleButton';
import { SampleThumb } from '@/components/KeychainArt';
import type { SampleItem } from '@/data/product';
import { useStudio } from '@/state/studio';
import { useEasing } from '@/lib/easing';
import { cn } from '@/lib/utils';

// Note: restrictToVerticalAxis / restrictToParentElement from @dnd-kit/modifiers
function SortableSampleCard({ item, index }: { item: SampleItem; index: number }) {
  const { samples, setSamples } = useStudio();
  const { dndTransition } = useEasing();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
    data: { index },
  });

  const style = {
    // CSS.Translate avoids scale distortion from CSS.Transform when heights change
    transform: CSS.Translate.toString(transform),
    transition: dndTransition || transition || undefined,
  };

  const toggleEnabled = () => {
    setSamples(samples.map((s) => (s.id === item.id ? { ...s, enabled: !s.enabled } : s)));
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group relative flex items-center gap-3 rounded-3xl border p-3.5 transition-colors sm:gap-4 sm:p-4',
        isDragging && 'z-30 border-cognac/40 bg-[#f8efe2] opacity-35',
        item.enabled ? 'border-[#ded3c3] bg-[#fbf8f2] shadow-sm' : 'border-[#e6ddd0] bg-[#f5efe5]/80 opacity-75',
      )}
    >
      {/* Rank + drag handle */}
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Drag to reorder ${item.title}`}
          className="flex size-11 cursor-grab touch-none flex-col items-center justify-center rounded-2xl text-mocha transition-colors hover:bg-cognac/10 hover:text-cognac active:cursor-grabbing"
        >
          <GripVertical className="size-5" />
          <span className="font-mono text-[9px] font-bold">{String(index + 1).padStart(2, '0')}</span>
        </button>
      </div>

      {/* Thumb */}
      <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#efe5d5] to-[#e5d8c3] sm:size-24">
        <SampleThumb item={item} />
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-cognac">{item.sku}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/[0.05] px-2 py-0.5 text-[10px] text-mocha">
            <Timer className="size-2.5" /> {item.leadDays} days to sample
          </span>
        </div>
        <h3 className="mt-1 text-sm font-bold text-espresso sm:text-base">{item.title}</h3>
        <p className="mt-0.5 truncate text-xs text-mocha">
          {item.material} · {item.craftTag}
        </p>
      </div>

      {/* Price + toggle */}
      <div className="flex shrink-0 flex-col items-end gap-2">
        <div className="font-mono text-sm font-bold text-espresso">
          ${item.price.toFixed(2)}
          <span className="text-[10px] font-normal text-mocha">/ style</span>
        </div>
        <RippleButton
          rippleColor={item.enabled ? '#3c5a3f' : '#a95828'}
          duration="500ms"
          onClick={toggleEnabled}
          aria-pressed={item.enabled}
          className={cn(
            'h-8 rounded-full px-3 text-xs font-semibold',
            item.enabled ? 'bg-espresso text-brass-light' : 'border border-[#d4c5b0] bg-white text-mocha',
          )}
        >
          <span className="flex items-center gap-1">
            {item.enabled ? (
              <>
                <Check className="size-3" /> In box
              </>
            ) : (
              '+ Add'
            )}
          </span>
        </RippleButton>
      </div>
    </div>
  );
}

function OverlayCard({ item }: { item: SampleItem }) {
  return (
    <div className="flex w-full max-w-[680px] cursor-grabbing items-center gap-4 rounded-3xl border border-cognac bg-[#fbf8f2] p-4 shadow-[0_28px_60px_-16px_rgba(28,20,15,0.38)] ring-2 ring-cognac/30">
      <div className="grid size-11 place-items-center rounded-2xl bg-cognac/10 text-cognac">
        <GripVertical className="size-5" />
      </div>
      <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-[#efe5d5]">
        <SampleThumb item={item} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-mono text-[10px] font-semibold text-cognac">{item.sku}</div>
        <div className="text-sm font-bold text-espresso sm:text-base">{item.title}</div>
        <div className="text-xs text-mocha">Drop to settle · order feeds sampling priority</div>
      </div>
    </div>
  );
}

export function SampleBox() {
  const { samples, setSamples, activeSampleItems, sampleTotal } = useStudio();
  const { transition, flowTransform, flowSpin, dndDropAnimation, css } = useEasing();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      // 6px movement threshold keeps clicks on buttons clean
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const activeItem = useMemo(() => samples.find((s) => s.id === activeId) ?? null, [samples, activeId]);
  const maxLeadDays = activeSampleItems.length ? Math.max(...activeSampleItems.map((s) => s.leadDays)) : 0;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over || active.id === over.id) return;
    const oldIndex = samples.findIndex((s) => s.id === active.id);
    const newIndex = samples.findIndex((s) => s.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      setSamples(arrayMove(samples, oldIndex, newIndex));
    }
  };

  const sortByLead = () => {
    setSamples([...samples].sort((a, b) => a.leadDays - b.leadDays || a.price - b.price));
  };

  const sortByPrice = () => {
    setSamples([...samples].sort((a, b) => a.price - b.price));
  };

  const enableAll = () => setSamples(samples.map((s) => ({ ...s, enabled: true })));

  return (
    <section id="samples" className="relative bg-[#efe6d9] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="text-xs font-semibold tracking-[0.24em] text-cognac uppercase">04 / Sample Priority Box</div>
            <SplitText
              tag="h2"
              text="Sample Box · Rank your sampling priority"
              splitType="words, chars"
              trigger="view"
              effect="rise"
              delay={24}
              duration={0.9}
              textAlign="left"
              className="mt-2 font-serif text-3xl font-bold text-espresso sm:text-4xl lg:text-[44px]"
            />
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mocha sm:text-base">
              Buyers often test several materials and crafts at once. Drag the cards on the left to set sampling order (mouse, touch and keyboard arrows supported); items at the top go to the line first.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <RippleButton
              rippleColor="#a95828"
              duration="500ms"
              onClick={sortByLead}
              className="h-10 rounded-full border border-[#d5c6b1] bg-[#fbf8f2] px-4 text-xs font-semibold text-espresso"
            >
              <span className="flex items-center gap-1.5">
                <Zap className="size-3.5 text-cognac" /> Fastest sampling first
              </span>
            </RippleButton>
            <RippleButton
              rippleColor="#a95828"
              duration="500ms"
              onClick={sortByPrice}
              className="h-10 rounded-full border border-[#d5c6b1] bg-[#fbf8f2] px-4 text-xs font-semibold text-espresso"
            >
              <span className="flex items-center gap-1.5">
                <ArrowDownUp className="size-3.5 text-cognac" /> Lowest price first
              </span>
            </RippleButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sortable list */}
          <div className="lg:col-span-8">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis]}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragCancel={() => setActiveId(null)}
            >
              <SortableContext items={samples.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3.5">
                  {samples.map((item, index) => (
                    <SortableSampleCard key={item.id} item={item} index={index} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>

            <DragOverlayPortal activeItem={activeItem} />

            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 px-2 text-xs text-mocha">
              <span>Keyboard: focus a drag handle, press <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] ring-1 ring-[#d5c6b1]">Space</kbd> to pick up, arrow keys to move, Space again to drop.</span>
            </p>
          </div>

          {/* Priority summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-[28px] border border-[#dcd0be] bg-[#fbf8f2] p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-bold text-espresso">
                  <Package className="size-4 text-cognac" /> Sample box contents & ranking
                </h3>
                <button
                  type="button"
                  onClick={enableAll}
                  className="cursor-pointer text-xs font-medium text-cognac hover:underline"
                >
                  Select all
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f4efe7] p-3.5">
                  <div className="text-[11px] text-mocha">Styles in box</div>
                  <div className="mt-1 font-serif text-2xl font-bold text-espresso">
                    <NumberFlow
                      value={activeSampleItems.length}
                      suffix=" styles"
                      transformTiming={flowTransform}
                      spinTiming={flowSpin}
                    />
                  </div>
                </div>
                <div className="rounded-2xl bg-[#f4efe7] p-3.5">
                  <div className="text-[11px] text-mocha">Sample fees total</div>
                  <NumberFlow
                    value={sampleTotal}
                    prefix="$"
                    transformTiming={flowTransform}
                    spinTiming={flowSpin}
                    className="mt-1 block font-serif text-2xl font-bold text-cognac"
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <AnimatePresence initial={false}>
                  {activeSampleItems.map((s, i) => (
                    <motion.div
                      layout
                      key={s.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={transition}
                      className="flex items-center justify-between rounded-xl border border-[#eee5d8] bg-white/70 px-3 py-2 text-xs"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="grid size-5 shrink-0 place-items-center rounded-md bg-cognac/12 font-mono text-[10px] font-bold text-cognac">
                          {i + 1}
                        </span>
                        <span className="truncate font-medium text-espresso">{s.title}</span>
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] text-mocha">{s.leadDays}d</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {activeSampleItems.length === 0 && (
                  <div className="rounded-xl border border-dashed border-[#d5c6b1] py-6 text-center text-xs text-mocha">
                    Sample box is empty. Click “+ Add” on the left to choose samples.
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-2xl bg-espresso p-4 text-xs text-[#e8dccb]">
                <div className="flex items-center justify-between">
                  <span className="text-[#cbb79d]">Fastest parallel sampling</span>
                  <span className="font-mono text-base font-bold text-brass-light">{maxLeadDays} days</span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#a89987]">
                  Styles are sampled in parallel, so the total is the longest single item, not the sum. Sample fees are fully credited against a bulk order. Reorder easing: {css}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DragOverlayPortal({ activeItem }: { activeItem: SampleItem | null }) {
  const { dndDropAnimation } = useEasing();
  if (typeof document === 'undefined') return null;

  return createPortal(
    <DragOverlay
      modifiers={[restrictToVerticalAxis]}
      dropAnimation={{
        duration: dndDropAnimation.duration,
        easing: dndDropAnimation.easing,
        sideEffects: defaultDropAnimationSideEffects({
          styles: { active: { opacity: '0.4' } },
        }),
      }}
    >
      {activeItem ? <OverlayCard item={activeItem} /> : null}
    </DragOverlay>,
    document.body,
  );
}
