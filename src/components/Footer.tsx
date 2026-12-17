"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { InvitationContent } from "@/types/invitation";
import { LogoReveal } from "./LogoReveal";
import { LetterByLetterText } from "./AnimatedText";

interface FooterProps {
  content: InvitationContent;
}

export function Footer({ content }: FooterProps) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 4.2, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-xl border border-[#D9AD51]/50 bg-white/85 px-5 py-6 text-center shadow-xs"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4">
        <LogoReveal
          brandTitle={content.brandTitle}
          tagline={content.tagline}
          animateOnMount
          size="sm"
        />

        <LetterByLetterText
          as="p"
          text={content.socialHandle}
          isOpen
          delay={4.5}
          charDelay={0.025}
          className="font-serif text-xs tracking-[0.2em] text-[#4b562e]"
        />

        <div className="flex items-center justify-center gap-4">
          <a
            href={content.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram weoneindiaofficial"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51]/60 bg-white px-4 py-2 font-serif text-xs tracking-[0.14em] text-[#4b562e] shadow-xs transition-colors hover:bg-[#4b562e] hover:text-[#FFF9EC]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#D9AD51]" />
            Instagram
          </a>
          <a
            href={content.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook weoneindiaofficial"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51]/60 bg-white px-4 py-2 font-serif text-xs tracking-[0.14em] text-[#4b562e] shadow-xs transition-colors hover:bg-[#4b562e] hover:text-[#FFF9EC]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#D9AD51]" />
            Facebook
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
