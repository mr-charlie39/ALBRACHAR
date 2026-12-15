import { cn } from "@/lib/utils";

interface SectionShellProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "navy" | "soft" | "grid";
  containerClassName?: string;
  as?: "section" | "div" | "article";
  compact?: boolean;
}

export function SectionShell({
  variant = "default",
  className,
  containerClassName,
  as: Component = "section",
  compact = false,
  children,
  ...props
}: SectionShellProps) {
  const variantClasses = {
    default: "bg-white text-[#101827]",
    soft: "bg-[#F8FAFC] text-[#101827] border-y border-[var(--color-border)]",
    navy: "bg-[#F8FAFC] text-[#101827] border-y border-[var(--color-border)]",
    grid: "bg-white text-[#101827] bg-tech-grid",
  };

  return (
    <Component
      className={cn(
        variantClasses[variant],
        compact ? "py-14 sm:py-20" : "py-[clamp(72px,9vw,124px)]",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-[1340px] px-5 sm:px-8 lg:px-14",
          containerClassName
        )}
      >
        {children}
      </div>
    </Component>
  );
}
