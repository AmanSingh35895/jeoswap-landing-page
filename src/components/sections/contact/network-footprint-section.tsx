import { networkFootprint } from "@/data/contact";
import { Container } from "@/components/ui/container";

/* Simple India-shaped dot-grid SVG placeholder for the map visual */
function IndiaMapVisual() {
  /* Approximate dot positions for major Indian cities (normalised 0-100 within a 400x480 viewBox) */
  const cityDots = [
    { name: "Delhi",     cx: 168, cy: 118 },
    { name: "Lucknow",   cx: 208, cy: 142 },
    { name: "Varanasi",  cx: 228, cy: 158 },
    { name: "Patna",     cx: 248, cy: 150 },
    { name: "Ranchi",    cx: 260, cy: 188 },
    { name: "Kolkata",   cx: 294, cy: 196 },
    { name: "Mumbai",    cx: 134, cy: 258 },
    { name: "Bhopal",    cx: 178, cy: 208 },
  ];

  return (
    <svg
      viewBox="0 0 400 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="India network map"
      className="h-full w-full object-cover"
    >
      {/* Background grid lines */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1="0"
          y1={i * 48}
          x2="400"
          y2={i * 48}
          stroke="#1E2E1E"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={i * 50}
          y1="0"
          x2={i * 50}
          y2="380"
          stroke="#1E2E1E"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
      ))}

      {/* Connection lines between dots */}
      {cityDots.map((dot, i) =>
        cityDots.slice(i + 1).map((target) => {
          const dist = Math.hypot(dot.cx - target.cx, dot.cy - target.cy);
          if (dist > 130) return null;
          return (
            <line
              key={`${dot.name}-${target.name}`}
              x1={dot.cx}
              y1={dot.cy}
              x2={target.cx}
              y2={target.cy}
              stroke="#4CAF50"
              strokeWidth="0.8"
              strokeOpacity="0.25"
            />
          );
        })
      )}

      {/* City dots — outer glow ring + inner fill */}
      {cityDots.map((dot) => (
        <g key={dot.name}>
          <circle cx={dot.cx} cy={dot.cy} r="10" fill="#4CAF50" fillOpacity="0.08" />
          <circle cx={dot.cx} cy={dot.cy} r="4" fill="#4CAF50" fillOpacity="0.9" />
          <circle cx={dot.cx} cy={dot.cy} r="4" stroke="#4CAF50" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />
        </g>
      ))}

      {/* JEOSWAP label watermark */}
      <text
        x="200"
        y="340"
        textAnchor="middle"
        fontSize="11"
        fill="#4CAF50"
        fillOpacity="0.2"
        fontFamily="monospace"
        letterSpacing="4"
      >
        JEOSWAP NETWORK
      </text>
    </svg>
  );
}

export function NetworkFootprintSection() {
  return (
    <section className="overflow-hidden bg-[#EDE8DC] py-14 md:py-20">
      <Container>
        {/* Section header */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3EA] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
            Network
          </span>
          <h2 className="font-headline mt-4 text-3xl font-extrabold leading-tight text-[#1A1A1A] sm:text-4xl">
            {networkFootprint.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#6B6760]">
            {networkFootprint.description}
          </p>
        </div>

        {/* Map + City Chips layout */}
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">
          {/* Map visual */}
          <div className="relative w-full max-w-md shrink-0 overflow-hidden rounded-2xl glass-warm lg:max-w-sm xl:max-w-md">
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(76,175,80,0.08) 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <IndiaMapVisual />
          </div>

          {/* Right side: stats + city chips */}
          <div className="flex flex-col justify-center gap-8 w-full">
            {/* Network stats row */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: "15+", label: "Cities" },
                { value: "120+", label: "Stations" },
                { value: "12,500+", label: "Drivers" },
                { value: "350+", label: "Dealers" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl glass-warm p-5 text-center shadow-sm"
                >
                  <p className="font-headline text-2xl font-extrabold text-[#2E7D32]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#6B6760]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Active cities */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#6B6760]">
                Active Cities
              </p>
              <div className="flex flex-wrap gap-2">
                {networkFootprint.cities.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full glass-warm px-4 py-2 text-sm font-medium text-[#6B6760]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4CAF50]" />
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Expansion note */}
            <div className="rounded-2xl glass-warm p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#1A1A1A]">
                <span className="flex h-2 w-2 shrink-0 rounded-full bg-[#4CAF50]" />
                Expanding to 50+ cities by 2026
              </p>
              <p className="mt-1.5 text-sm text-[#6B6760]">
                Interested in bringing JEOSWAP to your city?{" "}
                <a
                  href="mailto:contact@jeoswap.com"
                  className="font-semibold text-[#2E7D32] hover:text-[#2E7D32] transition-colors"
                >
                  Get in touch →
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
