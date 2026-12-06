"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/** Thin brass progress line pinned under the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const reduce = useReducedMotion();

  if (reduce) return null;

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
