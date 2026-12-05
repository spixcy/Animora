export function AnimoraLogo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      {/* Cute Frog Mascot Head matching reference */}
      <circle cx="13.5" cy="14" r="6" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.4" />
      <circle cx="30.5" cy="14" r="6" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.4" />
      <ellipse cx="22" cy="25" rx="15" ry="11.5" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.4" />
      <ellipse cx="22" cy="29" rx="10" ry="6.2" fill="#EBF4D3" />
      {/* Eyes */}
      <circle cx="13.5" cy="14" r="3" fill="#FFFDF8" />
      <circle cx="30.5" cy="14" r="3" fill="#FFFDF8" />
      <circle cx="14" cy="14" r="1.7" fill="#1A1A12" />
      <circle cx="30" cy="14" r="1.7" fill="#1A1A12" />
      <circle cx="13.2" cy="13.2" r="0.65" fill="#FFFDF8" />
      <circle cx="29.2" cy="13.2" r="0.65" fill="#FFFDF8" />
      {/* Rosy cheeks & smile */}
      <ellipse cx="12.5" cy="24.5" rx="2.7" ry="1.6" fill="#FFB6C1" />
      <ellipse cx="31.5" cy="24.5" rx="2.7" ry="1.6" fill="#FFB6C1" />
      <path
        d="M17.5 23.5C19.5 26 24.5 26 26.5 23.5"
        stroke="#1A1A12"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkleDecorIcon({ size = 20, outlined = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C12.7 7.8 16.2 11.3 21.5 12C16.2 12.7 12.7 16.2 12 21.5C11.3 16.2 7.8 12.7 2.5 12C7.8 11.3 11.3 7.8 12 2.5Z"
        fill="#FFE66D"
        stroke={outlined ? '#1A1A12' : '#F4C542'}
        strokeWidth={outlined ? '1.9' : '1.2'}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PeekingFrogMascot() {
  return (
    <svg
      width="56"
      height="34"
      viewBox="0 0 72 44"
      fill="none"
      aria-hidden="true"
      className="peeking-frog-svg"
    >
      {/* Tiny yellow sparkles beside frog */}
      <path d="M9 12L4 7M7 18L1 17M14 8L12 2" stroke="#F4C542" strokeWidth="2.4" strokeLinecap="round" />
      {/* Bulging frog eyes */}
      <circle cx="29" cy="13" r="6.8" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.4" />
      <circle cx="51" cy="13" r="6.8" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.4" />
      {/* Frog head */}
      <path
        d="M19 32C19 19 27 12 40 12C53 12 61 19 61 32Z"
        fill="#9EE37D"
        stroke="#1A1A12"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse cx="40" cy="30" rx="13" ry="6" fill="#EBF4D3" />
      {/* Eye whites & pupils */}
      <circle cx="29" cy="13" r="3.4" fill="#FFFDF8" />
      <circle cx="51" cy="13" r="3.4" fill="#FFFDF8" />
      <circle cx="29.6" cy="13.2" r="2" fill="#1A1A12" />
      <circle cx="50.4" cy="13.2" r="2" fill="#1A1A12" />
      <circle cx="28.8" cy="12.2" r="0.8" fill="#FFFDF8" />
      <circle cx="49.6" cy="12.2" r="0.8" fill="#FFFDF8" />
      {/* Cheeks & smile */}
      <ellipse cx="26.5" cy="24.5" rx="3" ry="1.8" fill="#FFB6C1" />
      <ellipse cx="53.5" cy="24.5" rx="3" ry="1.8" fill="#FFB6C1" />
      <path d="M35 23.5C37.5 26.2 42.5 26.2 45 23.5" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" />
      {/* Little paws gripping pill top */}
      <ellipse cx="22" cy="32" rx="4.5" ry="3.2" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.2" />
      <ellipse cx="61" cy="31" rx="4.5" ry="3.2" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.2" />
    </svg>
  );
}

export function NavIcon({ page }) {
  switch (page) {
    case 'home':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 10.5L12 4L20 10.5V19.5C20 20.1 19.5 20.5 19 20.5H5C4.5 20.5 4 20.1 4 19.5V10.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M9.5 20.5V14H14.5V20.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'explore':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3C12.8 8.2 15.8 11.2 21 12C15.8 12.8 12.8 15.8 12 21C11.2 15.8 8.2 12.8 3 12C8.2 11.2 11.2 8.2 12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'studio':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M14.5 4.5L19.5 9.5L9.5 19.5H4.5V14.5L14.5 4.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 7L17 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'components':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'animations':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 5.5L19 12L7 18.5V5.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'resources':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 6.5C6.5 5 9.5 5.2 12 7V19C9.5 17.5 6.5 17.5 4 18.8V6.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 6.5C17.5 5 14.5 5.2 12 7V19C14.5 17.5 17.5 17.5 20 18.8V6.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'community':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="8.5" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M3.5 19C4.2 15.8 6.3 14.2 9 14.2C11.7 14.2 13.8 15.8 14.5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16.5" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.9" />
          <path d="M15.5 14.5C17.8 14.7 19.6 16.2 20.2 19" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.4" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function HeartIcon({ filled = false }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.2C12 20.2 4 14.8 4 9.2C4 6.5 6.1 4.5 8.6 4.5C10.2 4.5 11.4 5.3 12 6.5C12.6 5.3 13.8 4.5 15.4 4.5C17.9 4.5 20 6.5 20 9.2C20 14.8 12 20.2 12 20.2Z"
        fill={filled ? '#FF7A9E' : '#FFD3DF'}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.5" r="4" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M5 19.5C5.8 16.2 8.6 14.5 12 14.5C15.4 14.5 18.2 16.2 19 19.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function MenuIcon({ open = false }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M6 6L18 18M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7H20M4 12H20M4 17H20"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function SquiggleLine({ color = '#FF6B9D', width = 62 }) {
  return (
    <svg
      width={width}
      height="8"
      viewBox="0 0 64 8"
      fill="none"
      aria-hidden="true"
      className="squiggle-svg"
    >
      <path
        d="M2 5C8 1 14 7 20 3C26 0 32 7 38 3C44 0 50 7 56 3C59 1.5 61 3 62 4"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Original peeking little sprout-blob studio buddy for the hero corner */
export function StudioSproutBuddy() {
  return (
    <svg
      width="82"
      height="62"
      viewBox="0 0 82 62"
      fill="none"
      aria-hidden="true"
      className="hero-buddy"
    >
      <path
        d="M39 14C39 8 44 4 49 5C48 11 44 14 39 14Z"
        fill="#9EE37D"
        stroke="#1A1A12"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M39 14C37 9 32 7 28 9C30 14 35 15 39 14Z"
        fill="#FFE66D"
        stroke="#1A1A12"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M11 61C11 35 23 20 41 20C59 20 71 35 71 61Z"
        fill="#FFC899"
        stroke="#1A1A12"
        strokeWidth="2.6"
      />
      <circle cx="31" cy="40" r="3.4" fill="#1A1A12" />
      <circle cx="51" cy="40" r="3.4" fill="#1A1A12" />
      <circle cx="29.8" cy="38.8" r="1.1" fill="#FFFFFF" />
      <circle cx="49.8" cy="38.8" r="1.1" fill="#FFFFFF" />
      <ellipse cx="24" cy="45" rx="4" ry="2.2" fill="#FF9AA2" />
      <ellipse cx="58" cy="45" rx="4" ry="2.2" fill="#FF9AA2" />
      <path
        d="M36 45C38.5 48 43.5 48 46 45"
        stroke="#1A1A12"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CategoryGlyph({ id }) {
  switch (id) {
    case '3D Buttons':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 5L29 11.2V24.8L18 31L7 24.8V11.2L18 5Z" fill="#AEE5FF" stroke="#1A1A12" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 18L29 11.2M18 18V31M18 18L7 11.2" stroke="#1A1A12" strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="18" cy="11.5" r="2.1" fill="#FFE66D" stroke="#1A1A12" strokeWidth="1.6" />
        </svg>
      );
    case 'Toggle Buttons':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="11" width="28" height="14" rx="7" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.2" />
          <circle cx="25" cy="18" r="4.6" fill="#FFE66D" stroke="#1A1A12" strokeWidth="2" />
          <path d="M10 18H15" stroke="#1A1A12" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Text Buttons':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="9" width="28" height="18" rx="6" fill="#D2C4FB" stroke="#1A1A12" strokeWidth="2.2" />
          <path d="M11 18H21M16 13.5V22.5" stroke="#1A1A12" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="26" cy="15" r="2.2" fill="#FFE66D" stroke="#1A1A12" strokeWidth="1.6" />
        </svg>
      );
    case 'Animated Text':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="15" width="28" height="14" rx="5" fill="#FFFDF8" stroke="#1A1A12" strokeWidth="2.2" />
          <path d="M12 15C12 10 14.5 7 18 7C21.5 7 24 10 24 15" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.1" />
          <circle cx="16" cy="11" r="1.2" fill="#1A1A12" />
          <circle cx="20" cy="11" r="1.2" fill="#1A1A12" />
          <path d="M10 22H22" stroke="#1A1A12" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'Hover Effects':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 5L20.8 13.2L29 16L20.8 18.8L18 27L15.2 18.8L7 16L15.2 13.2L18 5Z" fill="#FFE66D" stroke="#1A1A12" strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="27" cy="26" r="2.5" fill="#FFB6C1" stroke="#1A1A12" strokeWidth="1.8" />
        </svg>
      );
    case 'UI Components':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="28" height="24" rx="5" fill="#FFFFFF" stroke="#1A1A12" strokeWidth="2.2" />
          <path d="M4 13H32" stroke="#1A1A12" strokeWidth="2.2" />
          <rect x="8" y="17" width="9" height="8" rx="2" fill="#9EE37D" stroke="#1A1A12" strokeWidth="1.8" />
          <path d="M21 18H28M21 23H26" stroke="#1A1A12" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Animations':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="22" cy="14" r="9" fill="#FFE66D" stroke="#1A1A12" strokeWidth="2.2" />
          <path d="M7 26C10 21 15 19 19 20" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
          <path d="M22 10V18M18 14H26" stroke="#1A1A12" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Widgets':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="12" height="12" rx="3.5" fill="#FFB6C1" stroke="#1A1A12" strokeWidth="2.2" />
          <rect x="19" y="5" width="12" height="12" rx="3.5" fill="#FFFFFF" stroke="#1A1A12" strokeWidth="2.2" />
          <rect x="5" y="19" width="26" height="12" rx="4" fill="#FFE66D" stroke="#1A1A12" strokeWidth="2.2" />
        </svg>
      );
    case 'Buttons':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="12.5" width="28" height="13" rx="6.5" fill="#1A1A12" />
          <rect x="4" y="9.5" width="28" height="13" rx="6.5" fill="#AEE5FF" stroke="#1A1A12" strokeWidth="2.2" />
          <path d="M12 16H24" stroke="#1A1A12" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'Backgrounds':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="26" height="26" rx="5" fill="#FFFFFF" stroke="#1A1A12" strokeWidth="2.2" />
          <rect x="5" y="5" width="13" height="13" fill="#D2C4FB" />
          <rect x="18" y="18" width="13" height="13" fill="#D2C4FB" />
          <rect x="5" y="5" width="26" height="26" rx="5" stroke="#1A1A12" strokeWidth="2.2" />
        </svg>
      );
    case 'Illustrations':
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M18 5L21 13L29 14L23 19.5L24.5 28L18 24L11.5 28L13 19.5L7 14L15 13L18 5Z"
            fill="#FFC899"
            stroke="#1A1A12"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="13" cy="18" r="7" fill="#9EE37D" stroke="#1A1A12" strokeWidth="2.2" />
          <circle cx="23" cy="18" r="7" fill="#FFB6C1" stroke="#1A1A12" strokeWidth="2.2" />
        </svg>
      );
  }
}
