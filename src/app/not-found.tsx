"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-6 text-white">

      {/* Ambient Glow */}
      <div
        className="
          pointer-events-none
          absolute left-1/2 top-1/2
          h-[360px] w-[360px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[#9B6CFF]/[0.035]
          blur-[120px]
        "
      />

      {/* Top Brand */}
      <div className="absolute left-6 top-6 sm:left-10 sm:top-10">
        <Link
          href="/"
          className="
            text-[13px]
            font-medium
            tracking-[-0.03em]
            text-white/80
            transition-colors
            duration-300
            hover:text-white
          "
        >
          AYORIX
        </Link>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex max-w-[560px] flex-col items-center text-center">

        {/* 404 */}
        <span
          className="
            text-[92px]
            font-light
            leading-none
            tracking-[-0.08em]
            text-white/[0.08]
            sm:text-[130px]
          "
        >
          404
        </span>

        {/* Heading */}
        <h1
          className="
            mt-2
            text-[28px]
            font-medium
            tracking-[-0.04em]
            text-white
            sm:text-[36px]
          "
        >
          Page not found
        </h1>

        {/* Description */}
        <p
          className="
            mt-4
            max-w-[390px]
            text-[13px]
            font-light
            leading-7
            text-white/40
            sm:text-[14px]
          "
        >
          The page you're looking for doesn't exist or may have
          moved somewhere else.
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="
            group
            mt-9
            inline-flex
            items-center
            gap-3
            border
            border-white/[0.12]
            px-5
            py-3
            text-[10px]
            font-medium
            uppercase
            tracking-[0.18em]
            text-white/70
            transition-all
            duration-300
            hover:border-[#9B6CFF]/50
            hover:text-white
          "
        >
          <ArrowLeft
            size={13}
            strokeWidth={1.4}
            className="
              transition-transform
              duration-300
              group-hover:-translate-x-1
            "
          />

          Back to AYORIX

          <ArrowUpRight
            size={11}
            strokeWidth={1.3}
            className="
              text-white/30
              transition-all
              duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:text-[#9B6CFF]
            "
          />
        </Link>
      </div>

      {/* Bottom Label */}
      <div
        className="
          absolute
          bottom-6
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          text-[7px]
          font-light
          uppercase
          tracking-[0.28em]
          text-white/15
          sm:bottom-10
        "
      >
        Built on Values. Driven by Innovation.
      </div>

    </main>
  );
}