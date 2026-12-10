
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Lightbulb,
  Target,
} from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Integrity",
    description:
      "Building lasting trust through transparency, accountability and honest business practices.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "Embracing new ideas and evolving technology to create meaningful progress.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Commitment",
    description:
      "Maintaining high standards, consistency and attention to detail in every undertaking.",
    icon: Target,
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#F8F8FC] text-[#171725]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid gap-8 border-b border-[#DFDFE9] pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 lg:pb-16"
        >
          <div>
            <div className="mb-7 flex items-center gap-3 sm:mb-8">
              <span className="h-[6px] w-[6px] rounded-full bg-[#635BDB]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#635BDB]">
                About AYORIX
              </span>
            </div>

            <h2
              id="about-heading"
              className="max-w-[760px] text-[clamp(2.4rem,5vw,4.3rem)] font-light leading-[1.04] tracking-[-0.055em]"
            >
              Building with purpose.
              <br />
              <span className="text-[#635BDB]">
                Moving with innovation.
              </span>
            </h2>
          </div>

          <p className="max-w-[460px] text-[14px] font-medium leading-[1.9] text-[#50505F] lg:justify-self-end">
            AYORIX Digital Solutions is an MSME-registered digital
            solutions company in India, focused on professional website
            development, custom web applications, UI/UX design and
            modern digital experiences for businesses.
            <br />
            <br />
            Built on strong values and driven by innovation, AYORIX
            focuses on delivering quality, building lasting business
            relationships and creating meaningful value through
            thoughtful technology and continuous improvement.
          </p>
        </motion.div>

        {/* COMPANY IDENTITY */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mt-12 grid overflow-hidden border border-[#E2E1EC] bg-white lg:mt-16 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="flex flex-col justify-between bg-[#F0EFF8] p-7 sm:p-10 lg:p-12">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#635BDB]">
                Our Identity
              </span>

              <h3 className="mt-5 max-w-[420px] text-[27px] font-light leading-[1.2] tracking-[-0.04em] text-[#252532] sm:text-[32px]">
                More than a name.
                <br />
                A vision built on values.
              </h3>

              <p className="mt-5 max-w-[400px] text-[13px] font-medium leading-[1.9] text-[#50505F]">
                As an MSME-registered enterprise, AYORIX is focused
                on building business credibility, encouraging
                innovation and creating meaningful impact through
                reliable digital solutions and technology.
              </p>
            </div>

            <div className="mt-10 border-l-2 border-[#635BDB] py-2 pl-5">
              <p className="text-[13px] font-medium leading-[1.8] text-[#383847]">
                Built on Values.
                <br />
                Driven by Innovation.
              </p>
            </div>
          </div>

          {/* PRINCIPLES */}
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="mb-7 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#635BDB]">
                What We Stand For
              </span>

              <span className="text-[10px] tracking-[0.12em] text-[#777787]">
                01 — 03
              </span>
            </div>

            <div className="grid gap-0 sm:grid-cols-3 sm:gap-5">
              {principles.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.12,
                      ease: "easeOut",
                    }}
                    className="group border-t border-[#DFDFE9] py-6 transition-colors duration-300 hover:border-[#635BDB] sm:border-t-0 sm:border-l sm:py-2 sm:pl-5"
                  >
                    <div className="flex items-center justify-between sm:block">
                      <span className="text-[10px] tracking-[0.15em] text-[#777787]">
                        {item.number}
                      </span>

                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="text-[#635BDB] transition-transform duration-300 group-hover:-translate-y-1"
                      />
                    </div>

                    <h3 className="mt-5 text-[21px] font-light tracking-[-0.03em] text-[#292936] sm:text-[22px]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[13px] font-medium leading-[1.85] text-[#50505F]">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* UDYAM REGISTRATION */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mt-8 flex flex-col gap-6 border border-[#E1E0EB] bg-white p-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:p-9"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0EFFB]">
              <ShieldCheck
                size={21}
                strokeWidth={1.5}
                className="text-[#635BDB]"
              />
            </div>

            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#635BDB]">
                Official Registration
              </span>

              <h3 className="mt-2 text-[16px] font-medium tracking-[-0.02em] text-[#292936] sm:text-[18px]">
                Udyam Registered Enterprise
              </h3>

              <p className="mt-2 max-w-[590px] text-[12px] font-medium leading-[1.8] text-[#50505F]">
                Registered under the Ministry of Micro, Small and
                Medium Enterprises (MSME), Government of India.
              </p>
            </div>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full border border-[#E6E4F2] bg-[#F8F7FD] px-4 py-2 sm:shrink-0">
            <span className="h-[6px] w-[6px] rounded-full bg-[#635BDB]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#454554]">
              MSME Registered
            </span>
          </div>
        </motion.div>

        {/* BOTTOM BRAND STATEMENT */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-12 flex flex-col gap-5 border-t border-[#DFDFE9] pt-8 sm:mt-14 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-[570px] text-[13px] font-medium leading-[1.85] text-[#50505F]">
            A clear vision, strong values and a commitment to
            continuous progress — shaping the future of AYORIX.
          </p>

          <a
            href="#founder"
            className="group inline-flex w-fit shrink-0 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#454554] transition-colors duration-300 hover:text-[#635BDB]"
          >
            Meet the Founder

            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>

      {/* SECTION DIVIDER */}
      <div className="h-px w-full bg-[#DFDFE9]" />
    </section>
  );
}
