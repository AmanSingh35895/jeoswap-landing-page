"use client";

import { FormEvent, useRef, useState } from "react";
import { AlertCircle, ChevronDown, Send, CheckCircle2, Package } from "lucide-react";
import { Container } from "@/components/ui/container";
import { submitForm } from "@/lib/form-utils";

type StatusType = "idle" | "loading" | "success" | "error";
type FormStatus = { type: StatusType; message: string };
type FieldErrors = Record<string, string>;

const productOptions = [
  { value: "", label: "Select a product…" },
  { value: "bldc-fan", label: "BLDC Fan" },
  { value: "home-inverter-800", label: "Home Inverter 800VA" },
  { value: "home-inverter-1500", label: "Home Inverter 1500VA" },
  { value: "e-rickshaw-battery", label: "E-Rickshaw Battery 48V" },
  { value: "mixed", label: "Multiple Products / Mixed Order" },
];

const quantityOptions = [
  { value: "", label: "Select quantity range…" },
  { value: "1-5", label: "1 – 5 units" },
  { value: "6-20", label: "6 – 20 units" },
  { value: "21-100", label: "21 – 100 units" },
  { value: "100+", label: "100+ units (Fleet / Dealer)" },
];

function validateEnquiryForm(data: Record<string, string>): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name || data.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";
  if (!data.phone || !/^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, "")))
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!data.productInterest || data.productInterest === "")
    errors.productInterest = "Please select a product.";
  if (!data.quantity || data.quantity === "")
    errors.quantity = "Please select a quantity range.";
  return errors;
}

function inputClasses(hasError: boolean) {
  return [
    "w-full rounded-xl border",
    hasError
      ? "border-rose-500/50 bg-rose-500/10 focus:border-rose-500 focus:shadow-[0_0_0_3px_rgba(244,63,94,0.15)]"
      : "border-[#E5DFD2] bg-white focus:border-[#4CAF50] focus:shadow-[0_0_0_3px_rgba(76,175,80,0.15)] hover:border-[#2E3E2E]",
    "px-4 py-3.5 text-[#1A1A1A] outline-none transition-all placeholder:text-[#9A958A]",
    "appearance-none",
  ].join(" ");
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-[#6B6760]">
        {label}
        {required && <span className="ml-1 text-[#2E7D32]">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function StoreCtaSection() {
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  function handleBlur(fieldName: string) {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    if (!formRef.current) return;
    const fd = new FormData(formRef.current);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => (data[k] = v.toString()));
    const errors = validateEnquiryForm(data);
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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    fd.forEach((v, k) => (data[k] = v.toString()));

    const allTouched = Object.fromEntries(Object.keys(data).map((k) => [k, true]));
    setTouched(allTouched);
    const errors = validateEnquiryForm(data);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus({ type: "loading", message: "Sending enquiry…" });

    try {
      await submitForm({
        formType: "store-enquiry",
        name: data.name,
        phone: data.phone,
        email: data.email,
        productInterest: data.productInterest,
        quantity: data.quantity,
        origin: "store-page",
      });
      setStatus({ type: "success", message: "Enquiry received! Our team will call you within 24 hours." });
      formRef.current?.reset();
      setFieldErrors({});
      setTouched({});
    } catch (err) {
      setStatus({
        type: "error",
        message: err instanceof Error ? err.message : "Unable to send your enquiry right now. Please try again.",
      });
    }
  }

  return (
    <section id="bulk-order" className="bg-[#EDE8DC] py-12 md:py-20">
      <Container>
        <div className="mx-auto max-w-5xl">

          {/* Section header */}
          <div className="mb-8 sm:mb-12 text-center">
            <span className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              <Package className="h-3.5 w-3.5" />
              Bulk Orders &amp; Dealer Pricing
            </span>
            <h2 className="font-headline mt-2 sm:mt-4 text-2xl font-bold leading-tight text-[#1A1A1A] sm:text-3xl md:text-4xl">
              Order at Scale, Save More
            </h2>
            <p className="mx-auto mt-2 sm:mt-4 max-w-xl text-[14px] sm:text-base leading-relaxed text-[#6B6760]">
              Fleet operators, dealers, and households — tell us what you need and our team
              will get back to you with the best pricing within 24 hours.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#E5DFD2] bg-[#F5F2EA]">

            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#4CAF50] to-transparent" />

            <div className="grid grid-cols-1 gap-0 lg:grid-cols-5">

              {/* Left info panel */}
              <div className="flex flex-col gap-4 sm:gap-6 border-b border-[#E5DFD2] p-5 sm:p-6 lg:col-span-2 lg:border-b-0 lg:border-r lg:p-10">
                <h3 className="font-headline text-xl font-bold text-[#1A1A1A]">
                  Why Order Directly?
                </h3>

                {[
                  {
                    title: "Best-in-class pricing",
                    desc: "Cut out the middlemen. Factory-direct pricing with volume tiers.",
                  },
                  {
                    title: "Pan-India delivery",
                    desc: "We ship to 500+ PIN codes. Fleet orders get dedicated logistics support.",
                  },
                  {
                    title: "Dealer network",
                    desc: "Become an authorised JEOSWAP dealer and access exclusive margins.",
                  },
                  {
                    title: "After-sales service",
                    desc: "Dedicated account manager + on-site warranty support.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#4CAF50]/15">
                      <svg
                        className="h-3.5 w-3.5 text-[#2E7D32]"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8.25 6.2 11 12.5 5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1A1A]">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#9A958A]">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {/* Contact note */}
                <div className="mt-2 rounded-xl glass-warm p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">Direct Contact</p>
                  <a
                    href="mailto:contact@jeoswap.com"
                    className="mt-1 block text-sm font-semibold text-[#1A1A1A] hover:text-[#2E7D32] transition-colors"
                  >
                    contact@jeoswap.com
                  </a>
                  <p className="mt-1 text-xs text-[#9A958A]">JEOSWAP</p>
                </div>
              </div>

              {/* Right form panel */}
              <div className="p-5 sm:p-8 lg:col-span-3 lg:p-10">
                {status.type === "success" ? (
                  <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#4CAF50]/20">
                      <CheckCircle2 className="h-8 w-8 text-[#2E7D32]" />
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-[#1A1A1A]">
                      Enquiry Received!
                    </h3>
                    <p className="max-w-sm text-base text-[#6B6760]">{status.message}</p>
                    <button
                      type="button"
                      onClick={() => setStatus({ type: "idle", message: "" })}
                      className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#4CAF50] px-6 py-2.5 text-sm font-semibold text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 sm:gap-5">
                    <h3 className="font-headline text-xl font-bold text-[#1A1A1A]">
                      Send an Enquiry
                    </h3>

                    {/* Row 1: Name + Phone */}
                    <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                      <Field
                        label="Full Name"
                        htmlFor="name"
                        required
                        error={touched.name ? fieldErrors.name : undefined}
                      >
                        <input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Rahul Sharma"
                          onBlur={() => handleBlur("name")}
                          className={inputClasses(touched.name && !!fieldErrors.name)}
                        />
                      </Field>

                      <Field
                        label="Phone Number"
                        htmlFor="phone"
                        required
                        error={touched.phone ? fieldErrors.phone : undefined}
                      >
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="9876543210"
                          maxLength={10}
                          onBlur={() => handleBlur("phone")}
                          className={inputClasses(touched.phone && !!fieldErrors.phone)}
                        />
                      </Field>
                    </div>

                    {/* Row 2: Email */}
                    <Field
                      label="Email Address"
                      htmlFor="email"
                      required
                      error={touched.email ? fieldErrors.email : undefined}
                    >
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="rahul@example.com"
                        onBlur={() => handleBlur("email")}
                        className={inputClasses(touched.email && !!fieldErrors.email)}
                      />
                    </Field>

                    {/* Row 3: Product Interest + Quantity */}
                    <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                      <Field
                        label="Product Interest"
                        htmlFor="productInterest"
                        required
                        error={touched.productInterest ? fieldErrors.productInterest : undefined}
                      >
                        <div className="relative">
                          <select
                            id="productInterest"
                            name="productInterest"
                            defaultValue=""
                            onBlur={() => handleBlur("productInterest")}
                            className={`${inputClasses(touched.productInterest && !!fieldErrors.productInterest)} pr-10`}
                          >
                            {productOptions.map((opt) => (
                              <option
                                key={opt.value}
                                value={opt.value}
                                disabled={opt.value === ""}
                                className="bg-[#F5F2EA] text-[#1A1A1A]"
                              >
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A958A]" />
                        </div>
                      </Field>

                      <Field
                        label="Quantity Required"
                        htmlFor="quantity"
                        required
                        error={touched.quantity ? fieldErrors.quantity : undefined}
                      >
                        <div className="relative">
                          <select
                            id="quantity"
                            name="quantity"
                            defaultValue=""
                            onBlur={() => handleBlur("quantity")}
                            className={`${inputClasses(touched.quantity && !!fieldErrors.quantity)} pr-10`}
                          >
                            {quantityOptions.map((opt) => (
                              <option
                                key={opt.value}
                                value={opt.value}
                                disabled={opt.value === ""}
                                className="bg-[#F5F2EA] text-[#1A1A1A]"
                              >
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A958A]" />
                        </div>
                      </Field>
                    </div>

                    {/* Submit */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={status.type === "loading"}
                        className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#4CAF50] py-3 text-[15px] font-bold text-[#1A1A1A] transition-all hover:bg-[#43A047] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] transition-transform duration-700 group-hover:translate-x-[100%]" />
                        <span>{status.type === "loading" ? "Sending…" : "Send Enquiry"}</span>
                        {status.type !== "loading" && <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
                      </button>

                      {status.type === "error" && (
                        <p className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 py-3 text-sm font-medium text-rose-400">
                          <AlertCircle className="h-4 w-4 flex-shrink-0" />
                          {status.message}
                        </p>
                      )}

                      <p className="mt-4 text-center text-xs text-[#9A958A]">
                        By submitting you agree to our{" "}
                        <a href="/legal/privacy" className="underline hover:text-[#6B6760]">
                          Privacy Policy
                        </a>
                        . We never share your data.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
