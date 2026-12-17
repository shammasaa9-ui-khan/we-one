"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  showBackground?: boolean;
}

export function PageTransition({
  children,
  className = "",
  showBackground = true,
}: PageTransitionProps) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex-1 w-full overflow-x-hidden bg-[#FFF9EC] text-[#4b562e] ${className}`}
    >
      {showBackground && (
        <>
          <Image
            src="/images/invitation/card-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            aria-hidden="true"
            className="pointer-events-none select-none object-cover object-center opacity-85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-6 z-0 rounded-sm border border-[#c8a96a]/30"
          >
            <div className="absolute inset-1.5 rounded-sm border border-[#c8a96a]/15" />
          </div>
        </>
      )}
      {/* Soft luminous flash overlay on page transition */}
      <motion.div
        initial={{ opacity: 0.55 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-[#FFF9EC]"
      />
      <div className="relative z-10 w-full">{children}</div>
    </motion.main>
  );
}
