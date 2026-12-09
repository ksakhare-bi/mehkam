import { DiamondDivider } from "./DiamondDivider";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  return (
    <div className={isCentered ? "text-center max-w-2xl mx-auto" : "text-left max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-4xl md:text-5xl leading-[1.1] ${
          light ? "text-cream" : "text-royal"
        }`}
      >
        {title}
      </h2>
      {isCentered ? (
        <DiamondDivider light={light} />
      ) : (
        <div className="flex items-center gap-3 my-5" aria-hidden="true">
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-gold text-xs leading-none">◆</span>
        </div>
      )}
      {subtitle ? (
        <p
          className={`text-sm md:text-base leading-relaxed font-light ${
            light ? "text-ivory/85" : "text-charcoal/80"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
