// Decide se uma tecla acende um botao do celular de demonstracao. Nunca rouba a digitacao de campos.
export const GAME_KEYS = ["w", "a", "s", "d", "r", "g", "c", "f", "1", "2", " "];

export function gameKey({ key, ctrlKey, metaKey, altKey, inField, onControl, visible }) {
  if (ctrlKey || metaKey || altKey || inField || !visible) return null;
  const k = String(key).toLowerCase();
  if (k === " " && onControl) return null; // espaco num botao/link continua clicando
  return GAME_KEYS.includes(k) ? k : null;
}
