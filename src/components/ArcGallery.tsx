import { BOUNCY_SPRING } from "@/src/components/MotionPrimitives";
import type { ProjectMediaItem } from "@/src/data/portfolio";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface ArcGalleryProps {
  items: ProjectMediaItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  projectTitle: string;
}

interface ArcCardProps {
  item: ProjectMediaItem;
  index: number;
  activeIndex: number;
  progress: MotionValue<number>;
  stepPx: number;
  projectTitle: string;
  onSelect: (index: number) => void;
}

function ArcCard({
  item,
  index,
  activeIndex,
  progress,
  stepPx,
  projectTitle,
  onSelect,
}: ArcCardProps) {
  const [failed, setFailed] = useState(false);

  const x = useTransform(progress, (p) => (index - p) * stepPx);
  const y = useTransform(progress, (p) => {
    const abs = Math.abs(index - p);
    return Math.pow(abs, 1.55) * 26;
  });
  const rotate = useTransform(progress, (p) => (index - p) * 6.8);
  const scale = useTransform(progress, (p) => {
    const abs = Math.abs(index - p);
    return Math.max(0.72, 1 - abs * 0.125);
  });
  const opacity = useTransform(progress, (p) => {
    const abs = Math.abs(index - p);
    if (abs > 3.1) return 0;
    return Math.max(0.22, 1 - abs * 0.3);
  });
  const zIndex = useTransform(progress, (p) => Math.round(100 - Math.abs(index - p) * 10));

  const isActive = index === activeIndex;

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
      }}
      onClick={() => onSelect(index)}
      role="button"
      tabIndex={0}
      aria-label={`Focus slide ${index + 1}: ${item.caption}`}
      aria-pressed={isActive}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(index);
        }
      }}
      className={`group absolute left-1/2 top-5 -ml-[110px] h-[215px] w-[220px] select-none overflow-hidden rounded-xl border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] sm:-ml-[140px] sm:h-[260px] sm:w-[280px] md:-ml-[160px] md:h-[290px] md:w-[320px] will-change-transform ${
        item.lightBg ? "bg-[#F4F3EB]" : "bg-[#141418]"
      } ${
        isActive
          ? "border-[#D4B46A]/65 shadow-[0_24px_55px_-15px_rgba(0,0,0,0.85)]"
          : "cursor-pointer border-white/15 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.7)] hover:border-white/35"
      }`}
    >
      {/* Subtle frame corner number */}
      <span
        className={`pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] tabular-nums backdrop-blur-sm ${
          item.lightBg
            ? "bg-black/10 text-[#1A1A1E]"
            : "bg-black/55 text-[#E1E0CC]/85"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
          <p className="font-serif text-lg italic text-[#D4B46A]">Specimen</p>
          <p className="mt-1 text-xs text-[#9E9D8D]">{item.caption}</p>
        </div>
      ) : (
        <img
          src={item.src}
          alt={`${projectTitle} — ${item.caption}`}
          draggable={false}
          onError={() => setFailed(true)}
          className="pointer-events-none h-full w-full select-none object-contain p-3 sm:p-4"
        />
      )}

      {/* Subtle warm sheen on active frame */}
      {isActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#D4B46A]/25"
        />
      )}
    </motion.div>
  );
}

export function ArcGallery({
  items,
  activeIndex,
  onIndexChange,
  projectTitle,
}: ArcGalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(720);
  const [isDragging, setIsDragging] = useState(false);

  const maxIndex = Math.max(0, items.length - 1);
  const progress = useMotionValue(activeIndex);
  const animRef = useRef<AnimationPlaybackControls | null>(null);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startProgress: number;
    hasDragged: boolean;
    samples: Array<{ x: number; t: number }>;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startProgress: activeIndex,
    hasDragged: false,
    samples: [],
  });
  const suppressClickUntilRef = useRef(0);
  const wheelLockRef = useRef(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => setStageWidth(el.clientWidth || 720);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stepPx = Math.min(300, Math.max(195, stageWidth * 0.35));

  // Sync MotionValue when activeIndex updates externally (buttons, keyboard, initial slide)
  useEffect(() => {
    if (dragRef.current.active) return;
    animRef.current?.stop();
    animRef.current = animate(progress, activeIndex, {
      type: "spring",
      stiffness: 290,
      damping: 28,
      mass: 0.9,
    });
    return () => animRef.current?.stop();
  }, [activeIndex, progress]);

  const snapToIndex = (target: number, velocity = 0) => {
    const clamped = Math.max(0, Math.min(maxIndex, target));
    animRef.current?.stop();
    onIndexChange(clamped);
    animRef.current = animate(progress, clamped, {
      type: "spring",
      stiffness: 280,
      damping: 27,
      mass: 0.9,
      velocity,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (items.length <= 1 || e.button !== 0) return;
    animRef.current?.stop();
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startProgress: progress.get(),
      hasDragged: false,
      samples: [{ x: e.clientX, t: now }],
    };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.hasDragged = true;
    }

    const now = performance.now();
    const samples = dragRef.current.samples;
    samples.push({ x: e.clientX, t: now });
    while (samples.length > 6 || (samples.length > 2 && now - samples[0].t > 120)) {
      samples.shift();
    }

    let next = dragRef.current.startProgress - dx / stepPx;
    if (next < 0) {
      next = next * 0.28;
    } else if (next > maxIndex) {
      next = maxIndex + (next - maxIndex) * 0.28;
    }
    progress.set(next);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);

    if (dragRef.current.pointerId !== null) {
      try {
        e.currentTarget.releasePointerCapture(dragRef.current.pointerId);
      } catch {
        // ignore
      }
    }

    const samples = dragRef.current.samples;
    let itemVelocity = 0;
    if (samples.length >= 2) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = Math.max(8, last.t - first.t) / 1000;
      const vx = (last.x - first.x) / dt;
      itemVelocity = -vx / stepPx;
    }

    const dx = e.clientX - dragRef.current.startX;
    if (dragRef.current.hasDragged) {
      suppressClickUntilRef.current = performance.now() + 140;
      const current = progress.get();
      const projected = current + itemVelocity * 0.22;
      let target = Math.round(projected);

      // Ensure crisp intentional flicks move at least one card in the flick direction
      const startRounded = Math.round(dragRef.current.startProgress);
      if (target === startRounded && (Math.abs(itemVelocity) > 0.7 || Math.abs(dx) > stepPx * 0.25)) {
        target = startRounded + (dx < 0 ? 1 : -1);
      }
      snapToIndex(target, itemVelocity);
    } else {
      // Snap cleanly back if micro-jitter occurred
      snapToIndex(activeIndex, 0);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (items.length <= 1) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 14) {
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLockRef.current < 260) return;
      wheelLockRef.current = now;
      snapToIndex(activeIndex + (e.deltaX > 0 ? 1 : -1));
    }
  };

  const handleCardSelect = (index: number) => {
    if (performance.now() < suppressClickUntilRef.current) return;
    if (index !== activeIndex) {
      snapToIndex(index);
    }
  };

  const currentItem = items[activeIndex] ?? items[0];

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#131317] via-[#0C0C0F] to-[#0A0A0C]">
      {/* Subtle warm radial stage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,_rgba(212,180,106,0.14)_0%,_transparent_70%)]"
      />

      {/* Interactive Draggable Arc Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={handleWheel}
        className={`relative h-[290px] w-full touch-pan-y overflow-hidden select-none sm:h-[345px] md:h-[385px] ${
          items.length > 1
            ? isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-default"
        }`}
      >
        {items.map((item, idx) => (
          <ArcCard
            key={`${item.src}-${idx}`}
            item={item}
            index={idx}
            activeIndex={activeIndex}
            progress={progress}
            stepPx={stepPx}
            projectTitle={projectTitle}
            onSelect={handleCardSelect}
          />
        ))}
      </div>

      {/* Arc Captions & Momentum Controls Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A0A0C]/90 px-4 py-4 backdrop-blur-sm sm:px-6">
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              <motion.p
                key={`${activeIndex}-${currentItem?.caption}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="text-sm font-medium text-[#E1E0CC]"
              >
                {currentItem?.caption}
              </motion.p>
            </AnimatePresence>

            {items.length > 1 && (
              <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#9E9D8D]">
                <MoveHorizontal className="h-3 w-3 text-[#D4B46A]" />
                <span>Drag, flick, or click any frame along the arc</span>
              </p>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              {/* Clickable step indicators */}
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Gallery slides"
              >
                {items.map((item, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <motion.button
                      key={`${item.src}-dot-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Jump to frame ${idx + 1}: ${item.caption}`}
                      whileHover={{ scale: 1.25 }}
                      whileTap={{ scale: 0.85 }}
                      transition={BOUNCY_SPRING}
                      onClick={() => snapToIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] ${
                        selected
                          ? "w-6 bg-[#D4B46A]"
                          : "w-1.5 bg-white/25 hover:bg-white/55"
                      }`}
                    />
                  );
                })}
              </div>

              <span className="font-mono text-xs tabular-nums text-[#D4B46A]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-1.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, x: -1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={BOUNCY_SPRING}
                  disabled={activeIndex === 0}
                  onClick={() => snapToIndex(activeIndex - 1)}
                  aria-label="Previous print"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E1E0CC] transition-colors hover:bg-[#E1E0CC] hover:text-[#050505] disabled:cursor-not-allowed disabled:opacity-35 will-change-transform"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, x: 1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={BOUNCY_SPRING}
                  disabled={activeIndex === maxIndex}
                  onClick={() => snapToIndex(activeIndex + 1)}
                  aria-label="Next print"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E1E0CC] transition-colors hover:bg-[#E1E0CC] hover:text-[#050505] disabled:cursor-not-allowed disabled:opacity-35 will-change-transform"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
