import type { IconBaseProps } from "react-icons";
import {
  LuArrowRight,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuClock,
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
 * Custom SVG brand logo mark for Plumbly (neighborhood porch roof + plumbing droplet).
 */
export function PlumblyLogoMark({
  className = "h-9 w-9",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 18L20 6L35 18"
        stroke="var(--olive)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="9"
        y="18"
        width="22"
        height="16"
        rx="2"
        fill="var(--surface)"
        stroke="var(--olive)"
        strokeWidth="2"
      />
      <path
        d="M20 21C20 21 15.5 25.5 15.5 28.2C15.5 30.6 17.5 32.2 20 32.2C22.5 32.2 24.5 30.6 24.5 28.2C24.5 25.5 20 21 20 21Z"
        fill="var(--olive)"
      />
    </svg>
  );
}

export function DropletsIcon(props: IconBaseProps) {
  return <LuDroplets aria-hidden="true" {...props} />;
}

export function WavesIcon(props: IconBaseProps) {
  return <LuWaves aria-hidden="true" {...props} />;
}

export function FlameIcon(props: IconBaseProps) {
  return <LuFlame aria-hidden="true" {...props} />;
}

export function WrenchIcon(props: IconBaseProps) {
  return <LuWrench aria-hidden="true" {...props} />;
}

export function PhoneIcon(props: IconBaseProps) {
  return <LuPhone aria-hidden="true" {...props} />;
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

export function ShieldCheckIcon(props: IconBaseProps) {
  return <LuShieldCheck aria-hidden="true" {...props} />;
}

export function StarIcon(props: IconBaseProps) {
  return <LuStar aria-hidden="true" {...props} />;
}

export function CheckIcon(props: IconBaseProps) {
  return <LuCheck aria-hidden="true" {...props} />;
}

export function ArrowRightIcon(props: IconBaseProps) {
  return <LuArrowRight aria-hidden="true" {...props} />;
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
