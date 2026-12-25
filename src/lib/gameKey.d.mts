export const GAME_KEYS: string[];
export function gameKey(e: {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  inField?: boolean;
  onControl?: boolean;
  visible?: boolean;
}): string | null;
