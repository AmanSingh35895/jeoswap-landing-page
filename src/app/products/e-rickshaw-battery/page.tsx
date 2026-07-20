import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import {
  BatteryCharging,
  ShieldCheck,
  RadioTower,
  Route,
  RefreshCw,
  Zap,
  Feather,
  Thermometer,
  Wrench,
  User,
  Building2,
  KeyRound,
  CreditCard,
} from "lucide-react";

export const metadata = buildMetadata(
  "E-Rickshaw Lithium Battery",
  "Replace your lead-acid battery with JEOSWAP's smart 48V/60V lithium battery — Smart BMS, IoT-ready, 100–120 km range, 500+ cycles, fast charge."
);

const features = [
  {
    icon: <BatteryCharging className="h-5 w-5" />,
    title: "48V / 60V Smart Lithium",
    desc: "Drop-in replacement for lead-acid batteries. Available in 48V and 60V configurations to match your e-rickshaw's motor controller.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Smart BMS Protection",
    desc: "Integrated Battery Management System monitors cell voltage, temperature, and current in real time — preventing overcharge, over-discharge, and short circuits.",
  },
  {
    icon: <RadioTower className="h-5 w-5" />,
    title: "IoT-Ready Monitoring",
    desc: "Connect to the JEOSWAP mobile app via Bluetooth/4G for live SOC readings, trip logs, health alerts, and remote diagnostics.",
  },
  {
    icon: <Route className="h-5 w-5" />,
    title: "100–120 km Range",
    desc: "High energy-density lithium cells deliver 100–120 km per full charge under real-world conditions — up to 2× the range of comparable lead-acid packs.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "500+ Cycle Life",
    desc: "Rated for 500+ deep charge-discharge cycles, the JEOSWAP lithium pack lasts 3–4× longer than lead-acid batteries, reducing total cost of ownership.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Fast Charge Support",
    desc: "Compatible with standard 15A fast chargers — reach 80 % charge in under 3 hours, getting drivers back on the road faster.",
  },
  {
    icon: <Feather className="h-5 w-5" />,
    title: "60 % Lighter",
    desc: "Lithium chemistry is significantly lighter than lead-acid equivalents, improving vehicle performance, acceleration, and overall efficiency.",
  },
  {
    icon: <Thermometer className="h-5 w-5" />,
    title: "Thermal Stability",
    desc: "Engineered for India's climate — operates reliably from 0 °C to 55 °C with active thermal management built into the BMS.",
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: "Plug-and-Play Fit",
    desc: "Designed to fit the standard battery compartment of popular e-rickshaw models. No chassis modification required — install in under 30 minutes.",
  },
];

const steps = [
  {
    step: "01",
    title: "Remove Lead-Acid Pack",
    desc: "Disconnect the existing lead-acid battery. No special tools needed — standard spanners are sufficient.",
  },
  {
    step: "02",
    title: "Install JEOSWAP Lithium",
    desc: "Place the JEOSWAP pack in the same compartment and connect the existing wiring harness. The pack uses standard terminals for a direct fit.",
  },
  {
    step: "03",
    title: "Pair with the App",
    desc: "Scan the QR code on the battery using the JEOSWAP app to register ownership, activate the warranty, and enable live monitoring.",
  },
  {
    step: "04",
    title: "Charge & Ride",
    desc: "Use any compatible 15A charger to top up. The BMS handles balancing and protection automatically — just ride and earn.",
  },
];

const audiences = [
  {
    title: "Individual E-Rickshaw Drivers",
    desc: "Reduce fuel and maintenance costs. Earn more per day with longer range and fewer breakdowns.",
    icon: <User className="h-5 w-5" />,
  },
  {
    title: "Fleet Operators",
    desc: "Monitor your entire fleet's battery health from a single dashboard. Reduce downtime and plan predictive maintenance.",
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    title: "Auto Dealers & Service Centers",
    desc: "Offer customers a premium battery upgrade with strong margins. Become an authorised JEOSWAP dealer.",
    icon: <KeyRound className="h-5 w-5" />,
  },
  {
    title: "EV Finance Partners",
    desc: "Bundle JEOSWAP batteries into your EV loan and EMI products. IoT data supports credit underwriting.",
    icon: <CreditCard className="h-5 w-5" />,
  },
];

const specs = [
  { label: "Voltage", value: "48V / 60V" },
  { label: "Capacity", value: "30 Ah / 40 Ah" },
  { label: "Range", value: "100–120 km" },
  { label: "Cycle Life", value: "500+ cycles" },
  { label: "Charge Time", value: "~3 hrs (80%)" },
  { label: "BMS", value: "Smart BMS included" },
  { label: "Connectivity", value: "BT + 4G IoT" },
  { label: "Weight", value: "~12 kg (vs ~28 kg)" },
  { label: "Operating Temp", value: "0°C – 55°C" },
  { label: "Warranty", value: "1 Year" },
];

const faqs = [
  {
    question: "What is the typical range of a JEOSWAP E-Rickshaw battery?",
    answer: "Our standard 48V/30Ah battery offers a real-world range of 100-120 km on a single full charge, depending on passenger load and terrain."
  },
  {
    question: "How long does it take to fully charge?",
    answer: "With our specialized lithium chargers, you can achieve an 80% charge in just about 3 hours, allowing drivers to do opportunity charging during lunch breaks."
  },
  {
    question: "Is the battery safe from catching fire?",
    answer: "Yes. Our batteries use high-grade Lithium cells managed by an advanced Smart BMS (Battery Management System) that constantly monitors voltage, current, and temperature to prevent overcharging, deep discharge, and thermal runaway."
  },
  {
    question: "How do I claim the warranty?",
    answer: "We offer a 1-year replacement warranty. Simply contact our support team through the Jeoswap app or visit your nearest authorized dealer. Since our batteries are IoT-enabled, we can often diagnose issues remotely."
  }
];

import { ProductHero } from "@/components/sections/products/product-hero";
import { EvCalculator } from "@/components/sections/products/ev-calculator";
import { FaqSection } from "@/components/sections/products/faq-section";

export default function ERickshawBatteryPage() {
  return (
    <PageShell>
      <ProductHero
        category="EV Power · E-Rickshaw Battery"
        title="Smart Lithium Battery"
        titleHighlight="for E-Rickshaws"
        subtitle="More Range. Less Weight. Smarter Every Ride."
        description="Replace your lead-acid battery with JEOSWAP's 48V/60V lithium pack. Built-in Smart BMS, real-time IoT monitoring, 100–120 km range, and plug-and-play fitment — everything an e-rickshaw driver needs to earn more and worry less."
        image="/images/products/E%20rikshaw%20battery.png"
        imageAlt="E-Rickshaw Lithium Battery"
        stats={[
          { val: "100–120 km", lbl: "Range" },
          { val: "500+", lbl: "Cycles" },
          { val: "60%", lbl: "Lighter" },
          { val: "~3 hrs", lbl: "Fast Charge" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Smart Lithium Battery for E-Rickshaws",
            image: "https://www.jeoswap.com/images/products/E%20rikshaw%20battery.png",
            description: "Replace your lead-acid battery with JEOSWAP's 48V/60V lithium pack. Built-in Smart BMS, real-time IoT monitoring, 100–120 km range.",
            brand: {
              "@type": "Brand",
              name: "JEOSWAP"
            },
            offers: {
              "@type": "AggregateOffer",
              url: "https://www.jeoswap.com/products/e-rickshaw-battery",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              lowPrice: 20000,
              highPrice: 35000,
              offerCount: 2
            }
          })
        }}
      />

      {/* ── FEATURES ─────────────────────────────────────────────────── */}
      <section className="bg-[#EDE8DC] py-12 md:py-20">
        <Container>
          <div className="mb-8 sm:mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#2E7D32]">
              Features
            </span>
            <h2 className="font-headline mt-3 sm:mt-4 text-2xl font-bold text-[#1A1A1A] sm:text-3xl md:text-4xl">
              Everything Built In — Nothing Left Out
            </h2>
            <p className="mx-auto mt-2 sm:mt-4 max-w-2xl text-[14px] sm:text-base text-[#6B6760]">
              Every JEOSWAP lithium battery ships production-ready with the technology
              that keeps drivers safe, connected, and profitable.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="glass-warm glass-warm-hover rounded-xl sm:rounded-[1.25rem] p-4 sm:p-5">
                <div className="mb-3 sm:mb-3.5 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-white text-[#2E7D32] shadow-[0_6px_18px_rgba(46,125,50,0.12)]">
                  <div className="scale-75 sm:scale-90">{icon}</div>
                </div>
                <h3 className="font-headline mb-1.5 text-[14px] sm:text-[16px] leading-tight font-semibold text-[#1A1A1A]">{title}</h3>
                <p className="text-[11px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#6B6760]">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── TECH SPECS & ROI ─────────────────────────────────────────── */}
      <section className="bg-[#F5F2EA] py-14 md:py-20 border-t border-b border-[#E5DFD2]">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              Specs & ROI
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Technical Specifications
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            {/* Left: Specs Table */}
            <div className="overflow-hidden rounded-2xl border border-[#E5DFD2] bg-white shadow-xl">
              {specs.map(({ label, value }, i) => (
                <div
                  key={label}
                  className={`flex flex-row items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 transition-colors hover:bg-[#F5F2EA]/50 ${
                    i % 2 === 0 ? "bg-white" : "bg-[#F9F8F5]"
                  } ${i < specs.length - 1 ? "border-b border-[#E5DFD2]" : ""}`}
                >
                  <span className="text-[13px] sm:text-sm font-semibold text-[#4A4741] pr-4">{label}</span>
                  <span className="font-headline text-[13px] sm:text-sm font-bold text-[#2E7D32] text-right">{value}</span>
                </div>
              ))}
            </div>

            {/* Right: Calculator */}
            <div>
              <EvCalculator />
            </div>
          </div>
        </Container>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────── */}
      <section className="bg-[#F5F2EA] py-14 md:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              Installation
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Upgrade in 4 Simple Steps
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#6B6760]">
              No garage, no specialist tools — any roadside mechanic familiar with e-rickshaws
              can complete the swap in under 30 minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {steps.map(({ step, title, desc }) => (
              <div key={step} className="relative rounded-xl sm:rounded-2xl glass-warm p-4 sm:p-6">
                <div className="font-headline mb-2 sm:mb-4 text-3xl sm:text-5xl font-bold text-[#2E7D32]/20">{step}</div>
                <h3 className="font-headline mb-1 sm:mb-2 text-[13px] sm:text-base leading-tight font-semibold text-[#1A1A1A]">{title}</h3>
                <p className="text-[11px] sm:text-sm leading-snug sm:leading-relaxed text-[#6B6760]">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FaqSection productName="JEOSWAP E-Rickshaw Battery" faqs={faqs} />

      {/* ── TARGET AUDIENCE ──────────────────────────────────────────── */}
      <section className="bg-[#EDE8DC] py-14 md:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
              Who It&apos;s For
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Built for Every Stakeholder
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {audiences.map(({ title, desc, icon }) => (
              <div key={title} className="flex gap-5 rounded-2xl glass-warm p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EA] text-[#2E7D32]">{icon}</div>
                <div>
                  <h3 className="font-headline mb-1 text-base font-semibold text-[#1A1A1A]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#6B6760]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#F5F2EA] py-14 md:py-20">
        <div className="hero-orb pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[600px] w-[600px] rounded-full bg-[#4CAF50]/8 blur-3xl" />
        </div>
        <Container>
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Ready to Switch to Lithium?
            </h2>
            <p className="mt-4 text-base text-[#6B6760]">
              Talk to a JEOSWAP dealer near you or request a bulk quote for your fleet.
              Our team will recommend the right configuration for your vehicle.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
              >
                Get This Product
              </Link>
              <Link
                href="/dealers"
                className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50] px-5 py-2.5 text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
              >
                Talk to a Dealer
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
