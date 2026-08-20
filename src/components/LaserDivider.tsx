"use client";

import { motion } from "framer-motion";

/** A single hand-cut looking wavy line that "draws" itself in on scroll — the laser motif. */
export function LaserDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full ${className}`} aria-hidden>
      <svg
        viewBox="0 0 1200 40"
        className="w-full h-auto text-amber/70"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 20c50-16 100-16 150 0s100 16 150 0 100-16 150 0 100 16 150 0 100-16 150 0 100 16 150 0 100-16 150 0 100 16 150 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </div>
  );
}
