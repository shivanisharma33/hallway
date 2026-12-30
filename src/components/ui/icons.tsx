type P = { className?: string };

export const SweptArrow = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M1.5 14.5 14.5 1.5M4 2.6c3.6 1.1 7.4.7 10.5-1.1C12.700 4.600 12.300 8.400 13.400 12" />
  </svg>
);

/** Hallway Digital mark: an H whose lower gap is an arched, lit doorway. */
export const LogoMark = ({ className }: P) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden>
    <defs>
      <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#b9bfff" /></linearGradient>
      <linearGradient id="mark-door" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8f99ff" /><stop offset="1" stopColor="#3442f5" /></linearGradient>
    </defs>
    <path d="M3 2h6.5v5.5a4.5 4.5 0 0 0 9 0V2H25v24h-6.5v-5.5a4.5 4.5 0 0 0-9 0V26H3z" fill="url(#mark)" />
    <path d="M11 26v-5.5a3 3 0 0 1 6 0V26z" fill="url(#mark-door)" />
  </svg>
);

export const QuoteMark = ({ className }: P) => (
  <svg viewBox="0 0 100 93" fill="none" stroke="url(#quote)" className={className} aria-hidden>
    <defs><linearGradient id="quote" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4555fd" /><stop offset=".6" stopColor="#4555fd" /><stop offset="1" stopColor="#4555fd" stopOpacity="0" /></linearGradient></defs>
    <path d="M1 92V44C1 18 15 2 42 1v20c-11 1-17 8-17 21v5h17v45M58 92V44c0-26 14-42 41-43v20c-11 1-17 8-17 21v5h17v45" />
  </svg>
);
