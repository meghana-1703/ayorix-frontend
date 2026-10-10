"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Project = {
  number: string;
  title: string;
  category: string;
  type: string;
  description: string;
  context: string;
  image: string;
  liveUrl: string;
  imageClass?: string;
  seo?: boolean;
    featured?: boolean;
};

const projects: Project[] = [

  {
    number: "01",
    title: "Government ATC Kataram",
    category: "Educational Institution Website",
    type: "Responsive Design · Website Development · Deployment",
    description:
      "A responsive website developed for Government ATC Kataram, making institute information accessible online through a clear, structured digital experience.",
    context: "Institution Website Project",
    image: "/projects/govt-atc-kataram.jpeg",
    liveUrl: "https://govt-atc-kataram.vercel.app/",
    featured: true,
  },

  {
    number: "02",
    title: "Elegant Spaces",
    category: "Interior Design Website",
    type: "UI/UX · React · Tailwind CSS",
    description:
      "A refined website experience created for an interior design business, focusing on visual hierarchy, clean navigation and a premium digital presence.",
    context: "UI/UX Internship Project",
    image: "/projects/elegant-spaces.webp",
    liveUrl: "https://meghana-1703.github.io/FUTURE-UIUX-01/",
  },

 {
  number: "03",
  title: "Sri Srinivasa Medical and General Store",
  category: "Business Website",
  type: "React · Tailwind CSS · SEO",
  description:
    "A modern, responsive business website created for a local medical and general store, focused on a clear digital presence, easy navigation and direct customer access.",
  context: "Client Website Project",
  image: "/projects/sri-srinivasa-medical.webp",
  liveUrl: "https://sri-srinivasa-medical-store.vercel.app/",
},

  {
    number: "04",
    title: "SaaS / CRM",
    category: "Product Interface",
    type: "UI/UX · Product Design",
    description:
      "A structured SaaS and CRM interface designed around dashboards, workflows and business operations, with emphasis on usability and information hierarchy.",
    context: "Product Design Project",
    image: "/projects/saas-crm.webp",
    liveUrl: "http://future-ui-ux-3.vercel.app",
  },

  {
    number: "05",
    title: "Personal Portfolio",
    category: "Full-Stack Developer Portfolio",
    type: "React · Backend · SEO",
    description:
      "A full-stack developer portfolio built to showcase technical work while establishing a strong organic search presence.",
    context: "Full-Stack Project",
    image: "/projects/portfolio.webp",
    liveUrl: "http://meghana-portfolio-virid.vercel.app",
    seo: true,
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"

      className="relative overflow-hidden bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">
        {/* =========================
            SECTION INTRO
        ========================== */}

        <div
          className={`max-w-[760px] transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />

            <span className="text-[9px] uppercase tracking-[0.22em] text-[#9B6CFF] sm:text-[10px]">
              Selected Work
            </span>
          </div>



          <h2
            className="
              text-[clamp(2.2rem,5vw,3.8rem)]
              font-light
              leading-[0.98]
              tracking-[-0.055em]
            "
          >
            A few things I&apos;ve{" "}
            <span className="text-[#9B6CFF]">built.</span>
          </h2>

          <p className="mt-7 max-w-[550px] text-[14px] font-light leading-[1.9] text-[#777] sm:mt-8 sm:text-[15px]">
            A collection of interfaces, websites and full-stack
            experiences created across different projects and
            challenges.
          </p>
        </div>

        {/* =========================
            PROJECT LIST
        ========================== */}

        <div className="mt-20 sm:mt-24">
          {projects.map((project, index) => {
            const reverse = index % 2 !== 0;

            return (
              <article
                key={project.number}
                className={`group border-t border-white/[0.10] py-12 transition-all duration-700 ease-out sm:py-16 lg:py-20 ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 130}ms`,
                }}
              >
                <div
                  className={`
                    grid
                    items-center
                    gap-10
                   lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.85fr)]
                    lg:gap-14
                    xl:gap-20
                    ${reverse ? "lg:[&>*:first-child]:order-2" : ""}
                  `}
                >
                  {/* =========================
                      IMAGE
                  ========================== */}

                  <div className="w-full">
                    <div
                      className="
  relative
  mx-auto
  w-full
  overflow-hidden
  border
  border-white/[0.10]
  bg-[#0A0A0A]
  transition-all
  duration-700
  ease-out
  group-hover:border-white/[0.18]
"
                        
                      
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        width={1200}
                        height={800}
                        className="
  block
  h-auto
  w-full
  transition-all
  duration-700
  ease-[cubic-bezier(0.22,1,0.36,1)]
  group-hover:scale-[1.015]
"
                      />

                      {/* Subtle overlay */}
                      <div
                        className="
                          pointer-events-none
                          absolute
                          inset-0
                          bg-black/[0.02]
                          transition-colors
                          duration-500
                          group-hover:bg-black/[0.06]
                        "
                      />

                      {/* Project number */}
                      <div
                        className="
                          absolute
                          left-4
                          top-4
                          border
                          border-white/[0.15]
                          bg-[#050505]/80
                          px-3
                          py-2
                          backdrop-blur-sm
                        "
                      >
                        <span className="
  text-[9px]
  tracking-[0.18em]
  text-[#9B6CFF]
  transition-all
  duration-500
  group-hover:tracking-[0.28em]
">
                          {project.number}
                        </span>
                      </div>

                     
                    </div>
                  </div>

                  {/* =========================
                      CONTENT
                  ========================== */}

                  <div className="w-full">
                    <div className="max-w-[500px]">
                      {/* Context */}
                      
{/* Context */}
<div className="mb-6 flex flex-wrap items-center gap-3">
  
{project.featured && (
  <span className="mb-3 inline-flex items-center border border-yellow-400/50 bg-yellow-400/10 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-yellow-400">
    ★ Featured Project
  </span>
)}


  <p className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF]">
    {project.context}
  </p>
</div>


                      {/* Title */}
                      <h3
                        className="
                          mt-4
                          text-[30px]
                          font-light
                          leading-[1.05]
                          tracking-[-0.045em]
                          text-[#D8D8D8]
                          transition-transform
                          duration-300
                          group-hover:translate-x-1
                          sm:text-[38px]
                        "
                      >
                        {project.title}
                      </h3>

                      {/* Category */}
                      <p className="mt-4 text-[10px] uppercase tracking-[0.15em] text-[#555]">
                        {project.category}
                      </p>

                      {/* Description */}
                     <p className="mt-7 max-w-[520px] text-[14px] font-light leading-[1.95] text-[#858585] sm:text-[15px]">
  {project.description}
</p>

{project.title === "Cloud9 Luxury Salon" && (
  <div className="mt-8 grid max-w-[520px] grid-cols-2 gap-x-8 gap-y-6 border-y border-white/[0.10] py-7">
    <div>
      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9B6CFF]">
        Mobile First
      </p>
      <p className="mt-2 text-[12px] leading-[1.7] text-[#666]">
        Designed around a focused mobile customer journey.
      </p>
    </div>

    <div>
      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9B6CFF]">
        Luxury UI
      </p>
      <p className="mt-2 text-[12px] leading-[1.7] text-[#666]">
        Premium visual language with a refined interface system.
      </p>
    </div>

    <div>
      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9B6CFF]">
        Easy Booking
      </p>
      <p className="mt-2 text-[12px] leading-[1.7] text-[#666]">
        Simple appointment discovery and booking experience.
      </p>
    </div>

    <div>
      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9B6CFF]">
        UX Focus
      </p>
      <p className="mt-2 text-[12px] leading-[1.7] text-[#666]">
        Clear hierarchy built for effortless navigation.
      </p>
    </div>
  </div>
)}

                      {/* Technologies */}
                      <div className="mt-7 flex flex-wrap gap-2">
                        {project.type.split(" · ").map((technology) => (
                          <span
                            key={technology}
                            className="
                              border
                              border-white/[0.10]
                              px-3
                              py-2
                              text-[8px]
                              uppercase
                              tracking-[0.12em]
                              text-[#666]
                              transition-all
                              duration-300
                              group-hover:border-[#9B6CFF]/30
                              group-hover:text-[#888]
                            "
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      {/* =========================
                          SEO RESULTS
                      ========================== */}

                      {project.seo && (
                        <div className="mt-8 grid max-w-[450px] grid-cols-2 gap-3">
                          <div className="border border-white/[0.10] p-4 transition-all duration-300 hover:border-[#9B6CFF]/40">
                            <p className="text-[8px] uppercase tracking-[0.15em] text-[#555]">
                              Google · React
                            </p>

                            <div className="mt-2 flex items-baseline gap-2">
                              <span className="text-[26px] font-light tracking-[-0.04em] text-[#D8D8D8]">
                                #1
                              </span>

                              <span className="text-[9px] text-[#666]">
                                ranking
                              </span>
                            </div>
                          </div>

                          <div className="border border-white/[0.10] p-4 transition-all duration-300 hover:border-[#9B6CFF]/40">
                            <p className="text-[8px] uppercase tracking-[0.15em] text-[#555]">
                              Google · Developer
                            </p>

                            <div className="mt-2 flex items-baseline gap-2">
                              <span className="text-[26px] font-light tracking-[-0.04em] text-[#D8D8D8]">
                                #2
                              </span>

                              <span className="text-[9px] text-[#666]">
                                ranking
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* =========================
                          LIVE PROJECT
                      ========================== */}

                      <div className="mt-8">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            inline-flex
                            items-center
                            gap-3
                            border-b
                            border-white/[0.15]
                            pb-2
                            text-[9px]
                            uppercase
                            tracking-[0.17em]
                            text-[#999]
                            transition-all
                            duration-300
                            hover:border-[#9B6CFF]
                            hover:text-[#9B6CFF]
                          "
                        >
                          View Live Project

                          <ArrowUpRight
                            size={12}
                            strokeWidth={1.3}
                            className="
                              transition-transform
                              duration-300
                              group-hover:translate-x-1
                              group-hover:-translate-y-1
                            "
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* =========================
            SECTION FOOTER
        ========================== */}

        <div
          className={`
            border-t
            border-white/[0.10]
            pt-8
            transition-all
            duration-700
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }
          `}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[500px] text-[12px] font-light leading-[1.8] text-[#555]">
              Different projects, different challenges — one
              consistent focus on thoughtful digital experiences.
            </p>

            <a
              href="#contact"
              className="
                inline-flex
                w-fit
                items-center
                gap-2
                border
                border-white/[0.12]
                px-4
                py-3
                text-[9px]
                uppercase
                tracking-[0.15em]
                text-[#D8D8D8]
                transition-all
                duration-300
                hover:border-[#9B6CFF]
                hover:text-[#9B6CFF]
              "
            >
              Start a Project

              <ArrowUpRight
                size={13}
                strokeWidth={1.3}
              />
            </a>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-white/[0.12]" />
     
    </section>
  );
}