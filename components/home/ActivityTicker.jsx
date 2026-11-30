"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  TrendingDown,
  Building2,
  BarChart3,
  KeyRound,
  BadgeCheck,
  Pause,
  Play,
  ArrowUpRight,
  Gauge,
} from "lucide-react";

const ITEMS = [
  {
    area: "Gulshan 2",
    tag: "VAL",
    event: "3BHK est. ৳ 2.46 Cr",
    category: "valuations",
    style: "text-accent bg-accent/10 border-accent/25",
    icon: Building2,
  },
  {
    area: "Uttara Sec-7",
    tag: "ADJ",
    event: "Asking down −৳ 1.2 lakh",
    category: "moves",
    style: "text-good bg-good/10 border-good/25",
    icon: TrendingDown,
  },
  {
    area: "Mirpur DOHS",
    tag: "COMP",
    event: "18 comps · ৳ 11,400/sqft",
    category: "valuations",
    style: "text-brand bg-brand/10 border-brand/25",
    icon: BarChart3,
  },
  {
    area: "Dhanmondi",
    tag: "RENT",
    event: "Typical rent ৳ 48,000 / mo",
    category: "rents",
    style: "text-ink bg-ink/[0.06] border-line",
    icon: KeyRound,
  },
  {
    area: "Bashundhara R/A",
    tag: "NEW",
    event: "Verified apartment added",
    category: "listings",
    style: "text-warn bg-warn/10 border-warn/25",
    icon: BadgeCheck,
  },
  {
    area: "Banani",
    tag: "ADJ",
    event: "Asking down −৳ 2.0 lakh",
    category: "moves",
    style: "text-good bg-good/10 border-good/25",
    icon: TrendingDown,
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "valuations", label: "Values" },
  { id: "moves", label: "Moves" },
  { id: "rents", label: "Rents" },
  { id: "listings", label: "Listings" },
];

export default function ActivityTicker() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [fast, setFast] = useState(false);
  const [filter, setFilter] = useState("all");

  const visibleItems = useMemo(() => {
    if (filter === "all") return ITEMS;
    const filtered = ITEMS.filter((item) => item.category === filter);
    return filtered.length > 0 ? filtered : ITEMS;
  }, [filter]);

  const row = [...visibleItems, ...visibleItems, ...visibleItems];
  const isStopped = reduce || paused || hoverPaused;

  const baseDuration = visibleItems.length <= 2 ? 18 : 30;
  const duration = fast ? Math.max(10, baseDuration / 1.8) : baseDuration;

  return (
    <section
      aria-label="Market intelligence activity"
      className="w-full border-y border-line/80 bg-surface/80 py-2.5 backdrop-blur-md sm:py-3"
    >
      <div className="flex w-full items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:px-8">
        {/* Left Pinned Market Feed Status */}
        <div className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-bg px-2.5 py-1 text-[10.5px] font-bold tracking-tight text-ink shadow-2xs sm:px-3 sm:text-[11px]">
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full bg-good opacity-75 ${
                isStopped ? "" : "animate-ping"
              }`}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
          </span>
          <span className="whitespace-nowrap">
            {isStopped ? "Paused" : "Market feed"}
          </span>
        </div>

        {/* Animated Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter market feed"
          className="hidden shrink-0 items-center gap-0.5 rounded-full border border-line/80 bg-bg/75 p-0.5 md:flex"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                  active ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tickerFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-brand shadow-2xs"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Scrolling Ticker Track with Edge Fade */}
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onTouchStart={() => setHoverPaused(true)}
          onTouchEnd={() => setHoverPaused(false)}
          className={`relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)] ${
            reduce ? "overflow-x-auto" : ""
          }`}
        >
          <motion.div
            key={`${filter}-${fast ? "fast" : "normal"}`}
            className="flex w-max items-center gap-2.5 whitespace-nowrap py-0.5 sm:gap-3"
            animate={isStopped ? undefined : { x: ["0%", "-33.333%"] }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {row.map((item, i) => {
              const Icon = item.icon;

              return (
                <Link
                  key={`${item.area}-${item.tag}-${i}`}
                  href={`/properties?q=${encodeURIComponent(item.area)}`}
                  className="group/chip inline-flex items-center gap-2 rounded-full border border-line/80 bg-bg/95 px-2.5 py-1 text-[11px] shadow-2xs transition-all duration-150 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-bg hover:shadow-xs sm:px-3 sm:text-xs"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-hover/chip:scale-105 sm:h-5 sm:w-5 ${item.style}`}
                  >
                    <Icon size={10} strokeWidth={2.3} />
                  </span>

                  <span className="font-bold text-ink transition-colors group-hover/chip:text-brand">
                    {item.area}
                  </span>

                  <span className="rounded bg-ink/[0.06] px-1.5 py-0.5 text-[9.5px] font-bold tracking-wider text-muted">
                    {item.tag}
                  </span>

                  <span className="font-medium tabular-nums text-muted">
                    {item.event}
                  </span>

                  <ArrowUpRight
                    size={12}
                    className="text-muted opacity-0 transition-all duration-150 group-hover/chip:translate-x-0.5 group-hover/chip:text-brand group-hover/chip:opacity-100"
                  />
                </Link>
              );
            })}
          </motion.div>
        </div>

        {/* Right Controls: Speed Toggle + Play / Pause */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFast((prev) => !prev)}
            aria-label={fast ? "Set normal ticker speed" : "Set faster ticker speed"}
            title={fast ? "Speed: 2x (Click for 1x)" : "Speed: 1x (Click for 2x)"}
            className={`hidden h-7 items-center gap-1 rounded-full border px-2 text-[10.5px] font-bold transition-colors sm:inline-flex ${
              fast
                ? "border-accent/40 bg-accent/15 text-accent"
                : "border-line/80 bg-bg text-muted hover:border-brand/50 hover:text-ink"
            }`}
          >
            <Gauge size={11} />
            <span>{fast ? "2x" : "1x"}</span>
          </button>

          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-label={paused ? "Resume market ticker" : "Pause market ticker"}
            title={paused ? "Resume ticker" : "Pause ticker"}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-line/80 bg-bg text-muted transition-colors hover:border-brand/50 hover:text-ink"
          >
            {paused ? <Play size={12} /> : <Pause size={12} />}
          </button>
        </div>
      </div>
    </section>
  );
}