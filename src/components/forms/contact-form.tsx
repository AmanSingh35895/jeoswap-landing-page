"use client";

import { FormEvent, useRef, useState } from "react";
import { ChevronDown, Send, AlertCircle } from "lucide-react";
import { submitForm } from "@/lib/form-utils";
import { contactSubjects } from "@/data/contact";
import { PhoneInput } from "@/components/ui/phone-input";

const initialStatus = { type: "idle", message: "" } as const;

type StatusType = "idle" | "loading" | "success" | "error";

type FormStatus = {
  type: StatusType;
  message: string;
};

type FieldErrors = Record<string, string>;

function validateContactForm(data: Record<string, string>): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.subject || data.subject.trim().length === 0) {
    errors.subject = "Please select a subject.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>(initialStatus);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  function handleBlur(fieldName: string) {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));

    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    const data: Record<string, string> = {};
    formData.forEach((v, k) => (data[k] = v.toString()));

    const errors = validateContactForm(data);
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

    // Validate all fields
    const errors = validateContactForm(data);
    setFieldErrors(errors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(errors).length > 0) return;

    setStatus({ type: "loading", message: "Sending message..." });

    const payload = {
      formType: "contact" as const,
      origin: "contact-page",
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      subject: data.subject,
      message: data.message,
    };

    try {
      await submitForm(payload);
      setStatus({ type: "success", message: "Your message was sent successfully." });
      formRef.current?.reset();
      setFieldErrors({});
      setTouched({});
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message right now.",
      });
    }
  }

  return (
    <form ref={formRef} className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Full Name" htmlFor="name" error={touched.name ? fieldErrors.name : undefined}>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="John Doe"
            onBlur={() => handleBlur("name")}
            className={inputClasses(touched.name && !!fieldErrors.name)}
          />
        </Field>
        <Field label="Work Email" htmlFor="email" error={touched.email ? fieldErrors.email : undefined}>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="john@company.com"
            onBlur={() => handleBlur("email")}
            className={inputClasses(touched.email && !!fieldErrors.email)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Field label="Phone Number" htmlFor="phone">
          <PhoneInput
            id="phone"
            name="phone"
            placeholder="Phone number"
          />
        </Field>
        <Field label="Subject" htmlFor="subject">
          <div className="relative">
            <select
              id="subject"
              name="subject"
              className={`w-full appearance-none ${inputClasses(false)}`}
              defaultValue={contactSubjects[0]?.value}
            >
              {contactSubjects.map((option) => (
                <option key={option.value} value={option.value} className="bg-[#EDE8DC] text-[#1A1A1A]">
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-5 h-4 w-4 -translate-y-1/2 text-[#9A958A]" />
          </div>
        </Field>
      </div>

      <Field label="Message" htmlFor="message" error={touched.message ? fieldErrors.message : undefined}>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="How can we help you?"
          onBlur={() => handleBlur("message")}
          className={`resize-none ${inputClasses(touched.message && !!fieldErrors.message)}`}
        />
      </Field>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg sm:rounded-xl bg-[#4CAF50] py-3 sm:py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(76,175,80,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#43A047] hover:shadow-[0_12px_28px_rgba(76,175,80,0.35)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] transition-transform duration-700 group-hover:translate-x-[100%]" />
          <span>{status.type === "loading" ? "Sending..." : "Send Message"}</span>
          <Send className={`h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform ${status.type !== "loading" && "group-hover:-mt-1 group-hover:translate-x-1"}`} />
        </button>
        {status.type === "success" ? (
          <p className="mt-3 sm:mt-4 rounded-lg sm:rounded-xl bg-emerald-50 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-emerald-700 border border-emerald-100">
            {status.message}
          </p>
        ) : null}
        {status.type === "error" ? (
          <p className="mt-3 sm:mt-4 rounded-lg sm:rounded-xl bg-rose-50 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-rose-600 border border-rose-100">
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full rounded-lg sm:rounded-xl border ${
    hasError
      ? "border-rose-500/50 bg-rose-50/50"
      : "border-transparent bg-[#1A1A1A]/[0.03]"
  } px-4 py-3 sm:px-5 sm:py-3.5 text-xs sm:text-[15px] text-[#1A1A1A] outline-none transition-all placeholder:text-[#9A958A] ${
    hasError
      ? "focus:border-rose-500 focus:bg-white focus:shadow-[0_4px_16px_rgba(244,63,94,0.08)]"
      : "focus:border-[#4CAF50]/30 focus:bg-white focus:shadow-[0_4px_16px_rgba(76,175,80,0.08)] hover:bg-[#1A1A1A]/[0.05]"
  }`;
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <label htmlFor={htmlFor} className="text-xs sm:text-sm font-semibold text-[#6B6760]">
        {label}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold text-rose-600">
          <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
