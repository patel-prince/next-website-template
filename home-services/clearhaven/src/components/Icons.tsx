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
  LuCamera,
  LuWind,
  LuLayers,
  LuWrench,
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
  LuCamera as DroneIcon,
  LuWind as WindIcon,
  LuLayers as LayersIcon,
  LuWrench as WrenchIcon,
  LuChevronsLeftRight as SliderArrowsIcon,
};

export function ClearhavenLogoMark({
  className = "h-8 w-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[var(--text-primary)] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 26L20 10L29 19L35 13L44 26"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 26L20 16L26 22"
        stroke="var(--brand-accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
