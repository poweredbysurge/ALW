/**
 * Element icons for the Areas of Focus list, drawn after the sun logo: a ring
 * holding a triangle, and for earth and air a bar that runs out past the ring
 * the way the logo's line does. The triangles are the classical element
 * symbols: fire up, water down, air up with a bar, earth down with a bar.
 * Gold like the logo; they sit beside a visible heading, so they are
 * decorative to screen readers.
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

/** Trauma & Healing, earth: a downward triangle with a bar, grounding. */
export function EarthIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="16" cy="16" r="10.5" />
      <path d="M9.6 12.3h12.8L16 23.4Z" />
      <path d="M2 16.6h28" />
    </Icon>
  );
}

/** OCD, water: a downward triangle, letting thoughts flow through. */
export function WaterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="16" cy="16" r="10.5" />
      <path d="M9.6 12.3h12.8L16 23.4Z" />
    </Icon>
  );
}

/** Identity & Self-Discovery, fire: an upward triangle, the inner spark. */
export function FireIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="16" cy="16" r="10.5" />
      <path d="M9.6 19.7h12.8L16 8.6Z" />
    </Icon>
  );
}

/** Life Transitions, air: an upward triangle with a bar, change in motion. */
export function WindIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="16" cy="16" r="10.5" />
      <path d="M9.6 19.7h12.8L16 8.6Z" />
      <path d="M2 15.4h28" />
    </Icon>
  );
}
