"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";

export function QrRegisterModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => clearTimeout(hideTimer);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 backdrop-blur-xs"
          onClick={() => setIsVisible(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[280px] flex-col items-center rounded-2xl border-2 border-[#D9AD51] bg-[#FFF9EC] p-6 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              aria-label="Close QR Code"
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#D9AD51]/60 bg-white text-[#4b562e] transition-colors hover:bg-[#4b562e] hover:text-[#FFF9EC] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mt-2 h-44 w-44 overflow-hidden rounded-lg border border-[#D9AD51]/50 bg-white p-2 shadow-inner">
              <Image
                src="/images/decorations/register-qr-v2.webp"
                alt="Scan Here to Register Now QR Code"
                fill
                sizes="176px"
                className="object-contain p-1.5"
              />
            </div>

            <p className="mt-4 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#4b562e]">
              SCAN HERE TO REGISTER NOW
            </p>

            <a
              href="https://forms.gle/kDz3HDqRPCKy7Uv27"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-[#4b562e] px-5 py-2 font-serif text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFF9EC] shadow-sm transition-colors hover:bg-[#5c6340]"
            >
              REGISTER NOW
              <ExternalLink className="h-3.5 w-3.5 text-[#D9AD51]" />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
