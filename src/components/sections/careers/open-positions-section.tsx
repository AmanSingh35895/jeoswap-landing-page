import { ArrowRight, Clock3, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

type OpenRole = {
  title: string;
  location: string;
  schedule: string;
  dept: string;
  href: string;
};

const openRoles: OpenRole[] = [
  {
    title: "Software Engineer",
    location: "Remote / Hybrid",
    schedule: "Full-time",
    dept: "Engineering",
    href: "/contact",
  },
  {
    title: "Operations Lead",
    location: "New Delhi, IN",
    schedule: "Full-time",
    dept: "Operations",
    href: "/contact",
  },
  {
    title: "Product Designer",
    location: "Remote",
    schedule: "Full-time",
    dept: "Design",
    href: "/contact",
  },
  {
    title: "Systems Architect",
    location: "Austin, TX",
    schedule: "Full-time",
    dept: "Engineering",
    href: "/contact",
  },
];

export function OpenPositionsSection() {
  return (
    <section id="open-positions" className="bg-[#EDE8DC] py-14 md:py-20">
      <Container>

        {/* Section header */}
        <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {/* Eyebrow */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-4 py-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
                Open Positions
              </span>
            </div>
            <h2 className="font-headline text-3xl font-bold text-[#1A1A1A] md:text-4xl">
              Shape the Future of Energy
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#6B6760]">
              We&apos;re a small team doing big things. Every hire has real ownership and
              direct impact on India&apos;s energy infrastructure.
            </p>
          </div>

          {/* Roles badge */}
          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-4 py-2 text-sm font-bold text-[#1A1A1A]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5F2EA] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5F2EA]" />
              </span>
              4 ROLES AVAILABLE
            </span>
          </div>
        </div>

        {/* Position cards */}
        <div className="grid gap-4">
          {openRoles.map((role) => (
            <article
              key={role.title}
              className="group rounded-2xl glass-warm p-6 transition-all duration-200 hover:border-[#4CAF50] hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                {/* Left: role info */}
                <div className="space-y-2">
                  {/* Dept tag */}
                  <span className="inline-block rounded-full bg-[#EAF3EA] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#2E7D32]">
                    {role.dept}
                  </span>

                  {/* Title */}
                  <h3 className="font-headline text-xl font-bold text-[#1A1A1A] group-hover:text-[#2E7D32] transition-colors">
                    {role.title}
                  </h3>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-[#6B6760]">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
                      {role.location}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#C8E6C9]" aria-hidden="true" />
                    <span className="flex items-center gap-1.5">
                      <Clock3 className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
                      {role.schedule}
                    </span>
                  </div>
                </div>

                {/* Right: CTA */}
                <Link
                  href={role.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#4CAF50] px-5 py-2.5 text-[15px] font-semibold text-[#1A1A1A] transition-colors hover:bg-[#43A047] md:flex-shrink-0"
                >
                  Apply
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Open application block */}
        <div className="mt-12 rounded-2xl bg-white p-6">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#EAF3EA]">
                <Send className="h-5 w-5 text-[#2E7D32]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-lg font-bold text-[#1A1A1A]">
                  Don&apos;t see the right fit?
                </p>
                <p className="mt-1 max-w-md text-sm text-[#6B6760]">
                  We&apos;re always on the lookout for exceptional talent. Send us your profile
                  and we&apos;ll reach out when there&apos;s a match.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-full border border-[#D8D1C0] px-5 py-2.5 text-[15px] font-medium text-[#6B6760] transition-colors hover:bg-white"
            >
              Send Open Application
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

      </Container>
    </section>
  );
}
