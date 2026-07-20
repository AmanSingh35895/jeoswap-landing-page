import Link from "next/link";
import Image from "next/image";
import { CreditCard } from "lucide-react";
import { Container } from "@/components/ui/container";

interface Stat {
  val: string;
  lbl: string;
}

interface ProductHeroProps {
  category: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  stats: Stat[];
}

export function ProductHero({
  category,
  title,
  titleHighlight,
  subtitle,
  description,
  image,
  imageAlt,
  stats,
}: ProductHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#F5F2EA] pt-24 pb-20 sm:pt-32 sm:pb-24 md:pt-40 md:pb-32">
      <div className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="hero-orb pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#4CAF50]/10 blur-3xl" />
      <div className="hero-orb delay-3 pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#4CAF50]/8 blur-3xl" />
      <div className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4CAF50]/60 to-transparent" />

      <Container>
        <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column: Content */}
          <div className="max-w-xl text-left">
            <div className="fade-up mb-6 flex gap-3 flex-wrap">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
                {category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E5] border border-[#FF9800]/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E65100]">
                <CreditCard className="h-3.5 w-3.5" /> Easy EMI Options
              </span>
            </div>

            <h1 className="fade-up delay-1 font-headline text-3xl font-bold leading-tight text-[#1A1A1A] sm:text-4xl md:text-5xl lg:text-6xl">
              {title} <span className="text-[#2E7D32]">{titleHighlight}</span>
            </h1>

            <p className="fade-up delay-2 mt-4 text-base font-medium text-[#2E7D32] sm:text-lg md:text-xl">
              {subtitle}
            </p>

            <p className="fade-up delay-3 mt-4 sm:mt-6 text-[14px] leading-relaxed text-[#6B6760] sm:text-base md:text-lg">
              {description}
            </p>

            <div className="fade-up delay-4 mt-8 sm:mt-10 flex flex-col items-center gap-3 w-full sm:w-auto sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 sm:px-6 sm:py-3 text-[14px] sm:text-[15px] font-semibold text-[#1A1A1A] shadow-lg shadow-[#4CAF50]/25 transition-all hover:bg-[#43A047] hover:shadow-xl hover:shadow-[#4CAF50]/30"
              >
                Get Pricing
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/dealers"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-[#4CAF50] px-5 py-2.5 sm:px-6 sm:py-3 text-[14px] sm:text-[15px] font-medium text-[#2E7D32] transition-colors hover:bg-[#4CAF50]/10"
              >
                Find a Dealer
              </Link>
            </div>
          </div>

          {/* Right Column: Product Showcase Card */}
          <div className="fade-up delay-2 relative mx-auto mt-6 w-full max-w-lg lg:mt-0 lg:mx-0 lg:max-w-none">
            {/* Green glow behind card */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[#4CAF50]/8 blur-2xl" />

            <div className="relative rounded-3xl border border-[#E5DFD2] bg-white shadow-2xl mb-12 sm:mb-0">
              <Image
                src={image}
                alt={imageAlt}
                width={800}
                height={600}
                className="w-full rounded-3xl object-cover"
                priority
              />

              {/* Floating stat chips */}
              <div className="absolute -bottom-10 sm:-bottom-5 inset-x-2 sm:inset-x-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
                {stats.map(({ val, lbl }) => (
                  <div
                    key={lbl}
                    className="rounded-xl border border-white/40 bg-white/80 px-2 py-1.5 sm:px-3.5 sm:py-2 text-center shadow-lg backdrop-blur-md"
                  >
                    <div className="font-headline text-[13px] sm:text-sm font-bold text-[#2E7D32]">{val}</div>
                    <div className="text-[9px] sm:text-[10px] font-medium text-[#6B6760]">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
