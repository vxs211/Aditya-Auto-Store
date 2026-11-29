import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

interface SectionHeadingProps extends Omit<ComponentProps<"div">, "title"> {
  as?: "h1" | "h2";
  align?: "center" | "left";
  title: ReactNode;
}

export function SectionHeading({
  align = "left",
  as: Tag = "h2",
  className,
  title,
  ...props
}: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-2", align === "center" && "text-center", className)} {...props}>
      <Tag className="font-heading text-h2">{title}</Tag>
    </div>
  );
}
