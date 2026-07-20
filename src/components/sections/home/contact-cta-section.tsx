import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";

export function ContactCtaSection() {
  return (
    <section className="bg-[#F5F2EA] pb-20 pt-4 md:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[2rem] bg-[#1A1A17] px-5 py-10 text-center md:px-12 md:py-20">
          {/* soft green wash */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 60% 70% at 50% 100%, rgba(76,175,80,0.16), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DBF61]">
              Get started
            </span>

            <h2 className="font-display mt-4 max-w-2xl text-[26px] font-medium leading-[1.08] tracking-[-0.02em] text-[#F5F2EA] md:mt-5 md:text-[44px]">
              Ready to join India&apos;s{" "}
              <span className="display-italic text-[#5DBF61]">energy revolution?</span>
            </h2>

            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#A8A49A] sm:mt-4 sm:text-[15px]">
              Be among the first to power your journey with smarter, cleaner,
              connected energy — for drivers, homes, and dealers alike.
            </p>

            <div className="mt-7 flex w-full flex-col items-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:justify-center">
              <Link
                href="/early-access"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[14px] sm:px-6 sm:py-3 sm:text-[15px] font-medium text-white transition-colors hover:bg-[#43A047]"
              >
                Get early access
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[14px] sm:px-6 sm:py-3 sm:text-[15px] font-medium text-[#F5F2EA] transition-colors hover:bg-white/[0.06]"
              >
                Talk to sales
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
