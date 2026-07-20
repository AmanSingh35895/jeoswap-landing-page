"use client";

import { FormEvent, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import { submitForm } from "@/lib/form-utils";
import { CityInput } from "@/components/ui/city-input";

type StatusType = "idle" | "loading" | "success" | "error";
type FormStatus = { type: StatusType; message: string };
type FieldErrors = Record<string, string>;

const INFRASTRUCTURE_OPTIONS = [
  "Select infrastructure type",
  "Petrol Station",
  "Parking Lot",
  "Commercial Property",
  "Residential Complex",
  "Other",
];

function validateDealerForm(data: Record<string, string>): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!data.company || data.company.trim().length < 2) {
    errors.company = "Company name is required.";
  }
  if (!data.phone || data.phone.trim().length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!data.email || !data.email.includes("@") || data.email.length < 5) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.location || data.location.trim().length < 2) {
    errors.location = "Please enter your city or location.";
  }
  if (
    !data.infrastructureType ||
    data.infrastructureType === "Select infrastructure type"
  ) {
    errors.infrastructureType = "Please select an infrastructure type.";
  }

  return errors;
}

export function DealerApplicationForm() {
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const [location, setLocation] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  function handleBlur(fieldName: string) {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    const data: Record<string, string> = {};
    formData.forEach((v, k) => (data[k] = v.toString()));
    data.location = location;
    const errors = validateDealerForm(data);
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (errors[fieldName]) {
        next[fieldName] = errors[fieldName];
      } else {
        delete next[fieldName];
      }
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data: Record<string, string> = {};
    formData.forEach((v, k) => (data[k] = v.toString()));
    data.location = location;

    const errors = validateDealerForm(data);
    setFieldErrors(errors);
    setTouched({
      name: true,
      company: true,
      phone: true,
      email: true,
      location: true,
      infrastructureType: true,
    });

    if (Object.keys(errors).length > 0) return;

    setStatus({ type: "loading", message: "Submitting request..." });

    const payload = {
      formType: "partner" as const,
      origin: "dealers-page",
      name: data.name,
      company: data.company,
      location: location,
      infrastructureType: data.infrastructureType,
    };

    try {
      await submitForm(payload);
      setStatus({
        type: "success",
        message: "Application submitted! Our team will reach out within 48 hours.",
      });
      formRef.current?.reset();
      setLocation("");
      setFieldErrors({});
      setTouched({});
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to submit your request right now. Please try again.",
      });
    }
  }

  return (
    <form
      ref={formRef}
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Full Name */}
      <Field label="Full Name" error={touched.name ? fieldErrors.name : undefined}>
        <input
          name="name"
          type="text"
          required
          placeholder="Rajesh Sharma"
          onBlur={() => handleBlur("name")}
          className={inputClasses(!!touched.name && !!fieldErrors.name)}
        />
      </Field>

      {/* Company Name */}
      <Field label="Company Name" error={touched.company ? fieldErrors.company : undefined}>
        <input
          name="company"
          type="text"
          required
          placeholder="Green Energy Pvt Ltd"
          onBlur={() => handleBlur("company")}
          className={inputClasses(!!touched.company && !!fieldErrors.company)}
        />
      </Field>

      {/* Phone */}
      <Field label="Phone" error={touched.phone ? fieldErrors.phone : undefined}>
        <input
          name="phone"
          type="tel"
          required
          placeholder="+91 98765 43210"
          onBlur={() => handleBlur("phone")}
          className={inputClasses(!!touched.phone && !!fieldErrors.phone)}
        />
      </Field>

      {/* Email */}
      <Field label="Email" error={touched.email ? fieldErrors.email : undefined}>
        <input
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          onBlur={() => handleBlur("email")}
          className={inputClasses(!!touched.email && !!fieldErrors.email)}
        />
      </Field>

      {/* City / Location */}
      <Field
        label="City / Location"
        error={touched.location ? fieldErrors.location : undefined}
      >
        <CityInput
          name="location"
          value={location}
          onChange={(v) => {
            setLocation(v);
            if (fieldErrors.location && v.trim().length >= 2) {
              setFieldErrors((prev) => {
                const next = { ...prev };
                delete next.location;
                return next;
              });
            }
          }}
          placeholder="Delhi, India"
          required
          error={touched.location ? fieldErrors.location : undefined}
          theme="dark"
        />
      </Field>

      {/* Infrastructure Type */}
      <Field
        label="Infrastructure Type"
        error={touched.infrastructureType ? fieldErrors.infrastructureType : undefined}
      >
        <select
          name="infrastructureType"
          required
          onBlur={() => handleBlur("infrastructureType")}
          className={`w-full appearance-none rounded-lg border ${
            !!touched.infrastructureType && !!fieldErrors.infrastructureType
              ? "border-rose-400/60 ring-1 ring-rose-400/30"
              : "border-[#E5DFD2]"
          } bg-[#EDE8DC] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-[15px] text-[#1A1A1A] outline-none transition-all focus:border-transparent focus:ring-2 ${
            !!touched.infrastructureType && !!fieldErrors.infrastructureType
              ? "focus:ring-rose-400"
              : "focus:ring-[#4CAF50]"
          }`}
        >
          {INFRASTRUCTURE_OPTIONS.map((option) => (
            <option
              key={option}
              value={option}
              disabled={option === "Select infrastructure type"}
              className="bg-[#EDE8DC] text-[#1A1A1A]"
            >
              {option}
            </option>
          ))}
        </select>
      </Field>

      {/* Message — full width */}
      <div className="md:col-span-2">
        <Field label="Message (Optional)">
          <textarea
            name="message"
            rows={3}
            placeholder="Tell us about your property, existing infrastructure, or any questions..."
            className={`${inputClasses(false)} resize-none`}
          />
        </Field>
      </div>

      {/* Submit */}
      <div className="mt-2 md:col-span-2">
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2 sm:px-6 sm:py-2.5 text-sm sm:text-[15px] font-medium text-white transition-colors hover:bg-[#43A047] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.type === "loading" ? "Submitting…" : "Submit Partnership Request"}
        </button>

        {status.type === "success" && (
          <p className="mt-4 text-center text-sm font-medium text-[#2E7D32]">
            {status.message}
          </p>
        )}
        {status.type === "error" && (
          <p className="mt-4 text-center text-sm font-medium text-rose-400">
            {status.message}
          </p>
        )}

        <p className="mt-4 text-center text-xs italic text-[#9A958A]">
          By submitting, you agree to our terms of service and privacy policy.
        </p>
      </div>
    </form>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full rounded-lg border ${
    hasError ? "border-rose-400/60 ring-1 ring-rose-400/30" : "border-[#E5DFD2]"
  } bg-[#EDE8DC] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-[15px] text-[#1A1A1A] placeholder-[#9A958A] outline-none transition-all focus:border-transparent focus:ring-2 ${
    hasError ? "focus:ring-rose-400" : "focus:ring-[#4CAF50]"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="ml-0.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] text-[#9A958A]">
        {label}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-rose-400">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
