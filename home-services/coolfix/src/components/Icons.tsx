import type { IconBaseProps } from "react-icons";
import {
  LuArrowRight,
  LuBuilding2,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuCircleCheck,
  LuClock,
  LuCpu,
  LuFan,
  LuGauge,
  LuLayoutGrid,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMessageCircle,
  LuMoon,
  LuPhone,
  LuShieldAlert,
  LuShieldCheck,
  LuSnowflake,
  LuStar,
  LuSun,
  LuThermometer,
  LuWind,
  LuWrench,
  LuX,
} from "react-icons/lu";

/**
 * Custom SVG brand logo mark for COOLFIX (circular 4-blade HVAC fan emblem).
 */
export function CoolfixLogoMark({
  className = "h-7 w-7",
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
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8"
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <circle
        cx="18"
        cy="18"
        r="10"
        stroke="var(--foreground)"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="18" r="2.2" fill="var(--primary)" />
      <path
        d="M18 10c2.2 0 3.7 1.5 2.9 3.5-.5 1.3-1.6 2-2.9 2.2V10Z"
        fill="var(--foreground)"
      />
      <path
        d="M26 18c0 2.2-1.5 3.7-3.5 2.9-1.3-.5-2-1.6-2.2-2.9H26Z"
        fill="var(--foreground)"
      />
      <path
        d="M18 26c-2.2 0-3.7-1.5-2.9-3.5.5-1.3 1.6-2 2.9-2.2V26Z"
        fill="var(--foreground)"
      />
      <path
        d="M10 18c0-2.2 1.5-3.7 3.5-2.9 1.3.5 2 1.6 2.2 2.9H10Z"
        fill="var(--foreground)"
      />
    </svg>
  );
}

export function GridActionIcon(props: IconBaseProps) {
  return <LuLayoutGrid aria-hidden="true" {...props} />;
}

export function ChatIcon(props: IconBaseProps) {
  return <LuMessageCircle aria-hidden="true" {...props} />;
}

export function MenuIcon(props: IconBaseProps) {
  return <LuMenu aria-hidden="true" {...props} />;
}

export function CloseIcon(props: IconBaseProps) {
  return <LuX aria-hidden="true" {...props} />;
}

export function ArrowRightIcon(props: IconBaseProps) {
  return <LuArrowRight aria-hidden="true" {...props} />;
}

export function CheckIcon(props: IconBaseProps) {
  return <LuCheck aria-hidden="true" {...props} />;
}

export function CheckCircleIcon(props: IconBaseProps) {
  return <LuCircleCheck aria-hidden="true" {...props} />;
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

export function ShieldAlertIcon(props: IconBaseProps) {
  return <LuShieldAlert aria-hidden="true" {...props} />;
}

export function ShieldCheckIcon(props: IconBaseProps) {
  return <LuShieldCheck aria-hidden="true" {...props} />;
}

export function FanIcon(props: IconBaseProps) {
  return <LuFan aria-hidden="true" {...props} />;
}

export function SnowflakeIcon(props: IconBaseProps) {
  return <LuSnowflake aria-hidden="true" {...props} />;
}

export function GaugeIcon(props: IconBaseProps) {
  return <LuGauge aria-hidden="true" {...props} />;
}

export function CpuIcon(props: IconBaseProps) {
  return <LuCpu aria-hidden="true" {...props} />;
}

export function WrenchIcon(props: IconBaseProps) {
  return <LuWrench aria-hidden="true" {...props} />;
}

export function ThermometerIcon(props: IconBaseProps) {
  return <LuThermometer aria-hidden="true" {...props} />;
}

export function BuildingIcon(props: IconBaseProps) {
  return <LuBuilding2 aria-hidden="true" {...props} />;
}

export function StarIcon(props: IconBaseProps) {
  return <LuStar aria-hidden="true" {...props} />;
}

export function ClockIcon(props: IconBaseProps) {
  return <LuClock aria-hidden="true" {...props} />;
}

export function PhoneIcon(props: IconBaseProps) {
  return <LuPhone aria-hidden="true" {...props} />;
}

export function MailIcon(props: IconBaseProps) {
  return <LuMail aria-hidden="true" {...props} />;
}

export function MapPinIcon(props: IconBaseProps) {
  return <LuMapPin aria-hidden="true" {...props} />;
}

export function WindIcon(props: IconBaseProps) {
  return <LuWind aria-hidden="true" {...props} />;
}

export function SunIcon(props: IconBaseProps) {
  return <LuSun aria-hidden="true" {...props} />;
}

export function MoonIcon(props: IconBaseProps) {
  return <LuMoon aria-hidden="true" {...props} />;
}
