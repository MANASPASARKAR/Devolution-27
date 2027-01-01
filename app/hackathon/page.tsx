import { hackathonConfig } from "@/config/hackathon";
import { FaqAccordion } from "@/components/hackathon/FaqAccordion";
import { HackathonTracksAndProblems } from "@/components/hackathon/HackathonExperienceClient";
import { HackathonFinalCta } from "@/components/hackathon/HackathonFinalCta";
import { HackathonHero } from "@/components/hackathon/HackathonHero";
import { HackathonIntro } from "@/components/hackathon/HackathonIntro";
import { HackathonJudging } from "@/components/hackathon/HackathonJudging";
import { HackathonPrizes } from "@/components/hackathon/HackathonPrizes";
import { HackathonRules } from "@/components/hackathon/HackathonRules";
import { HackathonSubnav } from "@/components/hackathon/HackathonSubnav";
import { HackathonTimeline } from "@/components/hackathon/HackathonTimeline";

export default function HackathonPage() {
  const { faqSection, faqs } = hackathonConfig;

  return (
    <div className="bg-[#090909] text-[#F3F2EE]">
      {/* Signature Blueprint Hero */}
      <HackathonHero />

      {/* Sticky Hackathon Section Navigation */}
      <HackathonSubnav />

      {/* 01. Introduction & Theme */}
      <HackathonIntro />

      {/* 02. Interactive Tracks & 03. Cross-Linked Problem Statements */}
      <HackathonTracksAndProblems />

      {/* 04. Oversized Numeric Prizes & Rewards */}
      <HackathonPrizes />

      {/* 05. Expandable Rules & Eligibility Handbook */}
      <HackathonRules />

      {/* 06. Elapsed-Time Sprint Ruler Timeline */}
      <HackathonTimeline />

      {/* 07. Interactive Judging Criteria Scorecard */}
      <HackathonJudging />

      {/* 08. Keyboard-Accessible FAQ */}
      <section
        id="faq"
        aria-labelledby="hackathon-faq-heading"
        className="hk-section-anchor border-b border-[rgba(243,242,238,0.14)] bg-[#111111] py-16 md:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-[13px] tracking-[0.02em] text-[rgba(243,242,238,0.62)]">
                <span className="tabular-nums font-mono text-[#F3F2EE]">
                  {faqSection.chapterIndex}
                </span>
                <span
                  aria-hidden="true"
                  className="h-[1px] w-6 bg-[rgba(243,242,238,0.24)]"
                />
                <span>{faqSection.eyebrow}</span>
              </div>
              <h2
                id="hackathon-faq-heading"
                className="mt-4 text-[clamp(1.85rem,3.4vw,2.45rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3F2EE]"
              >
                {faqSection.heading}
              </h2>
              <p className="mt-3 max-w-[38ch] text-[15px] leading-6 text-[rgba(243,242,238,0.62)]">
                {faqSection.description}
              </p>
              <p className="mt-6 font-mono text-[11px] tracking-[0.04em] text-[rgba(243,242,238,0.46)]">
                TIP: USE ↑ / ↓ ARROW KEYS TO NAVIGATE QUESTIONS
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* Final Registration CTA Bookend */}
      <HackathonFinalCta />
    </div>
  );
}
