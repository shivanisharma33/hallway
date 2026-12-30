import type { ServiceIconName } from "@/lib/content";

const shapes: Record<ServiceIconName, React.ReactNode> = {
  megaphone: (
    <g transform="rotate(-38 40 46)">
      <path d="M26 33 62 17c3-1.300 6 .8 6 4v50c0 3.200-3 5.300-6 4L26 59z" />
      <path d="M22 33H13C8 33 4 37.500 4 43v6c0 5.500 4 10 9 10h9z" />
      <path d="M12 63h12l5 17c.8 3-1 5-4 5h-5c-2 0-3.500-1.200-4-3z" />
      <path d="M74 35a13 13 0 0 1 0 22z" />
    </g>
  ),
  ads: (
    <>
      <rect x="27" y="7" width="27" height="78" rx="13.500" transform="rotate(-29 40 46)" />
      <path d="M31 12c6.500 3.800 8.700 12 5 18.500L18 61a13.500 13.500 0 0 0-14-5.500L26 17c1.300-2.200 3-4 5-5z" opacity=".75" />
      <circle cx="14" cy="71" r="13" />
    </>
  ),
  social: (
    <>
      <path fillRule="evenodd" d="M14 5a13 13 0 1 1 0 26 13 13 0 0 1 0-26zm0 20 6-6.500c3-3.500-2-8-6-3.700-4-4.300-9 .2-6 3.700z" />
      <path fillRule="evenodd" d="M57 10a22 22 0 1 1 0 44 22 22 0 0 1 0-44zM45 30v13h5V30zm8 0v11l3 2h9c3 0 5-12 3-13h-7c1-4 1-9-2-9-2 0-2 6-6 9z" />
      <path fillRule="evenodd" d="M4 40h31a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H16L5 84V74a4 4 0 0 1-4-4V44c0-2 1-4 3-4zm16 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 69h22c0-11-22-11-22 0z" />
      <path fillRule="evenodd" d="M62 62a13 13 0 1 1 0 26 13 13 0 0 1 0-26zm-6 8v10h12V70z" />
    </>
  ),
  badge: (
    <>
      <path fillRule="evenodd" d="m40 5 8 6 10-2 5 9 10 3 0 10 7 8-4 9 3 10-9 5-2 10-10 1-7 8-9-4-9 4-7-8-10-1-2-10-9-5 3-10-4-9 7-8V21l10-3 5-9 10 2zm0 14a28 28 0 1 0 0 56 28 28 0 0 0 0-56z" />
      <path fillRule="evenodd" d="M40 23a24 24 0 1 1 0 48 24 24 0 0 1 0-48zM27 38l3 17h20l3-17-7 6-6-9-6 9zm3 20v3.500h20V58z" />
    </>
  ),
};

export function ServiceIcon({ name, className }: { name: ServiceIconName; className?: string }) {
  return (
    <svg viewBox="0 0 80 92" className={className} fill={`url(#svc-${name})`} aria-hidden>
      <defs><linearGradient id={`svc-${name}`} x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#7f8aff" /><stop offset="1" stopColor="#3340b8" /></linearGradient></defs>
      {shapes[name]}
    </svg>
  );
}
