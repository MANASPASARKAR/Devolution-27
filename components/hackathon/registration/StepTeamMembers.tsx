"use client";

import { hackathonConfig } from "@/config/hackathon";
import { CheckIcon, GitHubIcon } from "@/components/ui/Icons";
import { getFieldClass, StepPersonFields } from "./StepPersonFields";
import {
  createEmptyPerson,
  isPersonComplete,
  type FieldErrors,
  type PersonFields,
  type RegistrationFormState,
} from "./types";

interface StepTeamMembersProps {
  state: RegistrationFormState;
  errors: FieldErrors;
  activeMemberIndex: number;
  onActiveMemberChange: (index: number) => void;
  onMemberFieldChange: (
    memberIndex: number,
    field: keyof PersonFields,
    value: string,
  ) => void;
  onTeamGithubChange: (value: string) => void;
}

/**
 * Step 3: Dynamically renders (teamSize - 1) additional member forms using an
 * accessible tabbed switcher with live completion & error dots, plus the
 * configurable team-level GitHub field.
 */
export function StepTeamMembers({
  state,
  errors,
  activeMemberIndex,
  onActiveMemberChange,
  onMemberFieldChange,
  onTeamGithubChange,
}: StepTeamMembersProps) {
  const {
    collectTeamGithub,
    requireTeamGithub,
    teamGithubLabel,
    teamGithubPlaceholder,
    teamGithubHint,
  } = hackathonConfig.registration;

  const additionalCount = Math.max(0, state.teamSize - 1);
  const safeIndex = Math.min(
    Math.max(0, activeMemberIndex),
    Math.max(0, additionalCount - 1),
  );
  const activeMember = state.members[safeIndex] ?? createEmptyPerson();
  const activeNumber = safeIndex + 2;

  const memberHasError = (idx: number) =>
    Object.keys(errors).some((key) => key.startsWith(`member-${idx}-`));

  return (
    <div className="space-y-8">
      {additionalCount === 0 ? (
        <div className="rounded-xl border border-[rgba(243,242,238,0.14)] bg-[#111111] p-5 text-[14px] leading-6 text-[rgba(243,242,238,0.72)]">
          Solo team selected — no additional team member forms are required.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Member Switcher Tabs */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[rgba(243,242,238,0.52)]">
                TEAM ROSTER · {String(additionalCount).padStart(2, "0")}{" "}
                ADDITIONAL {additionalCount === 1 ? "MEMBER" : "MEMBERS"}
              </p>
              <span className="text-[12px] text-[rgba(243,242,238,0.54)]">
                Leader (Member 1) completed in Step 02
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Additional team members"
              className="flex flex-wrap gap-2"
            >
              {Array.from({ length: additionalCount }).map((_, idx) => {
                const member = state.members[idx] ?? createEmptyPerson();
                const isSelected = idx === safeIndex;
                const complete = isPersonComplete(member);
                const hasErr = memberHasError(idx);
                const num = idx + 2;

                return (
                  <button
                    key={`member-tab-${num}`}
                    id={`member-tab-${idx}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`member-panel-${idx}`}
                    onClick={() => onActiveMemberChange(idx)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-colors duration-[180ms] ${
                      isSelected
                        ? "border-[#F3F2EE] bg-[#111111] text-[#F3F2EE]"
                        : hasErr
                          ? "border-[#D94B4B] bg-[#090909] text-[#F3F2EE]"
                          : "border-[rgba(243,242,238,0.14)] bg-[#090909] text-[rgba(243,242,238,0.68)] hover:border-[rgba(243,242,238,0.28)] hover:text-[#F3F2EE]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${
                        hasErr
                          ? "bg-[#D94B4B] text-[#090909]"
                          : complete
                            ? "bg-[#236232] text-[#F3F2EE]"
                            : "bg-[rgba(243,242,238,0.14)]"
                      }`}
                    >
                      {complete && !hasErr && (
                        <CheckIcon className="h-2.5 w-2.5" />
                      )}
                    </span>
                    <span className="tabular-nums">Member {num}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Member Panel */}
          <div
            key={`member-panel-${safeIndex}`}
            id={`member-panel-${safeIndex}`}
            role="tabpanel"
            aria-labelledby={`member-tab-${safeIndex}`}
            className="hk-step-enter rounded-2xl border border-[rgba(243,242,238,0.14)] bg-[#090909] p-5 sm:p-6"
          >
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[rgba(243,242,238,0.08)] pb-4">
              <div>
                <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#F3F2EE]">
                  Team member {activeNumber}
                </h3>
                <p className="mt-0.5 text-[13px] text-[rgba(243,242,238,0.58)]">
                  Same fields as Team Leader. Must use a unique email and phone
                  number.
                </p>
              </div>
              <span className="tabular-nums font-mono text-[11px] text-[rgba(243,242,238,0.46)]">
                SLOT {String(activeNumber).padStart(2, "0")} /{" "}
                {String(state.teamSize).padStart(2, "0")}
              </span>
            </div>

            <StepPersonFields
              prefix={`member-${safeIndex}`}
              values={activeMember}
              errors={errors}
              personLabel={`Member ${activeNumber}`}
              onChange={(field, value) =>
                onMemberFieldChange(safeIndex, field, value)
              }
            />

            {additionalCount > 1 && (
              <div className="mt-6 flex items-center justify-between border-t border-[rgba(243,242,238,0.08)] pt-4">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => onActiveMemberChange(safeIndex - 1)}
                  className="text-[13px] font-medium text-[rgba(243,242,238,0.68)] transition-colors hover:text-[#F3F2EE] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  ← Previous member
                </button>
                <button
                  type="button"
                  disabled={safeIndex === additionalCount - 1}
                  onClick={() => onActiveMemberChange(safeIndex + 1)}
                  className="text-[13px] font-medium text-[#4384F3] transition-colors hover:text-[#F3F2EE] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next member →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Configurable Team-Level GitHub URL */}
      {collectTeamGithub && (
        <div className="border-t border-[rgba(243,242,238,0.12)] pt-7">
          <label
            htmlFor="teamGithubUrl"
            className="flex items-center gap-2 text-[14px] font-medium text-[#F3F2EE]"
          >
            <GitHubIcon className="h-4 w-4 text-[rgba(243,242,238,0.72)]" />
            <span>{teamGithubLabel}</span>
            {requireTeamGithub ? (
              <span aria-hidden="true" className="text-[#D94B4B]">
                *
              </span>
            ) : (
              <span className="font-normal text-[rgba(243,242,238,0.52)]">
                (optional)
              </span>
            )}
          </label>
          <input
            id="teamGithubUrl"
            name="teamGithubUrl"
            type="url"
            inputMode="url"
            required={requireTeamGithub}
            aria-required={requireTeamGithub}
            aria-invalid={Boolean(errors.teamGithubUrl)}
            aria-describedby={
              errors.teamGithubUrl
                ? "teamGithubUrl-error teamGithubUrl-hint"
                : "teamGithubUrl-hint"
            }
            value={state.teamGithubUrl}
            onChange={(e) => onTeamGithubChange(e.target.value)}
            placeholder={teamGithubPlaceholder}
            className={getFieldClass(Boolean(errors.teamGithubUrl))}
          />
          <p
            id="teamGithubUrl-hint"
            className="mt-1.5 text-[12px] leading-4 text-[rgba(243,242,238,0.52)]"
          >
            {teamGithubHint}
          </p>
          {errors.teamGithubUrl && (
            <p
              id="teamGithubUrl-error"
              className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
            >
              {errors.teamGithubUrl}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
