import type { IconBaseProps } from "react-icons";
import {
  LuArrowRight,
  LuCalendar,
  LuCheck,
  LuChevronDown,
  LuClock,
  LuDroplets,
  LuFlame,
  LuGauge,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMoon,
  LuPhone,
  LuSearch,
  LuShieldAlert,
  LuShieldCheck,
  LuStar,
  LuSun,
  LuWaves,
  LuWrench,
  LuX,
} from "react-icons/lu";

/**
 * Custom SVG brand logo mark for FLOWFIX (water droplet & precision valve emblem).
 */
export function FlowFixLogoMark({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="36" height="36" rx="7" fill="var(--navy)" />
      <path
        d="M18 6.5C18 6.5 10.5 15.2 10.5 20.5C10.5 24.64 13.86 28 18 28C22.14 28 25.5 24.64 25.5 20.5C25.5 15.2 18 6.5 18 6.5Z"
        fill="var(--primary)"
      />
      <path
        d="M15.2 21.2C15.2 22.9 16.4 24.2 18 24.4"
        stroke="var(--primary-foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="9.5" r="3" fill="var(--accent)" />
    </svg>
  );
}

export function DropletsIcon(props: IconBaseProps) {
  return <LuDroplets aria-hidden="true" {...props} />;
}

export function WrenchIcon(props: IconBaseProps) {
  return <LuWrench aria-hidden="true" {...props} />;
}

export function FlameIcon(props: IconBaseProps) {
  return <LuFlame aria-hidden="true" {...props} />;
}

export function GaugeIcon(props: IconBaseProps) {
  return <LuGauge aria-hidden="true" {...props} />;
}

export function WavesIcon(props: IconBaseProps) {
  return <LuWaves aria-hidden="true" {...props} />;
}

export function SearchIcon(props: IconBaseProps) {
  return <LuSearch aria-hidden="true" {...props} />;
}

export function ShieldCheckIcon(props: IconBaseProps) {
  return <LuShieldCheck aria-hidden="true" {...props} />;
}

export function ShieldAlertIcon(props: IconBaseProps) {
  return <LuShieldAlert aria-hidden="true" {...props} />;
}

export function PhoneIcon(props: IconBaseProps) {
  return <LuPhone aria-hidden="true" {...props} />;
}

export function CalendarIcon(props: IconBaseProps) {
  return <LuCalendar aria-hidden="true" {...props} />;
}

export function ClockIcon(props: IconBaseProps) {
  return <LuClock aria-hidden="true" {...props} />;
}

export function MapPinIcon(props: IconBaseProps) {
  return <LuMapPin aria-hidden="true" {...props} />;
}

export function MailIcon(props: IconBaseProps) {
  return <LuMail aria-hidden="true" {...props} />;
}

export function CheckIcon(props: IconBaseProps) {
  return <LuCheck aria-hidden="true" {...props} />;
}

export function StarIcon(props: IconBaseProps) {
  return <LuStar aria-hidden="true" {...props} />;
}

export function ArrowRightIcon(props: IconBaseProps) {
  return <LuArrowRight aria-hidden="true" {...props} />;
}

export function ChevronDownIcon(props: IconBaseProps) {
  return <LuChevronDown aria-hidden="true" {...props} />;
}

export function MenuIcon(props: IconBaseProps) {
  return <LuMenu aria-hidden="true" {...props} />;
}

export function CloseIcon(props: IconBaseProps) {
  return <LuX aria-hidden="true" {...props} />;
}

export function SunIcon(props: IconBaseProps) {
  return <LuSun aria-hidden="true" {...props} />;
}

export function MoonIcon(props: IconBaseProps) {
  return <LuMoon aria-hidden="true" {...props} />;
}
