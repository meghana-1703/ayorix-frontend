
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, MoveDown } from "lucide-react";

export default function Hero() {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const handleLoaderFinished = () => {
      setHeroLoaded(true);
    };

    window.addEventListener(
      "ayorix-loader-finished",
      handleLoaderFinished
    );

    return () => {
      window.removeEventListener(
        "ayorix-loader-finished",
        handleLoaderFinished
      );
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#090910] text-white"
    >
      {/* Animated Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-orb hero-orb-one absolute -right-40 top-[-100px] h-[520px] w-[520px] rounded-full bg-[#7950D8]/20 blur-[140px]" />

        <div className="hero-orb hero-orb-two absolute -left-48 bottom-[-100px] h-[460px] w-[460px] rounded-full bg-[#9B6CFF]/[0.13] blur-[140px]" />

        <div className="hero-orb hero-orb-three absolute left-[42%] top-[38%] h-[280px] w-[280px] rounded-full bg-[#635BDB]/[0.08] blur-[120px]" />

        <div className="hero-grid absolute inset-0 opacity-[0.045]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#090910_100%)]" />

        <div className="hero-scan absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#9B6CFF]/60 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1440px] flex-col">
        {/* Main Hero */}
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_380px]">
          {/* Left Content */}
          <div className="flex flex-col justify-center border-b border-white/[0.08] px-6 pb-16 pt-32 sm:px-10 sm:pb-20 sm:pt-36 md:px-12 lg:border-b-0 lg:border-r lg:px-16 lg:pt-36 xl:px-20">
            {/* Brand Label */}
            <div
              style={{ transitionDelay: "100ms" }}
              className={`mb-8 flex items-center gap-3 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-[#9B6CFF]/40" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#B69AFF]" />
              </span>

              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B69AFF] sm:text-[10px]">
                AYORIX Digital Solutions
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="max-w-[790px] text-[clamp(2.8rem,7.5vw,5.7rem)] lg:text-[5.5rem] xl:text-[5.7rem] font-light leading-[0.98] tracking-[-0.065em]">
              <span
                style={{ transitionDelay: "180ms" }}
                className={`block transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  heroLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                Building digital
              </span>

              <span
                style={{ transitionDelay: "300ms" }}
                className={`block transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  heroLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                experiences for
              </span>

              <span
                style={{ transitionDelay: "420ms" }}
                className={`hero-heading-accent block text-[#A78BFA] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  heroLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                business growth.
              </span>
            </h1>

            {/* Description */}
            <p
              style={{ transitionDelay: "550ms" }}
              className={`mt-8 max-w-[510px] text-[13px] font-light leading-[1.9] text-slate-300 transition-all duration-1000 ease-out sm:mt-9 sm:text-[14px] ${
                heroLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              AYORIX Digital Solutions creates professional websites
              and digital experiences that help businesses establish
              their presence, connect with audiences, and move forward
              with confidence.
            </p>

            {/* Actions */}
            <div
              style={{ transitionDelay: "680ms" }}
              className={`mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 transition-all duration-1000 ease-out sm:mt-11 ${
                heroLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <a
                href="#contact"
                aria-label="Start a project with AYORIX"
                className="group flex items-center gap-3"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#7950D8] text-white shadow-[0_0_25px_rgba(121,80,216,0.22)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#8D6AE8] group-hover:shadow-[0_0_35px_rgba(121,80,216,0.4)]">
                  <ArrowRight
                    size={17}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 group-hover:text-[#B69AFF] sm:text-[11px]">
                  Start a Project
                </span>
              </a>

              <a
                href="#work"
                className="group flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400 transition-colors duration-300 hover:text-white sm:text-[11px]"
              >
                Explore Our Work

                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            {/* MSME Registration Identity */}
            <div
              style={{ transitionDelay: "820ms" }}
              className={`mt-11 max-w-[470px] transition-all duration-1000 ease-out sm:mt-12 ${
                heroLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <div className="group flex items-center gap-5 rounded-xl border border-[#9B6CFF]/20 bg-white/[0.045] px-5 py-4 shadow-[0_8px_35px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-all duration-500 hover:border-[#9B6CFF]/45 hover:bg-white/[0.065]">
                {/* Stronger MSME Logo */}
                <div className="relative flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/80 bg-white p-1.5 shadow-[0_0_24px_rgba(155,108,255,0.13)] transition-all duration-500 group-hover:scale-[1.04] group-hover:shadow-[0_0_30px_rgba(155,108,255,0.22)]">
  <Image
    src="/projects/msme-logo.webp"
    alt="Ministry of Micro, Small and Medium Enterprises logo"
    width={68}
    height={68}
    priority
    className="h-full w-full object-contain"
  />
</div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C4A9FF] sm:text-[11px]">
                    Registered under MSME
                  </p>

                  <p className="mt-1.5 text-[10px] leading-relaxed text-slate-200 sm:text-[11px]">
                    Ministry of Micro, Small and Medium Enterprises
                  </p>

                 <p className="mt-1 text-[9px] font-semibold tracking-[0.08em] text-slate-300">
  Government of India
</p>
                </div>
              </div>
            </div>

            {/* Bottom Brand Statement */}
            <div
              style={{ transitionDelay: "950ms" }}
              className={`mt-12 flex items-center gap-3 transition-all duration-1000 ease-out sm:mt-14 ${
                heroLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <span className="h-px w-8 bg-[#9B6CFF]" />

              <span className="text-[8px] uppercase tracking-[0.2em] text-slate-500 sm:text-[9px]">
                Built on Values. Driven by Innovation.
              </span>
            </div>
          </div>

          {/* Right Content */}
          <div
            className={`relative flex items-center px-6 py-16 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-10 md:px-12 lg:px-12 lg:py-20 xl:px-14 ${
              heroLoaded
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
            }`}
            style={{ transitionDelay: "350ms" }}
          >
            <div className="hero-side-panel w-full max-w-[300px]">
              {/* Company Focus */}
              <div className="mb-10 flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-[#9B6CFF]/30" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                </span>

                <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-slate-400">
                  Digital Solutions & Development
                </span>
              </div>

              {/* Main Statement */}
              <div className="relative border-l border-[#9B6CFF]/60 pl-5">
                <span className="hero-accent-line absolute -left-px top-0 h-16 w-px bg-[#B69AFF]" />

                <p className="text-[25px] font-light leading-[1.35] tracking-[-0.035em] text-white sm:text-[28px]">
                  Ideas deserve
                  <br />
                  more than just
                  <br />
                  <span className="text-[#A78BFA]">
                    a digital presence.
                  </span>
                </p>
              </div>

              {/* Supporting Copy */}
              <p className="mt-7 max-w-[250px] text-[11px] font-light leading-[1.9] text-slate-400">
                We bring design, technology, and thoughtful execution
                together to create meaningful digital experiences
                for modern businesses.
              </p>

              {/* Capabilities */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Our Focus
                </span>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Strategy",
                    "UI / UX",
                    "Development",
                    "Digital Experiences",
                  ].map((item, index) => (
                    <span
                      key={item}
                      style={{ transitionDelay: `${index * 80}ms` }}
                      className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[9px] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#9B6CFF]/60 hover:bg-[#9B6CFF]/10 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explore Services */}
              <a
                href="#services"
                className="group mt-12 inline-flex items-center gap-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400 transition-colors duration-300 hover:text-white"
              >
                Explore Services

                <span className="h-px w-9 bg-slate-600 transition-all duration-500 group-hover:w-14 group-hover:bg-[#9B6CFF]" />

                <MoveDown
                  size={13}
                  className="text-[#A78BFA] transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      {/* Hero Animations */}
      <style jsx>{`
        .hero-grid {
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px);
          background-size: 68px 68px;
          animation: gridDrift 35s linear infinite;
          mask-image: linear-gradient(to bottom, black, transparent 95%);
        }

        .hero-orb {
          will-change: transform;
        }

        .hero-orb-one {
          animation: orbFloatOne 18s ease-in-out infinite alternate;
        }

        .hero-orb-two {
          animation: orbFloatTwo 22s ease-in-out infinite alternate;
        }

        .hero-orb-three {
          animation: orbFloatThree 16s ease-in-out infinite alternate;
        }

        .hero-scan {
          animation: scanGlow 5s ease-in-out infinite;
        }

        .hero-heading-accent {
          text-shadow: 0 0 45px rgba(167, 139, 250, 0.12);
        }

        .hero-side-panel {
          animation: sideFloat 8s ease-in-out infinite;
        }

        .hero-accent-line {
          animation: accentLine 3.5s ease-in-out infinite;
          transform-origin: top;
        }

        @keyframes gridDrift {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 68px 68px;
          }
        }

        @keyframes orbFloatOne {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(-45px, 35px, 0) scale(1.12);
          }
        }

        @keyframes orbFloatTwo {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(55px, -35px, 0) scale(1.1);
          }
        }

        @keyframes orbFloatThree {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(25px, -30px, 0);
          }
        }

        @keyframes scanGlow {
          0%, 100% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes sideFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes accentLine {
          0%, 100% {
            transform: scaleY(0.65);
            opacity: 0.55;
          }
          50% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-grid,
          .hero-orb,
          .hero-scan,
          .hero-side-panel,
          .hero-accent-line {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
