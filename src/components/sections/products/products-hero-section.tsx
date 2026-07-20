import { ArrowRight, Battery, ShoppingBag, Zap } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const stats = [
  { label: "Batteries Swapped", value: "50,000+" },
  { label: "Active Drivers", value: "12,500+" },
  { label: "Swap Stations", value: "120+" },
  { label: "Cities", value: "15+" },
];

const audiences = [
  "E-Rickshaw Drivers",
  "Fleet Operators",
  "Rural & Urban Households",
  "Dealers & Distributors",
];

export function ProductsHeroSection() {
  return (
    <section className="relative flex min-h-[80dvh] items-center justify-center overflow-hidden bg-[#F5F2EA]">

      {/* Dot grid background */}
      <div className="hero-dot-grid absolute inset-0 opacity-40" />

      {/* Central radial orb */}
      <div
        className="hero-orb absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(76,175,80,0.35) 0%, rgba(76,175,80,0.06) 50%, transparent 70%)",
        }}
      />

      {/* Left glow accent */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[500px] w-[500px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(76,175,80,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Right glow accent */}
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(46,125,50,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Scan line */}
      <div className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#4CAF50]/50 to-transparent" />

      {/* Floating stat card — top right */}
      <div className="float delay-2 absolute right-8 top-24 hidden xl:block">
        <div className="rounded-2xl bg-white border border-[#E5DFD2]/90 px-5 py-4 backdrop-blur-md">
          <div className="mb-1 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4CAF50]" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#2E7D32]">
              Network Live
            </span>
          </div>
          <p className="text-2xl font-bold text-[#1A1A1A]">
            350<span className="text-sm text-[#2E7D32]">+</span>
          </p>
          <p className="text-[11px] text-[#9A958A]">Dealers across India</p>
        </div>
      </div>

      {/* Floating stat card — bottom left */}
      <div
        className="float absolute bottom-28 left-8 hidden xl:block"
        style={{ animationDelay: "2.2s" }}
      >
        <div className="rounded-2xl bg-white border border-[#E5DFD2]/90 px-5 py-4 backdrop-blur-md">
          <div className="mb-1 flex items-center gap-2">
            <Battery className="h-3.5 w-3.5 text-[#2E7D32]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B6760]">
              Products
            </span>
          </div>
          <p className="text-2xl font-bold text-[#1A1A1A]">
            4<span className="text-sm text-[#2E7D32]"> Solutions</span>
          </p>
          <p className="text-[11px] text-[#9A958A]">One connected ecosystem</p>
        </div>
      </div>

      {/* Main content */}
      <Container className="relative z-10 flex flex-col items-center pb-20 pt-32 text-center">

        {/* Eyebrow pill */}
        <div className="fade-up delay-1 mb-7 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-1.5">
          <Zap className="h-3.5 w-3.5 text-[#2E7D32]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Our Products
          </span>
        </div>

        {/* Headline */}
        <h1 className="fade-up delay-2 font-headline mx-auto max-w-5xl text-5xl font-bold leading-[1.06] tracking-tight text-[#1A1A1A] md:text-6xl lg:text-[68px]">
          Four Solutions for{" "}
          <span
            className="text-[#2E7D32]"
            style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "currentColor" }}
          >
            India&apos;s Energy Future
          </span>
        </h1>

        {/* Sub-description */}
        <p className="fade-up delay-3 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#6B6760] md:text-xl">
          Lithium Batteries. Smart Swapping. Home Energy. Intelligent Power.
          <br className="hidden sm:block" />
          Purpose-built for drivers, households, fleet operators, and dealers across India.
        </p>

        {/* Audience badges */}
        <div className="fade-up delay-4 mt-8 flex flex-wrap justify-center gap-2.5">
          {audiences.map((audience) => (
            <span
              key={audience}
              className="inline-flex items-center rounded-full bg-white border border-[#E5DFD2] px-4 py-1.5 text-sm font-medium text-[#6B6760]"
            >
              {audience}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="fade-up delay-5 mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
          <Link
            href="/store"
            className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Shop in Store
          </Link>
          <Link
            href="/dealers"
            className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50] px-5 py-2.5 text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
          >
            Find a Dealer
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Live stats chips */}
        <div className="fade-up delay-6 mt-16 flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-2 text-[12px] font-bold uppercase tracking-wider text-[#2E7D32]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4CAF50]" />
            </span>
            Live Network
          </span>
          {stats.map((stat) => (
            <span
              key={stat.label}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A463E]"
            >
              <span className="font-bold text-[#1A1A1A]">{stat.value}</span>
              {stat.label}
            </span>
          ))}
        </div>

      </Container>
    </section>
  );
}
