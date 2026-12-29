import { useEffect } from "react";
import { useAuth } from "@clerk/react";
import { forget, readCode, remember, remembered } from "@/lib/referral.mjs";
import { useApi } from "@/lib/useApi";

/** Liga a conta ao influenciador do link assim que a pessoa entra. Falha de rede ou do servidor: tenta na próxima página. */
export function Referral() {
  const { isSignedIn } = useAuth();
  const call = useApi();
  useEffect(() => {
    const fromLink = readCode(location.search);
    if (fromLink) remember(fromLink);
  }, []);
  useEffect(() => {
    const code = isSignedIn && remembered();
    if (!code) return;
    call("referral", { code }).then((r) => {
      if (r.ok || [400, 404, 409].includes(r.status)) forget();
    }, () => {});
  }, [isSignedIn, call]);
  return null;
}
