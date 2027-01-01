"use client";

import { useState } from "react";
import { JOB_FAIR_CONFIG } from "@/config/job-fair";
import { CompanyDirectory } from "./CompanyDirectory";
import { JobFairSchedule } from "./JobFairSchedule";
import { VenueBoothDirectory } from "./VenueBoothDirectory";

/**
 * Lightweight client coordinator linking Company Directory "View booth" actions
 * directly to the interactive SVG booth floor schematic.
 */
export function JobFairInteractiveSections() {
  const [selectedBoothId, setSelectedBoothId] = useState<string>(
    JOB_FAIR_CONFIG.booths[0]?.id ?? "A-01",
  );

  const handleLocateBooth = (boothId: string) => {
    setSelectedBoothId(boothId);
    window.requestAnimationFrame(() => {
      document
        .getElementById("booths")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
      <CompanyDirectory onLocateBooth={handleLocateBooth} />
      <JobFairSchedule />
      <VenueBoothDirectory
        selectedBoothId={selectedBoothId}
        onSelectBooth={setSelectedBoothId}
      />
    </>
  );
}
