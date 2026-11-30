"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { audience } from "@/data/audience";
import Reveal from "@/components/ui/Reveal";

const AUDIENCE_LINKS = [
  { href: "/properties?type=buy", cta: "Explore buying data" },
  { href: "/properties?type=rent", cta: "Check rental rates" },
  { href: "/market", cta: "View market trends" },
  { href: "/affordability", cta: "Run affordability check" },
];

export default function Audience() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      aria-label="Who HomeSearchData is built for"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted">
            <Users size={13} className="text-accent" />
            <span>Tailored Workflows</span>
          </div>

          <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl">
            Built for people who check the{" "}
            <span className="text-accent">numbers first</span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-muted">
          Whether buying, renting, tracking yields, or planning a budget—start
          with clear neighborhood figures instead of guesswork.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {audience.map((a, i) => {
          const Icon = a.icon;
          const action = AUDIENCE_LINKS[i % AUDIENCE_LINKS.length];
          const isActive = activeIndex === i;

          return (
            <Reveal key={a.title} delay={i * 0.07} className="h-full">
              <article
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 ease-out ${
                  isActive
                    ? "-translate-y-1 border-brand/60 bg-surface shadow-lg"
                    : "border-line bg-surface/90 shadow-2xs hover:-translate-y-1 hover:border-brand/50 hover:bg-surface hover:shadow-md"
                }`}
              >
                {/* Top Accent Line */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-brand via-accent to-good transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white">
                      <Icon size={21} strokeWidth={2.1} />
                    </span>

                    <span className="font-mono text-[11px] font-bold tabular-nums text-muted/70">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-brand">
                    {a.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {a.text}
                  </p>
                </div>

                <div className="mt-6 border-t border-line/70 pt-4">
                  <Link
                    href={action.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-ink transition-colors group-hover:text-accent"
                  >
                    <span>{action.cta}</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}