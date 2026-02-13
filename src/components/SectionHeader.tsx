"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionHeader({ children, className = "" }: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
      className={className}
    >
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
          },
        }}
        className="mb-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
      >
        {children}
      </motion.h2>
      <motion.span
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: {
            scaleX: 1,
            opacity: 1,
            transition: {
              duration: 0.5,
              delay: 0.1,
              ease: [0.25, 0.46, 0.45, 0.94] as const,
            },
          },
        }}
        style={{ originX: 0 }}
        className="mb-12 block h-1 w-24 rounded-full bg-gradient-to-r from-accent to-accent-green"
      />
    </motion.div>
  );
}
