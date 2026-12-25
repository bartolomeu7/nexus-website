/** Marca: o icone do app + o nome, como no site. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display leading-none ${className}`}>
      <img src="/brand/mobile.svg" alt="" width={36} height={36} className="h-9 w-9" />
      <span className="text-[13px] sm:text-[17px] font-bold tracking-tight whitespace-nowrap">
        NEXUS QG <span className="text-accent">MOBILE</span>
      </span>
    </span>
  );
}
