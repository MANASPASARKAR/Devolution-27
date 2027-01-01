"use client";

import { SPEAKER_SESSION_CONFIG } from "@/config/speaker-session";
import type { ParticipantDetails, SessionFieldErrors } from "./types";

interface StepParticipantDetailsProps {
  values: ParticipantDetails;
  errors: SessionFieldErrors;
  onChange: (field: keyof ParticipantDetails, value: string) => void;
}

const fieldBase =
  "mt-2 block min-h-[44px] w-full rounded-none border bg-[#090909] px-3.5 py-2.5 text-[15px] leading-6 text-[#F3F2EE] placeholder:text-[rgba(243,242,238,0.34)] transition-colors duration-[180ms]";

function inputClass(hasError: boolean) {
  return `${fieldBase} ${
    hasError
      ? "border-[#D94B4B]"
      : "border-[rgba(243,242,238,0.16)] hover:border-[rgba(243,242,238,0.28)]"
  }`;
}

export function StepParticipantDetails({
  values,
  errors,
  onChange,
}: StepParticipantDetailsProps) {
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
  } = SPEAKER_SESSION_CONFIG.registration;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="fullName" className="block text-[14px] font-medium text-[#F3F2EE]">
          Full name <span aria-hidden="true" className="text-[#D94B4B]">*</span>
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          value={values.fullName}
          onChange={(e) => onChange("fullName", e.target.value)}
          placeholder="Enter your full name"
          className={inputClass(Boolean(errors.fullName))}
        />
        {errors.fullName && (
          <p id="fullName-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-[14px] font-medium text-[#F3F2EE]">
          Email address <span aria-hidden="true" className="text-[#D94B4B]">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          value={values.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="student@university.edu"
          className={inputClass(Boolean(errors.email))}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="block text-[14px] font-medium text-[#F3F2EE]">
          Phone number <span aria-hidden="true" className="text-[#D94B4B]">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          value={values.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="+91 98765 43210"
          className={inputClass(Boolean(errors.phone))}
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="college" className="block text-[14px] font-medium text-[#F3F2EE]">
          College or university <span aria-hidden="true" className="text-[#D94B4B]">*</span>
        </label>
        <input
          id="college"
          name="college"
          type="text"
          autoComplete="organization"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.college)}
          aria-describedby={errors.college ? "college-error" : undefined}
          value={values.college}
          onChange={(e) => onChange("college", e.target.value)}
          placeholder="e.g. MIT World Peace University, Pune"
          className={inputClass(Boolean(errors.college))}
        />
        {errors.college && (
          <p id="college-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
            {errors.college}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="branch" className="block text-[14px] font-medium text-[#F3F2EE]">
          Branch or course <span aria-hidden="true" className="text-[#D94B4B]">*</span>
        </label>
        <input
          id="branch"
          name="branch"
          type="text"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.branch)}
          aria-describedby={errors.branch ? "branch-error" : undefined}
          value={values.branch}
          onChange={(e) => onChange("branch", e.target.value)}
          placeholder="e.g. B.Tech Computer Science"
          className={inputClass(Boolean(errors.branch))}
        />
        {errors.branch && (
          <p id="branch-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
            {errors.branch}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="academicYear" className="block text-[14px] font-medium text-[#F3F2EE]">
          Academic year <span aria-hidden="true" className="text-[#D94B4B]">*</span>
        </label>
        <select
          id="academicYear"
          name="academicYear"
          required
          aria-required="true"
          aria-invalid={Boolean(errors.academicYear)}
          aria-describedby={errors.academicYear ? "academicYear-error" : undefined}
          value={values.academicYear}
          onChange={(e) => onChange("academicYear", e.target.value)}
          className={inputClass(Boolean(errors.academicYear))}
        >
          <option value="">Select academic year</option>
          {academicYears.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        {errors.academicYear && (
          <p id="academicYear-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
            {errors.academicYear}
          </p>
        )}
      </div>

      {collectPrn && (
        <div>
          <label htmlFor="prn" className="block text-[14px] font-medium text-[#F3F2EE]">
            {prnLabel}{" "}
            {requirePrn ? (
              <span aria-hidden="true" className="text-[#D94B4B]">*</span>
            ) : (
              <span className="font-normal text-[rgba(243,242,238,0.5)]">(optional)</span>
            )}
          </label>
          <input
            id="prn"
            name="prn"
            type="text"
            required={requirePrn}
            aria-required={requirePrn}
            aria-invalid={Boolean(errors.prn)}
            value={values.prn}
            onChange={(e) => onChange("prn", e.target.value)}
            placeholder={prnPlaceholder}
            className={inputClass(Boolean(errors.prn))}
          />
          {errors.prn && (
            <p id="prn-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
              {errors.prn}
            </p>
          )}
        </div>
      )}

      {collectDepartment && (
        <div>
          <label htmlFor="department" className="block text-[14px] font-medium text-[#F3F2EE]">
            {departmentLabel}{" "}
            {requireDepartment ? (
              <span aria-hidden="true" className="text-[#D94B4B]">*</span>
            ) : (
              <span className="font-normal text-[rgba(243,242,238,0.5)]">(optional)</span>
            )}
          </label>
          <input
            id="department"
            name="department"
            type="text"
            required={requireDepartment}
            aria-required={requireDepartment}
            aria-invalid={Boolean(errors.department)}
            value={values.department}
            onChange={(e) => onChange("department", e.target.value)}
            placeholder={departmentPlaceholder}
            className={inputClass(Boolean(errors.department))}
          />
          {errors.department && (
            <p id="department-error" className="mt-1.5 text-[13px] text-[#D94B4B]">
              {errors.department}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
