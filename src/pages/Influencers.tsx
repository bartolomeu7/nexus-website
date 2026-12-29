import { useState, type FormEvent } from "react";
import { SignInButton, useAuth } from "@clerk/react";
import { brl } from "@/lib/appData.mjs";
import { checkApplication, commission, FIRST, RENEWAL, simulate } from "@/lib/influencer.mjs";
import { useApi, OFFLINE } from "@/lib/useApi";
import { useAppData, useInfluencers } from "@/lib/useAppData";

const steps = [
  ["Envie o seu pedido", "Conte qual é o seu canal. Nós analisamos e respondemos pelo WhatsApp."],
  ["Receba o seu link", "Aprovado, você ganha acesso ao aplicativo, um link e um código só seus."],
  ["Mostre o app do seu jeito", "Quem entra pelo seu link ou usa o seu código fica ligado a você."],
  ["Acompanhe e receba", "Em Minha conta, você vê os indicados e o valor do mês. O Pix cai no dia 30."],
];

const faq = [
  ["Quando eu recebo?", "No dia 30, por Pix. Entram as compras feitas do dia 26 do mês anterior até o dia 25. Em fevereiro, o pagamento sai no último dia do mês."],
  ["Quem fica só no teste grátis conta?", "A pessoa aparece no seu painel, mas a comissão só nasce quando ela paga um plano."],
  ["E se a pessoa renovar?", `Você recebe ${RENEWAL}% de cada renovação, enquanto ela continuar no plano e você no programa.`],
  ["E se ela pedir o dinheiro de volta?", "A comissão daquela compra é cancelada. Se já foi paga, o valor é descontado do mês seguinte."],
  ["O que não pode?", "Indicar a si mesmo, mandar spam, prometer que ninguém é banido ou se passar pelo Nexus QG. E toda divulgação precisa dizer que é publicidade."],
  ["Meus dados ficam seguros?", "CPF e chave Pix só são pedidos depois da aprovação. Eles ficam guardados com criptografia e servem para pagar você."],
];

function Simulator() {
  const { plans } = useAppData();
  const [planId, setPlanId] = useState("");
  const [first, setFirst] = useState(10);
  const [renewals, setRenewals] = useState(20);
  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  if (!plan) return null;
  return (
    <div className="sim">
      <div>
        <fieldset>
          <legend>Plano que a pessoa compra</legend>
          <div className="seg">
            {plans.map((p) => (
              <label key={p.id}>
                <input type="radio" name="sim-plano" checked={p.id === plan.id} onChange={() => setPlanId(p.id)} />
                <span>{p.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="num"><span>Primeiras compras no mês <b>{first}</b></span><input type="range" min="0" max="100" value={first} onChange={(e) => setFirst(+e.target.value)} /></label>
        <label className="num"><span>Renovações no mês <b>{renewals}</b></span><input type="range" min="0" max="100" value={renewals} onChange={(e) => setRenewals(+e.target.value)} /></label>
      </div>
      <output>
        <span>Você receberia no mês</span>
        <strong>{brl(simulate(plan.price_cents, first, renewals))}</strong>
        <span>{brl(commission(plan.price_cents, FIRST))} por primeira compra e {brl(commission(plan.price_cents, RENEWAL))} por renovação do plano {plan.name.toLowerCase()}.</span>
      </output>
    </div>
  );
}

export type Send = (path: string, body: unknown) => Promise<{ ok: boolean; status: number }>;

export function ApplicationForm({ send }: { send: Send }) {
  const [f, setF] = useState({ name: "", channel: "", phone: "", about: "" });
  const [error, setError] = useState("");
  const [state, setState] = useState<"" | "busy" | "sent">("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = checkApplication(f);
    setError(problem);
    if (problem) return;
    setState("busy");
    const r = await send("influencer/apply", f).catch(() => null);
    // 409 = já existe um pedido desta conta.
    if (r?.ok || r?.status === 409) return setState("sent");
    setState("");
    setError(OFFLINE);
  };

  if (state === "sent") return <div className="buy" role="status"><h3>Pedido recebido</h3><p>Vamos olhar o seu canal e responder pelo WhatsApp que você informou.</p></div>;
  return (
    <form className="buy" onSubmit={submit}>
      <label>Nome do canal<input required maxLength={40} value={f.name} onChange={set("name")} /></label>
      <label>Link do canal principal<input required type="url" inputMode="url" maxLength={200} placeholder="https://youtube.com/@seucanal" value={f.channel} onChange={set("channel")} /></label>
      <label>WhatsApp com DDD<input required type="tel" autoComplete="tel-national" maxLength={20} placeholder="(11) 90000-0000" value={f.phone} onChange={set("phone")} /></label>
      <label>O que você joga e publica (opcional)<textarea rows={3} maxLength={400} value={f.about} onChange={set("about")} /></label>
      <label className="check"><input type="checkbox" required /><span>Tenho 18 anos ou mais e li os <a href="/influenciadores/termos">termos do programa</a>.</span></label>
      {error && <p role="alert">{error}</p>}
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Enviando..." : "Enviar pedido"}</button>
    </form>
  );
}

function Apply() {
  const { isLoaded, isSignedIn } = useAuth();
  const send = useApi();
  if (isSignedIn) return <ApplicationForm send={send} />;
  return (
    <div className="buy">
      <p>Entre com a conta Google que você usa, ou vai usar, no aplicativo. É nela que o seu painel aparece.</p>
      <SignInButton mode="modal" forceRedirectUrl="/influenciadores#participar" signUpForceRedirectUrl="/influenciadores#participar">
        <button type="button" className="btn" disabled={!isLoaded}>Entrar para pedir</button>
      </SignInButton>
    </div>
  );
}

export default function Influencers() {
  const people = useInfluencers();
  return (
    <div className="prog">
      <section className="lead">
        <div className="wrap">
          <div>
            <h1>Mostre o Nexus QG e ganhe por indicação</h1>
            <p>Você recebe {FIRST}% da primeira compra de cada pessoa que indicar e {RENEWAL}% de cada renovação dela.</p>
            <div className="acts">
              <a className="btn" href="#participar">Quero participar</a>
              <a className="btn line" href="#ganhos">Calcular meus ganhos</a>
            </div>
          </div>
          <div className="card" aria-hidden="true">
            <b>Seu link</b>
            <span className="url">nexusqg.tech/?ref=SEUCANAL</span>
            <b>Seus indicados</b>
            <dl className="pairs">
              <div><dt>Ra***</dt><dd><span className="tag paying">Pagante</span></dd></div>
              <div><dt>Lu***</dt><dd><span className="tag trial">No teste grátis</span></dd></div>
              <div><dt>Ma***</dt><dd><span className="tag paying">Pagante</span></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="s act" id="ganhos">
        <div className="wrap">
          <div className="head"><h2>Quanto você ganha</h2><p>É uma conta de exemplo. O valor real depende de quantas pessoas compram e renovam.</p></div>
          <Simulator />
        </div>
      </section>

      <section className="s" id="como">
        <div className="wrap">
          <div className="head"><h2>Como funciona</h2></div>
          <ol className="how">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="s act" id="participar">
        <div className="wrap faq">
          <div><h2>Peça para participar</h2><p className="soft">Cada pedido é analisado por nós. Ninguém precisa pagar para entrar.</p></div>
          <Apply />
        </div>
      </section>

      <section className="s">
        <div className="wrap faq">
          <div><h2>Dúvidas do programa</h2><a className="link" href="/influenciadores/termos">Ler os termos completos</a></div>
          <div>{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      {people.length > 0 && (
        <section className="s act">
          <div className="wrap">
            <div className="head"><h2>Quem já participa</h2></div>
            <ul className="people">
              {people.map((p) => (
                <li key={p.name}>
                  {p.photo
                    ? <img src={`${p.photo}?width=160`} alt="" width="72" height="72" loading="lazy" />
                    : <span className="initial" aria-hidden="true">{p.name[0].toUpperCase()}</span>}
                  <h3>{p.name}</h3>
                  {p.bio && <p>{p.bio}</p>}
                  <div>
                    {p.links.map((l) => (
                      <a key={l.name} href={l.url} target="_blank" rel="noopener sponsored" aria-label={`${l.name} de ${p.name}`}>{l.name}</a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
