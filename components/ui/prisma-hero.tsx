import { BOUNCY_SPRING } from "@/src/components/MotionPrimitives";
import { buildArianMailto } from "@/src/data/portfolio";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={`${word}-${i}`}
            initial={{ y: 24, opacity: 0, scale: 0.95 }}
            animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 20,
              delay: i * 0.075,
            }}
            className="relative inline-block will-change-transform"
            style={{ marginRight: isLast ? 0 : "0.24em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <motion.span
                animate={{ scale: [1, 1.18, 1], opacity: [0.82, 1, 0.82] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="ml-1 inline-block align-super text-[0.38em] text-[#D4B46A] will-change-transform"
              >
                *
              </motion.span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((w, i) => (
        <motion.span
          key={`${w.word}-${i}`}
          initial={{ y: 24, opacity: 0, scale: 0.95 }}
          animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
          transition={{
            type: "spring",
            stiffness: 340,
            damping: 20,
            delay: i * 0.075,
          }}
          className={`inline-block will-change-transform ${w.className ?? ""}`}
          style={{ marginRight: "0.24em" }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

/* ---------------- Hero ---------------- */
export interface HeroNavItem {
  label: string;
  href: string;
}

export interface PrismaHeroProps {
  brandName?: string;
  headline?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  navItems?: HeroNavItem[];
  videoSrc?: string;
  posterSrc?: string;
}

export const HERO_VIDEO_SOURCES = {
  goldenHour: "./assets/hero-golden-hour.mp4",
  ambientRestore: "./assets/hero-ambient.mp4",
} as const;

const defaultNavItems: HeroNavItem[] = [
  { label: "Works", href: "#work" },
  { label: "Logos", href: "#logos" },
  { label: "Certificates", href: "#certificates" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
];

const PrismaHero = ({
  brandName = "Rezwanur Ariyan",
  headline = "Forging Ineffaceable Visuals",
  subtitle = "Crafting bold visual identities, tactile packaging, editorial print, and formal certificates that help brands and institutions leave a lasting impression.",
  ctaLabel = "Start a Project",
  ctaHref = buildArianMailto(),
  secondaryCtaLabel = "Selected Works",
  secondaryCtaHref = "#work",
  navItems = defaultNavItems,
  videoSrc = HERO_VIDEO_SOURCES.goldenHour,
  posterSrc,
}: PrismaHeroProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (el && el.readyState >= 2) {
      setVideoReady(true);
    }
  }, [videoSrc]);

  return (
    <section className="relative min-h-[680px] lg:h-[100svh] lg:min-h-[700px] w-full bg-[#050505] p-2 sm:p-3 md:p-4">
      <div className="relative flex h-full min-h-[664px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0D] md:rounded-[2rem]">
        {/* Initial dark-gold ambient canvas while video buffers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 75% 25%, rgba(212, 180, 106, 0.16) 0%, rgba(18, 14, 9, 0.85) 55%, #050505 100%)",
          }}
        />

        {/* Optional custom poster image if explicitly provided */}
        {posterSrc && (
          <img
            src={posterSrc}
            alt="Rezwanur Rahman Arian visual identity studio showcase"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
        )}

        {/* Background atmospheric video with warm editorial grading */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={posterSrc}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out sepia-[0.16] saturate-[1.08] brightness-[0.88] contrast-[1.04] ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          src={videoSrc}
        />

        {/* Measured contrast scrim matched to #050505 surface */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/72 via-[#050505]/28 to-[#050505]/90" />

        {/* Slight Golden Hour overlay layered above the video & scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg, rgba(232, 174, 86, 0.15) 0%, rgba(212, 180, 106, 0.08) 44%, rgba(16, 11, 5, 0.12) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 78% 22%, rgba(244, 192, 104, 0.22) 0%, rgba(212, 180, 106, 0.09) 46%, transparent 78%)",
          }}
        />

        {/* Subtle breathing ambient warmth */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1], opacity: [0.18, 0.3, 0.18] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-1/4 -left-1/4 h-[75%] w-[75%] rounded-full bg-[radial-gradient(circle,_rgba(212,180,106,0.22)_0%,_transparent_68%)] will-change-transform"
        />

        {/* Film grain noise overlay */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-55 mix-blend-overlay" />

        {/* Top Section: Navigation Bar + Prominent Top Identity Masthead */}
        <div className="relative z-20">
          <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8 md:gap-8 md:px-10 md:py-5">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={BOUNCY_SPRING}
              aria-label={brandName}
              className="inline-flex items-center shrink-0 rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1E0CC] will-change-transform"
            >
              <img
                src="./assets/ariyan-signature.png"
                alt={brandName}
                draggable={false}
                className="h-8 w-auto sm:h-9 md:h-10 object-contain select-none"
              />
            </motion.a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ y: -2, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={BOUNCY_SPRING}
                  className="inline-block text-sm font-medium text-[#E1E0CC]/80 underline-offset-4 transition-colors duration-150 hover:text-[#E1E0CC] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1E0CC] will-change-transform"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <motion.a
                href={ctaHref}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.93 }}
                transition={BOUNCY_SPRING}
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#E1E0CC] px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#EFEEDC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
              >
                {ctaLabel}
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.88 }}
                transition={BOUNCY_SPRING}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                className="relative inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-white/15 bg-black/55 text-[#E1E0CC] backdrop-blur-sm md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1E0CC] will-change-transform"
              >
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { y: 6.5, rotate: 45, scaleX: 1.05 }
                      : { y: 0, rotate: 0, scaleX: 1 }
                  }
                  transition={BOUNCY_SPRING}
                  className="block h-[1.5px] w-4 rounded-full bg-[#E1E0CC] will-change-transform"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="block h-[1.5px] w-4 rounded-full bg-[#D4B46A] will-change-transform"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { y: -6.5, rotate: -45, scaleX: 1.05 }
                      : { y: 0, rotate: 0, scaleX: 1 }
                  }
                  transition={BOUNCY_SPRING}
                  className="block h-[1.5px] w-4 rounded-full bg-[#E1E0CC] will-change-transform"
                />
              </motion.button>
            </div>
          </header>

          {/* Fluid Two-Stage Mobile Dropdown Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu-container"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none absolute inset-x-4 top-[70px] z-30 md:hidden"
              >
                {/* Stage 1: Slight fluid droplet seed descending from hamburger */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, y: -16, scaleX: 0.4, scaleY: 0.7 }}
                  animate={{
                    opacity: [0, 0.95, 0.9, 0],
                    y: [-16, 6, 12, 16],
                    scaleX: [0.4, 0.85, 1.8, 3.2],
                    scaleY: [0.7, 1.3, 0.75, 0.15],
                  }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{
                    duration: 0.42,
                    times: [0, 0.3, 0.62, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="ml-auto mr-3 h-2.5 w-8 rounded-full bg-gradient-to-r from-[#D4B46A]/85 to-[#E1E0CC] blur-[0.5px] will-change-transform"
                />

                {/* Stage 2: Emerging Menu Card unfolding cleanly out of the drop */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -18,
                    scale: 0.86,
                    clipPath: "inset(0% 0% 90% 78% round 24px)",
                  }}
                  animate={{
                    opacity: [0, 0.92, 1, 1],
                    y: [-18, 9, -2, 0],
                    scale: [0.86, 0.94, 1.01, 1],
                    clipPath: [
                      "inset(0% 0% 90% 78% round 24px)",
                      "inset(2% 0% 78% 66% round 24px)",
                      "inset(0% 0% 0% 0% round 16px)",
                      "inset(0% 0% 0% 0% round 16px)",
                    ],
                  }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    scale: 0.88,
                    clipPath: "inset(0% 0% 90% 78% round 24px)",
                    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
                  }}
                  transition={{
                    duration: 0.56,
                    times: [0, 0.3, 0.78, 1],
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: "88% 0%" }}
                  className="pointer-events-auto -mt-2 rounded-2xl border border-white/15 bg-[#0B0B0D]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-md will-change-transform"
                >
                  <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                    {navItems.map((item, idx) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        initial={{ opacity: 0, y: -8, x: 6 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 22,
                          delay: 0.16 + idx * 0.045,
                        }}
                        whileHover={{ x: 5 }}
                        whileTap={{ scale: 0.96, x: 8 }}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-lg px-2 py-2.5 text-sm font-medium text-[#E1E0CC]/90 transition-colors hover:bg-white/5 hover:text-[#E1E0CC] will-change-transform"
                      >
                        {item.label}
                      </motion.a>
                    ))}
                    <motion.a
                      href={ctaHref}
                      initial={{ opacity: 0, y: 10, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                        delay: 0.16 + navItems.length * 0.045,
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setMobileMenuOpen(false)}
                      className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#E1E0CC] px-5 py-2.5 text-sm font-semibold text-[#050505] will-change-transform"
                    >
                      {ctaLabel}
                    </motion.a>
                  </nav>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Prominent Hero Identity Signature at the Top */}
          <div className="px-5 pt-4 sm:px-8 sm:pt-6 md:px-10 md:pt-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 24, delay: 0.05 }}
              className="will-change-transform"
            >
              <div
                className="inline-flex items-baseline gap-[0.26em] whitespace-nowrap leading-[0.94] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2.2rem, 6.5vw, 5.75rem)" }}
              >
                <span className="font-display font-semibold text-[#E1E0CC]">
                  Rezwanur
                </span>
                <em className="relative inline-block font-serif text-[1.08em] font-semibold italic tracking-[-0.01em] text-[#D4B46A]">
                  Ariyan
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 right-1 h-[2px] bg-[#D4B46A]/55"
                  />
                </em>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero bottom split content */}
        <div className="relative z-10 mt-auto px-5 pb-6 pt-12 sm:px-8 sm:pb-8 md:px-10 md:pb-10">
          <div className="grid grid-cols-12 items-end gap-6 lg:gap-10">
            <div className="col-span-12 lg:col-span-8">
              <h1
                className="font-display font-semibold leading-[0.98] tracking-[-0.03em] text-[#E1E0CC] [text-wrap:balance]"
                style={{ fontSize: "clamp(1.75rem, 3.4vw, 3.1rem)" }}
              >
                <WordsPullUp text={headline} showAsterisk />
              </h1>
            </div>

            <div className="col-span-12 flex flex-col gap-5 lg:col-span-4 lg:pb-1">
              <motion.p
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 24, delay: 0.32 }}
                className="max-w-md text-sm leading-relaxed text-[#E1E0CC]/85 sm:text-base will-change-transform"
              >
                {subtitle}
              </motion.p>

              <motion.div
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.45 }}
                className="flex flex-wrap items-center gap-5 will-change-transform"
              >
                <motion.a
                  href={ctaHref}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.93 }}
                  transition={BOUNCY_SPRING}
                  className="group inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#E1E0CC] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#EFEEDC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B46A] will-change-transform"
                >
                  {ctaLabel}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#050505] transition-transform duration-200 group-hover:scale-110 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4 text-[#E1E0CC]" />
                  </span>
                </motion.a>

                <motion.a
                  href={secondaryCtaHref}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.94 }}
                  transition={BOUNCY_SPRING}
                  className="inline-block text-sm font-medium text-[#E1E0CC]/85 underline decoration-[#E1E0CC]/30 underline-offset-8 transition-colors duration-150 hover:text-[#E1E0CC] hover:decoration-[#E1E0CC] whitespace-nowrap shrink-0 will-change-transform"
                >
                  {secondaryCtaLabel}
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero };
