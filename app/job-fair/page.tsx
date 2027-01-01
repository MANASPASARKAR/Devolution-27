import { JobFairHero } from "@/components/job-fair/JobFairHero";
import { JobFairSubnav } from "@/components/job-fair/JobFairSubnav";
import { JobFairIntro } from "@/components/job-fair/JobFairIntro";
import { JobFairInteractiveSections } from "@/components/job-fair/JobFairExperienceClient";
import { ParticipantPrep } from "@/components/job-fair/ParticipantPrep";
import { JobFairFaq } from "@/components/job-fair/JobFairFaq";
import { JobFairFinalCta } from "@/components/job-fair/JobFairFinalCta";

/**
 * Job Fair route (`/job-fair`) — Day 2 informational experience.
 * Reads no dynamic route params or searchParams, prerendering as an instant static shell.
 */
export default function JobFairPage() {
  return (
    <div className="jf-root">
      <JobFairHero />
      <JobFairSubnav />
      <JobFairIntro />
      <JobFairInteractiveSections />
      <ParticipantPrep />
      <JobFairFaq />
      <JobFairFinalCta />
    </div>
  );
}
