import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "outline" | "sand";

const styles: Record<Variant, string> = {
  solid: "bg-claret text-cream hover:bg-claret-2",
  outline: "border-[1.5px] border-claret text-claret hover:bg-claret hover:text-cream",
  sand: "bg-sand text-claret hover:bg-gold",
};

export function Button({
  href,
  children,
  variant = "solid",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold tracking-wide transition-colors ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
