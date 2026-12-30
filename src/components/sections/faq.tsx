"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SweptArrow } from "@/components/ui/icons";
import { faqs } from "@/lib/content";
import { SectionTitle } from "./section-title";

export function Faq() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <section id="faq" className="land:scroll-mt-6 pt-[var(--section)]">
      <div className="shell">
        <SectionTitle text="The things people ask us most before we start working together.">Frequently <span className="accent">asked</span> questions</SectionTitle>
        <div className="mx-auto flex max-w-[780px] flex-col gap-5">
          {faqs.map((f, i) => {
            const on = open && active === i;
            return (
              <div key={f.q} data-reveal>
                <div className={`rounded-[20px] border bg-card transition-colors duration-300 ${active === i ? "border-blue" : "border-card"}`}>
                  <h3>
                    <button id={`${id}-q${i}`} aria-expanded={on} aria-controls={`${id}-a${i}`} onClick={() => { setOpen(!on); setActive(i); }} className="text-h5 flex w-full items-center justify-between gap-5 rounded-[20px] p-[30px] text-left text-snow tab:px-[15px] land:items-start land:py-5">
                      {f.q}<SweptArrow className={`size-4 flex-none transition-transform duration-300 land:mt-1 ${on ? "rotate-45" : ""}`} />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="-mt-1.5 overflow-hidden land:mt-0">
                        <p className="text-body max-w-[675px] px-[30px] pb-[30px] text-snow tab:px-[15px] land:pb-5">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
