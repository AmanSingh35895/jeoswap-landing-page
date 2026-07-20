import type { CtaLink } from "@/types/marketing";

type LegalNavItem = {
  label: string;
  href: string;
  icon: "shield" | "description" | "cookie";
};

type LegalSection = {
  id: "privacy-policy" | "terms-of-service" | "cookie-policy";
  sectionLabel: string;
  sectionIcon: "lock" | "gavel" | "cookie";
  title: string;
};

export const legalHero = {
  title: "Legal Resources",
  description:
    "Everything you need to know about our data practices, user agreements, and how we protect your energy transition journey.",
  lastUpdated: "October 24, 2024",
};

export const legalNav: LegalNavItem[] = [
  {
    label: "Privacy Policy",
    href: "#privacy-policy",
    icon: "shield",
  },
  {
    label: "Terms of Service",
    href: "#terms-of-service",
    icon: "description",
  },
  {
    label: "Cookie Policy",
    href: "#cookie-policy",
    icon: "cookie",
  },
];

export const privacySection: LegalSection = {
  id: "privacy-policy",
  sectionLabel: "Section 01",
  sectionIcon: "lock",
  title: "Privacy Policy",
};

export const termsSection: LegalSection = {
  id: "terms-of-service",
  sectionLabel: "Section 02",
  sectionIcon: "gavel",
  title: "Terms of Service",
};

export const cookieSection: LegalSection = {
  id: "cookie-policy",
  sectionLabel: "Section 03",
  sectionIcon: "cookie",
  title: "Cookie Policy",
};

export const legalCta = {
  title: "Have questions about our legal terms?",
  description:
    "Our legal team is here to help you understand your rights and our obligations.",
  cta: {
    label: "Contact Legal Team",
    href: "mailto:legal@jeoswap.com",
  } satisfies CtaLink,
};
