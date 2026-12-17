import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { Footer } from "@/components/Footer";
import { invitationData } from "@/data/invitation";

export default function ConnectPage() {
  return (
    <PageTransition className="flex flex-col items-center justify-center px-4 py-10 sm:py-14">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <Footer content={invitationData} />

        <div className="mt-6 flex justify-center">
          <Link
            href="/final-invitation"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9AD51] bg-white px-6 py-2.5 font-serif text-xs font-semibold uppercase tracking-[0.18em] text-[#64133F] shadow-xs transition-colors hover:bg-[#64133F] hover:text-[#FFF9EC]"
          >
            <ArrowLeft className="h-4 w-4 text-[#D9AD51]" />
            PREVIOUS
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
