"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/ui/section-intro";
import { products } from "@/data/home";

function ProductCard({ product }: { product: typeof products[number] }) {
  return (
    <Link
      href={product.href}
      className="card group flex min-w-[280px] flex-col overflow-hidden rounded-2xl border border-[#E5DFD2] bg-white transition-all hover:border-[#4CAF50]/30 hover:shadow-md lg:min-w-0"
    >
      {/* Expanding Image Section (Always open on mobile, hover-to-open on desktop) */}
      <div className="relative w-full overflow-hidden transition-[max-height,opacity] duration-500 ease-out max-h-48 opacity-100 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-48 lg:group-hover:opacity-100">
        {product.image && (
          <img
            src={product.image}
            alt={product.title}
            className="h-48 w-full object-cover transition-transform duration-500 ease-out translate-y-0 scale-100 lg:translate-y-8 lg:scale-105 lg:group-hover:translate-y-0 lg:group-hover:scale-100"
          />
        )}
      </div>

      {/* Text Details Section */}
      <div className="flex flex-1 flex-col p-5 sm:p-6 transition-transform duration-500 ease-out translate-y-2 lg:translate-y-0 lg:group-hover:translate-y-2">
        <span className="mb-3 sm:mb-4 block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E7D32]">
          {product.category}
        </span>
        <h3 className="font-display text-[17px] sm:text-[19px] font-medium leading-snug text-[#1A1A1A]">
          {product.title}
        </h3>
        <p className="mb-5 sm:mb-6 mt-2 line-clamp-2 text-[13px] sm:text-[14px] leading-relaxed text-[#6B6760]">
          {product.description}
        </p>
        <span className="mt-auto inline-flex items-center text-[13px] sm:text-[14px] font-medium text-[#2E7D32] transition-all gap-2 sm:gap-2.5 lg:gap-1.5 lg:group-hover:gap-2.5">
          View details
          <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function ProductSliderSection() {
  return (
    <section className="bg-[#F5F2EA] py-10 md:py-24">
      <Container>
        <SectionIntro
          align="center"
          eyebrow="Our Products"
          title={
            <>
              Four solutions,{" "}
              <span className="display-italic text-[#2E7D32]">one ecosystem</span>
            </>
          }
          className="mb-8 sm:mb-12"
        />

        <div
          className="flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-x-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
