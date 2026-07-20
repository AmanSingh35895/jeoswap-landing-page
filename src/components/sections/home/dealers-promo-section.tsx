import { ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/ui/section-intro";

export function DealersPromoSection() {
  return (
    <section className="bg-[#F5F2EA] py-16 md:py-24">
      <Container>
        <SectionIntro
          align="center"
          eyebrow="Grow with JEOSWAP"
          title={
            <>
              Build a{" "}
              <span className="display-italic text-[#2E7D32]">profitable</span>{" "}
              energy business
            </>
          }
          description="Join India's fastest-growing battery and smart-energy distribution network — products, tools, and territory to win."
          className="mb-10"
        />

        {/* CTA panel */}
        <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 rounded-[1.25rem] sm:rounded-[1.75rem] border border-[#E5DFD2] bg-white p-5 sm:flex-row sm:items-center sm:p-9">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="mt-1 sm:mt-0.5 flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#EAF3EA] text-[#2E7D32]">
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-medium leading-snug text-[#1A1A1A] sm:text-2xl">
                950+ dealer partners and growing
              </p>
              <p className="mt-1 sm:mt-1.5 max-w-md text-xs sm:text-sm text-[#6B6760]">
                Distributors across 15+ cities are already building recurring
                revenue with JEOSWAP — be next.
              </p>
            </div>
          </div>

          <Link
            href="/dealers"
            className="inline-flex shrink-0 w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-2 sm:px-5 sm:py-2.5 text-[14px] sm:text-[15px] font-medium text-white transition-colors hover:bg-[#43A047]"
          >
            Become a dealer
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
