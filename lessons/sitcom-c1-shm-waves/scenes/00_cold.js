/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's C.1–C.2 mock sheet ->
   Dr Lin 0/4 IB Mark Alert -> Vector's animated a = −ω²x vs bouncing-ball mini-board ->
   Flux's HL Energy & Axis card -> Quanta's EM Speed & Inverse-Square card ->
   Ethan's stopwatch panic -> FRAME OF REFERENCE Episode 5: Mind the Minus, Read the Axis! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 5: Mind the Minus, Read the Axis!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · IB DP Physics 2025', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "Bouncing ball is SHM; 2× stretch doubles T"\n2. "[HL] E_k = E_p at half amplitude (x₀ / 2)"\n3. "Peak-to-peak on a y–x graph gives period T"\n4. "Doubling distance from a source halves intensity"',
    { w: 700, size: 23, tab: "ETHAN'S C.1–C.2 MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Showpiece cold-open panel for Vector ('vec1'): animated a = -w^2 x vs bouncing ball
  const shmG = G(d.fg);
  E('rect', { x: -350, y: -214, width: 700, height: 428, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, shmG);
  T(shmG, 0, -168, 'DEFINING SHM:  a = −ω²x  (MIND THE MINUS!)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: a-x graph (center at -168, -22)
  E('rect', { x: -322, y: -136, width: 308, height: 232, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, shmG);
  T(shmG, -168, -108, 'SHM: Straight line, slope −ω²', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -286, y1: -12, x2: -46, y2: -12, stroke: '#94A3B8', 'stroke-width': 2.5 }, shmG);
  E('line', { x1: -168, y1: -92, x2: -168, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.5 }, shmG);
  T(shmG, -38, -7, 'x', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(shmG, -158, -82, 'a', { size: 17, weight: 800, fill: '#E2E8F0' });
  E('line', { x1: -252, y1: -74, x2: -84, y2: 50, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, shmG);
  E('circle', { cx: -252, cy: -74, r: 5, fill: '#56D69B' }, shmG);
  E('circle', { cx: -84, cy: 50, r: 5, fill: '#56D69B' }, shmG);
  const shmDot = E('circle', { cx: -168, cy: -12, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, shmG);
  T(shmG, -252, 8, '−x₀', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(shmG, -84, -22, '+x₀', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(shmG, -168, 86, 'Restoring & isochronous ✓', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right box: Bouncing ball (NOT SHM)
  E('rect', { x: 14, y: -136, width: 308, height: 232, rx: 14, fill: 'rgba(239,68,68,0.08)', stroke: '#FF6B6B', 'stroke-width': 2 }, shmG);
  T(shmG, 168, -108, 'BOUNCING BALL: NOT SHM ✗', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('line', { x1: 60, y1: 54, x2: 276, y2: 54, stroke: '#94A3B8', 'stroke-width': 4 }, shmG);
  const bBall = E('circle', { cx: 168, cy: -30, r: 17, fill: ball('#FF6B6B', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2 }, shmG);
  const gArr = arrow(shmG, 212, -55, 212, 5, { color: '#FF6B6B', width: 3.5 });
  T(shmG, 250, -20, 'a = −g\n(const)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const bCross = cross(shmG, 22, '#FF6B6B'); tr(bCross, 112, -20);
  T(shmG, 168, 86, 'Constant −g + floor impulse ✗', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Bottom strip
  E('rect', { x: -322, y: 118, width: 644, height: 68, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, shmG);
  T(shmG, 0, 148, 'SHM: (1) a ∝ x  AND  (2) directed towards equilibrium (− sign)!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(shmG, 0, 174, 'Double stretch → double restoring force → SAME period T!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cFlux = ibphyCard(d.fg,
    '**ENERGY & GRAPH DISCIPLINE:**\n• **[HL]** **E_k = E_p = ½E_T** at **x = ±x₀/√2 ≈ ±0.707x₀** (NOT x₀/2!)\n• **Displacement–distance (y–x)** snapshot → wavelength **λ**\n• **Displacement–time (y–t)** video → period **T** (**f = 1/T**)',
    { w: 705, size: 22.5, tab: 'READ THE AXIS FIRST', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**EM WAVES & INVERSE-SQUARE LAW:**\n• ALL EM waves travel in vacuum at **c = 3.00 × 10⁸ m s⁻¹**\n• Point source: **I = P / (4πr²)** (**I ∝ 1/r²**) and **I ∝ A²**\n• Double **r** → intensity **I/4** and amplitude **A/2** (**A ∝ 1/r**)!',
    { w: 705, size: 22.5, tab: 'C.2 EM & INTENSITY', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**STOP THE STOPWATCH!**\nRebuilding **Theme C.1–C.2 Oscillations & Waves** before Paper 2!',
    { w: 680, size: 25.5, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('vec1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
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
  d.lower('vector', at('vec1') + 0.1, 2.7);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.lower('quanta', at('quanta1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);
  d.shake(at('vec1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 775, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(shmG, at('vec1') + 0.06, end('vec1') + 0.2, 785, 375);
  d.pop(cFlux, at('flux1') + 0.08, end('flux1') + 0.2, 785, 365);
  d.pop(cQuanta, at('quanta1') + 0.08, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('vec1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('vec1') && t <= end('vec1') + 0.3) {
      const dt = t - at('vec1');
      // Oscillating marker along a = -w^2 x straight line
      const s = Math.sin(dt * 3.1);
      attr(shmDot, 'cx', -168 + s * 84);
      attr(shmDot, 'cy', -12 + s * 62);
      // Parabolic bounce on right: |sin| inverted parabola
      const ph = (dt * 1.15) % 1;
      const h = 4 * ph * (1 - ph);
      attr(bBall, 'cy', 37 - h * 92);
      const px = P(t, at('vec1') + 1.0, 0.5, pop);
      op(bCross, clamp(px));
      tr(bCross, 112, -20, 0.5 + 0.55 * clamp(px));
      gArr.set(1);
    }
  };
});
