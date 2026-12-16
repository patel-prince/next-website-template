import type { IconBaseProps } from "react-icons";
import {
  LuCalendar,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuClipboardList,
  LuClock,
  LuHeadphones,
  LuLayoutGrid,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMoon,
  LuPhone,
  LuSettings,
  LuShieldCheck,
  LuSparkles,
  LuStar,
  LuSun,
  LuUserCheck,
  LuWrench,
  LuX,
  LuZap,
} from "react-icons/lu";

/**
 * Custom SVG brand logo mark for NOVAAIR (sharp-angled geometric snowflake & airflow emblem).
 */
export function NovaAirLogoMark({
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
      <rect width="36" height="36" fill="var(--navy)" />
      <path
        d="M18 5V31M5 18H31M8.8 8.8L27.2 27.2M27.2 8.8L8.8 27.2"
        stroke="var(--navy-foreground)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <rect x="14" y="14" width="8" height="8" fill="var(--primary)" />
      <rect
        x="16.5"
        y="16.5"
        width="3"
        height="3"
        fill="var(--navy-foreground)"
      />
    </svg>
  );
}

export function PhoneIcon(props: IconBaseProps) {
  return <LuPhone aria-hidden="true" {...props} />;
}

export function MapPinIcon(props: IconBaseProps) {
  return <LuMapPin aria-hidden="true" {...props} />;
}

export function ClockIcon(props: IconBaseProps) {
  return <LuClock aria-hidden="true" {...props} />;
}

export function CalendarIcon(props: IconBaseProps) {
  return <LuCalendar aria-hidden="true" {...props} />;
}

export function ShieldCheckIcon(props: IconBaseProps) {
  return <LuShieldCheck aria-hidden="true" {...props} />;
}

export function UserCheckIcon(props: IconBaseProps) {
  return <LuUserCheck aria-hidden="true" {...props} />;
}

export function HeadphonesIcon(props: IconBaseProps) {
  return <LuHeadphones aria-hidden="true" {...props} />;
}

export function WrenchIcon(props: IconBaseProps) {
  return <LuWrench aria-hidden="true" {...props} />;
}

export function SettingsIcon(props: IconBaseProps) {
  return <LuSettings aria-hidden="true" {...props} />;
}

export function SparklesIcon(props: IconBaseProps) {
  return <LuSparkles aria-hidden="true" {...props} />;
}

export function ClipboardIcon(props: IconBaseProps) {
  return <LuClipboardList aria-hidden="true" {...props} />;
}

export function GridIcon(props: IconBaseProps) {
  return <LuLayoutGrid aria-hidden="true" {...props} />;
}

export function ZapIcon(props: IconBaseProps) {
  return <LuZap aria-hidden="true" {...props} />;
}

export function CheckIcon(props: IconBaseProps) {
  return <LuCheck aria-hidden="true" {...props} />;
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

export function ChevronDownIcon(props: IconBaseProps) {
  return <LuChevronDown aria-hidden="true" {...props} />;
}

export function ChevronLeftIcon(props: IconBaseProps) {
  return <LuChevronLeft aria-hidden="true" {...props} />;
}

export function ChevronRightIcon(props: IconBaseProps) {
  return <LuChevronRight aria-hidden="true" {...props} />;
}

export function MailIcon(props: IconBaseProps) {
  return <LuMail aria-hidden="true" {...props} />;
}

export function StarIcon(props: IconBaseProps) {
  return <LuStar aria-hidden="true" {...props} />;
}
