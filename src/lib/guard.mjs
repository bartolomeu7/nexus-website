// Só dissuade: o menu do navegador, o "view-source:" e o repositório continuam abrindo o código.
export function blockedKey({ key, code, ctrlKey, metaKey, shiftKey, altKey }) {
  if (key === "F12") return true;
  // Ctrl+Shift (Windows/Linux) ou Cmd+Option (Mac). Ctrl+Alt sozinho é o AltGr do teclado ABNT2.
  if ((ctrlKey && shiftKey) || (metaKey && (altKey || shiftKey))) {
    if (["KeyI", "KeyJ", "KeyC", "KeyK", "KeyE"].includes(code)) return true;
  }
  // Ver código-fonte: Ctrl+U, Cmd+U, Cmd+Option+U.
  return code === "KeyU" && !shiftKey && (metaKey || (ctrlKey && !altKey));
}

export function guard(win = window) {
  win.addEventListener("contextmenu", (e) => {
    // Nos campos fica liberado: colar senha e usar o gerenciador de senhas.
    if (!e.target.closest?.("input, textarea, [contenteditable]")) e.preventDefault();
  }, true);
  win.addEventListener("keydown", (e) => {
    if (blockedKey(e)) e.preventDefault();
  }, true);
}
