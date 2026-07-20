import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { homeHero } from "@/data/home";
import { Container } from "@/components/ui/container";



export function HomeHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F2EA]">
      {/* soft warm radial wash */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(76,175,80,0.07), transparent 70%)",
        }}
      />

      <Container className="relative flex flex-col items-center pt-28 pb-12 text-center sm:pt-36 sm:pb-20 md:pt-44 md:pb-24">
        {/* Eyebrow */}
        <div className="chip-green fade-up delay-1 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4CAF50]" />
          </span>
          Now live in India
        </div>

        {/* Headline — serif editorial */}
        <h1 className="font-display fade-up delay-2 mx-auto mt-5 sm:mt-7 max-w-[18ch] text-[36px] sm:text-[56px] font-medium leading-[1.05] tracking-[-0.025em] text-[#1A1A1A] lg:text-[68px]">
          {homeHero.title}{" "}
          <span className="display-italic text-[#2E7D32]">
            {homeHero.highlight.toLowerCase()}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="fade-up delay-3 mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-[#6B6760] px-4">
          {homeHero.description}
        </p>

        {/* CTAs */}
        <div className="fade-up delay-4 mt-8 sm:mt-9 flex flex-col items-center gap-2.5 sm:gap-3 w-full sm:w-auto px-4 sm:px-0 sm:flex-row sm:justify-center">
          <Link
            href={homeHero.primaryCta.href}
            className="group inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-2.5 sm:px-6 sm:py-3 text-[14px] sm:text-[15px] font-medium text-[#F5F2EA] transition-colors hover:bg-[#2A2A28]"
          >
            {homeHero.primaryCta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={homeHero.secondaryCta.href}
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-[#D8D1C0] px-5 py-2.5 sm:px-6 sm:py-3 text-[14px] sm:text-[15px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A]/[0.04]"
          >
            {homeHero.secondaryCta.label}
          </Link>
        </div>

        {/* Live stats — understated editorial row */}
        <div className="fade-up delay-5 mt-12 sm:mt-16 flex w-full max-w-3xl flex-wrap justify-center gap-x-6 gap-y-6 sm:gap-x-12 sm:gap-y-8 border-t border-[#E5DFD2] pt-8 sm:pt-10 sm:justify-between">
          {homeHero.liveStatus.map((stat) => (
            <div key={stat.label} className="text-center flex-1 min-w-[100px] sm:min-w-[120px]">
              <p className="font-display text-2xl sm:text-3xl font-medium text-[#1A1A1A] md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] sm:text-[13px] text-[#9A958A]">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
