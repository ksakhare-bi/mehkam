export function DiamondDivider({ light = false }: { light?: boolean }) {
  const lineColor = light ? "bg-gold/50" : "bg-gold/60";
  return (
    <div className="flex items-center justify-center gap-3 my-5" aria-hidden="true">
      <span className={`h-px w-10 ${lineColor}`} />
      <span className="text-gold text-xs leading-none">◆</span>
      <span className={`h-px w-10 ${lineColor}`} />
    </div>
  );
}
