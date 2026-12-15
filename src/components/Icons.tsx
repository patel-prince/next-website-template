import type { IconBaseProps } from "react-icons";
import {
  LuArrowRight,
  LuCalculator,
  LuCheck,
  LuChevronDown,
  LuCircleCheck,
  LuClock,
  LuDroplets,
  LuFan,
  LuFlaskConical,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMessageCircle,
  LuMinus,
  LuMoon,
  LuMoveHorizontal,
  LuPhone,
  LuPlus,
  LuShieldCheck,
  LuSparkles,
  LuSprout,
  LuStar,
  LuSun,
  LuThermometer,
  LuUserCheck,
  LuWind,
  LuX,
} from "react-icons/lu";

export function LeafLogoIcon({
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
      <path
        d="M17.2 29.5C17.2 29.5 6.5 25.6 6.5 15.2C6.5 10 11.2 6 17.2 6C17.2 12.8 17.2 29.5 17.2 29.5Z"
        fill="var(--primary)"
      />
      <path
        d="M18.8 29.5C18.8 29.5 29.5 24.8 29.5 13.8C29.5 9.2 25.2 6 19.6 6C19.6 12.8 18.8 29.5 18.8 29.5Z"
        fill="var(--teal-card)"
      />
      <path
        d="M18 10.5V30.5"
        stroke="var(--primary-foreground)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EcoBadgeIcon(props: IconBaseProps) {
  return <LuSprout aria-hidden="true" {...props} />;
}

export function AirQualityIcon(props: IconBaseProps) {
  return <LuWind aria-hidden="true" {...props} />;
}

export function CheckCircleIcon(props: IconBaseProps) {
  return <LuCircleCheck aria-hidden="true" {...props} />;
}

export function ShieldLeafIcon(props: IconBaseProps) {
  return <LuShieldCheck aria-hidden="true" {...props} />;
}

export function TrustBadgeIcon({
  name,
  className = "h-5 w-5",
}: {
  name: "complete" | "safe" | "staff";
  className?: string;
}) {
  switch (name) {
    case "complete":
      return <LuFlaskConical aria-hidden="true" className={className} />;
    case "safe":
      return <LuSparkles aria-hidden="true" className={className} />;
    case "staff":
      return <LuUserCheck aria-hidden="true" className={className} />;
  }
}

export function ProcessStepIcon({
  name,
  className = "h-5 w-5",
}: {
  name: "shield" | "droplets" | "fan" | "thermometer";
  className?: string;
}) {
  switch (name) {
    case "shield":
      return <LuShieldCheck aria-hidden="true" className={className} />;
    case "droplets":
      return <LuDroplets aria-hidden="true" className={className} />;
    case "fan":
      return <LuFan aria-hidden="true" className={className} />;
    case "thermometer":
      return <LuThermometer aria-hidden="true" className={className} />;
  }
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

export function MenuIcon(props: IconBaseProps) {
  return <LuMenu aria-hidden="true" {...props} />;
}

export function CloseIcon(props: IconBaseProps) {
  return <LuX aria-hidden="true" {...props} />;
}

export function ChatBubbleIcon(props: IconBaseProps) {
  return <LuMessageCircle aria-hidden="true" {...props} />;
}

export function MailIcon(props: IconBaseProps) {
  return <LuMail aria-hidden="true" {...props} />;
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

export function StarIcon(props: IconBaseProps) {
  return <LuStar aria-hidden="true" {...props} />;
}

export function CalculatorIcon(props: IconBaseProps) {
  return <LuCalculator aria-hidden="true" {...props} />;
}

export function MinusIcon(props: IconBaseProps) {
  return <LuMinus aria-hidden="true" {...props} />;
}

export function PlusIcon(props: IconBaseProps) {
  return <LuPlus aria-hidden="true" {...props} />;
}

export function MoveHorizontalIcon(props: IconBaseProps) {
  return <LuMoveHorizontal aria-hidden="true" {...props} />;
}

export function SunIcon(props: IconBaseProps) {
  return <LuSun aria-hidden="true" {...props} />;
}

export function MoonIcon(props: IconBaseProps) {
  return <LuMoon aria-hidden="true" {...props} />;
}
