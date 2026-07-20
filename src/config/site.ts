import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "JEOSWAP",
  description:
    "India's Smart Energy Ecosystem — Upgrading old technology to new Lithium Batteries, Home Energy Solutions, and BLDC Fans.",
  url: "https://www.jeoswap.com",
  mainNav: [
    { label: "Home", href: "/" },
    {
      label: "Products",
      href: "/products",
      dropdown: [
        { label: "E-Rickshaw Battery", href: "/products/e-rickshaw-battery" },
        { label: "2 Wheeler Battery", href: "/products/two-wheeler-battery" },
        { label: "BLDC Fan", href: "/products/bldc-fan" },
        { label: "Home Inverter", href: "/products/home-inverter" },
      ],
    },
    { label: "Store", href: "/store" },
    { label: "Dealers", href: "/dealers" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: [
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Store", href: "/store" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "E-Rickshaw Battery", href: "/products/e-rickshaw-battery" },
        { label: "2 Wheeler Battery", href: "/products/two-wheeler-battery" },
        { label: "BLDC Fan", href: "/products/bldc-fan" },
        { label: "Home Inverter", href: "/products/home-inverter" },
      ],
    },
    {
      title: "Business",
      links: [
        { label: "Dealership", href: "/dealers" },
        { label: "Franchise", href: "/dealers#franchise" },
        { label: "Partnerships", href: "/dealers#partnerships" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/legal#privacy-policy" },
        { label: "Terms & Conditions", href: "/legal#terms-of-service" },
        { label: "Cookie Policy", href: "/legal#cookie-policy" },
      ],
    },
  ],
};
