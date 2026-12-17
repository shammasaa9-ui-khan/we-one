"use client";

import { motion } from "framer-motion";
import { floralVariants } from "@/lib/animations";

interface FloralDecorationProps {
  isOpen: boolean;
}

export function FloralDecoration({ isOpen }: FloralDecorationProps) {
  return (
    <motion.div
      variants={floralVariants}
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      aria-hidden="true"
      className="pointer-events-none absolute inset-4 sm:inset-6 rounded-sm border border-[#c8a96a]/30"
    >
      <div className="absolute inset-1.5 rounded-sm border border-[#c8a96a]/15" />
    </motion.div>
  );
}
