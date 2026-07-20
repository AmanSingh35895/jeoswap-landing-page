import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { Zap, VolumeX, BatteryCharging, SlidersHorizontal, Wind, ShieldCheck, Activity, Wrench, Leaf, Building2, Home, HeartPulse, HardHat } from "lucide-react";

export const metadata = buildMetadata(
  "JEOSWAP BLDC Fan",
  "JEOSWAP's BLDC ceiling fan — 28W vs 75W conventional, ultra-silent, inverter compatible, 5-speed remote, and 5-year warranty. Ideal for rural and urban homes."
);

const features = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Only 28W Power Draw",
    desc: "The JEOSWAP BLDC fan consumes just 28W at full speed — compared to 75W for a standard induction fan. Save up to 65% on fan electricity costs annually.",
  },
  {
    icon: <VolumeX className="h-5 w-5" />,
    title: "Near-Silent Operation",
    desc: "Brushless DC motors have no brushes to wear or vibrate. The result is a whisper-quiet fan that won&apos;t disturb sleep, study, or work.",
  },
  {
    icon: <BatteryCharging className="h-5 w-5" />,
    title: "Inverter Compatible",
    desc: "Because BLDC motors draw so little current, this fan runs efficiently on a standard home inverter — giving you comfortable air during power cuts without draining your battery fast.",
  },
  {
    icon: <SlidersHorizontal className="h-5 w-5" />,
    title: "5-Speed Remote Control",
    desc: "Precision remote with 5 speed settings and a sleep/boost mode. Control from across the room without getting up — perfect for bedrooms and living areas.",
  },
  {
    icon: <Wind className="h-5 w-5" />,
    title: "High Air Delivery",
    desc: "Wide-span aerodynamic blades deliver strong, uniform airflow across the room — matching or exceeding the air delivery of conventional 75W fans.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "5-Year Warranty",
    desc: "Every JEOSWAP BLDC fan comes with a 5-year manufacturer&apos;s warranty on the motor and electronics — one of the longest in the industry.",
  },
  {
    icon: <Activity className="h-5 w-5" />,
    title: "Wide Voltage Tolerance",
    desc: "Operates stably between 140V and 280V AC — handling the voltage fluctuations common in rural India without flickering or tripping.",
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: "Universal Mounting",
    desc: "Standard canopy fits existing fan hooks and ceiling boxes. No electrician re-wiring needed — swap out your old fan in 20 minutes.",
  },
  {
    icon: <Leaf className="h-5 w-5" />,
    title: "Eco-Friendly Choice",
    desc: "Over a 10-year lifespan, a single JEOSWAP BLDC fan saves roughly 450 kWh vs a conventional fan — equivalent to planting 12 trees.",
  },
];

const steps = [
  {
    step: "01",
    title: "Remove Old Fan",
    desc: "Switch off the mains and remove your existing ceiling fan. The JEOSWAP BLDC fan uses a standard mounting rod — no new holes or brackets needed.",
  },
  {
    step: "02",
    title: "Hang & Wire",
    desc: "Attach the canopy to the existing hook, connect the 3-wire supply (L, N, E) to the fan regulator box, and secure the blades.",
  },
  {
    step: "03",
    title: "Pair the Remote",
    desc: "The remote pairs automatically on first power-on. If you ever need to re-pair, hold the sync button on the receiver for 3 seconds.",
  },
  {
    step: "04",
    title: "Enjoy & Save",
    desc: "Turn on and set your preferred speed. Watch your electricity meter slow down — savings begin from the very first hour of operation.",
  },
];

const audiences = [
  {
    title: "Urban Households",
    desc: "Cut your monthly electricity bill while enjoying superior airflow and silent comfort. Ideal for bedrooms, living rooms, and home offices.",
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    title: "Rural Homes on Inverters",
    desc: "Low 28W draw means your inverter battery lasts 2–3× longer during outages. No more sacrificing comfort to conserve power.",
    icon: <Home className="h-5 w-5" />,
  },
  {
    title: "Schools & Hospitals",
    desc: "Silent operation and low power draw make JEOSWAP BLDC fans ideal for classrooms, wards, and waiting areas where noise and cost matter.",
    icon: <HeartPulse className="h-5 w-5" />,
  },
  {
    title: "Dealers & Builders",
    desc: "Differentiate your offering with premium energy-efficient appliances. Bulk pricing available for builders furnishing residential projects.",
    icon: <HardHat className="h-5 w-5" />,
  },
];

const comparison = [
  { metric: "Power Consumption", bldc: "28W", conventional: "100W" },
  { metric: "Annual Units (8 hrs/day)", bldc: "~82 kWh", conventional: "~292 kWh" },
  { metric: "Annual Savings (₹8/unit)", bldc: "—", conventional: "~₹1,680 saved" },
  { metric: "Noise Level", bldc: "Near-silent", conventional: "Audible hum" },
  { metric: "Inverter Runtime", bldc: "3× longer", conventional: "1×" },
  { metric: "Voltage Range", bldc: "140V–280V", conventional: "180V–240V" },
  { metric: "Speed Control", bldc: "5-speed remote", conventional: "5-step regulator" },
  { metric: "Motor Warranty", bldc: "5 Years", conventional: "1–2 Years" },
];

const faqs = [
  {
    question: "How much power does the JEOSWAP BLDC fan actually consume?",
    answer: "Our BLDC fans consume exactly 28W at their highest speed. On lower speeds, the consumption drops to as little as 6W, providing massive energy savings compared to conventional 75W fans."
  },
  {
    question: "Do I need a special regulator to operate the BLDC fan?",
    answer: "No! JEOSWAP BLDC fans come with a smart remote control for speed regulation and timer settings. You can bypass or keep your existing wall regulator set to maximum."
  },
  {
    question: "Will it run on my home inverter during power cuts?",
    answer: "Yes, and it runs up to 3 times longer on the same inverter battery compared to a normal fan because it only draws 28W of power. It also runs without any annoying humming noise."
  },
  {
    question: "What is the warranty period for the JEOSWAP BLDC fan?",
    answer: "We offer an industry-leading 3-year complete replacement warranty on all our BLDC ceiling fans. If anything goes wrong with the motor or PCB, we will replace the unit."
  }
];

import { ProductHero } from "@/components/sections/products/product-hero";
import { BldcCalculator } from "@/components/sections/products/bldc-calculator";
import { FaqSection } from "@/components/sections/products/faq-section";

export default function BLDCFanPage() {
  return (
    <PageShell>
      <ProductHero
        category="Home Energy · BLDC Ceiling Fan"
        title="BLDC Fan That"
        titleHighlight="Saves 65% on Power"
        subtitle="Cool Air. Silent Spin. Lower Bills."
        description="The JEOSWAP BLDC fan draws just 28W — less than half a conventional fan — while delivering superior airflow. Near-silent, inverter-friendly, remote-controlled, and backed by a 5-year warranty. The smart upgrade for every Indian home."
        image="/images/products/BLDC%20Fan.png"
        imageAlt="BLDC Fan"
        stats={[
          { val: "28W", lbl: "Power Draw" },
          { val: "65%", lbl: "Savings" },
          { val: "5 Speeds", lbl: "Remote" },
          { val: "5 Years", lbl: "Warranty" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "JEOSWAP BLDC Fan",
            image: "https://www.jeoswap.com/images/products/BLDC%20Fan.png",
            description: "JEOSWAP's BLDC ceiling fan — 28W vs 75W conventional, ultra-silent, inverter compatible, 5-speed remote, and 5-year warranty.",
            brand: {
              "@type": "Brand",
              name: "JEOSWAP"
            },
            offers: {
              "@type": "AggregateOffer",
              url: "https://www.jeoswap.com/products/bldc-fan",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              lowPrice: 2800,
              highPrice: 3500,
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
              More Than Just a Fan
            </h2>
            <p className="mx-auto mt-2 sm:mt-4 max-w-2xl text-[14px] sm:text-base text-[#6B6760]">
              Every detail of the JEOSWAP BLDC fan is engineered for India — from fluctuating voltage
              to inverter-dependent rural homes.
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

      {/* ── COMPARISON & CALCULATOR ───────────────────────────────────── */}
      <section className="bg-[#F5F2EA] py-12 md:py-20 border-t border-b border-[#E5DFD2]">
        <Container>
          <div className="mb-8 sm:mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              ROI & Comparison
            </span>
            <h2 className="font-headline mt-3 sm:mt-4 text-2xl font-bold text-[#1A1A1A] sm:text-3xl md:text-4xl">
              The Math Makes Sense
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            {/* Left: Comparison Table */}
            <div className="overflow-hidden rounded-2xl border border-[#E5DFD2] bg-white shadow-xl">
              <div className="grid grid-cols-3 bg-[#1A1A1A] px-4 py-3 sm:px-6 sm:py-4">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-white/70">Metric</span>
                <span className="text-center text-[10px] sm:text-xs font-bold uppercase tracking-wide text-[#4CAF50]">JEOSWAP BLDC</span>
                <span className="text-center text-[10px] sm:text-xs font-bold uppercase tracking-wide text-white/70">Conventional</span>
              </div>
              {comparison.map(({ metric, bldc, conventional }, i) => (
                <div
                  key={metric}
                  className={`grid grid-cols-3 items-center px-4 py-3.5 sm:px-6 sm:py-4 ${
                    i % 2 === 0 ? "bg-white" : "bg-[#F9F8F5]"
                  } ${i < comparison.length - 1 ? "border-b border-[#E5DFD2]" : ""}`}
                >
                  <span className="text-[12px] sm:text-sm font-semibold text-[#4A4741] pr-2">{metric}</span>
                  <span className="text-center text-[12px] sm:text-sm font-bold text-[#2E7D32] px-1">{bldc}</span>
                  <span className="text-center text-[12px] sm:text-sm text-[#9A958A] pl-2">{conventional}</span>
                </div>
              ))}
            </div>

            {/* Right: Calculator */}
            <div>
              <BldcCalculator />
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
              Install in 4 Steps — No Rewiring Needed
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#6B6760]">
              Any electrician can install the JEOSWAP BLDC fan in under 20 minutes using
              your existing hook, wiring, and regulator box.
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

      <FaqSection productName="JEOSWAP BLDC Fan" faqs={faqs} />

      {/* ── TARGET AUDIENCE ──────────────────────────────────────────── */}
      <section className="bg-[#EDE8DC] py-14 md:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
              Who It&apos;s For
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              The Right Fan for Every Home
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
              Upgrade Your Home — Cut Your Bill
            </h2>
            <p className="mt-4 text-base text-[#6B6760]">
              Order a JEOSWAP BLDC fan today and start saving from day one.
              Bulk pricing available for builders and dealers.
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
