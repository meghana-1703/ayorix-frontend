"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        {/* SECTION INTRO */}
        <div
          className={`
            max-w-[700px]
            transition-all duration-700 ease-out
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }
          `}
        >
          {/* Label */}
          <div className="mb-7 flex items-center gap-3 sm:mb-8">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF]" />

            <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px]">
              About AYORIX
            </span>
          </div>

          {/* Heading */}
<h2
  id="about-heading"
  className="
    text-[clamp(2.2rem,5vw,3.8rem)]
    font-light
    leading-[0.98]
    tracking-[-0.05em]
  "
>
  A new freelance brand.
  <br />
  <span className="text-[#9B6CFF]">
    Built with purpose.
  </span>
</h2>

          {/* Description */}
          <p className="mt-7 max-w-[520px] text-[16px] font-light leading-[1.85] text-[#777777] sm:mt-9 sm:text-[14px]">
            AYORIX is built around a simple belief: good digital products
            should feel intentional, useful and built to last.
          </p>
        </div>

        {/* ABOUT CONTENT */}
        <div
          className={`
            mt-20 border-t border-white/[0.12]
            transition-all duration-700 delay-150 ease-out
            sm:mt-24
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }
          `}
        >
          {/* 01 — WHAT AYORIX IS */}
          <div
            className={`
              group grid
              border-b border-white/[0.12]
              py-10
              transition-all duration-500 ease-out
              hover:bg-white/[0.012]
              active:bg-white/[0.018]
              sm:py-12
              lg:grid-cols-[120px_1fr_280px]
              lg:gap-10
            `}
            style={{
              transitionDelay: isVisible ? "250ms" : "0ms",
            }}
          >
            {/* Number */}
            <span
              className="
                text-[10px]
                tracking-[0.16em]
                text-[#555555]
                transition-all duration-300
                group-hover:text-[#9B6CFF]
                group-active:text-[#9B6CFF]
              "
            >
              01
            </span>

            {/* Content */}
            <div>
              <h3
                className="
                  text-[25px]
                  font-light
                  tracking-[-0.03em]
                  text-[#D8D8D8]
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-active:translate-x-1
                  sm:text-[30px]
                "
              >
                What AYORIX is
              </h3>

              <p
                className="
                  mt-7
                  max-w-[560px]
                  text-[15px]
                  font-light
                  leading-[1.8]
                  text-[#777777]
                "
              >
                AYORIX is a software company focused on building custom
                digital products, from web applications and SaaS platforms
                to AI-powered systems and thoughtful user experiences.
              </p>
            </div>

            {/* Description */}
            <p
              className="
                mt-7
                text-[15px]
                font-light
                leading-[1.8]
                text-[#5F5F5F]
                transition-colors duration-300
                group-hover:text-[#777777]
                group-active:text-[#777777]
                lg:mt-1
              "
            >
              Technology is used with purpose — not simply for the sake of
              adding more to a product.
            </p>
          </div>

          {/* 02 — HOW I WORK */}
          <div
            className="
              group grid
              border-b border-white/[0.12]
              py-10
              transition-all duration-500 ease-out
              hover:bg-white/[0.012]
              active:bg-white/[0.018]
              sm:py-12
              lg:grid-cols-[120px_1fr_280px]
              lg:gap-10
            "
            style={{
              transitionDelay: isVisible ? "400ms" : "0ms",
            }}
          >
            {/* Number */}
            <span
              className="
                text-[10px]
                tracking-[0.16em]
                text-[#555555]
                transition-all duration-300
                group-hover:text-[#9B6CFF]
                group-active:text-[#9B6CFF]
              "
            >
              02
            </span>

            {/* Content */}
            <div>
              <h3
                className="
                  text-[25px]
                  font-light
                  tracking-[-0.03em]
                  text-[#D8D8D8]
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-active:translate-x-1
                  sm:text-[30px]
                "
              >
                How I work
              </h3>

              <p
                className="
                  mt-7
                  max-w-[560px]
                  text-[15px]
                  font-light
                  leading-[1.8]
                  text-[#777777]
                "
              >
                Every project starts with understanding the problem before
                deciding what should be built. The goal is clarity first,
                followed by design, development and refinement.
              </p>
            </div>

            {/* Description */}
            <p
              className="
                mt-7
                text-[15px]
                font-light
                leading-[1.8]
                text-[#5F5F5F]
                transition-colors duration-300
                group-hover:text-[#777777]
                group-active:text-[#777777]
                lg:mt-1
              "
            >
              Clear communication, thoughtful decisions and attention to
              the details that shape the final experience.
            </p>
          </div>

          {/* 03 — THE APPROACH */}
          <div
            className="
              group grid
              border-b border-white/[0.12]
              py-10
              transition-all duration-500 ease-out
              hover:bg-white/[0.012]
              active:bg-white/[0.018]
              sm:py-12
              lg:grid-cols-[120px_1fr_280px]
              lg:gap-10
            "
            style={{
              transitionDelay: isVisible ? "550ms" : "0ms",
            }}
          >
            {/* Number */}
            <span
              className="
                text-[10px]
                tracking-[0.16em]
                text-[#555555]
                transition-all duration-300
                group-hover:text-[#9B6CFF]
                group-active:text-[#9B6CFF]
              "
            >
              03
            </span>

            {/* Content */}
            <div>
              <h3
                className="
                  text-[25px]
                  font-light
                  tracking-[-0.03em]
                  text-[#D8D8D8]
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-active:translate-x-1
                  sm:text-[30px]
                "
              >
                The approach
              </h3>

              <p
                className="
                  mt-7
                  max-w-[560px]
                  text-[15px]
                  font-light
                  leading-[1.8]
                  text-[#777777]
                "
              >
                I care about creating digital experiences that are simple
                to understand, strong in execution and aligned with the
                business behind them.
              </p>
            </div>

            {/* Description */}
            <p
              className="
                mt-7
                text-[15px]
                font-light
                leading-[1.8]
                text-[#5F5F5F]
                transition-colors duration-300
                group-hover:text-[#777777]
                group-active:text-[#777777]
                lg:mt-1
              "
            >
              Less noise. Better decisions. A product that feels right for
              the people using it.
            </p>
          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <div
          className={`
            mt-10
            flex
            items-center
            justify-between
            gap-6
            sm:mt-12
            transition-all duration-700 ease-out
            ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }
          `}
        >
          <p className="max-w-[520px] text-[15px] font-light leading-[1.8] text-[#5F5F5F] sm:text-[14px]">
            The ambition is simple: create work that feels considered today
            and still makes sense tomorrow.
          </p>

          <a
            href="#founder"
            className="
              group
              hidden
              shrink-0
              items-center
              gap-3
              text-[10px]
              uppercase
              tracking-[0.12em]
              text-[#777777]
              transition-colors duration-300
              hover:text-[#9B6CFF]
              sm:inline-flex
            "
          >
            Meet the founder

            <ArrowUpRight
              size={14}
              strokeWidth={1.3}
              className="
                transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a>
        </div>
      </div>

      {/* SECTION DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}