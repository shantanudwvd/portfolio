"use client";

import { motion } from "framer-motion";

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function TerminalWindow({ title, children, className = "" }: TerminalWindowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`overflow-hidden rounded-xl border border-border bg-surface font-mono shadow-sm dark:border-border/50 ${className}`}
      role="region"
      aria-label={`Terminal: ${title}`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface-elevated px-4 py-3">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-accent-yellow/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>
        <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">{title}</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </motion.div>
  );
}

type LineType = "prompt" | "command" | "output";

interface TerminalLineProps {
  type: LineType;
  children: React.ReactNode;
  className?: string;
}

export function TerminalLine({ type, children, className = "" }: TerminalLineProps) {
  const styles: Record<LineType, string> = {
    prompt: "text-accent",
    command: "text-slate-700 dark:text-slate-300",
    output: "text-slate-600 dark:text-slate-400",
  };
  return (
    <div className={`font-mono text-sm sm:text-base ${styles[type]} ${className}`}>
      {children}
    </div>
  );
}
