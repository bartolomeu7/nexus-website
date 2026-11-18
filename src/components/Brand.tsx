import { site } from "@/lib/site";

/** Logo horizontal oficial: escudo com gradiente roxo→teal + wordmark NEXUS (roxo) QG (teal). */
export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return <img src="/brand/logo.svg" alt="Nexus QG" className={className} width={631} height={129} />;
}

/** Só o escudo. */
export function Shield({ className = "h-10 w-10" }: { className?: string }) {
  return <img src="/brand/icon.svg" alt="" aria-hidden="true" className={className} />;
}

/** Tagline com pontos e "GAMERS BR" em teal + selo M entre duas linhas (mesma assinatura do app). */
export function Signature({ className = "" }: { className?: string }) {
  const parts = site.tagline.split(" • ");
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`} role="img" aria-label="Chat, voz, comunidade, gamers BR">
      <p aria-hidden="true" className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-muted-foreground whitespace-nowrap">
        {parts.map((p, i) => (
          <span key={p}>
            {i > 0 && <span className="mx-[0.55em] text-accent">•</span>}
            <span className={i === parts.length - 1 ? "text-accent" : ""}>{p}</span>
          </span>
        ))}
      </p>
      <img src="/brand/signature.svg" alt="" aria-hidden="true" className="w-[220px] max-w-[80%] h-auto" />
    </div>
  );
}
