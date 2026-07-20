export type NavItem = {
  label: string;
  href: string;
  dropdown?: NavItem[];
};

export type FooterLinkGroup = {
  title: string;
  links: NavItem[];
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
};

export type FeatureItem = {
  title: string;
  description: string;
};

export type StatItem = {
  label: string;
  value: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  mainNav: NavItem[];
  footerNav: FooterLinkGroup[];
};

export type ProductCard = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  category: string;
  href: string;
};

export type StepItem = {
  step: number;
  title: string;
  description: string;
};

export type BenefitItem = {
  title: string;
  description: string;
};

export type AppFeature = {
  title: string;
  description: string;
};

export type DealerBenefit = {
  title: string;
  description: string;
};

export type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  company: string;
};
