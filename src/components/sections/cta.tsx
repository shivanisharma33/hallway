"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SecondaryButton } from "@/components/ui/buttons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const corners = [
  { at: "top-0 right-0", angle: "230deg", x: -1, y: 1 },
  { at: "top-0 left-0", angle: "135deg", x: 1, y: 1 },
  { at: "bottom-0 left-0", angle: "45deg", x: 1, y: -1 },
  { at: "right-0 bottom-0", angle: "-45deg", x: -1, y: -1 },
];

/** Desktop: a pinned scene. The corners turn, spread out, then the message scales in. */
export function Cta() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
      const el = frame.current!;
      const dx = () => el.offsetWidth / 2 - 14;
      const dy = () => el.offsetHeight / 2 - 35;
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 40px", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } })
        .fromTo(el, { rotation: -90, scale: 0.5 }, { rotation: 0, scale: 1, duration: 0.5 }, 0)
        .fromTo("[data-corner]", { x: (i) => corners[i].x * dx(), y: (i) => corners[i].y * dy() }, { x: 0, y: 0, duration: 0.24 }, 0.46)
        .fromTo("[data-copy]", { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3 }, 0.6)
        .to({}, { duration: 0.1 });
    });
  }, { scope: root });

  return (
    <section ref={root} className="py-[var(--section)] desk:motion-safe:h-[250vh] tab:pb-0">
      <div className="sticky top-[max(100px,calc(50vh-260px))] tab:static">
        <div className="shell">
          <div className="relative isolate flex min-h-[520px] items-center py-[70px] tab:min-h-0 tab:py-20 land:py-[70px] mob:py-[60px]">
            <div ref={frame} className="absolute inset-0 -z-10">
              {corners.map((c) => (
                <span key={c.at} data-corner className={`absolute ${c.at} size-[85px] rounded-[10px] p-0.5 tab:size-20 land:size-[60px] mob:size-[52px]`} style={{ background: `linear-gradient(${c.angle},#4555fd,#8c96fe00 42%,#141414) #141414` }}>
                  <span className="block size-full rounded-[10px] bg-ink" />
                </span>
              ))}
            </div>
            <div data-copy className="mx-auto flex max-w-[751px] flex-col items-center gap-6 text-center">
              <h2 className="text-h2 text-snow">Ready to <span className="accent font-normal">scale?</span> Get your Custom <span className="accent font-normal">Digital Roadmap</span></h2>
              <p className="text-body max-w-[380px] text-snow/60">Monthly SEO, ads and social reports with real data and clear next steps</p>
              <SecondaryButton href="/#contact" className="mt-4">Get Started</SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
