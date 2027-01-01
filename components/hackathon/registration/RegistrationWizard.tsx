"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { hackathonConfig } from "@/config/hackathon";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { DemoConfirmation } from "./DemoConfirmation";
import { RegistrationAside } from "./RegistrationAside";
import { StepIndicator } from "./StepIndicator";
import { StepPersonFields } from "./StepPersonFields";
import { StepReview } from "./StepReview";
import { StepTeamDetails } from "./StepTeamDetails";
import { StepTeamMembers } from "./StepTeamMembers";
import {
  buildInitialRegistrationState,
  createEmptyPerson,
  generateDemoRegistrationId,
  hasAnyFormProgress,
  isValidTrackId,
  type DemoConfirmationRecord,
  type FieldErrors,
  type PersonFields,
  type RegistrationFormState,
  type RegistrationStepNumber,
} from "./types";
import {
  getMemberIndexFromErrorKey,
  validateAllSteps,
  validateStep,
} from "./validation";

/**
 * Four-step Hackathon registration preview wizard.
 * Pure in-memory React state: zero browser storage persistence, zero network calls.
 */
export function RegistrationWizard() {
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");
  const hasValidQueryTrack = isValidTrackId(trackParam);

  const { registration, tracks } = hackathonConfig;

  const [state, setState] = useState<RegistrationFormState>(() =>
    buildInitialRegistrationState(hasValidQueryTrack ? trackParam : null),
  );
  const [preselectedFromQuery, setPreselectedFromQuery] =
    useState<boolean>(hasValidQueryTrack);
  const [currentStep, setCurrentStep] = useState<RegistrationStepNumber>(1);
  const [completedSteps, setCompletedSteps] = useState<
    RegistrationStepNumber[]
  >([]);
  const [activeMemberIndex, setActiveMemberIndex] = useState<number>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] =
    useState<DemoConfirmationRecord | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const wizardTopRef = useRef<HTMLDivElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const isSubmittingRef = useRef(false);

  const isDirty = hasAnyFormProgress(state) && confirmation === null;

  // Warn before abandoning populated in-memory form data
  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  const scrollWizardTop = () => {
    const el = wizardTopRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 72 || rect.top > window.innerHeight * 0.4) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const focusFirstError = (stepErrors: FieldErrors, jumpToMember = false) => {
    const firstKey = Object.keys(stepErrors)[0];
    if (!firstKey) return;

    if (jumpToMember) {
      const mIdx = getMemberIndexFromErrorKey(firstKey);
      if (mIdx !== null) {
        setActiveMemberIndex(mIdx);
      }
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(firstKey);
        if (el) {
          el.focus({ preventScroll: false });
        } else {
          errorSummaryRef.current?.focus();
        }
      });
    });
  };

  const clearErrorKey = (key: string) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleTeamSizeConfirm = (nextSize: number) => {
    const maxExtra = Math.max(0, registration.maxTeamSize - 1);
    const keepExtra = Math.max(0, nextSize - 1);

    setState((prev) => {
      const nextMembers = Array.from({ length: maxExtra }, (_, i) => {
        if (nextSize < prev.teamSize && i >= keepExtra) {
          return createEmptyPerson();
        }
        return prev.members[i] ?? createEmptyPerson();
      });
      return { ...prev, teamSize: nextSize, members: nextMembers };
    });

    setActiveMemberIndex((prev) => Math.min(prev, Math.max(0, keepExtra - 1)));
    setErrors((prev) => {
      const next: FieldErrors = {};
      for (const [k, v] of Object.entries(prev)) {
        const mIdx = getMemberIndexFromErrorKey(k);
        if (mIdx === null || mIdx < keepExtra) next[k] = v;
      }
      delete next.teamSize;
      return next;
    });
  };

  const handleLeaderFieldChange = (
    field: keyof PersonFields,
    value: string,
  ) => {
    setState((prev) => ({
      ...prev,
      leader: { ...prev.leader, [field]: value },
    }));
    clearErrorKey(`leader-${field}`);
  };

  const handleMemberFieldChange = (
    memberIndex: number,
    field: keyof PersonFields,
    value: string,
  ) => {
    setState((prev) => {
      const nextMembers = [...prev.members];
      const current = nextMembers[memberIndex] ?? createEmptyPerson();
      nextMembers[memberIndex] = { ...current, [field]: value };
      return { ...prev, members: nextMembers };
    });
    clearErrorKey(`member-${memberIndex}-${field}`);
  };

  const goToStep = (step: RegistrationStepNumber, memberIndex?: number) => {
    setErrors({});
    setCurrentStep(step);
    if (typeof memberIndex === "number") {
      setActiveMemberIndex(memberIndex);
    }
    scrollWizardTop();
  };

  const handleNext = () => {
    const stepErrors = validateStep(currentStep, state);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError(stepErrors, currentStep === 3);
      return;
    }

    setErrors({});
    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep],
    );

    if (currentStep < 4) {
      const nextStep = (currentStep + 1) as RegistrationStepNumber;
      setCurrentStep(nextStep);
      scrollWizardTop();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setErrors({});
      setCurrentStep((currentStep - 1) as RegistrationStepNumber);
      scrollWizardTop();
    }
  };

  const handleFinalSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (currentStep < 4) {
      handleNext();
      return;
    }

    // Prevent duplicate confirmation generation on rapid double-clicks
    if (isSubmittingRef.current || confirmation !== null) return;

    const { errors: allErrors, firstInvalidStep } = validateAllSteps(state);
    if (firstInvalidStep !== null) {
      setErrors(allErrors);
      setCurrentStep(firstInvalidStep);
      focusFirstError(allErrors, firstInvalidStep === 3);
      return;
    }

    isSubmittingRef.current = true;
    const selectedTrack = tracks.find((t) => t.id === state.trackId);
    const demoId = generateDemoRegistrationId(registration.demoIdPrefix);

    setErrors({});
    setCompletedSteps([1, 2, 3, 4]);
    setConfirmation({
      demoId,
      teamName: state.teamName.trim(),
      trackId: state.trackId,
      trackTitle: selectedTrack?.shortTitle ?? state.trackId,
      teamSize: state.teamSize,
      generatedAtLabel: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    scrollWizardTop();
  };

  const performReset = () => {
    isSubmittingRef.current = false;
    setState(buildInitialRegistrationState(null));
    setPreselectedFromQuery(false);
    setCurrentStep(1);
    setCompletedSteps([]);
    setActiveMemberIndex(0);
    setErrors({});
    setConfirmation(null);
    setShowResetConfirm(false);
    scrollWizardTop();
  };

  const stepMeta =
    registration.steps.find((s) => s.number === currentStep) ??
    registration.steps[0];
  const errorEntries = Object.entries(errors);

  return (
    <div
      ref={wizardTopRef}
      className="grid scroll-mt-24 gap-10 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-12"
    >
      {/* Left Primary Wizard Column */}
      <div className="min-w-0 space-y-6">
        {confirmation ? (
          <DemoConfirmation record={confirmation} onRestart={performReset} />
        ) : (
          <>
            <StepIndicator
              steps={registration.steps}
              currentStep={currentStep}
              completedSteps={completedSteps}
              onStepSelect={(step) => goToStep(step)}
            />

            {/* Validation Summary Alert */}
            {errorEntries.length > 0 && (
              <div
                ref={errorSummaryRef}
                tabIndex={-1}
                role="alert"
                className="rounded-xl border border-[#D94B4B] bg-[#111111] p-4 focus:outline-none sm:p-5"
              >
                <p className="text-[14px] font-medium text-[#F3F2EE]">
                  Please review{" "}
                  <span className="tabular-nums">{errorEntries.length}</span>{" "}
                  {errorEntries.length === 1 ? "field" : "fields"} before
                  continuing.
                </p>
                <ul className="mt-2.5 list-disc space-y-1 pl-5 text-[13px] leading-5 text-[rgba(243,242,238,0.7)]">
                  {errorEntries.slice(0, 5).map(([key, msg]) => (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => {
                          const mIdx = getMemberIndexFromErrorKey(key);
                          if (mIdx !== null) {
                            setCurrentStep(3);
                            setActiveMemberIndex(mIdx);
                          }
                          requestAnimationFrame(() => {
                            document.getElementById(key)?.focus();
                          });
                        }}
                        className="text-left text-[#F3F2EE] underline decoration-[#D94B4B] underline-offset-4 hover:text-[rgba(243,242,238,0.85)]"
                      >
                        {msg}
                      </button>
                    </li>
                  ))}
                  {errorEntries.length > 5 && (
                    <li>
                      And{" "}
                      <span className="tabular-nums">
                        {errorEntries.length - 5}
                      </span>{" "}
                      more inline errors below.
                    </li>
                  )}
                </ul>
              </div>
            )}

            <form
              noValidate
              onSubmit={handleFinalSubmit}
              aria-label="Hackathon multi-step registration preview form"
              className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-5 sm:p-7 md:p-8"
            >
              {/* Active Step Header */}
              <div className="mb-7 border-b border-[rgba(243,242,238,0.1)] pb-5">
                <p className="tabular-nums font-mono text-[11px] tracking-[0.06em] text-[#4384F3]">
                  {stepMeta.code} / 04
                </p>
                <h2 className="mt-1.5 text-[clamp(1.45rem,2.6vw,1.85rem)] font-medium leading-tight tracking-[-0.025em] text-[#F3F2EE]">
                  {stepMeta.title}
                </h2>
                <p className="mt-1.5 max-w-[60ch] text-[14px] leading-6 text-[rgba(243,242,238,0.64)]">
                  {stepMeta.description}
                </p>
              </div>

              {/* Animated Step Content */}
              <div key={currentStep} className="hk-step-enter">
                {currentStep === 1 && (
                  <StepTeamDetails
                    state={state}
                    errors={errors}
                    preselectedFromQuery={preselectedFromQuery}
                    onTeamNameChange={(value) => {
                      setState((prev) => ({ ...prev, teamName: value }));
                      clearErrorKey("teamName");
                    }}
                    onTrackChange={(trackId) => {
                      setState((prev) => ({ ...prev, trackId }));
                      setPreselectedFromQuery(false);
                      clearErrorKey("trackId");
                    }}
                    onTeamSizeConfirm={handleTeamSizeConfirm}
                  />
                )}

                {currentStep === 2 && (
                  <StepPersonFields
                    prefix="leader"
                    values={state.leader}
                    errors={errors}
                    personLabel="the team leader"
                    usePersonalAutocomplete
                    onChange={handleLeaderFieldChange}
                  />
                )}

                {currentStep === 3 && (
                  <StepTeamMembers
                    state={state}
                    errors={errors}
                    activeMemberIndex={activeMemberIndex}
                    onActiveMemberChange={setActiveMemberIndex}
                    onMemberFieldChange={handleMemberFieldChange}
                    onTeamGithubChange={(value) => {
                      setState((prev) => ({ ...prev, teamGithubUrl: value }));
                      clearErrorKey("teamGithubUrl");
                    }}
                  />
                )}

                {currentStep === 4 && (
                  <StepReview
                    state={state}
                    errors={errors}
                    onEditStep={(step, memberIndex) =>
                      goToStep(step, memberIndex)
                    }
                    onConsentChange={(key, checked) => {
                      setState((prev) => ({ ...prev, [key]: checked }));
                      clearErrorKey(key);
                    }}
                  />
                )}
              </div>

              {/* Reset Confirmation Inline Drawer */}
              {showResetConfirm && (
                <div
                  role="alertdialog"
                  aria-label="Confirm form reset"
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D94B4B] bg-[#090909] p-4"
                >
                  <p className="text-[13px] leading-5 text-[#F3F2EE]">
                    Clear all entered team details from this browser session?
                  </p>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={performReset}
                      className="inline-flex h-8 items-center rounded-lg bg-[#D94B4B] px-3.5 text-[12px] font-medium text-[#F3F2EE] transition-opacity hover:opacity-90"
                    >
                      Clear all
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowResetConfirm(false)}
                      className="inline-flex h-8 items-center rounded-lg border border-[rgba(243,242,238,0.2)] px-3.5 text-[12px] font-medium text-[#F3F2EE] hover:border-[rgba(243,242,238,0.34)]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Step Action Bar */}
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[rgba(243,242,238,0.1)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] transition-colors hover:border-[rgba(243,242,238,0.34)] hover:bg-[#181818]"
                    >
                      <ArrowLeftIcon className="h-4 w-4" />
                      <span>Previous</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (hasAnyFormProgress(state)) setShowResetConfirm(true);
                      else performReset();
                    }}
                    className="inline-flex h-11 items-center px-2 text-[13px] text-[rgba(243,242,238,0.56)] transition-colors hover:text-[#F3F2EE]"
                  >
                    Reset form
                  </button>
                </div>

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)]"
                  >
                    <span>
                      Continue to{" "}
                      {registration.steps[currentStep]?.shortLabel ?? "next"}
                    </span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] transition-colors hover:bg-[rgba(243,242,238,0.88)]"
                  >
                    <span>Generate demo registration</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </>
        )}
      </div>

      {/* Right Context & Live Squad Blueprint Column */}
      <RegistrationAside
        state={state}
        currentStep={currentStep}
        isConfirmed={confirmation !== null}
      />
    </div>
  );
}
