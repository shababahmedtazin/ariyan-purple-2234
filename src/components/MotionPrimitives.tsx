import { motion, useInView, useScroll, useSpring } from "framer-motion";
import type * as React from "react";
import { useRef } from "react";

export const BOUNCY_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 19,
  mass: 0.72,
};

export const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 360,
  damping: 24,
  mass: 0.8,
};

export const MODAL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 26,
  mass: 0.85,
};

export const GENTLE_VIEWPORT = {
  once: true,
  amount: 0.14,
} as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#D4B46A]/60 via-[#D4B46A] to-[#E1E0CC] will-change-transform"
    />
  );
}

interface RevealWordsProps {
  text: string;
  className?: string;
  delay?: number;
}

export function RevealWords({ text, className = "", delay = 0 }: RevealWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 18, scale: 0.96 }
          }
          transition={{
            type: "spring",
            stiffness: 340,
            damping: 24,
            delay: delay + Math.min(index * 0.035, 0.35),
          }}
          className="inline-block will-change-transform"
          style={{ marginRight: index === words.length - 1 ? 0 : "0.26em" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 20,
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={GENTLE_VIEWPORT}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 25,
        delay,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
