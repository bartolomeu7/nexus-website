// Lembra por 30 dias o código do influenciador que veio no link (?ref=CODIGO), até a pessoa entrar na conta.
const KEY = "nexus-ref";
const KEEP_MS = 30 * 86_400_000;

export const readCode = (search) => {
  const code = (new URLSearchParams(search).get("ref") ?? "").toUpperCase();
  return /^[A-Z0-9]{3,20}$/.test(code) ? code : "";
};

// Navegador sem armazenamento (janela privada, bloqueio): o código só não é lembrado.
export function remember(code, store = globalThis.localStorage, now = Date.now()) {
  try { store.setItem(KEY, JSON.stringify({ code, at: now })); } catch { /* segue sem lembrar */ }
}

export function remembered(store = globalThis.localStorage, now = Date.now()) {
  try {
    const { code, at } = JSON.parse(store.getItem(KEY));
    return now - at < KEEP_MS ? readCode(`?ref=${code}`) : "";
  } catch {
    return "";
  }
}

export function forget(store = globalThis.localStorage) {
  try { store.removeItem(KEY); } catch { /* nada guardado */ }
}
