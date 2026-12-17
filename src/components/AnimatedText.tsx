"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { textContainerVariants, textItemVariants } from "@/lib/animations";

interface AnimatedTextGroupProps {
  children: ReactNode;
  isOpen: boolean;
  className?: string;
}

export function AnimatedTextGroup({
  children,
  isOpen,
  className = "",
}: AnimatedTextGroupProps) {
  return (
    <motion.div
      variants={textContainerVariants}
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedTextItemProps {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "p" | "div" | "span";
}

export function AnimatedTextItem({
  children,
  className = "",
  as = "p",
}: AnimatedTextItemProps) {
  const Component = motion[as];

  return (
    <Component variants={textItemVariants} className={className}>
      {children}
    </Component>
  );
}

interface LetterByLetterTextProps {
  text: string;
  isOpen: boolean;
  delay?: number;
  charDelay?: number;
  className?: string;
  as?: "h1" | "h2" | "p" | "div" | "span";
}

export function LetterByLetterText({
  text,
  isOpen,
  delay = 0,
  charDelay = 0.03,
  className = "",
  as = "p",
}: LetterByLetterTextProps) {
  const Component = motion[as];

  return (
    <Component
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: charDelay,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {text.split("").map((char, idx) => (
        <motion.span
          key={`${idx}-${char}`}
          variants={{
            hidden: { opacity: 0, y: 3 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.18, ease: "easeOut" },
            },
          }}
        >
          {char}
        </motion.span>
      ))}
    </Component>
  );
}
