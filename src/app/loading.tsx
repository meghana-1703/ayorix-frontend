
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Loading() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 750);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        overflow-hidden
        bg-[#050505]
        text-white
        animate-[airaLoaderFadeIn_0.35s_ease-out]
      "
      role="status"
      aria-label="Loading AYORIX"
    >
      {/* SUBTLE AMBIENT LIGHT */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[280px]
          w-[280px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#9B6CFF]/[0.035]
          blur-[100px]
        "
      />

      {/* CONTENT */}
      <div className="relative flex flex-col items-center">

        {/* LOGO */}
        <div
          className="
            relative
            flex
            items-center
            justify-center
            animate-[airaLogoReveal_0.8s_cubic-bezier(0.16,1,0.3,1)]
          "
        >
          <Image
            src="/projects/ayorix-logo.svg"
            alt="AYORIX"
            width={150}
            height={45}
            priority
            className="
              h-auto
              w-[118px]
              object-contain
              sm:w-[135px]
            "
          />
        </div>

        {/* LABEL */}
        <p
          className="
            mt-6
            text-[8px]
            font-light
            uppercase
            tracking-[0.28em]
            text-[#555]
            animate-[airaLoaderText_0.9s_ease-out]
          "
        >
          Digital experiences, thoughtfully built
        </p>

        {/* PROGRESS */}
        <div className="mt-8 h-px w-[110px] overflow-hidden bg-white/[0.08]">
          <div
            className="
              h-full
              w-full
              origin-left
              bg-[#9B6CFF]
              animate-[airaLoaderProgress_0.7s_cubic-bezier(0.16,1,0.3,1)]
            "
          />
        </div>

        {/* MICRO LABEL */}
        <span
          className="
            mt-3
            text-[7px]
            uppercase
            tracking-[0.22em]
            text-[#333]
          "
        >
          AYORIX
        </span>
      </div>
    </div>
  );
}
