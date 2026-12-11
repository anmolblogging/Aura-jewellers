"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Sun, Moon, ShoppingBag, ArrowUpRight, Phone } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { SALON_INFO } from "@/lib/aura-data";

const NAV_LEFT = [
  { label: "Shop", href: "/#new-in" },
  { label: "Collections", href: "/#collections" },
  { label: "Craftsmanship", href: "/#craftsmanship" },
  { label: "Journal", href: "/#journal" },
];

export function Navbar() {
  const { theme, toggleTheme, arabic, toggleLanguage } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg) 86%, transparent)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] z-50"
        />

        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-3 items-center px-5 md:px-10">
          {/* Left: Desktop Links / Mobile Menu Button */}
          <div className="flex items-center justify-start">
            <nav className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.02em]">
              {NAV_LEFT.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative py-1 text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[var(--ink)] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-1.5 text-[var(--ink)]"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Center: Mathematically Centered Wordmark */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              className="font-serif-display text-[17px] tracking-[0.34em] pl-[0.34em] uppercase text-[var(--ink)] transition-opacity hover:opacity-75"
            >
              AURA
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-5 text-[13px]">
            <Link
              href="/contact"
              className="hidden lg:inline-block relative py-1 text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[var(--ink)] after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={toggleLanguage}
              className="hidden lg:inline-block text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-200 cursor-pointer"
              title="Toggle language"
            >
              {arabic ? "English" : "العربية"}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="hidden sm:inline-flex items-center justify-center p-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-200 cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/contact"
              aria-label="Private bag & enquiries"
              className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:opacity-70 transition-opacity"
            >
              <ShoppingBag className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto px-6 py-8 lg:hidden"
            style={{
              backgroundColor: "var(--bg)",
              borderTop: "1px solid var(--border)",
            }}
          >
            <div className="flex flex-col divide-y divide-[var(--border)]">
              {[...NAV_LEFT, { label: "Contact", href: "/contact" }].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between py-4 font-serif-display text-2xl text-[var(--ink)]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-[var(--muted)]" />
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-5 pt-6 border-t border-[var(--border)]">
              <Link
                href="/contact"
                onClick={() => setDrawerOpen(false)}
                className="w-full py-3.5 text-center text-[13px] tracking-[0.04em] transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--ink)",
                  color: "var(--bg)",
                }}
              >
                Book a viewing
              </Link>

              <div className="flex items-center justify-between text-[13px] text-[var(--muted)]">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="hover:text-[var(--ink)]"
                >
                  {arabic ? "English" : "العربية"}
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
                >
                  {theme === "light" ? (
                    <>
                      <Moon className="h-4 w-4" /> Dark mode
                    </>
                  ) : (
                    <>
                      <Sun className="h-4 w-4" /> Light mode
                    </>
                  )}
                </button>
              </div>

              <a
                href={SALON_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[13px] text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{SALON_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
