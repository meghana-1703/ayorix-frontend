"use client";

import { useEffect, useState } from "react";

export default function MobileTouchGlow() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches;

    if (!isTouchDevice) return;

    const handleTouch = (event: TouchEvent) => {
      const touch = event.touches[0];

      if (!touch) return;

      setPosition({
        x: touch.clientX,
        y: touch.clientY,
      });

      setVisible(true);
    };

    const handleTouchEnd = () => {
      setVisible(false);
    };

    window.addEventListener(
      "touchmove",
      handleTouch,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      handleTouch,
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      handleTouchEnd
    );

    return () => {
      window.removeEventListener(
        "touchmove",
        handleTouch
      );

      window.removeEventListener(
        "touchstart",
        handleTouch
      );

      window.removeEventListener(
        "touchend",
        handleTouchEnd
      );
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        fixed
        z-[9998]
        h-[180px]
        w-[180px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        opacity-70
        blur-[45px]
        transition-[left,top,opacity]
        duration-300
        ease-out
      "
      style={{
        left: position.x,
        top: position.y,
        background:
          "rgba(155,108,255,0.055)",
      }}
    />
  );
}