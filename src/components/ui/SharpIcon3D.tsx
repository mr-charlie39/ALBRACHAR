import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type SharpIconTone =
  | "blue"
  | "royal"
  | "teal"
  | "cyan"
  | "amber"
  | "violet"
  | "navy"
  | "emerald"
  | "white";

interface SharpIcon3DProps {
  icon: LucideIcon;
  tone?: SharpIconTone;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const toneStyles: Record<SharpIconTone, string> = {
  blue: "bg-[#0A24B5] text-white border-[#0A194E] shadow-[3px_3px_0px_#0A194E]",
  royal: "bg-[#0A24B5] text-white border-[#0A194E] shadow-[3px_3px_0px_#00D4C8]",
  teal: "bg-[#0B4646] text-white border-[#0A194E] shadow-[3px_3px_0px_#00D4C8]",
  cyan: "bg-[#00D4C8] text-[#0A194E] border-[#0A194E] shadow-[3px_3px_0px_#0A194E]",
  amber: "bg-[#F5B700] text-[#0A194E] border-[#0A194E] shadow-[3px_3px_0px_#0A194E]",
  violet: "bg-[#5B4FE9] text-white border-[#0A194E] shadow-[3px_3px_0px_#0A194E]",
  navy: "bg-[#0A194E] text-white border-[#0A194E] shadow-[3px_3px_0px_#00D4C8]",
  emerald: "bg-[#059669] text-white border-[#0A194E] shadow-[3px_3px_0px_#0A194E]",
  white: "bg-white text-[#0A194E] border-[#0A194E] shadow-[3px_3px_0px_#0A24B5]",
};

const sizeStyles: Record<
  NonNullable<SharpIcon3DProps["size"]>,
  { box: string; icon: string }
> = {
  sm: { box: "h-9 w-9 rounded-lg", icon: "h-4 w-4" },
  md: { box: "h-11 w-11 rounded-xl", icon: "h-5 w-5" },
  lg: { box: "h-14 w-14 rounded-xl", icon: "h-6 w-6" },
};

export function SharpIcon3D({
  icon: Icon,
  tone = "royal",
  size = "md",
  className,
}: SharpIcon3DProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center border-2 transition-transform duration-200",
        toneStyles[tone],
        sizeStyles[size].box,
        className
      )}
    >
      <Icon className={sizeStyles[size].icon} strokeWidth={2.2} />
    </div>
  );
}
