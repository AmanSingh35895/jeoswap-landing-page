import { MapPin, Radio, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/container";

const STATS = [
  {
    icon: Radio,
    value: "Q3 2026",
    label: "Store Launch",
    accent: false,
  },
  {
    icon: MapPin,
    value: "4",
    label: "Smart Products",
    accent: true,
  },
  {
    icon: TrendingUp,
    value: "Top 5%",
    label: "Waitlist Slot",
    accent: false,
  },
] as const;

const CITY_LIST = [
  "Delhi NCR",
  "Mumbai",
  "Patna",
  "Lucknow",
  "Varanasi",
  "Kanpur",
  "Agra",
  "Jaipur",
  "Bhopal",
  "Ranchi",
];

export function RolloutStatusSection() {
  return (
    <section className="bg-[#EDE8DC] py-10 md:py-20">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — copy */}
          <div>
            {/* Eyebrow */}
            <div className="mb-4 sm:mb-5 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              Rollout Status
            </div>

            <h2 className="font-headline mb-4 sm:mb-5 text-2xl sm:text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Where We&rsquo;re{" "}
              <span className="text-[#2E7D32]">Launching</span>
            </h2>

            <p className="mb-6 sm:mb-8 max-w-md text-[14px] sm:text-base leading-relaxed text-[#6B6760]">
              JEOSWAP is launching our completely redesigned smart product ecosystem
              across India. We&rsquo;re launching with 4 core products and scaling our dealer
              network aggressively before our full Q3&nbsp;2026 launch. Join now to secure priority delivery.
            </p>

            {/* City grid */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {CITY_LIST.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white border border-[#E5DFD2] px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium text-[#6B6760]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4CAF50]" />
                  {city}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#4CAF50]/30 bg-[#4CAF50]/10 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-[#2E7D32]">
                + More soon
              </span>
            </div>
          </div>

          {/* Right — stat cards */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 sm:gap-5 rounded-xl sm:rounded-2xl border border-[#E5DFD2] bg-[#F5F2EA] px-4 py-3.5 sm:px-6 sm:py-5"
                >
                  <div className="flex h-9 w-9 sm:h-11 sm:w-11 flex-shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-white">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#2E7D32]" />
                  </div>
                  <div>
                    <p
                      className={`text-xl sm:text-2xl font-bold ${
                        stat.accent ? "text-[#2E7D32]" : "text-[#1A1A1A]"
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#9A958A]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* CTA nudge */}
            <div className="rounded-xl sm:rounded-2xl border border-[#4CAF50]/20 bg-[#4CAF50]/5 px-4 py-3.5 sm:px-6 sm:py-5 text-center">
              <p className="text-[13px] sm:text-sm font-semibold text-[#2E7D32]">
                Waitlist closes before launch.
              </p>
              <p className="mt-1 text-[11px] sm:text-xs text-[#9A958A]">
                Secure your slot while it&rsquo;s open — free, no commitment.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
