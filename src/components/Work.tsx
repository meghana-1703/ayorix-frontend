
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Government ATC Kataram",
    category: "Education & Institutional Website",
    description:
      "A professional institutional website developed by AYORIX Digital Solutions to present essential information through a clear, accessible and responsive online experience.",
    technologies: ["Website Development", "Responsive Design", "Deployment"],
    image: "/projects/govt-atc-kataram.jpeg",
    url: "https://govt-atc-kataram.vercel.app/",
  },
  {
    title: "Sri Srinivasa Medical & General Store",
    category: "Healthcare & Retail Website",
    description:
      "A responsive medical store website developed to improve online visibility, present business information and make customer enquiries easier.",
    technologies: ["React", "Tailwind CSS", "SEO"],
    image: "/projects/sri-srinivasa-medical.webp",
    url: "https://sri-srinivasa-medical-store.vercel.app/",
  },
  {
    title: "Sri Hanuman Enterprises",
    category: "Business Website",
    description:
      "A professional business website created to showcase company information, strengthen its digital presence and make essential details accessible to customers.",
    technologies: ["Website Development", "Responsive Design", "SEO"],
    image: "/projects/enterprices.png",
    url: "https://sree-hanuman-enterprises.vercel.app/",
  },
  {
    title: "Meghana's Personal Portfolio",
    category: "Personal Portfolio",
    description:
      "A personal developer portfolio showcasing technical capabilities, selected projects and professional work through a responsive digital experience.",
    technologies: ["React", "Full-Stack", "SEO"],
    image: "/projects/portfolio.webp",
    url: "https://meghana-portfolio-virid.vercel.app/",
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-heading"
      className="relative overflow-hidden bg-[#F1F2F7] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16"
    >
      <div className="mx-auto max-w-[1320px]">

        {/* SECTION HEADING */}
        <div
          className={`mb-10 grid gap-5 transition-all duration-700 sm:mb-12 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-12 xl:mb-14 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div>
            <div className="mb-3 flex items-center gap-3 sm:mb-4">
              <span className="h-[6px] w-[6px] rounded-full bg-[#635BDB]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#635BDB]">
                AYORIX Digital Solutions Portfolio
              </span>
            </div>

            <h2
              id="work-heading"
              className="max-w-[700px] text-[clamp(2.4rem,5vw,4.3rem)] font-light leading-[1.02] tracking-[-0.055em] text-[#111827]"
            >
              Our Selected Work
            </h2>
          </div>

          <p className="max-w-[340px] text-[13px] leading-6 text-[#777783] lg:justify-self-end">
            Explore selected website development projects and digital
            experiences created by AYORIX Digital Solutions through
            thoughtful design and development.
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-7 xl:gap-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`group min-w-0 overflow-hidden rounded-2xl border border-[#E5E5EC] bg-white p-3.5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#C9C4F0] hover:shadow-[0_14px_35px_rgba(30,30,60,0.07)] sm:p-4 lg:p-[18px] ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-7 opacity-0"
              }`}
            >
              {/* PROJECT IMAGE */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#E9E9EF]">
                <Image
                  src={project.image}
                  alt={`${project.title} website developed by AYORIX Digital Solutions`}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 620px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/[0.02] transition-colors duration-300 group-hover:bg-black/[0.06]" />

                <span className="absolute bottom-3 left-3 rounded-full border border-white/50 bg-white/90 px-3 py-1 text-[10px] text-[#454550] backdrop-blur-sm">
                  0{index + 1}
                </span>
              </div>

              {/* PROJECT INFORMATION */}
              <div className="px-1.5 pb-1 pt-4 sm:px-2 sm:pt-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-[11px] tracking-[0.04em] text-[#777783]">
                    {project.category}
                  </span>

                  <span className="h-px w-7 shrink-0 bg-[#DAD8E8]" />
                </div>

                <h3 className="text-[17px] font-normal leading-snug tracking-[-0.025em] text-[#25252D] sm:text-[18px] lg:text-[19px]">
                  {project.title}
                </h3>

                <p className="mt-2 max-w-[560px] text-[12px] leading-[1.8] text-[#777783] sm:text-[13px]">
                  {project.description}
                </p>

                {/* TECHNOLOGIES */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-[#F4F4F7] px-2.5 py-1.5 text-[10px] text-[#666671] transition-colors duration-300 group-hover:bg-[#F0EFFB]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* CARD FOOTER */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEEEF2] pt-3">
                  <span className="text-[10px] text-[#9999A2]">
                    {index === 3
                      ? "Personal Project"
                      : "AYORIX Client Project"}
                  </span>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} live website`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#635BDB] px-4 py-2 text-[11px] text-white transition-all duration-300 hover:bg-[#5148B8] hover:shadow-[0_4px_12px_rgba(99,91,219,0.2)]"
                  >
                    Live Website

                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.6}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div
          className={`mt-10 flex justify-center transition-all duration-700 delay-300 sm:mt-12 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9D8E2] px-5 py-2.5 text-[12px] !text-[#454550] transition-all duration-300 hover:border-[#635BDB] hover:bg-white hover:!text-[#5148B8]"
          >
            Have a project in mind?
            <ExternalLink size={13} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
