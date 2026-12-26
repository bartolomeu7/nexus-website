export type Release = { versionCode: number; versionName: string; url: string };
export type Plan = { id: string; name: string; price_cents: number; duration_days: number };
export type Influencer = { name: string; bio: string; photo: string | null; links: { name: string; url: string }[] };
export function readRelease(r: unknown): Release | null;
export function readPlans(body: unknown): Plan[];
export function readInfluencers(body: unknown): Influencer[];
export function brl(cents: number): string;
export function planNote(plan: Plan): string;
