import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 48,
};

/**
 * Modern logo mark for Terra Acquisition Partners.
 * Stylized "T" with horizon base – land/terra, minimal and scalable.
 */
export function Logo({ className, size = "md" }: LogoProps) {
  const box = sizeMap[size];

  return (
    <svg
      width={box}
      height={box}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      {/* Bold T – top bar + stem */}
      <path
        d="M8 9h24v3.5H22V32h-4V12.5H8V9z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      {/* Horizon line (terra / land) */}
      <rect
        x="6"
        y="33"
        width="28"
        height="1.5"
        rx="0.75"
        fill="currentColor"
        fillOpacity="0.45"
      />
    </svg>
  );
}
