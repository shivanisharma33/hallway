"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { founderCards } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);
type Art = (typeof founderCards)[number]["art"];

/* Each scene is drawn in its finished state and animated from hidden. */
const scenes: Record<Art, { w: number; h: number; label: string; body: React.ReactNode; play: (tl: gsap.core.Timeline) => void }> = {
  wave: {
    w: 630, h: 253, label: "Rising traffic curve peaking above one hundred thousand views",
    body: (
      <>
        <defs>
          <linearGradient id="w-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4555fd" /><stop offset=".55" stopColor="#4555fd" /><stop offset="1" stopColor="#4555fd" stopOpacity="0" /></linearGradient>
          <linearGradient id="w-side" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#fff" stopOpacity=".3" /><stop offset=".25" stopColor="#fff" /><stop offset=".85" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity=".15" /></linearGradient>
          <linearGradient id="w-pin" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity=".1" /></linearGradient>
          <mask id="w-mask"><rect width="630" height="253" fill="url(#w-side)" /></mask>
          <clipPath id="w-clip"><rect data-a="wipe" width="630" height="253" /></clipPath>
        </defs>
        <ellipse data-a="glow" cx="430" cy="110" rx="190" ry="120" fill="#4555fd" opacity=".5" filter="url(#soft)" />
        <g clipPath="url(#w-clip)" mask="url(#w-mask)">
          <path d="M18 253C70 180 110 112 168 112c58 0 72 40 116 40 62 0 82-96 146-96 56 0 70 64 116 64 32 0 54-24 84-38v171z" fill="url(#w-fill)" />
        </g>
        <path data-a="line" pathLength="1" strokeDasharray="1" d="M60 190C96 130 120 80 168 80c58 0 72 46 116 46 62 0 82-112 146-112 56 0 80 74 126 74 24 0 44-12 62-26" fill="none" stroke="#4555fd" strokeWidth="1" opacity=".75" />
        <rect data-a="pin" x="429" y="56" width="2" height="197" fill="url(#w-pin)" />
        <g data-a="dot"><circle cx="430" cy="56" r="10" fill="#fff" opacity=".3" /><circle cx="430" cy="56" r="5.500" fill="#fff" /></g>
        <g data-a="tag"><rect x="336" y="27" width="86" height="21" rx="10.500" fill="#4555fd" /><text x="379" y="41.500" textAnchor="middle" fontSize="11.500" fill="#fff">100k+ views</text></g>
      </>
    ),
    play: (tl) => tl
      .from("[data-a=line]", { strokeDashoffset: 1, duration: 1.3, ease: "power2.inOut" }, 0)
      .from("[data-a=wipe]", { attr: { width: 0 }, duration: 1.4, ease: "power2.inOut" }, 0.15)
      .from("[data-a=glow]", { opacity: 0, duration: 1 }, 0.7)
      .from("[data-a=pin]", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.6, ease: "power2.out" }, 1.3)
      .from("[data-a=dot]", { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "power2.out" }, 1.75)
      .from("[data-a=tag]", { opacity: 0, x: 14, duration: 0.45, ease: "power2.out" }, 1.85),
  },
  platform: {
    w: 430, h: 250, label: "Campaign tools standing on one shared platform",
    body: (
      <>
        <defs>
          <linearGradient id="p-top" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3f4ee6" /><stop offset="1" stopColor="#20276f" /></linearGradient>
          <linearGradient id="p-side" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3f4ee0" stopOpacity=".85" /><stop offset="1" stopColor="#4555fd" stopOpacity="0" /></linearGradient>
        </defs>
        <ellipse data-a="glow" cx="215" cy="125" rx="150" ry="75" fill="#4555fd" opacity=".45" filter="url(#soft)" />
        <g data-a="base">
          <path d="M74 142 133 183H297L356 142V245H74z" fill="url(#p-side)" />
          <path d="M215 68 356 142 297 183H133L74 142z" fill="url(#p-top)" />
        </g>
        <g data-a="link" stroke="#8f99ff" strokeOpacity=".45"><path d="M215 72V112M137 98V118M293 98V118" /></g>
        {[[215, 52, "badge"], [215, 138, "ads"], [137, 138, "chat"], [293, 138, "horn"]].map(([x, y, k]) => (
          <g key={k} transform={`translate(${x} ${y})`}><g data-a="tile">
            <rect x="-23" y="-23" width="46" height="46" rx="6" fill="#5b69ff" fillOpacity=".16" />
            <ellipse cy="21" rx="17" ry="4" fill="#fff" opacity=".85" filter="url(#tiny)" />
            <g fill="#e4e7ff">
              {k === "badge" && <><path fillRule="evenodd" d="M0-13l4 2.500 5-.5 2 4.500 3.500 2.500L13.500 1 15 5.500l-4 3-2 4.500-5-.5L0 15l-4-2.500-5 .5-2-4.500-4-3L-13.500 1l-1-5 3.500-2.500 2-4.500 5 .5zM0-8a9 9 0 1 0 0 18A9 9 0 0 0 0-8z" /><path d="M-6-2-4.500 5h9L6-2 3 0 0-4-3 0z" /></>}
              {k === "ads" && <><rect x="-4.500" y="-14" width="9" height="28" rx="4.500" transform="rotate(-28)" /><circle cx="-9" cy="8" r="4.800" /></>}
              {k === "chat" && <><path d="M-13-2H1v11H-6l-4 4V9h-3z" /><circle cx="7" cy="-6" r="7" /><circle cx="-9" cy="-9" r="4.500" /><circle cx="8" cy="8" r="4.500" /></>}
              {k === "horn" && <g transform="rotate(-35)"><path d="M-6-5 9-12v24L-6 5zM-14-5h6V5h-6zM-11 7h5l2 7h-5z" /></g>}
            </g>
          </g></g>
        ))}
      </>
    ),
    play: (tl) => tl
      .from("[data-a=glow]", { opacity: 0, duration: 0.8 }, 0)
      .from("[data-a=base]", { opacity: 0, y: 26, duration: 0.8, ease: "power3.out" }, 0.2)
      .from("[data-a=link]", { opacity: 0, duration: 0.5 }, 0.9)
      .from("[data-a=tile]", { opacity: 0, y: -16, rotation: -10, transformOrigin: "50% 50%", duration: 0.6, ease: "power3.out", stagger: 0.28 }, 0.7),
  },
  bars: {
    w: 430, h: 244, label: "Bar chart with the leading industry highlighted",
    body: (
      <>
        <defs>
          <linearGradient id="b-fill" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3b48cf" /><stop offset="1" stopColor="#3b48cf" stopOpacity="0" /></linearGradient>
          <linearGradient id="b-top" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#5463ff" /><stop offset=".6" stopColor="#4555fd" /><stop offset="1" stopColor="#4555fd" stopOpacity=".15" /></linearGradient>
        </defs>
        <ellipse data-a="glow" cx="212" cy="140" rx="110" ry="100" fill="#4555fd" opacity=".45" filter="url(#soft)" />
        <path data-a="link" d="M40 54H390" stroke="#4555fd" strokeOpacity=".25" />
        {[[84, 138], [137, 109], [245, 121], [298, 100]].map(([x, y]) => <rect key={x} data-a="bar" x={x} y={y} width="41" height={250 - y} rx="7" fill="url(#b-fill)" />)}
        <rect data-a="lead" x="192" y="54" width="41" height="196" rx="7" fill="url(#b-top)" />
        <g data-a="dot"><circle cx="212.500" cy="54" r="10" fill="#aeb6ff" opacity=".35" /><circle cx="212.500" cy="54" r="5" fill="#e4e7ff" /></g>
      </>
    ),
    play: (tl) => tl
      .from("[data-a=glow]", { opacity: 0, duration: 0.8 }, 0)
      .from("[data-a=bar]", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8, ease: "power3.out", stagger: 0.14 }, 0.2)
      .from("[data-a=lead]", { scaleY: 0, transformOrigin: "50% 100%", duration: 1, ease: "power3.out" }, 0.8)
      .from("[data-a=link]", { opacity: 0, duration: 0.5 }, 1.4)
      .from("[data-a=dot]", { scale: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "power2.out" }, 1.6),
  },
  goals: {
    w: 630, h: 244, label: "Team goal tracker at sixty-seven percent",
    body: (
      <>
        <defs>
          <linearGradient id="g-a" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#262f8f" /><stop offset="1" stopColor="#171b45" stopOpacity=".2" /></linearGradient>
          <linearGradient id="g-b" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#2c37a6" /><stop offset="1" stopColor="#1a1f56" stopOpacity=".3" /></linearGradient>
          <linearGradient id="g-c" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4555fd" /><stop offset="1" stopColor="#232b86" /></linearGradient>
          <linearGradient id="g-d" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8a8ca3" /><stop offset="1" stopColor="#3a3b4b" /></linearGradient>
        </defs>
        <ellipse data-a="glow" cx="320" cy="150" rx="220" ry="85" fill="#4555fd" opacity=".4" filter="url(#soft)" />
        <rect data-a="panel" x="109" y="71" width="392" height="190" rx="12" fill="url(#g-a)" />
        <rect data-a="panel" x="126" y="147" width="359" height="110" rx="12" fill="url(#g-b)" />
        <g data-a="panel"><rect x="159" y="192" width="293" height="36" rx="18" fill="url(#g-d)" /><text x="402" y="214" textAnchor="middle" fontSize="11" fill="#141414" opacity=".6">Almost there!</text><rect data-a="fill" x="159" y="192" width="195" height="36" rx="18" fill="url(#g-c)" /></g>
        <g data-a="ring"><circle cx="462" cy="110" r="22" fill="none" stroke="#141a55" strokeWidth="3" /><circle data-a="arc" cx="462" cy="110" r="22" fill="none" stroke="#5a69ff" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="67 100" transform="rotate(-90 462 110)" /><text x="462" y="114" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff">67%</text></g>
        <g data-a="team">
          <rect x="76" y="47" width="265" height="60" rx="10" fill="#7d88ff" fillOpacity=".2" />
          {[1, 2, 3, 4].map((n) => <image key={n} href={`/images/mood-${n}.webp`} x={84 + (n - 1) * 51} y="56" width="46" height="46" />)}
          <rect x="288" y="56" width="46" height="46" rx="3" fill="#aab2ff" fillOpacity=".35" /><path d="M305 79h12M311 73v12" stroke="#fff" strokeWidth="1.800" />
        </g>
        <g data-a="tag"><g transform="rotate(-14 87 42)"><rect x="63" y="28" width="48" height="27" rx="13.500" fill="#4555fd" /><text x="87" y="47" textAnchor="middle" fontSize="15" fontWeight="500" fill="#fff">1st</text></g></g>
      </>
    ),
    play: (tl) => tl
      .from("[data-a=glow]", { opacity: 0, duration: 0.8 }, 0)
      .from("[data-a=panel]", { opacity: 0, y: 34, duration: 0.7, ease: "power3.out", stagger: 0.16 }, 0.1)
      .from("[data-a=fill]", { attr: { width: 36 }, duration: 1, ease: "power2.inOut" }, 0.8)
      .from("[data-a=team]", { opacity: 0, x: -26, duration: 0.7, ease: "power3.out" }, 0.9)
      .from("[data-a=ring]", { opacity: 0, duration: 0.4 }, 1)
      .from("[data-a=arc]", { attr: { "stroke-dasharray": "0 100" }, duration: 1, ease: "power2.out" }, 1)
      .from("[data-a=tag]", { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.4, ease: "power2.out" }, 1.5),
  },
};

export function FounderArt({ art }: { art: Art }) {
  const ref = useRef<SVGSVGElement>(null);
  const scene = scenes[art];
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { immediateRender: true }, repeat: -1, repeatDelay: 0.3, scrollTrigger: { trigger: ref.current, start: "top 95%", end: "bottom top", toggleActions: "play pause resume pause" } });
      scene.play(tl);
      tl.to("[data-a=stage]", { immediateRender: false, opacity: 0, duration: 0.6, ease: "power1.in" }, "+=2.6");
    });
  }, { scope: ref });

  return (
    <svg ref={ref} viewBox={`0 0 ${scene.w} ${scene.h}`} role="img" aria-label={scene.label} className="block w-full overflow-hidden rounded-[18px] border border-blue/25 bg-ink font-sans">
      <defs>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="38" /></filter>
        <filter id="tiny" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <g data-a="stage">{scene.body}</g>
    </svg>
  );
}
