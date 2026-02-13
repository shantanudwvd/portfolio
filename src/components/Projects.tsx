"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { SectionTransition } from "./SectionTransition";
import { TerminalWindow, TerminalLine } from "./TerminalWindow";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section-projects relative scroll-mt-20 px-6 py-24">
      <SectionTransition>
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <SectionHeader>Projects</SectionHeader>
          <p className="mt-3 max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Selected work—APIs, AI tools, and full-stack applications.
          </p>
        </div>
        <TerminalWindow title="projects.sh">
          <div className="space-y-8 font-mono">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                whileHover={{ x: 4 }}
                className="group border-b border-border/50 pb-8 last:border-0 last:pb-0"
              >
                <TerminalLine type="command">
                  $ cat {project.name.toLowerCase().replace(/\s+/g, "-")}.md
                </TerminalLine>
                <div className="mt-3 space-y-1 pl-2">
                  <TerminalLine type="output">
                    <span className="font-medium text-accent">
                      {project.name}
                    </span>
                  </TerminalLine>
                  <TerminalLine type="output">{project.description}</TerminalLine>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="cursor-default rounded-md bg-surface-elevated px-2 py-0.5 text-xs transition-colors hover:bg-accent/20"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  <ul className="mt-3 space-y-1" role="list">
                    {project.highlights.map((highlight, j) => (
                      <li key={j} className="flex gap-2 text-slate-600 dark:text-slate-400">
                        <span className="text-accent/80">├─</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex gap-3">
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className="text-sm font-medium text-accent transition-colors hover:text-accent/90"
                      >
                        Live Demo →
                      </motion.a>
                    )}
                    <motion.a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      className="text-sm font-medium text-accent transition-colors hover:text-accent/90"
                    >
                      GitHub →
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </TerminalWindow>
      </div>
      </SectionTransition>
    </section>
  );
}
