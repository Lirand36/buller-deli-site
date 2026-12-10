import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-block bg-ink px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-cream transition-colors hover:bg-brand-yellow hover:text-ink";

export function Button({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${base} ${className}`} {...props} />;
}

export function ExternalButton({ className = "", children, ...props }: ComponentProps<"a">) {
  return (
    <a className={`${base} ${className}`} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
