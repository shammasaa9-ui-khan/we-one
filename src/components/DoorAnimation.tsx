"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { InvitationContent } from "@/types/invitation";
import { leftDoorVariants, rightDoorVariants } from "@/lib/animations";
import { useDoorAnimation } from "@/hooks/useDoorAnimation";
import { InvitationCard } from "./InvitationCard";

interface DoorAnimationProps {
  content: InvitationContent;
}

export function DoorAnimation({ content }: DoorAnimationProps) {
  const { isOpen, openDoors, closeDoors } = useDoorAnimation();

  return (
    <div className="relative flex items-center justify-center h-dvh w-full overflow-hidden">
      {/* Full-frame vertical invitation matching the 9:16 reference */}
      <div
        className="relative h-dvh w-full sm:h-[82dvh] sm:max-h-[820px] sm:w-auto sm:aspect-[9/16] sm:max-w-[94vw] overflow-hidden bg-[#fcfaf5] shadow-[0_25px_70px_-15px_rgba(48,56,28,0.45)]"
        style={{ perspective: "1800px" }}
      >
        {/* Inner Invitation Card revealed behind the doors */}
        <InvitationCard content={content} isOpen={isOpen} />

        {/* Double Doors Container */}
        <div
          className={`absolute inset-0 z-20 flex ${isOpen ? "pointer-events-none" : "cursor-pointer"
            }`}
          style={{ transformStyle: "preserve-3d" }}
          onClick={!isOpen ? openDoors : undefined}
          role={!isOpen ? "button" : undefined}
          tabIndex={!isOpen ? 0 : undefined}
          aria-label={!isOpen ? content.openPrompt : undefined}
          onKeyDown={
            !isOpen
              ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openDoors();
                }
              }
              : undefined
          }
        >
          {/* Left Door */}
          <motion.div
            variants={leftDoorVariants}
            initial="closed"
            animate={isOpen ? "open" : "closed"}
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
            className="relative h-full w-1/2 overflow-hidden shadow-[4px_0_24px_rgba(0,0,0,0.35)]"
          >
            <div className="relative h-full w-[200%]">
              <Image
                src={content.assets.doorImage}
                alt="Left carved olive invitation door"
                fill
                priority
                sizes="(max-width: 640px) 100vw, 430px"
                className="object-fill select-none pointer-events-none"
              />
            </div>
            {/* Center seam highlight */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-black/20 via-[#d4b872]/40 to-black/30" />
          </motion.div>

          {/* Right Door */}
          <motion.div
            variants={rightDoorVariants}
            initial="closed"
            animate={isOpen ? "open" : "closed"}
            style={{
              transformOrigin: "right center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
            className="relative h-full w-1/2 overflow-hidden shadow-[-4px_0_24px_rgba(0,0,0,0.35)]"
          >
            <div className="relative h-full w-[200%] -translate-x-1/2">
              <Image
                src={content.assets.doorImage}
                alt="Right carved olive invitation door"
                fill
                priority
                sizes="(max-width: 640px) 100vw, 430px"
                className="object-fill select-none pointer-events-none"
              />
            </div>
            {/* Center seam highlight */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-black/20 via-[#d4b872]/40 to-black/30" />
          </motion.div>
        </div>
      </div>

      {/* Close / Replay Door Control */}
      <AnimatePresence>
        {isOpen && (
          <motion.a
            href="https://seabrand.in"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="absolute bottom-12 z-30 inline-flex items-center gap-2 rounded-full border border-[#c8a96a]/40 bg-[#fcfaf5]/90 px-4 py-1.5 font-serif text-xs uppercase tracking-[0.18em] text-[#5c6340] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#f3ede0] hover:text-[#3f4628] cursor-pointer"
          >
            <Image
              src="/images/logo/seabrand-icon.webp"
              alt={content.closePrompt}
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            {content.closePrompt}
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
