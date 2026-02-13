"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { SectionTransition } from "./SectionTransition";
import { TerminalWindow, TerminalLine } from "./TerminalWindow";
import { skills } from "@/data/portfolio";

const skillCategories = [
  { title: "Languages", items: skills.languages },
  { title: "Frontend", items: skills.frontend },
  { title: "Backend", items: skills.backend },
  { title: "Databases", items: skills.databases },
  { title: "AI & ML", items: skills.ai },
  { title: "Cloud & DevOps", items: skills.cloud },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-6 py-20">
      <SectionTransition>
      <div className="mx-auto max-w-4xl">
        <SectionHeader>Technical Skills</SectionHeader>
        <TerminalWindow title="skills.sh">
          <div className="space-y-6 font-mono">
            <TerminalLine type="prompt">
              shantanu@portfolio:~$ skills
            </TerminalLine>
            <TerminalLine type="command">$ cat skills.json</TerminalLine>
            <div className="mt-3 space-y-4 pl-2">
              {skillCategories.map((category, catIndex) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.05 }}
                >
                  <TerminalLine type="output">
                    <span className="font-medium text-accent">
                      {category.title}
                    </span>
                  </TerminalLine>
                  <div className="mt-1 flex flex-wrap gap-2 pl-4">
                    {category.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="cursor-default rounded-lg bg-surface-elevated px-2 py-1 text-sm transition-colors hover:bg-accent/25 hover:text-foreground"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </TerminalWindow>
      </div>
      </SectionTransition>
    </section>
  );
}
