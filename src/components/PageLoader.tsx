
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [show, setShow] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    let finishTimer: number;
    let hideTimer: number;

    const finishLoading = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 1450 - elapsed);

      finishTimer = window.setTimeout(() => {
        setFadeOut(true);

        hideTimer = window.setTimeout(() => {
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
      window.clearTimeout(finishTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`
        fixed inset-0 z-[99999]
        flex items-center justify-center
        overflow-hidden
        bg-white
        px-6
        transition-opacity
        duration-[650ms]
        ease-[cubic-bezier(0.76,0,0.24,1)]
        ${fadeOut ? "pointer-events-none opacity-0" : "opacity-100"}
      `}
      role="status"
      aria-label="Loading AYORIX"
    >
      <div className="flex w-full max-w-[320px] flex-col items-center">

        {/* Original AYORIX Logo */}
        <div className="animate-[loaderLogo_1.2s_cubic-bezier(0.16,1,0.3,1)]">
          <Image
            src="/projects/ayorix-logo.jpeg"
            alt="AYORIX Digital Solutions"
            width={240}
            height={100}
            priority
            className="h-auto w-[170px] object-contain sm:w-[205px]"
          />
        </div>

        {/* Tagline */}
        <p
          className="
            mt-5
            text-center
            text-[9px]
            font-medium
            uppercase
            tracking-[0.18em]
            text-[#777780]
            animate-[loaderSmallText_1.1s_ease-out_0.2s_both]
            sm:text-[10px]
            sm:tracking-[0.22em]
          "
        >
          Built on Values. Driven by Innovation.
        </p>

        {/* Premium Loading Bar */}
        <div
          className="
            mt-9
            h-[2px]
            w-[110px]
            overflow-hidden
            rounded-full
            bg-[#EEEAF5]
            sm:mt-10
            sm:w-[135px]
          "
        >
          <div
            className="
              h-full
              w-full
              origin-left
              rounded-full
              bg-[#7950D8]
              animate-[loaderProgress_1.45s_cubic-bezier(0.16,1,0.3,1)]
            "
          />
        </div>

      </div>
    </div>
  );
}
