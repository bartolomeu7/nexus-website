import { useState, type FormEvent } from "react";
import { day } from "@/lib/account.mjs";
import { brl } from "@/lib/appData.mjs";
import { checkPayout, FIRST, PEOPLE_STATUS, RENEWAL, type InfluencerPanel as Data } from "@/lib/influencer.mjs";
import { siteUrl } from "@/lib/site";
import { OFFLINE } from "@/lib/useApi";

/** Devolve a mensagem de erro, ou vazio se salvou. */
type SavePayout = (fields: { name: string; cpf: string; pix: string }) => Promise<string>;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function Share({ code }: { code: string }) {
  const [copied, setCopied] = useState("");
  const copy = (text: string) => navigator.clipboard.writeText(text).then(() => setCopied(text), () => setCopied(""));
  const link = `${siteUrl}/?ref=${code}`;
  return (
    <section className="card wide share" aria-labelledby="t-link">
      <h2 id="t-link">Seu link e seu código</h2>
      <div className="copy">{[["Link", link, "Copiar link"], ["Código", code, "Copiar código"]].map(([name, value, label]) => (
        <div key={name}>
          <input readOnly value={value.replace("https://www.", "")} aria-label={name} onFocus={(e) => e.target.select()} />
          <button type="button" className="btn sm" onClick={() => copy(value)}>{copied === value ? "Copiado" : label}</button>
        </div>
      ))}</div>
      <p>Use o link nos vídeos e na bio. O código serve para quem prefere digitar na hora de comprar.</p>
    </section>
  );
}

function Payout({ payout, save }: { payout: Data["payout"]; save: SavePayout }) {
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState({ name: "", cpf: "", pix: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = checkPayout(f);
    setError(problem);
    if (problem) return;
    setBusy(true);
    const failed = await save(f).catch(() => OFFLINE);
    setBusy(false);
    if (failed) return setError(failed);
    setF({ name: "", cpf: "", pix: "" }); // o CPF não fica na memória da página
    setEditing(false);
  };

  if (payout && !editing) {
    return (
      <section className="card" aria-labelledby="t-pix">
        <h2 id="t-pix">Dados para receber</h2>
        <dl className="pairs">
          <div><dt>Nome</dt><dd>{payout.name}</dd></div>
          <div><dt>CPF</dt><dd>{payout.cpf}</dd></div>
          <div><dt>Chave Pix</dt><dd>{payout.pix}</dd></div>
        </dl>
        <button type="button" className="btn line sm" onClick={() => setEditing(true)}>Trocar dados</button>
        <p>Por segurança, trocar os dados pede que você confirme o login.</p>
      </section>
    );
  }
  return (
    <section className={`card${payout ? "" : " need"}`} aria-labelledby="t-pix">
      <h2 id="t-pix">{payout ? "Trocar dados para receber" : "Falta dizer para onde vai o Pix"}</h2>
      <form className="buy" onSubmit={submit}>
        <label>Nome completo, como está no banco<input required maxLength={120} autoComplete="name" value={f.name} onChange={set("name")} /></label>
        <label>CPF<input required inputMode="numeric" maxLength={14} autoComplete="off" placeholder="000.000.000-00" value={f.cpf} onChange={set("cpf")} /></label>
        <label>Chave Pix no seu nome<input required maxLength={80} autoComplete="off" value={f.pix} onChange={set("pix")} /></label>
        <p className="small">A chave precisa ser de uma conta sua. Se o nome no banco for outro, o pagamento não sai. Ao salvar, você confirma o login.</p>
        {error && <p role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Salvando..." : "Salvar dados"}</button>
        {payout && <button type="button" className="text" onClick={() => setEditing(false)}>Cancelar</button>}
      </form>
    </section>
  );
}

export function InfluencerPanel({ data, save }: { data: Data; save: SavePayout }) {
  const { current: c, people } = data;
  const count = (status: string) => people.filter((p) => p.status === status).length;
  return (
    <div className="dash">
      <section className="card due" aria-labelledby="t-due">
        <h2 id="t-due">A receber em {day(c.paysAt)}</h2>
        <strong>{brl(c.total_cents)}</strong>
        <p>Compras feitas de {day(c.from)} a {day(c.to)}. O valor pode crescer até o fim desse prazo.</p>
        <dl className="pairs">
          <div><dt>{plural(c.first.count, "primeira compra", "primeiras compras")} ({FIRST}%)</dt><dd>{brl(c.first.cents)}</dd></div>
          <div><dt>{plural(c.renewals.count, "renovação", "renovações")} ({RENEWAL}%)</dt><dd>{brl(c.renewals.cents)}</dd></div>
          {c.refunds_cents > 0 && <div><dt>Compras devolvidas</dt><dd>- {brl(c.refunds_cents)}</dd></div>}
        </dl>
      </section>

      <section className="card" aria-labelledby="t-next">
        <h2 id="t-next">Previsão do mês seguinte</h2>
        <strong>{brl(data.next.cents)}</strong>
        <p>{data.next.count
          ? `Se ${plural(data.next.count, "indicado com plano vencendo renovar", "indicados com plano vencendo renovarem")}. Compras novas somam a isso.`
          : "Nenhum plano dos seus indicados vence no próximo mês. Compras novas entram aqui."}</p>
      </section>

      <Share code={data.code} />

      <section className="card wide" aria-labelledby="t-people">
        <h2 id="t-people">Seus indicados</h2>
        <ul className="counts">
          <li><b>{people.length}</b>no total</li>
          <li><b>{count("paying")}</b>{count("paying") === 1 ? "pagante" : "pagantes"}</li>
          <li><b>{count("trial")}</b>no teste grátis</li>
          <li><b>{count("ended")}</b>com plano vencido</li>
        </ul>
        {people.length ? (
          <div className="scroll" tabIndex={0} role="region" aria-labelledby="t-people">
            <table>
              <thead><tr><th scope="col">Pessoa</th><th scope="col">Entrou em</th><th scope="col">Situação</th><th scope="col">Plano</th><th scope="col">Você ganhou</th></tr></thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td><td>{day(p.since)}</td><td><span className={`tag ${p.status}`}>{PEOPLE_STATUS[p.status]}</span></td><td>{p.plan ?? "Nenhum"}</td><td>{brl(p.earned_cents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>Ninguém entrou pelo seu link ainda. Copie o link acima e coloque na descrição do próximo vídeo.</p>}
      </section>

      <section className="card" aria-labelledby="t-months">
        <h2 id="t-months">Meses fechados</h2>
        {data.months.length ? (
          <dl className="pairs">
            {data.months.map((m) => (
              <div key={m.id}><dt>{m.label}<small>{m.paidAt ? `Pago em ${day(m.paidAt)}` : `Pagamento em ${day(m.paysAt)}`}</small></dt><dd>{brl(m.total_cents)}</dd></div>
            ))}
          </dl>
        ) : <p>O primeiro mês fecha em {day(c.to)}. Depois de fechado, o valor não muda mais.</p>}
      </section>

      <Payout payout={data.payout} save={save} />
    </div>
  );
}
