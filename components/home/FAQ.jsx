"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, HelpCircle, ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const FAQS = [
  {
    q: "Is this live market data?",
    a: "The platform is structured with seeded regional market datasets and modular feeds so live property, transaction, and rental sources can plug in seamlessly without changing page layouts.",
  },
  {
    q: "Are the estimates formal appraisals?",
    a: "No. Automated estimates and range bands serve as market benchmarks and decision aids rather than certified appraisals, legal surveys, or financial advice.",
  },
  {
    q: "Do I need an account to save properties?",
    a: "No sign-up is required. Your shortlisted homes, comparisons, and filter preferences stay stored locally in your browser for instant access.",
  },
  {
    q: "How does the valuation estimator work?",
    a: "It pairs neighborhood benchmarks and recent comparable sales with an interactive asking-price slider so you can test how an offer sits against the expected value corridor.",
  },
  {
    q: "Can I compare neighborhoods and listings side by side?",
    a: "Yes. Switch layers in the area matrix to inspect price, rent, and growth differences across locations, or open Compare Lab to evaluate multiple homes together.",
  },
];

export default function FAQ() {
  const reduce = useReducedMotion();
  const [openIndices, setOpenIndices] = useState([0]);

  const toggleIndex = (index) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const allExpanded = openIndices.length === FAQS.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(FAQS.map((_, idx) => idx));
    }
  };

  return (
    <section
      aria-label="Frequently asked questions"
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20"
    >
      {/* Header + Expand/Collapse Controls */}
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted">
            <HelpCircle size={13} className="text-accent" />
            <span>Platform &amp; Data Guide</span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl md:text-5xl">
            Questions people{" "}
            <span className="text-accent">ask.</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex h-10 w-fit shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-xs font-bold text-muted transition-colors hover:border-brand/50 hover:text-ink"
        >
          {allExpanded ? (
            <>
              <ChevronsUpDown size={14} className="text-brand" />
              <span>Collapse all</span>
            </>
          ) : (
            <>
              <ChevronsDownUp size={14} className="text-brand" />
              <span>Expand all</span>
            </>
          )}
        </button>
      </Reveal>

      {/* Accordion Items */}
      <Reveal delay={0.08} className="mt-8 space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = openIndices.includes(i);

          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                isOpen
                  ? "border-brand/55 bg-surface shadow-md"
                  : "border-line bg-surface/80 hover:border-brand/35 hover:bg-surface"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleIndex(i)}
                aria-expanded={isOpen}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`font-mono text-xs font-bold tabular-nums transition-colors ${
                      isOpen ? "text-accent" : "text-muted"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="text-sm font-bold tracking-tight text-ink sm:text-base">
                    {item.q}
                  </span>
                </div>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-bg text-accent"
                  }`}
                >
                  <Plus
                    size={16}
                    strokeWidth={2.3}
                    className={`transition-transform duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={
                      reduce
                        ? { opacity: 1 }
                        : { height: "auto", opacity: 1 }
                    }
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-line/60 px-5 pb-5 pt-3.5 sm:px-6 sm:pl-[3.65rem]">
                      <p className="text-sm leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}