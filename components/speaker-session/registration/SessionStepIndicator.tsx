"use client";

import type { SessionRegistrationStepConfig } from "@/config/speaker-session";
import { CheckIcon } from "@/components/ui/Icons";
import type { SessionRegStepNumber } from "./types";

interface SessionStepIndicatorProps {
  steps: SessionRegistrationStepConfig[];
  currentStep: SessionRegStepNumber;
  completedSteps: SessionRegStepNumber[];
  onSelectStep: (step: SessionRegStepNumber) => void;
}

/**
 * Distinct 3-step acoustic-wave conference progress indicator.
 * Supports jumping directly back to completed or earlier steps.
 */
export function SessionStepIndicator({
  steps,
  currentStep,
  completedSteps,
  onSelectStep,
}: SessionStepIndicatorProps) {
  const pct = ((currentStep - 1) / Math.max(steps.length - 1, 1)) * 100;

  return (
    <nav aria-label="Session registration progress" className="w-full space-y-3">
      {/* Subtle acoustic wave progress rail */}
      <div className="relative h-6 w-full overflow-hidden">
        <svg
          viewBox="0 0 600 24"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M0 12 Q 37.5 2, 75 12 T 150 12 T 225 12 T 300 12 T 375 12 T 450 12 T 525 12 T 600 12"
            fill="none"
            stroke="rgba(243,242,238,0.12)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 12 Q 37.5 2, 75 12 T 150 12 T 225 12 T 300 12 T 375 12 T 450 12 T 525 12 T 600 12"
            fill="none"
            stroke="#4384F3"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
            style={{
              clipPath: `inset(0 ${100 - Math.max(pct, 16)}% 0 0)`,
              transition: "clip-path 360ms cubic-bezier(0.77, 0, 0.175, 1)",
            }}
          />
        </svg>
      </div>

      <ol className="grid grid-cols-3 gap-2 sm:gap-3">
        {steps.map((step) => {
          const isCurrent = step.number === currentStep;
          const isCompleted = completedSteps.includes(step.number);
          const canClick = isCompleted || step.number < currentStep;

          return (
            <li key={step.number}>
              <button
                type="button"
                disabled={!canClick && !isCurrent}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => {
                  if (canClick && !isCurrent) onSelectStep(step.number);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors duration-[180ms] sm:px-4 sm:py-3 ${
                  isCurrent
                    ? "border-[rgba(243,242,238,0.36)] bg-[#111111] text-[#F3F2EE]"
                    : isCompleted
                      ? "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.82)] hover:border-[rgba(243,242,238,0.28)]"
                      : "cursor-not-allowed border-[rgba(243,242,238,0.08)] bg-[#090909] text-[rgba(243,242,238,0.4)]"
                }`}
              >
                <div className="min-w-0">
                  <span className="block tabular-nums font-mono text-[10px] tracking-[0.06em] opacity-65">
                    0{step.number}
                  </span>
                  <span className="block truncate text-[12px] font-medium sm:text-[13px]">
                    <span className="sm:hidden">{step.shortLabel}</span>
                    <span className="hidden sm:inline">{step.label}</span>
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    isCompleted && !isCurrent
                      ? "bg-[#236232] text-[#F3F2EE]"
                      : isCurrent
                        ? "bg-[#4384F3]"
                        : "border border-[rgba(243,242,238,0.18)]"
                  }`}
                >
                  {isCompleted && !isCurrent ? (
                    <CheckIcon className="h-2.5 w-2.5" />
                  ) : isCurrent ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#090909]" />
                  ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
