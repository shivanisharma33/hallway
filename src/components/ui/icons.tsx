type P = { className?: string };

export const SweptArrow = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M1.5 14.5 14.5 1.5M4 2.6c3.6 1.1 7.4.7 10.5-1.1C12.700 4.600 12.300 8.400 13.400 12" />
  </svg>
);

/** Short mark: the wordmark's two bars joined into an H. Also used for the tab icon. */
export const LogoMark = ({ className }: P) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden>
    <defs><linearGradient id="mark" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8b95ff" /><stop offset="1" stopColor="#3a49fb" /></linearGradient></defs>
    <path d="M5 2.5h5V12h8v4.5h-8v9H5z" fill="#fff" />
    <path d="M18 2.5h5v23h-5z" fill="url(#mark)" />
  </svg>
);

const bar = "block h-[.94em] w-[.105em] rounded-[.015em]";

/** Hallway Digital logo. The two l's are drawn as bars that form an open doorway. Scales with font size. */
export const Wordmark = ({ className = "", stacked = false }: P & { stacked?: boolean }) => (
  <span aria-hidden className={`inline-block font-outfit leading-none font-medium tracking-[-.02em] whitespace-nowrap text-white ${className}`}>
    Ha<span className="mx-[.07em] inline-flex gap-[.1em]"><span className={`${bar} bg-white`} /><span className={`${bar} bg-[linear-gradient(#8b95ff,#3a49fb)]`} /></span>way
    <span className={`font-light text-mist ${stacked ? "mt-[.08em] block" : "ml-[.28em]"}`}>Digital</span>
  </span>
);

export const QuoteMark = ({ className }: P) => (
  <svg viewBox="0 0 100 93" fill="none" stroke="url(#quote)" className={className} aria-hidden>
    <defs><linearGradient id="quote" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4555fd" /><stop offset=".6" stopColor="#4555fd" /><stop offset="1" stopColor="#4555fd" stopOpacity="0" /></linearGradient></defs>
    <path d="M1 92V44C1 18 15 2 42 1v20c-11 1-17 8-17 21v5h17v45M58 92V44c0-26 14-42 41-43v20c-11 1-17 8-17 21v5h17v45" />
  </svg>
);
