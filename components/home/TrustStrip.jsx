"use client";

import { useState } from "react";
import { ShieldCheck, Map, HardDrive, BadgeInfo } from "lucide-react";
import { trust } from "@/data/modules";
import Reveal from "@/components/ui/Reveal";

const TRUST_ICONS = [ShieldCheck, Map, HardDrive, BadgeInfo];

export default function TrustStrip() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      aria-label="Platform guarantees and data transparency"
      className="mx-auto max-w-7xl px-4 pb-16 sm:px-6"
    >
      <div className="rounded-3xl border border-line bg-surface/90 p-3 shadow-sm backdrop-blur-md sm:p-4">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          {trust.map((item, index) => {
            const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
            const isHighlighted = activeIndex === index;

            return (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <div
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() =>
                    setActiveIndex((prev) => (prev === index ? null : index))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex((prev) => (prev === index ? null : index));
                    }
                  }}
                  className={`group relative flex h-full cursor-pointer items-start gap-3.5 overflow-hidden rounded-2xl border p-4 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    isHighlighted
                      ? "-translate-y-0.5 border-brand/60 bg-bg shadow-md"
                      : "border-line/70 bg-bg/60 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-bg hover:shadow-sm"
                  }`}
                >
                  {/* Subtle Top Accent Line on Hover / Active */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-brand via-accent to-good transition-transform duration-300 ${
                      isHighlighted
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />

                  {/* Animated Icon Badge */}
                  <span
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isHighlighted
                        ? "scale-105 border-brand/40 bg-brand text-white shadow-sm"
                        : "border-line bg-surface text-accent group-hover:scale-105 group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white"
                    }`}
                  >
                    <Icon size={18} strokeWidth={2.1} />
                  </span>

                  {/* Text Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <b className="text-sm font-bold tracking-tight text-ink transition-colors group-hover:text-brand">
                        {item.title}
                      </b>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                          isHighlighted
                            ? "scale-125 bg-accent"
                            : "bg-line group-hover:bg-accent"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted transition-colors group-hover:text-ink/85">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}