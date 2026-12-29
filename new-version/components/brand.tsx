import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { icons, type IconName } from "@/lib/icons";

// Ring segments and quadrant of the lumi symbol, from 01_Logo/05_Symbol (viewBox 0 0 290 290).
export const ringPaths = [
  "M131,0.677C61.988,7.372 7.372,61.988 0.677,131L40.938,131C47.245,84.12 84.12,47.245 131,40.938Z",
  "M0.677,159C7.372,228.012 61.988,282.628 131,289.323L131,249.062C84.12,242.755 47.245,205.88 40.938,159Z",
  "M159,289.323C228.012,282.628 282.628,228.012 289.323,159L249.062,159C242.755,205.88 205.88,242.755 159,249.062Z",
];
export const quadrantPath = "M289.323,131C282.628,61.988 228.012,7.372 159,0.677L159,131Z";

export function LumiSymbol({ className = "", ring = "currentColor", title }: { className?: string; ring?: string; title?: string }) {
  return (
    <svg viewBox="0 0 290 290" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      {ringPaths.map((d) => (
        <path key={d} d={d} fill={ring} />
      ))}
      <path d={quadrantPath} fill="#FA4616" />
    </svg>
  );
}

/** The enlarged symbol that runs off the edge of a surface. Once per layout. */
export function CroppedSymbol({ className = "" }: { className?: string }) {
  return (
    <div className={`cropped-symbol ${className}`} aria-hidden="true">
      <LumiSymbol ring="#ffffff" />
    </div>
  );
}

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`icon ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`arrow ${className}`} aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function WhatsAppGlyph({ className = "" }: { className?: string }) {
  // Drawn on the brand icon grid: 24 units, 1.5 stroke, square ends, one Signal element.
  return (
    <svg viewBox="0 0 24 24" className={`icon ${className}`} aria-hidden="true">
      <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" />
      <path d="M10 10h4v4h-4z" fill="#FA4616" />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "line" | "light" | "line-light";
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

export function Button({ href, children, variant = "solid", className = "", external, ...rest }: ButtonProps) {
  const classes = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      <Arrow />
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={classes} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

/** Small label above a heading: a survey cross, then sentence-case text. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`kicker ${className}`}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M0 6h12M6 0v12" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      {children}
    </p>
  );
}

export function pad(value: number) {
  return String(value).padStart(2, "0");
}
