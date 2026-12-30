"use client";

import { useForm } from "@/components/ui/use-form";

export function Newsletter() {
  const { status, message, onSubmit } = useForm("newsletter", "Thank you! You're on the list.");
  return (
    <form onSubmit={onSubmit} className="mt-[var(--stack)]">
      <div className="relative flex tab:flex-col tab:gap-2.5">
        <input name="email" type="email" required autoComplete="email" aria-label="Work email" placeholder="Enter your work email"
          className="text-body w-full rounded-full border border-mist bg-transparent py-5 pr-[174px] pl-6 text-snow outline-none placeholder:text-snow focus:border-blue-soft tab:py-4 tab:pr-7 tab:pl-[18px]" />
        <button disabled={status === "sending"} className="text-body absolute inset-y-[9px] right-[9px] rounded-full bg-snow px-8 font-medium text-blue uppercase transition-colors duration-[400ms] hover:bg-blue hover:text-snow disabled:opacity-60 tab:static tab:py-2.5 tab:text-[16px]">
          {status === "sending" ? "Sending" : "Submit"}
        </button>
      </div>
      <p role="status" className="text-label mt-3 empty:hidden">{message}</p>
    </form>
  );
}
