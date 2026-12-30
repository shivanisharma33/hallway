"use client";

import { useEffect, useRef } from "react";
import { TertiaryButton } from "@/components/ui/buttons";
import { useForm } from "@/components/ui/use-form";

const input = "text-body mt-2 w-full rounded-2xl border border-white/15 bg-ink px-5 py-4 text-snow outline-none transition-colors placeholder:text-snow/40 focus:border-blue";

const PLAN_EVENT = "choose-plan";
const planLine = /^I'm interested in: .*\n?/;

/** Tells the contact form which plan was picked. */
export const choosePlan = (plan: string) => window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: plan }));

export function ContactForm() {
  const { status, message, onSubmit } = useForm("contact", "Thank you! We'll reply within two working days.");
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    // Keeps anything already typed and swaps only the plan line.
    const onPlan = (e: Event) => { if (box.current) box.current.value = `I'm interested in: ${(e as CustomEvent<string>).detail}\n${box.current.value.replace(planLine, "")}`; };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-2 gap-5 mob:grid-cols-1">
      <label className="text-label text-mist">Name<input name="name" required autoComplete="name" placeholder="Your name" className={input} /></label>
      <label className="text-label text-mist">Work email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={input} /></label>
      <label className="text-label col-span-full text-mist">How can we help?<textarea ref={box} name="message" required rows={6} placeholder="Tell us about your website, channels and goals" className={`${input} resize-y`} /></label>
      <div className="col-span-full"><TertiaryButton type="submit" accent disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</TertiaryButton></div>
      <p role="status" className="text-label col-span-full text-center text-snow empty:hidden">{message}</p>
    </form>
  );
}
