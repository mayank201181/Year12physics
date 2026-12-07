/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 5-trap Theme D mock sheet ->
   Dr Lin 0/5 IB Mark Alert -> Flux's SHOWPIECE animated Gravitational Potential Well (V_g = -GM/r)
   + ISS 89% gravity & drag paradox panel -> Vector's Zero-Work Lorentz & Electron Flip card ->
   Quanta's Equal-Force Coulomb, Millikan & Parallel Currents card -> Ethan's Paper 2 panic ->
   FRAME OF REFERENCE Episode 7 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 7: Negative Wells, Zero Work!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · IB DP Physics 2025', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "The ISS floats because orbit has zero gravity"\n2. "Atmospheric drag slows satellites down"\n3. "Bigger charges exert bigger Coulomb forces"\n4. "Strong magnetic fields speed up protons"\n5. "Same-direction parallel currents repel"',
    { w: 700, size: 22.5, tab: "ETHAN'S D.1–D.3 MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 5  IB MARK ALERT', '#EF4444');

  // Showpiece cold-open panel for Flux ('flux1'): Animated Potential Well V_g = -GM/r + ISS 89% badge
  const fluxG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, fluxG);
  T(fluxG, 0, -176, 'NEGATIVE WELLS & FREE FALL  ·  D.1 SL & [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Potential well axes (x=-315..30, y=-130..118)
  E('rect', { x: -322, y: -138, width: 356, height: 256, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#334155', 'stroke-width': 1.5 }, fluxG);
  // r axis at y=-98 (V_g = 0 at infinity)
  E('line', { x1: -290, y1: -98, x2: 18, y2: -98, stroke: '#CBD5E1', 'stroke-width': 2.5 }, fluxG);
  E('polygon', { points: '22,-98 11,-104 11,-92', fill: '#CBD5E1' }, fluxG);
  E('line', { x1: -282, y1: -116, x2: -282, y2: 102, stroke: '#CBD5E1', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 10, -108, 'r', { size: 16, weight: 800, fill: '#E2E8F0' });
  T(fluxG, -304, -93, '0', { size: 15, weight: 800, fill: '#E2E8F0' });
  T(fluxG, -308, 12, 'V_g', { size: 16, weight: 800, fill: '#38BDF8' });
  T(fluxG, -310, 30, '(−)', { size: 14, weight: 800, fill: '#94A3B8' });

  // Planet surface line R
  E('line', { x1: -242, y1: -98, x2: -242, y2: 96, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, fluxG);
  T(fluxG, -242, -106, 'R', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Curve V_g = -GM/r
  let wellD = '';
  const wellPt = s => {
    const r = lerp(1.0, 6.2, s);
    return [-242 + s * 246, -98 + 178 / r];
  };
  for (let i = 0; i <= 50; i++) {
    const [wx, wy] = wellPt(i / 50);
    wellD += (i ? ' L' : 'M') + wx.toFixed(1) + ',' + wy.toFixed(1);
  }
  E('path', { d: wellD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, fluxG);
  T(fluxG, -105, -24, 'V_g = −GM / r', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Animated probe sliding along the potential well with tangent gradient marker
  const wellTan = E('line', { stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, fluxG);
  const wellDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, -125, 92, 'Always NEGATIVE · g = −ΔV_g/Δr', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right callout column
  E('rect', { x: 54, y: -138, width: 274, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 191, -104, 'REALITY CHECK', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fluxG, 191, -66, '• ISS gravity = 89% of g₀', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fluxG, 191, -36, '• Weightless = FREE FALL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  E('line', { x1: 76, y1: -14, x2: 306, y2: -14, stroke: '#475569', 'stroke-width': 2 }, fluxG);
  T(fluxG, 191, 18, '[HL] Orbital Energy:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(fluxG, 191, 48, 'E_T = −GMm/(2r) < 0', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fluxG, 191, 78, 'Drag drops r → v RISES!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(fluxG, 191, 104, 'v_esc = √2 · v_orb', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom strip
  E('rect', { x: -322, y: 136, width: 650, height: 56, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 3, 170, 'Zero at infinity → every bound orbit sits inside a NEGATIVE well!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cVec = ibphyCard(d.fg,
    '**D.3 MAGNETIC FORCE & ZERO WORK:**\n• **F = qvB sin θ** stays **perpendicular (90°)** to velocity **v**\n• Static **B** does **ZERO work** — bends direction ONLY, NEVER speed!\n• **Electron trap:** point your left-hand 2nd finger **OPPOSITE** to **v**!',
    { w: 700, size: 22.5, tab: 'ZERO-WORK GUARD', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**D.2–D.3 COULOMB, MILLIKAN & WIRES:**\n• Newton 3rd law: unequal charges feel **EQUAL-magnitude** forces!\n• Millikan balanced **qV/d = mg** → proved **charge quantization** (**q = ne**)\n• Parallel currents in the **same direction ATTRACT** (**F/L = μ₀I₁I₂/2πr**)!',
    { w: 700, size: 22.5, tab: 'FIELD SIGN GUARD', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**CUT THE MAGNET POWER!**\nRebuilding **Theme D.1–D.3 Fields & Motion** before Paper 2!',
    { w: 660, size: 26, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('vec1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('quanta1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('ethan2') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ethan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      prof_lin: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      vector: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      flux: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      quanta: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('ethan', at('ethan1') + 0.1, 2.7);
  d.lower('prof_lin', at('lin1') + 0.1, 2.6);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.lower('vector', at('vec1') + 0.1, 2.7);
  d.lower('quanta', at('quanta1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);
  d.shake(at('flux1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 775, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(fluxG, at('flux1') + 0.06, end('flux1') + 0.2, 785, 375);
  d.pop(cVec, at('vec1') + 0.08, end('vec1') + 0.2, 785, 365);
  d.pop(cQuanta, at('quanta1') + 0.08, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('flux1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('flux1') && t < at('vec1')) {
      const s = 0.14 + 0.52 * wave(t - at('flux1'), 3.6);
      const [px, py] = wellPt(s);
      const [p1x, p1y] = wellPt(Math.max(0.02, s - 0.08));
      const [p2x, p2y] = wellPt(Math.min(0.98, s + 0.08));
      const dx = p2x - p1x, dy = p2y - p1y, L = Math.hypot(dx, dy) || 1;
      attr(wellTan, 'x1', px - dx / L * 46); attr(wellTan, 'y1', py - dy / L * 46);
      attr(wellTan, 'x2', px + dx / L * 46); attr(wellTan, 'y2', py + dy / L * 46);
      attr(wellDot, 'cx', px); attr(wellDot, 'cy', py);
    }
  };
});
