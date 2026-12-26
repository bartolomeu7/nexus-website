import { useCallback, useEffect, useState } from "react";
import { SignInButton, useAuth } from "@clerk/react";
import { Page } from "@/components/Page";
import { day, planText, type Account as Data } from "@/lib/account.mjs";
import { brl } from "@/lib/appData.mjs";

const OFFLINE = "Não foi possível falar com o servidor. Tente de novo em instantes.";

export default function Account() {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);

  const call = useCallback(async (path: string, init?: RequestInit) =>
    fetch(`/api/app/${path}`, { ...init, headers: { Authorization: `Bearer ${await getToken()}`, "Content-Type": "application/json" } }), [getToken]);

  const load = useCallback(async () => {
    setError("");
    try {
      const r = await call("account");
      if (!r.ok) throw new Error(String(r.status));
      setData(await r.json());
    } catch {
      setError(OFFLINE);
    }
  }, [call]);

  useEffect(() => {
    if (isSignedIn) load();
    else setData(null); // saiu da conta: não deixa os dados na tela
  }, [isSignedIn, load]);

  const release = async () => {
    setBusy(true);
    try {
      const r = await call("device", { method: "POST", body: JSON.stringify({ action: "unbind" }) });
      // 429 = limite de trocas: a conta recarregada já mostra a data.
      if (!r.ok && r.status !== 429) throw new Error(String(r.status));
      setAsking(false);
      await load();
    } catch {
      setError(OFFLINE);
    }
    setBusy(false);
  };

  const plan = data && planText(data);
  return (
    <Page title="Minha conta" lead="Seu plano, seu aparelho e suas compras.">
      <div className="account">
        {error && (
          <p role="alert">{error} <button type="button" onClick={load}>Tentar de novo</button></p>
        )}
        {isLoaded && !isSignedIn && (
          <>
            <p>Entre com a mesma conta que você usa no aplicativo.</p>
            <SignInButton mode="modal"><button type="button" className="btn">Entrar</button></SignInButton>
          </>
        )}
        {(!isLoaded || (isSignedIn && !data && !error)) && <p role="status">Carregando...</p>}

        {data && plan && (
          <>
            <section>
              <h2>Plano</h2>
              <p className="value">{plan.title}</p>
              <p>{plan.text}</p>
            </section>

            <section>
              <h2>Aparelho</h2>
              {data.device.bound ? (
                <>
                  <p className="value">1 aparelho vinculado</p>
                  {data.device.seenAt && <p>Último uso em {day(data.device.seenAt)}.</p>}
                  {data.device.nextSwapAt ? (
                    <p>Você já trocou de aparelho há pouco. A próxima troca abre em {day(data.device.nextSwapAt)}.</p>
                  ) : asking ? (
                    <div className="ask">
                      <p>O celular atual perde o acesso em até 6 horas. Depois disso, a próxima troca só abre em 30 dias.</p>
                      <button type="button" className="btn" disabled={busy} onClick={release}>{busy ? "Liberando..." : "Liberar aparelho"}</button>
                      <button type="button" className="btn ghost" disabled={busy} onClick={() => setAsking(false)}>Cancelar</button>
                    </div>
                  ) : (
                    <button type="button" className="btn ghost" onClick={() => setAsking(true)}>Trocar de celular</button>
                  )}
                </>
              ) : (
                <>
                  <p className="value">Nenhum aparelho vinculado</p>
                  <p>Abra o aplicativo no celular que você vai usar e entre com esta conta. O primeiro que abrir fica vinculado.</p>
                </>
              )}
            </section>

            <section>
              <h2>Compras</h2>
              {data.payments.length ? (
                <ul>
                  {data.payments.map((p) => (
                    <li key={p.id}>
                      <span>{p.plan ?? "Plano"}{p.paidAt && <small>{day(p.paidAt)}</small>}</span>
                      <span>{brl(p.amount_cents)}{p.status === "refunded" && <small>Devolvido</small>}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Você ainda não comprou nenhum plano. A compra é feita dentro do aplicativo, por Pix.</p>
              )}
            </section>
          </>
        )}
      </div>
    </Page>
  );
}
