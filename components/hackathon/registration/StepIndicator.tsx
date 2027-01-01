"use client";

import type { RegistrationStepConfig } from "@/config/hackathon";
import { CheckIcon } from "@/components/ui/Icons";
import type { RegistrationStepNumber } from "./types";

interface StepIndicatorProps {
  steps: RegistrationStepConfig[];
  currentStep: RegistrationStepNumber;
  completedSteps: RegistrationStepNumber[];
  onStepSelect: (step: RegistrationStepNumber) => void;
}

/**
 * Editorial progress rail with animated completion bar and clickable jumps
 * to already-visited / completed steps.
 */
export function StepIndicator({
  steps,
  currentStep,
  completedSteps,
  onStepSelect,
}: StepIndicatorProps) {
  const progressRatio = ((currentStep - 1) / Math.max(steps.length - 1, 1)) * 100;

  return (
    <nav aria-label="Registration progress" className="w-full">
      {/* Hairline progress rail */}
      <div className="mb-4 h-[2px] w-full overflow-hidden bg-[rgba(243,242,238,0.08)]">
        <div
          className="h-full bg-[#4384F3] transition-all duration-[320ms]"
          style={{
            width: `${Math.max(progressRatio, 12)}%`,
            transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
          }}
        />
      </div>

      <ol className="grid grid-cols-4 gap-2 sm:gap-3">
        {steps.map((step) => {
          const isCurrent = step.number === currentStep;
          const isCompleted = completedSteps.includes(step.number);
          const canJump = isCompleted || step.number < currentStep;

          return (
            <li key={step.number}>
              <button
                type="button"
                disabled={!canJump && !isCurrent}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => {
                  if (canJump && !isCurrent) onStepSelect(step.number);
                }}
                className={`group flex w-full flex-col gap-1.5 rounded-xl border px-2.5 py-2.5 text-left transition-colors duration-[180ms] sm:px-3.5 sm:py-3 ${
                  isCurrent
                    ? "border-[rgba(243,242,238,0.34)] bg-[#111111] text-[#F3F2EE]"
                    : isCompleted
                      ? "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.8)] hover:border-[rgba(243,242,238,0.28)]"
                      : "cursor-not-allowed border-[rgba(243,242,238,0.08)] bg-[#090909] text-[rgba(243,242,238,0.38)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="tabular-nums font-mono text-[11px] tracking-[0.04em]">
                    0{step.number}
                  </span>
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
                </div>
                <span className="truncate text-[12px] font-medium leading-4 sm:text-[13px]">
                  <span className="sm:hidden">{step.shortLabel}</span>
                  <span className="hidden sm:inline">{step.label}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
