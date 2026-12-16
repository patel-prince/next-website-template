import {
  LuPhone,
  LuMail,
  LuMapPin,
  LuClock,
  LuMenu,
  LuX,
  LuChevronDown,
  LuCheck,
  LuArrowRight,
  LuArrowUp,
  LuSun,
  LuMoon,
  LuShieldCheck,
  LuStar,
  LuChevronsLeftRight,
} from "react-icons/lu";

export {
  LuPhone as PhoneIcon,
  LuMail as MailIcon,
  LuMapPin as MapPinIcon,
  LuClock as ClockIcon,
  LuMenu as MenuIcon,
  LuX as CloseIcon,
  LuChevronDown as ChevronDownIcon,
  LuCheck as CheckIcon,
  LuArrowRight as ArrowRightIcon,
  LuArrowUp as ArrowUpIcon,
  LuSun as SunIcon,
  LuMoon as MoonIcon,
  LuShieldCheck as ShieldCheckIcon,
  LuStar as StarIcon,
  LuChevronsLeftRight as SliderArrowsIcon,
};

export function BrightSkyLogoMark({
  className = "h-9 w-12",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 52 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[var(--text-primary)] ${className}`}
      aria-hidden="true"
    >
      {/* Rising sky sun arc */}
      <path
        d="M16 14C18.5 9.5 22.5 7 26 7C29.5 7 33.5 9.5 36 14"
        stroke="var(--brand-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Crisp architectural gable roofline */}
      <path
        d="M5 29L26 11L47 29"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Integrated 2x2 skylight window */}
      <rect
        x="21"
        y="21"
        width="10"
        height="10"
        stroke="var(--brand-accent)"
        strokeWidth="2"
      />
      <line
        x1="26"
        y1="21"
        x2="26"
        y2="31"
        stroke="var(--brand-accent)"
        strokeWidth="1.6"
      />
      <line
        x1="21"
        y1="26"
        x2="31"
        y2="26"
        stroke="var(--brand-accent)"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function ServiceLineArtIcon({
  iconKey,
  className = "h-9 w-9",
}: {
  iconKey: string;
  className?: string;
}) {
  switch (iconKey) {
    case "repair":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M8 34L22 14L40 34H8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M22 22L28 30M18 28H26"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tiled":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M10 34L18 14H34L40 34H10Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M24 14V34M14 24H37"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "slate":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <polygon
            points="8,32 18,14 40,14 30,32"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M13 23H35M23 14L18 23M31 14L26 23"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "flat":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <polygon
            points="8,22 24,14 40,22 24,30"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 22V28L24 36L40 28V22"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "leak":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <circle
            cx="21"
            cy="21"
            r="10"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M28.5 28.5L38 38"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M21 16C21 16 18 20 18 22C18 23.7 19.3 25 21 25C22.7 25 24 23.7 24 22C24 20 21 16 21 16Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "ridge":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M8 30L24 16L40 30"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 34L24 25L34 34"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "flashing":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <ellipse
            cx="16"
            cy="24"
            rx="5"
            ry="9"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 15H34C37 15 39 19 39 24C39 29 37 33 34 33H16"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "chimney":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="16"
            y="16"
            width="16"
            height="22"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="13"
            y="12"
            width="22"
            height="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 23H32M16 30H32"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "skylight":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <polygon
            points="12,32 18,14 36,14 30,32"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="27"
            y1="14"
            x2="21"
            y2="32"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="15"
            y1="23"
            x2="33"
            y2="23"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "gutter":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M8 18H40V24C40 26 38 28 36 28H12C10 28 8 26 8 24V18Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M34 28V38"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "storm":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M14 26H35C38 26 40 24 40 21C40 18 37.5 16 34.5 16C33.5 12 29.5 10 25 10C20 10 16 13.5 15.5 18C12 18.5 10 21 10 23.5C10 25 11.5 26 14 26Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M25 27L21 34H26L23 40"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 16L19 21M36 16L29 21M12 32L19 27M36 32L29 27"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="11"
            cy="15"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="37"
            cy="15"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="11"
            cy="33"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="37"
            cy="33"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}
