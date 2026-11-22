
"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navigation
        .map((item) => item.href.replace("#", ""))
        .filter((id) => document.getElementById(id));

      let current = "home";

      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;

        if (element.getBoundingClientRect().top <= 180) {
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
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 ${
        scrolled
          ? "shadow-[0_4px_24px_rgba(15,23,42,0.08)]"
          : "shadow-none"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <div className="flex min-h-[78px] items-center justify-between border-b border-slate-100">

          {/* AYORIX Logo */}
          <a
            href="#home"
            aria-label="AYORIX Home"
            onClick={handleNavigation}
            className="flex shrink-0 items-center"
          >
           <img
  src="/projects/ayorix-logo.jpeg"
  alt="AYORIX"
  className="h-[62px] w-auto max-w-[230px] object-contain"
/>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {navigation.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavigation}
                  className={`group relative py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 ${
                    isActive
                      ? "!text-[#635BDB]"
                      : "!text-slate-700 hover:!text-[#635BDB]"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#9B6CFF] transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-md bg-[#635BDB] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:bg-[#5149C6] hover:shadow-lg hover:shadow-indigo-200/60 lg:flex"
          >
            Start a Project
            <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="flex items-center justify-center rounded-md border border-slate-200 p-2.5 text-slate-800 transition-all duration-200 hover:border-[#9B6CFF] hover:text-[#635BDB] lg:hidden"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.7} />
            ) : (
              <Menu size={20} strokeWidth={1.7} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`grid overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col bg-white pb-5"
            >
              {navigation.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={handleNavigation}
                    className={`flex items-center justify-between border-b border-slate-100 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                      isActive
                        ? "!text-[#635BDB]"
                        : "!text-slate-700 hover:!text-[#635BDB]"
                    }`}
                  >
                    {item.label}

                    {isActive && (
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-[#9B6CFF]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={handleNavigation}
                className="mt-5 flex items-center justify-between rounded-md bg-[#635BDB] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:bg-[#5149C6]"
              >
                Start a Project
                <ArrowUpRight size={15} strokeWidth={1.7} />
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
