import { ArrowRight, Users, Zap } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const perks = [
  "Mission-Driven Work",
  "Remote-Friendly Culture",
  "Competitive Compensation",
  "High-Impact Roles",
];

export function CareersHeroSection() {
  return (
    <section className="relative flex min-h-[90dvh] items-center justify-center overflow-hidden bg-[#F5F2EA]">

      {/* Dot grid */}
      <div className="hero-dot-grid absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Central radial orb */}
      <div
        className="hero-orb absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(76,175,80,0.30) 0%, rgba(76,175,80,0.06) 48%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Corner glow — top left */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(76,175,80,0.10) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Corner glow — bottom right */}
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(46,125,50,0.09) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Scan line */}
      <div
        className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#4CAF50]/50 to-transparent"
        aria-hidden="true"
      />

      {/* Floating card — roles open */}
      <div className="float delay-2 absolute right-8 top-28 hidden xl:block">
        <div className="rounded-2xl bg-white border border-[#E5DFD2]/90 px-5 py-4 backdrop-blur-md">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4CAF50]/15">
              <Users className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E7D32]">
              Hiring Now
            </span>
          </div>
          <p className="text-2xl font-bold text-[#1A1A1A]">
            4<span className="text-base text-[#2E7D32]">+</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#9A958A]">Open Positions</p>
        </div>
      </div>

      {/* Floating card — image placeholder (laptop on desk) */}
      <div
        className="float absolute bottom-32 left-8 hidden xl:block"
        style={{ animationDelay: "2.5s" }}
      >
        <div className="overflow-hidden rounded-2xl bg-white border border-[#E5DFD2]/90 backdrop-blur-md">
          {/* Styled placeholder for laptop-on-desk image */}
          <div className="relative h-[96px] w-[160px] bg-white">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
              <div className="h-[42px] w-[72px] rounded-sm border border-[#4CAF50]/30 bg-[#F5F2EA]">
                <div className="mx-auto mt-1.5 h-1 w-10 rounded-full bg-[#4CAF50]/40" />
                <div className="mx-auto mt-1 h-1 w-8 rounded-full bg-[#4CAF50]/25" />
                <div className="mx-auto mt-1 h-1 w-9 rounded-full bg-[#4CAF50]/25" />
              </div>
              <div className="h-[4px] w-[80px] rounded-full bg-[#E5DFD2]" />
            </div>
          </div>
          <div className="px-4 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#2E7D32]">Remote</p>
            <p className="text-[11px] text-[#9A958A]">Work from anywhere</p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <Container className="relative z-10 flex flex-col items-center pb-20 pt-36 text-center">

        {/* Eyebrow */}
        <div className="fade-up delay-1 mb-7 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-1.5">
          <Zap className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Join Our Team
          </span>
        </div>

        {/* Headline */}
        <h1 className="fade-up delay-2 font-headline mx-auto max-w-4xl text-5xl font-bold leading-[1.06] tracking-tight text-[#1A1A1A] md:text-6xl lg:text-[68px]">
          Join the Future{" "}
          <span
            className="text-[#2E7D32]"
            style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "currentColor" }}
          >
            of Mobility
          </span>
        </h1>

        {/* Description */}
        <p className="fade-up delay-3 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#6B6760] md:text-xl">
          Building India&apos;s energy infrastructure — we&apos;re looking for passionate people to
          help shape the future. From smart battery swapping to home energy systems, your work
          directly powers millions of lives.
        </p>

        {/* Proof chips */}
        <div className="fade-up delay-4 mt-8 flex flex-wrap justify-center gap-2.5">
          {perks.map((perk) => (
            <span
              key={perk}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A463E]"
            >
              <svg
                className="h-3.5 w-3.5 flex-shrink-0 text-[#2E7D32]"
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
              {perk}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="fade-up delay-5 mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            href="#open-positions"
            className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
          >
            View Open Roles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50] px-5 py-2.5 text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
          >
            Send Open Application
          </Link>
        </div>

        {/* Live stats chips */}
        <div className="fade-up delay-6 mt-16 flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-2 text-[12px] font-bold uppercase tracking-wider text-[#2E7D32]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4CAF50]" />
            </span>
            Actively Hiring
          </span>
          {[
            { label: "Open Roles", value: "4" },
            { label: "Cities", value: "15+" },
            { label: "Drivers Powered", value: "12,500+" },
            { label: "Stations", value: "120+" },
          ].map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A463E]"
            >
              <span className="font-bold text-[#1A1A1A]">{item.value}</span>
              {item.label}
            </span>
          ))}
        </div>

      </Container>
    </section>
  );
}
