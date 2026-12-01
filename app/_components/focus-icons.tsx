/**
 * Line icons for the Areas of Focus list. Drawn on a 32px grid with a single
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

/** Trauma & Healing: a seedling rising from the ground. */
export function SproutIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16 28V14.5" />
      <path d="M16 18c0-6.5 4-10.5 11-10.5 0 7-4 10.5-11 10.5Z" />
      <path d="M16 14.5C16 9 12.5 5 5.5 5c0 6.5 3.5 9.5 10.5 9.5Z" />
      <path d="M8.5 28h15" />
    </Icon>
  );
}

/** OCD: a loop of repetition left open, the cycle loosening. */
export function OpenLoopIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16 16c-2.6-3.6-4.6-5.5-7.5-5.5a5.5 5.5 0 0 0 0 11c2.9 0 4.9-1.9 7.5-5.5s4.6-5.5 7.5-5.5a5.5 5.5 0 0 1 5.2 3.8" />
    </Icon>
  );
}

/** Identity development: a figure held inside a circle of its own. */
export function SelfIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="16" cy="16" r="12" />
      <circle cx="16" cy="12.5" r="3.5" />
      <path d="M9.5 24.5c1.2-3.6 3.6-5.5 6.5-5.5s5.3 1.9 6.5 5.5" />
    </Icon>
  );
}

/** Life transitions: a path that bends and continues forward. */
export function PathIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 27c7 0 7-9 12-9s5-11 12-11" />
      <path d="M23.5 3.5 28 7l-3.5 4.5" />
      <circle cx="4" cy="27" r="1.75" fill="currentColor" stroke="none" />
    </Icon>
  );
}
