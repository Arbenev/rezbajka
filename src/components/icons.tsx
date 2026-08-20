import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Fence panel with a sun rising behind it */
export function IconFence(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="46" cy="18" r="6" />
      <path d="M46 6v3M46 27v3M34 18h3M55 18h3" />
      <path d="M8 28h32M8 54h32" />
      <path d="M14 28v26M22 28v26M30 28v26M38 28v26" />
    </svg>
  );
}

/** Arched gate with a scroll swirl */
export function IconGate(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M10 54V24c0-12 9-18 22-18s22 6 22 18v30" />
      <path d="M10 54h44" />
      <path d="M22 54V30M42 54V30" />
      <path d="M32 30c-4 0-6-3-4-6 2-2 6-1 6 2 0-3 4-4 6-2 2 3 0 6-4 6z" />
    </svg>
  );
}

/** Whimsical fox head — fairytale character */
export function IconFox(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M32 12l7 10 13-8-4 15c2 5 2 9 0 13-3 6-10 10-16 10s-13-4-16-10c-2-4-2-8 0-13l-4-15 13 8z" />
      <circle cx="26" cy="34" r="1.6" fill="currentColor" />
      <circle cx="38" cy="34" r="1.6" fill="currentColor" />
      <path d="M29 41c1.6 1.4 4.4 1.4 6 0" />
    </svg>
  );
}

/** Deer head with antlers */
export function IconDeer(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M24 30c0 10 3.5 18 8 18s8-8 8-18" />
      <path d="M22 16c2-2 3-6 2-9M42 16c-2-2-3-6-2-9M22 16l4 2M42 16l-4 2" />
      <path d="M24 30c-4-2-6-6-6-6M40 30c4-2 6-6 6-6" />
      <circle cx="28" cy="24" r="1.4" fill="currentColor" />
      <circle cx="36" cy="24" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** Vase silhouette */
export function IconVase(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M25 9h14" />
      <path d="M27 9c0 3.5-2.5 5-2.5 9.5 0 3.5 3 5 3 9.5 0 5.5-7.5 8.5-7.5 17 0 6 6 10 12 10s12-4 12-10c0-8.5-7.5-11.5-7.5-17 0-4.5 3-6 3-9.5 0-4.5-2.5-6-2.5-9.5" />
      <path d="M22 22h20" />
    </svg>
  );
}

/** Table lamp */
export function IconLamp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M26 14h12l6 16H20z" />
      <path d="M32 30v16" />
      <path d="M25 54c0-4.4 3.1-8 7-8s7 3.6 7 8" />
      <path d="M20 54h24" />
    </svg>
  );
}

/** Organizer / drawer box */
export function IconOrganizer(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="10" y="12" width="44" height="40" rx="3" />
      <path d="M10 26h44M10 39h44M28 12v40M41 26v13" />
    </svg>
  );
}

/** Gift box with ribbon */
export function IconGiftBox(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="10" y="24" width="44" height="30" rx="2" />
      <path d="M10 34h44" />
      <path d="M32 24v30" />
      <path d="M32 24c-6 0-11-3-11-8s4-6 7-4 4 6 4 12zM32 24c6 0 11-3 11-8s-4-6-7-4-4 6-4 12z" />
    </svg>
  );
}

/** Little character figurine */
export function IconFigure(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="32" cy="16" r="8" />
      <path d="M32 24v12M20 32c4 4 8 4 12 4s8 0 12-4M22 54l6-16h8l6 16" />
    </svg>
  );
}

/** Owl — fairytale night-watch motif */
export function IconOwl(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M32 10c11 0 17 8 17 19 0 12-7 21-17 21S15 41 15 29c0-11 6-19 17-19z" />
      <path d="M22 14l-4-6M42 14l4-6" />
      <circle cx="25" cy="27" r="6" />
      <circle cx="39" cy="27" r="6" />
      <circle cx="25" cy="27" r="1.4" fill="currentColor" />
      <circle cx="39" cy="27" r="1.4" fill="currentColor" />
      <path d="M30 33l2 3 2-3" />
    </svg>
  );
}

/** Laser spark / burst accent */
export function IconSpark(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M32 8v12M32 44v12M8 32h12M44 32h12M15 15l8.5 8.5M40.5 40.5L49 49M49 15l-8.5 8.5M23.5 40.5L15 49" />
    </svg>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.6} {...props}>
      <path d="M16 48L48 16M22 16h26v26" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base} strokeWidth={3.2} {...props}>
      <path d="M14 33l12 12 24-28" />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.8} {...props}>
      <path d="M14 24l18 18 18-18" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.6} {...props}>
      <path d="M10 18h44M10 32h44M10 46h44" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.6} {...props}>
      <path d="M14 14l36 36M50 14L14 50" />
    </svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.6} {...props}>
      <rect x="8" y="14" width="48" height="36" rx="4" />
      <path d="M9 17l23 18 23-18" />
    </svg>
  );
}

export function IconTelegram(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.4} {...props}>
      <circle cx="32" cy="32" r="24" />
      <path d="M18 32l30-12-9 30-9-11-9 6 1-9z" />
      <path d="M39 20L21 35" />
    </svg>
  );
}

export function IconWhatsapp(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2.4} {...props}>
      <path d="M14 50l3.5-9.6A20 20 0 1132 52a20 20 0 01-10-2.7z" />
      <path d="M24 26c0-1.5 1-3 2.2-3 .8 0 1.4.2 1.7 1l1.6 4c.3.7 0 1.4-.5 1.9l-1.4 1.3c1.1 2.6 3.2 4.7 5.8 5.8l1.3-1.4c.5-.5 1.2-.8 1.9-.5l4 1.6c.8.3 1 .9 1 1.7 0 1.2-1.5 2.2-3 2.2-6.4 0-14.6-8.2-14.6-14.6z" />
    </svg>
  );
}
