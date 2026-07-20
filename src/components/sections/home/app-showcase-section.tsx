import { Smartphone, Check, MapPin, Zap, ArrowRight } from "lucide-react";
import { appFeatures } from "@/data/home";
import { Container } from "@/components/ui/container";

/* ─────────────────────────────────────────────────────────────
   Phone mockup — self-contained dark device, coded UI.
───────────────────────────────────────────────────────────── */
function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[240px] md:max-w-[280px]">
      {/* Floating card — Battery % */}
      <div
        className="float absolute -left-4 top-8 md:-left-10 md:top-12 z-20 flex items-center gap-2 md:gap-2.5 rounded-xl md:rounded-2xl border border-[#E5DFD2] bg-white px-2.5 py-1.5 md:px-3.5 md:py-2.5 shadow-[0_10px_30px_rgba(26,22,14,0.1)]"
        style={{ animationDelay: "0.4s" }}
      >
        <div className="flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-md md:rounded-lg bg-[#EAF3EA]">
          <Zap className="h-3 w-3 md:h-4 md:w-4 text-[#2E7D32]" />
        </div>
        <div>
          <p className="text-[8px] md:text-[10px] font-medium text-[#9A958A]">Battery</p>
          <p className="text-xs md:text-sm font-semibold text-[#1A1A1A]">87%</p>
        </div>
      </div>

      {/* Floating card — Nearest Station */}
      <div
        className="float absolute -right-4 bottom-14 md:-right-8 md:bottom-20 z-20 flex items-center gap-2 md:gap-2.5 rounded-xl md:rounded-2xl border border-[#E5DFD2] bg-white px-2.5 py-1.5 md:px-3.5 md:py-2.5 shadow-[0_10px_30px_rgba(26,22,14,0.1)]"
        style={{ animationDelay: "0.8s" }}
      >
        <div className="flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-md md:rounded-lg bg-[#EAF3EA]">
          <MapPin className="h-3 w-3 md:h-4 md:w-4 text-[#2E7D32]" />
        </div>
        <div>
          <p className="text-[8px] md:text-[10px] font-medium text-[#9A958A]">Station</p>
          <p className="text-xs md:text-sm font-semibold text-[#1A1A1A]">0.3 km</p>
        </div>
      </div>

      {/* Phone shell — dark device */}
      <div className="relative z-10 mx-auto aspect-[9/18] w-full overflow-hidden rounded-[2rem] md:rounded-[2.2rem] border-[4px] md:border-[6px] border-[#1A1A17] bg-[#16160F] shadow-[0_20px_50px_rgba(26,22,14,0.25)] md:shadow-[0_30px_70px_rgba(26,22,14,0.25)]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 pt-3 md:px-5 md:pt-4 pb-1.5 md:pb-2">
          <span className="text-[9px] md:text-[10px] font-semibold text-[#8A877E]">9:41</span>
          <div className="h-3 md:h-4 w-12 md:w-16 rounded-full bg-[#000]" />
          <div className="flex items-center gap-1">
            <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-[#4CAF50]" />
            <span className="text-[9px] md:text-[10px] font-semibold text-[#8A877E]">5G</span>
          </div>
        </div>

        {/* App header */}
        <div className="flex items-center justify-between bg-[#4CAF50]/[0.12] px-4 py-2.5 md:px-5 md:py-3">
          <div>
            <p className="text-[9px] md:text-[11px] font-bold uppercase tracking-widest text-[#5DBF61]">JEOSWAP</p>
            <p className="text-[10px] md:text-xs text-[#8A877E]">Smart Swap App</p>
          </div>
          <div className="flex h-6 w-6 md:h-8 md:w-8 items-center justify-center rounded-full bg-[#4CAF50]/20">
            <Smartphone className="h-3 w-3 md:h-4 md:w-4 text-[#5DBF61]" />
          </div>
        </div>

        {/* Battery status */}
        <div className="mx-3 md:mx-4 mt-2.5 md:mt-3 rounded-lg md:rounded-xl bg-[#21211A] p-2.5 md:p-3">
          <div className="mb-1.5 md:mb-2 flex items-center justify-between">
            <span className="text-[9px] md:text-[10px] font-semibold text-[#8A877E]">Battery Health</span>
            <span className="text-[9px] md:text-[10px] font-bold text-[#5DBF61]">87%</span>
          </div>
          <div className="h-1.5 md:h-2 overflow-hidden rounded-full bg-[#0E0E0A]">
            <div className="h-full rounded-full bg-gradient-to-r from-[#4CAF50] to-[#43A047]" style={{ width: "87%" }} />
          </div>
          <div className="mt-1.5 md:mt-2 flex justify-between">
            <span className="text-[8px] md:text-[9px] text-[#6E6B62]">Temp: 32°C</span>
            <span className="text-[8px] md:text-[9px] text-[#6E6B62]">Cycles: 124</span>
          </div>
        </div>

        {/* Map */}
        <div className="mx-3 md:mx-4 mt-2.5 md:mt-3 overflow-hidden rounded-lg md:rounded-xl border border-[#2A2A22] bg-[#0E0E0A] h-[75px] md:h-[90px]">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute left-1/3 top-0 h-full w-px bg-[#4CAF50]" />
              <div className="absolute left-2/3 top-0 h-full w-px bg-[#4CAF50]" />
              <div className="absolute top-1/2 left-0 h-px w-full bg-[#4CAF50]" />
              <div className="absolute top-1/4 left-0 h-px w-full bg-[#4CAF50]" />
              <div className="absolute top-3/4 left-0 h-px w-full bg-[#4CAF50]" />
            </div>
            <div className="absolute left-[45%] top-[30%] flex items-center gap-1">
              <div className="h-2.5 w-2.5 md:h-3 md:w-3 rounded-full border-2 border-[#4CAF50] bg-[#4CAF50]/40" />
              <span className="rounded bg-[#4CAF50] px-1 py-0.5 text-[6px] md:text-[7px] font-bold text-[#0A0F0A]">SWAP</span>
            </div>
            <div className="absolute left-[60%] top-[55%] h-2 w-2 md:h-2.5 md:w-2.5 rounded-full border-2 border-white bg-white" />
            <div className="absolute bottom-1 right-2 md:bottom-1.5 md:right-2.5">
              <span className="text-[7px] md:text-[8px] font-semibold text-[#5DBF61]">0.3 km away</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-3 md:mx-4 mt-2.5 md:mt-3 grid grid-cols-2 gap-1.5 md:gap-2">
          {[
            { label: "Today's km", value: "48 km" },
            { label: "Saved", value: "₹84" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg md:rounded-xl bg-[#21211A] px-2 py-1.5 md:px-3 md:py-2 text-center">
              <p className="text-xs md:text-sm font-bold text-[#5DBF61]">{stat.value}</p>
              <p className="text-[8px] md:text-[9px] text-[#6E6B62]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mx-3 md:mx-4 mt-2.5 md:mt-3">
          <div className="flex items-center justify-between rounded-lg md:rounded-xl bg-[#4CAF50] px-3 md:px-4 py-2 md:py-2.5">
            <span className="text-[10px] md:text-xs font-bold text-[#0A0F0A]">Find Dealer</span>
            <ArrowRight className="h-3 w-3 md:h-3.5 md:w-3.5 text-[#0A0F0A]" />
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mx-3 md:mx-4 mt-3 md:mt-4 flex justify-around rounded-xl md:rounded-2xl bg-[#21211A] px-1 md:px-2 py-2 md:py-2.5">
          {["HOME", "STORE", "CONTACT", "SETTINGS"].map((item, i) => (
            <div key={item} className="flex flex-col items-center gap-0.5">
              <div className={`h-1 w-1 rounded-full ${i === 0 ? "bg-[#4CAF50]" : "bg-[#3A3A30]"}`} />
              <span className={`text-[7px] md:text-[8px] font-semibold ${i === 0 ? "text-[#5DBF61]" : "text-[#6E6B62]"}`}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   App Showcase Section
───────────────────────────────────────────────────────────── */
export function AppShowcaseSection() {
  return (
    <section className="bg-[#EDE8DC] py-14 md:py-24 overflow-hidden">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* LEFT */}
          <div className="order-2 lg:order-1">
            <span className="chip-green inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
              <Smartphone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              JEOSWAP Smart App
            </span>

            <h2 className="font-display mt-4 sm:mt-5 text-[28px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1A1A1A] md:text-[40px]">
              Control everything{" "}
              <span className="display-italic text-[#2E7D32]">from your phone</span>
            </h2>

            <p className="mt-3 sm:mt-4 max-w-lg text-[14px] sm:text-[15px] leading-relaxed text-[#6B6760]">
              The JEOSWAP app puts the entire battery-swapping ecosystem in your
              pocket — live station maps, instant payments, and real-time battery
              health, all in one place.
            </p>

            <ul className="mt-7 space-y-4">
              {appFeatures.slice(0, 3).map((feature) => (
                <li key={feature.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#EAF3EA] text-[#2E7D32]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">{feature.title}</p>
                    <p className="mt-0.5 text-sm text-[#6B6760]">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/early-access"
                className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#43A047]"
              >
                <Smartphone className="h-4 w-4" />
                Download App
              </a>
              <a
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C0] px-5 py-2.5 text-[15px] font-medium text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A]/[0.04]"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="order-1 flex items-center justify-center lg:order-2">
            <PhoneMockup />
          </div>
        </div>
      </Container>
    </section>
  );
}
