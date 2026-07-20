
import { ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/container";

export function StoreHeroSection() {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-[#F5F2EA] pb-12 pt-32 md:pt-40">

      {/* Dot grid */}
      <div className="hero-dot-grid absolute inset-0 opacity-40" />

      {/* Radial orb */}
      <div
        className="hero-orb pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(76,175,80,0.28) 0%, rgba(76,175,80,0.06) 50%, transparent 70%)",
        }}
      />

      {/* Scan line */}
      <div className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#4CAF50]/60 to-transparent" />

      {/* Corner glow left */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(76,175,80,0.10) 0%, transparent 70%)" }}
      />

      <Container className="relative z-10 flex flex-col items-center text-center">

        {/* Eyebrow */}
        <div className="fade-up delay-1 mb-6 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-1.5">
          <ShoppingBag className="h-3.5 w-3.5 text-[#2E7D32]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            JEOSWAP Store
          </span>
        </div>

        {/* Headline */}
        <h1 className="fade-up delay-2 font-headline mx-auto max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#1A1A1A] md:text-5xl lg:text-6xl">
          Shop Smart{" "}
          <span
            className="text-[#2E7D32]"
            style={{ WebkitBackgroundClip: "text", WebkitTextFillColor: "currentColor" }}
          >
            Energy Products
          </span>
        </h1>

        {/* Description */}
        <p className="fade-up delay-3 mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#6B6760]">
          Direct from manufacturer — smart energy products for Indian homes and businesses.
          Powering e-rickshaws, households, and fleets across 15+ cities.
        </p>



        {/* Trust chips */}
        <div className="fade-up delay-6 mt-14 flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-4 py-2 text-[12px] font-bold uppercase tracking-wider text-[#2E7D32]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4CAF50]" />
            </span>
            In Stock
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">350+</span> Dealers
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">50,000+</span> Batteries Sold
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A463E]">
            <span className="font-bold text-[#1A1A1A]">15+</span> Cities
          </span>
        </div>

      </Container>
    </section>
  );
}
