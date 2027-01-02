"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  getSessionBySlug,
  getSpeakersForSession,
  SPEAKER_SESSION_CONFIG,
} from "@/config/speaker-session";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { SessionDemoConfirmationView } from "./SessionDemoConfirmation";
import { SessionRegAside } from "./SessionRegAside";
import { SessionStepIndicator } from "./SessionStepIndicator";
import { StepParticipantDetails } from "./StepParticipantDetails";
import { StepSelectSession } from "./StepSelectSession";
import { StepSessionReview } from "./StepSessionReview";
import {
  buildInitialSessionRegState,
  generateDemoSessionId,
  hasSessionRegProgress,
  resolveSessionQueryParam,
  type ParticipantDetails,
  type PreselectionStatus,
  type SessionDemoConfirmation,
  type SessionFieldErrors,
  type SessionRegistrationState,
  type SessionRegStepNumber,
} from "./types";
import { validateAllSessionSteps, validateSessionStep } from "./validation";

export function SessionRegistrationWizard() {
  const searchParams = useSearchParams();
  const initialQuery = resolveSessionQueryParam(searchParams.get("session"));

  const { registration } = SPEAKER_SESSION_CONFIG;

  const [state, setState] = useState<SessionRegistrationState>(() =>
    buildInitialSessionRegState(initialQuery.validSlug),
  );
  const [preselectionStatus, setPreselectionStatus] =
    useState<PreselectionStatus>(initialQuery.status);
  const [rawQuerySlug] = useState<string>(initialQuery.rawSlug);
  const [currentStep, setCurrentStep] = useState<SessionRegStepNumber>(1);
  const [completedSteps, setCompletedSteps] = useState<SessionRegStepNumber[]>(
    [],
  );
  const [errors, setErrors] = useState<SessionFieldErrors>({});
  const [confirmation, setConfirmation] =
    useState<SessionDemoConfirmation | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const topRef = useRef<HTMLDivElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const isSubmittingRef = useRef(false);

  const isDirty = hasSessionRegProgress(state) && confirmation === null;

  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  const scrollTop = () => {
    const el = topRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 72 || rect.top > window.innerHeight * 0.4) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const focusFirstError = (stepErrors: SessionFieldErrors) => {
    const firstKey = Object.keys(stepErrors)[0];
    if (!firstKey) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(firstKey);
        if (el) el.focus();
        else errorSummaryRef.current?.focus();
      });
    });
  };

  const clearError = (key: string) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const goToStep = (step: SessionRegStepNumber) => {
    setErrors({});
    setCurrentStep(step);
    scrollTop();
  };

  const handleNext = () => {
    const stepErrs = validateSessionStep(currentStep, state);
    if (Object.keys(stepErrs).length > 0) {
      setErrors(stepErrs);
      focusFirstError(stepErrs);
      return;
    }

    setErrors({});
    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep],
    );
    if (currentStep < 3) {
      setCurrentStep((currentStep + 1) as SessionRegStepNumber);
      scrollTop();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setErrors({});
      setCurrentStep((currentStep - 1) as SessionRegStepNumber);
      scrollTop();
    }
  };

  const handleParticipantChange = (
    field: keyof ParticipantDetails,
    value: string,
  ) => {
    setState((prev) => ({
      ...prev,
      participant: { ...prev.participant, [field]: value },
    }));
    clearError(field);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStep < 3) {
      handleNext();
      return;
    }

    if (isSubmittingRef.current || confirmation !== null) return;

    const { errors: allErrs, firstInvalidStep } = validateAllSessionSteps(state);
    if (firstInvalidStep !== null) {
      setErrors(allErrs);
      setCurrentStep(firstInvalidStep);
      focusFirstError(allErrs);
      return;
    }

    const session = getSessionBySlug(state.selectedSessionSlug);
    if (!session) return;

    isSubmittingRef.current = true;
    const speakers = getSpeakersForSession(session);
    setErrors({});
    setCompletedSteps([1, 2, 3]);
    setConfirmation({
      demoId: generateDemoSessionId(registration.demoIdPrefix),
      participantName: state.participant.fullName.trim(),
      sessionSlug: session.slug,
      sessionTitle: session.title,
      speakerNames: speakers.map((s) => s.fullName),
      date: session.date,
      timeRange: `${session.startTime} – ${session.endTime}`,
      duration: session.duration,
      venue: session.venue,
      format: session.format,
    });
    scrollTop();
  };

  const performReset = () => {
    isSubmittingRef.current = false;
    setState(buildInitialSessionRegState(""));
    setPreselectionStatus("none");
    setCurrentStep(1);
    setCompletedSteps([]);
    setErrors({});
    setConfirmation(null);
    setShowResetConfirm(false);
    scrollTop();
  };

  const stepMeta =
    registration.steps.find((s) => s.number === currentStep) ??
    registration.steps[0];
  const errorEntries = Object.entries(errors);

  return (
    <div
      ref={topRef}
      className="grid scroll-mt-24 gap-10 lg:grid-cols-[1fr_330px] lg:items-start lg:gap-12"
    >
      <div className="min-w-0 space-y-6">
        {confirmation ? (
          <SessionDemoConfirmationView
            record={confirmation}
            onRestart={performReset}
          />
        ) : (
          <>
            <SessionStepIndicator
              steps={registration.steps}
              currentStep={currentStep}
              completedSteps={completedSteps}
              onSelectStep={goToStep}
            />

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
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] text-[rgba(243,242,238,0.72)]">
                  {errorEntries.slice(0, 5).map(([key, msg]) => (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => document.getElementById(key)?.focus()}
                        className="text-left text-[#F3F2EE] underline decoration-[#D94B4B] underline-offset-4"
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
              onSubmit={handleSubmit}
              aria-label="Session registration preview form"
              className="rounded-2xl border border-[rgba(243,242,238,0.16)] bg-[#111111] p-5 sm:p-7 md:p-8"
            >
              <div className="mb-6 border-b border-[rgba(243,242,238,0.1)] pb-5">
                <p className="tabular-nums font-mono text-[11px] tracking-[0.06em] text-[#4384F3]">
                  {stepMeta.code} / 03
                </p>
                <h2 className="mt-1.5 text-[clamp(1.45rem,2.6vw,1.85rem)] font-medium leading-tight tracking-[-0.025em] text-[#F3F2EE]">
                  {stepMeta.title}
                </h2>
                <p className="mt-1.5 max-w-[60ch] text-[14px] leading-6 text-[rgba(243,242,238,0.64)]">
                  {stepMeta.description}
                </p>
              </div>

              <div key={currentStep} className="ss-panel-enter">
                {currentStep === 1 && (
                  <StepSelectSession
                    selectedSlug={state.selectedSessionSlug}
                    onSelect={(slug) => {
                      setState((prev) => ({ ...prev, selectedSessionSlug: slug }));
                      setPreselectionStatus("none");
                      clearError("selectedSessionSlug");
                    }}
                    errors={errors}
                    preselectionStatus={preselectionStatus}
                    rawQuerySlug={rawQuerySlug}
                  />
                )}

                {currentStep === 2 && (
                  <StepParticipantDetails
                    values={state.participant}
                    errors={errors}
                    onChange={handleParticipantChange}
                  />
                )}

                {currentStep === 3 && (
                  <StepSessionReview
                    state={state}
                    errors={errors}
                    onEditStep={goToStep}
                    onConsentChange={(key, checked) => {
                      setState((prev) => ({ ...prev, [key]: checked }));
                      clearError(key);
                    }}
                  />
                )}
              </div>

              {showResetConfirm && (
                <div
                  role="alertdialog"
                  aria-label="Confirm form reset"
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D94B4B] bg-[#090909] p-4"
                >
                  <p className="text-[13px] text-[#F3F2EE]">
                    Clear your selected session and participant info from this
                    preview?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={performReset}
                      className="inline-flex h-8 items-center rounded-lg bg-[#D94B4B] px-3.5 text-[12px] font-medium text-[#F3F2EE]"
                    >
                      Clear all
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowResetConfirm(false)}
                      className="inline-flex h-8 items-center rounded-lg border border-[rgba(243,242,238,0.2)] px-3.5 text-[12px] font-medium text-[#F3F2EE]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[rgba(243,242,238,0.1)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[rgba(243,242,238,0.18)] bg-[#090909] px-5 text-[14px] font-medium text-[#F3F2EE] hover:border-[rgba(243,242,238,0.34)]"
                    >
                      <ArrowLeftIcon className="h-4 w-4" />
                      <span>Previous</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (hasSessionRegProgress(state)) setShowResetConfirm(true);
                      else performReset();
                    }}
                    className="inline-flex h-11 items-center px-2 text-[13px] text-[rgba(243,242,238,0.56)] hover:text-[#F3F2EE]"
                  >
                    Reset form
                  </button>
                </div>

                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] hover:bg-[rgba(243,242,238,0.88)]"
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
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#F3F2EE] px-6 text-[14px] font-medium text-[#090909] hover:bg-[rgba(243,242,238,0.88)]"
                  >
                    <span>Generate demo pass</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </>
        )}
      </div>

      <SessionRegAside
        selectedSlug={state.selectedSessionSlug}
        currentStep={currentStep}
        isConfirmed={confirmation !== null}
      />
    </div>
  );
}
