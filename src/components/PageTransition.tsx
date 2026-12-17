"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({
  children,
  className = "",
}: PageTransitionProps) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex-1 w-full overflow-x-hidden bg-[#FFF9EC] text-[#64133F] ${className}`}
    >
      <Image
        src="/images/invitation/card-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none select-none object-cover object-center opacity-85"
      />
      <div className="relative z-10 w-full">{children}</div>
    </motion.main>
  );
}
