/**
 * Calques: a web page taken apart into four plates: the sheet, its grid,
 * its blocks and its type. Across, the pointer scrubs the gap between the
 * plates; up and down, it picks one, which takes the bright edge. At rest the
 * stack is slightly open, unevenly, and the head line of the type is lit.
 * The slider is the widest gap, in world units.
 *
 * The pattern: scrub and pick. A spring per plate height, a pick on the
 * plates' resting centres, dashed drops painted behind the plate above.
 */
const {
  Cam, clamp, facing, fit, lerp, prism, proj, rings, ringAt, rrect, extremes,
  poly, seg, spring, stepS, mk, pointer, put, register, disposer, solid,
} = HL;

const X0 = 0, X1 = 96, Y0 = 0, Y1 = 72, T = 2.6, N = 4, REST = [0, 10, 23, 38];
const NAMES = ["feuille", "grille", "blocs", "texte"];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gmax = value;
  const C = Cam(45, 0.5, 2.0);
  const zTop = 3 * (T + 30) + T;
  fit(C, [[X0, Y0, 0], [X1, Y1, 0], [X1, Y0, 0], [X0, Y1, 0], [X0, Y0, zTop], [X1, Y0, zTop], [X0, Y1, zTop]], 200, 166);
  const P = proj(C), front = facing(C);
  const [ring, inner] = rings(X0, Y0, X1, Y1, 6, 1.6);
  const ex = extremes(P, ring);

  const g = mk("g", {}, svg), plates = [];
  for (let i = 0; i < N; i++) {
    const grp = mk("g", {}, g);
    const drop = mk("path", { class: "nf dash" }, grp);
    const el = solid(grp);
    const marks = mk("path", { class: "nf lo" }, grp);
    const lead = mk("path", { class: "nf" }, grp);
    plates.push({ grp, drop, el, marks, lead, sp: spring(REST[i], { eps: 0.03 }), drawn: NaN });
  }

  /** The marks a plate carries on its top, at height z: [dim marks, the one lead mark]. */
  function marksOf(i, z) {
    const w = (x, y) => P(x, y, z), s = [];
    if (i === 0) return [poly(ringAt(P, rrect(X0 + 7, Y0 + 7, X1 - 7, Y1 - 7, 3, 4), z)), ""];
    if (i === 1) {
      for (let k = 1; k < 6; k++) s.push(seg(w(X0 + 7 + (k * (X1 - X0 - 14)) / 6, Y0 + 7), w(X0 + 7 + (k * (X1 - X0 - 14)) / 6, Y1 - 7)));
      return [s.join(""), ""];
    }
    if (i === 2) {
      const r = (a, b, c, d) => poly(ringAt(P, rrect(a, b, c, d, 2.5, 4), z));
      return [r(X0 + 8, Y0 + 26, X0 + 54, Y1 - 8) + r(X0 + 60, Y0 + 26, X1 - 8, Y0 + 46) + r(X0 + 60, Y0 + 50, X1 - 8, Y1 - 8), ""];
    }
    for (const y of [Y0 + 24, Y0 + 30, Y0 + 36]) s.push(seg(w(X0 + 10, y), w(X0 + 70, y)));
    s.push(poly(ringAt(P, rrect(X0 + 10, Y0 + 46, X0 + 34, Y0 + 54, 4, 4), z)));
    return [s.join(""), seg(w(X0 + 10, Y0 + 14), w(X0 + 62, Y0 + 14))];
  }

  function draw(i) {
    const p = plates[i], z = p.sp.x;
    if (z === p.drawn) return;
    p.drawn = z;
    put(p.el, prism(P, front, ring, inner, z, z + T));
    const [m, l] = marksOf(i, z + T);
    p.marks.setAttribute("d", m);
    p.lead.setAttribute("d", l);
    if (i === 0) return;
    const zb = plates[i - 1].sp.x + T;
    p.drop.setAttribute("d", ex.map((q) => seg(P(q.u, q.v, zb), P(q.u, q.v, z))).join(""));
  }

  let act = -1;
  function light() {
    plates.forEach((p, i) => p.el.sil.classList.toggle("hi", i === act));
    plates[N - 1].lead.classList.toggle("hi", act < 0);
  }
  light();

  const B = register(stage, (dt) => {
    let m = false;
    for (let i = 0; i < N; i++) { if (stepS(plates[i].sp, dt)) m = true; draw(i); }
    return m;
  });
  bag.add(B.unregister);

  // The pick reads the plates' resting centres, never where they are drawn now.
  const centre = REST.map((z) => P((X0 + X1) / 2, (Y0 + Y1) / 2, z + T)[1]);
  const pick = (sy) => {
    let best = -1, d = 26;
    centre.forEach((cy, i) => { if (Math.abs(sy - cy) < d) { d = Math.abs(sy - cy); best = i; } });
    return best;
  };
  let sx = null;
  function retarget() {
    const gap = sx === null ? null : lerp(3, gmax, clamp((sx - 110) / 180, 0, 1));
    plates.forEach((p, i) => { p.sp.t = gap === null ? REST[i] : i * (T + gap); });
    B.wake();
  }

  bag.add(pointer(stage, {
    move: ([x, y]) => {
      sx = x;
      const a = pick(y);
      if (a !== act) { act = a; light(); }
      read.textContent = act < 0 ? "rest" : NAMES[act];
      retarget();
    },
    leave: () => { sx = null; act = -1; light(); read.textContent = "rest"; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { gmax = v; if (sx !== null) retarget(); }, destroy: bag.dispose };
}

hairline({
  name: "calques",
  means: "Une page web en quatre calques : le pointeur les écarte, et choisit celui qui s'allume.",
  rules: [1, 4, 5, 6],
  range: [10, 18, 30],
  tour: [[140, 210], [230, 160], [290, 110], null],
  mount,
});
