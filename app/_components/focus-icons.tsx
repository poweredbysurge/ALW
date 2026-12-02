/**
 * Element icons for the Areas of Focus list: earth, water, fire and wind,
 * each chosen to echo its area. Drawn on a 32px grid with a single
 * 1.5px stroke in currentColor, so they pick up the sage of the list markers
 * and stay legible as graphics (sage on sand clears the 3:1 non-text target).
 * They sit beside a visible heading, so they are decorative to screen readers.
 */
type IconProps = { className?: string };

function Icon({ className = '', children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Trauma & Healing, earth: solid ground and a mountain that holds steady. */
export function EarthIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 26 11.5 11l5.5 9 3.5-5.5L29 26" />
      <path d="M9.2 15 11.5 17l2.3-2" />
      <path d="M2 26h28" />
      <path d="M8 29.5h4M18 29.5h7" />
    </Icon>
  );
}

/** OCD, water: letting thoughts move through rather than gripping them. */
export function WaterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 11c2.2-2.2 4.3-2.2 6.5 0s4.3 2.2 6.5 0 4.3-2.2 6.5 0 4.3 2.2 6.5 0" />
      <path d="M3 17c2.2-2.2 4.3-2.2 6.5 0s4.3 2.2 6.5 0 4.3-2.2 6.5 0 4.3 2.2 6.5 0" />
      <path d="M3 23c2.2-2.2 4.3-2.2 6.5 0s4.3 2.2 6.5 0 4.3-2.2 6.5 0 4.3 2.2 6.5 0" />
    </Icon>
  );
}

/** Identity & Self-Discovery, fire: the inner spark, a flame within a flame. */
export function FireIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16 29c-5.2 0-8.5-3.6-8.5-8.2 0-4.7 3.7-6.8 4.7-11.8 2.6 2.2 3.8 4.8 3.8 7 1.6-1.1 2.7-3.2 2.7-5.5 3.8 3.2 5.8 6.9 5.8 10.3 0 4.6-3.3 8.2-8.5 8.2Z" />
      <path d="M16 29c-2.1 0-3.7-1.6-3.7-3.6 0-2.2 1.7-3.4 2.7-5.6 1.7 1.6 4.7 3.3 4.7 5.6 0 2-1.6 3.6-3.7 3.6Z" />
    </Icon>
  );
}

/** Life Transitions, wind: change in motion, carrying you somewhere new. */
export function WindIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 12h15.5a3.75 3.75 0 1 0-3.75-3.75" />
      <path d="M3 18h21a3.75 3.75 0 1 1-3.75 3.75" />
      <path d="M3 24h10" />
    </Icon>
  );
}
