/**
 * Tapis: a conveyor carrying rough lumps through a gate; they come out the
 * far side as clean blocks. The belt always runs. Over it, the pointer slows
 * time so one block can be followed, and the block nearest the pointer takes
 * the bright edge; at rest the gate's lintel is lit. Blocks rise from the
 * belt at one end and sink into it at the other. The slider is the speed
 * the belt keeps under the hand, as a share of its own.
 *
 * The pattern: dilate time. An ambient phase, a spring on its rate, depth
 * order kept by moving groups, a pick on the belt's plane.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS, reducedMotion,
  flatDot, mk, place, pointer, put, register, disposer, solid, seg,
} = HL;

const L = 150, W = 30, BT = 5, GX = 72, GW = 10, PH = 34, N = 5, SP = L / N, V = 12, B = 6, END = 10;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let slow = value;
  const C = Cam(45, 0.5, 2.15);
  fit(C, [[0, -6, 0], [L, W + 6, 0], [L, -6, 0], [0, W + 6, 0], [GX, -6, PH + 6], [GX + GW, W + 6, PH + 6]], 200, 170);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  const [br, bi] = rings(0, 0, L, W, 6, 1.6);
  put(solid(g), prism(P, front, br, bi, 0, BT));
  const stripes = mk("path", { class: "nf lo" }, g);

  const post = (y0, y1) => { const el = solid(g), [r, i] = rings(GX, y0, GX + GW, y1, 2.4, 1); put(el, prism(P, front, r, i, BT, PH)); return el; };
  const far = post(-6, 0);
  const lintel = solid(g), near = post(W, W + 6);
  { const [r, i] = rings(GX - 1, -7, GX + GW + 1, W + 7, 2.6, 1.2); put(lintel, prism(P, front, r, i, PH, PH + 6)); }
  near.g.after(lintel.g);

  // Each block holds both its forms: a rough lump of two soft pieces, and the clean block it becomes.
  const blocks = [];
  for (let k = 0; k < N; k++) {
    const grp = mk("g", {}, g), lump = solid(grp), knob = solid(grp), cube = solid(grp);
    const dot = flatDot(grp, C, 0.9, "dot m");
    blocks.push({ k, grp, lump, knob, cube, dot, x: 0, key: "" });
  }

  let phase = 0, act = -1, over = null;
  const rate = spring(reducedMotion() ? 0 : 1);
  const y0 = W / 2 - B, y1 = W / 2 + B;

  function drawBlock(b) {
    const x = b.x, h = clamp(Math.min(x, L - x) / END, 0, 1);
    const key = x.toFixed(2);
    if (key === b.key) return;
    b.key = key;
    if (x < GX + GW / 2) {
      const [r, i] = rings(x - B, y0, x + B, y1, 4.5, 1.4), [r2, i2] = rings(x - 4, y0 + 1, x + 2, y1 - 3, 2.8, 1);
      put(b.lump, prism(P, front, r, i, BT, BT + 8 * h));
      put(b.knob, prism(P, front, r2, i2, BT + 8 * h, BT + 13 * h));
      b.cube.sil.setAttribute("d", ""); b.cube.cr.setAttribute("d", ""); b.dot.setAttribute("class", "dot off");
      place(b.dot, P(x - 1, W / 2 - 1, BT + 13 * h));
    } else {
      const [r, i] = rings(x - B, y0, x + B, y1, 1.8, 1.1);
      put(b.cube, prism(P, front, r, i, BT, BT + 12 * h));
      for (const s of [b.lump, b.knob]) { s.sil.setAttribute("d", ""); s.cr.setAttribute("d", ""); }
      b.dot.setAttribute("class", "dot m");
      place(b.dot, P(x, W / 2, BT + 12 * h));
    }
  }

  // Back to front: farther blocks, the far post, then the near post and lintel at their depth among the blocks.
  let order = "";
  function sort() {
    const items = blocks.map((b) => [b.x + W / 2, b.grp]).concat([[GX + GW / 2 - 3, far.g], [GX + GW / 2 + W + 3, near.g], [GX + GW / 2 + W + 3.1, lintel.g]]);
    items.sort((a, b) => a[0] - b[0]);
    const sig = items.map((i) => i[0].toFixed(0)).join();
    if (sig === order) return;
    order = sig;
    let prev = stripes;
    for (const [, el] of items) { prev.after(el); prev = el; }
  }

  function light() {
    blocks.forEach((b, k) => [b.lump, b.knob, b.cube].forEach((s) => s.sil.classList.toggle("hi", k === act)));
    lintel.sil.classList.toggle("hi", act < 0);
  }
  light();

  const R = register(stage, (dt) => {
    stepS(rate, dt);
    phase = (phase + rate.x * V * dt) % L;
    blocks.forEach((b, k) => { b.x = (k * SP + phase) % L; drawBlock(b); });
    const s = [];
    for (let x = (phase % 12) + 2; x < L - 2; x += 12) s.push(seg(P(x, 3, BT), P(x, W - 3, BT)));
    stripes.setAttribute("d", s.join(""));
    sort();
    if (over) {
      let a = -1, d = SP / 2;
      blocks.forEach((b, k) => { if (Math.abs(b.x - over[0]) < d) { d = Math.abs(b.x - over[0]); a = k; } });
      if (a !== act) { act = a; light(); read.textContent = a < 0 ? "tapis" : `bloc ${a + 1}`; }
    }
    return !reducedMotion() || Math.abs(rate.x) > 0.001;
  });
  bag.add(R.unregister);

  const off = () => { over = null; rate.t = reducedMotion() ? 0 : 1; if (act !== -1) { act = -1; light(); } read.textContent = "rest"; R.wake(); };
  bag.add(pointer(stage, {
    move: ([sx, sy]) => {
      const [wx, wy] = unproj(C, sx, sy, BT);
      if (wx < -4 || wx > L + 4 || wy < -10 || wy > W + 10) return off();
      over = [wx, wy]; rate.t = reducedMotion() ? 0 : slow;
      if (act < 0) read.textContent = "tapis";
      R.wake();
    },
    leave: off,
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { slow = v; if (over) rate.t = reducedMotion() ? 0 : v; }, destroy: bag.dispose };
}

hairline({
  name: "tapis",
  means: "Des blocs bruts passent sous une porte et ressortent finis ; la main ralentit le tapis pour en suivre un.",
  rules: [1, 4, 6, 7],
  range: [0, 0.15, 0.4],
  tour: [[150, 150], [230, 200], [290, 230], null],
  mount,
});
