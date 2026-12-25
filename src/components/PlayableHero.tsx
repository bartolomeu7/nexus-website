import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";
import { GAME_KEYS, gameKey } from "@/lib/gameKey.mjs";
import { games } from "@/lib/site";

// posicoes ilustrativas (x%, y%), nao sao os presets reais do app
const spots: Record<string, [number, number]> = {
  w: [17, 52], a: [10, 68], s: [17, 80], d: [24, 68], r: [72, 84], g: [33, 83],
  c: [83, 84], f: [70, 48], "1": [46, 89], "2": [59, 89], " ": [91, 66],
};
const blocks = [[8, 14, 20], [30, 7, 11], [63, 10, 16], [80, 6, 30]];
const label = (k: string) => (k === " " ? "Espaço" : k.toUpperCase());

/** Faixa rotativa com os jogos que ja vem configurados. */
function GameStrip() {
  const [paused, setPaused] = useState(false);
  const half = [...games, ...games, ...games];
  return (
    <div className="strip" data-paused={paused} role="region" aria-label={`Controles prontos para ${games.map((g) => g.name).join(", ")}`}>
      <div className="strip-track" aria-hidden="true">
        {[...half, ...half].map((g, i) => (
          <span key={i} className="strip-item">
            <img src={g.icon} alt="" width={44} height={44} />
            <span>
              {g.name}
              <small>Controles prontos</small>
            </span>
          </span>
        ))}
      </div>
      <button type="button" className="strip-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Continuar a faixa de jogos" : "Pausar a faixa de jogos"}>
        {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

export function PlayableHero() {
  const [lit, setLit] = useState<string[]>([]);
  const root = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const aim = useRef<HTMLElement>(null);
  const press = (k: string, on: boolean) => setLit((l) => (on ? [...l.filter((x) => x !== k), k] : l.filter((x) => x !== k)));

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const k = gameKey({
        key: e.key,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        altKey: e.altKey,
        inField: !!t.closest?.("input, textarea, select, [contenteditable], [role=dialog]"),
        onControl: !!t.closest?.("button, a"),
        visible: (root.current?.getBoundingClientRect().bottom ?? 0) > window.innerHeight / 2,
      });
      if (!k) return;
      if (k === " ") e.preventDefault(); // nao deixa o espaco rolar a pagina durante o teste
      press(k, true);
    };
    const up = (e: KeyboardEvent) => press(e.key.toLowerCase(), false);
    const clear = () => setLit([]);
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    addEventListener("blur", clear);
    return () => {
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
      removeEventListener("blur", clear);
    };
  }, []);

  const move = (e: PointerEvent) => {
    const r = screen.current!.getBoundingClientRect();
    aim.current!.style.transform = `translate(${e.clientX - r.left - r.width / 2}px, ${e.clientY - r.top - r.height * 0.48}px)`;
  };
  const tap = (k: string) => {
    press(k, true);
    setTimeout(() => press(k, false), 250);
  };

  return (
    <section ref={root} className="arena">
      <div className="arena-art" aria-hidden="true">
        {["W", "A", "S", "D"].map((k) => (
          <i key={k} className={`cap cap-${k}`}>{k}</i>
        ))}
      </div>
      <GameStrip />
      <div className="container relative flex-1 grid gap-10 py-12 content-center items-center lg:grid-cols-[5fr_7fr]">
        <div>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Jogue no celular com <span className="text-accent">teclado e mouse</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Mobilador para Android, sem root a partir do Android 11. Controles prontos para Free Fire, PUBG Mobile e Call of Duty Mobile.
          </p>
          <p className="mt-7 inline-block rounded-lg bg-primary px-6 py-3 font-bold text-primary-foreground">Download em breve</p>
          <p className="mt-8 hidden pointer-fine:flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            Teste agora: aperte
            {["W", "A", "S", "D", "R", "Espaço"].map((k) => (
              <kbd key={k} className="kbd">{k}</kbd>
            ))}
            e mova o mouse na tela
          </p>
          <p className="mt-8 pointer-fine:hidden text-sm text-muted-foreground">Teste agora: toque nos botões da tela abaixo.</p>
        </div>

        <div className="phone" aria-hidden="true">
          <div ref={screen} className="phone-screen" onPointerMove={move}>
            {blocks.map(([l, w, h]) => (
              <i key={l} className="phone-block" style={{ left: `${l}%`, width: `${w}%`, height: `${h}%` }} />
            ))}
            <i ref={aim} className="phone-aim" />
            {GAME_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                tabIndex={-1}
                className={`vkey${k === " " ? " vkey-wide" : ""}${lit.includes(k) ? " on" : ""}`}
                style={{ left: `${spots[k][0]}%`, top: `${spots[k][1]}%` }}
                onPointerDown={() => tap(k)}
              >
                {label(k)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
