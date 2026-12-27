import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

// Posições do perfil de Call of Duty no app (em % da tela).
const HUD: [string, string, number, number][] = [
  ["shift", "⇧", 16.1, 22], ["pad", "", 16.1, 66], ["h", "H", 49.5, 62], ["f", "F", 54.6, 50], ["1", "1", 40.8, 84], ["2", "2", 55.3, 84],
  ["g", "G", 75.4, 57], ["mouse", "●", 82.6, 72], ["m", "M", 90, 14], ["m2", "M2", 89.5, 44], [" ", "␣", 93.6, 68], ["r", "R", 75.5, 89], ["c", "C", 86.4, 90],
];
const ROWS = ["esc 1 2 3 4 5 6 7 8 9 0", "tab q w e r t y u i o p", "shift a s d f g h j k l ç", "ctrl z x c v b n m , .", "space"].map((r) => r.split(" "));
const WIDTH: Record<string, number> = { tab: 1.4, shift: 1.7, ctrl: 1.5, esc: 1.2 };
const MOVE: Record<string, [number, number]> = { w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0] };
const MAPPED = new Set([...Object.keys(MOVE), ...HUD.map(([k]) => k)]);
const DEMO = [["w"], ["w", "d"], ["w", "d", "mouse"], ["w", "mouse"], ["w", " "], ["w"], ["r"], ["a"], ["a", "c"], ["c", "mouse"], ["g"], ["w", "shift"], ["w", "shift"], ["f"]];
const AIM = [[0, 0], [40, -8], [90, 10], [60, 22], [-30, 4], [-70, -12]];

/** Abertura: a tecla acende e o toque correspondente acende no celular. Ilustração, sem áudio nem jogo. */
export function Rig() {
  const [n, setN] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => scrollY < innerHeight && setN((v) => v + 1), 620);
    return () => clearInterval(timer);
  }, [playing]);

  const held = DEMO[n % DEMO.length];
  const [ax, ay] = AIM[n % AIM.length];
  const x = held.reduce((s, k) => s + (MOVE[k]?.[0] ?? 0), 0);
  const y = held.reduce((s, k) => s + (MOVE[k]?.[1] ?? 0), 0);
  const size = Math.hypot(x, y) || 1;
  const on = (k: string) => (k === "pad" ? x || y : held.includes(k)) ? " on" : "";

  return (
    <>
      <div className="rig" aria-hidden="true">
        <div className="phone">
          <div className="scr">
            <span className="aim" style={{ transform: `translate(${ax}px,${ay}px)` }} />
            {HUD.map(([k, label, left, top]) => (
              <i key={k} className={`${k === "pad" ? "stickpad" : k === "mouse" ? "fire" : ""}${on(k)}`} style={{ left: `${left}%`, top: `${top}%` }}>
                {k === "pad" ? <span className="stick" style={{ transform: `translate(${(x / size) * 70}%,${(y / size) * 70}%)` }} /> : label}
              </i>
            ))}
          </div>
        </div>
        <div className="board">
          {ROWS.map((row) => (
            <div key={row[0]}>
              {row.map((name) => {
                const k = name === "space" ? " " : name;
                return (
                  <b key={name} className={`${MAPPED.has(k) ? "map" : ""}${on(k)}`} style={{ flex: WIDTH[name] ?? 1, margin: k === " " ? "0 27%" : undefined }}>
                    {k === " " ? "" : k.length > 1 ? k[0].toUpperCase() + k.slice(1) : k.toUpperCase()}
                  </b>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="pause" onClick={() => setPlaying((p) => !p)}>{playing ? "Pausar animação" : "Ver animação"}</button>
    </>
  );
}

const KEYS: [string, number, number, boolean?][] = [
  ["W A S D", 22, 72, true], ["F", 50, 34], ["H", 42, 56], ["Mira", 63, 30, true], ["G", 72, 55], ["Espaço", 90, 56, true], ["R", 68, 80], ["1", 46, 82],
];
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] };

/** Amostra do editor: arrastar com o dedo ou o mouse, ou mover com as setas. */
export function Editor() {
  const area = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState(() => KEYS.map(([, x, y]) => [x, y]));
  const place = (i: number, x: number, y: number) => setSpots((all) => all.map((s, j) => (j === i ? [clamp(x, 5, 95), clamp(y, 9, 92)] : s)));
  const drag = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const r = area.current!.getBoundingClientRect();
    place(i, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  };
  const nudge = (i: number) => (e: KeyboardEvent) => {
    const step = ARROWS[e.key];
    if (!step) return;
    e.preventDefault();
    place(i, spots[i][0] + step[0], spots[i][1] + step[1]);
  };
  return (
    <div className="ed" ref={area}>
      <div className="tools" aria-hidden="true"><span>Adicionar tecla</span><span>D-Pad</span><span>Mira</span><span>Macro</span></div>
      <span className="save" aria-hidden="true">Salvar</span>
      {KEYS.map(([label, , , wide], i) => (
        <button
          key={label} type="button" className={`k${wide ? " wide" : ""}`} aria-label={`Tecla ${label}, mova com as setas`}
          style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag(i)} onKeyDown={nudge(i)}
        >{label}</button>
      ))}
    </div>
  );
}

function Axis({ name, start }: { name: string; start: number }) {
  const [v, setV] = useState(start);
  return <label>{name}<input type="range" min="0.1" max="2" step="0.1" value={v} onChange={(e) => setV(Number(e.target.value))} /><output>{v.toFixed(1).replace(".", ",")}</output></label>;
}

export function Aim() {
  return (
    <div className="sens">
      <Axis name="Eixo X" start={1.2} />
      <Axis name="Eixo Y" start={0.8} />
      <div className="hz" aria-hidden="true"><span>125</span><span>250</span><span className="sel">500</span><span>1000</span></div>
    </div>
  );
}
