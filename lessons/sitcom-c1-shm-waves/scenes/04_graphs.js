/* Scene 4: C.2 Reading wave graphs.
   SHOWPIECE 1 side-by-side y-x (snapshot -> λ) vs y-t (1 particle -> T) board (axis1),
   SHOWPIECE 2 animated "Nudge the Wave Forward" particle velocity direction trick (nudge1),
   wave speed v vs particle speed v_y compare card (vpv1),
   SHOWPIECE 3 longitudinal y-x graph aligned above its particle strip proving Compression at y=0 negative slope (comp1),
   and combined two-graph worked example (grEx1 + grEx2). */
scene('graphs', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. SHOWPIECE 1: Side-by-Side y-x vs y-t ('axis1')
  const axG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, axG);
  T(axG, 0, -182, 'GOLDEN RULE: CHECK THE HORIZONTAL AXIS FIRST!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: y vs x (x = -326..-10)
  E('rect', { x: -328, y: -150, width: 318, height: 278, rx: 14, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, axG);
  T(axG, -169, -120, 'y vs DISTANCE x  (Snapshot)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -308, y1: -10, x2: -24, y2: -10, stroke: '#94A3B8', 'stroke-width': 2.2 }, axG);
  E('line', { x1: -304, y1: -92, x2: -304, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.2 }, axG);
  T(axG, -24, 14, 'distance x', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(axG, -294, -84, 'y', { size: 15, weight: 800, fill: '#E2E8F0' });
  const wLx = sineWave(axG, { w: 264, amp: 46, wl: 160, color: '#38BDF8', width: 4 });
  tr(wLx, -304, -10);
  // Crest-to-crest lambda bracket: crests at x = -304 + 40 = -264 and -304 + 200 = -104
  E('line', { x1: -264, y1: -72, x2: -104, y2: -72, stroke: '#FFE45C', 'stroke-width': 2.5 }, axG);
  E('line', { x1: -264, y1: -79, x2: -264, y2: -64, stroke: '#FFE45C', 'stroke-width': 2.5 }, axG);
  E('line', { x1: -104, y1: -79, x2: -104, y2: -64, stroke: '#FFE45C', 'stroke-width': 2.5 }, axG);
  T(axG, -184, -80, 'λ', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Amplitude arrow from midline (-10) to trough (+36) at x = -184
  arrow(axG, -184, -10, -184, 36, { color: '#FB923C', width: 3 });
  T(axG, -166, 20, 'A', { size: 17, weight: 800, fill: '#FB923C' });
  T(axG, -169, 108, 'Peak-to-peak = wavelength λ', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right panel: y vs t (x = +10..+328)
  E('rect', { x: 10, y: -150, width: 318, height: 278, rx: 14, fill: 'rgba(167,139,250,0.09)', stroke: '#A78BFA', 'stroke-width': 2.5 }, axG);
  T(axG, 169, -120, 'y vs TIME t  (1 Particle Video)', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: 30, y1: -10, x2: 314, y2: -10, stroke: '#94A3B8', 'stroke-width': 2.2 }, axG);
  E('line', { x1: 34, y1: -92, x2: 34, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.2 }, axG);
  T(axG, 314, 14, 'time t', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(axG, 44, -84, 'y', { size: 15, weight: 800, fill: '#E2E8F0' });
  const wRt = sineWave(axG, { w: 264, amp: 46, wl: 160, color: '#A78BFA', width: 4 });
  tr(wRt, 34, -10);
  const ytDot = E('circle', { cx: 34, cy: -10, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, axG);
  // Crest-to-crest T bracket: crests at x = 34 + 40 = 74 and 34 + 200 = 234
  E('line', { x1: 74, y1: -72, x2: 234, y2: -72, stroke: '#FFE45C', 'stroke-width': 2.5 }, axG);
  E('line', { x1: 74, y1: -79, x2: 74, y2: -64, stroke: '#FFE45C', 'stroke-width': 2.5 }, axG);
  E('line', { x1: 234, y1: -79, x2: 234, y2: -64, stroke: '#FFE45C', 'stroke-width': 2.5 }, axG);
  T(axG, 154, -80, 'T = 1/f', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(axG, 169, 108, 'Peak-to-peak = period T', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom 2A trap banner
  E('rect', { x: -328, y: 142, width: 656, height: 60, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, axG);
  T(axG, 0, 179, 'AMPLITUDE A = midline to crest ONLY — NEVER total crest-to-trough (2A)!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. SHOWPIECE 2: Animated "Nudge the Wave Forward" Trick ('nudge1')
  const ndG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, ndG);
  T(ndG, 0, -178, 'PARTICLE VELOCITY ON y–x:  NUDGE THE WAVE FORWARD!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x from -290 to +280, y=0 at -18, wavelength wl = 300
  E('line', { x1: -296, y1: -18, x2: 296, y2: -18, stroke: '#94A3B8', 'stroke-width': 2.5 }, ndG);
  E('line', { x1: -290, y1: -124, x2: -290, y2: 96, stroke: '#94A3B8', 'stroke-width': 2.5 }, ndG);
  T(ndG, 294, 6, 'x', { size: 18, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  T(ndG, -278, -116, 'y', { size: 18, weight: 800, fill: '#E2E8F0' });
  arrow(ndG, 130, -124, 270, -124, { color: '#38BDF8', width: 4 });
  T(ndG, 200, -134, 'wave travel →', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Solid wave at t (start x = -290, w = 560, wl = 300)
  const ndSolid = sineWave(ndG, { w: 560, amp: 76, wl: 300, color: '#38BDF8', width: 4.5 });
  tr(ndSolid, -290, -18);
  // Dotted shifted wave at t + dt (same wave, animated phase shift right!)
  const ndShift = sineWave(ndG, { w: 560, amp: 76, wl: 300, color: '#FFE45C', width: 3.5 });
  ndShift.firstChild.setAttribute('stroke-dasharray', '9 6');
  tr(ndShift, -290, -18);

  // Particle P at x = -290 + 150 = -140 (lambda/2 -> downward slope -> shifted wave ABOVE -> moves UP!)
  const pX = -140, qX = 10; // Q at -290 + 300 = +10 (lambda -> upward slope -> shifted wave BELOW -> moves DOWN!)
  E('circle', { cx: pX, cy: -18, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ndG);
  const pArr = arrow(ndG, pX, -26, pX, -98, { color: '#56D69B', width: 5 });
  const pLbl = chip(ndG, 'P moves UP ↑', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#FFFFFF' });
  tr(pLbl, pX, -122);

  E('circle', { cx: qX, cy: -18, r: 8, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ndG);
  const qArr = arrow(ndG, qX, -10, qX, 62, { color: '#FF6B6B', width: 5 });
  const qLbl = chip(ndG, 'Q moves DOWN ↓', { size: 16.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2, color: '#FFFFFF' });
  tr(qLbl, qX, 86);

  E('rect', { x: -324, y: 122, width: 648, height: 74, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, ndG);
  T(ndG, 0, 152, 'Draw a dotted copy shifted slightly in the travel direction:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ndG, 0, 180, 'Shifted curve ABOVE particle → moves UP  |  BELOW → moves DOWN!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Wave speed vs Particle speed ('vpv1')
  const cVpv = ibphyCompare(d.fg,
    { title: 'WAVE SPEED  v = fλ', col: '#38BDF8', body: '• Constant speed of the **wave profile** moving horizontally\n• Set ONLY by the **medium**\n• Found by combining **y–x** (λ) and **y–t** (T)' },
    { title: 'PARTICLE SPEED  v_y', col: '#F5B731', body: '• Instantaneous SHM speed of **one medium particle**\n• Equals the **gradient of y–t**\n• Oscillates up to **v_max = 2πfA** — NOT equal to v!' },
    { w: 720 });

  // 4. SHOWPIECE 3: Longitudinal y-x Compression & Rarefaction Alignment ('comp1')
  const coG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, coG);
  T(coG, 0, -182, 'LONGITUDINAL y–x TRAP: WHERE IS THE COMPRESSION?', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top y-x curve: x from -240 to +280 (w=520, wl=320), y0 = -64
  const lx0 = -240, lwl = 320, ly0 = -64;
  E('line', { x1: -252, y1: ly0, x2: 296, y2: ly0, stroke: '#94A3B8', 'stroke-width': 2.2 }, coG);
  E('line', { x1: lx0, y1: ly0 - 66, x2: lx0, y2: ly0 + 66, stroke: '#94A3B8', 'stroke-width': 2.2 }, coG);
  T(coG, -334, ly0 - 44, '+y (right)', { size: 14, weight: 700, anchor: 'start', fill: '#56D69B' });
  T(coG, -334, ly0 + 52, '−y (left)', { size: 14, weight: 700, anchor: 'start', fill: '#FCA5A5' });
  const lgWave = sineWave(coG, { w: 520, amp: 52, wl: lwl, color: '#38BDF8', width: 4 });
  tr(lgWave, lx0, ly0);

  // Peak at lx0 + 80 = -160 (WRONG for compression!)
  const pkX = lx0 + lwl / 4; // -160
  const pkCross = cross(coG, 14, '#FF6B6B'); tr(pkCross, pkX, ly0 - 52);
  T(coG, pkX, ly0 - 74, 'Peak ≠ C ✗', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Compression at lx0 + 160 = -80 (y=0, negative slope)
  const cmpX = lx0 + lwl / 2; // -80
  E('line', { x1: cmpX, y1: ly0, x2: cmpX, y2: 112, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, coG);
  E('circle', { cx: cmpX, cy: ly0, r: 8, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, coG);
  T(coG, cmpX, ly0 - 20, 'COMPRESSION', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coG, cmpX - 42, ly0 + 26, '→', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(coG, cmpX + 42, ly0 + 26, '←', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Rarefaction at lx0 + 320 = +80 (y=0, positive slope)
  const rarX = lx0 + lwl; // +80
  E('line', { x1: rarX, y1: ly0, x2: rarX, y2: 112, stroke: '#A78BFA', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, coG);
  E('circle', { cx: rarX, cy: ly0, r: 8, fill: '#A78BFA', stroke: '#0F172A', 'stroke-width': 2.5 }, coG);
  T(coG, rarX, ly0 - 20, 'RAREFACTION', { size: 15.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Aligned particle strip below (y = 58..112)
  E('rect', { x: -260, y: 44, width: 560, height: 80, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#475569', 'stroke-width': 2 }, coG);
  const cBars = [];
  for (let i = 0; i <= 26; i++) {
    const x0 = lx0 + i * 20;
    const disp = 15 * Math.sin(TAU * (i * 20) / lwl);
    const xPos = x0 + disp;
    const nearC = Math.abs(xPos - cmpX) < 32 || Math.abs(xPos - (cmpX + lwl)) < 32;
    const ln = E('line', { x1: xPos, y1: 58, x2: xPos, y2: 110, stroke: nearC ? '#FFE45C' : '#94A3B8', 'stroke-width': nearC ? 4 : 2.5, 'stroke-linecap': 'round' }, coG);
    cBars.push({ ln, x0, disp });
  }
  T(coG, cmpX - 24, 144, 'Piled up (y=0, − slope)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coG, rarX + 36, 144, 'Spread out (y=0, + slope)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  E('rect', { x: -324, y: 158, width: 648, height: 48, rx: 10, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, coG);
  T(coG, 0, 189, 'Compression: y = 0, negative slope  ·  Rarefaction: y = 0, positive slope!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Worked Example: Combining Both Graphs ('grEx1' + 'grEx2')
  const stGr = ibphySteps(d.fg, 'WORKED EXAMPLE — COMBINING y–x AND y–t GRAPHS', [
    ['FROM y–x', '2.5λ = 1.50 m  →  λ = 1.50 / 2.5 = **0.60 m**'],
    ['FROM y–t', '4T = 0.080 s  →  T = 0.020 s,  f = **50 Hz**'],
    ['WAVE SPEED', 'v = f λ = 50 × 0.60 = **30 m s⁻¹**'],
    ['COUNTING', 'Crest→crest = **1λ** · Crest→trough = **0.5λ**'],
  ], { w: 720, stroke: IBPHY.emerald });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('nudge1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('vpv1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('comp1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('grEx1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grEx2') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(axG, at('axis1') + 0.05, end('axis1') + 0.25, 780, 385);
  d.pop(ndG, at('nudge1') + 0.05, end('nudge1') + 0.25, 780, 385);
  d.pop(cVpv, at('vpv1') + 0.05, end('vpv1') + 0.2, 780, 380);
  d.pop(coG, at('comp1') + 0.05, end('comp1') + 0.25, 780, 385);
  d.pop(stGr, at('grEx1') + 0.05, end('grEx2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Moving dot on y-t panel
    if (t >= at('axis1') && t <= end('axis1') + 0.3) {
      const f = ((t - at('axis1')) * 0.25) % 1;
      const x = 34 + f * 264;
      const y = -10 - 46 * Math.sin(TAU * (f * 264 / 160));
      attr(ytDot, 'cx', x); attr(ytDot, 'cy', y);
    }
    // Nudge wave smoothly forward + pop P/Q arrows
    if (t >= at('nudge1') && t <= end('nudge1') + 0.3) {
      const pNudge = P(t, at('nudge1') + 0.7, 1.0, easeOut);
      ndShift.set({ phase: 0.095 * pNudge });
      const pArrShow = P(t, at('nudge1') + 1.4, 0.5, easeOut);
      pArr.set(pArrShow); op(pLbl, pArrShow);
      const qArrShow = P(t, at('nudge1') + 2.4, 0.5, easeOut);
      qArr.set(qArrShow); op(qLbl, qArrShow);
    }
    // Longitudinal bars gentle breathing animation from equilibrium -> displaced
    if (t >= at('comp1') && t <= end('comp1') + 0.3) {
      const pDisp = P(t, at('comp1') + 0.35, 1.0, easeOut);
      cBars.forEach(({ ln, x0, disp }) => {
        const x = x0 + disp * pDisp;
        attr(ln, 'x1', x); attr(ln, 'x2', x);
      });
    }
    // Combined two-graph worked example steps
    if (t >= at('grEx1')) {
      const n1 = t < at('grEx2') ? 1 + P(t, at('grEx1') + 1.8, 0.6, linear) : 3 + P(t, at('grEx2') + 1.5, 0.6, linear);
      stGr.step(n1);
    }
  };
});
