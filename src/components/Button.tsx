import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "dark" | "light" | "outline" | "outlineLight";

const base = "inline-block px-7 text-xs font-bold tracking-[0.18em] transition-colors";
const variants: Record<ButtonVariant, string> = {
  dark: "bg-ink py-3.5 text-cream hover:bg-brand-yellow hover:text-ink",
  light: "bg-cream py-3.5 text-ink hover:bg-brand-yellow",
  outline: "border border-ink py-[13px] hover:bg-ink hover:text-cream",
  outlineLight: "border border-cream py-[13px] text-cream hover:bg-cream hover:text-ink",
};

/** Single source for button styling: dark (default), light / outlineLight (on dark bands) and outline. */
export const buttonClass = (variant: ButtonVariant = "dark", extra = "") => `${base} ${variants[variant]} ${extra}`;

type Variant = { variant?: ButtonVariant };

export function Button({ variant, className = "", ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

export function ExternalButton({ variant, className = "", children, ...props }: ComponentProps<"a"> & Variant) {
  return (
    <a className={buttonClass(variant, className)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/** Plain `tel:` / same-tab anchor with button styling. */
export function AnchorButton({ variant, className = "", ...props }: ComponentProps<"a"> & Variant) {
  return <a className={buttonClass(variant, className)} {...props} />;
}
