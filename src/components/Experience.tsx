"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { SectionTransition } from "./SectionTransition";
import { TerminalWindow, TerminalLine } from "./TerminalWindow";
import { experience } from "@/data/portfolio";

const INITIAL_HIGHLIGHTS = 2;

function ExperienceCard({
  job,
  index,
}: {
  job: (typeof experience)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = job.highlights.length > INITIAL_HIGHLIGHTS;
  const visible = expanded ? job.highlights : job.highlights.slice(0, INITIAL_HIGHLIGHTS);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="border-b border-border/40 pb-8 last:border-0 last:pb-0"
    >
      <TerminalLine type="command">
        $ work --company="{job.company}"
      </TerminalLine>
      <div className="mt-3 space-y-1 pl-2">
        <TerminalLine type="output">
          <span className="font-medium text-accent">{job.role}</span>
        </TerminalLine>
        <TerminalLine type="output">
          {job.location} | {job.period}
        </TerminalLine>
        <TerminalLine type="output" className="mt-2 text-slate-500 dark:text-slate-500">
          {job.description}
        </TerminalLine>
        <ul className="mt-3 space-y-1" role="list">
          {visible.map((highlight, j) => (
            <motion.li
              key={j}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-2 text-slate-400"
            >
              <span className="text-accent/80">├─</span>
              <span>{highlight}</span>
            </motion.li>
          ))}
        </ul>
        <AnimatePresence>
          {hasMore && (
            <motion.button
              type="button"
              onClick={() => setExpanded(!expanded)}
              initial={false}
              animate={{ opacity: 1 }}
              className="mt-2 flex items-center gap-1 text-sm font-medium text-accent hover:text-accent/90"
            >
              {expanded ? "Show less" : `Show ${job.highlights.length - INITIAL_HIGHLIGHTS} more`}
              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                className="inline-block"
              >
                ▼
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-6 py-20">
      <SectionTransition>
      <div className="mx-auto max-w-4xl">
        <SectionHeader>Experience</SectionHeader>
        <TerminalWindow title="experience.sh">
          <div className="space-y-8 font-mono">
            {experience.map((job, i) => (
              <ExperienceCard key={i} job={job} index={i} />
            ))}
          </div>
        </TerminalWindow>
      </div>
      </SectionTransition>
    </section>
  );
}
