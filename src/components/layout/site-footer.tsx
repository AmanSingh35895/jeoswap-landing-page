import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#1A1A1A] text-[#F5F2EA]">
      {/* Main footer content */}
      <Container className="py-8 md:py-12">
        {/* Top row: brand + newsletter CTA */}
        <div className="mb-8 flex flex-col items-start justify-between gap-6 md:mb-10 md:flex-row md:items-end md:gap-8">
          <div>
            <Link href="/" className="inline-block">
              <span
                className="block h-7 w-[104px] sm:h-8 sm:w-[120px] bg-[#F5F2EA] logo-mask"
                aria-label="JEOSWAP"
              />
            </Link>
            <p className="hidden sm:block mt-3 max-w-sm text-[12px] leading-relaxed text-[#9A958A] sm:mt-4 sm:text-[15px]">
              India&apos;s smart energy ecosystem.
              Swap your old technology to new Lithium batteries, BLDC fans, and home energy solutions — built for
              drivers, homes, and businesses with JEOSWAP.
            </p>
          </div>

          <Link
            href="/early-access"
            className="group inline-flex items-center gap-2 rounded-full border border-[#4CAF50] bg-[#4CAF50]/10 px-4 py-2 text-xs font-semibold text-[#4CAF50] transition-all hover:bg-[#4CAF50] hover:text-[#1A1A1A] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Get Early Access
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Divider */}
        <div className="mb-6 h-px bg-[#2A2A28] sm:mb-8" />

        {/* Nav columns */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-8">
          {siteConfig.footerNav.map((group) => (
            <div key={group.title}>
              <p className="mb-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B6760] sm:mb-4">
                {group.title}
              </p>
              <ul className="flex flex-col gap-2.5 sm:gap-3">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-[12px] sm:text-[14px] text-[#9A958A] transition-colors hover:text-[#4CAF50]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-[#2A2A28]">
        <Container className="flex flex-col items-center justify-between gap-3 py-4 sm:flex-row sm:gap-4 sm:py-6">
          <p className="text-[10px] text-center sm:text-left sm:text-xs text-[#6B6760]">
            &copy; {new Date().getFullYear()} JEOSWAP. All rights reserved.
            <span className="mx-1.5 sm:mx-2 text-[#4A463E]">&middot;</span>
            <span className="text-[#4A463E]">
              JEOSWAP
            </span>
          </p>

          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href="mailto:contact@jeoswap.com"
              aria-label="Email JEOSWAP"
              className="text-[#6B6760] transition-colors hover:text-[#4CAF50]"
            >
              <svg className="h-4 w-4 sm:h-4.5 sm:w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <span className="h-3 w-px bg-[#2A2A28]" />
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href="https://www.linkedin.com/in/md-aamir-939a3840a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JEOSWAP on LinkedIn"
                className="text-[#6B6760] transition-colors hover:text-[#4CAF50]"
              >
                <svg className="h-4 w-4 sm:h-4.5 sm:w-4.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/jeoswap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JEOSWAP on Instagram"
                className="text-[#6B6760] transition-colors hover:text-[#4CAF50]"
              >
                <svg className="h-4 w-4 sm:h-4.5 sm:w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
