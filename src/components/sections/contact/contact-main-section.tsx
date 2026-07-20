import { Mail, Phone, Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/forms/contact-form";

export function ContactMainSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F2EA] py-10 pt-28 md:py-12 md:pt-32">
      {/* Background glow orb */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[600px] -translate-y-1/3 rounded-full"
        style={{ background: "rgba(76,175,80,0.07)", filter: "blur(120px)" }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Header */}
        <div className="mx-auto mb-5 sm:mb-6 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
            Get in Touch
          </span>
          <h1 className="font-headline mt-3 text-3xl font-extrabold leading-[1.1] text-[#1A1A1A] sm:text-4xl md:text-5xl">
            Let&apos;s build India&apos;s clean energy future together
          </h1>
          <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg leading-relaxed text-[#6B6760]">
            Whether you&apos;re an e-rickshaw driver, fleet operator, dealer, or household
            looking for smarter energy — our team is ready to connect.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-5">
          {/* Left: Contact Info */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-2">
            <div className="rounded-xl sm:rounded-2xl glass-warm p-4 sm:p-5 md:p-6">
              <h2 className="font-headline mb-4 sm:mb-5 text-lg sm:text-xl font-bold text-[#1A1A1A]">
                Contact Information
              </h2>

              {/* Email */}
              <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#4CAF50]/10 text-[#2E7D32]">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="mb-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#9A958A]">
                    Email
                  </p>
                  <a
                    href="mailto:contact@jeoswap.com"
                    className="text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:text-[#2E7D32] transition-colors"
                  >
                    contact@jeoswap.com
                  </a>
                  <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[#9A958A]">Avg. response: 2 hours</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#4CAF50]/10 text-[#2E7D32]">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="mb-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#9A958A]">
                    Phone
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                    1800-XXX-XXXX
                    <span className="ml-1.5 sm:ml-2 text-[10px] sm:text-xs font-normal text-[#6B6760]">Enquiry</span>
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                    1800-XXX-XXXX
                    <span className="ml-1.5 sm:ml-2 text-[10px] sm:text-xs font-normal text-[#6B6760]">Support</span>
                  </p>
                  {/* Available 24/7 badge */}
                  <span className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#4CAF50]/10 border border-[#4CAF50]/20 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold text-[#2E7D32]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4CAF50]" />
                    Available 24/7
                  </span>
                </div>
              </div>

              {/* Company */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#4CAF50]/10 text-[#2E7D32]">
                  <Building2 className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <p className="mb-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#9A958A]">
                    Company
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#1A1A1A]">JEOSWAP</p>
                  <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[#9A958A]">HQ</p>
                </div>
              </div>
            </div>

            {/* Quick links / audiences card */}
            <div className="rounded-xl sm:rounded-2xl glass-warm p-4 sm:p-5 md:p-6">
              <p className="mb-2 sm:mb-3 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#9A958A]">
                Who we help
              </p>
              <ul className="space-y-1.5 sm:space-y-2">
                {[
                  "E-Rickshaw Drivers",
                  "Fleet Operators",
                  "Rural & Urban Households",
                  "Dealers & Franchisees",
                ].map((audience) => (
                  <li key={audience} className="flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm text-[#6B6760]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4CAF50]" />
                    {audience}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Form */}
          <div className="rounded-xl sm:rounded-2xl glass-warm p-4 sm:p-5 md:p-6 lg:col-span-3">
            <h2 className="font-headline mb-4 sm:mb-5 text-lg sm:text-xl font-bold text-[#1A1A1A]">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
