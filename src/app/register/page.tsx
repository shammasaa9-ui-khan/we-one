import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { LetterByLetterText } from "@/components/AnimatedText";

export default function RegisterPage() {
  return (
    <PageTransition className="flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <section className="rounded-xl border border-[#D9AD51]/50 bg-white/85 px-5 py-6 text-center shadow-xs">
          <LetterByLetterText
            as="h1"
            text="WE ONE 1.0 EVENT REGISTRATION"
            isOpen
            delay={0.15}
            charDelay={0.025}
            className="font-serif text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-[#4b562e]"
          />

          <div className="mx-auto mt-4 relative h-36 w-36 overflow-hidden rounded-lg border border-[#D9AD51]/50 bg-white p-1.5 shadow-inner">
            <Image
              src="/images/decorations/register-qr-v2.webp"
              alt="WE ONE 1.0 Event Registration QR Code"
              fill
              sizes="144px"
              className="object-contain p-1"
            />
          </div>

          <a
            href="https://forms.gle/kDz3HDqRPCKy7Uv27"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-[#4b562e] px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF9EC] shadow-sm transition-colors hover:bg-[#5c6340]"
          >
            REGISTER NOW
            <ExternalLink className="h-3.5 w-3.5 text-[#D9AD51]" />
          </a>
        </section>

        <div className="flex justify-center pt-2">
          <Link
            href="/final-invitation"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-white px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#4b562e] shadow-xs transition-colors hover:bg-[#4b562e] hover:text-[#FFF9EC]"
          >
            <ArrowLeft className="h-4 w-4 text-[#D9AD51]" />
            PREVIOUS
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
