"use client";

import { useState } from "react";
import { hackathonConfig } from "@/config/hackathon";
import { HackathonProblems } from "./HackathonProblems";
import { HackathonTracks } from "./HackathonTracks";

/**
 * Lightweight client coordinator linking Track selection directly to the
 * Problem Statements filter & accordion expansion with smooth scroll.
 */
export function HackathonTracksAndProblems() {
  const [selectedTrack, setSelectedTrack] = useState<string>("all");
  const [expandedProblemId, setExpandedProblemId] = useState<string | null>(
    hackathonConfig.problems[0]?.id ?? null,
  );

  const handleSelectProblemFromTrack = (problemId: string, trackId: string) => {
    setSelectedTrack(trackId);
    setExpandedProblemId(problemId);

    window.requestAnimationFrame(() => {
      const target =
        document.getElementById(`brief-${problemId}`) ??
        document.getElementById("problems");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  };

  return (
    <>
      <HackathonTracks onSelectProblem={handleSelectProblemFromTrack} />
      <HackathonProblems
        selectedTrack={selectedTrack}
        onTrackChange={setSelectedTrack}
        expandedId={expandedProblemId}
        onExpandedChange={setExpandedProblemId}
      />
    </>
  );
}
