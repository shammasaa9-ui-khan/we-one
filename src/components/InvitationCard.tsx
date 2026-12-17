"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { InvitationContent } from "@/types/invitation";
import { cardRevealVariants } from "@/lib/animations";
import { LetterByLetterText } from "./AnimatedText";
import { FloralDecoration } from "./FloralDecoration";
import { LogoReveal } from "./LogoReveal";

interface InvitationCardProps {
  content: InvitationContent;
  isOpen: boolean;
}

export function InvitationCard({ content, isOpen }: InvitationCardProps) {
  return (
    <motion.section
      aria-label="Grand Invitation Card"
      variants={cardRevealVariants}
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      className="relative h-full w-full overflow-hidden bg-[#FFF9EC] shadow-inner"
    >
      <Image
        src={content.assets.cardBackgroundImage}
        alt="Ornamental invitation background"
        fill
        priority
        sizes="(max-width: 640px) 100vw, 440px"
        className="object-cover object-center select-none pointer-events-none opacity-85"
      />

      <FloralDecoration isOpen={isOpen} />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 py-8 text-center text-[#64133F]">
        <LogoReveal
          brandTitle={content.brandTitle}
          tagline={content.tagline}
          isOpen={isOpen}
        />

        <div className="mt-4 flex w-full max-w-[320px] flex-col items-center space-y-3">
          <LetterByLetterText
            as="p"
            text={content.heading}
            isOpen={isOpen}
            delay={0.75}
            charDelay={0.035}
            className="font-serif text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#6d734b]"
          />

          <LetterByLetterText
            as="h1"
            text={content.subheading}
            isOpen={isOpen}
            delay={1.65}
            charDelay={0.025}
            className="font-serif text-base sm:text-lg font-semibold leading-snug tracking-[0.06em] text-[#4b562e]"
          />

          <LetterByLetterText
            as="p"
            text="An inspiring gathering dedicated to personal growth, positive"
            isOpen={isOpen}
            delay={3.15}
            charDelay={0.022}
            className="font-serif text-xs sm:text-sm leading-relaxed text-[#5c6340] px-1"
          />

          <LetterByLetterText
            as="p"
            text="thinking, women's empowerment and social responsibility."
            isOpen={isOpen}
            delay={4.65}
            charDelay={0.022}
            className="font-serif text-xs sm:text-sm leading-relaxed text-[#5c6340] px-1 -mt-2"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 6.0 }}
            className="pt-3"
          >
            <Link
              href="/our-speakers"
              className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-[#4b562e] px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.2em] text-[#FFF9EC] shadow-md transition-colors hover:bg-[#5c6340]"
            >
              CONTINUE
              <ArrowRight className="h-3.5 w-3.5 text-[#D9AD51]" />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
