import { Divider } from "@/components/ornaments/Divider";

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
        className={`mt-3 font-display heading-h2 ${
          light ? "text-cream" : "text-royal"
        }`}
      >
        {title}
      </h2>
      {isCentered ? (
        <Divider light={light} />
      ) : (
        <div className="flex items-center gap-3 my-5 text-gold" aria-hidden="true">
          <span className="h-px w-12 bg-current opacity-60" />
          <span className="text-xs leading-none">◆</span>
        </div>
      )}
      {subtitle ? (
        <p
          className={`text-base leading-relaxed max-w-[65ch] ${
            isCentered ? "mx-auto" : ""
          } ${light ? "text-ivory/85" : "text-charcoal/85"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
