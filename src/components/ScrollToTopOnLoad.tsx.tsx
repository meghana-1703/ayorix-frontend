// src/components/ScrollToTopOnLoad.tsx
"use client";

import { useEffect } from "react";

export default function ScrollToTopOnLoad() {
  useEffect(() => {
    if (!window.location.hash) {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    return () => {
      window.history.scrollRestoration = "auto";
    };
  }, []);

  return null;
}