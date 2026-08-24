"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "AIRA", href: "#aira" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ayorixdigitals/",
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.68H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ayorix_digital_solutions/?hl=en",
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle
          cx="17.4"
          cy="6.6"
          r="0.9"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/AYORIX-Digital-Solutions",
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.45 11.45 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white">
      {/* FOOTER CONTENT */}
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 sm:py-16 md:px-12 lg:px-16 lg:py-18 xl:px-20">
        <div
          className="
            grid
            grid-cols-1
            gap-10
            md:grid-cols-[1.2fr_0.8fr]
            lg:grid-cols-[1.2fr_1fr_0.6fr]
            lg:gap-16
          "
        >
          {/* BRAND */}
          <div className="flex flex-col items-start text-left">
            {/* LOGO */}
            <a
              href="#home"
              aria-label="AYORIX Home"
              className="inline-flex -translate-x-[4px] sm:-translate-x-[6px]"
            >
              <Image
                src="/projects/ayorix-logo.svg"
                alt="AYORIX Logo"
                width={140}
                height={38}
                className="-ml-[16px] h-auto w-[115px] object-contain sm:-ml-[6px] sm:w-[125px]"
              />
            </a>

            {/* BRAND NAME */}
            <p
              className="
                mt-2
                text-[22px]
                font-medium
                tracking-[-0.045em]
                text-white
                sm:text-[24px]
              "
            >
              AYORIX
            </p>

            {/* TAGLINE */}
            <p
              className="
                mt-0.5
                text-[9px]
                font-light
                uppercase
                leading-[1.5]
                tracking-[0.16em]
                text-white/35
                sm:text-[10px]
              "
            >
              Built on Values. Driven by Innovation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents"></div>

          {/* NAVIGATION */}
          <div>
            <p
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.22em]
                text-[#555555]
                sm:text-[11px]
              "
            >
              Navigate
            </p>

            <nav className="mt-4 flex flex-col items-start gap-3">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="
                    group
                    relative
                    inline-flex
                    items-center
                    text-[14px]
                    font-light
                    tracking-[0.01em]
                    text-[#707070]
                    transition-all
                    duration-300
                    hover:translate-x-[2px]
                    hover:text-white
                    sm:text-[16px]
                  "
                >
                  {item.label}

                  <span
                    className="
                      absolute
                      -bottom-0.5
                      left-0
                      h-px
                      w-0
                      bg-[#9B6CFF]
                      transition-all
                      duration-300
                      group-hover:w-full
                    "
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* SOCIAL */}
          <div>
            <p
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.22em]
                text-[#555555]
                sm:text-[11px]
              "
            >
              Connect
            </p>

            <div className="mt-4 flex flex-col items-start gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-2.5
                    text-[14px]
                    font-light
                    tracking-[0.01em]
                    text-[#707070]
                    transition-all
                    duration-300
                    hover:translate-x-[2px]
                    hover:text-white
                    sm:text-[16px]
                  "
                >
                  <span
                    className="
                      text-[#555555]
                      transition-all
                      duration-300
                      group-hover:text-[#9B6CFF]
                    "
                  >
                    {social.icon}
                  </span>

                  <span>{social.label}</span>

                  <ArrowUpRight
                    size={11}
                    strokeWidth={1.2}
                    className="
                      ml-0.5
                      text-[#444444]
                      transition-all
                      duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      group-hover:text-[#9B6CFF]
                    "
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mt-10 sm:mt-12">
          <p
            className="
              text-[8px]
              font-light
              uppercase
              tracking-[0.18em]
              text-[#444444]
              sm:text-[9px]
            "
          >
            © 2026 AYORIX Digital Solutions
          </p>
        </div>
      </div>

      {/* FULL-WIDTH BOTTOM DIVIDER */}
      <div className="h-px w-full bg-white/[0.12]" />
    </footer>
  );
}