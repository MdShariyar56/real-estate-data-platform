"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Home,
  ArrowUpRight,
  ArrowUp,
  Map,
  ChartNoAxesCombined,
  Scale,
  Calculator,
  Sparkles,
} from "lucide-react";

const footerGroups = [
  {
    title: "Discover",
    links: [
      { label: "Buy Properties", href: "/properties?type=buy" },
      { label: "Rent Properties", href: "/properties?type=rent" },
      { label: "New Listings", href: "/properties?sort=new" },
      { label: "Saved Properties", href: "/saved" },
      { label: "Neighborhoods", href: "/neighborhoods" },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { label: "DataMap", href: "/datamap" },
      { label: "Market Insights", href: "/market" },
      { label: "Home Value Explorer", href: "/value-explorer" },
      { label: "Data Stories", href: "/stories" },
      { label: "Compare Areas", href: "/compare" },
    ],
  },
  {
    title: "Smart Tools",
    links: [
      { label: "Compare Lab", href: "/compare" },
      { label: "Affordability Studio", href: "/affordability" },
      { label: "Rent vs Buy", href: "/rent-vs-buy" },
    ],
  },
];

const features = [
  {
    icon: Map,
    label: "Location Intelligence",
    detail: "Area heat & benchmarks",
    href: "/datamap",
  },
  {
    icon: ChartNoAxesCombined,
    label: "Market Insights",
    detail: "Trends & price shifts",
    href: "/market",
  },
  {
    icon: Scale,
    label: "Smart Comparison",
    detail: "Side-by-side evaluation",
    href: "/compare",
  },
  {
    icon: Calculator,
    label: "Financial Tools",
    detail: "Budget & rent vs. buy",
    href: "/affordability",
  },
];

export default function Footer() {
  const reduce = useReducedMotion();
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative mt-20 overflow-hidden border-t border-line bg-surface"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-brand/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Brand & Navigation Area */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-12 border-b border-line py-14 lg:grid-cols-12 lg:gap-10 lg:py-16"
        >
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:rotate-3">
                <Home size={21} strokeWidth={2.3} />
              </span>

              <span>
                <span className="block text-xl font-extrabold tracking-tight text-ink">
                  HomeSearch<span className="text-accent">Data</span>
                </span>
                <span className="block text-[11px] font-medium tracking-wide text-muted">
                  Find · Compare · Invest Smarter
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              Explore property markets, discover location intelligence, and
              make smarter real estate decisions with structured pricing, rental,
              and neighborhood insights.
            </p>

            {/* Status & Intelligence Pill */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/80 px-3.5 py-2 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-good opacity-60 ${
                      reduce ? "" : "animate-ping"
                    }`}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-good" />
                </span>
                <span className="text-xs font-semibold text-ink">
                  Smarter Property Intelligence
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-line/80 bg-bg/50 px-3 py-2 text-[11px] font-semibold text-muted">
                <Sparkles size={12} className="text-accent" />
                <span>Light &amp; Dark Ready</span>
              </span>
            </div>
          </div>

          {/* Navigation Link Groups */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerGroups.map((group, groupIdx) => (
              <motion.div
                key={group.title}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: groupIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                    {group.title}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-all duration-200 hover:translate-x-0.5 hover:text-brand"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={13}
                          className="translate-y-0.5 text-accent opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Platform Feature Strip */}
        <div className="grid grid-cols-1 gap-3 border-b border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, label, detail, href }, idx) => {
            const isHovered = hoveredFeature === idx;

            return (
              <motion.div
                key={label}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Link
                  href={href}
                  onMouseEnter={() => setHoveredFeature(idx)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 transition-all duration-300 ${
                    isHovered
                      ? "-translate-y-0.5 border-brand/50 bg-bg shadow-sm"
                      : "border-line/70 bg-bg/50 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-bg"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isHovered
                        ? "scale-105 border-brand bg-brand text-white shadow-xs"
                        : "border-line bg-surface text-brand group-hover:scale-105 group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white"
                    }`}
                  >
                    <Icon size={17} strokeWidth={2.1} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-ink transition-colors group-hover:text-brand sm:text-sm">
                      {label}
                    </span>
                    <span className="block truncate text-[11px] text-muted">
                      {detail}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-muted opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>
              © {new Date().getFullYear()}{" "}
              <strong className="font-semibold text-ink">HomeSearchData</strong>.
              Built for smarter property decisions.
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-line bg-bg px-4 py-2 text-xs font-bold text-ink shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-brand/5"
          >
            <span>Back to top</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:bg-accent">
              <ArrowUp size={13} strokeWidth={2.4} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}