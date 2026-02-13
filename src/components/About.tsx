"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { SectionTransition } from "./SectionTransition";
import { TerminalWindow, TerminalLine } from "./TerminalWindow";
import { about } from "@/data/portfolio";

function CopyableEducation({
  education,
}: {
  education: (typeof about)["education"];
}) {
  const [copied, setCopied] = useState(false);
  const text = `${education.degree} | ${education.university} | ${education.year} | CGPA: ${education.cgpa}`;
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <motion.div
      className="group/copy mt-1 pl-2"
      onClick={copy}
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="flex cursor-pointer items-start justify-between gap-2">
        <TerminalLine type="output" className="!mt-0">
          <span className="text-accent">{education.degree}</span>
          <br />
          {education.university} | {education.year} | CGPA: {education.cgpa}
        </TerminalLine>
        <span className="shrink-0 text-[10px] text-accent opacity-0 transition-opacity group-hover/copy:opacity-100">
          {copied ? "Copied!" : "copy"}
        </span>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-20">
      <SectionTransition>
      <div className="mx-auto max-w-4xl">
        <SectionHeader>About Me</SectionHeader>
        <TerminalWindow title="about.sh">
          <div className="space-y-6 font-mono">
            <TerminalLine type="prompt">
              shantanu@portfolio:~$ about
            </TerminalLine>
            <TerminalLine type="output">
              <p className="leading-relaxed">
                Senior Software Engineer specializing in{" "}
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  className="cursor-default text-accent"
                >
                  scalable backend systems
                </motion.span>
                ,{" "}
                <motion.span
                  whileHover={{ scale: 1.02 }}
                  className="cursor-default text-accent"
                >
                  AI automation
                </motion.span>
                , cloud
                platforms, and privacy-first distributed architectures.
                Passionate about building systems that are resilient,
                observable, and easy for teams to work with.
              </p>
            </TerminalLine>
            <div className="pt-2">
              <TerminalLine type="command">$ cat education.txt</TerminalLine>
              <CopyableEducation education={about.education} />
            </div>
            <div className="pt-2">
              <TerminalLine type="command">$ ls highlights/</TerminalLine>
              <ul className="mt-2 space-y-1 pl-2" role="list">
                {about.highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    whileHover={{ x: 4 }}
                    className="cursor-default text-slate-400 transition-colors hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    <span className="text-accent">&gt;</span> {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </TerminalWindow>
      </div>
      </SectionTransition>
    </section>
  );
}
