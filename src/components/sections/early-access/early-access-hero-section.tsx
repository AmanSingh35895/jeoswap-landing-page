import Image from "next/image";
import { Zap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { EarlyAccessForm } from "@/components/forms/early-access-form";

const AVATAR_STACK = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsumXceRKwrn2q12zyDdPbWo_jk1XgE02VESeXP8McdFd0OExLXqJiUzGkkUNEhXmnRuCia9weMKvz9vHl-KaXQUalVsbLt0TbFx_4Yw4yN6WRjAuCpyaP7yEout-Rkppk7FH2_fkSoLjRA-ywMYFOmz-_K7E2gaLc20eMVROTyvA9CJO5MCmjRs6ic94AmOKDmEHS-mFbp_bj27XlRgWIfVPUjNgcVnUeUvJffnvkq3YGehSRleIG2LM_6nhQdF8KTqVOXa5kHf8",
    alt: "Driver on the JEOSWAP waitlist",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Mgh-WfVtfiENDvg3qcRyEkfK5E5UeWpWJ6hhAZbk0EsSmx6C8eYaTYlyhv0Vk57-bnYAgdFr6yuG10BeEmZSsxlSGBKSzfm6qY-gDcJXV0sl1u0lBJnUXDnJg6Byg9ccJGNWAgTZAX8umu4wnESFhPObK5NRCW_Op41qgtjPGLPZU91R18KzBvUj2pFW7lHYo4tmfvLTqrBxEqLPhao6A2olZ0ppk2op048ua5FjmmRxk5UhlV0bli7tWQsFt1xaH3isyAI7Ljo",
    alt: "Fleet operator on the JEOSWAP waitlist",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIaik5b7SAwDe-vJWAMYEulEysG-b27hWAD2ixbxAJnz357eVpRQsU8gnNUjJSWAxdTFNvGopyz1mrI3OE7EbDJQNLJHBq-bYUNNbzOz0-fJK_erfRYdcsjB1gWHTayC5wEj7wH3IKmjksDkkF9lyaXhzZsTrr9jfTjoqwA-SuppXxWoG7baNK08a8IOLuZXq_ywX5KMJs8zgtAglwRuSd8-rZAsOk4uC-xns5SyAOotZ_gzTQT9b5Lj705_GTI_p_7KTmraUNqac",
    alt: "Dealer partner on the JEOSWAP waitlist",
  },
];

export function EarlyAccessHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F2EA] py-10 md:py-20">
      {/* Background layers */}
      <div className="hero-orb pointer-events-none absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[rgba(76,175,80,0.08)] blur-3xl" />
      <div className="pointer-events-none absolute inset-0 hero-dot-grid opacity-30" />
      {/* Scan line */}
      <div className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4CAF50]/60 to-transparent" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — copy */}
          <div>
            {/* Eyebrow */}
            <div className="fade-up mb-5 sm:mb-6 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#4CAF50]" />
              </span>
              VIP Access
            </div>

            {/* Headline */}
            <h1 className="fade-up delay-1 font-headline text-4xl sm:text-5xl font-bold leading-[1.06] sm:leading-tight text-[#1A1A1A] lg:text-6xl">
              Be the First to{" "}
              <span className="text-[#2E7D32]">Upgrade</span>
            </h1>

            {/* Sub */}
            <p className="fade-up delay-2 mt-4 sm:mt-6 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#6B6760] md:text-lg">
              Transform your energy experience. Join India&rsquo;s fastest-growing smart
              energy network — next-generation lithium batteries, smart inverters,
              and ultra-efficient BLDC fans.
            </p>

            {/* Stat pills */}
            <div className="fade-up delay-3 mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3">
              {[
                { icon: <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />, label: "4 Smart Products" },
                { icon: <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />, label: "15+ Dealerships" },
                { icon: <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5" />, label: "4,500+ Orders" },
              ].map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-white border border-[#E5DFD2] px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-[#6B6760]"
                >
                  <span className="text-[#2E7D32]">{pill.icon}</span>
                  {pill.label}
                </span>
              ))}
            </div>

            {/* Avatar stack + count */}
            <div className="fade-up delay-4 mt-8 sm:mt-10 flex items-center gap-3 sm:gap-4">
              <div className="flex -space-x-3">
                {AVATAR_STACK.map((person) => (
                  <Image
                    key={person.src}
                    src={person.src}
                    alt={person.alt}
                    width={40}
                    height={40}
                    className="h-9 w-9 sm:h-11 sm:w-11 rounded-full border-2 border-[#0A0F0A] object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-[#1A1A1A]">4,500+</p>
                <p className="text-[10px] sm:text-xs text-[#9A958A]">Customers already on the list</p>
              </div>
            </div>
          </div>

          {/* Right — form card */}
          <div className="fade-up delay-3 mt-4 sm:mt-0">
            <div className="relative rounded-xl sm:rounded-2xl glass-warm p-5 sm:p-6">
              {/* Subtle corner glow */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[rgba(76,175,80,0.12)] blur-2xl" />

              <h3 className="font-headline mb-1 text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                Secure Your Spot
              </h3>
              <p className="mb-5 sm:mb-7 text-[13px] sm:text-sm text-[#9A958A]">
                No commitment. Just priority access and exclusive discounts when we launch.
              </p>

              <EarlyAccessForm theme="dark" />

              {/* Trust note */}
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-white border border-[#E5DFD2] px-4 py-3">
                <div className="flex -space-x-2">
                  {AVATAR_STACK.slice(0, 2).map((p) => (
                    <Image
                      key={p.src}
                      src={p.src}
                      alt={p.alt}
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full border border-[#E5DFD2] object-cover"
                    />
                  ))}
                </div>
                <p className="text-xs text-[#6B6760]">
                  <span className="font-bold text-[#2E7D32]">4,500+</span>{" "}
                  customers already on the list
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
