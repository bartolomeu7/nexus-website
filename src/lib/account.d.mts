export type Account = {
  status: string;
  active: boolean;
  plan: string | null;
  endsAt: string | null;
  device: { bound: boolean; seenAt: string | null; nextSwapAt: string | null };
  payments: { id: string; plan: string | null; amount_cents: number; status: string; paidAt: string | null }[];
};
export function day(iso: string): string;
export function planText(account: Pick<Account, "status" | "active" | "plan" | "endsAt">, now?: number): { title: string; text: string };
