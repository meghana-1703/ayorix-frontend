"use client";

import { useEffect } from "react";

export default function MagneticElements() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        "a, button"
      )
    );

    const cleanups: (() => void)[] = [];

    elements.forEach((element) => {
      // Don't affect AIRA controls or elements explicitly excluded
      if (
        element.closest("[data-magnetic-ignore]") ||
        element.closest("#aira")
      ) {
        return;
      }

      const handleMove = (event: MouseEvent) => {
        const rect = element.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = event.clientX - centerX;
        const distanceY = event.clientY - centerY;

        const maxDistance = 90;

        const distance = Math.sqrt(
          distanceX * distanceX +
            distanceY * distanceY
        );

        if (distance > maxDistance) {
          element.style.transform = "translate3d(0, 0, 0)";
          return;
        }

        const strength = 0.12;

        element.style.transform = `
          translate3d(
            ${distanceX * strength}px,
            ${distanceY * strength}px,
            0
          )
        `;
      };

      const handleLeave = () => {
        element.style.transform =
          "translate3d(0, 0, 0)";
      };

      element.style.transition =
        "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)";

      element.addEventListener(
        "mousemove",
        handleMove
      );

      element.addEventListener(
        "mouseleave",
        handleLeave
      );

      cleanups.push(() => {
        element.removeEventListener(
          "mousemove",
          handleMove
        );

        element.removeEventListener(
          "mouseleave",
          handleLeave
        );

        element.style.transform = "";
        element.style.transition = "";
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}