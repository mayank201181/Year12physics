/* Scene 2: C.1 [HL] Phase, speed & energy.
   SHOWPIECE 1 animated reference-circle peg & shadow projection (circle1),
   SHOWPIECE 2 animated stacked x-t / v-t / a-t graphs with synchronized phase cursor (phase1),
   velocity-displacement Pythagoras card (vel1), HL speed worked example (velEx),
   SHOWPIECE 3 animated E_k / E_p / E_T vs displacement parabolas with ±x₀/√2 intersections (enEq),
   HL energy partition worked example (enEx), and trig conservation / 2f frequency card (hlAvg). */
scene('shmhl', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const hlTag = (parent, x, y) => {
    const c = chip(parent, 'HL ONLY', { size: 17, fill: '#7C3AED', stroke: '#E9D5FF', sw: 2, color: '#FFFFFF' });
    tr(c, x, y);
    return c;
  };

  // 1. SHOWPIECE 1: Reference Circle Projection ('circle1')
  const cirG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, cirG);
  T(cirG, -20, -180, 'SHM FROM A REFERENCE CIRCLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  hlTag(cirG, 275, -186);

  // Circle centered at (-180, -34), radius 88
  const cx0 = -180, cy0 = -34, R = 88;
  E('circle', { cx: cx0, cy: cy0, r: R, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 3 }, cirG);
  E('line', { x1: cx0 - R - 18, y1: cy0, x2: cx0 + R + 18, y2: cy0, stroke: '#64748B', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, cirG);
  E('line', { x1: cx0, y1: cy0 - R - 16, x2: cx0, y2: cy0 + R + 16, stroke: '#64748B', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, cirG);
  const radLine = E('line', { x1: cx0, y1: cy0, x2: cx0, y2: cy0 - R, stroke: '#FFE45C', 'stroke-width': 3.5 }, cirG);
  const projLine = E('line', { x1: cx0, y1: cy0 - R, x2: cx0, y2: 108, stroke: '#A78BFA', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, cirG);
  const pegDot = E('circle', { cx: cx0, cy: cy0 - R, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, cirG);
  // Shadow track at y = 108
  E('line', { x1: cx0 - R - 16, y1: 108, x2: cx0 + R + 16, y2: 108, stroke: '#94A3B8', 'stroke-width': 3 }, cirG);
  E('line', { x1: cx0, y1: 94, x2: cx0, y2: 122, stroke: '#56D69B', 'stroke-width': 2.5 }, cirG);
  const shDot = E('circle', { cx: cx0, cy: 108, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cirG);
  T(cirG, cx0 - R, 134, '−x₀', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(cirG, cx0, 134, '0', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cirG, cx0 + R, 134, '+x₀', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(cirG, cx0, 160, 'Shadow = x₀ sin(ωt + φ)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right equations & radians alert
  E('rect', { x: -24, y: -136, width: 354, height: 222, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, cirG);
  T(cirG, 153, -100, 'x = x₀ sin(ωt + φ)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cirG, 153, -64, 'v = ωx₀ cos(ωt + φ)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cirG, 153, -28, 'a = −ω²x₀ sin(ωt + φ)', { size: 20, weight: 800, anchor: 'middle', fill: '#FB923C' });
  E('line', { x1: 0, y1: -8, x2: 306, y2: -8, stroke: '#475569', 'stroke-width': 1.5 }, cirG);
  T(cirG, 153, 24, 'Start x=0, v>0  →  φ = 0  (sin)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cirG, 153, 56, 'Start x=+x₀, v=0 →  φ = π/2 (cos)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Radians warning pill
  E('rect', { x: -24, y: 102, width: 354, height: 64, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, cirG);
  T(cirG, 153, 141, 'SET CALCULATOR TO RADIANS!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 2. SHOWPIECE 2: Stacked x-t, v-t, a-t Phase Graphs ('phase1')
  const phG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, phG);
  T(phG, -20, -180, 'PHASE-SHIFTED SHM GRAPHS (φ = 0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  hlTag(phG, 275, -186);

  // Graph area: x from -290 to +30 (width 320 = 1 full period T)
  const gx0 = -290, gw = 320;
  // Vertical quarter-period guides
  [0, 0.25, 0.5, 0.75, 1].forEach((f, idx) => {
    const gx = gx0 + f * gw;
    if (idx > 0) E('line', { x1: gx, y1: -146, x2: gx, y2: 142, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, phG);
    const lbls = ['0', 'T/4', 'T/2', '3T/4', 'T'];
    T(phG, gx, 166, lbls[idx], { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });

  // Build exact sine/cos/-sin polylines
  const makeCurve = (cy, amp, fn, col, lbl) => {
    E('line', { x1: gx0, y1: cy, x2: gx0 + gw + 14, y2: cy, stroke: '#64748B', 'stroke-width': 1.8 }, phG);
    E('line', { x1: gx0, y1: cy - amp - 10, x2: gx0, y2: cy + amp + 10, stroke: '#64748B', 'stroke-width': 1.8 }, phG);
    let dStr = '';
    for (let i = 0; i <= 64; i++) {
      const f = i / 64, x = gx0 + f * gw, y = cy - amp * fn(f * TAU);
      dStr += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }
    E('path', { d: dStr, fill: 'none', stroke: col, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, phG);
    T(phG, gx0 - 16, cy + 6, lbl, { size: 19, weight: 800, anchor: 'end', fill: col });
    return E('circle', { cx: gx0, cy, r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, phG);
  };
  const dotX = makeCurve(-102, 34, Math.sin, '#38BDF8', 'x');
  const dotV = makeCurve(-2, 34, Math.cos, '#56D69B', 'v');
  const dotA = makeCurve(98, 34, th => -Math.sin(th), '#FB923C', 'a');
  const phCursor = E('line', { x1: gx0, y1: -146, x2: gx0, y2: 142, stroke: '#FFE45C', 'stroke-width': 2.5 }, phG);

  // Right callout box
  E('rect', { x: 64, y: -136, width: 266, height: 280, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, phG);
  T(phG, 197, -100, 'PHASE DIFFERENCE Δφ', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(phG, 197, -58, 'v LEADS x by π/2 rad', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(phG, 197, -30, '(90°  or  T / 4)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(phG, 197, 16, 'a ANTIPHASE with x', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(phG, 197, 44, '(π rad, 180°, or T / 2)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 88, y1: 70, x2: 306, y2: 70, stroke: '#475569', 'stroke-width': 1.5 }, phG);
  T(phG, 197, 108, 'Δφ = 2π (Δt / T)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(phG, 0, 202, 'Memory hook:  X–V–A  →  Sin  →  Cos  →  Minus Sin!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Velocity as function of displacement ('vel1')
  const cVel = ibphyCard(d.fg,
    '**[HL] SPEED FROM POSITION (NO TIME t NEEDED!):**\n• Circle Pythagoras / **sin² + cos² = 1** gives:\n   **v = ±ω √(x₀² − x²)**\n• **±** means particle passes **x** moving **right (+)** or **left (−)**\n• Maximum speed at equilibrium (**x = 0**): **v_max = ω x₀**',
    { w: 715, size: 23, tab: 'HL · VELOCITY–DISPLACEMENT', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  // 4. Worked Example 3: HL Speed ('velEx')
  const stVel = ibphySteps(d.fg, '[HL] WORKED EXAMPLE — SPEED (x₀ = 0.050 m, f = 2.0 Hz)', [
    ['FIND ω', 'ω = 2π(2.0) = **4π ≈ 12.6 rad s⁻¹**'],
    ['MAX SPEED', 'v_max = 4π × 0.050 = **0.628 m s⁻¹**'],
    ['AT x = 0.030', '|v| = 4π √(0.050² − 0.030²) = 4π × 0.040'],
    ['ANSWER', '|v| = 0.16π ≈ **0.503 m s⁻¹**  (3–4–5!)'],
  ], { w: 720, stroke: IBPHY.violet });

  // 5. SHOWPIECE 3: Energy vs Displacement Parabolas ('enEq')
  const epG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, epG);
  T(epG, -20, -180, 'SHM ENERGY vs DISPLACEMENT PARABOLAS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  hlTag(epG, 275, -186);

  // Left graph: origin at (-140, 108), half-width Wx = 160 (-300 to +20), height H_E = 216 (top y = -108)
  const ox = -140, oy = 108, Wx = 160, He = 216;
  E('line', { x1: ox - Wx - 16, y1: oy, x2: ox + Wx + 22, y2: oy, stroke: '#94A3B8', 'stroke-width': 2.5 }, epG);
  E('line', { x1: ox, y1: oy + 14, x2: ox, y2: oy - He - 26, stroke: '#94A3B8', 'stroke-width': 2.5 }, epG);
  T(epG, ox + Wx + 26, oy + 6, 'x', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(epG, ox + 10, oy - He - 18, 'E', { size: 17, weight: 800, fill: '#E2E8F0' });

  // Constant E_T dashed line at y = oy - He = -108
  E('line', { x1: ox - Wx, y1: oy - He, x2: ox + Wx, y2: oy - He, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, epG);
  T(epG, ox + Wx, oy - He - 10, 'E_T = ½mω²x₀²', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Exact E_p upward parabola & E_k downward parabola via dense polyline
  let dEp = '', dEk = '';
  for (let i = 0; i <= 50; i++) {
    const u = -1 + 2 * i / 50; // -1..+1
    const px = ox + u * Wx;
    const pyEp = oy - He * (u * u);
    const pyEk = oy - He * (1 - u * u);
    dEp += (i ? 'L' : 'M') + px.toFixed(1) + ',' + pyEp.toFixed(1);
    dEk += (i ? 'L' : 'M') + px.toFixed(1) + ',' + pyEk.toFixed(1);
  }
  E('path', { d: dEp, fill: 'none', stroke: '#FB923C', 'stroke-width': 4 }, epG);
  E('path', { d: dEk, fill: 'none', stroke: '#22C55E', 'stroke-width': 4 }, epG);

  // Equal sharing crossover markers at u = ±1/sqrt(2) = ±0.7071
  const ix = Wx / Math.SQRT2, iy = oy - He / 2;
  [-1, 1].forEach(s => {
    E('line', { x1: ox + s * ix, y1: iy, x2: ox + s * ix, y2: oy, stroke: '#A78BFA', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, epG);
    E('circle', { cx: ox + s * ix, cy: iy, r: 6.5, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, epG);
  });
  T(epG, ox - Wx, oy + 22, '−x₀', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(epG, ox, oy + 22, '0', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(epG, ox + Wx, oy + 22, '+x₀', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(epG, ox - ix, oy + 40, '−x₀/√2', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(epG, ox + ix, oy + 40, '+x₀/√2', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(epG, ox, oy - He + 34, 'E_k', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(epG, ox - Wx + 42, oy - He + 76, 'E_p', { size: 18, weight: 800, anchor: 'middle', fill: '#FB923C' });

  // Live sliding energy beads
  const beadEp = E('circle', { cx: ox, cy: oy, r: 7.5, fill: '#FB923C', stroke: '#FFFFFF', 'stroke-width': 2 }, epG);
  const beadEk = E('circle', { cx: ox, cy: oy - He, r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, epG);

  // Right equations box
  E('rect', { x: 56, y: -136, width: 274, height: 278, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, epG);
  T(epG, 193, -100, 'EXACT HL FORMULAS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(epG, 193, -62, 'E_T = ½ m ω² x₀²', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(epG, 193, -28, 'E_p = ½ m ω² x²', { size: 19, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(epG, 193, 6, 'E_k = ½ m ω² (x₀² − x²)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 78, y1: 28, x2: 308, y2: 28, stroke: '#475569', 'stroke-width': 1.5 }, epG);
  T(epG, 193, 62, '2× x₀  →  4× E_T  (∝ x₀²)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(epG, 193, 94, 'E_k = E_p at ±x₀/√2 ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(epG, 193, 124, 'NOT at x₀/2 (only ¼ E_T)! ✗', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  T(epG, 0, 192, 'Ratio shortcut:  E_p / E_T = (x / x₀)²   and   E_k / E_T = 1 − (x / x₀)²', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Worked Example 4: HL Energy Partition ('enEx')
  const stEn = ibphySteps(d.fg, '[HL] ENERGY PARTITION (0.40 kg, ω = 5.0, x₀ = 0.20 m)', [
    ['TOTAL E_T', '½(0.40)(5.0²)(0.20²) = **0.20 J**'],
    ['CONDITION', 'E_k = 3E_p & E_k + E_p = E_T → **4E_p = E_T**'],
    ['RATIO', 'E_p / E_T = **¼** = (x / x₀)²'],
    ['FIND |x|', '|x| = x₀ / 2 = 0.20 / 2 = **0.10 m**'],
  ], { w: 720, stroke: IBPHY.gold });

  // 7. Trig conservation + 2f frequency ('hlAvg')
  const cAvg = ibphyCard(d.fg,
    '**[HL] TRIG PROOF & ENERGY FREQUENCY:**\n• **E_k + E_p = ½mω²x₀² (cos² + sin²) = E_T** (constant!)\n• **sin²(ωt)** and **cos²(ωt)** reach maxima **TWICE per cycle**\n• Energy oscillates at frequency **2f** (period **T/2**), with time-average **E_k,avg = E_p,avg = ½E_T**!',
    { w: 715, size: 22.5, tab: 'HL · ENERGY vs TIME', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('phase1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vel1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('velEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('enEq') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('enEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hlAvg') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(cirG, at('circle1') + 0.05, end('circle1') + 0.25, 780, 385);
  d.pop(phG, at('phase1') + 0.05, end('phase1') + 0.25, 780, 385);
  d.pop(cVel, at('vel1') + 0.05, end('vel1') + 0.2, 780, 380);
  d.pop(stVel, at('velEx') + 0.05, end('velEx') + 0.25, 780, 385);
  d.pop(epG, at('enEq') + 0.05, end('enEq') + 0.25, 780, 385);
  d.pop(stEn, at('enEx') + 0.05, end('enEx') + 0.25, 780, 385);
  d.pop(cAvg, at('hlAvg') + 0.05, end('hlAvg') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    // Reference circle rotating peg & shadow
    if (t >= at('circle1') && t <= end('circle1') + 0.3) {
      const th = (t - at('circle1')) * 1.9;
      const px = cx0 + R * Math.sin(th);
      const py = cy0 - R * Math.cos(th);
      attr(radLine, 'x2', px); attr(radLine, 'y2', py);
      attr(pegDot, 'cx', px); attr(pegDot, 'cy', py);
      attr(projLine, 'x1', px); attr(projLine, 'y1', py);
      attr(projLine, 'x2', px); attr(projLine, 'y2', 108);
      attr(shDot, 'cx', px);
    }
    // Synchronized phase cursor across x, v, a graphs
    if (t >= at('phase1') && t <= end('phase1') + 0.3) {
      const f = ((t - at('phase1')) * 0.22) % 1;
      const x = gx0 + f * gw;
      const th = f * TAU;
      attr(phCursor, 'x1', x); attr(phCursor, 'x2', x);
      attr(dotX, 'cx', x); attr(dotX, 'cy', -102 - 34 * Math.sin(th));
      attr(dotV, 'cx', x); attr(dotV, 'cy', -2 - 34 * Math.cos(th));
      attr(dotA, 'cx', x); attr(dotA, 'cy', 98 + 34 * Math.sin(th));
    }
    if (t >= at('velEx') && t <= end('velEx') + 0.3) {
      const f = clamp((t - at('velEx')) / Math.max(2, end('velEx') - at('velEx')));
      stVel.step(1 + f * 3.6);
    }
    // Live sliding beads on E_p and E_k parabolas
    if (t >= at('enEq') && t <= end('enEq') + 0.3) {
      const u = Math.sin((t - at('enEq')) * 1.7);
      const px = ox + u * Wx;
      attr(beadEp, 'cx', px); attr(beadEp, 'cy', oy - He * (u * u));
      attr(beadEk, 'cx', px); attr(beadEk, 'cy', oy - He * (1 - u * u));
    }
    if (t >= at('enEx') && t <= end('enEx') + 0.3) {
      const f = clamp((t - at('enEx')) / Math.max(2, end('enEx') - at('enEx')));
      stEn.step(1 + f * 3.6);
    }
  };
});
