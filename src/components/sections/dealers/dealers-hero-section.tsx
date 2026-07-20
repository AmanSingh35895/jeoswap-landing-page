import { TrendingUp, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export function DealersHeroSection() {
  return (
    <section className="relative flex min-h-[90dvh] items-center justify-center overflow-hidden bg-[#F5F2EA]">

      {/* Dot grid */}
      <div className="hero-dot-grid absolute inset-0 opacity-40" />

      {/* Central radial orb */}
      <div
        className="hero-orb absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(76,175,80,0.32) 0%, rgba(76,175,80,0.06) 45%, transparent 70%)",
        }}
      />

      {/* Corner accent glows */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(76,175,80,0.10) 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(46,125,50,0.09) 0%, transparent 70%)" }}
      />

      {/* Scan line */}
      <div className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#4CAF50]/60 to-transparent" />

      {/* Floating stat card */}
      <div className="float delay-2 absolute right-8 top-28 hidden xl:block">
        <div className="rounded-2xl bg-white border border-[#E5DFD2]/90 px-5 py-4 backdrop-blur-md">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4CAF50]/15">
              <TrendingUp className="h-4 w-4 text-[#2E7D32]" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E7D32]">
              YoY Growth
            </span>
          </div>
          <p className="text-2xl font-bold text-[#1A1A1A]">
            +124<span className="text-base text-[#2E7D32]">%</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#9A958A]">
            Infrastructure Growth
          </p>
        </div>
      </div>

      {/* Main content */}
      <Container className="relative z-10 flex flex-col items-center pb-12 pt-28 sm:pb-20 sm:pt-36 text-center">

        {/* Eyebrow pill */}
        <div className="fade-up delay-1 mb-5 sm:mb-7 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-3 sm:px-4 py-1 sm:py-1.5">
          <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#2E7D32]" />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Dealer Program
          </span>
        </div>

        {/* Headline */}
        <h1 className="fade-up delay-2 font-headline mx-auto max-w-4xl text-4xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-[#1A1A1A] md:text-6xl lg:text-[68px]">
          Scale the Future of{" "}
          <span
            className="text-[#2E7D32]"
            style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "currentColor" }}
          >
            Mobility
          </span>{" "}
          Together
        </h1>

        {/* Tagline */}
        <p className="fade-up delay-3 mx-auto mt-4 sm:mt-6 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-[#6B6760] md:text-xl">
          Join India&apos;s fastest-growing energy network. Earn up to{" "}
          <span className="font-semibold text-[#2E7D32]">45% net revenue share</span>,
          get full technical support, and grow your business with the JEOSWAP dealer advantage.
        </p>

        {/* Proof chips */}
        <div className="fade-up delay-4 mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {[
            "350+ Active Dealers",
            "Up to 45% Revenue Share",
            "24/7 Technical Support",
            "Fleet Management Tools",
          ].map((point) => (
            <span
              key={point}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]"
            >
              <svg
                className="h-3 w-3 sm:h-3.5 sm:w-3.5 flex-shrink-0 text-[#2E7D32]"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M5 8.25 7.2 10.5 11 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {point}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="fade-up delay-5 mt-8 sm:mt-10 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
          <Link
            href="#apply"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-[13px] sm:text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
          >
            Apply Now
            <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
          <Link
            href="#benefits"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-[13px] sm:text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
          >
            View Benefits
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {/* Live stats chips */}
        <div className="fade-up delay-6 mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[12px] font-bold uppercase tracking-wider text-[#2E7D32]">
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#4CAF50]" />
            </span>
            Live Network
          </span>
          {[
            { label: "Dealers", value: "350+" },
            { label: "Cities", value: "15+" },
            { label: "Drivers", value: "12,500+" },
            { label: "Stations", value: "120+" },
          ].map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]"
            >
              <span className="font-bold text-[#1A1A1A]">{item.value}</span>
              <span className={item.label === "Stations" || item.label === "Drivers" ? "hidden sm:inline" : ""}>{item.label}</span>
            </span>
          ))}
        </div>

      </Container>
    </section>
  );
}
