import type { IconProps } from "./types";

const paths = {
  minus: <path d="M5 12h14" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  bag: <><path d="M5 7h14l2 14H3L5 7Z" /><path d="M8 8V6a4 4 0 0 1 8 0v2" /></>,
  trash: <><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" /></>,
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  bitcoin: (
    <>
      <path d="M10 4v16" />
      <path d="M14 4v16" />
      <path d="M8 7h6.2a3 3 0 0 1 0 6H8" />
      <path d="M8 13h7a3.2 3.2 0 0 1 0 6H8" />
    </>
  ),
  bookmark: <path d="M7 4h10v16l-5-3-5 3V4Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  chart: (
    <>
      <path d="M4 19h16" />
      <path d="M7 16v-4" />
      <path d="M12 16V8" />
      <path d="M17 16V5" />
      <path d="m8 9 4-4 3 3 5-5" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  monitor: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  moon: <path d="M20.8 13.1A9 9 0 0 1 10.9 3.2 9 9 0 1 0 20.8 13.1Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="8" cy="6" rx="5" ry="3" />
      <path d="M3 6v6c0 1.7 2.2 3 5 3s5-1.3 5-3V6" />
      <path d="M3 9c0 1.7 2.2 3 5 3s5-1.3 5-3" />
      <path d="M11 10.5c.9-.3 2-.5 3-.5 2.8 0 5 1.3 5 3s-2.2 3-5 3c-.9 0-1.8-.1-2.5-.4" />
      <path d="M9 15v3c0 1.7 2.2 3 5 3s5-1.3 5-3v-5" />
      <path d="M9 18c0 1.7 2.2 3 5 3s5-1.3 5-3" />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.1 5-5 2.1 2.1-5 5-2.1Z" />
    </>
  ),
  cubes: (
    <>
      <path d="m12 2 6 3.5v7L12 16l-6-3.5v-7L12 2Z" />
      <path d="M6 5.5 12 9l6-3.5" />
      <path d="M12 9v7" />
      <path d="m5 14 5 3v5l-5-3v-5Z" />
      <path d="m19 14-5 3v5l5-3v-5Z" />
    </>
  ),
  diamond: (
    <>
      <path d="M6 3h12l4 6-10 12L2 9l4-6Z" />
      <path d="M2 9h20" />
      <path d="m8 3 4 18 4-18" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18" />
      <path d="M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  document: (
    <>
      <path d="M6 3h9l3 3v15H6V3Z" />
      <path d="M14 3v4h4" />
      <path d="M9 11h6" />
      <path d="M9 15h6" />
    </>
  ),
  fileText: (
    <>
      <path d="M7 3h7l4 4v14H7V3Z" />
      <path d="M14 3v5h4" />
      <path d="M10 12h5" />
      <path d="M10 16h5" />
    </>
  ),
  fuel: (
    <>
      <path d="M5 3h9v18H5z" />
      <path d="M8 7h3" />
      <path d="M14 8h2.5L19 11v7a2 2 0 0 0 4 0v-5.5a2 2 0 0 0-.6-1.4L20 8.7" />
      <path d="M5 21h9" />
    </>
  ),
  group: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="16" cy="10" r="2.5" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M14 18a5 5 0 0 1 7 2" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="14.5" r="3.5" />
      <path d="m10 12 9-9" />
      <path d="m15 6 3 3" />
      <path d="m17 4 3 3" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L11 4.93" />
      <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L13 19.07" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  plane: (
    <>
      <path d="m3 11 18-7-7 18-4-7-7-4Z" />
      <path d="m10 15 4-4" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  rocket: (
    <>
      <path d="M4.5 16.5c-1.5 1.2-2 3.5-2 3.5s2.3-.5 3.5-2" />
      <path d="M9 15 7 21l6-2 7.5-7.5a6.5 6.5 0 0 0-8-8L5 11l-2 6 6-2Z" />
      <path d="M14 6h.01" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 10.5 6.8-4" />
      <path d="m8.6 13.5 6.8 4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 20 6v6c0 4.5-3.1 7.6-8 9-4.9-1.4-8-4.5-8-9V6l8-3Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  seedling: (
    <>
      <path d="M12 21V10" />
      <path d="M12 10c-4.5 0-7-2.5-7-6 4.5 0 7 2.5 7 6Z" />
      <path d="M12 13c4.5 0 7-2.5 7-6-4.5 0-7 2.5-7 6Z" />
    </>
  ),
  spark: (
    <>
      <path d="M12 2 9.6 9.6 2 12l7.6 2.4L12 22l2.4-7.6L22 12l-7.6-2.4L12 2Z" />
      <path d="M5 3v4" />
      <path d="M3 5h4" />
    </>
  ),
  twitter: (
    <>
      <path d="M22 5.8c-.7.3-1.5.6-2.3.7a4 4 0 0 0 1.7-2.2c-.8.5-1.7.8-2.6 1A3.9 3.9 0 0 0 12 8v.9A11.1 11.1 0 0 1 4 4.8a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.7-.5v.1a4 4 0 0 0 3.2 3.9c-.3.1-.7.2-1.1.2-.3 0-.5 0-.8-.1a4 4 0 0 0 3.7 2.8A7.9 7.9 0 0 1 3 18.2a11.2 11.2 0 0 0 6.1 1.8c7.3 0 11.3-6.1 11.3-11.3v-.5c.8-.6 1.4-1.3 1.9-2.2Z" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13" />
      <path d="M16 13h6" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4.5 19.5 6 15.8A8 8 0 1 1 9 18.8l-4.5.7Z" />
      <path d="M9.4 8.7c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.8 1.8c.1.3 0 .5-.2.7l-.4.5c.7 1.3 1.7 2.2 3 2.8l.5-.6c.2-.2.5-.3.7-.2l1.7.8c.3.1.4.3.4.6v.4c0 .4-.2.7-.5.9-.6.4-1.5.6-2.8.2-2.4-.8-4.5-2.8-5.4-5.2-.4-1.1-.2-2 .2-2.6Z" />
    </>
  ),
  zap: <path d="M13 2 3 14h8l-1 8 11-14h-8l1-6Z" />,
};

export function Icon({ className, name, size = 18 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  );
}
