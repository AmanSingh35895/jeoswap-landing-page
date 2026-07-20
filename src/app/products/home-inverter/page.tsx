import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/ui/container";
import { buildMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { Zap, BatteryCharging, Layers, Cpu, Smartphone, Sun, Activity, ShieldCheck, Wrench, Home, Building2, Laptop, Store } from "lucide-react";

export const metadata = buildMetadata(
  "Home Inverter System",
  "JEOSWAP's smart home inverter system — 800VA to 2000VA, lithium battery compatible, under 10ms switching, fast charging, and 2-year warranty for reliable home backup."
);

const features = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Ultra-Fast <10ms Switching",
    desc: "JEOSWAP inverters switch from mains to battery in under 10 milliseconds — so fast that sensitive electronics like computers, routers, and TVs experience zero disruption.",
  },
  {
    icon: <BatteryCharging className="h-5 w-5" />,
    title: "Lithium Battery Compatible",
    desc: "Engineered to work with both lithium and lead-acid batteries. Pair with JEOSWAP lithium packs for longer backup, faster charging, and a maintenance-free system.",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Three Capacity Options",
    desc: "800VA for 2–3 room coverage, 1500VA for mid-size homes, and 2000VA for larger homes or small offices — choose the right size for your load.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Smart Charge Management",
    desc: "Adaptive charger adjusts current based on battery type and state of charge, preventing overcharge and extending battery life by up to 30%.",
  },
  {
    icon: <Smartphone className="h-5 w-5" />,
    title: "App-Enabled Monitoring",
    desc: "Monitor input power, output load, battery level, and power cut history from the JEOSWAP app. Get alerts before a battery runs low.",
  },
  {
    icon: <Sun className="h-5 w-5" />,
    title: "Solar-Ready Input",
    desc: "The 1500VA and 2000VA models include a DC solar input port — connect a rooftop solar panel for hybrid grid + solar + battery operation.",
  },
  {
    icon: <Activity className="h-5 w-5" />,
    title: "Pure Sine Wave Output",
    desc: "Produces clean pure sine wave AC power — safe for all appliances including ACs, refrigerators, and precision electronics. No buzzing fans or flickering lights.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Multi-Layer Protection",
    desc: "Overcurrent, overvoltage, short circuit, thermal, and deep discharge protection built in. Automatic shutdown and recovery without user intervention.",
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: "2-Year Warranty",
    desc: "Comprehensive 2-year manufacturer warranty covering inverter unit and charger electronics — with pan-India service support through 350+ authorised dealers.",
  },
];

const steps = [
  {
    step: "01",
    title: "Select Your Capacity",
    desc: "Measure your load — a typical 3-room home with fans, lights, and a TV needs 800VA. Add an additional circuit for a computer or fridge and go 1500VA.",
  },
  {
    step: "02",
    title: "Install & Connect",
    desc: "Wall-mount the compact unit near your mains DB. Connect input from mains, output to your home circuit, and the battery terminals — standard wiring.",
  },
  {
    step: "03",
    title: "Configure Battery Type",
    desc: "Use the front panel or JEOSWAP app to set your battery type (lithium or lead-acid). The smart charger auto-calibrates charge curves.",
  },
  {
    step: "04",
    title: "Monitor & Relax",
    desc: "The inverter handles everything automatically. Track power quality, backup history, and battery health from the app — 24/7.",
  },
];

const models = [
  {
    name: "HomeGuard 800",
    capacity: "800VA / 640W",
    best: "2–3 room homes",
    backup: "3–4 hrs (fans + lights)",
    solar: "No",
    battery: "Lead-acid or Lithium",
    warranty: "2 Years",
  },
  {
    name: "HomeGuard 1500",
    capacity: "1500VA / 1200W",
    best: "3–4 room homes",
    backup: "4–6 hrs",
    solar: "Optional",
    battery: "Lead-acid or Lithium",
    warranty: "2 Years",
  },
  {
    name: "HomeGuard 2000",
    capacity: "2000VA / 1600W",
    best: "Large homes / offices",
    backup: "6–8 hrs",
    solar: "Yes (built-in)",
    battery: "Lithium recommended",
    warranty: "2 Years",
  },
];

const audiences = [
  {
    title: "Urban Households",
    desc: "Keep fans, lights, routers, and TVs running during power cuts without interruption. The <10ms switch means you never even notice the outage.",
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    title: "Rural & Semi-Urban Homes",
    desc: "Designed for areas with frequent long outages. Lithium compatibility delivers twice the backup hours of conventional lead-acid setups.",
    icon: <Home className="h-5 w-5" />,
  },
  {
    title: "Home Offices & Study Rooms",
    desc: "Zero-interruption switching protects computers and routers from power blinks. Stay connected and productive through any outage.",
    icon: <Laptop className="h-5 w-5" />,
  },
  {
    title: "Small Businesses & Shops",
    desc: "Keep billing machines, CCTV, and critical equipment online. JEOSWAP dealers offer customised business backup packages.",
    icon: <Store className="h-5 w-5" />,
  },
];

const specs = [
  { label: "Models", value: "800VA · 1500VA · 2000VA" },
  { label: "Output", value: "Pure Sine Wave, 230V AC" },
  { label: "Switching Time", value: "<10 ms" },
  { label: "Battery Compatibility", value: "Lithium & Lead-Acid" },
  { label: "Charge Current", value: "Smart Adaptive Charger" },
  { label: "Solar Input", value: "1500VA & 2000VA" },
  { label: "Protection", value: "OVP · OCP · SCP · Thermal · Deep Discharge" },
  { label: "App Monitoring", value: "Yes (BT + Wi-Fi)" },
  { label: "Warranty", value: "2 Years" },
  { label: "Certifications", value: "BIS · CE" },
];

const faqs = [
  {
    question: "Is this inverter compatible with my existing Lead-Acid battery?",
    answer: "Yes, absolutely. JEOSWAP Home Inverters feature an adaptive smart charging algorithm that perfectly safely charges your existing Lead-Acid battery, and is completely ready for a seamless upgrade to a Lithium battery when you decide to switch."
  },
  {
    question: "Can it power heavy appliances like ACs or refrigerators?",
    answer: "The 800VA and 1500VA models are designed for standard home loads (fans, lights, TVs, laptops). To run heavy appliances like a refrigerator, we recommend the 2000VA model. Please consult our dealers to correctly size the inverter for your specific needs."
  },
  {
    question: "Does it make a humming noise when running fans?",
    answer: "No. Our Pure Sine Wave technology ensures that all your appliances, including sensitive fans and motors, run silently and efficiently without any annoying electrical hum."
  },
  {
    question: "How do I monitor the battery status?",
    answer: "You can check the real-time battery status, remaining backup time, and total power consumption directly from the JEOSWAP mobile app."
  }
];

import { ProductHero } from "@/components/sections/products/product-hero";
import { FaqSection } from "@/components/sections/products/faq-section";

export default function HomeInverterPage() {
  return (
    <PageShell>
      <ProductHero
        category="Home Energy · Inverter System"
        title="Smart Home Inverter —"
        titleHighlight="Power That Never Blinks"
        subtitle="Lithium Compatible. Fast Switching. Always On."
        description="The JEOSWAP Home Inverter switches to battery in under 10ms — so fast your devices never know the power went out. Available in 800VA, 1500VA, and 2000VA. Lithium-ready, solar-compatible, and app-monitored for the modern Indian home."
        image="/images/products/Home%20Inverter.png"
        imageAlt="Home Inverter System"
        stats={[
          { val: "<10ms", lbl: "Switching" },
          { val: "3 Models", lbl: "800-2000VA" },
          { val: "Lithium", lbl: "Ready" },
          { val: "2 Years", lbl: "Warranty" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Smart Home Inverter",
            image: "https://www.jeoswap.com/images/products/Home%20Inverter.png",
            description: "JEOSWAP's smart home inverter system — 800VA to 2000VA, lithium battery compatible, under 10ms switching, fast charging, and 2-year warranty.",
            brand: {
              "@type": "Brand",
              name: "JEOSWAP"
            },
            offers: {
              "@type": "AggregateOffer",
              url: "https://www.jeoswap.com/products/home-inverter",
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              lowPrice: 6000,
              highPrice: 15000,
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
              Intelligent Power for Every Home
            </h2>
            <p className="mx-auto mt-2 sm:mt-4 max-w-2xl text-[14px] sm:text-base text-[#6B6760]">
              JEOSWAP inverters are built to handle India&apos;s grid realities — frequent outages,
              voltage fluctuations, and the need for long backup hours.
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

      {/* ── MODEL COMPARISON ─────────────────────────────────────────── */}
      <section className="bg-[#EDE8DC] py-12 md:py-20">
        <Container>
          <div className="mb-8 sm:mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              Models
            </span>
            <h2 className="font-headline mt-3 sm:mt-4 text-2xl font-bold text-[#1A1A1A] sm:text-3xl md:text-4xl">
              Find Your Perfect Match
            </h2>
            <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-[14px] sm:text-base text-[#6B6760]">
              Three models, one platform. All JEOSWAP inverters share the same smart firmware
              and app ecosystem — just pick the VA that fits your home.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 sm:grid-cols-3">
            {models.map(({ name, capacity, best, backup, solar, battery, warranty }, i) => (
              <div
                key={name}
                className={`rounded-2xl p-6 ${
                  i === 1
                    ? "border-2 border-[#4CAF50] bg-white"
                    : "border border-[#E5DFD2] bg-[#F5F2EA]"
                }`}
              >
                {i === 1 && (
                  <div className="mb-3 inline-flex rounded-full bg-[#4CAF50] px-3 py-0.5 text-xs font-bold text-[#1A1A1A]">
                    Most Popular
                  </div>
                )}
                <h3 className="font-headline text-xl font-bold text-[#1A1A1A]">{name}</h3>
                <div className="mt-1 font-headline text-lg font-semibold text-[#2E7D32]">{capacity}</div>
                <div className="mt-4 space-y-2.5">
                  {[
                    { lbl: "Best For", val: best },
                    { lbl: "Backup", val: backup },
                    { lbl: "Solar Input", val: solar },
                    { lbl: "Battery Type", val: battery },
                    { lbl: "Warranty", val: warranty },
                  ].map(({ lbl, val }) => (
                    <div key={lbl} className="flex items-start justify-between gap-2">
                      <span className="text-xs text-[#9A958A]">{lbl}</span>
                      <span className="text-right text-xs font-medium text-[#6B6760]">{val}</span>
                    </div>
                  ))}
                </div>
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
              Setup
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Up and Running in 4 Steps
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#6B6760]">
              A licensed electrician can install your JEOSWAP inverter system in a single visit —
              typically under 2 hours including battery setup.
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

      <FaqSection productName="JEOSWAP Home Inverter" faqs={faqs} />

      {/* ── TARGET AUDIENCE ──────────────────────────────────────────── */}
      <section className="bg-[#EDE8DC] py-14 md:py-20">
        <Container>
          <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
              Who It&apos;s For
            </span>
            <h2 className="font-headline mt-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Reliable Backup for Every Lifestyle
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
              Never Lose Power Again
            </h2>
            <p className="mt-4 text-base text-[#6B6760]">
              Get a JEOSWAP Home Inverter installed by our authorised dealer network.
              Our team will assess your load, recommend the right model, and arrange installation.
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
