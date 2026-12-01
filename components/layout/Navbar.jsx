"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { navItems } from "@/data/nav";
import ThemeToggle from "./ThemeToggle";

function MegaMenuItem({ item, onNavigate }) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="group/item flex items-start gap-2.5 rounded-xl p-2 transition-colors duration-150 hover:bg-ink/[0.05] focus-visible:bg-ink/[0.05] focus-visible:outline-none"
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-bg text-muted transition-all duration-200 group-hover/item:border-brand/40 group-hover/item:bg-brand group-hover/item:text-white">
        <Icon size={15} strokeWidth={2} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="text-[13px] font-semibold tracking-tight text-ink transition-colors group-hover/item:text-brand">
            {item.label}
          </span>
          {item.badge && (
            <span className="rounded-full border border-accent/25 bg-accent/15 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-accent">
              {item.badge}
            </span>
          )}
        </span>
        <span className="mt-0.5 block line-clamp-1 text-[11.5px] text-muted">
          {item.text}
        </span>
      </span>

      <ArrowUpRight
        size={13}
        className="mt-1 shrink-0 -translate-x-1 text-muted opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:text-brand group-hover/item:opacity-100"
      />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState("Discover");

  const navRef = useRef(null);
  const hoverTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpenId(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenId(null);
        setDrawerOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const handleMouseEnter = (label) => {
    clearTimeout(hoverTimeout.current);
    setOpenId(label);
  };

  const handleMouseLeave = () => {
    clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(() => {
      setOpenId(null);
    }, 150);
  };

  const closeAll = () => {
    clearTimeout(hoverTimeout.current);
    setOpenId(null);
    setDrawerOpen(false);
  };

  const isItemActive = (item) => {
    if (item.href) {
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    }
    return item.groups?.some((group) =>
      group.items.some((sub) => pathname === sub.href.split("?")[0])
    );
  };

  const activeMegaItem = navItems.find((item) => item.label === openId && item.groups);

  return (
    <header
      ref={navRef}
      onMouseLeave={handleMouseLeave}
      className="relative z-50 flex w-full flex-col items-center px-3 py-4 sm:px-6 sm:py-5 lg:py-6"
    >
      {/* Page blur: fades in behind the navbar while a dropdown or the mobile menu is open */}
      <AnimatePresence>
        {(openId || drawerOpen) && (
          <motion.div
            key="backdrop"
            aria-hidden="true"
            onMouseEnter={() => openId && handleMouseLeave()}
            onClick={closeAll}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-0 -z-10 bg-black/30 backdrop-blur-md"
          />
        )}
      </AnimatePresence>

      {/* Wrapper for Capsule + Desktop Mega-Menu */}
      <div className="relative mx-auto w-full max-w-4xl">
        {/* Centered max-w-4xl Floating Capsule Navbar */}
        <div
          className={`flex h-12 w-full items-center justify-between gap-1.5 overflow-hidden rounded-full border px-2 pl-3 transition-all duration-200 sm:h-13 sm:gap-2 sm:pl-4 lg:h-14 lg:px-2.5 lg:pl-4 ${
            scrolled || openId || drawerOpen
              ? "border-line bg-surface/95 shadow-[0_12px_32px_rgba(0,0,0,0.14)] backdrop-blur-xl"
              : "border-line/80 bg-surface/85 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md"
          }`}
        >
          {/* Left: Brand Logo */}
          <Link
            href="/"
            onClick={closeAll}
            aria-label="HomeSearchData home"
            className="group flex min-w-0 shrink items-center gap-1.5 sm:gap-2 focus-visible:outline-none"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand text-white shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-8 sm:w-8">
              <Home size={14} strokeWidth={2.3} />
            </span>
            <span className="truncate text-sm font-extrabold tracking-tight text-ink sm:text-base lg:text-sm">
              HomeSearch<span className="text-accent">Data</span>
            </span>
          </Link>

          {/* Center: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const active = isItemActive(item);
              const isOpen = openId === item.label;
              const hasMegaMenu = Boolean(item.groups);

              if (!hasMegaMenu) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => handleMouseEnter(null)}
                    onClick={closeAll}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      active
                        ? "bg-ink/[0.08] font-semibold text-ink"
                        : "text-muted hover:bg-ink/[0.05] hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={`mega-panel-${item.label}`}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      isOpen || active
                        ? "bg-ink/[0.08] font-semibold text-ink"
                        : "text-muted hover:bg-ink/[0.05] hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={12}
                      strokeWidth={2.2}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-ink" : "text-muted"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right: Circular ThemeToggle + Pill CTA Button + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <div className="shrink-0 [&_button]:h-7 [&_button]:w-7 [&_button]:rounded-full [&_button]:border-line/80 [&_button]:bg-bg/80 [&_button]:hover:border-brand/60 sm:[&_button]:h-9 sm:[&_button]:w-9">
              <ThemeToggle />
            </div>

            <Link
              href="/properties"
              onClick={closeAll}
              className="group/cta inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-line/80 bg-ink pl-2 pr-0.5 text-[10.5px] font-bold text-bg shadow-sm transition-all duration-200 hover:brightness-110 sm:h-9 sm:gap-1.5 sm:pl-3 sm:pr-1 sm:text-xs"
            >
              <span className="hidden h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-good/20 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-good" />
              </span>

              <span className="whitespace-nowrap">Explore data</span>

              <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-bg text-ink transition-transform duration-200 group-hover/cta:rotate-45 sm:h-7 sm:w-7">
                <ArrowUpRight size={11} strokeWidth={2.4} />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line/80 bg-ink/[0.08] text-ink transition-colors hover:bg-ink/[0.14] sm:h-9 sm:w-9 lg:hidden"
            >
              {drawerOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>

        {/* Desktop Floating Mega-Menu Dropdown (centered with inset-x-0 + mx-auto) */}
        <AnimatePresence>
          {activeMegaItem && (
            <motion.div
              key={activeMegaItem.label}
              id={`mega-panel-${activeMegaItem.label}`}
              onMouseEnter={() => handleMouseEnter(activeMegaItem.label)}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-x-0 top-full z-50 mx-auto hidden pt-3 lg:block ${
                activeMegaItem.groups.length > 1 ? "w-[560px]" : "w-[340px]"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_20px_50px_rgba(0,0,0,0.18)] ring-1 ring-ink/[0.04]">
                <div
                  className={`grid p-2.5 ${
                    activeMegaItem.groups.length > 1
                      ? "grid-cols-12 divide-x divide-line/70"
                      : "grid-cols-1"
                  }`}
                >
                  {activeMegaItem.groups.map((group, idx) => (
                    <div
                      key={group.title}
                      className={
                        activeMegaItem.groups.length > 1
                          ? idx === 0
                            ? "col-span-7 pr-2.5"
                            : "col-span-5 pl-2.5"
                          : ""
                      }
                    >
                      <div className="px-2 pb-1 pt-0.5 text-[10.5px] font-bold uppercase tracking-wider text-muted/80">
                        {group.title}
                      </div>
                      <div className="space-y-0.5">
                        {group.items.map((subItem) => (
                          <MegaMenuItem
                            key={subItem.href}
                            item={subItem}
                            onNavigate={closeAll}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {activeMegaItem.footer && (
                  <div className="border-t border-line/80 bg-bg/60 px-3.5 py-2">
                    <Link
                      href={activeMegaItem.footer.href}
                      onClick={closeAll}
                      className="group/footer inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition-colors hover:text-accent"
                    >
                      <span>{activeMegaItem.footer.label}</span>
                      <ArrowRight
                        size={12}
                        className="transition-transform duration-150 group-hover/footer:translate-x-0.5"
                      />
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile & Tablet Floating Accordion Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2.5 w-full max-w-4xl lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-h-[calc(100vh-7rem)] overflow-y-auto rounded-3xl border border-line bg-surface/98 p-3.5 shadow-2xl backdrop-blur-xl sm:p-4"
            >
              <div className="divide-y divide-line/70">
                {navItems.map((item) => {
                  const active = isItemActive(item);
                  const isExpanded = expandedMobile === item.label;

                  if (!item.groups) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeAll}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[46px] items-center justify-between px-2 py-2 text-sm font-semibold transition-colors ${
                          active ? "text-brand" : "text-ink"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        )}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.label} className="py-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobile(isExpanded ? null : item.label)
                        }
                        aria-expanded={isExpanded}
                        className="flex min-h-[46px] w-full items-center justify-between px-2 py-2 text-left text-sm font-semibold text-ink"
                      >
                        <span className={active ? "text-brand" : ""}>
                          {item.label}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`text-muted transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-ink" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="space-y-3 pb-2.5 pt-1">
                          {item.groups.map((group) => (
                            <div key={group.title}>
                              <p className="px-2 pb-1 text-[10.5px] font-bold uppercase tracking-wider text-muted">
                                {group.title}
                              </p>
                              <div className="space-y-0.5">
                                {group.items.map((subItem) => (
                                  <MegaMenuItem
                                    key={subItem.href}
                                    item={subItem}
                                    onNavigate={closeAll}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}

                          {item.footer && (
                            <div className="px-2 pt-1">
                              <Link
                                href={item.footer.href}
                                onClick={closeAll}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand"
                              >
                                <span>{item.footer.label}</span>
                                <ArrowRight size={12} />
                              </Link>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}