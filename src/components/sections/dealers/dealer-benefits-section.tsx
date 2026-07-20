import {
  HandCoins,
  Headset,
  LayoutDashboard,
  Cpu,
  Megaphone,
  Globe,
} from "lucide-react";
import { Container } from "@/components/ui/container";

const benefits = [
  {
    icon: HandCoins,
    title: "Unmatched Revenue Share",
    description:
      "Earn up to 45% net profit on every battery swap at your station. Our transparent, real-time settlement model puts money in your pocket from day one.",
    footerValue: "Up to 45%",
    footerLabel: "Monthly Net Profit Share",
    featured: true,
  },
  {
    icon: Headset,
    title: "24/7 Technical Support",
    description:
      "Dedicated engineering teams available around the clock to ensure 99.9% uptime for your infrastructure and zero-downtime for your customers.",
    featured: false,
    dark: true,
  },
  {
    icon: LayoutDashboard,
    title: "Fleet Management Tools",
    description:
      "Advanced dashboard to monitor swap usage, manage driver access, track battery health, and schedule maintenance — all in one place.",
    featured: false,
  },
  {
    icon: Cpu,
    title: "Next-Gen Tech Access",
    description:
      "Get exclusive early access to JEOSWAP's latest Smart BMS hardware, IoT analytics platform, and AI-powered battery diagnostics.",
    featured: false,
  },
  {
    icon: Megaphone,
    title: "Brand-Backed Marketing",
    description:
      "Benefit from JEOSWAP's national marketing campaigns, co-branded collateral, and local launch support to drive footfall to your station.",
    featured: false,
  },
  {
    icon: Globe,
    title: "Global Expansion Network",
    description:
      "Your location joins a globally recognized brand and becomes searchable by millions of e-rickshaw drivers and fleet operators across India and beyond.",
    featured: false,
  },
];

export function DealerBenefitsSection() {
  const [featured, support, ...rest] = benefits;
  const FeaturedIcon = featured.icon;
  const SupportIcon = support.icon;

  return (
    <section id="benefits" className="bg-[#EDE8DC] py-10 md:py-20">
      <Container>
        {/* Header */}
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center">
          <div className="mb-4 sm:mb-5 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Why Partner with JEOSWAP
          </div>
          <h2 className="font-headline max-w-2xl text-2xl sm:text-3xl font-bold text-[#1A1A1A] lg:text-4xl">
            Everything You Need to Run a Profitable Dealer Station
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-[15px] sm:text-base text-[#6B6760]">
            We provide the tools, technology, and support needed to turn your
            space into a high-revenue JEOSWAP infrastructure node.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

          {/* Featured card — revenue (spans 2 cols) */}
          <article className="group flex flex-col justify-between rounded-xl sm:rounded-2xl glass-warm p-5 sm:p-6 shadow-sm md:col-span-2">
            <div>
              <div className="mb-5 sm:mb-6 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-[#EAF3EA] text-[#2E7D32] transition-transform group-hover:scale-110">
                <FeaturedIcon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h3 className="font-headline mb-2.5 sm:mb-3 text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                {featured.title}
              </h3>
              <p className="max-w-md text-[13px] sm:text-[15px] leading-relaxed text-[#6B6760]">
                {featured.description}
              </p>
            </div>
            <div className="mt-6 sm:mt-8 flex items-center gap-3 sm:gap-4 border-t border-[#E5DFD2] pt-6 sm:pt-8">
              <span className="text-lg sm:text-xl font-bold text-[#2E7D32]">
                {featured.footerValue}
              </span>
              <span className="text-[11px] sm:text-sm text-[#6B6760]">
                {featured.footerLabel}
              </span>
            </div>
          </article>

          {/* Support card — dark */}
          <article className="flex flex-col justify-center rounded-xl sm:rounded-2xl bg-[#0B1220] p-5 sm:p-6 text-center text-white shadow-xl">
            <div className="mx-auto mb-5 sm:mb-6 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/10">
              <SupportIcon className="h-7 w-7 sm:h-8 sm:w-8" />
            </div>
            <h3 className="font-headline mb-3 sm:mb-4 text-xl sm:text-2xl font-bold">
              {support.title}
            </h3>
            <p className="mb-5 sm:mb-6 text-[13px] sm:text-sm leading-relaxed text-white/70">
              {support.description}
            </p>
            <a
              href="#apply"
              className="text-[13px] sm:text-sm font-semibold text-[#2E7D32] underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              Apply to become a dealer
            </a>
          </article>

          {/* Remaining 4 benefit cards */}
          {rest.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group rounded-xl sm:rounded-2xl glass-warm p-5 sm:p-6 shadow-sm"
              >
                <div className="mb-5 sm:mb-6 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-white text-[#1A1A1A] transition-all group-hover:bg-[#4CAF50] group-hover:text-white">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3 className="font-headline mb-2.5 sm:mb-3 text-lg sm:text-xl font-bold text-[#1A1A1A]">
                  {card.title}
                </h3>
                <p className="text-[13px] sm:text-sm leading-relaxed text-[#6B6760]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
