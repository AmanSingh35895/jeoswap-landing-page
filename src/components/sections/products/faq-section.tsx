"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  productName: string;
  faqs: FaqItem[];
}

export function FaqSection({ productName, faqs }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Generate JSON-LD Schema
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="bg-white py-14 sm:py-16 md:py-24 border-t border-[#E5DFD2]">
      {/* JSON-LD Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 sm:mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
              Support & FAQs
            </span>
            <h2 className="font-headline mt-3 sm:mt-4 text-2xl font-bold text-[#1A1A1A] sm:text-3xl md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 sm:mt-4 text-[14px] sm:text-base text-[#6B6760]">
              Everything you need to know about the {productName}.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen ? "border-[#4CAF50]/30 bg-[#F5F2EA]/50" : "border-[#E5DFD2] bg-white hover:border-[#4CAF50]/20"
                  }`}
                >
                  <button
                    className="flex w-full items-center justify-between px-4 py-4 sm:px-6 sm:py-5 text-left outline-none"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-headline text-[15px] sm:text-base font-semibold text-[#1A1A1A]">
                      {faq.question}
                    </span>
                    <span className={`ml-3 sm:ml-4 flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF3EA] text-[#2E7D32] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                      <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                  </button>
                  <div 
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 text-[13px] sm:text-sm leading-relaxed text-[#6B6760]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
