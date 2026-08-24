"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`
        fixed
        bottom-6
        right-6
        z-[9998]
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-[5px]
        border
        border-white/[0.10]
        bg-[#090909]/95
        text-[#777]
        backdrop-blur-sm
        transition-all
        duration-300
        hover:border-[#9B6CFF]/60
        hover:bg-[#9B6CFF]/[0.08]
        hover:text-[#BFA7FF]
        active:scale-95
        sm:bottom-8
        sm:right-8
        ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }
      `}
    >
      <ArrowUp
        size={15}
        strokeWidth={1.25}
        className="transition-transform duration-300 group-hover:-translate-y-0.5"
      />
    </button>
  );
}