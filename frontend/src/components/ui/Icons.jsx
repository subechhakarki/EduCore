// Small inline icons used across the site
// Icon sizes in rem, so they grow with the text on large screens
const rem = (px) => `${px / 16}rem`;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

export const SearchIcon = ({ size = 16 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const ChevronDown = ({ size = 14 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base} strokeWidth={2.5}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronLeft = ({ size = 16 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const ChevronRight = ({ size = 16 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const ArrowRight = ({ size = 14 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const SparkIcon = ({ size = 14 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
  </svg>
);

export const LayersIcon = ({ size = 12 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5" />
  </svg>
);

export const LockIcon = ({ size = 13 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const ClockIcon = ({ size = 13 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base} strokeWidth={2.2}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const MenuIcon = ({ size = 22 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const CloseIcon = ({ size = 22 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const BookIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
    <path d="M4 19a2 2 0 0 1 2-2h13" />
  </svg>
);

export const CheckCircleIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>
);

export const ChartIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M4 20h16M7 16v-5M12 16V7M17 16v-8" />
  </svg>
);

export const AwardIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="9" r="5" />
    <path d="m9 13.5-1.5 7.5 4.5-2.5 4.5 2.5-1.5-7.5" />
  </svg>
);

export const UserIcon = ({ size = 16 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);

export const UsersIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
  </svg>
);

export const ClipboardIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <rect x="5" y="4" width="14" height="17" rx="2" />
    <path d="M9 4V3h6v1M9 11h6M9 15h4" />
  </svg>
);

export const MegaphoneIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M3 10v4h4l6 4V6L7 10H3Z" />
    <path d="M16.5 8.5a5 5 0 0 1 0 7" />
  </svg>
);

export const CalendarIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export const LogoutIcon = ({ size = 16 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
    <path d="M10 16l-4-4 4-4M6 12h10" />
  </svg>
);

export const GridIcon = ({ size = 16 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </svg>
);

export const WarningIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base}>
    <path d="M12 4 2.5 20h19L12 4Z" />
    <path d="M12 10v4M12 17v.01" />
  </svg>
);

export const PlusIcon = ({ size = 18 }) => (
  <svg width={rem(size)} height={rem(size)} viewBox="0 0 24 24" {...base} strokeWidth={2.5}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
