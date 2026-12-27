import { useCallback } from "react";
import { useAuth } from "@clerk/react";

export const OFFLINE = "Não foi possível falar com o servidor. Tente de novo em instantes.";

/** Chama a API do aplicativo como a pessoa que está logada. */
export function useApi() {
  const { getToken } = useAuth();
  return useCallback(async (path: string, body?: unknown) =>
    fetch(`/api/app/${path}`, {
      method: body ? "POST" : "GET",
      body: body ? JSON.stringify(body) : undefined,
      headers: { Authorization: `Bearer ${await getToken()}`, "Content-Type": "application/json" },
    }), [getToken]);
}
