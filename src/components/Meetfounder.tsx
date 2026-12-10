
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function MeetFounder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative overflow-hidden bg-[#F1F2F7] text-[#17171D]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 xl:gap-28">

          {/* LEFT — FOUNDER PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[480px] lg:mx-0"
          >
            {/* IMAGE FRAME */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8E8F0]">

              <img
                src="/projects/founder.png"
                alt="Meghana, Founder and CEO of AYORIX Digital Solutions"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* SUBTLE IMAGE OVERLAY */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              {/* IMAGE CORNER DETAIL */}
              <div className="absolute bottom-5 left-5 h-10 w-10 border-b border-l border-white/70" />
              <div className="absolute right-5 top-5 h-10 w-10 border-r border-t border-white/70" />
            </div>

            {/* FLOATING FOUNDER LABEL */}
            <div className="absolute -bottom-5 right-0 bg-white px-5 py-4 shadow-[0_12px_40px_rgba(25,20,45,0.08)] sm:-right-5 sm:px-7 sm:py-5">
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#8B72C9]">
                Founder & CEO
              </p>
              <p className="mt-1 text-[15px] font-medium tracking-[-0.02em] text-[#24232B]">
                Meghana
              </p>
            </div>

            {/* DECORATIVE ACCENT */}
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 -z-0 h-24 w-24 border-l border-t border-[#9B6CFF]/30"
            />
          </motion.div>

          {/* RIGHT — FOUNDER STORY */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
            className="relative z-10"
          >

            {/* SECTION LABEL */}
            <div className="mb-7 flex items-center gap-3 sm:mb-9">
              <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />
              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#8063C2] sm:text-[10px]">
                Meet the Founder
              </span>
            </div>

            {/* HEADING */}
            <h2
              id="founder-heading"
              className="max-w-[650px] text-[clamp(2.4rem,5vw,4.3rem)] font-light leading-[1.04] tracking-[-0.055em]"
            >
              A vision shaped by purpose.
              <span className="mt-1 block text-[#8C6BCB]">
                A journey led by Meghana.
              </span>
            </h2>

            {/* INTRODUCTION */}
            <p className="mt-8 max-w-[530px] text-[15px] font-medium leading-[1.9] text-[#50505C] sm:mt-10 sm:text-[16px]">
              I’m Meghana, Founder and CEO of AYORIX Digital Solutions,
              an MSME-registered digital solutions company. I founded
              AYORIX with a belief that businesses deserve professional
              websites and meaningful digital experiences built with
              clarity, creativity and purpose.
            </p>

            {/* FOUNDER MESSAGE */}
            <p className="mt-5 max-w-[530px] text-[14px] font-normal leading-[1.9] text-[#666572] sm:text-[15px]">
              My approach to website development and digital solutions
              begins with understanding each business, recognising its
              vision and translating ideas into thoughtful digital
              experiences. I believe in taking responsibility for every
              detail and building lasting relationships through trust,
              transparency and consistent effort.
            </p>

            {/* FOUNDER SIGNATURE */}
            <div className="mt-9 flex items-center gap-4 sm:mt-11">
              <span className="h-px w-10 bg-[#9B6CFF]" />

              <div>
                <p className="text-[13px] font-medium tracking-[0.01em] text-[#292832]">
                  Meghana
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#85838F]">
                  Founder & CEO, AYORIX Digital Solutions
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 border-b border-[#B8A6DC] pb-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#292832] transition-colors duration-300 hover:border-[#8C6BCB] hover:text-[#8C6BCB] sm:mt-12 sm:text-[11px]"
            >
              <span>Let’s build something meaningful</span>
              <ArrowUpRight
                size={15}
                strokeWidth={1.4}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM DIVIDER */}
      <div className="h-px w-full bg-[#D9DAE3]" />
    </section>
  );
}
