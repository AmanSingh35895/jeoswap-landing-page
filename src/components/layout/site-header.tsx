"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useCallback, useEffect } from "react";
import { Menu, X, ChevronDown, Battery, Wind, Home } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GoogleTranslate } from "@/components/ui/google-translate";

const PRODUCTS = [
  { label: "E-Rickshaw Battery", href: "/products/e-rickshaw-battery", icon: Battery, desc: "Smart BMS · 100+ km range" },
  { label: "2 Wheeler Battery", href: "/products/two-wheeler-battery", icon: Battery, desc: "Lithium · Long life" },
  { label: "BLDC Fan", href: "/products/bldc-fan", icon: Wind, desc: "Low power · Silent" },
  { label: "Home Inverter", href: "/products/home-inverter", icon: Home, desc: "Lithium-ready backup" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileMenuOpen(false);
    setMobileDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setMobileDropdownOpen(false);
  }, []);

  const isProductActive = PRODUCTS.some((p) => pathname === p.href);
  const isNavActive = (href: string) => pathname === href;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? "frost border-[#E5DFD2]" : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-6">
          <Link href="/" className="flex items-center outline-none">
            <span
              className="h-7 w-[104px] bg-[#4CAF50] logo-mask transition-colors hover:bg-[#2E7D32]"
              aria-label={siteConfig.name}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {siteConfig.mainNav.map((item) => {
              if (item.dropdown) {
                return (
                  <div key={item.href} className="group relative">
                    <button
                      type="button"
                      className={`flex items-center gap-1 text-[14px] transition-colors ${
                        isProductActive ? "text-[#2E7D32]" : "text-[#4A463E] hover:text-[#1A1A1A]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-180" />
                    </button>

                    <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="overflow-hidden rounded-2xl border border-[#E5DFD2] bg-white p-1.5 shadow-[0_16px_48px_rgba(26,22,14,0.15)]">
                        {PRODUCTS.map((product) => {
                          const Icon = product.icon;
                          const isActive = pathname === product.href;
                          return (
                            <Link
                              key={product.href}
                              href={product.href}
                              className={`group/item flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                isActive ? "bg-[#EAF3EA]" : "hover:bg-[#F5F2EA]"
                              }`}
                            >
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                  isActive
                                    ? "bg-[#4CAF50] text-white"
                                    : "bg-[#F0ECE2] text-[#6B6760] group-hover/item:text-[#2E7D32]"
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="flex flex-col">
                                <span className={`text-[13px] font-medium leading-tight ${isActive ? "text-[#2E7D32]" : "text-[#1A1A1A]"}`}>
                                  {product.label}
                                </span>
                                <span className="mt-0.5 text-[11px] text-[#9A958A]">{product.desc}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14px] transition-colors ${
                    isActive ? "text-[#2E7D32]" : "text-[#4A463E] hover:text-[#1A1A1A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center md:flex gap-4">
            <Link
              href="/early-access"
              className="inline-flex items-center rounded-full bg-[#1A1A1A] px-4 py-2 text-[13px] font-medium text-[#F5F2EA] transition-colors hover:bg-[#2A2A28]"
            >
              Get Started
            </Link>
            <GoogleTranslate />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A463E] transition-colors hover:text-[#1A1A1A] md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#1A1A1A]/30 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <nav
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(82vw,320px)] flex-col border-l border-[#E5DFD2] bg-[#F5F2EA] transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#E5DFD2] px-5">
          <span className="h-6 w-[96px] bg-[#4CAF50] logo-mask" aria-label={siteConfig.name} />
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4A463E] transition-colors hover:text-[#1A1A1A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex flex-col gap-0.5">
            {siteConfig.mainNav.map((item) => {
              if (item.dropdown) {
                return (
                  <div key={item.href}>
                    <button
                      type="button"
                      onClick={() => setMobileDropdownOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors ${
                        isProductActive ? "text-[#2E7D32]" : "text-[#1A1A1A] hover:bg-[#EDE8DC]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileDropdownOpen ? "rotate-180 text-[#2E7D32]" : "text-[#9A958A]"
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        mobileDropdownOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col gap-0.5 py-1 pl-3">
                          {PRODUCTS.map((product) => {
                            const Icon = product.icon;
                            const isActive = pathname === product.href;
                            return (
                              <Link
                                key={product.href}
                                href={product.href}
                                onClick={closeMobileMenu}
                                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-colors ${
                                  isActive ? "text-[#2E7D32]" : "text-[#4A463E] hover:text-[#1A1A1A]"
                                }`}
                              >
                                <Icon className="h-4 w-4 shrink-0 text-[#2E7D32]" />
                                <span className="font-medium">{product.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={`rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                    isActive ? "text-[#2E7D32]" : "text-[#1A1A1A] hover:bg-[#EDE8DC]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#E5DFD2] p-4 flex flex-col gap-4">
          <Link
            href="/early-access"
            onClick={closeMobileMenu}
            className="flex items-center justify-center rounded-full bg-[#1A1A1A] px-5 py-2.5 text-sm font-medium text-[#F5F2EA] transition-colors hover:bg-[#2A2A28]"
          >
            Get Started
          </Link>
          <div className="flex justify-center">
            <GoogleTranslate />
          </div>
        </div>
      </nav>
    </>
  );
}
