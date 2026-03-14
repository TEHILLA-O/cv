"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionFadeInProps {
  id?: string;
  className?: string;
  children: ReactNode;
  delay?: number;
}

export function SectionFadeIn({ id, className, children, delay = 0 }: SectionFadeInProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
}
