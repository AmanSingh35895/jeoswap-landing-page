import { ShieldCheck, Award, ThumbsUp, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";

const certifications = [
  { icon: <ShieldCheck className="h-6 w-6" />, title: "BIS Certified", desc: "Approved by Govt. of India" },
  { icon: <Award className="h-6 w-6" />, title: "ISO 9001:2015", desc: "Quality Management" },
  { icon: <ThumbsUp className="h-6 w-6" />, title: "Make in India", desc: "100% Local Manufacturing" },
  { icon: <CheckCircle2 className="h-6 w-6" />, title: "NABL Tested", desc: "Verified Performance" },
];

export function TrustRibbon() {
  return (
    <section className="border-b border-t border-[#E5DFD2] bg-white py-8">
      <Container>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:flex md:flex-wrap md:items-center md:justify-between lg:gap-12">
          {certifications.map((cert) => (
            <div key={cert.title} className="flex flex-col items-center text-center gap-3 md:flex-row md:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAF3EA] text-[#2E7D32]">
                {cert.icon}
              </div>
              <div>
                <div className="font-headline text-[13px] font-bold leading-tight text-[#1A1A1A] md:text-sm">{cert.title}</div>
                <div className="mt-0.5 text-[10px] font-medium leading-tight text-[#6B6760] md:text-[11px]">{cert.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
