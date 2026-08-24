"use client";

import { ArrowUpRight } from "lucide-react";

export default function MobileBottomCTA() {
  const handleClick = () => {
  const aira = document.getElementById("aira");

  if (aira) {
    aira.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:hidden">
      <button
        type="button"
        onClick={handleClick}
        className="
          pointer-events-auto
          group
          flex
          items-center
          gap-3
          rounded-full
          border
          border-white/[0.12]
          bg-[#080808]/95
          px-5
          py-3
          text-[10px]
          uppercase
          tracking-[0.16em]
          text-[#BDBDBD]
          shadow-[0_15px_45px_rgba(0,0,0,0.45)]
          backdrop-blur-md
          transition-all
          duration-300
          active:scale-95
          active:border-[#9B6CFF]/50
        "
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#9B6CFF]" />

        <span>Let's Talk</span>

        <ArrowUpRight
          size={13}
          strokeWidth={1.3}
          className="
            text-[#777]
            transition-transform
            duration-300
            group-active:translate-x-0.5
            group-active:-translate-y-0.5
          "
        />
      </button>
    </div>
  );
}