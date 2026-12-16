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
  LuSun,
  LuMoon,
  LuShieldCheck,
  LuPrinter,
  LuShare2,
  LuStar,
  LuDroplets,
  LuFlame,
  LuChevronsLeftRight,
  LuArrowUp,
  LuTriangleAlert,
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
  LuSun as SunIcon,
  LuMoon as MoonIcon,
  LuShieldCheck as ShieldCheckIcon,
  LuPrinter as FaxIcon,
  LuShare2 as SocialIcon,
  LuStar as StarIcon,
  LuDroplets as DropletsIcon,
  LuFlame as FlameIcon,
  LuChevronsLeftRight as SliderArrowsIcon,
  LuArrowUp as ArrowUpIcon,
  LuTriangleAlert as AlertIcon,
};

export function LeakLaughLogoMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="32" cy="24" rx="28" ry="20" fill="var(--brand-primary)" />
      <ellipse
        cx="32"
        cy="24"
        rx="24"
        ry="16"
        stroke="#ffffff"
        strokeWidth="1.75"
        strokeOpacity="0.85"
      />
      {/* Smiling pipe/droplet emblem */}
      <path
        d="M21 20C21 17 24 15 24 15C24 15 27 17 27 20C27 21.7 25.7 23 24 23C22.3 23 21 21.7 21 20Z"
        fill="#ffffff"
      />
      <path
        d="M37 20C37 17 40 15 40 15C40 15 43 17 43 20C43 21.7 41.7 23 40 23C38.3 23 37 21.7 37 20Z"
        fill="#ffffff"
      />
      <path
        d="M22 28C24.5 32.5 39.5 32.5 42 28"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PlumbingPipeLineIcon({
  className = "h-14 w-14",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 12V38C20 44.6 25.4 50 32 50C38.6 50 44 44.6 44 38V28H52"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 12V38C28 40.2 29.8 42 32 42C34.2 42 36 40.2 36 38V20H52"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="17"
        y="9"
        width="14"
        height="4"
        rx="1"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <rect
        x="51"
        y="17"
        width="4"
        height="14"
        rx="1"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function BathroomWrenchLineIcon({
  className = "h-14 w-14",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 48L42 22C41 17.5 43.5 13 48 11.5L44.5 17.5L48.5 21.5L54.5 18C53 22.5 48.5 25 44 24L18 50L16 48Z"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M46 48L24 26L18 23L14 17L17 14L23 18L26 24L48 46L46 48Z"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExcavationLineIcon({
  className = "h-14 w-14",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="14"
        y="42"
        width="26"
        height="8"
        rx="4"
        stroke="currentColor"
        strokeWidth="2.3"
      />
      <path
        d="M18 42V30H30L34 42"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 32L42 18L50 28L47 36L52 38"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="46" r="1.5" fill="currentColor" />
      <circle cx="34" cy="46" r="1.5" fill="currentColor" />
    </svg>
  );
}
