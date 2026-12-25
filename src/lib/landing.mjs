// Demonstracao interativa da pagina inicial: arena, toques virtuais, editor, mira, perfis e ativacao.
// Mexe direto no HTML que o React entrega (que nao muda), por isso roda fora do ciclo de render.
import { gameKey } from "./gameKey.mjs";

// posicoes ilustrativas (x%, y%, rotulo), nao sao os presets reais do app
export const SPOTS = {
  w: [16, 52, "W"], a: [9, 68, "A"], s: [16, 80, "S"], d: [23, 68, "D"], g: [33, 86, "G"], 1: [45, 89, "1"], 2: [55, 89, "2"],
  r: [70, 84, "R"], c: [81, 84, "C"], " ": [91, 66, "ESP"], f: [68, 46, "F"], mouse: [87, 42, "●"],
};

const LAYOUTS = {
  ff: [[14, 55], [10, 75], [20, 78], [72, 80], [85, 70], [78, 40]],
  pubg: [[16, 45], [11, 66], [23, 66], [60, 84], [88, 54], [68, 34]],
  cod: [[13, 62], [9, 80], [21, 80], [80, 82], [91, 40], [68, 58]],
};

/** Liga a pagina; devolve a funcao que desliga tudo. */
export function mount() {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const abort = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { signal: abort.signal });
  const screen = $("[data-screen]");

  /* ---------- entrada: tecla -> toque -> registro ---------- */
  const held = new Map(); // tecla -> numero do toque
  const log = $("[data-log]"), touches = $("[data-touches]");
  const NAMES = { " ": "Espaço", mouse: "Clique" };
  function write(head, tail, cls = "") {
    const li = document.createElement("li"), b = document.createElement("b"), span = document.createElement("span");
    li.className = cls; b.textContent = head; span.textContent = tail; li.append(b, span); log.append(li);
    while (log.children.length > 9) log.firstChild.remove();
  }
  function mark(k, down) {
    $$(`[data-k="${k}"], [data-t="${k}"]`).forEach((el) => el.classList.toggle("on", down));
  }
  function press(k) {
    if (!SPOTS[k] || held.has(k)) return;
    const used = new Set(held.values());
    let id = 1; while (used.has(id)) id++;
    held.set(k, id); mark(k, true); touches.textContent = held.size;
    write(`▼ ${NAMES[k] || k.toUpperCase()}`, `toque ${id} · ${SPOTS[k][0]},${SPOTS[k][1]}`);
    act(k);
  }
  function release(k) {
    if (!held.has(k)) return;
    write(`▲ ${NAMES[k] || k.toUpperCase()}`, `solta ${held.get(k)}`, "up");
    held.delete(k); mark(k, false); touches.textContent = held.size;
  }
  const releaseAll = () => [...held.keys()].forEach(release);

  /* ---------- arena: um raycaster pequeno, desenhado por nos ---------- */
  const MAP = ["################", "#..............#", "#..##.....#....#", "#..#......#....#", "#.........#..###", "#....##........#",
    "#....##....#...#", "#..........#...#", "#..###.........#", "#..........##..#", "#..............#", "################"];
  const solid = (x, y) => MAP[y | 0]?.[x | 0] !== ".";
  const me = { x: 2.5, y: 5.5, a: 0, jump: 0, vj: 0, bob: 0, ammo: 30, reload: 0, score: 0, kick: 0, flash: 0, hit: 0, shake: 0, weapon: 1 };
  const targets = [[7.5, 3.5], [13.5, 2.5], [9.5, 7.5], [13.5, 8.5], [4.5, 10.5], [8.5, 1.5]].map(([x, y]) => ({ x, y, down: 0 }));
  const canvas = $("[data-game]"), ctx = canvas.getContext("2d");
  let W = 0, H = 0, zbuf = [];
  const FOV = 1.15;
  function size() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = canvas.width = Math.max(1, Math.round(r.width * dpr)); H = canvas.height = Math.max(1, Math.round(r.height * dpr));
    draw();
  }
  function move(dx, dy) {
    const pad = 0.22;
    if (!solid(me.x + dx + Math.sign(dx) * pad, me.y)) me.x += dx;
    if (!solid(me.x, me.y + dy + Math.sign(dy) * pad)) me.y += dy;
  }
  function project(t) {
    const dx = t.x - me.x, dy = t.y - me.y, dist = Math.hypot(dx, dy);
    let d = Math.atan2(dy, dx) - me.a; d = Math.atan2(Math.sin(d), Math.cos(d));
    return { d, dist: dist * Math.cos(d), sx: W / 2 + (Math.tan(d) / Math.tan(FOV / 2)) * W / 2 };
  }
  function act(k) {
    if (k === " " && !me.jump) me.vj = 2.6;
    if (k === "r" && me.ammo < 30) me.reload = 1;
    if (k === "g") me.shake = 1;
    if (k === "f") me.hit = 0.5;
    if (k === "1" || k === "2") me.weapon = +k;
    if (k === "mouse") shoot();
  }
  function shoot() {
    if (me.reload) return;
    if (!me.ammo) { me.reload = 1; return; }
    me.ammo--; me.kick = 1; me.flash = 1;
    for (const t of targets) {
      if (t.down) continue;
      const p = project(t), half = H / p.dist * 0.2;
      if (Math.abs(p.d) < FOV / 2 && Math.abs(p.sx - W / 2) < half && p.dist < (zbuf[W >> 1] ?? 99)) {
        t.down = 3; me.score++; me.hit = 1; write("★ alvo", `${me.score} no total`); break;
      }
    }
  }
  function step(dt) {
    const speed = (held.has("c") ? 1.1 : 2.3) * dt, cos = Math.cos(me.a), sin = Math.sin(me.a);
    const f = held.has("w") - held.has("s"), s = held.has("d") - held.has("a");
    if (f || s) { move((cos * f - sin * s) * speed, (sin * f + cos * s) * speed); me.bob += dt * 10; }
    me.vj -= 9 * dt; me.jump = Math.max(0, me.jump + me.vj * dt); if (!me.jump) me.vj = Math.max(0, me.vj);
    if (me.reload) { me.reload -= dt / 1.2; if (me.reload <= 0) { me.reload = 0; me.ammo = 30; } }
    for (const k of ["kick", "flash", "hit", "shake"]) me[k] = Math.max(0, me[k] - dt * (k === "flash" ? 9 : 4));
    for (const t of targets) t.down = Math.max(0, t.down - dt);
  }
  function draw() {
    if (!W) return;
    const crouch = held.has("c") ? 1 : 0;
    const hz = H / 2 + me.jump * H * 0.22 - crouch * H * 0.08 + Math.sin(me.bob) * H * 0.008 + (Math.random() - 0.5) * me.shake * H * 0.08;
    let g = ctx.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, "#04080f"); g.addColorStop(1, "#12394a");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
    g = ctx.createLinearGradient(0, hz, 0, H);
    g.addColorStop(0, "#0a1f25"); g.addColorStop(1, "#05090d");
    ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
    ctx.fillStyle = "#22e4c01c";
    const phase = ((me.x * Math.cos(me.a) + me.y * Math.sin(me.a)) % 1 + 1) % 1;
    for (let z = 1; z < 10; z++) { const y = hz + H / (2 * (z - phase)); if (y > hz && y < H) ctx.fillRect(0, y, W, 1.5); }

    const col = 2;
    zbuf = new Array(W);
    let lastCell = "";
    for (let x = 0; x < W; x += col) {
      const ang = me.a + Math.atan(((x / W) * 2 - 1) * Math.tan(FOV / 2));
      const rx = Math.cos(ang), ry = Math.sin(ang);
      let mx = me.x | 0, my = me.y | 0;
      const ddx = Math.abs(1 / rx), ddy = Math.abs(1 / ry), sx = Math.sign(rx), sy = Math.sign(ry);
      let tx = (rx < 0 ? me.x - mx : mx + 1 - me.x) * ddx, ty = (ry < 0 ? me.y - my : my + 1 - me.y) * ddy, side = 0;
      for (let i = 0; i < 40; i++) {
        if (tx < ty) { tx += ddx; mx += sx; side = 0; } else { ty += ddy; my += sy; side = 1; }
        if (MAP[my]?.[mx] !== ".") break;
      }
      const dist = Math.max(0.1, (side ? ty - ddy : tx - ddx) * Math.cos(ang - me.a));
      zbuf.fill(dist, x, x + col);
      const h = H / dist, top = hz - h / 2, fog = Math.max(0, 1 - dist / 12);
      ctx.fillStyle = `hsl(194 ${40 + side * 6}% ${5 + fog * (side ? 15 : 21)}%)`;
      ctx.fillRect(x, top, col, h);
      ctx.fillStyle = `rgba(34,228,192,${0.12 + fog * 0.6})`;
      ctx.fillRect(x, top, col, Math.max(1, H * 0.004));
      ctx.fillRect(x, top + h - 1, col, 1);
      const cell = mx + ":" + my + ":" + side;
      if (cell !== lastCell && x) ctx.fillRect(x, top, 1.5, h);
      lastCell = cell;
    }

    targets.map((t) => ({ t, p: project(t) })).filter((o) => !o.t.down && o.p.dist > 0.8 && Math.abs(o.p.d) < FOV)
      .sort((a, b) => b.p.dist - a.p.dist).forEach(({ p }) => {
        const r = H / p.dist * 0.2, cx = p.sx, cy = hz;
        if (cx < -r || cx > W + r || p.dist > (zbuf[Math.max(0, Math.min(W - 1, cx | 0))] ?? 99)) return;
        [["#ff5c6c", 1], ["#140a10", 0.68], ["#ff5c6c", 0.36]].forEach(([c, k]) => {
          ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, 7); ctx.fillStyle = c; ctx.fill();
        });
      });

    // arma, mira e painel
    const u = H / 100, kick = me.kick * u * 5, sway = Math.sin(me.bob / 2) * u * 1.5, gx = W * 0.6 + sway, gy = H + kick;
    const gun = me.weapon === 1 ? [[-9, 0], [-6, -24], [-2, -30], [4, -30], [7, -20], [16, 0]] : [[-6, 0], [-4, -16], [0, -19], [6, -19], [8, -10], [11, 0]];
    ctx.beginPath(); gun.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](gx + x * u, gy + y * u)); ctx.closePath();
    ctx.fillStyle = "#0d141c"; ctx.fill(); ctx.strokeStyle = "#22e4c0aa"; ctx.lineWidth = 1.5; ctx.stroke();
    if (me.flash) { ctx.beginPath(); ctx.arc(gx + u, gy - (me.weapon === 1 ? 33 : 22) * u, u * 4 * me.flash, 0, 7); ctx.fillStyle = "#ffe7a3"; ctx.fill(); }
    const cx = W / 2, cy = H / 2, gap = u * (2 + me.kick * 3);
    ctx.strokeStyle = me.hit ? "#ff5c6c" : "#ffffffdd"; ctx.lineWidth = Math.max(1.5, u * 0.45);
    ctx.beginPath();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { ctx.moveTo(cx + x * gap, cy + y * gap); ctx.lineTo(cx + x * (gap + u * 3), cy + y * (gap + u * 3)); });
    ctx.stroke();
    ctx.font = `600 ${u * 5}px "JetBrains Mono Variable", monospace`; ctx.fillStyle = "#ffffffcc"; ctx.textBaseline = "top";
    ctx.textAlign = "left"; ctx.fillText(me.reload ? "recarregando…" : `munição ${me.ammo}/30`, u * 4, u * 4);
    ctx.textAlign = "right"; ctx.fillText(`alvos ${me.score}`, W - u * 4, u * 4);
  }

  /* ---------- demonstracao automatica ate a pessoa assumir ---------- */
  let auto = !still, paused = false, visible = true, botT = 0, turn = 0, raf = 0;
  const mode = $("[data-mode]"), pauseBtn = $("[data-pause]");
  function takeOver() {
    if (!auto) return;
    auto = false; releaseAll();
    mode.textContent = "você está no controle";
  }
  function bot(dt) {
    botT -= dt;
    const ahead = [0.6, 1.2, 1.8, 2.4].some((d) => solid(me.x + Math.cos(me.a) * d, me.y + Math.sin(me.a) * d));
    const aim = targets.filter((t) => !t.down).map(project).find((p) => Math.abs(p.d) < 0.35 && p.dist < (zbuf[Math.max(0, p.sx | 0)] ?? 0));
    if (aim) {
      me.a += aim.d * Math.min(1, dt * 7);
      if (ahead || aim.dist < 2.5) release("w");
      if (Math.abs(aim.d) < 0.03 && botT <= 0) { press("mouse"); setTimeout(() => release("mouse"), 120); botT = 0.45; }
      return;
    }
    if (ahead) { release("w"); turn = turn || (Math.random() < 0.5 ? -1 : 1); me.a += turn * dt * 2; return; }
    turn = 0; press("w"); me.a += Math.sin(performance.now() / 1400) * dt * 0.5;
    if (botT <= 0) {
      const k = ["a", "d", " ", "r", "c"][Math.random() * 5 | 0];
      press(k); setTimeout(() => release(k), 300); botT = 1.4;
    }
  }
  let last = performance.now(), frames = 0, since = last;
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (visible && !paused) {
      if (auto) bot(dt);
      step(dt); draw();
      frames++;
      if (now - since > 1000) { $("[data-fps]").textContent = Math.round(frames * 1000 / (now - since)); frames = 0; since = now; }
    } else { frames = 0; since = now; }
    raf = requestAnimationFrame(loop);
  }
  on(pauseBtn, "click", () => {
    paused = !paused;
    pauseBtn.textContent = paused ? "Continuar" : "Pausar";
    pauseBtn.setAttribute("aria-pressed", paused);
  });
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) releaseAll(); }, { threshold: 0.3 });
  seen.observe(screen);

  /* teclado fisico */
  on(window, "keydown", (e) => {
    const t = e.target;
    const k = gameKey({
      key: e.key, ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: e.altKey, visible,
      inField: !!t.closest?.("input, textarea, select, [contenteditable], [role=dialog]"),
      onControl: !!t.closest?.("button, a, summary"),
    });
    if (!k) return;
    if (k === " ") e.preventDefault(); // o espaco nao rola a pagina durante o teste
    takeOver(); press(k);
  });
  on(window, "keyup", (e) => release(e.key.toLowerCase()));
  on(window, "blur", releaseAll);

  /* mouse e dedo na tela */
  let lastX = null, moveLog = 0;
  on(screen, "pointermove", (e) => {
    const dx = lastX === null ? 0 : e.clientX - lastX; lastX = e.clientX;
    if (!dx || auto) { if (auto && Math.abs(dx) > 3) takeOver(); return; }
    me.a += dx * 0.006;
    if (performance.now() - moveLog > 350) { moveLog = performance.now(); write("⇄ mouse", `mira ${dx > 0 ? "+" : ""}${Math.round(dx)} px`); }
  });
  on(screen, "pointerleave", () => { lastX = null; release("mouse"); });
  on(screen, "pointerdown", (e) => { takeOver(); lastX = e.clientX; if (e.pointerType === "mouse") press("mouse"); });
  on(window, "pointerup", () => release("mouse"));
  $$("[data-t]").forEach((b) => {
    on(b, "pointerdown", (e) => { e.preventDefault(); takeOver(); press(b.dataset.t); });
    ["pointerup", "pointerleave", "pointercancel"].forEach((n) => on(b, n, () => release(b.dataset.t)));
  });
  on($("[data-play]"), "click", () => {
    takeOver(); paused = false; pauseBtn.textContent = "Pausar";
    $("#demo").scrollIntoView({ block: "center" });
  });
  const resized = new ResizeObserver(size);
  resized.observe(canvas);
  raf = requestAnimationFrame(loop);
  if (still) mode.textContent = "aperte uma tecla para começar";

  /* ---------- recursos ---------- */
  $$("[data-card]").forEach((c) => on(c, "pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }));
  // editor: arrastar (ou setas) e ver o perfil em texto
  const board = $("[data-board]"), profile = $("[data-profile]");
  const dump = () => (profile.textContent = "# exemplo\n" + $$("button", board).map((k) => `${k.textContent.padEnd(7)}${Math.round(parseFloat(k.style.left))} ${Math.round(parseFloat(k.style.top))}`).join("\n"));
  const place = (k, x, y) => { k.style.left = Math.min(92, Math.max(8, x)) + "%"; k.style.top = Math.min(88, Math.max(12, y)) + "%"; dump(); };
  $$("button", board).forEach((k) => {
    on(k, "pointerdown", (e) => k.setPointerCapture(e.pointerId));
    on(k, "pointermove", (e) => {
      if (!k.hasPointerCapture(e.pointerId)) return;
      const r = board.getBoundingClientRect();
      place(k, (e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
    });
    on(k, "keydown", (e) => {
      const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
      if (!d) return;
      e.preventDefault(); place(k, parseFloat(k.style.left) + d[0], parseFloat(k.style.top) + d[1]);
    });
  });
  dump();
  // mira
  const aimbox = $("[data-aimbox]"), cross = $("[data-cross]");
  on(aimbox, "pointermove", (e) => {
    const r = aimbox.getBoundingClientRect(), clamp = (v, m) => Math.max(-m, Math.min(m, v));
    const x = clamp((e.clientX - r.left - r.width / 2) * $("[data-sx]").value, r.width / 2 - 14);
    const y = clamp((e.clientY - r.top - r.height / 2) * $("[data-sy]").value, r.height / 2 - 14);
    cross.style.translate = `${x}px ${y}px`;
  });
  // perfis
  const dots = $$("[data-layout] i");
  const show = (name) => dots.forEach((d, i) => { d.style.left = LAYOUTS[name][i][0] + "%"; d.style.top = LAYOUTS[name][i][1] + "%"; });
  $$("[data-profile-btn]").forEach((b) => on(b, "click", () => {
    $$("[data-profile-btn]").forEach((o) => o.setAttribute("aria-pressed", o === b)); show(b.dataset.profileBtn);
  }));
  show("ff");
  // ativacao
  $$("[data-step]").forEach((b) => on(b, "click", () => {
    $$("[data-step]").forEach((o) => o.setAttribute("aria-pressed", o === b));
    $$("[data-view]").forEach((v) => v.classList.toggle("on", v.dataset.view === b.dataset.step));
  }));
  // secao atual no menu
  const links = $$(".nav nav a");
  const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && links.forEach((a) => a.classList.toggle("here", a.hash === "#" + e.target.id))), { rootMargin: "-40% 0px -55%" });
  $$(".sec").forEach((s) => spy.observe(s));

  return () => {
    releaseAll();
    abort.abort();
    cancelAnimationFrame(raf);
    [seen, resized, spy].forEach((o) => o.disconnect());
  };
}
