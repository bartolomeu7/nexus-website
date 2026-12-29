import { useState, type FormEvent } from "react";
import { SignInButton, useAuth } from "@clerk/react";
import { checkApplication, MAX_LINKS } from "@/lib/influencer.mjs";
import { useApi, OFFLINE } from "@/lib/useApi";

export type Send = (path: string, body: unknown) => Promise<{ ok: boolean; status: number }>;

/** undefined = ainda não respondeu, null = não tem. */
type Answer = string | null | undefined;
const number = (a: Answer) => (a ? Number(a) : a === null ? null : undefined);

function Count({ id, legend, label, value, onChange }: { id: string; legend: string; label: string; value: Answer; onChange: (a: Answer) => void }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="seg">
        <label><input type="radio" name={id} required checked={typeof value === "string"} onChange={() => onChange("")} /><span>Sim</span></label>
        <label><input type="radio" name={id} checked={value === null} onChange={() => onChange(null)} /><span>Não</span></label>
      </div>
      {typeof value === "string" && (
        <label>{label}<input required type="number" inputMode="numeric" min="0" max="1000000000" step="1" value={value} onChange={(e) => onChange(e.target.value)} /></label>
      )}
    </fieldset>
  );
}

export function ApplicationForm({ send }: { send: Send }) {
  const [f, setF] = useState({ name: "", phone: "", games: "", about: "" });
  const [links, setLinks] = useState([""]);
  const [live, setLive] = useState<Answer>();
  const [group, setGroup] = useState<Answer>();
  const [broadcast, setBroadcast] = useState<Answer>();
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [state, setState] = useState<"" | "busy" | "sent">("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const body = { ...f, links: links.map((l) => l.trim()).filter(Boolean), live: number(live), group: number(group), broadcast: number(broadcast), agree };
    const problem = checkApplication(body);
    setError(problem);
    if (problem) return;
    setState("busy");
    const r = await send("influencer/apply", body).catch(() => null);
    // 409 = já existe um pedido desta conta.
    if (r?.ok || r?.status === 409) return setState("sent");
    setState("");
    setError(r?.status === 400 ? "Alguma resposta não foi aceita. Confira os links e os números." : OFFLINE);
  };

  if (state === "sent") return <div className="buy" role="status"><h2>Pedido recebido</h2><p>Vamos olhar o seu canal e responder pelo WhatsApp que você informou.</p><a className="btn line" href="/influenciadores">Voltar ao programa</a></div>;
  return (
    <form className="buy" onSubmit={submit}>
      <h2>Seu canal</h2>
      <label>Nome do canal<input required minLength={2} maxLength={40} value={f.name} onChange={set("name")} /></label>
      <fieldset>
        <legend>Links das suas redes sociais</legend>
        <p>Comece pelo canal principal. Cole o link completo de cada um.</p>
        {links.map((l, i) => (
          <div className="linkrow" key={i}>
            <input
              required={i === 0} type="url" inputMode="url" maxLength={200} value={l} aria-label={i === 0 ? "Link do canal principal" : `Link da rede ${i + 1}`}
              placeholder={i === 0 ? "https://youtube.com/@seucanal" : "https://"} onChange={(e) => setLinks(links.map((x, j) => (j === i ? e.target.value : x)))}
            />
            {i > 0 && <button type="button" className="btn line" aria-label={`Tirar o link ${i + 1}`} onClick={() => setLinks(links.filter((_, j) => j !== i))}>Tirar</button>}
          </div>
        ))}
        {links.length < MAX_LINKS && <button type="button" className="btn line" onClick={() => setLinks([...links, ""])}>Adicionar outra rede</button>}
      </fieldset>
      <label>Quais jogos você joga<input required minLength={2} maxLength={200} placeholder="Call of Duty Mobile, Free Fire" value={f.games} onChange={set("games")} /></label>

      <h2>Seu público</h2>
      <Count id="live" legend="Você faz lives?" label="Quantas pessoas assistem ao mesmo tempo, em média" value={live} onChange={setLive} />
      <Count id="group" legend="Tem grupo no WhatsApp?" label="Quantas pessoas estão no grupo" value={group} onChange={setGroup} />
      <Count id="broadcast" legend="Tem canal no WhatsApp?" label="Quantas pessoas seguem o canal" value={broadcast} onChange={setBroadcast} />

      <h2>Sobre você</h2>
      <label>Como é o seu canal e por que devemos aceitar você<textarea required minLength={20} rows={5} maxLength={1000} value={f.about} onChange={set("about")} /></label>
      <label>WhatsApp para contato, com DDD<input required type="tel" autoComplete="tel-national" maxLength={20} placeholder="(11) 90000-0000" value={f.phone} onChange={set("phone")} /></label>
      <label className="check"><input type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} /><span>Tenho 18 anos ou mais e aceito os <a href="/influenciadores/termos" target="_blank" rel="noopener">termos do programa</a>.</span></label>
      {error && <p role="alert">{error}</p>}
      <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Enviando..." : "Enviar inscrição"}</button>
    </form>
  );
}

function SignedForm() {
  const { isLoaded, isSignedIn } = useAuth();
  const send = useApi();
  if (isSignedIn) return <ApplicationForm send={send} />;
  return (
    <div className="buy">
      <p>Entre com a conta Google que você usa, ou vai usar, no aplicativo. É nela que o seu painel aparece.</p>
      <SignInButton mode="modal" forceRedirectUrl="/influenciadores/inscricao" signUpForceRedirectUrl="/influenciadores/inscricao">
        <button type="button" className="btn" disabled={!isLoaded}>Entrar para preencher</button>
      </SignInButton>
    </div>
  );
}

export function ApplyView({ children }: { children: React.ReactNode }) {
  return (
    <section className="s">
      <div className="wrap faq">
        <div>
          <h1 className="formtitle">Inscrição de influenciador</h1>
          <p className="soft">Leva uns três minutos. Nós analisamos cada pedido e respondemos pelo WhatsApp. CPF e Pix só são pedidos depois da aprovação.</p>
          <a className="link" href="/influenciadores">Ver como funciona o programa</a>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Apply() {
  return <ApplyView><SignedForm /></ApplyView>;
}
