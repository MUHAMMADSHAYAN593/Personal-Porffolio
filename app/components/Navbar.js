"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "@/components/theme-btn";
import { usePortfolioUX } from "@/components/portfolio-ux-provider";
import { ArrowUpRight, Menu, Volume2, VolumeX, X } from "lucide-react";

const primaryLinks = [
  { name: "Work", href: "/projects" },
  { name: "Writing", href: "/blog" },
  { name: "About", href: "/about" },
];

const menuLinks = [
  ...primaryLinks,
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { soundEnabled, toggleSound, playTick, playPop } =
    usePortfolioUX();

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;

      setScrolled(y > 12);

      // Always reveal near the top of the page.
      if (y < 72) {
        setHidden(false);
      } else if (Math.abs(delta) > 6) {
        // Scrolling down tucks the bar away, scrolling up brings it back.
        setHidden(delta > 0);
      }

      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navHidden = hidden && !menuOpen;

  return (
    <header
      inert={navHidden ? true : undefined}
      className={`fixed top-3.5 inset-x-0 z-40 pointer-events-none px-3 sm:px-6 transition-[translate,opacity] duration-300 ease-out will-change-transform ${
        navHidden
          ? "-translate-y-[150%] opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto max-w-[1040px] flex justify-center">
        <div
          className={`pointer-events-auto w-full flex items-center justify-between h-14 px-2.5 sm:px-3.5 rounded-full border backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? "bg-[var(--card)]/72 border-[var(--border-strong)] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.28)]"
              : "bg-[var(--card)]/35 border-white/35 dark:border-white/15 shadow-[0_8px_28px_-8px_rgba(0,0,0,0.18)]"
          }`}
        >
          {/* Left: Brand Badge + Primary Navigation */}
          <div className="flex items-center gap-5 min-w-0">
            <Link
              href="/"
              onClick={() => playPop()}
              className="group inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#111113] dark:bg-[#fafafa] text-white dark:text-[#0a0a0b] text-xs font-extrabold tracking-tight shadow-sm border border-black/10 dark:border-white/20 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 flex-shrink-0"
            >
              <span className="tracking-tight uppercase">SHAYAN&apos;S FOLIO</span>
            </Link>

            <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-[var(--foreground)]/75">
              {primaryLinks.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => playTick()}
                    className={`transition-colors hover:text-[var(--foreground)] ${
                      isActive ? "text-[var(--foreground)] font-semibold" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Utility Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2 relative">
            {/* Sound Toggle Circle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? "Mute UI sounds and haptics" : "Enable tactile UI sounds and haptics"}
              title={soundEnabled ? "Sound & haptics: On" : "Sound & haptics: Off"}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                soundEnabled
                  ? "border-[var(--accent)]/60 bg-[var(--card)]/75 text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--card)]/55 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--border-strong)]"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Theme Toggle */}
            <div className="[&>button]:w-9 [&>button]:h-9 [&>button]:rounded-full [&>button]:bg-[var(--card)]/65">
              <ModeToggle />
            </div>

            {/* Primary Black Pill CTA */}
            <Link
              href="/contact"
              onMouseEnter={() => playTick()}
              onClick={() => playPop()}
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full bg-[#111113] dark:bg-[#fafafa] text-white dark:text-[#0a0a0b] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Let&apos;s build
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => {
                playPop();
                setMenuOpen((o) => !o);
              }}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center gap-2 h-9 px-3.5 rounded-full border border-[var(--border-strong)]/60 bg-[var(--card)]/65 hover:bg-[var(--card)] text-xs font-medium text-[var(--foreground)] transition-colors cursor-pointer"
            >
              <span>Menu</span>
              {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>

            {/* Mobile Dropdown Navigation */}
            <div
              className={`md:hidden absolute right-0 top-13 w-60 rounded-2xl border border-[var(--border-strong)] bg-[var(--card)] p-2 shadow-2xl transition-[opacity,scale,translate] duration-200 origin-top-right ${
                menuOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="space-y-0.5">
                {menuLinks.map((link, index) => {
                  const isActive = pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onMouseEnter={() => playTick()}
                      onClick={() => {
                        playPop();
                        setMenuOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--surface-subtle)] text-[var(--foreground)] font-semibold"
                          : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--surface-subtle)]/70"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] opacity-55">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{link.name}</span>
                      </span>
                      <ArrowUpRight className="w-3 h-3 opacity-45" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
