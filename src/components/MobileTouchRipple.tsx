"use client";

import { useEffect } from "react";

export default function MobileTouchRipple() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleTouch = (event: TouchEvent) => {
      const target = event.target as HTMLElement;

      const interactive = target.closest(
        "a, button"
      ) as HTMLElement | null;

      if (!interactive) return;

      const touch = event.touches[0];

      if (!touch) return;

      const ripple = document.createElement("span");

      const rect =
        interactive.getBoundingClientRect();

      const size = Math.max(
        rect.width,
        rect.height
      );

      ripple.style.position = "absolute";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${
        touch.clientX - rect.left - size / 2
      }px`;
      ripple.style.top = `${
        touch.clientY - rect.top - size / 2
      }px`;
      ripple.style.borderRadius = "9999px";
      ripple.style.pointerEvents = "none";
      ripple.style.background =
        "rgba(155,108,255,0.12)";
      ripple.style.transform = "scale(0)";
      ripple.style.opacity = "1";
      ripple.style.transition =
        "transform 550ms cubic-bezier(0.16,1,0.3,1), opacity 550ms ease";

      const computedPosition =
        window.getComputedStyle(
          interactive
        ).position;

      if (computedPosition === "static") {
        interactive.style.position =
          "relative";
      }

      interactive.style.overflow = "hidden";

      interactive.appendChild(ripple);

      requestAnimationFrame(() => {
        ripple.style.transform = "scale(1.8)";
        ripple.style.opacity = "0";
      });

      setTimeout(() => {
        ripple.remove();
      }, 600);
    };

    document.addEventListener(
      "touchstart",
      handleTouch,
      { passive: true }
    );

    return () => {
      document.removeEventListener(
        "touchstart",
        handleTouch
      );
    };
  }, []);

  return null;
}