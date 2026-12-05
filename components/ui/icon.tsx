import type { SVGProps } from 'react';

const paths = {
  today: (
    <>
      <path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
  ask: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.7a7.5 7.5 0 1 1 13.4-3.8Z" />
      <path d="M9.5 11.5h6" />
    </>
  ),
  activity: (
    <>
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
      <path d="M8 4.5v4m8 1.5v4m-6 1.5v4" />
    </>
  ),
  plan: (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path d="M7.5 3.5v4m9-4v4m-13 3h17m-12 6.5 2-2 2 1 2.5-2.5" />
    </>
  ),
  settings: (
    <>
      <path
        d="M10.4 3.5h3.2l.6 2.1 1.6.9 2.1-.6 1.6 2.8-1.5 1.5v1.8l1.5 1.5-1.6 2.8-2.1-.6-1.6.9-.6 2.1h-3.2l-.6-2.1-1.6-.9-2.1.6-1.6-2.8 1.5-1.5v-1.8L4.5 8.7l1.6-2.8 2.1.6 1.6-.9z"
        transform="translate(1 1)"
      />
      <circle cx="13" cy="12.1" r="2.4" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12s3.5-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.5 5.5-9.5 5.5S2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="m3.5 3.5 17 17M10 6.7a9.8 9.8 0 0 1 2-.2c6 0 9.5 5.5 9.5 5.5a15 15 0 0 1-2.2 2.5M16.7 16.5a11.1 11.1 0 0 1-4.7 1c-6 0-9.5-5.5-9.5-5.5a15.4 15.4 0 0 1 4.2-3.8" />
      <path d="M10.3 10.3a2.4 2.4 0 0 0 3.4 3.4" />
    </>
  ),
  arrowRight: <path d="M5 12h14m-5-5 5 5-5 5" />,
  arrowUpRight: <path d="M6 18 18 6M9 6h9v9" />,
  arrowDownLeft: <path d="M18 6 6 18m9 0H6V9" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M16 6V4L6 6m15 4h-5a2.5 2.5 0 1 0 0 5h5" />
    </>
  ),
  bank: <path d="M3 10 12 4l9 6H3Zm1 9h16M7 11v5m5-5v5m5-5v5" />,
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  reserve: (
    <>
      <path d="M5 7.5h14v12H5zM3.5 4.5h17v3h-17zM10 12h4" />
    </>
  ),
  spark: (
    <path d="M12 2.5c.9 5.7 3.8 8.6 9.5 9.5-5.7.9-8.6 3.8-9.5 9.5-.9-5.7-3.8-8.6-9.5-9.5 5.7-.9 8.6-3.8 9.5-9.5Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 1.5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 11v5m0-8h.01" />
    </>
  ),
  shield: (
    <path d="M12 3.5 5 6.1v5.5c0 4.2 2.6 7.2 7 9s7-4.8 7-9V6.1zM9 12l2 2 4-4" />
  ),
  signOut: <path d="M11 4H5v16h6m-1-8h10m-4-4 4 4-4 4" />,
  shopping: <path d="M5 8.5h14l1 11H4zM9 9V7a3 3 0 0 1 6 0v2" />,
  transfer: <path d="M4 8h15m-4-4 4 4-4 4m5 4H5m4-4-4 4 4 4" />,
} satisfies Record<string, React.ReactNode>;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  ...props
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="20"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
