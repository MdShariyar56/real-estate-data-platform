"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  Layers,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
} from "lucide-react";
import { layers, areas } from "@/data/districts";
import { areaPhotos } from "@/data/images";
import Reveal from "@/components/ui/Reveal";
import SmartImage from "@/components/ui/SmartImage";

// 5 small bars. More filled bars = higher value for the selected layer.
function Meter({ level, on = "bg-cyan-300", off = "bg-white/30" }) {
  return (
    <span className="flex items-end gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <i
          key={i}
          style={{ height: 6 + i * 3 }}
          className={`w-1 rounded-sm transition-all duration-300 ${
            i < level ? on : off
          }`}
        />
      ))}
    </span>
  );
}

export default function DataMapPreview() {
  const [layerId, setLayerId] = useState(layers[0]?.id || "price");
  const [activeId, setActiveId] = useState(areas[0]?.id || "gulshan");
  const [sortBy, setSortBy] = useState("default"); // "default" | "high" | "low"

  const layer = layers.find((l) => l.id === layerId) || layers[0];

  const { min, max, avg } = useMemo(() => {
    const values = areas.map((a) => Number(a[layerId] ?? 0));
    const total = values.reduce((sum, val) => sum + val, 0);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.length ? total / values.length : 0,
    };
  }, [layerId]);

  const sortedAreas = useMemo(() => {
    const copy = [...areas];
    if (sortBy === "high") {
      return copy.sort((a, b) => Number(b[layerId] ?? 0) - Number(a[layerId] ?? 0));
    }
    if (sortBy === "low") {
      return copy.sort((a, b) => Number(a[layerId] ?? 0) - Number(b[layerId] ?? 0));
    }
    return copy;
  }, [layerId, sortBy]);

  const active = areas.find((a) => a.id === activeId) || areas[0];
  const activeVal = Number(active?.[layerId] ?? 0);
  const diff = avg !== 0 ? ((activeVal - avg) / Math.abs(avg)) * 100 : 0;
  const isAboveAvg = diff >= 0;

  const level = (v) =>
    Math.round(((Number(v ?? 0) - min) / (max - min || 1)) * 4) + 1;

  const avgBarPct = Math.max(
    8,
    Math.min(96, ((avg - min) / (max - min || 1)) * 100)
  );
  const activeBarPct = Math.max(
    8,
    Math.min(100, ((activeVal - min) / (max - min || 1)) * 100)
  );

  return (
    <section
      aria-label="Neighborhood data map explorer"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20"
    >
      {/* Header Row */}
      <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted">
            <Layers size={13} className="text-accent" />
            <span>Area Intelligence Matrix</span>
          </div>

          <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl">
            Explore the market{" "}
            <span className="text-accent">by area.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Switch a data layer, then hover or select any neighborhood to compare
            prices, rents, and growth against the area average. More filled bars
            indicate a higher relative reading.
          </p>
        </div>

        {/* Animated Layer Tabs */}
        <div
          className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-1.5 shadow-2xs sm:rounded-full sm:p-1"
          role="tablist"
          aria-label="Map layer"
        >
          {layers.map((l) => {
            const selected = l.id === layerId;
            return (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setLayerId(l.id)}
                className={`relative min-h-10 rounded-full px-4 text-xs font-bold transition-colors sm:text-sm ${
                  selected ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="datamapLayerTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-brand shadow-xs"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{l.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Main Matrix + Inspector Layout */}
      <Reveal delay={0.1} className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Left: Area Tiles Grid */}
        <div className="rounded-3xl border border-line bg-surface p-4 shadow-sm sm:p-5 lg:col-span-8">
          {/* Sub-bar: Active Layer Summary + Sort Controls */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <span className="text-ink font-bold">{layer.label}</span>
              <span>·</span>
              <span className="tabular-nums">
                Area avg:{" "}
                <b className="text-ink">
                  {layer.fmt(Math.round(avg * 10) / 10)}
                </b>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted">
                <ArrowUpDown size={12} />
                <span>Sort:</span>
              </span>
              {[
                { id: "default", label: "Featured" },
                { id: "high", label: "High → Low" },
                { id: "low", label: "Low → High" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                    sortBy === opt.id
                      ? "border-brand bg-brand/10 text-brand"
                      : "border-line bg-bg text-muted hover:text-ink"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Area Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {sortedAreas.map((a) => {
              const isSelected = a.id === activeId;
              const val = Number(a[layerId] ?? 0);

              return (
                <button
                  key={a.id}
                  type="button"
                  onMouseEnter={() => setActiveId(a.id)}
                  onFocus={() => setActiveId(a.id)}
                  onClick={() => setActiveId(a.id)}
                  aria-pressed={isSelected}
                  className={`group relative h-36 overflow-hidden rounded-2xl bg-slate-900 text-left text-white transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-40 ${
                    isSelected
                      ? "-translate-y-1 shadow-xl ring-2 ring-accent ring-offset-2 ring-offset-surface"
                      : "hover:-translate-y-0.5 hover:shadow-md"
                  }`}
                >
                  <SmartImage
                    src={areaPhotos[a.id]}
                    alt={`${a.name} neighborhood`}
                    fill
                    sizes="(min-width:1024px) 210px, (min-width:640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Dark Scrim for High-Contrast Typography */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/10 transition-opacity duration-300 group-hover:via-slate-950/20"
                  />

                  {/* Top-Left Meter Pill */}
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/55 px-2.5 py-1.5 backdrop-blur-md">
                    <Meter level={level(val)} />
                  </span>

                  {/* Bottom Area Name & Layer Metric */}
                  <span className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-1">
                    <span className="line-clamp-1 text-sm font-bold tracking-tight text-white drop-shadow">
                      {a.name}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">
                      {layer.fmt(val)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Min / Max Legend */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 font-medium tabular-nums text-ink">
              <Meter level={1} on="bg-accent" off="bg-line" />
              <span className="text-muted">Lowest:</span>
              <b>{layer.fmt(min)}</b>
            </span>

            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 font-medium tabular-nums text-ink">
              <Meter level={5} on="bg-good" off="bg-line" />
              <span className="text-muted">Highest:</span>
              <b>{layer.fmt(max)}</b>
            </span>
          </div>
        </div>

        {/* Right: Active Area Inspector */}
        <aside
          aria-live="polite"
          className="flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface shadow-sm lg:col-span-4"
        >
          <div>
            {/* Compact Area Header Banner */}
            <div className="relative h-32 w-full overflow-hidden bg-slate-900">
              <SmartImage
                src={areaPhotos[active.id]}
                alt={`${active.name} street view`}
                fill
                sizes="(min-width:1024px) 380px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-4 text-white">
                <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/55 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md">
                  <MapPin size={12} className="text-accent" />
                  <span>Selected Area</span>
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight">
                  {active.name}
                </h3>
              </div>
            </div>

            {/* Primary Metric & Benchmark Comparison */}
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  {layer.label}
                </span>

                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${
                    isAboveAvg
                      ? "border-good/25 bg-good/10 text-good"
                      : "border-accent/25 bg-accent/10 text-accent"
                  }`}
                >
                  {isAboveAvg ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  <span>
                    {Math.abs(diff).toFixed(0)}%{" "}
                    {isAboveAvg ? "above avg" : "below avg"}
                  </span>
                </span>
              </div>

              <b className="mt-2 block text-4xl font-extrabold tracking-tight tabular-nums text-accent">
                {layer.fmt(activeVal)}
              </b>

              {/* Visual Bar vs Area Average */}
              <div className="mt-4 rounded-2xl border border-line/80 bg-bg/65 p-3.5">
                <div className="mb-2 flex items-center justify-between text-[11px] font-semibold tabular-nums text-muted">
                  <span>vs. Area Average</span>
                  <span className="text-ink">
                    {layer.fmt(Math.round(avg * 10) / 10)}
                  </span>
                </div>
                <div className="relative h-2 w-full overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-brand transition-all duration-300"
                    style={{ width: `${activeBarPct}%` }}
                  />
                  <span
                    aria-hidden="true"
                    title="Area average"
                    className="absolute inset-y-0 w-0.5 bg-ink/70"
                    style={{ left: `${avgBarPct}%` }}
                  />
                </div>
              </div>

              {/* All Layers Breakdown */}
              <dl className="mt-5 space-y-2.5 border-t border-line/70 pt-4 text-sm">
                {layers.map((l) => {
                  const isCurrent = l.id === layerId;
                  return (
                    <div
                      key={l.id}
                      className={`flex items-center justify-between rounded-xl px-2.5 py-1.5 transition-colors ${
                        isCurrent ? "bg-ink/[0.05]" : ""
                      }`}
                    >
                      <dt
                        className={`text-xs sm:text-sm ${
                          isCurrent ? "font-bold text-ink" : "text-muted"
                        }`}
                      >
                        {l.label}
                      </dt>
                      <dd className="font-bold tabular-nums text-ink">
                        {l.fmt(active[l.id])}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-between gap-2 border-t border-line/70 bg-bg/50 px-5 py-3.5 sm:px-6">
            <Link
              href={`/properties?q=${encodeURIComponent(active.name)}`}
              className="group inline-flex items-center gap-1 text-xs font-bold text-brand transition-colors hover:text-accent"
            >
              <span>View {active.name} homes</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="/datamap"
              className="text-xs font-semibold text-muted transition-colors hover:text-ink"
            >
              Full map →
            </Link>
          </div>
        </aside>
      </Reveal>
    </section>
  );
}