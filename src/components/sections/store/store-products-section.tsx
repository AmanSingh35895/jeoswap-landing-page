"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ChevronDown, CreditCard, Box } from "lucide-react";
import { Container } from "@/components/ui/container";

type Variant = {
  id: string;
  name: string;
  price: string;
  emi?: string;
  specs: Record<string, string>;
};

type ProductListing = {
  slug: string;
  image: string;
  category: string;
  name: string;
  tagline: string;
  badge?: string;
  variants: Variant[];
  features: string[];
};

const products: ProductListing[] = [
  {
    slug: "bldc-fan",
    image: "/images/products/BLDC Fan.png",
    category: "Home Appliance",
    name: "JEOSWAP Smart BLDC Fan",
    tagline: "Power-efficient, silent cooling that saves up to 65% on your bill.",
    badge: "Best Seller",
    features: [
      "35W vs 75W conventional",
      "Whisper-silent motor",
      "Inverter & solar compatible",
      "5-speed remote control",
    ],
    variants: [
      {
        id: "v1",
        name: "Standard Pack",
        price: "₹2,499",
        emi: "₹220/mo",
        specs: {
          Power: "28W - 35W",
          "Sweep Size": "1200mm",
          Warranty: "3 Years",
        },
      },
      {
        id: "v2",
        name: "Pack of 3",
        price: "₹7,199",
        emi: "₹650/mo",
        specs: {
          Power: "28W - 35W per fan",
          "Sweep Size": "1200mm",
          Warranty: "3 Years",
        },
      }
    ],
  },
  {
    slug: "home-inverter",
    image: "/images/products/Home Inverter.png",
    category: "Home Energy",
    name: "JEOSWAP Smart Inverter",
    tagline: "Lithium-ready home backup with <10ms switching time.",
    variants: [
      {
        id: "800va",
        name: "800VA",
        price: "₹12,999",
        emi: "₹1,150/mo",
        specs: {
          Output: "800VA / 600W",
          "Switch Time": "< 10ms",
          Battery: "12V (Lithium/Lead-Acid)",
          Warranty: "2 Years",
        }
      },
      {
        id: "1500va",
        name: "1500VA",
        price: "₹19,999",
        emi: "₹1,800/mo",
        specs: {
          Output: "1500VA / 1200W",
          "Switch Time": "< 10ms",
          Battery: "24V (Lithium/Lead-Acid)",
          Warranty: "2 Years",
        }
      }
    ],
    features: [
      "Fast switching < 10ms",
      "Smart adaptive charger",
      "LCD status display",
      "OVP, OCP, Thermal protection",
    ],
  },
  {
    slug: "e-rickshaw-battery",
    image: "/images/products/E rikshaw battery.png",
    category: "Commercial EV",
    name: "E-Rickshaw Lithium Battery",
    tagline: "Fleet-grade lithium battery engineered for Indian roads.",
    badge: "Fleet Ready",
    features: [
      "100+ km range per charge",
      "Smart BMS with IoT telemetry",
      "Fast charge in 2–3 hours",
      "Drop-in lead-acid replacement",
    ],
    variants: [
      {
        id: "48v-80ah",
        name: "48V 80Ah",
        price: "₹45,000",
        emi: "₹3,900/mo",
        specs: {
          Capacity: "48V 80Ah",
          Chemistry: "LFP (Lithium Iron Phosphate)",
          Life: "2000+ Cycles",
          Warranty: "3 Years",
        }
      },
      {
        id: "48v-100ah",
        name: "48V 100Ah",
        price: "₹55,000",
        emi: "₹4,800/mo",
        specs: {
          Capacity: "48V 100Ah",
          Chemistry: "LFP (Lithium Iron Phosphate)",
          Life: "2000+ Cycles",
          Warranty: "3 Years",
        }
      }
    ],
  },
  {
    slug: "two-wheeler-battery",
    image: "/images/products/2 Wheeler Battery.png",
    category: "Personal EV",
    name: "2-Wheeler Smart Battery",
    tagline: "High-performance upgrade for electric scooters and bikes.",
    features: [
      "Universal fit for popular EVs",
      "Thermal runaway protection",
      "GPS tracking & app integration",
      "Zero maintenance required",
    ],
    variants: [
      {
        id: "60v-30ah",
        name: "60V 30Ah",
        price: "₹28,500",
        emi: "₹2,500/mo",
        specs: {
          Capacity: "60V 30Ah",
          Chemistry: "NMC / LFP",
          Weight: "~15 kg",
          Warranty: "3 Years",
        }
      },
      {
        id: "72v-30ah",
        name: "72V 30Ah",
        price: "₹32,500",
        emi: "₹2,850/mo",
        specs: {
          Capacity: "72V 30Ah",
          Chemistry: "NMC / LFP",
          Weight: "~18 kg",
          Warranty: "3 Years",
        }
      }
    ],
  },
];

function ProductEcommerceCard({ product }: { product: ProductListing }) {
  const [activeVariantId, setActiveVariantId] = useState(product.variants[0].id);
  const activeVariant = product.variants.find((v) => v.id === activeVariantId) || product.variants[0];
  const [specsOpen, setSpecsOpen] = useState(false);

  return (
    <div className="group flex flex-col h-full overflow-hidden rounded-xl sm:rounded-2xl bg-white shadow-lg shadow-[#1A1A1A]/5 transition-all hover:shadow-xl hover:shadow-[#1A1A1A]/10 hover:-translate-y-1">
      {/* Top Image / Media Area */}
      <div className="relative flex h-36 sm:h-52 w-full items-center justify-center bg-[#F9F9F8] overflow-hidden">
        {product.badge && (
          <span className="absolute left-2 top-2 sm:left-4 sm:top-4 z-20 inline-flex items-center rounded-md bg-[#4CAF50] px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col p-3 sm:p-4 md:p-5">
        <span className="mb-0.5 sm:mb-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A958A]">
          {product.category}
        </span>
        <h3 className="font-headline text-[13px] sm:text-[17px] font-bold leading-tight text-[#1A1A1A]">
          {product.name}
        </h3>
        <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-xs leading-snug sm:leading-relaxed text-[#6B6760] line-clamp-2 sm:line-clamp-none">
          {product.tagline}
        </p>

        {/* Variants */}
        <div className="mt-3 sm:mt-6">
          <p className="mb-1 sm:mb-2 text-[9px] sm:text-[11px] font-semibold uppercase text-[#1A1A1A]">Select Variant:</p>
          <div className="flex flex-wrap gap-1 sm:gap-1.5">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setActiveVariantId(v.id)}
                className={`rounded-md sm:rounded-lg border px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-xs font-medium transition-colors ${
                  activeVariantId === v.id
                    ? "border-[#4CAF50] bg-[#EAF3EA] text-[#2E7D32]"
                    : "border-[#D8D1C0] bg-white text-[#6B6760] hover:border-[#4CAF50]/50"
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing & EMI */}
        <div className="mt-3 sm:mt-5 flex flex-col gap-0.5 sm:gap-1 rounded-lg sm:rounded-xl bg-[#F9F8F6] p-2 sm:p-3.5">
          <div className="flex items-end gap-1 sm:gap-1.5">
            <span className="font-headline text-lg sm:text-2xl font-bold text-[#1A1A1A]">
              {activeVariant.price}
            </span>
            <span className="mb-0.5 sm:mb-1 text-[8px] sm:text-[10px] font-medium text-[#9A958A]">(Incl. GST)</span>
          </div>
          {activeVariant.emi && (
            <div className="mt-0.5 sm:mt-1 inline-flex w-fit items-center gap-1 sm:gap-1.5 rounded-full bg-[#FFF4E5] border border-[#FF9800]/20 px-1.5 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[11px] font-bold tracking-wide text-[#E65100]">
              <CreditCard className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              EMI from {activeVariant.emi}
            </div>
          )}
        </div>

        {/* Specs Accordion */}
        <div className="mt-3 sm:mt-4 rounded-lg sm:rounded-xl bg-[#F5F2EA]/50">
          <button
            onClick={() => setSpecsOpen(!specsOpen)}
            className="flex w-full items-center justify-between p-2 sm:p-3.5 text-[10px] sm:text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F5F2EA]"
          >
            <span className="flex items-center gap-1 sm:gap-1.5">
              <Box className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#4CAF50]" />
              Specifications
            </span>
            <ChevronDown
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#9A958A] transition-transform ${
                specsOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          
          {specsOpen && (
            <div className="border-t border-[#E5DFD2] p-2 sm:p-3.5 bg-[#F9F8F6]">
              <dl className="space-y-1.5 sm:space-y-2.5">
                {Object.entries(activeVariant.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between border-b border-[#E5DFD2]/50 pb-1.5 sm:pb-2 last:border-0 last:pb-0">
                    <dt className="text-[9px] sm:text-xs font-medium text-[#6B6760]">{key}</dt>
                    <dd className="text-[9px] sm:text-xs font-semibold text-[#1A1A1A] text-right ml-1 sm:ml-2">{value}</dd>
                  </div>
                ))}
              </dl>
              
              {/* Features List in Specs */}
              <div className="mt-2.5 sm:mt-4 pt-2.5 sm:pt-4 border-t border-[#E5DFD2]/50">
                <p className="mb-2 sm:mb-3 text-[9px] sm:text-[11px] font-bold uppercase tracking-widest text-[#9A958A]">
                  Key Features
                </p>
                <ul className="flex flex-col gap-1.5 sm:gap-2">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#6B6760]">
                      <Check className="mt-0.5 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 flex-shrink-0 text-[#2E7D32]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-3 sm:pt-5 flex flex-col gap-1.5 sm:gap-2">
          <a
            href="#buy"
            className="inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl bg-[#4CAF50] px-3 py-2 sm:px-4 sm:py-2.5 text-[10px] sm:text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#43A047]"
          >
            Buy Now
          </a>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl border border-[#D8D1C0] px-3 py-2 sm:px-4 sm:py-2.5 text-[10px] sm:text-xs font-medium text-[#1A1A1A] transition-colors hover:bg-[#F5F2EA]"
          >
            Product Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export function StoreProductsSection() {
  return (
    <section id="products" className="bg-[#EDE8DC] py-14 md:py-24">
      <Container>
        {/* Section header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
            Shop Direct
          </span>
          <h2 className="font-headline mt-3 text-3xl font-bold leading-tight text-[#1A1A1A] md:text-5xl">
            Upgrade your <span className="text-[#2E7D32]">Energy</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6B6760] md:text-lg">
            Purchase premium smart energy products directly from the manufacturer. 
            Enjoy pan-India delivery, comprehensive warranties, and simple EMI plans.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductEcommerceCard key={product.slug} product={product} />
          ))}
        </div>

        {/* Explainer / Trust Section */}
        <div className="mt-20 rounded-3xl bg-white p-8 border border-[#E5DFD2] shadow-sm md:p-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3EA] text-[#2E7D32]">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-lg font-bold text-[#1A1A1A]">Instant EMI Approval</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6760]">
                Checkout with our finance partners for 0% interest EMI options. No hidden fees.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3EA] text-[#2E7D32]">
                <Box className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-lg font-bold text-[#1A1A1A]">Free Installation</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6760]">
                All battery and inverter purchases include free installation by a certified JEOSWAP dealer.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3EA] text-[#2E7D32]">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-headline text-lg font-bold text-[#1A1A1A]">Manufacturer Warranty</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B6760]">
                Buy direct and get up to 3 years of comprehensive on-site warranty on all products.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
