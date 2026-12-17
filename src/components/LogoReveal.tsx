"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { logoRevealVariants } from "@/lib/animations";

interface LogoRevealProps {
  brandTitle: string;
  tagline: string;
  animateOnMount?: boolean;
  isOpen?: boolean;
  size?: "sm" | "md";
}

export function LogoReveal({
  brandTitle,
  tagline,
  animateOnMount = false,
  isOpen = true,
  size = "md",
}: LogoRevealProps) {
  const isSmall = size === "sm";

  return (
    <motion.div
      variants={logoRevealVariants}
      initial="hidden"
      animate={animateOnMount || isOpen ? "visible" : "hidden"}
      className="flex flex-col items-center text-center"
    >
      <div
        className={`relative overflow-hidden ${
          isSmall ? "h-20 w-20" : "h-24 w-24 sm:h-28 sm:w-28"
        }`}
      >
        <Image
          src="/images/logo/we-one-logo.webp"
          alt={`${brandTitle} – ${tagline}`}
          fill
          priority
          sizes={isSmall ? "80px" : "112px"}
          className="object-contain mix-blend-multiply select-none pointer-events-none"
        />
      </div>
    </motion.div>
  );
}
