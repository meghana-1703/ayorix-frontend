
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const founders = [
  {
    name: "Meghana",
    role: "Founder & CEO",
    image: "/projects/founder.png",
    position: "center 15%",
    zoom: 1.55,
    message:
      "AYORIX Digital Solutions was founded with a clear vision: to help businesses establish a strong and meaningful digital presence. As Founder and CEO, I focus on shaping the company's direction, understanding business needs and ensuring every solution reflects quality, creativity and purpose. My goal is to build a company that businesses can trust for thoughtful digital solutions and lasting value.",
  },
  {
    name: "Harshith",
    role: "Co-Founder",
    image: "/projects/cofounder.jpeg",
    position: "center 50%",
    zoom: 1.0,
    message:
      "As Co-Founder of AYORIX Digital Solutions, I focus on contributing to the company's growth and strengthening the way we approach digital solutions. I believe in thoughtful decision-making, maintaining high standards and creating solutions that address real business needs. My aim is to help build a reliable digital solutions company that delivers meaningful results.",
  },
];

export default function MeetFounder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="relative overflow-hidden bg-[#F1F2F7] text-[#17171D]"
    >
      <div className="mx-auto max-w-[1250px] px-6 py-20 sm:px-10 sm:py-24 lg:px-14 lg:py-28">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-14 sm:mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8063C2]">
              Leadership
            </span>
          </div>

          <h2
            id="founder-heading"
            className="text-[clamp(2.5rem,5vw,4.3rem)] font-light leading-[1.05] tracking-[-0.055em]"
          >
            People Behind{" "}
            <span className="text-[#8C6BCB]">AYORIX.</span>
          </h2>

          <p className="mt-5 max-w-xl text-[14px] leading-[1.9] text-[#686775] sm:text-[15px]">
            The leadership and vision shaping our approach to digital
            solutions.
          </p>
        </motion.div>

        {/* FOUNDER CARDS */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {founders.map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
              }}
              className="overflow-hidden rounded-[18px] border border-[#E2DFE9] bg-white shadow-[0_10px_35px_rgba(40,30,70,0.045)]"
            >
              {/* LIGHT GREY PHOTO SECTION */}
              <div className="flex min-h-[330px] items-center justify-center bg-[#EBEAF0] px-6 py-10 sm:min-h-[370px]">
                <div className="h-[255px] w-[255px] overflow-hidden rounded-full bg-[#DDDCE4] sm:h-[275px] sm:w-[275px]">
                  <img
                    src={person.image}
                    alt={`${person.name} - ${person.role}`}
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: person.position,
                      transform: `scale(${person.zoom})`,
                    }}
                  />
                </div>
              </div>

              {/* WHITE CONTENT SECTION */}
              <div className="bg-white px-7 py-8 sm:px-10 sm:py-10">

                {/* NAME AND DESIGNATION */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-[30px] font-light tracking-[-0.045em] text-[#24232B] sm:text-[35px]">
                      {person.name}
                    </h3>

                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#8C6BCB]">
                      {person.role}
                    </p>
                  </div>

                  <span className="h-px w-12 bg-[#B8A6DC]" />
                </div>

                {/* DIVIDER */}
                <div className="my-6 h-px w-full bg-[#EAE7EF]" />

                {/* MESSAGE */}
                <p className="text-[13px] leading-[2] text-[#656471] sm:text-[14px]">
                  {person.message}
                </p>

                {/* SIGNATURE */}
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-px w-7 bg-[#9B6CFF]" />
                  <span className="text-[11px] font-medium tracking-[0.06em] text-[#777582]">
                    {person.name}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 flex flex-col gap-5 border-t border-[#D9DAE3] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#777582]">
            Thoughtful solutions. Meaningful digital experiences.
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 border-b border-[#B8A6DC] pb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#292832] transition-colors hover:border-[#8C6BCB] hover:text-[#8C6BCB]"
          >
            Let’s build something meaningful
            <ArrowUpRight
              size={15}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>

      <div className="h-px w-full bg-[#D9DAE3]" />
    </section>
  );
}
