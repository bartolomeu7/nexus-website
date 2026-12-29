import { useState, type ReactNode } from "react";
import { Smartphone } from "lucide-react";
import { InfluencerPanel } from "@/components/InfluencerPanel";
import { Materials } from "@/components/Materials";
import { day, daysLeft, planText, type Account } from "@/lib/account.mjs";
import { brl } from "@/lib/appData.mjs";
import type { Material } from "@/lib/influencer.mjs";

type Props = {
  data: Account;
  person: { name: string; email: string; photo?: string };
  error?: ReactNode;
  busy: boolean;
  /** Devolve true quando o aparelho foi liberado. */
  release: () => Promise<boolean>;
  manage: () => void;
  savePayout: (fields: { name: string; cpf: string; pix: string }) => Promise<string>;
  loadMaterials: () => Promise<Material[]>;
};

function Device({ device, busy, release }: { device: Account["device"] } & Pick<Props, "busy" | "release">) {
  const [asking, setAsking] = useState(false);
  return (
    <section className="card" aria-labelledby="t-device">
      <h2 id="t-device">Aparelho</h2>
      <div className={`device${device.bound ? " on" : ""}`}>
        <Smartphone aria-hidden="true" />
        <div>
          <b>{device.bound ? "Celular vinculado" : "Nenhum celular vinculado"}</b>
          <span>{device.bound ? (device.seenAt ? `Último uso em ${day(device.seenAt)}` : "Ainda sem uso registrado") : "O primeiro que abrir o app com esta conta fica vinculado."}</span>
        </div>
      </div>
      {device.bound && (device.nextSwapAt ? (
        <p>Você trocou de celular há pouco. A próxima troca abre em {day(device.nextSwapAt)}.</p>
      ) : asking ? (
        <div className="ask">
          <p>O celular atual perde o acesso em até 6 horas. Depois disso, a próxima troca só abre em 30 dias.</p>
          <button type="button" className="btn sm" disabled={busy} onClick={async () => { if (await release()) setAsking(false); }}>{busy ? "Liberando..." : "Liberar celular"}</button>
          <button type="button" className="btn line sm" disabled={busy} onClick={() => setAsking(false)}>Cancelar</button>
        </div>
      ) : (
        <button type="button" className="btn line sm" onClick={() => setAsking(true)}>Trocar de celular</button>
      ))}
    </section>
  );
}

function Overview({ data, busy, release, manage }: Props) {
  const plan = planText(data);
  const left = data.active && data.endsAt ? daysLeft(data.endsAt) : null;
  return (
    <div className="dash">
      <section className={`card plan${data.active ? "" : " off"}`} aria-labelledby="t-plan">
        <h2 id="t-plan">{plan.title}</h2>
        <strong>{left !== null ? <>{left} <small>{left === 1 ? "dia restante" : "dias restantes"}</small></> : data.active ? "Sem prazo" : "Sem acesso"}</strong>
        <p>{left !== null ? `Seu acesso vai até ${day(data.endsAt!)}. Se renovar antes, os dias somam.` : plan.text}</p>
        {(!data.active || data.endsAt) && <a className="btn" href="/comprar">{data.active && data.status !== "trial" ? "Renovar plano" : "Escolher um plano"}</a>}
      </section>

      <Device device={data.device} busy={busy} release={release} />

      <section className="card wide" aria-labelledby="t-buys">
        <h2 id="t-buys">Compras</h2>
        {data.payments.length ? (
          <dl className="pairs">
            {data.payments.map((p) => (
              <div key={p.id}><dt>{p.plan ?? "Plano"}{p.paidAt && <small>{day(p.paidAt)}</small>}</dt><dd>{brl(p.amount_cents)}{p.status === "refunded" && <small>Devolvido</small>}</dd></div>
            ))}
          </dl>
        ) : <p>Você ainda não comprou nenhum plano.</p>}
      </section>

      <section className="card" aria-labelledby="t-safe">
        <h2 id="t-safe">Segurança</h2>
        <p>Veja onde a sua conta está aberta, saia de outros aparelhos ou exclua a conta.</p>
        <button type="button" className="btn line sm" onClick={manage}>Gerenciar conta</button>
      </section>

      <section className="card" aria-labelledby="t-app">
        <h2 id="t-app">Aplicativo</h2>
        <p>Baixe a versão mais nova ou tire uma dúvida sobre teclas, macros e ativação.</p>
        <a className="btn line sm" href="/#baixar">Baixar o app</a>
        <a className="btn line sm" href="/ajuda">Abrir a Ajuda</a>
      </section>
    </div>
  );
}

export function AccountView(props: Props) {
  const { data, person, error, savePayout, loadMaterials } = props;
  const [tab, setTab] = useState<"account" | "referrals" | "materials">(data.influencer ? "referrals" : "account");
  return (
    <div className="wrap acc">
      <header>
        {person.photo ? <img src={person.photo} alt="" width="72" height="72" /> : <span className="initial" aria-hidden="true">{(person.name || person.email)[0]?.toUpperCase()}</span>}
        <div><h1>{person.name || "Minha conta"}</h1><p>{person.email}</p></div>
      </header>
      {data.influencer && (
        <div className="tabs" role="group" aria-label="O que ver">
          <button type="button" aria-pressed={tab === "referrals"} onClick={() => setTab("referrals")}>Indicações</button>
          <button type="button" aria-pressed={tab === "materials"} onClick={() => setTab("materials")}>Materiais</button>
          <button type="button" aria-pressed={tab === "account"} onClick={() => setTab("account")}>Minha conta</button>
        </div>
      )}
      {error}
      {data.influencer && tab === "referrals" ? <InfluencerPanel data={data.influencer} save={savePayout} />
        : data.influencer && tab === "materials" ? <Materials load={loadMaterials} />
        : <Overview {...props} />}
    </div>
  );
}
