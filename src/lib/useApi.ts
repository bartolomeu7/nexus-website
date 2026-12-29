import { useCallback } from "react";
import { useAuth } from "@clerk/react";

export const OFFLINE = "Não foi possível falar com o servidor. Tente de novo em instantes.";

/** Chama a API do aplicativo como a pessoa que está logada. `fresh` busca um token novo, que já diz se o login foi confirmado agora. */
export function useApi() {
  const { getToken } = useAuth();
  return useCallback(async (path: string, body?: unknown, fresh = false) =>
    fetch(`/api/app/${path}`, {
      method: body ? "POST" : "GET",
      body: body ? JSON.stringify(body) : undefined,
      headers: { Authorization: `Bearer ${await getToken({ skipCache: fresh })}`, "Content-Type": "application/json" },
    }), [getToken]);
}
