"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import type { Speaker } from "@/types/invitation";
import { LetterByLetterText } from "./AnimatedText";

interface SpeakerCardProps {
  speaker: Speaker;
  index: number;
}

export function SpeakerCard({ speaker, index }: SpeakerCardProps) {
  const initials = speaker.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.75,
        delay: 0.15 + index * 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center rounded-xl border-2 border-[#D9AD51]/65 bg-white p-3 sm:p-4 md:p-5 text-center shadow-[0_14px_35px_-16px_rgba(75,86,46,0.2)] ring-1 ring-[#4b562e]/10"
    >
      <span className="mb-2.5 rounded-full border border-[#D9AD51]/60 bg-[#FFF9EC] px-2.5 py-0.5 font-serif text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6d734b]">
        <LetterByLetterText
          as="span"
          text={speaker.session}
          isOpen
          delay={0.2 + index * 0.25}
          charDelay={0.025}
        />
      </span>

      {/* Speaker Photograph Frame (uses original photo when provided; no fake photos) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.25 + index * 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mb-3 h-22 w-22 sm:h-32 sm:w-32 md:h-36 md:w-36 overflow-hidden rounded-full border-2 sm:border-3 border-[#D9AD51] bg-gradient-to-b from-[#FFF9EC] to-[#f5e7c8] shadow-inner flex items-center justify-center"
      >
        {speaker.photoUrl ? (
          <Image
            src={speaker.photoUrl}
            alt={speaker.name}
            fill
            sizes="(max-width: 640px) 176px, 208px"
            className={`object-cover ${speaker.photoPosition ?? "object-top"}`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-[#64133F]">
            <User className="h-12 w-12 text-[#98245D]/70 mb-1" />
            <span className="font-serif text-xl font-semibold tracking-[0.2em] text-[#64133F]">
              {initials}
            </span>
          </div>
        )}
      </motion.div>

      {/* Speaker Name */}
      <LetterByLetterText
        as="h2"
        text={speaker.name}
        isOpen
        delay={0.55 + index * 0.25}
        charDelay={0.025}
        className="font-serif text-sm sm:text-lg md:text-xl font-semibold tracking-[0.08em] text-[#4b562e]"
      />

      <div className="my-2 h-[1px] w-12 bg-gradient-to-r from-transparent via-[#D9AD51] to-transparent" />

      {/* Speaker Designation */}
      <LetterByLetterText
        as="p"
        text={speaker.role}
        isOpen
        delay={1.05 + index * 0.25}
        charDelay={0.02}
        className="font-serif text-xs sm:text-sm text-[#6d734b]"
      />
    </motion.article>
  );
}
