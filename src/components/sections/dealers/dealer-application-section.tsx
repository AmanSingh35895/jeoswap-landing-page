import { Container } from "@/components/ui/container";
import { DealerApplicationForm } from "@/components/forms/dealer-form";

const testimonial = {
  stat: "950+",
  label: "Global Partnerships",
  quote:
    '"Becoming a JEOSWAP dealer transformed our petrol station into a high-revenue smart energy hub. The support team is phenomenal and the revenue share is real."',
  author: "Rajesh Sharma",
  role: "Dealer, Lucknow",
};

export function DealerApplicationSection() {
  return (
    <section id="apply" className="bg-[#EDE8DC] py-10 md:py-20">
      <Container>
        {/* Header */}
        <div className="mb-8 sm:mb-10 flex flex-col items-center text-center">
          <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
            Apply Today
          </div>
          <h2 className="font-headline max-w-2xl text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[#1A1A1A] lg:text-[36px]">
            Start your application
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-[14px] sm:text-base text-[#6B6760]">
            Submit your details and our dealer partnership team will reach out
            within 48 hours for a feasibility assessment.
          </p>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E5DFD2] lg:flex-row">

          {/* Form side */}
          <div className="flex-1 bg-[#F5F2EA] p-5 sm:p-6 lg:p-10">
            <DealerApplicationForm />
          </div>

          {/* Aside — stat + testimonial */}
          <div className="relative flex flex-col justify-end overflow-hidden bg-[#4CAF50] p-6 sm:p-8 lg:w-[340px] lg:p-10">
            {/* Subtle pattern overlay */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(0,0,0,0.12) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Decorative orb */}
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              {/* Stat block */}
              <div className="mb-6 sm:mb-8">
                <div className="font-headline text-4xl sm:text-5xl font-medium text-[#1A1A1A]">
                  {testimonial.stat}
                </div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A]/70">
                  {testimonial.label}
                </div>
              </div>

              {/* Testimonial card */}
              <div className="rounded-xl sm:rounded-2xl border border-white/30 bg-white/20 p-5 sm:p-6 backdrop-blur-md">
                <p className="font-medium italic leading-relaxed text-[13px] sm:text-base text-[#1A1A1A]">
                  {testimonial.quote}
                </p>
                <div className="mt-4 sm:mt-5 flex items-center gap-2.5 sm:gap-3">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F5F2EA]/20 text-xs sm:text-sm font-bold text-[#1A1A1A]">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[13px] sm:text-sm font-bold text-[#1A1A1A]">
                      {testimonial.author}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#1A1A1A]/70">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
