import {
  ArrowRight,
  Battery,
  CheckCircle2,
  Home,
  MapPin,
  RefreshCw,
  Wind,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/ui/section-intro";

type SpecItem = { label: string; value: string };

type ProductCard = {
  slug: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  audience: string;
  icon: ReactNode;
  accentColor: string;
  features: string[];
  specs: SpecItem[];
  ctaLabel: string;
  badge?: string;
};

const products: ProductCard[] = [
  {
    slug: "e-rickshaw-battery",
    category: "Electric Vehicle",
    title: "E-Rickshaw Lithium Battery",
    tagline: "Drop-in lead-acid replacement. Zero compromise.",
    description:
      "JEOSWAP's lithium iron phosphate (LFP) battery is engineered to replace lead-acid packs in all major e-rickshaw models. Lighter, longer-lasting, and smarter — it delivers consistent power across full shifts without range anxiety.",
    audience: "E-Rickshaw Drivers & Fleet Operators",
    icon: <Battery className="h-7 w-7" />,
    accentColor: "#4CAF50",
    badge: "Most Popular",
    features: [
      "100+ km real-world range per charge",
      "Smart BMS with cell-level protection",
      "IoT telemetry — live SOC, health & location",
      "Fast charge: 0 → 80% in under 3 hours",
      "2,000+ charge cycle lifespan",
      "Drop-in compatible — no rewiring needed",
      "Waterproof IP67 enclosure",
      "Overcharge, over-discharge & short-circuit protection",
    ],
    specs: [
      { label: "Capacity", value: "100 Ah / 48 V" },
      { label: "Range", value: "100+ km" },
      { label: "Charge Time", value: "< 3 hrs" },
      { label: "Cycle Life", value: "2,000+" },
    ],
    ctaLabel: "Explore Battery",
  },
  {
    slug: "battery-swapping",
    category: "Infrastructure",
    title: "Battery Swapping System",
    tagline: "Swap in 60 seconds. Back on the road instantly.",
    description:
      "JEOSWAP's swapping infrastructure lets drivers exchange depleted batteries for fully charged ones in under a minute — eliminating charging downtime entirely. QR authentication, GPS tracking, and Razorpay-powered subscriptions make it the fastest and most affordable refuelling model in India.",
    audience: "Drivers, Fleet Operators & Station Owners",
    icon: <RefreshCw className="h-7 w-7" />,
    accentColor: "#4CAF50",
    features: [
      "Instant swap under 60 seconds",
      "QR code authentication at every station",
      "GPS-enabled battery location tracking",
      "Razorpay-integrated subscription plans",
      "Real-time station availability via JEOSWAP app",
      "Remote station monitoring & diagnostics",
      "Automated billing & usage reports",
      "120+ stations and growing across 15+ cities",
    ],
    specs: [
      { label: "Swap Time", value: "< 60 sec" },
      { label: "Stations", value: "120+" },
      { label: "Cities", value: "15+" },
      { label: "Uptime", value: "99.2%" },
    ],
    ctaLabel: "Explore Swapping",
  },
  {
    slug: "bldc-fan",
    category: "Home Appliance",
    title: "BLDC Ceiling Fan",
    tagline: "70% less power. Whisper-quiet. Inverter-ready.",
    description:
      "The JEOSWAP BLDC (Brushless DC) ceiling fan uses permanent magnet motor technology to deliver powerful airflow at a fraction of conventional fan energy consumption. Runs flawlessly on inverters and solar setups — ideal for both rural and urban Indian homes.",
    audience: "Rural & Urban Households",
    icon: <Wind className="h-7 w-7" />,
    accentColor: "#4CAF50",
    features: [
      "Uses only 28W at full speed (vs 75W conventional)",
      "Whisper-quiet BLDC motor — under 40 dB",
      "Full inverter & solar compatibility",
      "5-speed electronic regulator included",
      "3x longer motor lifespan than induction fans",
      "BEE 5-star energy rating",
      "Rust-resistant aluminium blades",
      "Suits rooms up to 200 sq ft",
    ],
    specs: [
      { label: "Power", value: "28 W" },
      { label: "Noise", value: "< 40 dB" },
      { label: "Rating", value: "BEE 5-Star" },
      { label: "Warranty", value: "3 Years" },
    ],
    ctaLabel: "Explore Fan",
  },
  {
    slug: "home-inverter",
    category: "Home Energy",
    title: "Home Inverter System",
    tagline: "Smart backup. Fast switching. Lithium-ready.",
    description:
      "JEOSWAP's home inverter system is designed around lithium battery compatibility and intelligent power management. Whether powering essential appliances during outages or providing all-day backup in low-grid areas, it switches in milliseconds and optimises every unit of stored energy.",
    audience: "Households, Dealers & Housing Societies",
    icon: <Home className="h-7 w-7" />,
    accentColor: "#4CAF50",
    features: [
      "Pure sine wave output for sensitive electronics",
      "Lithium battery compatible (12V / 24V / 48V)",
      "< 10 ms auto-switch on power failure",
      "Smart load management via mobile app",
      "Solar charge controller built-in (optional)",
      "Overload, short-circuit & deep-discharge protection",
      "LCD display with SOC, load & fault status",
      "Suitable for lights, fans, TV, refrigerator",
    ],
    specs: [
      { label: "Output", value: "Pure Sine Wave" },
      { label: "Switch Time", value: "< 10 ms" },
      { label: "Voltage", value: "12V / 24V / 48V" },
      { label: "Warranty", value: "2 Years" },
    ],
    ctaLabel: "Explore Inverter",
  },
];

const categoryIcons: Record<string, ReactNode> = {
  "Electric Vehicle": <Battery className="h-4 w-4" />,
  Infrastructure: <MapPin className="h-4 w-4" />,
  "Home Appliance": <Zap className="h-4 w-4" />,
  "Home Energy": <Home className="h-4 w-4" />,
};

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      fill="none"
      className="h-2.5 w-2.5"
      aria-hidden="true"
    >
      <path
        d="M2 6l3 3 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductsGridSection() {
  return (
    <section className="bg-[#EDE8DC] py-14 md:py-20">
      <Container>
        {/* Section header */}
        <SectionIntro
          theme="light"
          align="center"
          eyebrow="Product Ecosystem"
          title={
            <>
              Built for Every Use Case,
              <br />
              <span className="text-[#2E7D32]">Across Every Market</span>
            </>
          }
          description="Four products engineered together — from the battery inside the e-rickshaw, to the swap station on the street, to the fan and inverter in your home. JEOSWAP powers India's energy transition end to end."
          className="mb-16"
        />

        {/* 2x2 product card grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {products.map((product) => (
            <article
              key={product.slug}
              className="group relative flex flex-col rounded-2xl glass-warm shadow-sm transition-all hover:border-[#4CAF50]/50 hover:shadow-lg"
            >
              {/* Optional badge */}
              {product.badge && (
                <div className="absolute -top-3 left-6 z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4CAF50] px-3 py-1 text-xs font-bold text-[#1A1A1A]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5F2EA] opacity-50" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#F5F2EA]" />
                    </span>
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Card header */}
              <div className="flex items-start justify-between gap-4 rounded-t-2xl border-b border-[#E5DFD2] bg-white px-8 py-6">
                <div className="flex-1">
                  {/* Category pill */}
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#EAF3EA] px-3 py-1 text-xs font-semibold text-[#2E7D32]">
                    {categoryIcons[product.category]}
                    {product.category}
                  </div>
                  <h3 className="font-headline text-2xl font-bold leading-tight text-[#1A1A1A]">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#2E7D32]">
                    {product.tagline}
                  </p>
                </div>

                {/* Large icon */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#4CAF50]/10 text-[#2E7D32] transition-colors group-hover:bg-[#4CAF50] group-hover:text-white">
                  {product.icon}
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col gap-6 px-8 py-6">
                {/* Description */}
                <p className="text-sm leading-relaxed text-[#6B6760]">
                  {product.description}
                </p>

                {/* Audience tag */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#9A958A]">
                    For:
                  </span>
                  <span className="inline-flex items-center rounded-full glass-warm px-3 py-1 text-xs font-semibold text-[#6B6760]">
                    {product.audience}
                  </span>
                </div>

                {/* Feature list — 2 columns */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#9A958A]">
                    Key Features
                  </p>
                  <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-[#6B6760]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#4CAF50]/15 text-[#2E7D32]">
                          <CheckIcon />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Specs strip */}
                <div className="rounded-xl glass-warm px-4 py-3">
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-widest text-[#9A958A]">
                    Specs at a Glance
                  </p>
                  <div className="grid grid-cols-4 divide-x divide-[#C8E6C9]">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="px-3 text-center first:pl-0 last:pr-0">
                        <p className="text-[10px] uppercase tracking-widest text-[#9A958A]">
                          {spec.label}
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#1A1A1A]">{spec.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA row */}
                <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-6 py-3 text-sm font-bold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
                  >
                    {product.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/store"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8D1C0] px-6 py-3 text-sm font-semibold text-[#6B6760] transition-colors hover:bg-white"
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl glass-warm px-8 py-10 text-center sm:px-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            350+ Dealers Nationwide
          </div>
          <h2 className="font-headline text-2xl font-bold text-[#1A1A1A] md:text-3xl">
            Ready to Power Your Journey?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#6B6760]">
            Talk to a JEOSWAP dealer near you, get a product demo, or explore our full store. India&apos;s
            smart energy ecosystem is already live in{" "}
            <span className="font-semibold text-[#2E7D32]">15+ cities</span> — with more launching soon.
          </p>
          <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/dealers"
              className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Find a Dealer
            </Link>
            <Link
              href="/store"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] px-5 py-2.5 text-[15px] font-medium text-[#6B6760] transition-colors hover:bg-white"
            >
              Visit Store
            </Link>
            <Link
              href="/early-access"
              className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-semibold text-[#9A958A] transition-colors hover:text-[#1A1A1A]"
            >
              Request Early Access
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
