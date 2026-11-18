import { useEffect, type ReactNode } from "react";

/** Moldura padrão das páginas internas: título, subtítulo e conteúdo centralizado. */
export function Page({ title, lead, children, wide = false }: { title: string; lead?: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    document.title = `${title} • Nexus QG`;
  }, [title]);
  return (
    <div className="bg-hero">
      <div className={`container py-14 md:py-20 ${wide ? "" : "max-w-3xl"}`}>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">{title}</h1>
        {lead && <p className="mt-3 text-lg text-muted-foreground">{lead}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}
