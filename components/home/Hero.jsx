"use client";

import { useState } from "react";
import { Search, ArrowRight, Play, TrendingUp, MapPin, X, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";
import CountUp from "@/components/ui/CountUp";
import FloatingCard from "@/components/ui/FloatingCard";
import { images } from "@/data/images";

const POPULAR_AREAS = ["Gulshan", "Banani", "Uttara", "Dhanmondi", "Mirpur"];

// Shown only until you add /public/images/hero-house.jpg
function HouseFallback() {
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label="Illustration of a modern house at night"
      className="absolute inset-0 h-full w-full bg-surface"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect x="70" y="170" width="260" height="170" fill="#2A3470" />
      <rect x="250" y="100" width="220" height="240" fill="#38468C" />
      <g fill="#FFC56B">
        <rect x="92" y="198" width="56" height="100" />
        <rect x="160" y="198" width="56" height="100" />
        <rect x="272" y="128" width="56" height="150" />
        <rect x="340" y="128" width="56" height="150" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const [query, setQuery] = useState("");

  return (
    <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:pt-10">
      <Reveal>
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted">
          <Sparkles size={13} className="text-accent" />
          <span>Bangladesh Real Estate Intelligence</span>
        </div>

        <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl md:text-6xl xl:text-[4.15rem]">
          Price, rent &amp; <span className="text-accent">area intelligence</span>{" "}
          in one place
        </h1>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-[17px]">
          Check realistic property valuations, compare neighborhoods, and run
          buy-vs-rent or affordability scenarios across Bangladesh—instantly,
          without signing up.
        </p>

        {/* Updated Smart Search Bar */}
        <form
          action="/properties"
          className="mt-7 flex max-w-xl items-center gap-2 rounded-2xl border border-line bg-surface p-1.5 pl-4 shadow-xs transition-colors focus-within:border-brand/70 sm:rounded-full sm:p-2 sm:pl-5"
        >
          <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
          <label htmlFor="q" className="sr-only">
            Search by district, area or neighborhood
          </label>
          <input
            id="q"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Gulshan, Banani, Uttara or Mirpur..."
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-muted/80 sm:text-[14.5px]"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-ink/[0.06] hover:text-ink"
            >
              <X size={14} />
            </button>
          )}

          <button
            type="submit"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.99] sm:h-11 sm:rounded-full sm:px-5"
          >
            <span>Explore</span>
            <ArrowRight size={15} />
          </button>
        </form>

        {/* Quick Area Suggestions */}
        <div className="mt-3.5 flex max-w-xl flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 font-medium text-muted">Popular:</span>
          {POPULAR_AREAS.map((area) => {
            const isSelected = query.toLowerCase() === area.toLowerCase();
            return (
              <button
                key={area}
                type="button"
                onClick={() => setQuery(area)}
                className={`rounded-full border px-2.5 py-1 font-medium transition ${
                  isSelected
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-muted hover:border-brand/50 hover:text-ink"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>

        {/* Demo Action + Platform Metrics */}
        <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-line/70 pt-6">
          <button
            type="button"
            className="group inline-flex items-center gap-2.5 text-sm font-semibold text-ink transition hover:text-accent"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition group-hover:border-accent/50 group-hover:text-accent">
              <Play size={14} className="ml-0.5" />
            </span>
            <span>Watch demo</span>
          </button>

          <div className="flex items-center gap-6 text-sm tabular-nums sm:gap-7">
            <div>
              <b className="text-xl font-extrabold text-ink">
                <CountUp to={1200} suffix="+" />
              </b>
              <div className="text-xs font-medium text-muted">Indexed homes</div>
            </div>
            <div>
              <b className="text-xl font-extrabold text-ink">
                <CountUp to={64} />
              </b>
              <div className="text-xs font-medium text-muted">Districts</div>
            </div>
            <div>
              <b className="text-xl font-extrabold text-ink">
                <CountUp to={8} />
              </b>
              <div className="text-xs font-medium text-muted">Data layers</div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-surface shadow-lg">
          <SmartImage
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            priority
            sizes="(min-width:1024px) 600px, 100vw"
            className="object-cover"
            fallback={<HouseFallback />}
          />
        </div>

        <FloatingCard className="absolute -left-3 bottom-8 rounded-2xl border border-line bg-surface/95 p-3.5 shadow-lg backdrop-blur-md sm:p-4 md:-left-6">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <MapPin size={13} className="text-accent" />
            <span>Gulshan 2 · Median estimate</span>
          </div>
          <b className="mt-1 block text-xl font-extrabold tabular-nums text-accent sm:text-2xl">
            ৳ 2.46 Cr
          </b>
        </FloatingCard>

        <FloatingCard
          delay={1.2}
          className="absolute -right-2 top-6 rounded-2xl border border-line bg-surface/95 p-3.5 shadow-lg backdrop-blur-md sm:p-4 md:-right-5"
        >
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <TrendingUp size={13} className="text-good" />
            <span>YoY price trend</span>
          </div>
          <b className="mt-1 block text-xl font-extrabold tabular-nums text-good sm:text-2xl">
            +5.1%
          </b>
        </FloatingCard>
      </Reveal>
    </section>
  );
}