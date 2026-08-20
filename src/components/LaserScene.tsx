"use client";

import { motion, type Variants } from "framer-motion";

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1, ease: [0.65, 0, 0.35, 1], delay: i * 0.1 },
      opacity: { duration: 0.25, delay: i * 0.1 },
    },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, delay: 1.5 + i * 0.08 },
  }),
};

/**
 * Original illustration in a laser-cut papercut style: every stroke is a
 * cutline that "draws" itself in, as if the panel were being cut live.
 */
export function LaserScene({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 400 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      {/* moon */}
      <motion.path
        custom={0}
        variants={draw}
        d="M92 32c-15 3-26 16-26 32 0 18 14 32 32 32 11 0 21-5 27-14-4 2-8 3-13 3-18 0-32-14-32-32 0-8 4-15 12-21z"
      />

      {/* swirl flourish beside the moon */}
      <motion.path
        custom={0.6}
        variants={draw}
        d="M130 44c13-5 27 0 29 11 2 8-4 15-13 15-6 0-11-4-10-9 1-4 5-6 9-4"
      />

      {/* stars */}
      {[
        { x: 44, y: 24, s: 6 },
        { x: 205, y: 30, s: 8 },
        { x: 300, y: 46, s: 6 },
        { x: 355, y: 22, s: 5 },
      ].map((star, i) => (
        <motion.path
          key={`${star.x}-${star.y}`}
          custom={0.9 + i * 0.12}
          variants={draw}
          d={`M${star.x} ${star.y - star.s}v${star.s * 2}M${star.x - star.s} ${star.y}h${star.s * 2}`}
        />
      ))}

      {/* ridge line the animals sit on */}
      <motion.path custom={1.4} variants={draw} d="M18 210h364" />

      {/* gable house */}
      <motion.path custom={1.55} variants={draw} d="M32 210v-38l32-28 32 28v38" />
      <motion.path custom={1.7} variants={draw} d="M55 210v-18h18v18" />

      {/* rose bush by the house */}
      <motion.g custom={1.7} variants={draw}>
        <path d="M118 210v-16" />
        <path d="M118 198c-6-2-10-8-8-14M118 198c6-2 10-8 8-14" />
      </motion.g>
      <motion.circle custom={0} variants={fadeIn} cx="112" cy="180" r="7" fill="currentColor" stroke="none" />
      <motion.circle custom={1} variants={fadeIn} cx="126" cy="182" r="6" fill="currentColor" stroke="none" />
      <motion.circle custom={2} variants={fadeIn} cx="119" cy="170" r="5.5" fill="currentColor" stroke="none" />

      {/* fox peeking over the ridge, tail curling toward the chimney */}
      <motion.g custom={1.85} variants={draw} transform="translate(170,165)">
        <path d="M32 12l7 10 13-8-4 15c2 5 2 9 0 13-3 6-10 10-16 10s-13-4-16-10c-2-4-2-8 0-13l-4-15 13 8z" />
        <path d="M29 41c1.6 1.4 4.4 1.4 6 0" />
      </motion.g>
      <motion.circle custom={3} variants={fadeIn} cx="196" cy="199" r="1.8" fill="currentColor" stroke="none" />
      <motion.circle custom={4} variants={fadeIn} cx="208" cy="199" r="1.8" fill="currentColor" stroke="none" />
      <motion.path
        custom={2}
        variants={draw}
        d="M228 210c12 2 22-1 27-8-2 5 1 10 7 11"
      />

      {/* chimney with the owl */}
      <motion.path custom={2} variants={draw} d="M318 210v-56h28v56" />
      <motion.path custom={2.1} variants={draw} d="M318 176h28M318 193h28" />
      <motion.g custom={2.2} variants={draw}>
        <path d="M332 108c13 0 20 9 20 22 0 14-8 24-20 24s-20-10-20-24c0-13 7-22 20-22z" />
        <path d="M325 113l-4-7M339 113l4-7" />
        <path d="M330 141l2 3 2-3" />
      </motion.g>
      <motion.circle custom={5} variants={fadeIn} cx="326" cy="127" r="1.8" fill="currentColor" stroke="none" />
      <motion.circle custom={6} variants={fadeIn} cx="338" cy="127" r="1.8" fill="currentColor" stroke="none" />
    </motion.svg>
  );
}
