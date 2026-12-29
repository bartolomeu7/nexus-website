// Só existe no computador de quem desenvolve (ver App.tsx): mostra as telas com login usando dados inventados.
import { useState } from "react";
import { useParams } from "react-router-dom";
import { AccountView } from "@/components/AccountView";
import type { Account } from "@/lib/account.mjs";
import type { InfluencerPanel, Material } from "@/lib/influencer.mjs";
import { ApplicationForm, ApplyView } from "@/pages/Apply";

const user: Account = {
  status: "active", active: true, plan: "Mensal", endsAt: new Date(Date.now() + 24 * 86_400_000 - 3_600_000).toISOString(),
  device: { bound: true, seenAt: "2026-12-28T12:00:00Z", nextSwapAt: null },
  payments: [
    { id: "2", plan: "Mensal", amount_cents: 2599, status: "paid", paidAt: "2026-12-21T12:00:00Z" },
    { id: "1", plan: "Mensal", amount_cents: 2599, status: "refunded", paidAt: "2026-11-20T12:00:00Z" },
  ],
};
const panel: InfluencerPanel = {
  code: "EXEMPLO",
  people: [
    { id: "1", name: "Lu***", since: "2026-12-27T12:00:00Z", status: "trial", plan: null, earned_cents: 0 },
    { id: "2", name: "Ra***", since: "2026-12-10T12:00:00Z", status: "paying", plan: "Mensal", earned_cents: 779 },
    { id: "3", name: "Ma***", since: "2026-12-09T12:00:00Z", status: "paying", plan: "Trimestral", earned_cents: 2097 },
    { id: "4", name: "Jo***", since: "2026-11-02T12:00:00Z", status: "paying", plan: "Mensal", earned_cents: 908 },
    { id: "5", name: "An***", since: "2026-10-30T12:00:00Z", status: "ended", plan: "Mensal", earned_cents: 779 },
  ],
  current: { from: "2026-12-26T12:00:00Z", to: "2027-01-25T12:00:00Z", paysAt: "2027-01-30T12:00:00Z", total_cents: 3005, refunds_cents: 0, first: { count: 2, cents: 2876 }, renewals: { count: 1, cents: 129 } },
  next: { count: 2, cents: 258 },
  months: [
    { id: "2026-12", label: "Dezembro de 2026", total_cents: 1558, paysAt: "2026-12-30T12:00:00Z", paidAt: null },
    { id: "2026-11", label: "Novembro de 2026", total_cents: 779, paysAt: "2026-11-30T12:00:00Z", paidAt: "2026-11-30T12:00:00Z" },
  ],
  payout: { name: "Pessoa de Exemplo", cpf: "***.456.789-**", pix: "pe***@exemplo.com" },
};
const partner = { ...user, plan: "Influenciador", endsAt: null, payments: [] };
const empty = { ...panel, people: [], months: [], next: { count: 0, cents: 0 }, payout: null, current: { ...panel.current, total_cents: 0, first: { count: 0, cents: 0 }, renewals: { count: 0, cents: 0 } } };

const banner = (w: number, h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#22d3ee"/><text x="50%" y="55%" text-anchor="middle" font-size="${h / 5}" font-family="sans-serif" font-weight="bold">Exemplo</text></svg>`)}`;
const item = { notes: "", url: "#", preview: null };
const materials: Material[] = [
  { ...item, id: "1", kind: "Banner para TikTok", title: "Banner vertical", notes: "1080 x 1920. Coloque o seu código no espaço de baixo.", file: "banner-tiktok.png", size: 840_000, preview: banner(1080, 1920) },
  { ...item, id: "2", kind: "Banner para YouTube", title: "Capa do canal", file: "capa-youtube.png", size: 1_900_000, preview: banner(2560, 1440) },
  { ...item, id: "3", kind: "Layout para live no TikTok", title: "Layout com câmera em cima", notes: "Abra no OBS ou no TikTok Live Studio.", file: "layout-live-tiktok.zip", size: 18_300_000 },
  { ...item, id: "4", kind: "Layout para live no TikTok", title: "Layout simples", file: "layout-simples.png", size: 400_000, preview: banner(1080, 1920) },
];

const screens: Record<string, Account> = {
  usuario: user,
  vencido: { ...user, status: "expired", active: false, endsAt: "2026-12-20T12:00:00Z", device: { bound: false, seenAt: null, nextSwapAt: null }, payments: [] },
  influenciador: { ...partner, influencer: panel },
  "influenciador-novo": { ...partner, influencer: empty },
};

export default function Demo() {
  const { tela = "" } = useParams();
  const [data, setData] = useState(screens[tela]);
  if (tela === "pedido") return <ApplyView><ApplicationForm send={async () => ({ ok: true, status: 200 })} /></ApplyView>;
  if (!data) return null;
  return (
    <AccountView
      key={tela} data={data} busy={false} manage={() => {}} person={{ name: "Pessoa de Exemplo", email: "pessoa@exemplo.com" }}
      release={async () => { setData({ ...data, device: { bound: false, seenAt: null, nextSwapAt: null } }); return true; }}
      loadMaterials={async () => materials}
      savePayout={async () => { setData({ ...data, influencer: { ...data.influencer!, payout: panel.payout } }); return ""; }}
    />
  );
}
