import * as React from "react";
import { cn, initials, colorFromString } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "xs" | "sm" | "md" | "lg";
}

const sizeMap = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-12 w-12 text-base",
};

export function Avatar({ name, size = "md", className, style, ...props }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-semibold text-white ring-2 ring-background",
        sizeMap[size],
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${colorFromString(name)}, ${colorFromString(
          name + "x"
        )})`,
        ...style,
      }}
      title={name}
      {...props}
    >
      {initials(name)}
    </div>
  );
}

export function AvatarStack({
  names,
  max = 4,
  size = "sm",
}: {
  names: string[];
  max?: number;
  size?: AvatarProps["size"];
}) {
  const shown = names.slice(0, max);
  const extra = names.length - shown.length;
  return (
    <div className="flex -space-x-2">
      {shown.map((n) => (
        <Avatar key={n} name={n} size={size} />
      ))}
      {extra > 0 && (
        <div
          className={cn(
            "flex items-center justify-center rounded-full bg-secondary font-medium text-muted-foreground ring-2 ring-background",
            sizeMap[size ?? "sm"]
          )}
        >
          +{extra}
        </div>
      )}
    </div>
  );
}
