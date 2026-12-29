import type { InfluencerPanel } from "./influencer.mjs";

export type Account = {
  status: string;
  active: boolean;
  plan: string | null;
  endsAt: string | null;
  device: { bound: boolean; seenAt: string | null; nextSwapAt: string | null };
  payments: { id: string; plan: string | null; amount_cents: number; status: string; paidAt: string | null }[];
  /** Só para quem está no plano Influenciador. */
  influencer?: InfluencerPanel | null;
  /** Já está ligada a um influenciador: o campo de código some. */
  referred?: boolean;
};
export function day(iso: string): string;
export function daysLeft(endsAt: string, now?: number): number;
export function planText(account: Pick<Account, "status" | "active" | "plan" | "endsAt">, now?: number): { title: string; text: string };
