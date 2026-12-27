/** Marca: o icone do app + o nome, como no site. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display leading-none ${className}`}>
      <img src="/brand/mobile.svg" alt="" width={36} height={36} className="h-9 w-9" />
      <span className="text-base sm:text-lg font-extrabold whitespace-nowrap">Nexus QG Mobile</span>
    </span>
  );
}
