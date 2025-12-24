import { cn } from "@/lib/utils";
import { JSX } from "react";

type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "subtitle"
  | "body"
  | "body-sm"
  | "caption"
  | "overline";

type TypographyProps<T extends React.ElementType = "p"> = {
  as?: T;
  variant?: TypographyVariant;
  className?: string;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<T>;

const variantStyles: Record<TypographyVariant, string> = {
  h1: "text-4xl font-bold leading-tight",
  h2: "text-3xl font-semibold",
  h3: "text-2xl font-semibold",
  subtitle: "text-lg font-medium",
  body: "text-base",
  "body-sm": "text-sm",
  caption: "text-xs text-muted-foreground",
  overline: "text-xs uppercase tracking-wide",
};

const tagStyles: Partial<Record<keyof JSX.IntrinsicElements, string>> = {
  h1: "text-4xl font-bold",
  h2: "text-3xl font-semibold",
  h3: "text-2xl font-semibold",
  p: "text-base",
  span: "text-base",
  label: "text-sm font-medium",
};

function isIntrinsicElement(
  element: React.ElementType
): element is keyof JSX.IntrinsicElements {
  return typeof element === "string";
}

export function Typography<T extends React.ElementType = "p">({
  as,
  variant,
  className,
  children,
  ...props
}: TypographyProps<T>) {
  const Component = as || "p";

  const styles = variant
    ? variantStyles[variant]
    : isIntrinsicElement(Component)
    ? tagStyles[Component] ?? "text-base"
    : "text-base";

  return (
    <Component className={cn(styles, className)} {...props}>
      {children}
    </Component>
  );
}
