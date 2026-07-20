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
  "2-Wheeler Lithium Battery",
  "Replace your lead-acid battery with JEOSWAP's smart lithium battery for electric scooters and bikes — Smart BMS, IoT-ready, long range, fast charge."
);

const features = [
  {
    icon: <BatteryCharging className="h-5 w-5" />,
    title: "48V / 60V / 72V Smart Lithium",
    desc: "Drop-in replacement for lead-acid batteries in electric scooters and motorcycles. Available in various configurations to match your EV's motor controller.",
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
    title: "Extended Range",
    desc: "High energy-density lithium cells deliver extended range per full charge under real-world conditions — up to 2× the range of comparable lead-acid packs.",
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
    desc: "Designed to fit the standard battery compartment of popular electric 2-wheelers. No chassis modification required — install in under 30 minutes.",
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
    title: "Individual 2-Wheeler Owners",
    desc: "Reduce charging time and maintenance costs. Enjoy longer range and better acceleration.",
    icon: <User className="h-5 w-5" />,
  },
  {
    title: "Delivery & Logistics Fleets",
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
  { label: "Voltage", value: "48V / 60V / 72V" },
  { label: "Capacity", value: "24 Ah / 30 Ah" },
  { label: "Cycle Life", value: "800+ cycles" },
  { label: "Charge Time", value: "~2.5 hrs (80%)" },
  { label: "BMS", value: "Smart BMS included" },
  { label: "Connectivity", value: "BT + 4G IoT" },
  { label: "Weight", value: "~10 kg (vs ~25 kg)" },
  { label: "Operating Temp", value: "0°C – 55°C" },
  { label: "Warranty", value: "3 Years" },
];

const faqs = [
  {
    question: "Can I replace my scooter's lead-acid battery with this Lithium battery?",
    answer: "Yes! Our batteries are designed for drop-in compatibility with most existing lead-acid electric 2-wheelers. They fit perfectly and connect to your existing systems."
  },
  {
    question: "Is this battery waterproof?",
    answer: "Our batteries feature IP67-rated enclosures, making them highly resistant to dust and water. They are built to withstand heavy monsoons and typical Indian road conditions."
  },
  {
    question: "How long is the battery lifespan?",
    answer: "JEOSWAP Lithium batteries are rated for over 800 charge cycles. For a typical user, this means the battery will last 4 to 5 years before needing replacement, far outlasting traditional lead-acid batteries."
  },
  {
    question: "Can I track the battery location if my scooter is stolen?",
    answer: "Yes, our IoT-enabled batteries have built-in GPS and 4G connectivity. You can track the real-time location of your battery directly from the JEOSWAP mobile app."
  }
];

import { ProductHero } from "@/components/sections/products/product-hero";
import { FaqSection } from "@/components/sections/products/faq-section";

export default function TwoWheelerBatteryPage() {
  return (
    <PageShell>
      <ProductHero
        category="EV Power · 2-Wheeler Battery"
        title="Smart Lithium Battery"
        titleHighlight="for 2-Wheelers"
        subtitle="More Range. Less Weight. Smarter Every Ride."
        description="Replace your lead-acid battery with JEOSWAP's smart lithium pack. Built-in Smart BMS, real-time IoT monitoring, extended range, and plug-and-play fitment — everything an EV rider needs to go further."
        image="/images/products/2%20Wheeler%20Battery.png"
        imageAlt="2-Wheeler Lithium Battery"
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
            name: "Smart Lithium Battery for 2-Wheelers",
            image: "https://www.jeoswap.com/images/products/2%20Wheeler%20Battery.png",
            description: "Replace your lead-acid battery with JEOSWAP's smart lithium pack. Built-in Smart BMS, real-time IoT monitoring, extended range, and plug-and-play fitment.",
            brand: {
              "@type": "Brand",
              name: "JEOSWAP"
            },
            offers: {
              "@type": "AggregateOffer",
              url: "https://www.jeoswap.com/products/two-wheeler-battery",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              lowPrice: 15000,
              highPrice: 28000,
              offerCount: 3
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

      {/* ── TECH SPECS ───────────────────────────────────────────────── */}
      <section className="bg-[#EDE8DC] py-14 md:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              Specifications
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Technical Specifications
            </h2>
          </div>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E5DFD2] bg-white shadow-sm">
            {specs.map(({ label, value }, i) => (
              <div
                key={label}
                className={`flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 transition-colors hover:bg-[#F5F2EA]/50 ${
                  i % 2 === 0 ? "bg-[#EDE8DC]/40" : "bg-white"
                } ${i < specs.length - 1 ? "border-b border-[#E5DFD2]/60" : ""}`}
              >
                <span className="text-sm font-medium text-[#6B6760] mb-1 sm:mb-0">{label}</span>
                <span className="font-headline text-sm font-bold text-[#1A1A1A] sm:text-right">{value}</span>
              </div>
            ))}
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
              No garage, no specialist tools — any roadside mechanic familiar with electric scooters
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

      <FaqSection productName="JEOSWAP 2-Wheeler Battery" faqs={faqs} />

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
