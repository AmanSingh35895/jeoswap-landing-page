import { BadgeCheck, Tag, Zap } from "lucide-react";
import { Container } from "@/components/ui/container";

const PERKS = [
  {
    icon: Zap,
    title: "Priority Delivery",
    description:
      "Skip the queue on our newest product drops. Early adopters get their orders shipped first before general availability.",
    tone: "light" as const,
  },
  {
    icon: BadgeCheck,
    title: "Founding Badge",
    description:
      "Receive a unique digital badge. Unlock permanent \"Founding Member\" status for priority customer support and a mark of those who joined our movement from day one.",
    tone: "accent" as const,
  },
  {
    icon: Tag,
    title: "Exclusive Discounts",
    description:
      "Enjoy 15% off your first purchase from the store. Plus exclusive early access to seasonal sales and new product drops.",
    tone: "light" as const,
  },
];

export function FoundingPerksSection() {
  return (
    <section className="bg-[#EDE8DC] py-10 md:py-20">
      <Container>
        {/* Header */}
        <div className="mb-10 sm:mb-14 text-center">
          <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Founding Member Perks
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-[#1A1A1A] md:text-4xl">
            Early Adopters Are The{" "}
            <span className="text-[#2E7D32]">Architects</span>
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-[14px] sm:text-base text-[#6B6760]">
            You are not just a customer — you are shaping India&rsquo;s smart energy
            future. These perks are our way of saying thank you for believing
            first.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            const isAccent = perk.tone === "accent";

            return (
              <article
                key={perk.title}
                className={
                  isAccent
                    ? "group relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#2E7D32] p-5 sm:p-6 text-white"
                    : "group rounded-xl sm:rounded-2xl glass-warm p-5 sm:p-6 shadow-sm transition-shadow hover:shadow-md"
                }
              >
                {/* Icon bubble */}
                <div
                  className={`mb-5 sm:mb-6 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full ${
                    isAccent
                      ? "bg-white/15"
                      : "bg-[#EAF3EA]"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 sm:h-6 sm:w-6 ${isAccent ? "text-white" : "text-[#2E7D32]"}`}
                  />
                </div>

                <h3
                  className={`font-headline mb-2 sm:mb-3 text-lg sm:text-xl font-bold ${
                    isAccent ? "text-white" : "text-[#1A1A1A]"
                  }`}
                >
                  {perk.title}
                </h3>

                <p
                  className={`text-[13px] sm:text-sm leading-relaxed ${
                    isAccent ? "text-white/75" : "text-[#6B6760]"
                  }`}
                >
                  {perk.description}
                </p>

                {/* Accent card decorative icon */}
                {isAccent && (
                  <div className="pointer-events-none absolute -bottom-6 -right-6 opacity-10 transition-transform duration-700 group-hover:scale-125">
                    <BadgeCheck className="h-28 w-28" />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
