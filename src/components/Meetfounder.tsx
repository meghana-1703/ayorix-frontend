"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function MeetFounder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative bg-[#050505] text-white"
    >
      {/* SAME CONTAINER SYSTEM AS PROCESS */}
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">
        <div className="grid grid-cols-1 items-center lg:grid-cols-[1fr_0.85fr] lg:gap-16 xl:gap-24">

          {/* LEFT — CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* LABEL */}
            <div className="mb-7 flex items-center gap-3 sm:mb-8">
              <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF]" />

              <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px]">
                Meet the Founder
              </span>
            </div>

            {/* HEADING */}
            <h2
              id="founder-heading"
              className="
                max-w-[680px]
                text-[clamp(2.2rem,5vw,3.8rem)]
                font-light
                leading-[0.98]
                tracking-[-0.05em]
              "
            >
              The person behind{" "}
              <span className="text-[#9B6CFF]">
                AYORIX.
              </span>
            </h2>

            {/* INTRO */}
            <p
              className="
                mt-7
                max-w-[520px]
                text-[16px]
                font-light
                leading-[1.85]
                text-[#777777]
                sm:mt-9
                sm:text-[14px]
              "
            >
              I’m Meghana, the founder behind AYORIX — a freelancing brand
              built to help businesses create digital experiences that feel
              thoughtful, purposeful, and true to who they are.
            </p>

            {/* SECOND PARAGRAPH */}
            <p
              className="
                mt-5
                max-w-[520px]
                text-[15px]
                font-light
                leading-[1.8]
                text-[#5F5F5F]
              "
            >
              I work directly with clients from the first conversation to the
              final launch, bringing strategy, UI/UX, and development together
              to turn ideas into meaningful digital experiences.
            </p>

            {/* FOUNDER META */}
            <div className="mt-8 flex items-center gap-3 sm:mt-10">
              <span className="h-px w-8 bg-[#9B6CFF]" />

              <span
  className="
    text-[8px]
    uppercase
    tracking-[0.18em]
    text-[#555555]
    sm:text-[9px]
  "
>
  Founder · Meghana
</span>
            </div>

            {/* CTA */}
            <a
              href="#contact"
    className="
  group
  relative
  mt-9
  inline-flex
  items-center
  gap-3
  pb-2
  text-[10px]
  uppercase
  tracking-[0.12em]
  text-white
  transition-colors
  duration-300
  hover:text-[#9B6CFF]
  sm:mt-10
  sm:text-[11px]
"
            >
             <span className="relative">
  Build something meaningful

  <span
    className="
      absolute
      -bottom-2
      left-0
      h-px
      w-0
      bg-[#9B6CFF]
      transition-all
      duration-300
      ease-out
      group-hover:w-full
    "
  />
</span>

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

          {/* RIGHT — PORTRAIT */}
<motion.div
  initial={{ opacity: 0, x: 24 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="
    relative
    mt-14
    flex
    items-center
    justify-center
    sm:mt-16
    lg:mt-0
  "
>
  {/* ORGANIC BACKGROUND ART */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      z-0
      h-[340px]
      w-[340px]
      -translate-x-1/2
      -translate-y-1/2
      sm:h-[460px]
      sm:w-[460px]
      md:h-[520px]
      md:w-[520px]
      lg:h-[620px]
      lg:w-[620px]
      xl:h-[680px]
      xl:w-[680px]
    "
  >
    {/* ORGANIC PURPLE FORM */}
    <div
      className="
        absolute
        left-1/2
        top-1/2
        h-[72%]
        w-[72%]
        -translate-x-1/2
        -translate-y-1/2
        rounded-[48%_52%_58%_42%/54%_44%_56%_46%]
        bg-[radial-gradient(circle_at_35%_30%,rgba(155,108,255,0.16),rgba(155,108,255,0.07)_42%,rgba(155,108,255,0.015)_72%,transparent_100%)]
        blur-[0.5px]
        rotate-[-12deg]
      "
    />

    {/* LARGE CURVED RING */}
    <div
      className="
        absolute
        left-1/2
        top-1/2
        h-[86%]
        w-[86%]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        border
        border-[#9B6CFF]/[0.10]
        rotate-[18deg]
      "
    />

    {/* SECOND CURVED RING */}
    <div
      className="
        absolute
        left-1/2
        top-1/2
        h-[68%]
        w-[92%]
        -translate-x-1/2
        -translate-y-1/2
        rounded-[50%]
        border
        border-white/[0.055]
        rotate-[-28deg]
      "
    />

    {/* THIRD ORBIT */}
    <div
      className="
        absolute
        left-1/2
        top-1/2
        h-[94%]
        w-[58%]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        border
        border-[#9B6CFF]/[0.055]
        rotate-[32deg]
      "
    />

    {/* SMALL PURPLE DETAIL */}
    <span
      className="
        absolute
        right-[14%]
        top-[18%]
        h-[4px]
        w-[4px]
        rounded-full
        bg-[#9B6CFF]/[0.55]
        shadow-[0_0_18px_rgba(155,108,255,0.35)]
        sm:h-[5px]
        sm:w-[5px]
        md:h-[6px]
        md:w-[6px]
      "
    />

    {/* SMALL SECOND DETAIL */}
    <span
      className="
        absolute
        bottom-[16%]
        left-[14%]
        h-[3px]
        w-[3px]
        rounded-full
        bg-white/[0.30]
        sm:h-[4px]
        sm:w-[4px]
      "
    />
  </div>

  {/* SOFT PURPLE ATMOSPHERE */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      h-[220px]
      w-[220px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-[#9B6CFF]/[0.10]
      blur-[80px]
      sm:h-[280px]
      sm:w-[280px]
      sm:blur-[90px]
      md:h-[340px]
      md:w-[340px]
      lg:h-[400px]
      lg:w-[400px]
      lg:blur-[100px]
    "
  />

  {/* EDITORIAL CIRCLE BACKGROUND */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      h-[300px]
      w-[300px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      border
      border-white/[0.08]
      bg-[radial-gradient(circle_at_38%_30%,rgba(155,108,255,0.16),rgba(155,108,255,0.045)_42%,rgba(5,5,5,0)_72%)]

      sm:h-[360px]
      sm:w-[360px]

      md:h-[400px]
      md:w-[400px]

      lg:h-[440px]
      lg:w-[440px]

      xl:h-[480px]
      xl:w-[480px]
    "
  />

  {/* INNER EDITORIAL RING */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      left-1/2
      top-1/2
      h-[270px]
      w-[270px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      border
      border-[#9B6CFF]/[0.08]

      sm:h-[330px]
      sm:w-[330px]

      md:h-[370px]
      md:w-[370px]

      lg:h-[410px]
      lg:w-[410px]

      xl:h-[450px]
      xl:w-[450px]
    "
  />

  {/* SMALL ACCENT ORBIT */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none
      absolute
      left-[18%]
      top-[18%]
      h-[6px]
      w-[6px]
      rounded-full
      bg-[#9B6CFF]/[0.45]
      shadow-[0_0_16px_rgba(155,108,255,0.35)]
      sm:left-[20%]
      sm:top-[18%]
      sm:h-[7px]
      sm:w-[7px]
      md:h-2
      md:w-2
    "
  />

  {/* IMAGE CIRCLE */}
  <div
    className="
      relative
      z-10
      h-[300px]
      w-[300px]
      overflow-hidden
      rounded-full
      border
      border-[#9B6CFF]/[0.18]

      sm:h-[360px]
      sm:w-[360px]

      md:h-[400px]
      md:w-[400px]

      lg:h-[440px]
      lg:w-[440px]

      xl:h-[480px]
      xl:w-[480px]
    "
  >
    <img
      src="/projects/founder.png"
      alt="Meghana — Founder of AYORIX"
      className="
        absolute
        left-1/2
        bottom-0
        top-[-35%]
        h-[220%]
        w-auto
        max-w-none
        -translate-x-1/2
        object-contain
        object-bottom

        sm:top-[-42%]
        sm:h-[250%]

        md:top-[-46%]
        md:h-[275%]

        lg:top-[-50%]
        lg:h-[300%]
      "
    />
  </div>
</motion.div>
        </div>
      </div>

      {/* SAME FULL-WIDTH DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}