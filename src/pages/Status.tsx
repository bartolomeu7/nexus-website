import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, AlertTriangle, Wrench, HelpCircle, RefreshCw } from "lucide-react";
import { Page } from "@/components/Page";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

interface StatusData {
  status: "operational" | "degraded" | "maintenance";
  maintenance: string | null;
  announcement: string | null;
  components: { id: string; name: string; ok: boolean }[];
  version: string;
  checked_at: string;
}

const view = {
  operational: { icon: CheckCircle2, text: "Todos os sistemas operando normalmente", cls: "text-accent border-accent/40" },
  degraded: { icon: AlertTriangle, text: "Instabilidade em parte do serviço", cls: "text-yellow-400 border-yellow-400/40" },
  maintenance: { icon: Wrench, text: "Em manutenção programada", cls: "text-[#8f84ff] border-primary/50" },
} as const;

export default function Status() {
  const [data, setData] = useState<StatusData | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch(site.statusUrl, { cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error(String(r.status));
      setData((await r.json()) as StatusData);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 60_000);
    return () => clearInterval(t);
  }, [load]);

  const v = data ? view[data.status] : null;
  const Icon = v?.icon ?? HelpCircle;

  return (
    <Page title="Status do serviço" lead="Estado atual do chat, do servidor de voz e do Sistema Nexus.">
      <div aria-live="polite">
        {error && !data ? (
          <div className="rounded-xl border border-destructive/50 p-6 flex gap-4">
            <AlertTriangle className="h-8 w-8 text-destructive shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Não foi possível consultar o status agora</p>
              <p className="text-sm text-muted-foreground mt-1">Isso pode ser um problema na sua conexão ou no serviço. Tente novamente em instantes.</p>
            </div>
          </div>
        ) : data && v ? (
          <>
            <div className={`rounded-xl border p-6 flex items-center gap-4 bg-card ${v.cls}`}>
              <Icon className="h-9 w-9 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xl font-semibold text-foreground">{v.text}</p>
                {data.maintenance && <p className="text-sm text-muted-foreground mt-1">{data.maintenance}</p>}
              </div>
            </div>
            {data.announcement && (
              <p className="mt-4 rounded-lg border border-border bg-card/60 p-4 text-sm">{data.announcement}</p>
            )}
            <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-card/60">
              {data.components.map((c) => (
                <li key={c.id} className="flex items-center justify-between px-5 py-4">
                  <span>{c.name}</span>
                  <span className={`flex items-center gap-2 text-sm ${c.ok ? "text-accent" : "text-destructive"}`}>
                    {c.ok ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <AlertTriangle className="h-4 w-4" aria-hidden="true" />}
                    {c.ok ? "Operacional" : "Com problema"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Servidor versão {data.version} • verificado às {new Date(data.checked_at).toLocaleTimeString("pt-BR")}
            </p>
          </>
        ) : (
          <p className="text-muted-foreground">Consultando…</p>
        )}
      </div>
      <button onClick={load} disabled={loading} className={`${buttonVariants({ variant: "outline" })} mt-6`}>
        <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" /> Atualizar
      </button>
    </Page>
  );
}
