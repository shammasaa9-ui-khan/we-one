import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { Footer } from "@/components/Footer";
import { LetterByLetterText } from "@/components/AnimatedText";
import { invitationData } from "@/data/invitation";

export default function FinalInvitationPage() {
  return (
    <PageTransition className="flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <section className="rounded-xl border border-[#D9AD51]/50 bg-white/85 px-5 py-6 text-center shadow-xs">
          <LetterByLetterText
            as="p"
            text={invitationData.finalInvitationLine1}
            isOpen
            delay={0.15}
            charDelay={0.028}
            className="font-serif italic text-lg sm:text-xl text-[#4b562e]"
          />
          <LetterByLetterText
            as="p"
            text={invitationData.finalInvitationLine2}
            isOpen
            delay={1.15}
            charDelay={0.022}
            className="mt-2 font-serif italic text-sm sm:text-base text-[#6d734b]"
          />

          <div className="mx-auto my-4 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#D9AD51] to-transparent" />

          <LetterByLetterText
            as="h1"
            text={invitationData.footerBrand}
            isOpen
            delay={2.65}
            charDelay={0.03}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#4b562e]"
          />
          <LetterByLetterText
            as="p"
            text={invitationData.socialHandle}
            isOpen
            delay={3.45}
            charDelay={0.025}
            className="mt-1.5 font-serif text-xs sm:text-sm tracking-[0.16em] text-[#6d734b]"
          />
        </section>

        <Footer content={invitationData} />

        <div className="flex items-center justify-center gap-6 pt-2">
          <Link
            href="/event-details"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-white px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#4b562e] shadow-xs transition-colors hover:bg-[#4b562e] hover:text-[#FFF9EC]"
          >
            <ArrowLeft className="h-4 w-4 text-[#D9AD51]" />
            PREVIOUS
          </Link>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-[#4b562e] px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF9EC] shadow-md transition-colors hover:bg-[#5c6340]"
          >
            CONTINUE
            <ArrowRight className="h-4 w-4 text-[#D9AD51]" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
