import type { ReactNode } from "react";
import { Aim, Editor, Rig } from "@/components/HomeDemo";
import { bestPlan, brl, perMonth, planNote, savings, type Release } from "@/lib/appData.mjs";
import { faq, games, steps } from "@/lib/site";
import { useAppData } from "@/lib/useAppData";

const Download = ({ release, children }: { release: Release | null; children: ReactNode }) =>
  release ? <a className="btn" href={release.url}>{children}</a> : <p className="paused">Download pausado. Volte em breve.</p>;

const stepArt = [
  <div className="row">Depuração sem fio<span className="sw" /></div>,
  <>Digite o código<div className="pin">{[4, 8, 2, 9, 1, 3].map((n) => <b key={n}>{n}</b>)}</div></>,
  <><span className="okl">Teclado e mouse conectados</span><div className="go">Jogar</div></>,
];

export default function Home() {
  const { release, plans } = useAppData();
  const best = bestPlan(plans);

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="say">
            <h1>Teclado e mouse no seu Android</h1>
            <p>Conecte no celular e jogue Free Fire, PUBG e Call of Duty como no PC. Sem root no Android 11 ou mais novo.</p>
            <div className="acts">
              <Download release={release}>Baixar grátis</Download>
              <a className="btn line" href="#planos">Ver planos</a>
            </div>
            <p className="fact">15 dias grátis.{best && ` Depois, a partir de ${brl(perMonth(best))} por mês no plano ${best.name.toLowerCase()}.`}</p>
          </div>
          <Rig />
        </div>
      </div>

      <div className="games">
        <div className="wrap">
          <p>Controles prontos para começar</p>
          <ul>{games.map((g) => <li key={g.id}><img src={g.icon} alt="" width={52} height={52} />{g.name}</li>)}</ul>
          <small>Joga outro? Você monta os controles no editor.</small>
        </div>
      </div>

      <section className="s" id="recursos">
        <div className="wrap">
          <div className="head"><h2>Controles do seu jeito</h2><p>Cada jogo guarda o próprio perfil. Trocou de jogo, os controles mudam junto.</p></div>
          <div className="res">
            <article className="box big">
              <h3>Editor por cima do jogo</h3>
              <p>Arraste cada tecla até o botão da tela. Ficou bom? Passe a sua HUD para um amigo com um código curto.</p>
              <Editor />
            </article>
            <article className="box">
              <h3>Mira ajustada no mouse</h3>
              <p>Sensibilidade separada para cada eixo e taxa de até 1000 Hz.</p>
              <Aim />
            </article>
            <article className="box">
              <h3>Macros em uma tecla</h3>
              <p>Grave um gesto ou marque os toques, dê um nome e dispare quando quiser.</p>
              <div className="mac" aria-hidden="true">
                {[[6, 14, 20], [22, 38, 12], [40, 14, 9], [46, 62, 28], [78, 38, 14]].map(([left, top, width]) => (
                  <i key={left} style={{ left: `${left}%`, top, width: `${width}%` }} />
                ))}
                <u />
              </div>
            </article>
          </div>
          <div className="extra">
            <div><h3>HUD e Sense</h3><p>HUDs e sensibilidades por jogo, prontas no app.</p></div>
            <div><h3>HUD salva na conta</h3><p>Trocou de celular? Entre na mesma conta e ela volta.</p></div>
            <div><h3>Teclas de veículo</h3><p>Entre, dirija e saia sem trocar de HUD.</p></div>
            <a className="btn line" href="/recursos">Ver todos os recursos</a>
          </div>
        </div>
      </section>

      <section className="s act" id="ativar">
        <div className="wrap">
          <div className="head"><h2>Ativação em três passos</h2><p>Você faz tudo no próprio celular, com Android 11 ou mais novo.</p></div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}><div className="ui" aria-hidden="true">{stepArt[i]}</div><h3>{i + 1}. {s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s plans" id="planos">
        <div className="wrap">
          <div className="head"><h2>Planos e preços</h2><p>Todos liberam o aplicativo inteiro. O pagamento é por Pix e nada renova sozinho.</p></div>
          <ul className="pl">
            {plans.map((p) => (
              <li key={p.id} className={p === best ? "best" : undefined}>
                <h3>{p.name}{savings(p, plans) > 0 && p === best && <span>Economize {brl(savings(p, plans))}</span>}</h3>
                <div className="pr">{brl(p.price_cents)}</div>
                <p>{planNote(p)}</p>
                <a className="btn" href={`/comprar?plano=${encodeURIComponent(p.id)}`}>Comprar {p.name.toLowerCase()}</a>
              </li>
            ))}
          </ul>
          <div className="note">
            <span>Compre com a mesma conta que você usa no aplicativo.</span>
            <span>Cada conta funciona em um celular por vez.</span>
          </div>
        </div>
      </section>

      <section className="s" id="duvidas">
        <div className="wrap faq">
          <div><h2>Dúvidas antes de baixar</h2><a className="link" href="/ajuda">Abrir a página de Ajuda</a></div>
          <div>
            {faq.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="s invite" id="influenciadores">
        <div className="wrap">
          <div><h2>Estamos em busca de influenciadores</h2><p>Você joga no celular e gosta de mostrar suas partidas? Venha apresentar o Nexus QG ao seu público e crescer com a gente.</p></div>
          <a className="btn line" href="/influenciadores">Tenho interesse</a>
        </div>
      </section>

      <section className="close" id="baixar">
        <div className="wrap">
          <div><h2>Comece com 15 dias grátis</h2><p>Abra nexusqg.tech no celular, baixe o aplicativo e autorize a instalação. O teste vale para a primeira conta usada em cada aparelho.</p></div>
          <Download release={release}>Baixar a versão {release?.versionName}</Download>
        </div>
      </section>
    </>
  );
}
