"use client";

import { useEffect, useRef, useState } from "react";

export default function Services() {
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
      id="services"
      aria-labelledby="services-heading"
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
          <div className="mb-7 flex items-center gap-3 sm:mb-8">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF]" />

            <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px]">
              What I Can Build
            </span>
          </div>

          <h2
            id="services-heading"
            className="
              text-[clamp(2.2rem,5vw,3.8rem)]
              font-light
              leading-[0.98]
              tracking-[-0.05em]
            "
          >
            From idea to a digital{" "}
            <span className="text-[#9B6CFF]">
              experience.
            </span>
          </h2>

          <p className="mt-7 max-w-[520px] text-[16px] font-light leading-[1.85] text-[#777777] sm:mt-9 sm:text-[14px]">
            Whether you’re starting something new or improving what
            already exists, I’ll design and develop the digital
            experience your business needs.
          </p>
        </div>

        {/* SERVICE GROUPS */}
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

          {/* 01 — BUILD */}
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
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }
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

            <div>
              {/* Heading */}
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
                Build
              </h3>

              {/* Service Items */}
              <div className="mt-7 space-y-4">

                <p
                  className="
                    flex items-center gap-0
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  Custom Website Development
                </p>

                <p
                  className="
                    flex items-center
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  Full-Stack Development
                </p>

              </div>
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
              Complete digital products built around your business,
              requirements and long-term goals.
            </p>
          </div>

          {/* 02 — DESIGN & IMPROVE */}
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
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }
            `}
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

            <div>
              {/* Heading */}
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
                Design & Improve
              </h3>

              {/* Service Items */}
              <div className="mt-7 space-y-4">

                <p
                  className="
                    flex items-center
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  UI/UX Design
                </p>

                <p
                  className="
                    flex items-center
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  Website Redesign & Development
                </p>

              </div>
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
              Refine an existing digital presence or create an
              interface that feels clear, modern and intentional.
            </p>
          </div>

          {/* 03 — LAUNCH & GROW */}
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
              ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }
            `}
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

            <div>
              {/* Heading */}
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
                Launch & Grow
              </h3>

              {/* Service Items */}
              <div className="mt-7 space-y-4">

                <p
                  className="
                    flex items-center
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  Frontend Development
                </p>

                <p
                  className="
                    flex items-center
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  Deployment & Performance
                </p>

                <p
                  className="
                    flex items-center
                    text-[15px]
                    text-[#888888]
                    transition-all duration-300
                    group-hover:text-[#B0B0B0]
                    group-active:text-[#B0B0B0]
                  "
                >
                  <span className="mr-0 w-0 overflow-hidden text-[#9B6CFF] transition-all duration-300 group-hover:mr-2 group-hover:w-2 group-active:mr-2 group-active:w-2">
                    —
                  </span>
                  SEO & Search Visibility
                </p>

              </div>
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
              Get your website ready for real users with
              performance, deployment and search visibility in mind.
            </p>
          </div>

        </div>
      </div>
      <div className="h-px w-full bg-white/[0.12]" />
      
    </section>
  );
}