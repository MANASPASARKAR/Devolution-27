import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export default function SpeakerSessionNotFound() {
  return (
    <div className="flex min-h-[82vh] items-center justify-center bg-[#090909] px-5 py-20 text-[#F3F2EE]">
      <div className="max-w-md space-y-5 text-center">
        <p className="font-mono text-[12px] tracking-[0.08em] text-[#4384F3]">
          404 · ENTRY NOT FOUND
        </p>
        <h1 className="text-[32px] font-medium leading-tight tracking-[-0.03em]">
          Speaker or session not found.
        </h1>
        <p className="text-[15px] leading-6 text-[rgba(243,242,238,0.64)]">
          This provisional profile or session slug doesn&apos;t exist. Browse the
          full Speakers &amp; Sessions directory instead.
        </p>
        <div className="pt-2">
          <Link
            href={SITE_CONFIG.routes.speakerSession}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#F3F2EE] px-5 text-[14px] font-medium text-[#090909] hover:bg-[rgba(243,242,238,0.88)]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to Speakers &amp; Sessions</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
