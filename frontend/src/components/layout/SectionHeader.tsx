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
    <div
      className={
        isCentered ? "text-center max-w-2xl mx-auto" : "text-left max-w-2xl"
      }
    >
      <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>
      <h2
        className={`mt-3 font-display heading-h2 font-medium tracking-[-0.015em] ${
          light ? "text-cream" : "text-royal"
        }`}
      >
        {title}
      </h2>
      {isCentered ? (
        <div
          className="flex items-center justify-center gap-3 my-5"
          aria-hidden="true"
        >
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-gold text-xs leading-none">◆</span>
          <span className="h-px w-10 bg-gold/60" />
        </div>
      ) : (
        <div className="flex items-center gap-3 my-5" aria-hidden="true">
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-gold text-xs leading-none">◆</span>
        </div>
      )}
      {subtitle ? (
        <p
          className={`text-sm md:text-base font-light leading-relaxed max-w-[65ch] ${
            isCentered ? "mx-auto" : ""
          } ${light ? "text-ivory/85" : "text-charcoal/85"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
