"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sunrise, Sun, Sunset, Moon, Clock, Eye, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const PHASES = [
  {
    id: "dawn",
    label: "Dawn",
    window: "05:00 – 07:59",
    posPct: 22,
    sky: "#4C5FA3",
    glow: "#F2A98C",
    sun: [120, 250, "#FFE2B0", 24],
    win: "#FFD9A0",
    lit: 2,
    stars: 0.2,
    icon: Sunrise,
    badgeTone: "text-amber-200 bg-amber-500/20 border-amber-300/30",
    visibility: "Soft morning light · Gentle street noise",
    vibe: "Early risers & morning walkers",
    tip: "Good for checking morning sun angle and early traffic flow.",
    text: "Soft light. Early risers switch their lights on.",
  },
  {
    id: "midday",
    label: "Midday",
    window: "08:00 – 15:59",
    posPct: 50,
    sky: "#6FA8E8",
    glow: "#BFDDFB",
    sun: [320, 70, "#FFF6D6", 28],
    win: "#A9C4EA",
    lit: 0,
    stars: 0,
    icon: Sun,
    badgeTone: "text-sky-100 bg-sky-500/25 border-sky-300/30",
    visibility: "Full daylight · Crisp architectural detail",
    vibe: "Active daytime & school hours",
    tip: "Ideal for inspecting facade finish, dampness, and natural daylight.",
    text: "Clear light, short shadows. Every detail shows.",
  },
  {
    id: "golden",
    label: "Golden hour",
    window: "16:00 – 18:59",
    posPct: 74,
    sky: "#E58F5C",
    glow: "#FFCF85",
    sun: [520, 230, "#FFE7A8", 32],
    win: "#FFCF85",
    lit: 9,
    stars: 0,
    icon: Sunset,
    badgeTone: "text-amber-200 bg-orange-500/25 border-amber-300/30",
    visibility: "Warm low-angle sun · Long shadows",
    vibe: "Evening return & neighborhood energy",
    tip: "Great time to feel street warmth and evening parking activity.",
    text: "Warm light on the walls. The hour listings are shot.",
  },
  {
    id: "night",
    label: "Night",
    window: "19:00 – 04:59",
    posPct: 92,
    sky: "#0B1235",
    glow: "#1B2A6B",
    sun: [500, 70, "#E8EEFF", 20],
    win: "#FFC56B",
    lit: 9,
    stars: 1,
    icon: Moon,
    badgeTone: "text-indigo-200 bg-indigo-500/25 border-indigo-300/30",
    visibility: "Lit windows & street lamps · Quiet hours",
    vibe: "Settled residential calm",
    tip: "Check streetlight coverage, security lighting, and noise levels.",
    text: "Lights on, quiet street. See how the block feels after dark.",
  },
];

const hourToPhase = (h) =>
  h >= 5 && h < 8
    ? "dawn"
    : h >= 8 && h < 16
    ? "midday"
    : h >= 16 && h < 19
    ? "golden"
    : "night";

const windows = [
  [98, 200],
  [158, 200],
  [218, 200],
  [98, 262],
  [158, 262],
  [218, 262],
  [378, 150],
  [438, 150],
  [498, 150],
];

const stars = [
  [40, 40],
  [110, 90],
  [190, 30],
  [260, 70],
  [340, 36],
  [420, 100],
  [560, 40],
  [600, 110],
  [70, 130],
];

export default function LiveSky() {
  const reduce = useReducedMotion();
  const [id, setId] = useState("golden");

  useEffect(() => {
    setId(hourToPhase(new Date().getHours()));
  }, []);

  const current = PHASES.find((x) => x.id === id) || PHASES[2];
  const ActiveIcon = current.icon;
  const t = { transition: "all 1s ease" };

  return (
    <section
      aria-label="Neighborhood time-of-day visual guide"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20"
    >
      {/* Section Header & Animated Phase Switcher */}
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted">
            <Clock size={13} className="text-accent" />
            <span>Synced to your local time</span>
          </div>

          <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl">
            One street.{" "}
            <span className="text-accent">Every hour of the day.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Pick a time to see how a neighborhood looks before you visit. It
            starts at your local time.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-1.5 rounded-full border border-line bg-surface p-1 shadow-2xs"
          role="group"
          aria-label="Time of day"
        >
          {PHASES.map((phase) => {
            const Icon = phase.icon;
            const active = phase.id === id;

            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setId(phase.id)}
                aria-pressed={active}
                className={`relative inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
                  active ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="liveSkyPhasePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-brand shadow-xs"
                  />
                )}
                <Icon size={14} className="relative z-10 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">
                  {phase.label}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Main Visual + Atmosphere Breakdown Grid */}
      <Reveal delay={0.1} className="mt-8 grid gap-5 lg:grid-cols-12">
        {/* SVG Scene Stage */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface shadow-lg lg:col-span-8">
          {/* Top Floating Window Pill */}
          <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold backdrop-blur-md ${current.badgeTone}`}
            >
              <ActiveIcon size={14} />
              <span>{current.label}</span>
              <span className="opacity-75">·</span>
              <span className="tabular-nums">{current.window}</span>
            </span>
          </div>

          <svg
            viewBox="0 0 640 380"
            role="img"
            aria-label={`Illustration of a house at ${current.label}`}
            className="block h-auto w-full"
          >
            <rect width="640" height="380" style={{ ...t, fill: current.sky }} />
            <rect
              y="230"
              width="640"
              height="80"
              style={{ ...t, fill: current.glow }}
              opacity="0.55"
            />
            {stars.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="1.8"
                fill="#fff"
                style={{ ...t, opacity: current.stars }}
              />
            ))}
            <g
              style={{
                ...t,
                transform: `translate(${current.sun[0]}px, ${current.sun[1]}px)`,
              }}
            >
              <circle r={current.sun[3]} style={{ ...t, fill: current.sun[2] }} />
            </g>
            <path
              d="M0 300 Q160 250 320 290 T640 270 V380 H0Z"
              fill="#1A2748"
              opacity="0.7"
            />
            <rect x="70" y="170" width="230" height="150" fill="#2A3470" />
            <rect x="340" y="120" width="200" height="200" fill="#38468C" />
            <rect x="55" y="158" width="260" height="14" fill="#1C2458" />
            <rect x="325" y="108" width="230" height="14" fill="#1C2458" />
            {windows.map(([x, y], i) => (
              <rect
                key={i}
                x={x}
                y={y}
                width="42"
                height="46"
                style={{
                  ...t,
                  fill: i < current.lit ? current.win : "#566AA3",
                }}
                opacity={i < current.lit ? 1 : 0.55}
              />
            ))}
            <rect y="320" width="640" height="60" fill="#0F1A3A" />
          </svg>

          {/* Bottom Timeline Scrubber Track + Caption */}
          <div className="border-t border-line/80 bg-surface/95 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[11px] font-semibold tabular-nums text-muted">
                00:00
              </span>
              <div className="relative h-1.5 flex-1 rounded-full bg-line">
                <motion.div
                  className="h-full rounded-full bg-brand"
                  animate={{ width: `${current.posPct}%` }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
                <motion.span
                  aria-hidden="true"
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-brand shadow-xs"
                  animate={{ left: `${current.posPct}%` }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
              </div>
              <span className="text-[11px] font-semibold tabular-nums text-muted">
                24:00
              </span>
            </div>

            <p
              aria-live="polite"
              className="text-sm font-medium text-ink sm:text-[15px]"
            >
              {current.text}
            </p>
          </div>
        </div>

        {/* Right Side: Atmosphere Breakdown Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-5 shadow-sm sm:p-6 lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between border-b border-line/70 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    Active Window
                  </span>
                  <h3 className="mt-0.5 text-xl font-extrabold text-ink">
                    {current.label}
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-line bg-bg text-accent">
                  <ActiveIcon size={18} />
                </span>
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="rounded-2xl border border-line/70 bg-bg/65 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <Eye size={13} className="text-brand" />
                    <span>Light &amp; Visibility</span>
                  </div>
                  <p className="mt-1 font-semibold text-ink">
                    {current.visibility}
                  </p>
                </div>

                <div className="rounded-2xl border border-line/70 bg-bg/65 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <Sparkles size={13} className="text-accent" />
                    <span>Street Rhythm</span>
                  </div>
                  <p className="mt-1 font-semibold text-ink">{current.vibe}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-brand/25 bg-brand/5 p-3.5 text-xs leading-relaxed text-muted">
                <strong className="font-bold text-ink">Viewing tip: </strong>
                {current.tip}
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="mt-6 border-t border-line/70 pt-4 text-[11.5px] text-muted">
            Starts from your local clock and updates lighting and window
            activity smoothly across each phase.
          </p>
        </div>
      </Reveal>
    </section>
  );
}