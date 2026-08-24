"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [show, setShow] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const startTime = Date.now();

    const finishLoading = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 1450 - elapsed);

      window.setTimeout(() => {
        setFadeOut(true);

        window.setTimeout(() => {
  setShow(false);

  window.dispatchEvent(
    new Event("ayorix-loader-finished")
  );
}, 650);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading);
    }

    return () => {
      window.removeEventListener("load", finishLoading);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`
        fixed inset-0 z-[99999]
        flex items-center justify-center
        overflow-hidden
        bg-[#050505]
        px-6
        transition-all
        duration-[650ms]
        ease-[cubic-bezier(0.76,0,0.24,1)]
        ${fadeOut ? "pointer-events-none opacity-0" : "opacity-100"}
      `}
      role="status"
      aria-label="Loading AYORIX"
    >
      {/* Ambient Glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[220px]
          w-[220px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#9B6CFF]/[0.035]
          blur-[90px]
          sm:h-[320px]
          sm:w-[320px]
          sm:blur-[110px]
          animate-[loaderAmbient_3s_ease-in-out_infinite]
        "
      />

      {/* Top Label */}
      <div
        className="
          absolute
          left-5
          top-5
          text-[6px]
          font-light
          uppercase
          tracking-[0.28em]
          text-white/20
          animate-[loaderSmallText_1s_ease-out_0.4s_both]
          sm:left-10
          sm:top-10
          sm:text-[7px]
          sm:tracking-[0.3em]
        "
      >
        AYORIX / 2026
      </div>

      {/* Main Content */}
      <div className="relative flex w-full max-w-[420px] flex-col items-center text-center">

        {/* Logo */}
        <div
          className="
            animate-[loaderLogo_1.2s_cubic-bezier(0.16,1,0.3,1)]
          "
        >
          <Image
            src="/projects/ayorix-logo.svg"
            alt="AYORIX"
            width={170}
            height={52}
            priority
            className="
              h-auto
              w-[105px]
              max-w-full
              sm:w-[145px]
            "
          />
        </div>

        {/* Brand Name */}
        <h1
          className="
            mt-6
            text-[26px]
            font-medium
            leading-none
            tracking-[-0.055em]
            text-white
            animate-[loaderBrand_1.1s_cubic-bezier(0.16,1,0.3,1)_0.15s_both]
            sm:mt-7
            sm:text-[34px]
          "
        >
          AYORIX
        </h1>

        {/* Digital Solutions */}
        <p
          className="
            mt-2
            text-[7px]
            font-light
            uppercase
            tracking-[0.3em]
            text-[#9B6CFF]
            animate-[loaderSmallText_1.1s_ease-out_0.4s_both]
            sm:mt-1.5
            sm:text-[10px]
            sm:tracking-[0.38em]
          "
        >
          Digital Solutions
        </p>

        {/* Divider */}
        <div
          className="
            mt-7
            h-px
            w-[55px]
            origin-center
            bg-white/[0.12]
            animate-[loaderLine_1.1s_cubic-bezier(0.16,1,0.3,1)_0.55s_both]
            sm:mt-8
            sm:w-[70px]
          "
        />

        {/* Tagline */}
        <p
          className="
            mt-4
            max-w-[250px]
            text-[7px]
            font-light
            uppercase
            leading-[1.9]
            tracking-[0.17em]
            text-white/35
            animate-[loaderSmallText_1.2s_ease-out_0.65s_both]
            sm:mt-5
            sm:max-w-none
            sm:text-[8px]
            sm:tracking-[0.22em]
          "
        >
          Built on Values. Driven by Innovation.
        </p>

        {/* Loading Line */}
        <div
          className="
            mt-8
            h-px
            w-[95px]
            overflow-hidden
            bg-white/[0.07]
            sm:mt-9
            sm:w-[120px]
          "
        >
          <div
            className="
              h-full
              w-full
              origin-left
              bg-[#9B6CFF]
              animate-[loaderProgress_1.45s_cubic-bezier(0.16,1,0.3,1)]
            "
          />
        </div>
      </div>

      {/* Bottom Label */}
      <div
        className="
          absolute
          bottom-5
          left-1/2
          -translate-x-1/2
          whitespace-nowrap
          text-[6px]
          font-light
          uppercase
          tracking-[0.25em]
          text-white/15
          animate-[loaderSmallText_1.2s_ease-out_0.8s_both]
          sm:bottom-10
          sm:text-[7px]
          sm:tracking-[0.3em]
        "
      >
        Premium Digital Experiences
      </div>
    </div>
  );
}