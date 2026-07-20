import {
  BatteryCharging,
  RefreshCw,
  Wind,
  Home,
  ArrowRight,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const products = [
  {
    slug: "e-rickshaw-battery",
    icon: BatteryCharging,
    label: "E-Rickshaw",
    sublabel: "Lithium Battery",
    description:
      "Smart BMS + IoT intelligence. Replaces lead-acid with 100+ km range and fast charge.",
    accent: "#4CAF50",
    accentBg: "rgba(76,175,80,0.10)",
    accentBorder: "rgba(76,175,80,0.25)",
  },
  {
    slug: "battery-swapping",
    icon: RefreshCw,
    label: "Battery Swapping",
    sublabel: "System",
    description:
      "Instant swap under 60 seconds. GPS-tracked, QR-authenticated, Razorpay subscriptions.",
    accent: "#4CAF50",
    accentBg: "rgba(76,175,80,0.08)",
    accentBorder: "rgba(76,175,80,0.20)",
  },
  {
    slug: "bldc-fan",
    icon: Wind,
    label: "BLDC Fan",
    sublabel: "Home Appliance",
    description:
      "Ultra-low power, whisper-silent, inverter-compatible. Built for rural and urban homes.",
    accent: "#4CAF50",
    accentBg: "rgba(76,175,80,0.08)",
    accentBorder: "rgba(76,175,80,0.20)",
  },
  {
    slug: "home-inverter",
    icon: Home,
    label: "Home Inverter",
    sublabel: "System",
    description:
      "Lithium-compatible, smart backup, fast switching. Intelligent power for every household.",
    accent: "#4CAF50",
    accentBg: "rgba(76,175,80,0.10)",
    accentBorder: "rgba(76,175,80,0.25)",
  },
];

export function EcosystemSection() {
  return (
    <section className="relative overflow-hidden bg-[#EDE8DC] py-10 md:py-20">

      {/* Background orbs */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(76,175,80,0.07) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[320px] w-[320px] rounded-full blur-[100px]"
        style={{ background: "radial-gradient(circle, rgba(46,125,50,0.08) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Dot grid */}
      <div className="hero-dot-grid absolute inset-0 opacity-20" aria-hidden="true" />

      <Container className="relative z-10">

        {/* Section header */}
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
            <Layers className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            The Ecosystem
          </span>
          <h2 className="font-headline mt-4 sm:mt-5 max-w-2xl text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl">
            One Platform.{" "}
            <span
              className="text-[#2E7D32]"
              style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "currentColor" }}
            >
              Four Solutions.
            </span>
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#6B6760]">
            Every product in the JEOSWAP lineup is engineered to connect — sharing intelligence,
            data, and infrastructure to form India&apos;s most complete smart energy platform.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map(({ slug, icon: Icon, label, sublabel, description, accentBg, accentBorder }) => (
            <Link
              key={slug}
              href={`/products/${slug}`}
              className="group relative flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-[#E5DFD2] bg-[#F5F2EA] p-4 sm:p-6 transition-colors hover:border-[#4CAF50]/40 hover:bg-[#EDE8DC]"
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 0%, rgba(76,175,80,0.08) 0%, transparent 70%)",
                }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="mb-3 sm:mb-5 inline-flex items-center justify-center self-start rounded-lg sm:rounded-xl p-2 sm:p-3 transition-colors"
                style={{ background: accentBg, border: `1px solid ${accentBorder}` }}
              >
                <Icon className="h-4 w-4 sm:h-6 sm:w-6 text-[#2E7D32]" aria-hidden="true" />
              </div>

              {/* Labels */}
              <p className="text-[9px] sm:text-xs font-bold uppercase tracking-widest text-[#9A958A]">
                {sublabel}
              </p>
              <h3 className="font-headline mt-1 text-[13px] sm:text-xl font-bold text-[#1A1A1A]">{label}</h3>

              {/* Description */}
              <p className="mt-2 sm:mt-3 flex-1 text-[10px] sm:text-sm leading-snug sm:leading-relaxed text-[#6B6760]">{description}</p>

              {/* Arrow link */}
              <div className="mt-3 sm:mt-5 flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold text-[#2E7D32] transition-colors group-hover:text-[#43A047]">
                Learn more
                <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        {/* Connector visual — center label */}
        <div className="my-8 sm:my-10 flex items-center gap-3 sm:gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#1E2E1E] to-[#4CAF50]/30" />
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#4CAF50]/20 bg-[#4CAF50]/5 px-3 sm:px-4 py-1 sm:py-1.5">
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#4CAF50]" />
            </span>
            <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-widest text-[#2E7D32]">
              All Connected
            </span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#1E2E1E] to-[#4CAF50]/30" />
        </div>

        {/* CTA row */}
        <div className="flex flex-col items-center gap-3 sm:gap-4 text-center sm:flex-row sm:justify-center px-4 sm:px-0">
          <Link
            href="/products"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-1.5 sm:gap-2 rounded-full bg-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
          >
            See All Products
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/dealers"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-1.5 sm:gap-2 rounded-full border border-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
          >
            Find a Dealer
          </Link>
        </div>

      </Container>
    </section>
  );
}
