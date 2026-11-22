
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Search,
  Compass,
  PanelsTopLeft,
  Code2,
  Rocket,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your business objectives, target audience, requirements and project scope.",
    detail: "Understanding the vision",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Define the website structure, technical direction and a clear roadmap for execution.",
    detail: "Planning the direction",
    icon: Compass,
  },
  {
    number: "03",
    title: "Experience Design",
    description:
      "Create intuitive interfaces and consistent visual experiences aligned with your brand.",
    detail: "Shaping the experience",
    icon: PanelsTopLeft,
  },
  {
    number: "04",
    title: "Development",
    description:
      "Build responsive functionality with a strong focus on performance and reliability.",
    detail: "Bringing ideas to life",
    icon: Code2,
  },
  {
    number: "05",
    title: "Quality & Launch",
    description:
      "Test across devices, refine the details, optimize essential SEO and deploy your website.",
    detail: "Ready for the real world",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-[680px]"
        >
          <div className="mb-7 flex items-center gap-3 sm:mb-8">
            <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />

            <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px]">
              The Process
            </span>
          </div>

          <h2
            id="process-heading"
            className="text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.05] tracking-[-0.05em]"
          >
            Our approach to
            <br />
            digital <span className="text-[#9B6CFF]">development.</span>
          </h2>

          <p className="mt-7 max-w-[500px] text-[14px] font-light leading-[1.85] text-[#777777] sm:mt-8">
            Every successful website starts with a clear direction.
            A structured approach keeps every stage focused, purposeful
            and aligned with your business goals.
          </p>
        </motion.div>

        {/* PROCESS TIMELINE */}
        <div className="mt-20 sm:mt-24">

          {/* TIMELINE HEADER */}
          <div className="mb-8 hidden grid-cols-[repeat(5,minmax(0,1fr))] gap-5 lg:grid">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="flex items-center gap-3"
              >
                <span className="text-[10px] tracking-[0.15em] text-[#9B6CFF]">
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-white/[0.12]" />
              </motion.div>
            ))}
          </div>

          {/* DESKTOP STAGES */}
          <div className="hidden grid-cols-5 gap-5 lg:grid">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="group relative flex min-h-[285px] flex-col border border-white/[0.10] bg-white/[0.015] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#9B6CFF]/40 hover:bg-white/[0.035] xl:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.16em] text-[#9B6CFF]">
                      {step.number}
                    </span>

                    <Icon
                      size={19}
                      strokeWidth={1.25}
                      className="text-[#666666] transition-colors duration-300 group-hover:text-[#9B6CFF]"
                    />
                  </div>

                  <div className="mt-12">
                    <h3 className="text-[19px] font-light leading-snug tracking-[-0.035em] text-[#E5E5E5] xl:text-[21px]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-[12px] font-light leading-[1.85] text-[#777777]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-auto border-t border-white/[0.10] pt-5">
                    <span className="text-[9px] uppercase tracking-[0.13em] text-[#777777] transition-colors duration-300 group-hover:text-[#9B6CFF]">
                      {step.detail}
                    </span>
                  </div>

                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#9B6CFF] transition-all duration-500 group-hover:w-full" />
                </motion.article>
              );
            })}
          </div>

          {/* MOBILE & TABLET TIMELINE */}
          <div className="relative lg:hidden">
            <div className="absolute bottom-7 left-[17px] top-7 w-px bg-white/[0.12]" />

            <div className="space-y-9">
              {processSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.07,
                      ease: "easeOut",
                    }}
                    className="relative grid grid-cols-[36px_1fr] gap-5"
                  >
                    <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#9B6CFF]/40 bg-[#050505]">
                      <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />
                    </div>

                    <div className="border-b border-white/[0.10] pb-8">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.16em] text-[#9B6CFF]">
                          STEP {step.number}
                        </span>

                        <Icon
                          size={18}
                          strokeWidth={1.25}
                          className="text-[#777777]"
                        />
                      </div>

                      <h3 className="mt-4 text-[23px] font-light tracking-[-0.035em] text-[#E5E5E5]">
                        {step.title}
                      </h3>

                      <p className="mt-3 max-w-[460px] text-[13px] font-light leading-[1.85] text-[#777777]">
                        {step.description}
                      </p>

                      <span className="mt-5 block text-[9px] uppercase tracking-[0.13em] text-[#9B6CFF]">
                        {step.detail}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-14 flex flex-col gap-6 border-t border-white/[0.12] pt-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-[16px] font-light text-[#D8D8D8]">
              Have a project in mind?
            </p>

            <p className="mt-2 text-[12px] font-light leading-relaxed text-[#777777]">
              Let's discuss your goals and find the right direction.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 bg-[#9B6CFF] px-5 py-3.5 text-[10px] uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#8554E8]"
          >
            Discuss Your Project

            <ArrowUpRight
              size={14}
              strokeWidth={1.4}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>

      {/* SECTION DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}
