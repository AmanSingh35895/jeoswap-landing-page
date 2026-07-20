import { Eye, Target, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";

const missionPoints = [
  "Enable 100,000+ EV drivers to upgrade to smart Lithium technology by 2027",
  "Eliminate lead-acid dependency for e-rickshaws and 2-wheelers in every state",
  "Provide affordable, intelligent home energy solutions to rural and semi-urban households",
  "Build a robust dealer and finance network to make EMI purchases seamless",
  "Advance IoT and BMS technology that makes every product smarter and safer",
];

export function VisionMissionSection() {
  return (
    <section className="bg-[#EDE8DC] py-10 md:py-20">
      <Container>

        {/* Section intro */}
        <div className="mb-10 sm:mb-14 text-center">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            What Drives Us
          </span>
          <h2 className="font-headline mt-4 sm:mt-5 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl">
            Purpose Behind Every Watt
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#6B6760]">
            JEOSWAP was founded on a clear conviction: India&apos;s energy future belongs to
            lithium — and it must reach every driver, every home, every corner.
          </p>
        </div>

        {/* Two-column split */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Vision card — dark */}
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#0B1220] p-5 sm:p-6">
            {/* Subtle glow */}
            <div
              className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(76,175,80,0.18) 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Icon badge */}
              <div className="mb-5 sm:mb-6 inline-flex items-center justify-center rounded-lg sm:rounded-xl border border-[#4CAF50]/30 bg-[#4CAF50]/10 p-2.5 sm:p-3">
                <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-[#4CAF50]" aria-hidden="true" />
              </div>

              {/* Eyebrow */}
              <p className="mb-1.5 sm:mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#4CAF50]">
                Our Vision
              </p>

              {/* Headline */}
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-white md:text-3xl">
                India&apos;s Next-Generation Smart Energy Ecosystem
              </h3>

              {/* Body */}
              <p className="mt-3 sm:mt-4 text-[13px] sm:text-[15px] leading-relaxed text-white/80">
                To build India&apos;s next-generation smart energy ecosystem through lithium battery
                technology — where every EV runs clean, every home stays powered, and every
                watt is intelligently managed.
              </p>
              <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-[15px] leading-relaxed text-white/80">
                We envision a connected network of smart home inverters, energy-efficient appliances, and
                IoT-enabled batteries that together eliminate energy anxiety for millions of
                Indians — permanently.
              </p>

              {/* Decorative rule */}
              <div className="mt-6 sm:mt-8 h-px w-full bg-gradient-to-r from-[#4CAF50]/40 via-[#4CAF50]/10 to-transparent" />
              <p className="mt-3 sm:mt-4 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-white/50">
                JEOSWAP
              </p>
            </div>
          </div>

          {/* Mission card — light green */}
          <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#EAF3EA] p-5 sm:p-6">
            {/* Subtle glow */}
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(46,125,50,0.12) 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Icon badge */}
              <div className="mb-5 sm:mb-6 inline-flex items-center justify-center rounded-lg sm:rounded-xl border border-[#2E7D32]/30 bg-[#2E7D32]/10 p-2.5 sm:p-3">
                <Target className="h-5 w-5 sm:h-6 sm:w-6 text-[#2E7D32]" aria-hidden="true" />
              </div>

              {/* Eyebrow */}
              <p className="mb-1.5 sm:mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
                Our Mission
              </p>

              {/* Headline */}
              <h3 className="font-headline text-xl sm:text-2xl font-bold text-[#1A1A1A] md:text-3xl">
                Five Commitments That Define Us
              </h3>

              {/* Mission bullet list */}
              <ul className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
                {missionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 text-[#2E7D32]"
                      aria-hidden="true"
                    />
                    <span className="text-[13px] sm:text-sm leading-relaxed text-[#6B6760]">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Decorative rule */}
              <div className="mt-6 sm:mt-8 h-px w-full bg-gradient-to-r from-[#4CAF50]/40 via-[#4CAF50]/10 to-transparent" />
              <p className="mt-3 sm:mt-4 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#9A958A]">
                contact@jeoswap.com
              </p>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
