"use client";

import { FormEvent, useRef, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { submitForm } from "@/lib/form-utils";
import { CityInput } from "@/components/ui/city-input";

type StatusType = "idle" | "loading" | "success" | "error";

type FormStatus = {
  type: StatusType;
  message: string;
};

type FieldErrors = Record<string, string>;

function validateEarlyAccess(data: Record<string, string>): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.currentCity || data.currentCity.trim().length < 2) {
    errors.currentCity = "Please enter your city.";
  }

  return errors;
}

interface EarlyAccessFormProps {
  /** "dark" for dark-bg form cards, "light" (default) for white-bg cards */
  theme?: "light" | "dark";
}

export function EarlyAccessForm({ theme = "light" }: EarlyAccessFormProps) {
  const isDark = theme === "dark";
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const [currentCity, setCurrentCity] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  function handleBlur(fieldName: string) {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));

    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    const data: Record<string, string> = {};
    formData.forEach((v, k) => (data[k] = v.toString()));
    data.currentCity = currentCity;

    const errors = validateEarlyAccess(data);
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
    data.currentCity = currentCity;

    const errors = validateEarlyAccess(data);
    setFieldErrors(errors);
    setTouched({ name: true, email: true, currentCity: true });

    if (Object.keys(errors).length > 0) return;

    setStatus({ type: "loading", message: "Joining waitlist..." });

    const payload = {
      formType: "early-access" as const,
      origin: "early-access-page",
      name: data.name,
      email: data.email,
      currentCity: currentCity,
    };

    try {
      await submitForm(payload);
      setStatus({ type: "success", message: "You're on the list! We'll notify you first." });
      formRef.current?.reset();
      setCurrentCity("");
      setFieldErrors({});
      setTouched({});
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to join the waitlist right now.",
      });
    }
  }

  return (
    <form ref={formRef} className="space-y-5" onSubmit={handleSubmit} noValidate>
      <Field label="Full Name" error={touched.name ? fieldErrors.name : undefined} isDark={isDark}>
        <input
          name="name"
          type="text"
          placeholder="Rahul Sharma"
          required
          onBlur={() => handleBlur("name")}
          className={inputClasses(isDark, touched.name && !!fieldErrors.name)}
        />
      </Field>

      <Field label="Email Address" error={touched.email ? fieldErrors.email : undefined} isDark={isDark}>
        <input
          name="email"
          type="email"
          placeholder="rahul@example.com"
          required
          onBlur={() => handleBlur("email")}
          className={inputClasses(isDark, touched.email && !!fieldErrors.email)}
        />
      </Field>

      <Field label="Current City" error={touched.currentCity ? fieldErrors.currentCity : undefined} isDark={isDark}>
        <CityInput
          name="currentCity"
          value={currentCity}
          onChange={(v) => {
            setCurrentCity(v);
            if (fieldErrors.currentCity && v.trim().length >= 2) {
              setFieldErrors((prev) => {
                const next = { ...prev };
                delete next.currentCity;
                return next;
              });
            }
          }}
          placeholder="Delhi, Mumbai, Patna…"
          required
          error={touched.currentCity ? fieldErrors.currentCity : undefined}
          theme={isDark ? "dark" : "light"}
        />
      </Field>

      <button
        type="submit"
        disabled={status.type === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4CAF50] py-2.5 sm:py-3 text-sm sm:text-[15px] font-bold text-[#1A1A1A] transition-colors hover:bg-[#43A047] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status.type === "loading" ? "Joining…" : "Join Waitlist — It's Free"}
      </button>

      {status.type === "success" && (
        <p className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-[#2E7D32]">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
          {status.message}
        </p>
      )}

      {status.type === "error" && (
        <p className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-rose-500">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {status.message}
        </p>
      )}

      <p className="mt-4 text-center text-[10px] text-[#9A958A]">
        By joining, you agree to receive launch updates from JEOSWAP. You can
        opt-out anytime.
      </p>
    </form>
  );
}

function inputClasses(isDark: boolean, hasError: boolean) {
  if (isDark) {
    return [
      "w-full rounded-lg border px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-[15px] text-[#1A1A1A] outline-none transition-all placeholder:text-[#9A958A]",
      "bg-white",
      hasError
        ? "border-rose-500/60 ring-1 ring-rose-500/30 focus:border-rose-500 focus:ring-rose-500/50"
        : "border-[#E5DFD2] focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]/30",
    ].join(" ");
  }
  return [
    "w-full rounded-lg border px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-[15px] text-[#1A1A1A] outline-none transition-all placeholder:text-[#6B6760]",
    "bg-white",
    hasError
      ? "border-rose-400 ring-1 ring-rose-400/30 focus:border-rose-500 focus:ring-rose-500/40"
      : "border-[#E5DFD2] focus:border-[#4CAF50] focus:ring-1 focus:ring-[#4CAF50]/30",
  ].join(" ");
}

function Field({
  label,
  error,
  isDark,
  children,
}: {
  label: string;
  error?: string;
  isDark: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        className={`mb-1.5 ml-1 block text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${
          isDark ? "text-[#6B6760]" : "text-[#6B6760]"
        }`}
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-rose-500">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
