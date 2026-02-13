"use client";

import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

interface SectionTransitionProps {
  children: React.ReactNode;
  className?: string;
  /** Subtle scale when section is centered in viewport (creates "arrived" feeling) */
  enableFocusEffect?: boolean;
}

export function SectionTransition({
  children,
  className = "",
  enableFocusEffect = true,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isInView = useInView(ref, {
    amount: 0.12,
    margin: "0px 0px -100px 0px",
    once: true,
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"],
  });

  // Subtle scale: section feels "in focus" when centered (1.005), slightly smaller at edges
  const scale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.5, 0.65, 1],
    enableFocusEffect && !reduceMotion ? [0.998, 1.002, 1.005, 1.002, 0.998] : [1, 1, 1, 1, 1]
  );

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      animate={
        isInView && !reduceMotion
          ? {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.7,
                ease,
              },
            }
          : isInView && reduceMotion
            ? { opacity: 1, y: 0 }
            : undefined
      }
      style={enableFocusEffect && !reduceMotion ? { scale } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
