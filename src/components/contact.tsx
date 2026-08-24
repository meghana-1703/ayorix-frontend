"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 md:px-12 lg:px-16 lg:py-32 xl:px-20">

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">

          {/* LEFT — MAIN CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* LABEL */}
            <div className="mb-7 flex items-center gap-3 sm:mb-8">
              <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#9B6CFF]" />

              <span className="text-[9px] uppercase tracking-[0.2em] text-[#9B6CFF] sm:text-[10px]">
                Get In Touch
              </span>
            </div>

            {/* HEADING */}
            <h2
              id="contact-heading"
              className="
                max-w-[760px]
                text-[clamp(2.6rem,6vw,5rem)]
                font-light
                leading-[0.94]
                tracking-[-0.055em]
              "
            >
              Prefer to connect{" "}
              <span className="text-[#9B6CFF]">
                directly?
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-8
                max-w-[560px]
                text-[14px]
                font-light
                leading-[1.85]
                text-[#777777]
                sm:mt-9
                sm:text-[15px]
              "
            >
              You can reach me through email or message for any questions, ideas,
or details you’d like to discuss before getting started.
            </p>

            {/* CTA */}
             <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=hello.ayorix@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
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
                
                Send an email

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

          {/* RIGHT — CONTACT DETAILS */}
<motion.div
  initial={{ opacity: 0, x: 24 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="
    flex
    flex-col
    justify-end
    lg:pb-2
  "
>
  {/* EMAIL */}
  <a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=hello.ayorix@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
    className="
      group
      border-t
      border-white/[0.10]
      py-7
      transition-colors
      duration-500
      hover:border-[#9B6CFF]/[0.45]
      sm:py-8
    "
  >
    <div className="flex items-center justify-between gap-6">
      <div className="flex items-start gap-5">
        <Mail
          size={16}
          strokeWidth={1.15}
          className="
            mt-0.5
            text-[#9B6CFF]
            transition-transform
            duration-300
            group-hover:-translate-y-0.5
          "
        />

        <div>
          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.22em]
              text-[#555555]
              sm:text-[9px]
            "
          >
            Email
          </p>

          <p
            className="
              mt-2
              normal-case
              text-[13px]
              font-light
              tracking-[0.01em]
              text-[#A8A8A8]
              transition-colors
              duration-300
              group-hover:text-white
              sm:text-[14px]
            "
          >
            hello.ayorix@gmail.com
          </p>
        </div>
      </div>

      <ArrowUpRight
        size={15}
        strokeWidth={1.15}
        className="
          shrink-0
          text-[#4D4D4D]
          transition-all
          duration-300
          group-hover:-translate-y-1
          group-hover:translate-x-1
          group-hover:text-[#9B6CFF]
        "
      />
    </div>
  </a>

  {/* MESSAGE */}
  <a
    href="https://wa.me/917671881782"
    target="_blank"
    rel="noopener noreferrer"
    className="
      group
      border-t
      border-white/[0.10]
      py-7
      transition-colors
      duration-500
      hover:border-[#9B6CFF]/[0.45]
      sm:py-8
    "
  >
    <div className="flex items-center justify-between gap-6">
      <div className="flex items-start gap-5">
        <MessageCircle
          size={16}
          strokeWidth={1.15}
          className="
            mt-0.5
            text-[#9B6CFF]
            transition-transform
            duration-300
            group-hover:-translate-y-0.5
          "
        />

        <div>
          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.22em]
              text-[#555555]
              sm:text-[9px]
            "
          >
            Message
          </p>

          <p
            className="
              mt-2
              text-[13px]
              font-light
              tracking-[0.01em]
              text-[#A8A8A8]
              transition-colors
              duration-300
              group-hover:text-white
              sm:text-[14px]
            "
          >
            +91 7671881782
          </p>
        </div>
      </div>

      <ArrowUpRight
        size={15}
        strokeWidth={1.15}
        className="
          shrink-0
          text-[#4D4D4D]
          transition-all
          duration-300
          group-hover:-translate-y-1
          group-hover:translate-x-1
          group-hover:text-[#9B6CFF]
        "
      />
    </div>
  </a>

  {/* AVAILABILITY */}
  <div
    className="
      border-t
      border-white/[0.10]
      py-7
      sm:py-8
    "
  >
    <div className="flex items-start gap-5">
      <span
        className="
          mt-[5px]
          h-[5px]
          w-[5px]
          shrink-0
          rounded-full
          bg-[#9B6CFF]
          shadow-[0_0_12px_rgba(155,108,255,0.35)]
        "
      />

      <div>
        <p
          className="
            text-[8px]
            uppercase
            tracking-[0.22em]
            text-[#555555]
            sm:text-[9px]
          "
        >
          Availability
        </p>

        <p
          className="
            mt-2
            text-[13px]
            font-light
            tracking-[0.01em]
            text-[#777777]
            sm:text-[14px]
          "
        >
          Mon — Sat
          <span className="mx-2 text-[#3D3D3D]">·</span>
          10:00 AM — 7:00 PM
        </p>
      </div>
    </div>
  </div>

  {/* BRAND SIGNATURE */}
  <div
    className="
      border-t
      border-white/[0.10]
      pt-7
      sm:pt-8
    "
  >
    <p
      className="
        text-[9px]
        uppercase
        tracking-[0.22em]
        text-[#555555]
      "
    >
      AYORIX Digital Solutions
    </p>

    <p
      className="
        mt-2
        max-w-[280px]
        text-[11px]
        font-light
        leading-[1.7]
        text-[#454545]
        sm:text-[12px]
      "
    >
      Built on Values, Driven by Innovation.
    </p>
  </div>
</motion.div>
        </div>
      </div>

      {/* FULL WIDTH DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}