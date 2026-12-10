/**
 * Tampon: a stamp on its ink pad, beside a sheet of dotted paper. The
 * pointer is projected onto the sheet; the stamp glides over it, lifted, and
 * presses down when the hand holds still, inking the dots under its face.
 * The ink fades back to the paper's dots. At rest the stamp sits on its pad,
 * its knob lit, beside the last mark it left. The slider is the afterglow,
 * in seconds.
 *
 * The pattern: paint and decay, on a position. Springs for where the stamp
 * is, a decay per dot, a hit test on the sheet's plane, which never moves.
 */
const {
  Cam, circ, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS,
  flatDot, mk, place, pointer, put, register, disposer, solid,
} = HL;

const SX = 100, SY = 76, ST = 1.5, STEP = 7, M = 8, HALF = 9;
const PAD = [-34, 2, -6, 30], PH = 5, LIFT = 16, HOLD = 160, PRESS = 520, UP = 9;
const REST = [(PAD[0] + PAD[2]) / 2, (PAD[1] + PAD[3]) / 2, PH];
const SEED = [68, 50];

/** A circle's ring moved to (x, y). */
const at = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let glow = value;
  const C = Cam(45, 0.5, 1.9);
  fit(C, [[PAD[0], PAD[1], 0], [SX, SY, 0], [SX, 0, 0], [PAD[0], SY, 0], [PAD[0], PAD[1], PH + 23], [SX, 0, LIFT + 25]], 200, 172);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [pr, pi] = rings(...PAD, 4, 1.4);
  put(solid(g), prism(P, front, pr, pi, 0, PH));
  const [sr, si] = rings(0, 0, SX, SY, 3, 1);
  put(solid(g), prism(P, front, sr, si, 0, ST));

  // The paper's dots, each with an ink level and the level it fades back to.
  const dots = [];
  for (let y = M; y <= SY - M + 0.1; y += STEP) for (let x = M; x <= SX - M + 0.1; x += STEP) {
    const seed = Math.abs(x - SEED[0]) <= HALF && Math.abs(y - SEED[1]) <= HALF ? 0.5 : 0;
    const el = flatDot(g, C, 0.75, "dot off");
    place(el, P(x, y, ST));
    dots.push({ x, y, e: seed, floor: seed, el, cls: "" });
  }

  // The stamp: a rubber block, a stem and a knob, bottom to top.
  const base = solid(g), stem = solid(g), knob = solid(g);
  const [sb, sbi] = rings(-HALF, -HALF, HALF, HALF, 2.6, 1.2);
  const stemR = circ(3.2, 12), stemI = circ(2.2, 12), knobR = circ(6.4, 24), knobI = circ(5.2, 24);
  const px = spring(REST[0]), py = spring(REST[1]), pz = spring(REST[2]);
  let drawn = "";

  function drawStamp() {
    const x = px.x, y = py.x, z = pz.x, key = x.toFixed(2) + y.toFixed(2) + z.toFixed(2);
    if (key === drawn) return;
    drawn = key;
    put(base, prism(P, front, sb.map((q) => ({ ...q, u: q.u + x, v: q.v + y })), sbi.map((q) => ({ ...q, u: q.u + x, v: q.v + y })), z, z + 5));
    put(stem, prism(P, front, at(stemR, x, y), at(stemI, x, y), z + 5, z + 17));
    put(knob, prism(P, front, at(knobR, x, y), at(knobI, x, y), z + 17, z + 23));
  }

  let over = null, last = 0;
  const cls = (e) => (e >= 0.7 ? "dot" : e >= 0.3 ? "dot m" : "dot off");
  const B = register(stage, (dt, now) => {
    let m = false;
    // held still, the stamp comes down, presses, then lifts off its print
    const held = now - last;
    if (over) { const t = held < HOLD ? ST + LIFT : held < HOLD + PRESS ? ST : ST + UP; if (pz.t !== t) pz.t = t; }
    for (const s of [px, py, pz]) if (stepS(s, dt)) m = true;
    drawStamp();
    const pressed = over && held >= HOLD && pz.t === ST && pz.x < ST + 2;
    for (const d of dots) {
      if (pressed && Math.abs(d.x - px.x) <= HALF && Math.abs(d.y - py.x) <= HALF) d.e = 1;
      else if (d.e > d.floor) { d.e = Math.max(d.floor, d.e - dt / glow); m = true; }
      const c = cls(d.e);
      if (c !== d.cls) { d.cls = c; d.el.setAttribute("class", c); }
    }
    knob.sil.classList.toggle("hi", !over);
    return m || (over && held <= HOLD + PRESS + 50);
  });
  bag.add(B.unregister);

  bag.add(pointer(stage, {
    move: ([sx, sy]) => {
      const [wx, wy] = unproj(C, sx, sy, ST);
      if (wx < -4 || wy < -4 || wx > SX + 4 || wy > SY + 4) { over = null; }
      else {
        over = [clamp(wx, HALF, SX - HALF), clamp(wy, HALF, SY - HALF)];
        last = performance.now();
        px.t = over[0]; py.t = over[1]; pz.t = ST + LIFT;
      }
      if (!over) { px.t = REST[0]; py.t = REST[1]; pz.t = REST[2]; }
      read.textContent = over ? `case ${Math.round(over[0] / STEP)}·${Math.round(over[1] / STEP)}` : "rest";
      B.wake();
    },
    leave: () => { over = null; px.t = REST[0]; py.t = REST[1]; pz.t = REST[2]; read.textContent = "rest"; B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { glow = v; }, destroy: bag.dispose };
}

hairline({
  name: "tampon",
  means: "Un tampon glisse sur la feuille, s'y pose quand la main s'arrête, et laisse sa marque qui s'efface.",
  rules: [1, 4, 5, 7],
  range: [1, 2.5, 6],
  tour: [[210, 170], [270, 200], [190, 230], null],
  mount,
});
