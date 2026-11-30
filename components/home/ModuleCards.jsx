import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { modules } from "@/data/modules";
import { images } from "@/data/images";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";

function resolveModuleImage(href = "") {
  const cleanKey = href.split("?")[0].replace(/^\/+/, "");
  const exact = images?.modules?.[cleanKey];
  if (exact?.src) return exact;

  const firstSegment = cleanKey.split("/")[0];
  const bySegment = images?.modules?.[firstSegment];
  if (bySegment?.src) return bySegment;

  return { src: "", alt: "" };
}

function CardVisualFallback({ index = 0 }) {
  const variant = index % 5;

  return (
    <svg
      viewBox="0 0 400 480"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full opacity-35 transition-transform duration-700 ease-out group-hover:scale-110"
    >
      <defs>
        <pattern
          id={`grid-pattern-${variant}`}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="400" height="480" fill={`url(#grid-pattern-${variant})`} />

      {variant === 0 && (
        <g fill="rgba(255,255,255,0.12)">
          <rect x="44" y="210" width="90" height="190" rx="8" />
          <rect x="150" y="150" width="105" height="250" rx="8" />
          <rect x="271" y="190" width="85" height="210" rx="8" />
        </g>
      )}
      {variant === 1 && (
        <g stroke="rgba(255,255,255,0.22)" fill="none" strokeWidth="1.5">
          <circle cx="210" cy="210" r="70" />
          <circle cx="210" cy="210" r="125" strokeDasharray="6 6" />
          <path d="M 60 320 Q 200 140 350 260" />
        </g>
      )}
      {variant === 2 && (
        <g fill="rgba(255,255,255,0.14)">
          <rect x="65" y="270" width="34" height="90" rx="4" />
          <rect x="115" y="220" width="34" height="140" rx="4" />
          <rect x="165" y="175" width="34" height="185" rx="4" />
          <rect x="215" y="135" width="34" height="225" rx="4" />
          <polyline
            points="82,250 132,200 182,155 232,115"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2.5"
          />
        </g>
      )}
      {variant === 3 && (
        <g stroke="rgba(255,255,255,0.22)" fill="rgba(255,255,255,0.06)">
          <rect x="55" y="130" width="130" height="150" rx="12" />
          <rect x="210" y="130" width="130" height="150" rx="12" />
          <line x1="185" y1="205" x2="210" y2="205" strokeWidth="2" />
        </g>
      )}
      {variant === 4 && (
        <g stroke="rgba(255,255,255,0.2)" fill="none">
          <circle cx="200" cy="210" r="95" strokeWidth="1.5" />
          <line x1="105" y1="210" x2="295" y2="210" />
          <line x1="200" y1="115" x2="200" y2="305" />
        </g>
      )}
    </svg>
  );
}

export default function ModuleCards() {
  return (
    <section
      aria-label="Platform modules"
      className="mx-auto max-w-7xl px-4 pb-10 sm:px-6"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {modules.map((m, i) => {
          const media = resolveModuleImage(m.href);
          const hasImage = Boolean(media?.src);

          return (
            <Reveal key={m.title} delay={i * 0.06} className="h-full">
              <Link
                href={m.href}
                className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-2xl border border-line bg-slate-900 p-5 text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-brand/70 hover:shadow-[0_18px_38px_rgba(0,0,0,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {/* Base Module Tint */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${m.color} opacity-45 transition-opacity duration-300 group-hover:opacity-60`}
                />

                {/* Module Image or Geometric Data Fallback */}
                {hasImage ? (
                  <SmartImage
                    src={media.src}
                    alt={media.alt || m.title}
                    fill
                    sizes="(min-width:1024px) 240px, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    fallback={<CardVisualFallback index={i} />}
                  />
                ) : (
                  <CardVisualFallback index={i} />
                )}

                {/* Top Subtle Sheen on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Fixed Dark Gradient Overlay for Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-slate-950/15 transition-opacity duration-300 group-hover:via-slate-950/50"
                />

                {/* Animated Top Icon Badge */}
                <span
                  className={`absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg ring-1 ring-white/20 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 ${m.color}`}
                >
                  <m.icon size={21} strokeWidth={2.1} />
                </span>

                {/* Card Copy & Action */}
                <div className="relative z-10 flex flex-col gap-1.5">
                  <b className="text-xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    {m.title}
                  </b>
                  <span className="line-clamp-2 text-sm leading-relaxed text-white/80 transition-colors duration-200 group-hover:text-white/95">
                    {m.text}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-300 transition-colors group-hover:text-cyan-200">
                    <span>{m.cta}</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={2.4}
                      className="transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}