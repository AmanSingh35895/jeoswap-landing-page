import Link from "next/link";
import { swapSteps } from "@/data/home";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/ui/section-intro";

export function SwapExplainerSection() {
  return (
    <section className="bg-[#EDE8DC] py-10 md:py-24">
      <Container>
        <SectionIntro
          align="center"
          eyebrow="How it works"
          title={
            <>
              Upgrade your tech,{" "}
              <span className="display-italic text-[#2E7D32]">pay in easy EMI</span>
            </>
          }
          description="Bring your old lead-acid batteries and outdated appliances to JEOSWAP. Upgrade to smart Lithium technology and energy-efficient solutions in 4 simple steps."
        />

        <div className="mt-8 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {swapSteps.map((item) => (
            <div key={item.step} className="card relative bg-white p-4 sm:p-6">
              <span
                aria-hidden="true"
                className="font-display absolute right-3 top-3 sm:right-5 sm:top-4 text-3xl sm:text-5xl font-medium leading-none text-[#1A1A1A]/[0.05] select-none"
              >
                {item.step}
              </span>
              <div className="mb-3 sm:mb-5 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#4CAF50] text-white">
                <span className="text-[11px] sm:text-sm font-semibold">{item.step}</span>
              </div>
              <h3 className="font-display text-[13px] sm:text-[17px] font-medium text-[#1A1A1A]">
                {item.title}
              </h3>
              <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-[14px] leading-snug sm:leading-relaxed text-[#6B6760]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 flex flex-col items-center justify-center gap-2.5 sm:gap-3 sm:flex-row w-full sm:w-auto px-4 sm:px-0">
          <Link
            href="/products"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-2.5 sm:px-6 sm:py-3 text-[14px] sm:text-[15px] font-medium text-[#F5F2EA] transition-colors hover:bg-[#2A2A28]"
          >
            Start your upgrade
          </Link>
          <Link
            href="/dealers"
            className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-[#D8D1C0] px-5 py-2.5 sm:px-6 sm:py-3 text-[14px] sm:text-[15px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A]/[0.04]"
          >
            Find nearest dealer
          </Link>
        </div>
      </Container>
    </section>
  );
}
