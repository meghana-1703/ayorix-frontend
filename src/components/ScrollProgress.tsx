"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (documentHeight <= 0) {
        setProgress(0);
        return;
      }

      const percentage = (scrollTop / documentHeight) * 100;
      setProgress(Math.min(100, Math.max(0, percentage)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      className="
        pointer-events-none
        fixed
        right-0
        top-0
        z-[9999]
        h-screen
        w-[2px]
      "
      aria-hidden="true"
    >
      <div
        className="
          absolute
          right-0
          top-0
          w-[2px]
          bg-[#9B6CFF]
          shadow-[0_0_12px_rgba(155,108,255,0.35)]
          transition-[height]
          duration-150
          ease-out
        "
        style={{
          height: `${progress}%`,
        }}
      />
    </div>
  );
}