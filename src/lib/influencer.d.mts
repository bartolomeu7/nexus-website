export const FIRST: number;
export const RENEWAL: number;
export function commission(cents: number, percent: number): number;
export function simulate(cents: number, first: number, renewals: number): number;
export type PersonStatus = "trial" | "paying" | "ended" | "free" | "none";
export const PEOPLE_STATUS: Record<PersonStatus, string>;
/** Números: null = não tem, undefined = não respondeu. */
export type Application = {
  name: string; links: string[]; games: string; about: string; phone: string; agree: boolean;
  live: number | null | undefined; group: number | null | undefined; broadcast: number | null | undefined;
};
export const MAX_LINKS: number;
export function checkApplication(f: Application): string;
export function checkPayout(f: { name: string; cpf: string; pix: string }): string;

/** O que o servidor manda para quem está no programa. CPF e Pix chegam já mascarados. */
export type InfluencerPanel = {
  code: string;
  people: { id: string; name: string; since: string; status: PersonStatus; plan: string | null; earned_cents: number }[];
  current: {
    from: string; to: string; paysAt: string; total_cents: number; refunds_cents: number;
    first: { count: number; cents: number }; renewals: { count: number; cents: number };
  };
  next: { count: number; cents: number };
  months: { id: string; label: string; total_cents: number; paysAt: string; paidAt: string | null }[];
  payout: { name: string; cpf: string; pix: string } | null;
};
