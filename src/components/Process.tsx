"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "You share your idea, goals, and what you want your website to achieve.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Your idea is shaped into a clear project direction with the right structure and functionality.",
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "The website is designed around your brand and developed with a strong focus on experience and performance.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Every important detail is reviewed, refined, and optimized across devices.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Once everything is ready, your website is deployed and prepared to grow with your business.",
  },
];

export default function Process() {
  return (
    <section
      
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-[700px]"
        >
          {/* Label */}
         <div className="mb-7 flex items-center gap-3 sm:mb-8">
            <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF]" />

            <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px]">
              The Process
            </span>
          </div>

          {/* Heading */}
          <h2
            id="process-heading"
            className="
              text-[clamp(2.2rem,5vw,3.8rem)]
              font-light
              leading-[0.98]
              tracking-[-0.05em]
            "
          >
            From idea to something{" "}
            <span className="text-[#9B6CFF]">
              real.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-[520px] text-[16px] font-light leading-[1.85] text-[#777777] sm:mt-9 sm:text-[14px]">
            A simple, focused process designed to turn your idea into a
            thoughtful digital experience.
          </p>
        </motion.div>

        {/* PROCESS LIST */}
        <div className="mt-20 border-t border-white/[0.12] sm:mt-24">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: "easeOut",
              }}
              className="
                group
                grid
                border-b
                border-white/[0.12]
                py-10
                transition-all
                duration-500
                ease-out
                hover:bg-white/[0.012]
                active:bg-white/[0.018]
                sm:py-12
                lg:grid-cols-[120px_1fr_280px_24px]
                lg:gap-10
                lg:items-center
              "
            >
              {/* NUMBER */}
              <span
                className="
                  text-[10px]
                  tracking-[0.16em]
                  text-[#555555]
                  transition-all
                  duration-300
                  group-hover:text-[#9B6CFF]
                  group-active:text-[#9B6CFF]
                "
              >
                {step.number}
              </span>

              {/* TITLE */}
              <h3
                className="
                  text-[25px]
                  font-light
                  tracking-[-0.03em]
                  text-[#D8D8D8]
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-active:translate-x-1
                  sm:text-[30px]
                "
              >
                {step.title}
              </h3>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-5
                  text-[15px]
                  font-light
                  leading-[1.8]
                  text-[#5F5F5F]
                  transition-colors
                  duration-300
                  group-hover:text-[#777777]
                  group-active:text-[#777777]
                  lg:mt-1
                "
              >
                {step.description}
              </p>

              {/* ARROW */}
              <ArrowUpRight
                size={16}
                strokeWidth={1.3}
                className="
                  mt-4
                  text-[#555555]
                  transition-all
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-[#9B6CFF]
                  group-active:-translate-y-1
                  group-active:translate-x-1
                  group-active:text-[#9B6CFF]
                  lg:mt-0
                "
              />
            </motion.div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="
            mt-10
            flex
            flex-col
            gap-6
            sm:mt-12
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          {/* Supporting Copy */}
          <p
            className="
              max-w-[520px]
              text-[15px]
              font-light
              leading-[1.8]
              text-[#5F5F5F]
              sm:text-[14px]
            "
          >
            No complicated process. Just a clear path from your idea to a
            finished digital product.
          </p>

          {/* CTA */}
          <a
            href="#aira"
            className="
              group
              inline-flex
              w-fit
              shrink-0
              items-center
              gap-3
              border
              border-white/[0.15]
              px-5
              py-3
              text-[10px]
              uppercase
              tracking-[0.12em]
              text-white
              transition-all
              duration-300
              hover:border-[#9B6CFF]
              hover:text-[#9B6CFF]
            "
          >
            Start with your project

            <ArrowUpRight
              size={14}
              strokeWidth={1.3}
              className="
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </a>
        </motion.div>
      </div>

      {/* SECTION DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}