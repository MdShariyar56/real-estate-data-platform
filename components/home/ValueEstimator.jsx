"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { animate, motion } from "framer-motion";
import {
  MapPin,
  TrendingUp,
  RotateCcw,
  ArrowUpRight,
  SlidersHorizontal,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { estimates, crore } from "@/data/estimates";
import Reveal from "@/components/ui/Reveal";

const PER_SQFT_RATES = {
  gulshan: "৳ 16,400 / sqft",
  uttara: "৳ 8,150 / sqft",
  dhanmondi: "৳ 11,200 / sqft",
  bashundhara: "৳ 7,400 / sqft",
};

export default function ValueEstimator() {
  const [id, setId] = useState(estimates[0]?.id || "gulshan");
  const e = estimates.find((x) => x.id === id) || estimates[0];

  const [shown, setShown] = useState(e.value);
  const [ask, setAsk] = useState(e.value);

  useEffect(() => {
    const controls = animate(shown, e.value, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setShown,
    });
    setAsk(e.value);
    return () => controls.stop();
  }, [id, e.value]); // eslint-disable-line react-hooks/exhaustive-deps

  const min = e.low * 0.85;
  const max = e.high * 1.15;
  const clampPct = (v) => Math.max(0, Math.min(100, ((v - min) / (max - min)) * 100));

  const lowPct = clampPct(e.low);
  const highPct = clampPct(e.high);
  const askPct = clampPct(ask);
  const estPct = clampPct(e.value);

  const diffAmount = ask - e.value;
  const pctDiff = (diffAmount / e.value) * 100;
  const isNearEstimate = Math.abs(pctDiff) < 4;

  const verdict = isNearEstimate
    ? "Aligned with market estimate"
    : `${Math.abs(pctDiff).toFixed(1)}% (${crore(Math.abs(diffAmount))}) ${
        pctDiff > 0 ? "above market estimate" : "below market estimate"
      }`;

  const verdictTone = isNearEstimate
    ? "text-good bg-good/10 border-good/25"
    : pctDiff > 0
    ? "text-warn bg-warn/10 border-warn/25"
    : "text-accent bg-accent/10 border-accent/25";

  const areaShortName = (address = "") => address.split(",").pop().trim();
  const sqftRate = PER_SQFT_RATES[e.id] || "৳ 10,500 / sqft";

  return (
    <section
      aria-label="Property valuation and asking price simulator"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Column: Expanded Context & Area Switcher */}
        <Reveal className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted">
            <SlidersHorizontal size={13} className="text-accent" />
            <span>Valuation &amp; Pricing Simulator</span>
          </div>

          <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl">
            Pick a home.{" "}
            <span className="text-accent">Test a price.</span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-[15.5px]">
            Select a property benchmark across Dhaka&apos;s key residential zones
            and adjust the asking price slider to see how an offer sits against
            estimated market value, expected price spread, and nearby sales.
          </p>

          <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-muted sm:text-[13.5px]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-good" />
              <span>
                Compare asking prices against the <strong className="font-semibold text-ink">expected low-to-high range</strong> before making an offer.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-good" />
              <span>
                Inspect <strong className="font-semibold text-ink">12-month growth</strong> and area rate benchmarks to spot over- or under-priced units.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-good" />
              <span>
                Cross-check <strong className="font-semibold text-ink">nearby comparables</strong> within walking or short driving distance.
              </span>
            </li>
          </ul>

          {/* Animated Area Switcher Pills */}
          <div className="mt-6">
            <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted">
              Select Area Benchmark
            </span>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Neighborhood benchmarks"
            >
              {estimates.map((item) => {
                const active = item.id === id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setId(item.id)}
                    aria-pressed={active}
                    className={`relative min-h-10 rounded-full border px-4 text-xs font-bold transition-colors sm:text-sm ${
                      active
                        ? "border-brand text-white"
                        : "border-line bg-surface text-muted hover:border-brand/50 hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="estimatorActiveAreaPill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-brand shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{areaShortName(item.address)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Action Link */}
          <div className="mt-7 border-t border-line/70 pt-5">
            <Link
              href={`/properties?q=${encodeURIComponent(areaShortName(e.address))}`}
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-brand transition-colors hover:text-accent sm:text-sm"
            >
              <span>Browse listings in {areaShortName(e.address)}</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>

        {/* Right Column: Interactive Valuation Card */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-3xl border border-line bg-surface p-5 shadow-lg sm:p-7">
            {/* Top Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/70 pb-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink sm:text-[13px]">
                <MapPin size={14} className="shrink-0 text-accent" />
                <span>{e.address}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-line bg-bg px-2.5 py-1 text-[11px] font-semibold tabular-nums text-muted">
                  {sqftRate}
                </span>
                <span className="rounded-full border border-line bg-bg px-2.5 py-1 text-[11px] font-semibold tabular-nums text-muted">
                  Confidence {e.confidence}%
                </span>
              </div>
            </div>

            {/* Primary Valuation Figure */}
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Estimated Market Value
                </span>
                <b className="mt-1 block text-4xl font-extrabold tracking-tight tabular-nums text-accent sm:text-5xl md:text-6xl">
                  {crore(shown)}
                </b>
                <p className="mt-1.5 text-xs text-muted">
                  Expected corridor spans {crore(e.low)} to {crore(e.high)} based on recent area activity.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-good/25 bg-good/10 px-3 py-1.5 text-xs font-bold tabular-nums text-good">
                <TrendingUp size={14} />
                <span>+{e.growth}% YoY</span>
              </div>
            </div>

            {/* Range Visualizer & Asking Price Slider */}
            <div className="mt-6 rounded-2xl border border-line/80 bg-bg/65 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="ask"
                  className="text-xs font-semibold text-muted sm:text-sm"
                >
                  Test asking price:{" "}
                  <b className="font-extrabold tabular-nums text-ink">
                    {crore(ask)}
                  </b>
                </label>

                {ask !== e.value && (
                  <button
                    type="button"
                    onClick={() => setAsk(e.value)}
                    className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted transition hover:border-brand/50 hover:text-ink"
                  >
                    <RotateCcw size={11} />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Visual Range Bar */}
              <div className="relative mt-4 h-3 w-full rounded-full bg-line">
                {/* Expected Low-High Band */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 rounded-full bg-brand/35"
                  style={{
                    left: `${lowPct}%`,
                    width: `${Math.max(2, highPct - lowPct)}%`,
                  }}
                />
                {/* Estimated Value Tick */}
                <span
                  aria-hidden="true"
                  title="Estimated value"
                  className="absolute -top-1 h-5 w-0.5 rounded-full bg-accent"
                  style={{ left: `${estPct}%` }}
                />
                {/* Asking Price Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 h-6 w-1.5 -translate-x-1/2 rounded-full bg-ink shadow-xs transition-all duration-100"
                  style={{ left: `${askPct}%` }}
                />
              </div>

              {/* Native Range Input */}
              <input
                id="ask"
                type="range"
                min={min}
                max={max}
                step={50000}
                value={ask}
                onChange={(ev) => setAsk(+ev.target.value)}
                className="mt-3 w-full cursor-pointer accent-[rgb(var(--brand))]"
              />

              {/* Verdict Badge + Low/High Bounds */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span
                  aria-live="polite"
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tabular-nums ${verdictTone}`}
                >
                  {verdict}
                </span>

                <div className="flex items-center gap-3 text-xs font-medium tabular-nums text-muted">
                  <span>Low {crore(e.low)}</span>
                  <span>·</span>
                  <span>High {crore(e.high)}</span>
                </div>
              </div>
            </div>

            {/* Comparable Sales Breakdown */}
            <div className="mt-6">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                  <Building2 size={13} className="text-brand" />
                  <span>Nearby Comparables</span>
                </span>
                <span className="text-[11px] font-medium text-muted">
                  {e.comps.length} matched properties · vs. estimate
                </span>
              </div>

              <ul className="divide-y divide-line/70 overflow-hidden rounded-2xl border border-line/80 bg-bg/50 text-sm">
                {e.comps.map(([name, dist, price]) => {
                  const delta = (((price - e.value) / e.value) * 100).toFixed(1);
                  const positive = Number(delta) >= 0;

                  return (
                    <li
                      key={name}
                      className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-ink/[0.03]"
                    >
                      <div className="min-w-0">
                        <span className="block truncate font-semibold text-ink">
                          {name}
                        </span>
                        <span className="text-xs text-muted">{dist} away</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 tabular-nums">
                        <span
                          className={`hidden rounded-md px-1.5 py-0.5 text-[11px] font-bold sm:inline-block ${
                            positive
                              ? "bg-good/10 text-good"
                              : "bg-accent/10 text-accent"
                          }`}
                        >
                          {positive ? `+${delta}%` : `${delta}%`}
                        </span>
                        <b className="font-bold text-ink">{crore(price)}</b>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}