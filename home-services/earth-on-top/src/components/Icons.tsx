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
  LuUsers,
  LuSettings,
  LuLeaf,
  LuMessageSquare,
  LuCompass,
  LuHardHat,
  LuHouse,
  LuStar,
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
  LuUsers as UsersIcon,
  LuSettings as GearIcon,
  LuLeaf as LeafIcon,
  LuMessageSquare as ChatIcon,
  LuCompass as CompassIcon,
  LuHardHat as HardHatIcon,
  LuHouse as HomeIcon,
  LuStar as StarIcon,
};

export function EarthOnTopLogoMark({
  className = "h-9 w-9",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[var(--text-primary)] ${className}`}
      aria-hidden="true"
    >
      {/* Earth/horizon circle */}
      <circle cx="22" cy="23" r="16" stroke="#39998E" strokeWidth="2.4" />
      <path
        d="M8.5 26C13 23.5 17.5 23.5 22 25.5C26.5 27.5 31 27.5 35.5 25"
        stroke="#39998E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Roofline crown sitting "on top" */}
      <path
        d="M9 19L22 8L35 19"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="15.5" r="2.5" fill="var(--brand-accent)" />
    </svg>
  );
}
