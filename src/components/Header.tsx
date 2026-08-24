"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "AIRA", href: "#aira", status: true },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navigation
        .map((item) => item.href.replace("#", ""))
        .filter((id) => document.getElementById(id));

      let current = "home";

      for (const id of sections) {
        const element = document.getElementById(id);

        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= 180) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  return (
   <header
  className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
    scrolled
      ? "bg-[#050505]/90 py-3 backdrop-blur-xl"
      : "bg-transparent py-5"
  }`}
>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div
  className={`flex items-center justify-between border-b border-[var(--border)] transition-all duration-300 ${
    scrolled ? "pb-3" : "pb-5"
  }`}
>
          {/* Brand */}
          <a
            href="#home"
            aria-label="AYORIX Home"
            className="flex shrink-0 flex-col"
          >
            <span className="text-[18px] font-semibold leading-none tracking-[-0.04em] text-[var(--foreground)]">
              AYORIX
            </span>

            <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Digital Solutions
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {navigation.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavigation}
                  className={`group relative flex items-center gap-1.5 py-2 text-[11px] uppercase tracking-[0.11em] transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}

                  {/* AIRA status */}
      {item.status && (
  <span
    className="relative flex h-3 w-3 items-center justify-center"
    aria-label="AIRA available"
  >
    <span
      className="

        absolute
        h-3 w-3
        rounded-full
        bg-emerald-400/25
        animate-ping
      "
    />

    <span
      className="
        relative
        h-1.5 w-1.5
        rounded-full
        bg-emerald-400
      "
    />
  </span>
)}

                  {/* Active indicator */}
                 <span
  className={`absolute bottom-0 left-0 h-px bg-[#9B6CFF] transition-all duration-200 ${
    isActive
      ? "w-full"
      : "w-0 group-hover:w-0"
  }`}
/>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden items-center gap-2 border border-[var(--border)] px-4 py-2.5 text-[10px] uppercase tracking-[0.12em] text-[var(--foreground)] transition-all duration-200 hover:border-[#9B6CFF] hover:text-[#9B6CFF] lg:flex"
          >
            Start a Project

            <ArrowUpRight
              size={14}
              strokeWidth={1.4}
            />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="flex items-center justify-center border border-[var(--border)] p-2.5 text-[var(--foreground)] transition-colors duration-200 hover:border-[#9B6CFF] hover:text-[#9B6CFF] lg:hidden"
          >
            {menuOpen ? (
              <X size={17} strokeWidth={1.4} />
            ) : (
              <Menu size={17} strokeWidth={1.4} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-b border-[var(--border)] bg-[var(--background)] lg:hidden">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col py-4"
            >
              {navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive =
                  activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={handleNavigation}
                    className={`flex items-center justify-between border-b border-[var(--border)] py-4 text-[12px] uppercase tracking-[0.12em] transition-colors duration-200 ${
  isActive
    ? "text-[#9B6CFF]"
    : "text-[var(--muted)] hover:text-[#9B6CFF]"
}`}
                  >
                    <span className="flex items-center gap-2">
                      {item.label}

                      {item.status && (
  <span
    className="relative flex h-3 w-3 items-center justify-center"
    aria-label="AIRA available"
  >
    {/* Green pulse */}
    <span className="absolute h-3 w-3 animate-ping rounded-full bg-emerald-400/25" />

    {/* Green live dot */}
    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
  </span>
)}
                    </span>

                    {isActive && (
  <span className="text-[9px] uppercase tracking-[0.1em] text-[#9B6CFF]">
    Current
  </span>
)}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={handleNavigation}
                className="mt-5 flex items-center justify-between border border-[var(--border)] px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Start a Project

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.4}
                />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}