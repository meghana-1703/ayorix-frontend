
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  Clock3,
} from "lucide-react";

const whatsappMessage =
  "Hello AYORIX Digital Solutions! I'm interested in your services and would like to discuss a project. Please share more details.";

const whatsappLink = `https://wa.me/919346260962?text=${encodeURIComponent(
  whatsappMessage
)}`;

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 md:px-12 lg:px-16 lg:py-28 xl:px-20">

        {/* TOP LABEL */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between border-b border-white/[0.12] pb-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-[#9B6CFF]" />
            <span className="text-[9px] uppercase tracking-[0.22em] text-[#A78BFA] sm:text-[10px]">
              Get In Touch
            </span>
          </div>

          <span className="text-[9px] uppercase tracking-[0.16em] text-[#55555D]">
            AYORIX Digital Solutions
          </span>
        </motion.div>

        {/* MAIN EDITORIAL CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="mx-auto max-w-[900px] py-10 text-center sm:py-14 lg:py-18"
        >
          <h2
            id="contact-heading"
            className="
              mx-auto
              max-w-[850px]
              text-[clamp(2rem,4.5vw,4.4rem)]
              font-light
              leading-[1.12]
              tracking-[-0.055em]
            "
          >
            <span className="block">
              Your next big idea
            </span>

            <span className="mt-1 block">
              deserves a{" "}
              <span className="text-[#9B6CFF]">
                digital presence.
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-[540px] text-[13px] font-light leading-[1.9] text-[#85858D] sm:mt-8 sm:text-[14px]">
            Looking for professional website development, a business
            website, custom web application or UI/UX design? AYORIX
            Digital Solutions helps businesses build a strong online
            presence through thoughtful design and reliable digital
            development. Tell us about your project and let's find
            the right way forward.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group mt-8 inline-flex items-center gap-4
              bg-[#9B6CFF] px-6 py-3.5
              text-[9px] uppercase tracking-[0.14em]
              text-white transition-all duration-300
              hover:bg-[#8756ED]
              sm:mt-9 sm:px-7 sm:py-4 sm:text-[10px]
            "
          >
            Start a Conversation

            <ArrowUpRight
              size={15}
              strokeWidth={1.4}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>

        {/* CONTACT INFORMATION STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="
            grid grid-cols-1
            border-y border-white/[0.14]
            md:grid-cols-3
          "
        >

          {/* EMAIL */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@ayorix.in"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center justify-between gap-4
              py-6 transition-colors duration-300
              hover:bg-white/[0.025]
              sm:py-7
              md:py-8 md:pr-6 lg:pr-9
            "
          >
            <div className="flex min-w-0 items-center gap-4">
              <Mail
                size={18}
                strokeWidth={1.3}
                className="shrink-0 text-[#9B6CFF]"
              />

              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#66666F]">
                  Email Us
                </p>

                <p className="mt-2 break-all text-[13px] font-light text-[#E5E5E9] sm:text-[14px]">
                  hello@ayorix.in
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={16}
              className="shrink-0 text-[#66666F] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#9B6CFF]"
            />
          </a>

          {/* PHONE */}
          <a
            href="tel:+919346260962"
            className="
              group flex items-center justify-between gap-4
              border-y border-white/[0.12] py-6
              transition-colors duration-300
              hover:bg-white/[0.025]
              sm:py-7
              md:border-x md:border-y-0 md:px-6
              md:py-8 lg:px-9
            "
          >
            <div className="flex min-w-0 items-center gap-4">
              <Phone
                size={18}
                strokeWidth={1.3}
                className="shrink-0 text-[#9B6CFF]"
              />

              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#66666F]">
                  Call Us
                </p>

                <p className="mt-2 text-[13px] font-light text-[#E5E5E9] sm:text-[14px]">
                  +91 9346260962
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={16}
              className="shrink-0 text-[#66666F] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#9B6CFF]"
            />
          </a>

          {/* WHATSAPP */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center justify-between gap-4
              py-6 transition-colors duration-300
              hover:bg-white/[0.025]
              sm:py-7
              md:py-8 md:pl-6 lg:pl-9
            "
          >
            <div className="flex min-w-0 items-center gap-4">
              <MessageCircle
                size={18}
                strokeWidth={1.3}
                className="shrink-0 text-[#9B6CFF]"
              />

              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#66666F]">
                  WhatsApp
                </p>

                <p className="mt-2 text-[13px] font-light text-[#E5E5E9] sm:text-[14px]">
                  Send an Enquiry
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={16}
              className="shrink-0 text-[#66666F] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#9B6CFF]"
            />
          </a>
        </motion.div>

        {/* AVAILABILITY */}
        <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Clock3
              size={14}
              strokeWidth={1.3}
              className="text-[#9B6CFF]"
            />

            <p className="text-[10px] font-light tracking-[0.04em] text-[#777780]">
              Monday – Saturday
              <span className="mx-2 text-[#44444C]">/</span>
              10:00 AM – 7:00 PM
            </p>
          </div>

          <p className="text-[10px] font-light tracking-[0.04em] text-[#55555D]">
            Good ideas begin with a conversation.
          </p>
        </div>
      </div>

      {/* SECTION DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </section>
  );
}
