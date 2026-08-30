"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";


export default function Hero() {
  const [heroLoaded, setHeroLoaded] = useState(false);

useEffect(() => {
  const handleLoaderFinished = () => {
    setHeroLoaded(true);
  };

  window.addEventListener("ayorix-loader-finished", handleLoaderFinished);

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
      className="relative min-h-screen overflow-hidden bg-[#050505] text-white"
    >
     
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col">

        {/* HERO MAIN */}
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1fr_360px]">

          {/* LEFT CONTENT */}
          <div
            className="
              flex flex-col justify-center
              border-r border-white/[0.12]
              px-6 pb-16 pt-32
              sm:px-10 sm:pb-20 sm:pt-36
              md:px-12
              lg:px-16 lg:pb-20 lg:pt-36
              xl:px-20
            "
          >
            {/* Label */}
            <div className="mb-7 flex items-center gap-3 sm:mb-8">
              <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF]" />

              <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px] sm:tracking-[0.22em]">
                Built on Values. Driven by Innovation.
              </span>
            </div>

            {/* Heading */}
           <h1
  className="
    max-w-[760px]
    text-[clamp(2.8rem,8vw,5.8rem)]
    font-light
    leading-[0.94]
    tracking-[-0.06em]
    sm:text-[clamp(3.2rem,6.5vw,5.8rem)]
  "
>
              <span
                className={`block transition-all duration-700 ease-out ${
                  heroLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                Digital solutions
              </span>

              <span
                className={`block transition-all delay-100 duration-700 ease-out ${
                  heroLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                that build real
              </span>

              <span
                className={`block text-[#9B6CFF] transition-all delay-200 duration-700 ease-out ${
                  heroLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                impact.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[500px] text-[13px] font-light leading-[1.8] text-[#969696] sm:mt-9 sm:text-[14px] sm:leading-[1.85]">
              Premium websites and digital experiences
              designed and developed around your business,
              your audience, and your goals.
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 sm:mt-10 sm:gap-8">

              {/* Start Project */}
              <a
                href="#contact"
                aria-label="Start a project with AYORIX"
                className="group flex items-center gap-3 sm:gap-4"
              >
                <span
                  className="
                    flex h-10 w-10 shrink-0 items-center justify-center
                    rounded-full
                    border border-[#555555]
                    text-white
                    transition-all duration-300
                    group-hover:border-[#9B6CFF]
                    group-hover:bg-[#9B6CFF]/10
                    sm:h-11 sm:w-11
                  "
                >
                  <ArrowRight
                    size={15}
                    strokeWidth={1.3}
                    className="transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
                  />
                </span>

                <span className="text-[10px] uppercase tracking-[0.11em] text-white transition-colors duration-300 group-hover:text-[#9B6CFF] sm:text-[11px] sm:tracking-[0.12em]">
                  Start a Project
                </span>
              </a>

              {/* View Work */}
              <a
                href="#work"
                className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.11em] text-[#858585] transition-colors duration-200 hover:text-white sm:text-[11px] sm:tracking-[0.12em]"
              >
                View Work

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.3}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-[14px] sm:w-[14px]"
                />
              </a>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="
              relative
              flex items-center
              border-t border-white/[0.12]
              px-6 py-14
              sm:px-10 sm:py-16
              md:px-12
              lg:border-t-0 lg:px-12 lg:py-20
              xl:px-16
            "
          >
            <div className="w-full max-w-[260px]">

              {/* Availability */}
              <div className="mb-7 flex items-center gap-3 sm:mb-8">
                <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                  <span className="aira-pulse absolute h-2.5 w-2.5 rounded-full bg-emerald-400/40" />

                  <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>

                <span className="text-[8px] uppercase tracking-[0.18em] text-[#666666] sm:text-[9px] sm:tracking-[0.2em]">
                  Available for new projects
                </span>
              </div>

              {/* Direct Collaboration */}
              <div className="mb-7 flex items-center gap-3 sm:mb-8">
                <span className="h-px w-7 shrink-0 bg-[#9B6CFF] sm:w-8" />

                <span className="text-[8px] uppercase tracking-[0.18em] text-[#666666] sm:text-[9px] sm:tracking-[0.2em]">
                  Direct collaboration
                </span>
              </div>

              {/* Main Statement */}
              <p className="text-[24px] font-light leading-[1.3] tracking-[-0.025em] text-[#D8D8D8] sm:text-[25px] sm:leading-[1.35]">
                You’ll work
                <br />
                directly with
                <br />
                <span className="text-[#9B6CFF]">
                  the developer.
                </span>
              </p>

              {/* Supporting Copy */}
              <p className="mt-7 max-w-[220px] text-[10px] font-light leading-[1.8] text-[#707070] sm:mt-8 sm:text-[11px]">
                No unnecessary layers.
                No handoffs.
                Just direct communication
                from idea to launch.
              </p>

              {/* Bottom Detail */}
              <div className="mt-8 flex items-center gap-3 sm:mt-10">
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#9B6CFF]" />

                <span className="text-[8px] uppercase tracking-[0.16em] text-[#555555] sm:text-[9px] sm:tracking-[0.18em]">
                  Strategy / Design / Development
                </span>
              </div>

              {/* Explore */}
              <a
                href="#services"
                className="
                  group mt-12
                  flex items-center gap-4
                  text-[8px] uppercase tracking-[0.18em]
                  text-[#555555]
                  transition-colors duration-300
                  hover:text-white
                  sm:mt-14 sm:text-[9px] sm:tracking-[0.2em]
                  lg:absolute lg:bottom-12 lg:right-14 lg:mt-0
                  xl:right-14
                "
              >
                <span>Explore</span>

                <span className="h-px w-9 bg-[#555555] transition-all duration-300 group-hover:w-14 group-hover:bg-[#9B6CFF] sm:w-10 sm:group-hover:w-16" />

                <span className="text-[#777777] transition-transform duration-300 group-hover:translate-y-1 group-hover:text-[#9B6CFF]">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </div>
         {/* HERO BOTTOM DIVIDER */}
<div className="h-px w-full bg-white/[0.12]" />
      </div>
    </section>
  );
}
       