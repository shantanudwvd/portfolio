"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-16 pb-16 overflow-hidden">
      <div className="hero-gradient-pulse absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(251,191,36,0.15),transparent)]" />
      <div className="hero-gradient-pulse absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_40%_at_80%_50%,rgba(251,191,36,0.06),transparent)]" />
      <div className="hero-grid absolute inset-0 -z-20 opacity-[0.03]" />
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-2xl font-mono"
      >
        {/* Terminal-style header */}
        <motion.div
          variants={item}
          className="mb-6 flex items-center justify-between gap-2 rounded-t-lg border border-b-0 border-border bg-surface-elevated px-4 py-2"
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent-yellow/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
            </div>
            <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
              shantanu@portfolio — -zsh
            </span>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            connected
          </span>
        </motion.div>

        {/* Terminal content */}
        <motion.div
          variants={item}
          className="hero-terminal-box rounded-b-lg border border-t-0 border-border bg-surface px-6 py-8 shadow-sm ring-1 ring-border/30 dark:border-border/50 dark:ring-accent/5"
        >
          <div className="mb-6 flex items-center gap-4">
            <motion.div
              variants={item}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="relative shrink-0"
            >
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={80}
                height={80}
                className="rounded-lg border border-accent/40"
                priority
              />
            </motion.div>
            <div>
              <p className="text-sm text-accent">
                shantanu@portfolio:~$ whoami
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-slate-50">
                {profile.name}
              </p>
            </div>
          </div>

          <motion.div variants={item} className="space-y-1">
            <p className="text-sm text-accent">
              $ cat title.txt
            </p>
            <p className="text-lg font-medium text-accent">
              {profile.title}
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-4 space-y-1">
            <p className="text-sm text-accent">
              $ cat bio.txt
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              {profile.tagline}
            </p>
            <span className="inline-block h-4 w-0.5 animate-pulse bg-accent" aria-hidden />
          </motion.div>

          <motion.div variants={item} className="mt-8 space-y-2">
            <p className="text-sm text-accent">
              $ ls links/
            </p>
            <div className="flex flex-wrap gap-3">
              <motion.a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded border border-border bg-surface-elevated px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                github
              </motion.a>
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded border border-border bg-surface-elevated px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
                linkedin
              </motion.a>
              <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-accent/50 bg-accent/20 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/30"
                >
                  <DownloadIcon className="h-4 w-4" />
                  resume.pdf
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        aria-label="Scroll to about"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="block font-mono text-xs text-slate-500 dark:text-slate-400"
        >
          $ scroll down
        </motion.span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-1 block"
        >
          <svg
            className="mx-auto h-6 w-6 text-slate-500 dark:text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.span>
      </motion.a>
    </section>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  );
}
