import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { EventInfo } from "@/components/EventInfo";
import { LetterByLetterText } from "@/components/AnimatedText";
import { invitationData } from "@/data/invitation";

export default function EventDetailsPage() {
  return (
    <PageTransition className="flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-8 text-center">
          <LetterByLetterText
            as="p"
            text={`${invitationData.brandTitle} – ${invitationData.tagline}`}
            isOpen
            delay={0.1}
            charDelay={0.025}
            className="font-serif text-xs font-semibold uppercase tracking-[0.28em] text-[#6d734b]"
          />
          <LetterByLetterText
            as="h1"
            text={invitationData.eventDetailsHeading}
            isOpen
            delay={0.65}
            charDelay={0.03}
            className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-[0.12em] text-[#4b562e]"
          />
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#D9AD51] to-transparent" />
        </div>

        <EventInfo content={invitationData} />

        <div className="mt-10 flex items-center justify-center gap-6">
          <Link
            href="/our-speakers"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-white px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#4b562e] shadow-xs transition-colors hover:bg-[#4b562e] hover:text-[#FFF9EC]"
          >
            <ArrowLeft className="h-4 w-4 text-[#D9AD51]" />
            PREVIOUS
          </Link>

          <Link
            href="/final-invitation"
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
