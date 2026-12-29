import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { SignInButton, useAuth, useUser } from "@clerk/react";
import { QRCodeSVG } from "qrcode.react";
import { Page } from "@/components/Page";
import { day, planText, type Account } from "@/lib/account.mjs";
import { bestPlan, brl, planNote } from "@/lib/appData.mjs";
import { OFFLINE, useApi } from "@/lib/useApi";
import { useAppData } from "@/lib/useAppData";

type Charge = { paymentId: string; pixCode: string; amountCents: number };

const CHECK_MS = 5000;
const CHECK_LIMIT = 360; // 30 minutos de tela aberta; depois só a pedido
const maskCpf = (v: string) =>
  v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(?=\d)/, "$1.").replace(/(\.\d{3})(?=\d)/, "$1.").replace(/(\.\d{3})(?=\d)/, "$1-");

export default function Checkout() {
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const { plans } = useAppData();
  const api = useApi();
  const [planId, setPlanId] = useState("");
  const [account, setAccount] = useState<Account | null>(null);
  const [charge, setCharge] = useState<Charge | null>(null);
  const [paid, setPaid] = useState(false);
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [idle, setIdle] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  const plan = plans.find((p) => p.id === planId) ?? bestPlan(plans);

  // Só depois de montar: o HTML pronto do build não conhece o endereço com ?plano=.
  useEffect(() => setPlanId(new URLSearchParams(location.search).get("plano") ?? ""), []);

  const loadAccount = useCallback(async () => {
    const r = await api("account").catch(() => null);
    if (r?.ok) setAccount(await r.json());
  }, [api]);

  useEffect(() => {
    if (isSignedIn) loadAccount();
    else {
      setAccount(null);
      setCharge(null);
      setPaid(false);
    }
  }, [isSignedIn, loadAccount]);

  useEffect(() => {
    if (user?.fullName) setName((n) => n || user.fullName!);
  }, [user]);

  // Trocou de etapa: quem usa leitor de tela ou teclado precisa cair no título novo.
  useEffect(() => {
    if (charge || paid) title.current?.focus();
  }, [charge, paid]);

  const check = useCallback(async () => {
    if (!charge) return;
    const r = await api("billing/verify", { paymentId: charge.paymentId }).catch(() => null);
    if (!r?.ok) return; // falha de rede: a próxima consulta tenta de novo
    const { status } = await r.json();
    if (status === "paid") {
      await loadAccount();
      setPaid(true);
    } else if (status === "failed" || status === "cancelled" || status === "refunded") {
      setCharge(null);
      setError("Este Pix não foi concluído. Gere um novo para continuar.");
    }
  }, [api, charge, loadAccount]);

  useEffect(() => {
    if (!charge || paid || idle) return;
    let left = CHECK_LIMIT;
    const timer = setInterval(() => {
      if (document.hidden) return;
      if (left-- <= 0) setIdle(true);
      else check();
    }, CHECK_MS);
    return () => clearInterval(timer);
  }, [charge, paid, idle, check]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (code.trim()) {
        const invite = await api("referral", { code });
        const why = await invite.json().catch(() => ({}));
        if (!invite.ok && why.error !== "ja_indicado") {
          setError(why.message ?? OFFLINE);
          return setBusy(false);
        }
      }
      const r = await api("billing/create", { planId: plan!.id, payerName: name, payerDocument: cpf });
      const data = await r.json().catch(() => ({}));
      if (r.ok) {
        setCopied(false);
        setIdle(false);
        setCharge(data);
      } else if (r.status === 503) setError("O pagamento está fora do ar agora. Tente mais tarde.");
      else if (r.status === 400) setError("Este plano saiu de venda. Escolha outro.");
      else setError(data.message ?? OFFLINE);
    } catch {
      setError(OFFLINE);
    }
    setBusy(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(charge!.pixCode);
      setCopied(true);
    } catch {
      setError("O navegador não deixou copiar. Selecione o código e copie.");
    }
  };

  if (!plan) return <Page title="Comprar plano"><p>Nenhum plano à venda agora. Volte em breve.</p></Page>;

  if (paid) {
    return (
      <Page title="Pagamento confirmado">
        <div className="buy">
          <h2 ref={title} tabIndex={-1}>{account ? planText(account).title : `Plano ${plan.name}`} liberado</h2>
          <p>{account?.endsAt ? `Seu acesso vai até ${day(account.endsAt)}.` : "Seu acesso já está valendo."} Abra o aplicativo no celular e entre com esta mesma conta.</p>
          <a className="btn" href="/#baixar">Baixar o aplicativo</a>
          <a className="btn line" href="/conta">Ver minha conta</a>
        </div>
      </Page>
    );
  }

  if (charge) {
    return (
      <Page title="Pague com Pix">
        <div className="buy">
          <h2 ref={title} tabIndex={-1}>Plano {plan.name}, {brl(charge.amountCents)}</h2>
          <p>Abra o aplicativo do seu banco e aponte a câmera para o código. Está no celular? Copie o código e use a opção Pix copia e cola.</p>
          <QRCodeSVG className="qr" value={charge.pixCode} size={232} level="M" marginSize={4} title="QR Code do Pix" />
          <label>Código Pix<input readOnly value={charge.pixCode} onFocus={(e) => e.target.select()} /></label>
          <button type="button" className="btn" onClick={copy}>{copied ? "Código copiado" : "Copiar código Pix"}</button>
          {error && <p role="alert">{error}</p>}
          {idle
            ? <button type="button" className="btn line" onClick={() => { setIdle(false); check(); }}>Já paguei</button>
            : <p className="wait" role="status">Aguardando o pagamento</p>}
          <p className="small">Pode fechar esta página depois de pagar: o plano é liberado do mesmo jeito. O pagamento é processado pela MisticPay ou pela SyncPay.</p>
          <button type="button" className="text" onClick={() => setCharge(null)}>Voltar e trocar de plano</button>
        </div>
      </Page>
    );
  }

  const here = `/comprar?plano=${encodeURIComponent(plan.id)}`;
  const unlimited = account?.active && !account.endsAt;
  return (
    <Page title="Comprar plano" lead="Todos os planos liberam o aplicativo inteiro. Nada renova sozinho.">
      <form className="buy" onSubmit={submit}>
        <fieldset>
          <legend>Escolha o prazo</legend>
          {plans.map((p) => (
            <label key={p.id} className="opt">
              <input type="radio" name="plano" value={p.id} checked={p.id === plan.id} onChange={() => setPlanId(p.id)} />
              <span><b>{p.name}</b><small>{planNote(p)}</small></span>
              <b>{brl(p.price_cents)}</b>
            </label>
          ))}
        </fieldset>

        {!isLoaded && <p role="status">Carregando...</p>}
        {isLoaded && !isSignedIn && (
          <>
            <p>Entre com a mesma conta Google que você usa no aplicativo. O plano fica nela.</p>
            <SignInButton mode="modal" forceRedirectUrl={here} signUpForceRedirectUrl={here}>
              <button type="button" className="btn">Entrar para comprar</button>
            </SignInButton>
          </>
        )}
        {isSignedIn && (
          <>
            <p className="who">O plano vai para a conta <b>{user?.primaryEmailAddress?.emailAddress}</b></p>
            {unlimited ? (
              <p>Esta conta já tem acesso sem prazo. Você não precisa comprar.</p>
            ) : (
              <>
                {account?.active && <p>Seu acesso atual vai até {day(account.endsAt!)}. Os dias novos são somados a ele.</p>}
                {account?.status === "none" && <p>Ainda não usou o aplicativo? Dá para testar 15 dias grátis antes. O plano começa a contar hoje.</p>}
                <label>Nome completo<input required minLength={3} maxLength={120} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                <label>CPF<input required minLength={14} inputMode="numeric" autoComplete="off" placeholder="000.000.000-00" value={cpf} onChange={(e) => setCpf(maskCpf(e.target.value))} /></label>
                {account?.referred === false && !account.payments.length && (
                  <label>Código de convite (opcional)<input maxLength={20} autoComplete="off" autoCapitalize="characters" value={code} onChange={(e) => setCode(e.target.value)} /></label>
                )}
                <p className="small">Seu nome e CPF vão para a MisticPay ou a SyncPay gerar o Pix. A SyncPay recebe também o e-mail da conta. Nós não guardamos o CPF.</p>
                {error && <p role="alert">{error}</p>}
                <button className="btn" disabled={busy}>{busy ? "Gerando o Pix..." : `Gerar Pix de ${brl(plan.price_cents)}`}</button>
              </>
            )}
          </>
        )}
      </form>
    </Page>
  );
}
