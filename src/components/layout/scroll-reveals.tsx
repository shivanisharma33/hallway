"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Raises every [data-reveal] element into place as it enters the viewport. */
export function ScrollReveals() {
  const pathname = usePathname();
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 94%",
        once: true,
        interval: 0.08,
        onEnter: (batch) => {
          // After a jump (anchor, back button) skipped items appear at once,
          // so they never delay what is on screen.
          const onScreen = batch.filter((el) => el.getBoundingClientRect().bottom > 0);
          const skipped = batch.filter((el) => !onScreen.includes(el));
          if (skipped.length) gsap.set(skipped, { opacity: 1 });
          if (!onScreen.length) return;
          gsap.fromTo(onScreen, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, ease: "power3.out", stagger: 0.12, overwrite: true, clearProps: "transform" });
        },
      });
      // Late font and image layout can move trigger points.
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
        // Smooth menu scrolling starts only now: a refresh would cancel the
        // browser's own scroll to a link such as /#plans on first load.
        document.documentElement.classList.add("scroll-smooth");
      });
    });
  }, { dependencies: [pathname], revertOnUpdate: true });
  return null;
}
