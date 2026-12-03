import type { ComponentPropsWithoutRef } from "react";

type Appearance = { variant?: "primary" | "secondary" };
type ButtonProps = ComponentPropsWithoutRef<"button"> & Appearance;
type LinkProps = ComponentPropsWithoutRef<"a"> & Appearance & { href: string };

function classes(variant: Appearance["variant"] = "primary", extra = "") {
  return ["ds-button", "ds-button--" + variant, extra].filter(Boolean).join(" ");
}

export function Button({ variant, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={classes(variant, className)} {...props} />;
}
export function ButtonLink({ variant, className, ...props }: LinkProps) {
  return <a className={classes(variant, className)} {...props} />;
}
export function Badge({ className = "", ...props }: ComponentPropsWithoutRef<"span">) {
  return <span className={("ds-badge " + className).trim()} {...props} />;
}
