
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Rocket,
} from "lucide-react";

const serviceGroups = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Professional website development tailored to your business, from responsive business websites and corporate websites to custom web applications and full-stack solutions.",
    services: [
      "Custom Website Development",
      "Business & Corporate Websites",
      "Full-Stack Web Applications",
    ],
    icon: Code2,
    tag: "Build",
  },
  {
    number: "02",
    title: "UI/UX Design & Redesign",
    description:
      "User-focused UI/UX design and website redesign services that combine intuitive navigation, modern layouts and responsive experiences across devices.",
    services: [
      "UI/UX Design",
      "Responsive Website Design",
      "Website Redesign",
    ],
    icon: Layers3,
    tag: "Design",
  },
  {
    number: "03",
    title: "Deployment & Growth",
    description:
      "Reliable website deployment, performance optimization and SEO-friendly development to help businesses build a stronger online presence and improve search visibility.",
    services: [
      "Frontend Development",
      "Website Deployment & Performance",
      "Technical SEO & Optimization",
    ],
    icon: Rocket,
    tag: "Launch",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const reveal = (delay = 0) => ({
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? "translate3d(0, 0, 0)"
      : "translate3d(0, 32px, 0)",
    transition: `opacity 750ms ease ${delay}ms, transform 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
  });

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-white text-[#111827]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        {/* Section Introduction */}
        <div
          className="max-w-[760px]"
          style={reveal(0)}
        >
          <div className="mb-7 flex items-center gap-3 sm:mb-8">
            <span className="h-[6px] w-[6px] rounded-full bg-[#635BDB]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#635BDB]">
              Our Services
            </span>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="services-heading"
              className="max-w-[700px] text-[clamp(2.4rem,5vw,4.3rem)] font-light leading-[1.02] tracking-[-0.055em] text-[#111827]"
            >
              Digital solutions
              <br />
              built around{" "}
              <span className="font-normal text-[#635BDB]">
                your business.
              </span>
            </h2>

            <span className="hidden pb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400 lg:block">
              01 — 03
            </span>
          </div>

          <p
            className="mt-7 max-w-[540px] text-[14px] font-normal leading-[1.9] text-slate-600 sm:mt-9 sm:text-[15px]"
            style={reveal(150)}
          >
            AYORIX Digital Solutions provides professional website
            development, custom web applications, UI/UX design,
            responsive website design and digital development services
            to help businesses establish and strengthen their online
            presence.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-16 grid gap-5 border-t border-slate-200 pt-8 sm:mt-20 lg:grid-cols-3 lg:gap-6">
          {serviceGroups.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-7 transition-[border-color,box-shadow,background-color] duration-500 hover:border-[#C9BEFF] hover:bg-[#FEFDFF] hover:shadow-[0_20px_50px_rgba(99,91,219,0.10)] sm:p-8"
                style={{
                  ...reveal(250 + index * 180),
                  transitionProperty:
                    "opacity, transform, border-color, box-shadow, background-color",
                }}
              >
                {/* Card Top */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.15em] text-slate-400 transition-colors duration-300 group-hover:text-[#635BDB]">
                    {service.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F1FF] text-[#635BDB] transition-all duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-[#635BDB] group-hover:text-white">
                    <Icon
                      size={21}
                      strokeWidth={1.6}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                {/* Card Content */}
                <div className="mt-9">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8178D9]">
                    {service.tag}
                  </span>

                  <h3 className="mt-3 text-[25px] font-medium tracking-[-0.04em] text-[#111827] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#635BDB] sm:text-[28px]">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-[340px] text-[13px] leading-[1.85] text-slate-500">
                    {service.description}
                  </p>
                </div>

                {/* Service List */}
                <div className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                  {service.services.map((item, itemIndex) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-[12px] font-medium text-slate-700 transition-all duration-300 group-hover:translate-x-1"
                      style={{
                        transitionDelay: `${itemIndex * 60}ms`,
                      }}
                    >
                      <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF] transition-transform duration-300 group-hover:scale-150" />

                      {item}
                    </div>
                  ))}
                </div>

                {/* Card Bottom */}
                <div className="mt-auto flex items-center justify-between pt-8">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    AYORIX Digital Solutions
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-300 group-hover:rotate-45 group-hover:border-[#635BDB] group-hover:bg-[#635BDB] group-hover:text-white">
                    <ArrowUpRight size={16} strokeWidth={1.7} />
                  </span>
                </div>

                {/* Animated Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#635BDB] transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-14 flex flex-col gap-5 border-t border-slate-200 pt-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
          style={reveal(850)}
        >
          <p className="max-w-[430px] text-[13px] leading-[1.8] text-slate-500">
            Looking for professional website development or a better
            digital experience for your business?
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 rounded-md bg-[#635BDB] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#5149C6] hover:shadow-lg hover:shadow-indigo-200/60"
          >
            Discuss Your Project

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>

      {/* Section Divider */}
      <div className="h-px w-full bg-slate-200" />
    </section>
  );
}
