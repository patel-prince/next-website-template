import type { IconBaseProps } from "react-icons";
import {
  LuArrowRight,
  LuAward,
  LuBath,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuClock,
  LuCloudRain,
  LuDollarSign,
  LuDroplets,
  LuFlame,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMoon,
  LuPhone,
  LuShieldCheck,
  LuStar,
  LuSun,
  LuWaves,
  LuWrench,
  LuX,
} from "react-icons/lu";

/**
 * Custom SVG brand logo mark for BLUETAP (geometric monogram + water tap emblem).
 */
export function BlueTapLogoMark({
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
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="4"
        fill="var(--surface)"
        stroke="var(--primary)"
        strokeWidth="1.5"
      />
      <path
        d="M11 11H21C23.8 11 25.5 12.7 25.5 15.2C25.5 17.7 23.8 19.4 21 19.4H14.5V25H11V11Z"
        stroke="var(--primary)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 22C22.5 22 25.5 25 25.5 26.8C25.5 28.1 24.2 29 22.5 29C20.8 29 19.5 28.1 19.5 26.8C19.5 25 22.5 22 22.5 22Z"
        fill="var(--primary)"
      />
    </svg>
  );
}

export function PhoneIcon(props: IconBaseProps) {
  return <LuPhone aria-hidden="true" {...props} />;
}

export function ClockIcon(props: IconBaseProps) {
  return <LuClock aria-hidden="true" {...props} />;
}

export function DollarIcon(props: IconBaseProps) {
  return <LuDollarSign aria-hidden="true" {...props} />;
}

export function ShieldCheckIcon(props: IconBaseProps) {
  return <LuShieldCheck aria-hidden="true" {...props} />;
}

export function StarIcon(props: IconBaseProps) {
  return <LuStar aria-hidden="true" {...props} />;
}

export function ArrowRightIcon(props: IconBaseProps) {
  return <LuArrowRight aria-hidden="true" {...props} />;
}

export function DropletsIcon(props: IconBaseProps) {
  return <LuDroplets aria-hidden="true" {...props} />;
}

export function FlameIcon(props: IconBaseProps) {
  return <LuFlame aria-hidden="true" {...props} />;
}

export function WavesIcon(props: IconBaseProps) {
  return <LuWaves aria-hidden="true" {...props} />;
}

export function BathIcon(props: IconBaseProps) {
  return <LuBath aria-hidden="true" {...props} />;
}

export function CloudRainIcon(props: IconBaseProps) {
  return <LuCloudRain aria-hidden="true" {...props} />;
}

export function WrenchIcon(props: IconBaseProps) {
  return <LuWrench aria-hidden="true" {...props} />;
}

export function MapPinIcon(props: IconBaseProps) {
  return <LuMapPin aria-hidden="true" {...props} />;
}

export function CheckIcon(props: IconBaseProps) {
  return <LuCheck aria-hidden="true" {...props} />;
}

export function AwardIcon(props: IconBaseProps) {
  return <LuAward aria-hidden="true" {...props} />;
}

export function MailIcon(props: IconBaseProps) {
  return <LuMail aria-hidden="true" {...props} />;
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
