import { Container } from "@/components/ui/container";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Switching to Jeoswap lithium batteries for my e-rickshaw was the best decision. I charge once at night and drive all day without worrying about range. My daily earnings have gone up by ₹300.",
    author: "Rajesh Kumar",
    role: "E-Rickshaw Driver, Delhi",
    rating: 5,
  },
  {
    quote: "The Jeoswap BLDC fans are incredibly quiet and moving the air perfectly. Our electricity bill has genuinely dropped since we installed four of them in our house.",
    author: "Priya Sharma",
    role: "Homeowner, Noida",
    rating: 5,
  },
  {
    quote: "As a dealer, I need products that don't come back with complaints. Jeoswap's inverters and batteries are rock solid. The smart IoT monitoring app makes it so easy to check battery health.",
    author: "Amit Patel",
    role: "Electronics Dealer, Ahmedabad",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#EDE8DC] py-14 md:py-32">
      <Container>
        <div className="mb-10 sm:mb-16 text-center">
          <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#EAF3EA] border border-[#4CAF50]/15 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E7D32]">
            Trusted by Thousands
          </span>
          <h2 className="font-headline mt-4 sm:mt-6 text-[28px] font-bold tracking-tight text-[#1A1A1A] md:text-4xl lg:text-5xl">
            Real Stories. Real Savings.
          </h2>
          <p className="mx-auto mt-4 sm:mt-6 max-w-2xl text-[15px] sm:text-lg text-[#6B6760]">
            Don&apos;t just take our word for it. Hear from the drivers, homeowners, and dealers who trust Jeoswap every day.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white p-6 md:p-10 shadow-xl shadow-[#1A1A1A]/5">
              <div>
                <div className="mb-4 sm:mb-6 flex gap-1 text-[#FFB300]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                  ))}
                </div>
                <p className="mb-6 sm:mb-8 text-[14px] sm:text-base leading-relaxed text-[#4A4741]">
                  &quot;{testimonial.quote}&quot;
                </p>
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F2EA] font-headline text-base sm:text-lg font-bold text-[#2E7D32]">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <div className="font-headline text-[14px] sm:text-base font-bold text-[#1A1A1A]">{testimonial.author}</div>
                  <div className="text-[11px] sm:text-xs font-medium text-[#6B6760]">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
