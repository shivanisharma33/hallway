"use client";

import Image from "next/image";
import { useState } from "react";
import { ChartNoAxesColumnIncreasing, Plug } from "lucide-react";
import { PrimaryButton } from "@/components/ui/buttons";
import { cases } from "@/lib/content";

export function ResultBadges({ results }: { results: string[] }) {
  return (
    <ul className="flex flex-col items-start gap-4 land:gap-2.5">
      {results.map((r, i) => {
        const Icon = i === 0 ? Plug : ChartNoAxesColumnIncreasing;
        return (
          <li key={r} className="text-label inline-flex items-center gap-2 rounded-full border-[.8px] border-blue py-2.5 pr-5 pl-2.5 whitespace-nowrap text-snow land:py-2 land:pr-[15px]">
            <span className="flex size-[38.4px] items-center justify-center rounded-full bg-blue land:size-[30px]"><Icon className="size-[18px] mob:size-4" strokeWidth={2.4} /></span>{r}
          </li>
        );
      })}
    </ul>
  );
}

/** Three panels on desktop: clicking a narrow one expands it. Stacked cards below 992px. */
export function CaseStudies() {
  const [active, setActive] = useState(0);
  return (
    <section id="case-studies" className="scroll-mt-[140px] tab:scroll-mt-[100px] overflow-hidden pb-[var(--section)]">
      <div className="shell">
        <div className="flex gap-5 tab:flex-col">
          {cases.map((c, i) => {
            const on = i === active;
            return (
              <div key={c.slug} data-reveal className={`flex-none transition-[width] duration-500 ease-[cubic-bezier(.45,.05,.25,1)] tab:w-full! ${on ? "w-[66.1%]" : "w-[15.25%]"}`}>
                <article className="relative isolate flex h-[614px] overflow-hidden rounded-[20px] bg-card p-6 tab:h-auto land:flex-col land:gap-10 land:p-[15px] mob:gap-[30px]">
                  {!on && <button onClick={() => setActive(i)} aria-label={`Show case study: ${c.title}`} className="absolute inset-0 z-10 rounded-[20px] -outline-offset-4 tab:hidden" />}
                  <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl tab:min-h-[475px] tab:max-w-[350px] land:aspect-[939/675] land:min-h-0 land:max-w-none land:flex-none land:rounded-xl mob:rounded-[10px]">
                    <Image src={c.image} alt={c.alt} fill sizes="(max-width: 767px) 100vw, 368px" className="object-cover" style={{ objectPosition: c.position }} />
                  </div>
                  <div className={`overflow-hidden transition-[width,visibility] duration-500 ease-[cubic-bezier(.45,.05,.25,1)] tab:visible! tab:w-auto! tab:flex-1 ${on ? "visible w-[366px]" : "invisible w-0"}`}>
                    <div className="flex h-full w-[345px] flex-col justify-between pl-6 tab:w-auto tab:gap-20 tab:pl-5 land:gap-[30px] land:pl-0">
                      <ResultBadges results={c.results} />
                      <div>
                        <h3 className="text-h4 mb-6 text-snow land:mb-5">{c.title}</h3>
                        <p className="text-body mb-[var(--stack)] text-snow/60">{c.summary}</p>
                        <PrimaryButton href="/#contact">Start a project</PrimaryButton>
                      </div>
                    </div>
                  </div>
                  <span className="orb -top-[63px] -left-[72px] size-[324px]" /><span className="orb right-[319px] -bottom-[130px] size-[324px]" />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
