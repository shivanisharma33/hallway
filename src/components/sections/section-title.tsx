import type { ReactNode } from "react";

export function SectionTitle({ children, text }: { children: ReactNode; text: string }) {
  return (
    <div data-reveal className="mx-auto mb-[var(--head-gap)] max-w-[354px] text-center">
      <h2 className="text-h3 mb-2 text-snow">{children}</h2>
      <p className="text-body text-snow/60">{text}</p>
    </div>
  );
}
