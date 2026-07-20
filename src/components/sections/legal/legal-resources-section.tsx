import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  Cookie,
  FileText,
  Gavel,
  Lock,
  Mail,
  Shield,
} from "lucide-react";
import Link from "next/link";
import {
  cookieSection,
  legalCta,
  legalHero,
  legalNav,
  privacySection,
  termsSection,
} from "@/data/legal";
import { Container } from "@/components/ui/container";

const navIconMap: Record<(typeof legalNav)[number]["icon"], LucideIcon> = {
  shield: Shield,
  description: FileText,
  cookie: Cookie,
};

const sectionIconMap: Record<
  | (typeof privacySection)["sectionIcon"]
  | (typeof termsSection)["sectionIcon"]
  | (typeof cookieSection)["sectionIcon"],
  LucideIcon
> = {
  lock: Lock,
  gavel: Gavel,
  cookie: Cookie,
};

export function LegalResourcesSection() {
  return (
    <main className="py-10 md:py-20">
      <Container>
        <div className="mb-10 sm:mb-16">
          <h1 className="font-headline text-3xl font-bold tracking-tight text-black md:text-5xl">
            {legalHero.title}
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-[#45464d]">
            {legalHero.description}
          </p>
        </div>

        <div className="flex flex-col gap-16 lg:flex-row">
          <aside className="w-full shrink-0 lg:w-64">
            <nav className="sticky top-32 space-y-2">
              {legalNav.map((item, index) => {
                const Icon = navIconMap[item.icon];
                const activeClasses =
                  index === 0
                    ? "bg-primary-dark text-white"
                    : "text-[#45464d] hover:bg-surface-container";

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-all ${activeClasses}`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-12 border-t border-outline-variant pt-8">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#45464d]">
                  Last Updated
                </p>
                <p className="text-sm text-[#45464d]">{legalHero.lastUpdated}</p>
              </div>
            </nav>
          </aside>

          <div className="max-w-3xl flex-1">
            <LegalSectionHeader section={privacySection} />
            <div className="space-y-8">
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  1. Data Collection
                </h3>
                <p className="mb-4 leading-relaxed text-[#45464d]">
                  At Jeoswap, we collect information to provide better services to
                  our users. The types of information we collect include:
                </p>
                <ul className="space-y-3">
                  {[
                    "Personal Identification: Name, email address, and phone number when you register for an account.",
                    "Station Data: Location of EV charging stations and usage patterns to optimize grid connectivity.",
                    "Technical Info: IP addresses, browser types, and device identifiers for security and performance monitoring.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[#45464d]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#006e2d]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  2. How We Use Information
                </h3>
                <p className="leading-relaxed text-[#45464d]">
                  We process your information for purposes based on legitimate
                  business interests, the fulfillment of our contract with you,
                  compliance with our legal obligations, and/or your consent.
                  This includes managing your station preferences, processing
                  swap transactions, and sending technical updates.
                </p>
              </div>
              <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-low p-6">
                <h3 className="mb-3 text-xl font-bold text-black">
                  3. Data Security
                </h3>
                <p className="italic leading-relaxed text-[#45464d]">
                  We implement a variety of security measures to maintain the
                  safety of your personal information. Your data is contained
                  behind secured networks and is only accessible by a limited
                  number of persons who have special access rights.
                </p>
              </div>
            </div>

            <hr className="my-16 border-outline-variant" />

            <LegalSectionHeader section={termsSection} />
            <div className="space-y-8">
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  1. Agreement to Terms
                </h3>
                <p className="leading-relaxed text-[#45464d]">
                  By accessing or using Jeoswap services, you agree to be bound
                  by these Terms of Service. If you disagree with any part of
                  the terms, you may not access our hardware or software
                  solutions.
                </p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  2. User Responsibilities
                </h3>
                <p className="mb-4 leading-relaxed text-[#45464d]">
                  As a user of Jeoswap, you are responsible for:
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-outline-variant p-4">
                    <h4 className="mb-1 font-bold text-black">Account Security</h4>
                    <p className="text-sm text-[#45464d]">
                      Maintaining the confidentiality of your account
                      credentials.
                    </p>
                  </div>
                  <div className="rounded-xl border border-outline-variant p-4">
                    <h4 className="mb-1 font-bold text-black">Proper Usage</h4>
                    <p className="text-sm text-[#45464d]">
                      Using charging stations and swapping hardware according to
                      safety guidelines.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  3. Limitations of Liability
                </h3>
                <p className="leading-relaxed text-[#45464d]">
                  Jeoswap shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages resulting from
                  your access to or use of, or inability to access or use, the
                  services or any content on the services.
                </p>
              </div>
            </div>

            <hr className="my-16 border-outline-variant" />

            <LegalSectionHeader section={cookieSection} />
            <div className="space-y-8">
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  1. Cookie Usage
                </h3>
                <p className="leading-relaxed text-[#45464d]">
                  We use cookies and similar tracking technologies to improve
                  performance, understand site usage, and provide a more
                  relevant browsing experience across Jeoswap services.
                </p>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  2. Types of Cookies
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-outline-variant p-4">
                    <h4 className="mb-1 font-bold text-black">
                      Essential Cookies
                    </h4>
                    <p className="text-sm text-[#45464d]">
                      Required for site navigation, security, and core account
                      functions.
                    </p>
                  </div>
                  <div className="rounded-xl border border-outline-variant p-4">
                    <h4 className="mb-1 font-bold text-black">
                      Analytics Cookies
                    </h4>
                    <p className="text-sm text-[#45464d]">
                      Help us understand how visitors interact with our pages
                      and infrastructure content.
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black">
                  3. Managing Preferences
                </h3>
                <p className="leading-relaxed text-[#45464d]">
                  You can control or disable cookies through your browser
                  settings, though some functionality may be reduced if you
                  disable essential cookies.
                </p>
              </div>
            </div>

            <div className="mt-12 sm:mt-16 rounded-2xl sm:rounded-3xl bg-black p-8 sm:p-12 text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-white">{legalCta.title}</h3>
              <p className="mt-3 sm:mt-4 mb-6 sm:mb-8 text-sm sm:text-base text-[#cbd5e1]">{legalCta.description}</p>
              <Link
                href={legalCta.cta.href}
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-[#006e2d] px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-bold text-white transition-opacity hover:opacity-90"
              >
                {legalCta.cta.label}
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}

type LegalSectionHeaderProps = {
  section:
    | typeof privacySection
    | typeof termsSection
    | typeof cookieSection;
};

function LegalSectionHeader({ section }: LegalSectionHeaderProps) {
  const Icon = sectionIconMap[section.sectionIcon];

  return (
    <section id={section.id} className="mb-8 scroll-mt-32">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#006e2d]">
        <Icon className="h-4 w-4" />
        {section.sectionLabel}
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-black">{section.title}</h2>
    </section>
  );
}
