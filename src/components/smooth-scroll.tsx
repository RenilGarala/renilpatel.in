"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
    useEffect(() => {
        // Initialize Lenis
        const lenis = new Lenis();

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return null;
}
