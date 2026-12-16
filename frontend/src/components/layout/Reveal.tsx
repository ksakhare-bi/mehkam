import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Structural wrapper preserved for layout slots. Renders immediately visible
 * without scroll-triggered opacity hiding so no card or section flashes or
 * stays hidden on scroll.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
