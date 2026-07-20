import { ArrowRight, Zap, BatteryCharging, MapPin } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const highlights = [
  "50,000+ Batteries Swapped",
  "120+ Swap Stations",
  "12,500+ Active Drivers",
  "15+ Cities Covered",
];

export function AboutHeroSection() {
  return (
    <section className="relative flex min-h-[92dvh] items-center justify-center overflow-hidden bg-[#F5F2EA]">

      {/* Dot grid */}
      <div className="hero-dot-grid absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Central orb */}
      <div
        className="hero-orb absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(76,175,80,0.32) 0%, rgba(76,175,80,0.06) 48%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Corner glow — top-left */}
      <div
        className="pointer-events-none absolute -left-32 -top-16 h-[440px] w-[440px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(76,175,80,0.10) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Corner glow — bottom-right */}
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(46,125,50,0.09) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Scan line */}
      <div
        className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#4CAF50]/50 to-transparent"
        aria-hidden="true"
      />

      {/* Floating card — top right */}
      <div className="float delay-2 absolute right-8 top-28 hidden xl:block">
        <div className="rounded-2xl bg-white border border-[#E5DFD2]/90 px-5 py-4 backdrop-blur-md">
          <div className="mb-1 flex items-center gap-2">
            <BatteryCharging className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B6760]">
              Founded
            </span>
          </div>
          <p className="text-xl font-bold text-[#1A1A1A]">JEOSWAP</p>
          <p className="text-[11px] text-[#9A958A]">Energy</p>
        </div>
      </div>

      {/* Floating card — bottom left */}
      <div
        className="float absolute bottom-32 left-8 hidden xl:block"
        style={{ animationDelay: "2.5s" }}
      >
        <div className="rounded-2xl bg-white border border-[#E5DFD2]/90 px-5 py-4 backdrop-blur-md">
          <div className="mb-1 flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B6760]">
              Reach
            </span>
          </div>
          <p className="text-xl font-bold text-[#1A1A1A]">
            15<span className="text-sm text-[#2E7D32]">+</span>
          </p>
          <p className="text-[11px] text-[#9A958A]">Cities across India</p>
        </div>
      </div>

      {/* Main content */}
      <Container className="relative z-10 flex flex-col items-center pb-12 pt-24 sm:pb-20 sm:pt-32 text-center">

        {/* Eyebrow */}
        <div className="fade-up delay-1 mb-5 sm:mb-7 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-3 py-1 sm:px-4 sm:py-1.5">
          <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#2E7D32]" aria-hidden="true" />
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Our Story
          </span>
        </div>

        {/* Headline */}
        <h1 className="fade-up delay-2 font-headline mx-auto max-w-4xl text-4xl font-bold leading-[1.06] tracking-tight text-[#1A1A1A] sm:text-5xl md:text-6xl lg:text-[68px]">
          Ending Range Anxiety{" "}
          <span
            className="text-[#2E7D32]"
            style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "currentColor" }}
          >
            for Good.
          </span>
        </h1>

        {/* Description */}
        <p className="fade-up delay-3 mx-auto mt-4 sm:mt-6 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-[#6B6760] md:text-xl">
          JEOSWAP was built to solve one of India&apos;s most pressing mobility challenges — keeping
          e-rickshaws running without the weight, cost, and wait of traditional lead-acid batteries.
          Today we power drivers, fleet operators, and households with lithium technology, smart
          swapping infrastructure, and intelligent home energy.
        </p>

        {/* Proof chips */}
        <div className="fade-up delay-4 mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {highlights.map((point) => (
            <span
              key={point}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]"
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

        {/* CTA buttons */}
        <div className="fade-up delay-5 mt-8 sm:mt-10 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
          <Link
            href="/products"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-[13px] sm:text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
          >
            Explore Our Products
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-[13px] sm:text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
          >
            Get in Touch
          </Link>
        </div>

        {/* Live stats chips */}
        <div className="fade-up delay-6 mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-[12px] font-bold uppercase tracking-wider text-[#2E7D32]">
            <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#4CAF50]" />
            </span>
            Live Network
          </span>
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">50,000+</span> <span className="hidden sm:inline">Batteries</span> Swapped
          </span>
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">12,500+</span> Drivers
          </span>
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">120+</span> Stations
          </span>
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D8D1C0] bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">350+</span> Dealers
          </span>
        </div>

      </Container>
    </section>
  );
}
