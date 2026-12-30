import Link from "next/link";
import type { ReactNode } from "react";
import { SweptArrow } from "./icons";

type Props = { href?: string; children: ReactNode; className?: string; type?: "button" | "submit"; onClick?: () => void; disabled?: boolean };

function Root({ href, children, className, type = "button", ...rest }: Props) {
  if (href) return <Link href={href} className={className} onClick={rest.onClick}>{children}</Link>;
  return <button type={type} className={className} {...rest}>{children}</button>;
}

const disc = "flex size-[33.46px] shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-[400ms] ease-out land:size-[30px] mob:size-[26px]";

/** Dark pill. The arrow leaves on the right and re-enters on the left. */
export function PrimaryButton({ children, className = "", ...props }: Props) {
  return (
    <Root {...props} className={`group/p relative inline-flex items-center gap-8 overflow-hidden rounded-full bg-ink py-[7.27px] pr-[5px] pl-8 text-body font-medium whitespace-nowrap text-snow uppercase tab:gap-[30px] tab:pl-[30px] land:gap-[18px] land:pl-[26px] mob:gap-2.5 mob:pl-5 ${className}`}>
      <span className={`${disc} absolute left-[5px] -translate-x-[44px] group-hover/p:translate-x-0`}><SweptArrow className="size-[11px]" /></span>
      <span className="transition-transform duration-[400ms] ease-out group-hover/p:translate-x-[31px] mob:group-hover/p:translate-x-[20px]">{children}</span>
      <span className={`${disc} group-hover/p:translate-x-[44px]`}><SweptArrow className="size-[11px]" /></span>
    </Root>
  );
}

/** White pill. The dot grows until it fills the button. */
export function SecondaryButton({ children, className = "", ...props }: Props) {
  return (
    <Root {...props} className={`group/s relative isolate inline-flex items-center gap-[30px] overflow-hidden rounded-full border border-white bg-white px-8 py-[13px] text-body font-medium whitespace-nowrap text-black uppercase transition-colors duration-300 hover:text-white tab:gap-6 tab:px-[30px] tab:py-3 land:gap-5 land:px-[22px] land:py-2.5 mob:gap-2.5 mob:px-4 mob:py-2 ${className}`}>
      <span>{children}</span>
      <span className="relative size-2.5">
        <span className="absolute inset-0 -z-10 rounded-full bg-black transition-transform duration-500 ease-out group-hover/s:scale-[50]" />
        <span className="absolute inset-0 rounded-full bg-current" />
      </span>
    </Root>
  );
}

/** Full-width plan button. A fill slides in while the label rolls. */
export function TertiaryButton({ children, accent = false, className = "", ...props }: Props & { accent?: boolean }) {
  const base = accent ? "border-blue bg-blue text-white" : "border-white bg-white text-ink";
  const over = accent ? "text-ink" : "text-white";
  return (
    <Root {...props} className={`group/t relative isolate inline-flex w-full items-center justify-center gap-5 overflow-hidden rounded-full border px-5 py-[13px] text-body font-medium land:gap-4 land:py-2.5 ${base} ${className}`}>
      <span className={`absolute inset-0 -z-10 -translate-x-[102%] rounded-full transition-transform duration-500 ease-out group-hover/t:translate-x-0 ${accent ? "bg-white" : "bg-blue"}`} />
      <span className="relative overflow-hidden">
        <span className="block transition-transform duration-[400ms] ease-out group-hover/t:-translate-y-[110%]">{children}</span>
        <span aria-hidden className={`absolute inset-0 translate-y-[110%] transition-transform duration-[400ms] ease-out group-hover/t:translate-y-0 ${over}`}>{children}</span>
      </span>
      <span className="relative size-4 overflow-hidden">
        <SweptArrow className="absolute inset-0 transition-transform duration-[400ms] ease-out group-hover/t:translate-x-[110%] group-hover/t:-translate-y-[110%]" />
        <SweptArrow className={`absolute inset-0 -translate-x-[110%] translate-y-[110%] transition-transform duration-[400ms] ease-out group-hover/t:translate-x-0 group-hover/t:translate-y-0 ${over}`} />
      </span>
    </Root>
  );
}
