"use client";

import { Check } from "lucide-react";
import { TertiaryButton } from "@/components/ui/buttons";
import { choosePlan } from "./contact-form";
import { plans } from "@/lib/content";

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="flex flex-col gap-[18px]">
      {features.map((f) => <li key={f} className="text-md flex items-center gap-2.5 text-snow"><span className="flex size-5 flex-none items-center justify-center rounded-full bg-blue"><Check className="size-3" strokeWidth={3} /></span>{f}</li>)}
    </ul>
  );
}

function PlanCard({ plan }: { plan: (typeof plans)[number] }) {
  return (
    <div className={`flex h-full flex-col rounded-[20px] border border-rich bg-rich px-6 pt-6 pb-5 transition-colors duration-[400ms] hover:border-blue ${plan.popular ? "mob:px-2.5" : "shadow-[0_4px_20px_#141414]"}`}>
      <h3 className="text-h4 text-snow">{plan.name}</h3>
      <div className="my-7 h-px bg-snow/10 land:my-6" />
      <FeatureList features={plan.features} />
      <div className="mt-auto pt-10"><TertiaryButton href="/#contact" onClick={() => choosePlan(`${plan.name} plan`)} accent={plan.popular}>Get started</TertiaryButton></div>
    </div>
  );
}

export function Plans() {
  return (
    <section id="plans" className="scroll-mt-[140px] tab:scroll-mt-[100px]">
      <div className="shell">
        <h2 data-reveal className="text-h3 mx-auto mb-[var(--head-gap)] max-w-[375px] text-center text-snow">Choose a <span className="accent">plan</span> that <span className="accent">works</span> for you</h2>
        <div className="grid grid-cols-3 items-end gap-7 pb-2.5 tab:grid-cols-2 tab:items-stretch land:grid-cols-1 land:gap-[30px]">
          {plans.map((p) => p.popular ? (
            <div key={p.slug} data-reveal className="-mb-2 tab:mb-0">
              <div className="flex h-full flex-col rounded-[20px] bg-blue px-[9px] pt-4 pb-[8.5px] shadow-[0_4px_60px_#0d59ef0f]">
                <p className="mb-[15px] text-center text-[20px] leading-[1.5] font-semibold">MOST POPULAR</p>
                <div className="flex-1"><PlanCard plan={p} /></div>
              </div>
            </div>
          ) : <div key={p.slug} data-reveal><PlanCard plan={p} /></div>)}
        </div>
      </div>
    </section>
  );
}
