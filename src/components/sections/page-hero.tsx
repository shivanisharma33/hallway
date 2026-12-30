import type { ReactNode } from "react";

/** Compact version of the home hero for the not-found page. */
export function PageHero({ children, text }: { children: ReactNode; text?: ReactNode }) {
  return (
    <section className="bg-[url(/images/hero-glow.webp)] bg-[length:100%_100%] bg-no-repeat pt-[190px] pb-[150px] tab:pt-[150px] tab:pb-[110px] mob:pt-[120px] mob:pb-20">
      <div data-reveal className="shell flex flex-col items-center text-center">
        <h1 className="text-h1 max-w-[900px] text-balance">{children}</h1>
        {text && <p className="text-md mt-5 max-w-[520px] font-medium text-snow">{text}</p>}
      </div>
    </section>
  );
}
