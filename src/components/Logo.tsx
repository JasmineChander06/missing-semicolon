interface LogoProps {
  size?: number;
}

// Brutalist pink square logo with a lime smiley semicolon
export function Logo({ size = 44 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="brand-logo"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        fill="#FF3EA5"
        stroke="#111111"
        strokeWidth="4"
      />
      <rect
        x="23"
        y="10"
        width="18"
        height="18"
        fill="#B6FF3B"
        stroke="#111111"
        strokeWidth="3"
      />
      <circle cx="29" cy="17" r="1.6" fill="#111111" />
      <circle cx="35" cy="17" r="1.6" fill="#111111" />
      <path
        d="M 28 21 Q 32 25 36 21"
        fill="none"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M 23 34 H 41 V 46 L 29 56 H 21 L 29 46 H 23 Z"
        fill="#B6FF3B"
        stroke="#111111"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
