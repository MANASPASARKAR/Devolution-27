"use client";

import { hackathonConfig } from "@/config/hackathon";
import type { FieldErrors, PersonFields } from "./types";

interface StepPersonFieldsProps {
  prefix: string;
  values: PersonFields;
  errors: FieldErrors;
  onChange: (field: keyof PersonFields, value: string) => void;
  /** Enables browser autofill hints strictly for the team leader (primary user). */
  usePersonalAutocomplete?: boolean;
  /** Optional accessible legend text. */
  personLabel: string;
}

const inputBase =
  "mt-2 block min-h-[44px] w-full rounded-none border bg-[#111111] px-3.5 py-2.5 text-[15px] leading-6 text-[#F3F2EE] placeholder:text-[rgba(243,242,238,0.34)] transition-colors duration-[180ms]";

export function getFieldClass(hasError: boolean, extra = "") {
  return `${inputBase} ${
    hasError
      ? "hk-input-error border-[#D94B4B]"
      : "hk-input border-[rgba(243,242,238,0.16)] hover:border-[rgba(243,242,238,0.28)]"
  } ${extra}`;
}

/**
 * Reusable field matrix shared between Step 2 (Team Leader) and Step 3 (Members)
 * so both always maintain exact field parity and config-driven visibility.
 */
export function StepPersonFields({
  prefix,
  values,
  errors,
  onChange,
  usePersonalAutocomplete = false,
  personLabel,
}: StepPersonFieldsProps) {
  const {
    academicYears,
    collectPrn,
    requirePrn,
    prnLabel,
    prnPlaceholder,
    collectDepartment,
    requireDepartment,
    departmentLabel,
    departmentPlaceholder,
    collectMemberGithub,
    requireMemberGithub,
  } = hackathonConfig.registration;

  const fullNameId = `${prefix}-fullName`;
  const emailId = `${prefix}-email`;
  const phoneId = `${prefix}-phone`;
  const collegeId = `${prefix}-college`;
  const branchId = `${prefix}-branch`;
  const yearId = `${prefix}-academicYear`;
  const prnId = `${prefix}-prn`;
  const deptId = `${prefix}-department`;
  const githubId = `${prefix}-githubUrl`;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label
          htmlFor={fullNameId}
          className="block text-[14px] font-medium text-[#F3F2EE]"
        >
          Full name{" "}
          <span aria-hidden="true" className="text-[#D94B4B]">
            *
          </span>
        </label>
        <input
          id={fullNameId}
          name={fullNameId}
          type="text"
          autoComplete={usePersonalAutocomplete ? "name" : "off"}
          required
          aria-required="true"
          aria-invalid={Boolean(errors[fullNameId])}
          aria-describedby={
            errors[fullNameId] ? `${fullNameId}-error` : undefined
          }
          value={values.fullName}
          onChange={(e) => onChange("fullName", e.target.value)}
          placeholder={`Enter ${personLabel}'s full name`}
          className={getFieldClass(Boolean(errors[fullNameId]))}
        />
        {errors[fullNameId] && (
          <p
            id={`${fullNameId}-error`}
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors[fullNameId]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={emailId}
          className="block text-[14px] font-medium text-[#F3F2EE]"
        >
          Email address{" "}
          <span aria-hidden="true" className="text-[#D94B4B]">
            *
          </span>
        </label>
        <input
          id={emailId}
          name={emailId}
          type="email"
          autoComplete={usePersonalAutocomplete ? "email" : "off"}
          required
          aria-required="true"
          aria-invalid={Boolean(errors[emailId])}
          aria-describedby={errors[emailId] ? `${emailId}-error` : undefined}
          value={values.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="student@university.edu"
          className={getFieldClass(Boolean(errors[emailId]))}
        />
        {errors[emailId] && (
          <p
            id={`${emailId}-error`}
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors[emailId]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={phoneId}
          className="block text-[14px] font-medium text-[#F3F2EE]"
        >
          Phone number{" "}
          <span aria-hidden="true" className="text-[#D94B4B]">
            *
          </span>
        </label>
        <input
          id={phoneId}
          name={phoneId}
          type="tel"
          inputMode="tel"
          autoComplete={usePersonalAutocomplete ? "tel" : "off"}
          required
          aria-required="true"
          aria-invalid={Boolean(errors[phoneId])}
          aria-describedby={errors[phoneId] ? `${phoneId}-error` : undefined}
          value={values.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="+91 98765 43210"
          className={getFieldClass(Boolean(errors[phoneId]))}
        />
        {errors[phoneId] && (
          <p
            id={`${phoneId}-error`}
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors[phoneId]}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor={collegeId}
          className="block text-[14px] font-medium text-[#F3F2EE]"
        >
          College or university{" "}
          <span aria-hidden="true" className="text-[#D94B4B]">
            *
          </span>
        </label>
        <input
          id={collegeId}
          name={collegeId}
          type="text"
          autoComplete={usePersonalAutocomplete ? "organization" : "off"}
          required
          aria-required="true"
          aria-invalid={Boolean(errors[collegeId])}
          aria-describedby={
            errors[collegeId] ? `${collegeId}-error` : undefined
          }
          value={values.college}
          onChange={(e) => onChange("college", e.target.value)}
          placeholder="e.g. MIT World Peace University, Pune"
          className={getFieldClass(Boolean(errors[collegeId]))}
        />
        {errors[collegeId] && (
          <p
            id={`${collegeId}-error`}
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors[collegeId]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={branchId}
          className="block text-[14px] font-medium text-[#F3F2EE]"
        >
          Branch or course{" "}
          <span aria-hidden="true" className="text-[#D94B4B]">
            *
          </span>
        </label>
        <input
          id={branchId}
          name={branchId}
          type="text"
          autoComplete="off"
          required
          aria-required="true"
          aria-invalid={Boolean(errors[branchId])}
          aria-describedby={errors[branchId] ? `${branchId}-error` : undefined}
          value={values.branch}
          onChange={(e) => onChange("branch", e.target.value)}
          placeholder="e.g. B.Tech CSE"
          className={getFieldClass(Boolean(errors[branchId]))}
        />
        {errors[branchId] && (
          <p
            id={`${branchId}-error`}
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors[branchId]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={yearId}
          className="block text-[14px] font-medium text-[#F3F2EE]"
        >
          Academic year{" "}
          <span aria-hidden="true" className="text-[#D94B4B]">
            *
          </span>
        </label>
        <select
          id={yearId}
          name={yearId}
          required
          aria-required="true"
          aria-invalid={Boolean(errors[yearId])}
          aria-describedby={errors[yearId] ? `${yearId}-error` : undefined}
          value={values.academicYear}
          onChange={(e) => onChange("academicYear", e.target.value)}
          className={getFieldClass(Boolean(errors[yearId]), "hk-select")}
        >
          <option value="">Select academic year</option>
          {academicYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        {errors[yearId] && (
          <p
            id={`${yearId}-error`}
            className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
          >
            {errors[yearId]}
          </p>
        )}
      </div>

      {collectPrn && (
        <div>
          <label
            htmlFor={prnId}
            className="block text-[14px] font-medium text-[#F3F2EE]"
          >
            {prnLabel}{" "}
            {requirePrn ? (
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
            id={prnId}
            name={prnId}
            type="text"
            required={requirePrn}
            aria-required={requirePrn}
            aria-invalid={Boolean(errors[prnId])}
            aria-describedby={errors[prnId] ? `${prnId}-error` : undefined}
            value={values.prn}
            onChange={(e) => onChange("prn", e.target.value)}
            placeholder={prnPlaceholder}
            className={getFieldClass(Boolean(errors[prnId]))}
          />
          {errors[prnId] && (
            <p
              id={`${prnId}-error`}
              className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
            >
              {errors[prnId]}
            </p>
          )}
        </div>
      )}

      {collectDepartment && (
        <div>
          <label
            htmlFor={deptId}
            className="block text-[14px] font-medium text-[#F3F2EE]"
          >
            {departmentLabel}{" "}
            {requireDepartment ? (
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
            id={deptId}
            name={deptId}
            type="text"
            required={requireDepartment}
            aria-required={requireDepartment}
            aria-invalid={Boolean(errors[deptId])}
            aria-describedby={errors[deptId] ? `${deptId}-error` : undefined}
            value={values.department}
            onChange={(e) => onChange("department", e.target.value)}
            placeholder={departmentPlaceholder}
            className={getFieldClass(Boolean(errors[deptId]))}
          />
          {errors[deptId] && (
            <p
              id={`${deptId}-error`}
              className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
            >
              {errors[deptId]}
            </p>
          )}
        </div>
      )}

      {collectMemberGithub && (
        <div className="sm:col-span-2">
          <label
            htmlFor={githubId}
            className="block text-[14px] font-medium text-[#F3F2EE]"
          >
            GitHub profile URL{" "}
            {requireMemberGithub ? (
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
            id={githubId}
            name={githubId}
            type="url"
            inputMode="url"
            required={requireMemberGithub}
            aria-required={requireMemberGithub}
            aria-invalid={Boolean(errors[githubId])}
            aria-describedby={
              errors[githubId] ? `${githubId}-error` : undefined
            }
            value={values.githubUrl}
            onChange={(e) => onChange("githubUrl", e.target.value)}
            placeholder="https://github.com/username"
            className={getFieldClass(Boolean(errors[githubId]))}
          />
          {errors[githubId] && (
            <p
              id={`${githubId}-error`}
              className="mt-1.5 text-[13px] leading-5 text-[#D94B4B]"
            >
              {errors[githubId]}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
