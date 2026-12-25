import { useEffect } from "react";
import { Avise } from "@/components/Avise";
import { SPOTS, mount } from "@/lib/landing.mjs";
import { faq, games, steps } from "@/lib/site";

const flow = [
  ["Você aperta", "Teclado e mouse ligados ao celular.", "KeyW"],
  ["O app lê", "O Nexus QG Mobile consulta o perfil do jogo aberto.", "perfil: Free Fire"],
  ["Vira toque", "A tecla se transforma num toque no lugar que você definiu.", "touch 17% · 52%"],
  ["O jogo responde", "Para o jogo, é um dedo na tela.", "andar ↑"],
];
const deck = ["1", "2", "w", "r", "f", "g", "c", "a", "s", "d", " "];
const board = [["W", 18, 62], ["R", 80, 72], ["Espaço", 86, 36]] as const;
const listed = <p className="listed">Pronto: seu e-mail está na lista de aviso.</p>;

export default function Home() {
  useEffect(() => mount(), []);

  return (
    <>
      <section className="hero">
        <p className="pill"><i />Mobilador para Android · sem root no Android 11+</p>
        <h1>
          Aperte no teclado.
          <br />
          <span>Toque no jogo.</span>
        </h1>
        <p className="lead">O Nexus QG Mobile transforma cada tecla e cada movimento do mouse em um toque na tela do seu celular. Experimente agora, aqui mesmo.</p>
        <div className="cta">
          <button type="button" className="btn" data-play>Testar no navegador</button>
          <Avise className="btn ghost" done={listed}>Avise-me quando sair</Avise>
        </div>

        <div className="stage" id="demo">
          <div className="stage-bar">
            <span className="dot" />
            <span data-mode>demonstração automática</span>
            <span className="grow" />
            <span className="stat"><b data-touches>0</b> toques ativos</span>
            <span className="stat"><b data-fps>–</b> fps</span>
            <button type="button" className="mini" data-pause aria-pressed="false">Pausar</button>
          </div>
          <div className="stage-body">
            <div className="device">
              <div className="screen" data-screen>
                <canvas data-game role="img" aria-label="Arena de demonstração: ande com W A S D, mire com o mouse e clique para atirar" />
                <div className="overlay" aria-hidden="true">
                  {Object.entries(SPOTS).map(([k, [x, y, label]]) => (
                    <i key={k} className="tap" data-k={k} style={{ left: `${x}%`, top: `${y}%` }}>{label}</i>
                  ))}
                </div>
              </div>
            </div>
            <aside className="inspector">
              <h2>Inspetor de toques</h2>
              <ol data-log aria-live="off" />
              <p>tecla → toque → posição na tela</p>
            </aside>
          </div>
          <div className="deck" aria-hidden="true">
            <div className="keys">
              {deck.map((k) => (
                <span key={k} data-k={k} className={k === " " ? "space" : undefined}>{k === " " ? "Espaço" : k.toUpperCase()}</span>
              ))}
            </div>
            <div className="mouse" data-k="mouse"><i /></div>
          </div>
          <div className="pad" role="group" aria-label="Controles de toque">
            <div className="dpad">
              {["w", "a", "s", "d"].map((k) => (
                <button type="button" key={k} data-t={k}>{k.toUpperCase()}</button>
              ))}
            </div>
            <div className="acts">
              <button type="button" data-t="mouse">Tiro</button>
              <button type="button" data-t=" ">Pulo</button>
              <button type="button" data-t="r">Recarga</button>
              <button type="button" data-t="c">Agachar</button>
            </div>
          </div>
        </div>
        <p className="hint">
          <span className="fine">Use <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> para andar, mova o mouse sobre a tela para mirar e clique para atirar.</span>
          <span className="coarse">Segure os botões abaixo da tela e arraste nela para mirar.</span>
        </p>
      </section>

      <section className="compat" aria-label="Jogos com controles prontos">
        <p>Controles prontos para o HUD padrão de</p>
        <ul>
          {games.map((g) => (
            <li key={g.id}><img src={g.icon} alt="" width={44} height={44} />{g.name}</li>
          ))}
        </ul>
      </section>

      <section className="sec" id="como">
        <header>
          <p className="eyebrow">Como funciona</p>
          <h2>Do seu teclado até o jogo, em quatro passos</h2>
        </header>
        <ol className="flow">
          {flow.map(([title, text, code], i) => (
            <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p><code>{code}</code></li>
          ))}
        </ol>
      </section>

      <section className="sec" id="recursos">
        <header>
          <p className="eyebrow">Recursos</p>
          <h2>Ajuste cada detalhe do seu jeito</h2>
        </header>
        <div className="bento">
          <article className="card wide" data-card>
            <h3>Editor de teclas</h3>
            <p>Arraste cada tecla para cima do botão do jogo. O perfil pode ser exportado e importado em texto.</p>
            <div className="editor">
              <div className="board" data-board>
                {board.map(([k, x, y]) => (
                  <button type="button" key={k} style={{ left: `${x}%`, top: `${y}%` }} aria-describedby="board-help">{k}</button>
                ))}
              </div>
              <pre data-profile />
            </div>
            <span id="board-help" className="sr-only">Arraste ou use as setas para mover a tecla.</span>
          </article>
          <article className="card" data-card>
            <h3>Mira no mouse</h3>
            <p>Sensibilidade separada para X e Y.</p>
            <div className="aimbox" data-aimbox><i data-cross /></div>
            <label>Eixo X <input type="range" min="0.4" max="2" step="0.1" defaultValue="1.2" data-sx /></label>
            <label>Eixo Y <input type="range" min="0.4" max="2" step="0.1" defaultValue="0.8" data-sy /></label>
          </article>
          <article className="card" data-card>
            <h3>Um perfil por jogo</h3>
            <p>Trocou de jogo, o mapeamento acompanha.</p>
            <div className="tabs" role="group" aria-label="Perfil">
              {games.map((g, i) => (
                <button type="button" key={g.id} aria-pressed={i === 0} data-profile-btn={g.id}>
                  <img src={g.icon} alt={g.name} width={40} height={40} />
                </button>
              ))}
            </div>
            <div className="layout" data-layout aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          </article>
          <article className="card" data-card>
            <h3>Macros</h3>
            <p>Grave uma ação e dispare com uma tecla.</p>
            <svg className="macro" viewBox="0 0 240 100" aria-hidden="true">
              <path id="mp" d="M14,80 C50,80 50,22 90,28 S140,88 172,62 S206,18 226,24" />
              <circle r="7">
                <animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#mp" /></animateMotion>
              </circle>
            </svg>
          </article>
          <article className="card" data-card>
            <h3>Sem root</h3>
            <p>A ativação é feita no próprio aparelho.</p>
            <p className="big">11<small>+</small></p>
            <p className="muted">versão do Android</p>
          </article>
          <article className="card full" data-card>
            <h3>Base de código aberto</h3>
            <p>Construído sobre o <a href="https://github.com/Xtr126/XtMapper">XtMapper</a>, projeto com licença GPL-3.0 que você pode ler linha por linha.</p>
            <pre className="term">
              <span>$</span> base      XtMapper 2.6.1{"\n"}
              <span>$</span> licença   GPL-3.0{"\n"}
              <span>$</span> root      opcional
            </pre>
          </article>
        </div>
      </section>

      <section className="sec" id="ativar">
        <header>
          <p className="eyebrow">Ativação</p>
          <h2>Liga uma vez, direto no celular</h2>
        </header>
        <div className="activate">
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <button type="button" aria-pressed={i === 0} data-step={i}><b>{s.title}</b><span>{s.text}</span></button>
              </li>
            ))}
          </ol>
          <div className="handset" aria-hidden="true">
            <div data-view="0" className="on">
              <p className="ht">Opções do desenvolvedor</p>
              <p className="row">Depuração sem fio <i className="switch" /></p>
              <p className="row dim">Depuração USB <i className="switch off" /></p>
            </div>
            <div data-view="1">
              <p className="ht">Nexus QG Mobile</p>
              <p className="note">Digite o código de pareamento</p>
              <p className="code">{[4, 8, 2, 9, 1, 3].map((n, i) => <i key={i}>{n}</i>)}</p>
            </div>
            <div data-view="2">
              <div className="ok">✓</div>
              <p className="ht">Serviço ativo</p>
              <p className="note">Abra o jogo</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec faq" id="duvidas">
        <header>
          <p className="eyebrow">Dúvidas</p>
          <h2>Antes de usar</h2>
        </header>
        <div>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final">
        <h2>
          Seu setup já está na mesa.
          <br />
          <span>Falta o app.</span>
        </h2>
        <Avise className="btn" done={listed}>Avise-me quando sair</Avise>
      </section>
    </>
  );
}
