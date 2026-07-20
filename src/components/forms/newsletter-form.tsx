"use client";

import { FormEvent, useRef, useState } from "react";
import { submitForm } from "@/lib/form-utils";

type StatusType = "idle" | "loading" | "success" | "error";

type FormStatus = {
  type: StatusType;
  message: string;
};

export function NewsletterForm() {
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "loading", message: "Subscribing..." });

    const formData = new FormData(event.currentTarget);
    const payload = {
      formType: "newsletter" as const,
      origin: "media-page",
      email: formData.get("email")?.toString() ?? "",
    };

    try {
      await submitForm(payload);
      setStatus({ type: "success", message: "You're subscribed! Watch your inbox for updates." });
      formRef.current?.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to subscribe right now. Please try again.",
      });
    }
  }

  return (
    <div>
      <form
        ref={formRef}
        className="flex flex-col gap-3"
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Email input */}
        <input
          name="email"
          type="email"
          placeholder="Enter your email address"
          required
          disabled={status.type === "loading"}
          className="w-full rounded-full border border-[#E5DFD2] bg-[#F5F2EA] px-6 py-4 text-sm text-[#1A1A1A] outline-none ring-0 placeholder:text-[#9A958A] transition-colors focus:border-[#4CAF50]/60 disabled:opacity-60"
        />

        {/* City input */}
        <input
          name="city"
          type="text"
          placeholder="Your city (optional)"
          disabled={status.type === "loading"}
          className="w-full rounded-full border border-[#E5DFD2] bg-[#F5F2EA] px-6 py-4 text-sm text-[#1A1A1A] outline-none ring-0 placeholder:text-[#9A958A] transition-colors focus:border-[#4CAF50]/60 disabled:opacity-60"
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.type === "loading" ? "Subscribing..." : "Subscribe"}
        </button>
      </form>

      {/* Status messages */}
      {status.type === "success" && (
        <p className="mt-3 text-sm font-medium text-[#2E7D32]">{status.message}</p>
      )}
      {status.type === "error" && (
        <p className="mt-3 text-sm font-medium text-rose-400">{status.message}</p>
      )}
    </div>
  );
}
