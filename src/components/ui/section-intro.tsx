import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  /** kept for API compatibility; warm theme is uniform */
  theme?: "dark" | "light";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
  titleClassName = "",
  descriptionClassName = "",
}: SectionIntroProps) {
  const isCenter = align === "center";

  return (
    <div
      className={[
        "max-w-2xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow && (
        typeof eyebrow === "string" ? (
          <div className="chip-green mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
            {eyebrow}
          </div>
        ) : (
          <div className="mb-4">{eyebrow}</div>
        )
      )}

      <h2 className={`font-display text-[30px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1A1A1A] md:text-[38px] lg:text-[44px] ${titleClassName}`.trim()}>
        {title}
      </h2>

      {description && (
        <p
          className={[
            "mt-4 text-[15px] leading-relaxed text-[#6B6760] sm:text-base",
            isCenter ? "mx-auto max-w-xl" : "",
            descriptionClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {description}
        </p>
      )}
    </div>
  );
}
