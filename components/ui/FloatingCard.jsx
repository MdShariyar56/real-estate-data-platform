"use client";
import { motion, useReducedMotion } from "framer-motion";

// A card that gently floats up and down. Stays still if the user prefers reduced motion.
export default function FloatingCard({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}
