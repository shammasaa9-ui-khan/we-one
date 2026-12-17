"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import type { InvitationContent } from "@/types/invitation";
import { LetterByLetterText } from "./AnimatedText";

interface EventInfoProps {
  content: InvitationContent;
}

export function EventInfo({ content }: EventInfoProps) {
  return (
    <div className="w-full space-y-6">
      {/* Date & Time */}
      <div className="grid grid-cols-2 divide-x divide-[#D9AD51]/40 border-y border-[#D9AD51]/40 py-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center px-2 text-center"
        >
          <div className="mb-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#D9AD51]/55 bg-white/80 shadow-xs">
            <Calendar className="h-3.5 w-3.5 text-[#D9AD51]" />
          </div>
          <LetterByLetterText
            as="p"
            text="DATE"
            isOpen
            delay={1.25}
            charDelay={0.03}
            className="font-serif text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6d734b]"
          />
          <LetterByLetterText
            as="p"
            text={content.date}
            isOpen
            delay={1.4}
            charDelay={0.025}
            className="mt-1 font-serif text-sm sm:text-base font-semibold leading-snug text-[#4b562e]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center px-2 text-center"
        >
          <div className="mb-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#D9AD51]/55 bg-white/80 shadow-xs">
            <Clock className="h-3.5 w-3.5 text-[#D9AD51]" />
          </div>
          <LetterByLetterText
            as="p"
            text="TIME"
            isOpen
            delay={1.4}
            charDelay={0.03}
            className="font-serif text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6d734b]"
          />
          <LetterByLetterText
            as="p"
            text={content.time}
            isOpen
            delay={1.55}
            charDelay={0.025}
            className="mt-1 font-serif text-sm sm:text-base font-semibold leading-snug text-[#4b562e]"
          />
        </motion.div>
      </div>

      {/* Venue Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center rounded-xl border-2 border-[#D9AD51]/70 bg-white p-4 sm:p-5 text-center shadow-[0_18px_45px_-18px_rgba(75,86,46,0.18)]"
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D9AD51]/60 bg-[#FFF9EC]">
          <MapPin className="h-5 w-5 text-[#4b562e]" />
        </div>
        <LetterByLetterText
          as="p"
          text="VENUE"
          isOpen
          delay={2.2}
          charDelay={0.03}
          className="font-serif text-xs font-semibold uppercase tracking-[0.22em] text-[#6d734b]"
        />
        <LetterByLetterText
          as="h2"
          text={content.venue}
          isOpen
          delay={2.45}
          charDelay={0.03}
          className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] text-[#4b562e]"
        />
        <LetterByLetterText
          as="p"
          text={content.address}
          isOpen
          delay={2.9}
          charDelay={0.018}
          className="mt-2 max-w-md font-serif text-sm sm:text-base leading-relaxed text-[#5c6340]"
        />

        <a
          href={content.mapsQuery}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-[#4b562e] px-5 py-2 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF9EC] shadow-sm transition-colors hover:bg-[#5c6340]"
        >
          <Navigation className="h-4 w-4 text-[#D9AD51]" />
          Open in Google Maps
        </a>
      </motion.div>
    </div>
  );
}
