"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type AnimatedSectionProps = {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
};

const offsets = {
  up: { x: 0, y: 46 },
  left: { x: -46, y: 0 },
  right: { x: 46, y: 0 }
};

export default function AnimatedSection({
  children,
  className,
  direction = "up",
  delay = 0
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-90px" });
  const offset = offsets[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...offset }
      }
      transition={{ duration: 0.95, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
