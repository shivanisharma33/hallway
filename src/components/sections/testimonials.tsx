"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { QuoteMark } from "@/components/ui/icons";
import { testimonials } from "@/lib/content";
import { SectionTitle } from "./section-title";

const COUNT = testimonials.length;
const SLIDE = { duration: 0.65, ease: [0.45, 0.05, 0.2, 1] } as const;

function Slide({ index, pos, current }: { index: number; pos: MotionValue<number>; current: boolean }) {
  const t = testimonials[index];
  // Each card keeps its own place on an endless loop, wrapping while off screen.
  const x = useTransform(pos, (p) => {
    const offset = (((index - p + 1.5) % COUNT) + COUNT) % COUNT - 1.5;
    return `calc(${offset * 100}% + ${offset * 20}px)`;
  });
  return (
    <motion.figure style={{ x }} aria-hidden={!current} className="relative isolate col-start-1 row-start-1 grid grid-cols-[1fr_1.397fr] items-center gap-[85px] overflow-hidden rounded-[20px] bg-card py-[30px] pr-[30px] pl-[70px] tab:gap-5 tab:px-5 land:grid-cols-1 land:content-between land:gap-[35px] land:px-[15px]">
      <div>
        <QuoteMark className="mb-[42px] w-[100px] tab:mb-[35px] tab:w-20 land:mb-[15px] mob:w-[60px]" />
        <blockquote className="text-h5 mb-[var(--stack)] text-mist">“{t.quote}”</blockquote>
        <figcaption><p className="text-[20px] leading-[1.5] font-semibold">{t.name}</p><p className="text-label mt-1 text-mist">{t.role}</p></figcaption>
      </div>
      <Image src={t.image} alt={`Portrait of ${t.name}`} width={1200} height={1014} sizes="(max-width: 767px) 100vw, 580px" draggable={false} className="aspect-[1440/1216] w-full rounded-2xl object-cover" />
      <span className="orb -bottom-[178px] -left-[104px] size-[381px]" /><span className="orb -top-20 right-[310px] size-[324px]" />
    </motion.figure>
  );
}

export function Testimonials() {
  const pos = useMotionValue(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.4 });
  const still = useReducedMotion();
  const active = ((step % COUNT) + COUNT) % COUNT;

  useEffect(() => { const run = animate(pos, step, still ? { duration: 0 } : SLIDE); return () => run.stop(); }, [pos, step, still]);
  useEffect(() => {
    if (paused || !visible || still) return;
    const id = setTimeout(() => setStep((s) => s + 1), 4000);
    return () => clearTimeout(id);
  }, [step, paused, visible, still]);

  return (
    <section id="testimonials" className="land:scroll-mt-6 overflow-hidden pt-[var(--section)]">
      <div className="shell">
        <SectionTitle text="A few words from the brands we have helped to grow online.">What our <span className="accent">Clients</span> say</SectionTitle>
        <div ref={root} data-reveal role="region" aria-roledescription="carousel" aria-label="Client testimonials" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <motion.div className="grid cursor-grab touch-pan-y select-none active:cursor-grabbing" onPanEnd={(_, i) => { if (Math.abs(i.offset.x) > 50) setStep((s) => s + (i.offset.x < 0 ? 1 : -1)); }}>
            {testimonials.map((t, i) => <Slide key={t.name} index={i} pos={pos} current={i === active} />)}
          </motion.div>
          <div className="mt-[calc(var(--head-gap)-10px)] grid grid-cols-4 gap-5 mob:gap-2">
            {testimonials.map((t, i) => (
              <button key={t.name} onClick={() => setStep((s) => s + (i - active))} aria-label={`Show testimonial from ${t.name}`} aria-current={i === active} className="py-2.5">
                <span className="relative block h-1.5 overflow-hidden rounded-full bg-dim">
                  <AnimatePresence initial={false}>{i === active && <motion.span className="absolute inset-0 rounded-full bg-blue" initial={{ x: "-101%" }} animate={{ x: 0 }} exit={{ x: "101%" }} transition={SLIDE} />}</AnimatePresence>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
