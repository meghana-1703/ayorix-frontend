
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const exploreLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const serviceLinks = [
  { label: "Website Development", href: "#services" },
  { label: "Business & Corporate Websites", href: "#services" },
  { label: "Portfolio Websites", href: "#services" },
  { label: "Custom Web Applications", href: "#services" },
  { label: "UI/UX Design", href: "#services" },
  { label: "SEO & Optimization", href: "#services" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ayorixdigitals/",
    className: "text-[#0A66C2] hover:bg-[#EAF3FC] hover:border-[#0A66C2]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 20.452h3.558V9H3.56v11.452z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ayorix_digital_solutions/",
    className: "text-[#D62976] hover:bg-[#FCEEF5] hover:border-[#D62976]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient
            id="instagram-gradient"
            x1="3"
            y1="21"
            x2="21"
            y2="3"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FEDA75" />
            <stop offset="30%" stopColor="#FA7E1E" />
            <stop offset="60%" stopColor="#D62976" />
            <stop offset="85%" stopColor="#962FBF" />
            <stop offset="100%" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>

        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5.5"
          stroke="url(#instagram-gradient)"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="url(#instagram-gradient)"
          strokeWidth="2"
        />
        <circle
          cx="17.5"
          cy="6.7"
          r="1.2"
          fill="#D62976"
        />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/AYORIX-Digital-Solutions",
    className: "text-[#181717] hover:bg-[#EEEEEE] hover:border-[#181717]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="#181717" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.304-5.467-1.334-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.295-1.552 3.3-1.23 3.3-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.922.435.375.825 1.102.825 2.222 0 1.605-.015 2.898-.015 3.293 0 .315.21.69.825.57A12.005 12.005 0 0 0 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <motion.div variants={itemVariants}>
      <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7950D8]">
        {title}
      </h3>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="group relative inline-flex text-[12px] text-[#777780] transition-colors duration-300 hover:text-[#7950D8] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#7950D8] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer
      aria-label="AYORIX Digital Solutions website footer"
      className="bg-white text-[#17171D]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">

        {/* MAIN FOOTER */}
        <motion.div
          className="grid grid-cols-2 gap-x-7 gap-y-8 py-8 sm:gap-x-12 sm:py-10 md:grid-cols-[1.35fr_0.9fr_1.2fr_0.8fr] md:gap-8 lg:gap-14 lg:py-12"
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >

          {/* BRAND */}
          <motion.div
            className="col-span-2 md:col-span-1"
            variants={itemVariants}
          >
            <a
              href="#home"
              aria-label="AYORIX Digital Solutions - Home"
              className="mb-3 inline-flex"
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.045 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Image
                  src="/projects/ayorix-logo.jpeg"
                  alt="AYORIX Digital Solutions logo"
                  width={150}
                  height={55}
                  className="h-auto w-[140px] object-contain sm:w-[155px]"
                />
              </motion.div>
            </a>

            <p className="max-w-[260px] text-[12px] leading-[1.8] text-[#777780]">
              AYORIX Digital Solutions is an MSME-registered digital
              solutions company providing professional website
              development, custom web applications, UI/UX design
              and SEO services to businesses.
            </p>

            <p className="mt-3 text-[10px] font-medium tracking-[0.04em] text-[#7950D8]">
              Built on Values. Driven by Innovation.
            </p>
          </motion.div>

          {/* EXPLORE */}
          <FooterColumn title="Explore" links={exploreLinks} />

          {/* SERVICES */}
          <FooterColumn title="Services" links={serviceLinks} />

          {/* SOCIAL */}
          <motion.div
            className="col-span-2 md:col-span-1"
            variants={itemVariants}
          >
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7950D8]">
              Connect With Us
            </h3>

            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AYORIX Digital Solutions on ${social.label}`}
                  title={social.label}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -4,
                          scale: 1.08,
                        }
                  }
                  whileTap={
                    shouldReduceMotion ? undefined : { scale: 0.94 }
                  }
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#E9E9EF] transition-colors duration-300 ${social.className}`}
                >
                  <span className="h-4 w-4">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* COPYRIGHT */}
        <div className="border-t border-[#EAEAF0] pt-5 pb-24 md:pb-6">
          <p className="text-center text-[10px] leading-relaxed tracking-[0.02em] text-[#85858E] sm:text-[11px]">
            © {new Date().getFullYear()} AYORIX Digital Solutions.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
