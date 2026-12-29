import { useCallback, useEffect, useState } from "react";
import { SignInButton, useAuth, useClerk, useReverification, useUser } from "@clerk/react";
import { isReverificationCancelledError } from "@clerk/react/errors";
import { AccountView } from "@/components/AccountView";
import { Page } from "@/components/Page";
import type { Account as Data } from "@/lib/account.mjs";
import type { Material } from "@/lib/influencer.mjs";
import { OFFLINE, useApi } from "@/lib/useApi";

export default function Account() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const { openUserProfile } = useClerk();
  const call = useApi();
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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
    let done = false;
    try {
      const r = await call("device", { action: "unbind" });
      // 429 = limite de trocas: a conta recarregada já mostra a data.
      if (!r.ok && r.status !== 429) throw new Error(String(r.status));
      await load();
      done = true;
    } catch {
      setError(OFFLINE);
    }
    setBusy(false);
    return done;
  };

  // O servidor recusa se o login não foi confirmado há pouco; o Clerk abre a confirmação e repete o envio.
  const sendPayout = useReverification(async (fields: unknown): Promise<{ ok?: boolean; message?: string }> =>
    (await call("influencer/payout", fields, true)).json());

  const savePayout = async (fields: unknown) => {
    try {
      const r = await sendPayout(fields);
      if (!r?.ok) return r?.message ?? OFFLINE;
    } catch (e) {
      return isReverificationCancelledError(e) ? "Confirme o login para salvar os dados." : OFFLINE;
    }
    await load();
    return "";
  };

  const loadMaterials = useCallback(async () => {
    const r = await call("influencer/materials");
    if (!r.ok) throw new Error(String(r.status));
    return (await r.json()).materials as Material[];
  }, [call]);

  const alert = error && <p role="alert">{error} <button type="button" onClick={load}>Tentar de novo</button></p>;
  if (data && user) {
    return (
      <AccountView
        data={data} error={alert} busy={busy} release={release} savePayout={savePayout} loadMaterials={loadMaterials} manage={() => openUserProfile()}
        person={{ name: user.fullName ?? "", email: user.primaryEmailAddress?.emailAddress ?? "", photo: user.hasImage ? user.imageUrl : undefined }}
      />
    );
  }
  return (
    <Page title="Minha conta" lead="Seu plano, seu aparelho e suas compras.">
      <div className="account">
        {alert}
        {isLoaded && !isSignedIn && (
          <>
            <p>Entre com a mesma conta que você usa no aplicativo.</p>
            <SignInButton mode="modal"><button type="button" className="btn">Entrar</button></SignInButton>
          </>
        )}
        {(!isLoaded || (isSignedIn && !error)) && <p role="status">Carregando...</p>}
      </div>
    </Page>
  );
}
