/* Scene 3: C.2 Waves, speed & strings.
   Animated stadium Mexican wave (mex1), SHOWPIECE live Transverse vs Longitudinal wave strips (types1),
   Earth cross-section seismic P- & S-wave shadow zone (seismic1), wave equation & boundary rule (weq1),
   animated Air -> Water boundary wavelength stretch (medEx), live stretched string v = √(F_T/μ) (str1),
   and Guitar String worked example (strEx). */
scene('waves', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Animated Mexican Wave ('mex1')
  const mexG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, mexG);
  T(mexG, 0, -178, 'TRAVELLING WAVES: ENERGY MOVES, MATTER STAYS PUT!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stadium bench line
  E('rect', { x: -310, y: 12, width: 620, height: 14, rx: 6, fill: '#334155', stroke: '#64748B', 'stroke-width': 2 }, mexG);
  const fans = [];
  for (let i = 0; i < 15; i++) {
    const x = -280 + i * 40;
    const isHL = i === 7;
    const fg = G(mexG);
    const col = isHL ? '#FFE45C' : '#38BDF8';
    E('circle', { cx: 0, cy: -34, r: 10, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, fg);
    E('rect', { x: -9, y: -22, width: 18, height: 28, rx: 5, fill: isHL ? '#F59E0B' : '#0284C7', stroke: '#0F172A', 'stroke-width': 2 }, fg);
    fans.push({ fg, x, isHL });
  }
  // Vertical double arrow next to highlighted fan #7 (x=0)
  E('line', { x1: 0, y1: -118, x2: 0, y2: -86, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '3 3' }, mexG);
  T(mexG, 0, -126, 'Each fan ONLY moves up & down!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(mexG, -170, 56, 170, 56, { color: '#56D69B', width: 4 });
  T(mexG, 0, 86, 'The wave profile travels sideways (15 m s⁻¹) →', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom Mechanical vs EM box
  E('rect', { x: -324, y: 112, width: 648, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, mexG);
  T(mexG, 0, 146, 'Mechanical waves (sound, water, strings, seismic): NEED a medium', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(mexG, 0, 176, 'Electromagnetic waves (oscillating E & B fields): travel through VACUUM!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 1: Live Transverse vs Longitudinal Dual Strip ('types1')
  const tyG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, tyG);
  T(tyG, 0, -182, 'TRANSVERSE vs LONGITUDINAL WAVES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: Transverse (-148..+24)
  E('rect', { x: -326, y: -152, width: 652, height: 174, rx: 14, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tyG);
  T(tyG, -306, -124, 'TRANSVERSE  (Oscillation ⊥ Energy · 90°)', { size: 18, weight: 800, fill: '#38BDF8' });
  T(tyG, 306, -124, 'Polarisable ✓', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -290, y1: -56, x2: 290, y2: -56, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, tyG);
  const trWave = sineWave(tyG, { w: 560, amp: 38, wl: 186, color: '#38BDF8', width: 4 });
  tr(trWave, -280, -56);
  const trBeads = [];
  for (let i = 0; i < 15; i++) {
    const bx = -280 + i * 40;
    const c = E('circle', { cx: bx, cy: -56, r: i === 7 ? 7.5 : 5.5, fill: i === 7 ? '#FFE45C' : '#E0F2FE', stroke: '#0F172A', 'stroke-width': 1.5 }, tyG);
    trBeads.push({ c, bx, xLocal: i * 40 });
  }
  T(tyG, 0, 8, 'Crests & troughs · Examples: All EM waves, strings, water ripples, S-waves', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom box: Longitudinal (+38..+210)
  E('rect', { x: -326, y: 36, width: 652, height: 174, rx: 14, fill: 'rgba(245,183,49,0.09)', stroke: '#F5B731', 'stroke-width': 2.5 }, tyG);
  T(tyG, -306, 64, 'LONGITUDINAL  (Oscillation ∥ Energy · 0°/180°)', { size: 18, weight: 800, fill: '#FFE45C' });
  T(tyG, 306, 64, 'NOT Polarisable ✗', { size: 17, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  const loBars = [];
  for (let i = 0; i < 29; i++) {
    const x0 = -280 + i * 20;
    const isHL = i === 14;
    const ln = E('line', { x1: x0, y1: 96, x2: x0, y2: 158, stroke: isHL ? '#FFE45C' : '#38BDF8', 'stroke-width': isHL ? 4.5 : 3, 'stroke-linecap': 'round' }, tyG);
    loBars.push({ ln, x0, isHL });
  }
  T(tyG, 0, 194, 'Compressions & rarefactions · Examples: Sound, ultrasound, slinky, P-waves', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Earth Seismic Shadow Zone ('seismic1')
  const seiG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, seiG);
  T(seiG, 0, -178, 'SEISMIC PROOF OF EARTH\'S LIQUID OUTER CORE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Earth diagram on left (-165, 8), radius 142
  const ex = -165, ey = 8;
  E('circle', { cx: ex, cy: ey, r: 142, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, seiG);
  E('circle', { cx: ex, cy: ey, r: 76, fill: ball('#F97316', '#B45309'), stroke: '#FDBA74', 'stroke-width': 2.5 }, seiG);
  E('circle', { cx: ex, cy: ey, r: 30, fill: '#FDE68A', stroke: '#FFFFFF', 'stroke-width': 1.5 }, seiG);
  T(seiG, ex, ey - 1, 'Solid\ninner', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A', lh: 14 }); T(seiG, ex - 53, ey - 1, 'Liquid\nouter', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A', lh: 14 });
  // Earthquake epicentre at top (ex, ey - 142)
  E('circle', { cx: ex, cy: ey - 142, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, seiG);
  T(seiG, ex, ey - 156, 'Epicentre', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // P-waves (cyan, pass right through liquid core)
  const pPaths = [
    `M${ex},${ey - 142} Q${ex - 26},${ey} ${ex - 16},${ey + 141}`,
    `M${ex},${ey - 142} Q${ex + 26},${ey} ${ex + 16},${ey + 141}`,
  ].map(dStr => E('path', { d: dStr, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1' }, seiG));
  // S-waves (amber, curve through solid mantle only, blocked at core!)
  const sPaths = [
    `M${ex},${ey - 142} Q${ex - 55},${ey - 43} ${ex - 138},${ey + 32}`,
    `M${ex},${ey - 142} Q${ex + 55},${ey - 43} ${ex + 138},${ey + 32}`,
  ].map(dStr => E('path', { d: dStr, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '8 5', pathLength: 1 }, seiG));
  // Shadow zone arc at bottom
  T(seiG, ex, ey + 170, 'S-wave Shadow Zone (no shear in liquids!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right explanation box
  E('rect', { x: 12, y: -130, width: 318, height: 274, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#14B8A6', 'stroke-width': 2.5 }, seiG);
  T(seiG, 171, -92, 'P-WAVES (LONGITUDINAL)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(seiG, 171, -60, 'Compression waves pass through', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(seiG, 171, -34, 'BOTH solids and liquids ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 36, y1: -8, x2: 306, y2: -8, stroke: '#475569', 'stroke-width': 1.5 }, seiG);
  T(seiG, 171, 28, 'S-WAVES (TRANSVERSE)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(seiG, 171, 60, 'Need shear restoring forces →', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(seiG, 171, 86, 'SOLIDS ONLY (blocked by liquid!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(seiG, 171, 124, 'Global S-wave shadow = liquid core!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Wave Equation & Golden Boundary Rule ('weq1')
  const cWeq = ibphyCard(d.fg,
    '**UNIVERSAL WAVE EQUATION:   v = λ / T = f λ**\n• **Frequency (f):** fixed SOLELY by the vibrating **source** — NEVER changes when crossing a medium boundary!\n• **Wave speed (v):** set SOLELY by the **medium**\n• **Wavelength (λ = v / f):** adjusts automatically whenever **v** changes!',
    { w: 715, size: 22.5, tab: 'GOLDEN BOUNDARY RULE', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 5. Animated Air -> Water Boundary Panel ('medEx')
  const medG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, medG);
  T(medG, 0, -178, 'WORKED EXAMPLE — 440 Hz SOUND: AIR → WATER', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Air half (-320..0), Right Water half (0..+320)
  E('rect', { x: -320, y: -140, width: 320, height: 204, rx: 10, fill: 'rgba(148,163,184,0.12)', stroke: '#64748B', 'stroke-width': 2 }, medG);
  E('rect', { x: 0, y: -140, width: 320, height: 204, rx: 10, fill: 'rgba(14,165,233,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, medG);
  E('line', { x1: 0, y1: -144, x2: 0, y2: 72, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, medG);
  T(medG, -160, -110, 'AIR  (v = 330 m s⁻¹)', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(medG, 160, -110, 'WATER  (v = 1485 m s⁻¹)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const wAir = sineWave(medG, { w: 320, amp: 34, wl: 64, color: '#E2E8F0', width: 3.5 });
  tr(wAir, -320, -28);
  const wWat = sineWave(medG, { w: 320, amp: 34, wl: 288, color: '#38BDF8', width: 4 });
  tr(wWat, 0, -28);
  T(medG, -160, 44, 'λ_air = 330/440 = 0.75 m', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(medG, 160, 44, 'λ_water = 1485/440 = 3.38 m', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -320, y: 92, width: 640, height: 96, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, medG);
  T(medG, 0, 128, 'Frequency stays CONSTANT:  f = 440 Hz  (driven by arriving wave!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(medG, 0, 162, 'Speed rises 4.5×  →  Wavelength stretches 4.5×  (0.75 m → 3.38 m)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Stretched String Wave Speed ('str1')
  const stgG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, stgG);
  T(stgG, 0, -178, 'TRANSVERSE WAVE SPEED ON A STRING:  v = √(F_T / μ)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Anchors & live travelling wave
  E('rect', { x: -316, y: -90, width: 22, height: 84, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, stgG);
  E('rect', { x: 294, y: -90, width: 22, height: 84, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, stgG);
  const strW = sineWave(stgG, { w: 588, amp: 32, wl: 196, color: '#FFE45C', width: 4.5 });
  tr(strW, -294, -48);
  arrow(stgG, -220, -118, -304, -118, { color: '#56D69B', width: 4 });
  arrow(stgG, 220, -118, 304, -118, { color: '#56D69B', width: 4 });
  T(stgG, 0, -110, '← Tension F_T (N) pulls neighbours faster →', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -322, y: 24, width: 644, height: 170, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, stgG);
  T(stgG, 0, 62, 'v = √(F_T / μ)      where   μ = m / L   (kg m⁻¹)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stgG, 0, 104, 'Higher tension F_T → stronger restoring pull → FASTER v', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(stgG, 0, 134, 'Higher linear density μ → greater inertia → SLOWER v', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(stgG, 0, 168, 'Units check:  √[(kg m s⁻²) / (kg m⁻¹)] = √(m² s⁻²) = m s⁻¹ ✓', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 7. Guitar String Worked Example ('strEx')
  const stStr = ibphySteps(d.fg, 'GUITAR STRING (L = 0.80 m, m = 3.2 g, F_T = 160 N)', [
    ['CONVERT m', '3.2 g = **3.2 × 10⁻³ kg** (convert g → kg!)'],
    ['DENSITY μ', 'μ = 3.2 × 10⁻³ / 0.80 = **4.0 × 10⁻³ kg m⁻¹**'],
    ['FORMULA', 'v = √(160 / 4.0 × 10⁻³) = **√40,000**'],
    ['ANSWER', 'v = **200 m s⁻¹**'],
  ], { w: 720, stroke: IBPHY.emerald });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('types1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('seismic1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('weq1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('medEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('str1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('strEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(mexG, at('mex1') + 0.05, end('mex1') + 0.25, 780, 385);
  d.pop(tyG, at('types1') + 0.05, end('types1') + 0.25, 780, 385);
  d.pop(seiG, at('seismic1') + 0.05, end('seismic1') + 0.25, 780, 385);
  d.pop(cWeq, at('weq1') + 0.05, end('weq1') + 0.2, 780, 380);
  d.pop(medG, at('medEx') + 0.05, end('medEx') + 0.25, 780, 385);
  d.pop(stgG, at('str1') + 0.05, end('str1') + 0.25, 780, 385);
  d.pop(stStr, at('strEx') + 0.05, end('strEx') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Mexican wave pulse travelling left to right
    if (t >= at('mex1') && t <= end('mex1') + 0.3) {
      const dt = t - at('mex1');
      const cx = -340 + ((dt * 210) % 680);
      fans.forEach(({ fg, x }) => {
        const dist = (x - cx) / 72;
        const lift = 58 * Math.exp(-dist * dist);
        tr(fg, x, 6 - lift);
      });
    }
    // Dual Transverse & Longitudinal animation
    if (t >= at('types1') && t <= end('types1') + 0.3) {
      const dt = t - at('types1');
      const ph = (dt * 0.75) % 1;
      trWave.set({ phase: ph });
      trBeads.forEach(({ c, xLocal }) => {
        const y = -56 - 38 * Math.sin(TAU * (xLocal / 186 - ph));
        attr(c, 'cy', y);
      });
      loBars.forEach(({ ln, x0 }) => {
        const disp = 12.5 * Math.sin(TAU * ((x0 + 280) / 186 - ph));
        attr(ln, 'x1', x0 + disp); attr(ln, 'x2', x0 + disp);
      });
    }
    // Seismic wave draw-in
    if (t >= at('seismic1') && t <= end('seismic1') + 0.3) {
      const p = P(t, at('seismic1') + 0.2, 1.8, easeOut);
      pPaths.forEach(el => attr(el, 'stroke-dashoffset', (1 - p).toFixed(4)));
      sPaths.forEach(el => op(el, clamp(p * 1.4)));
    }
    // Air -> Water boundary continuous phase (SAME frequency f!)
    if (t >= at('medEx') && t <= end('medEx') + 0.3) {
      const ph = ((t - at('medEx')) * 0.9) % 1;
      // 320 / 64 = 5.0 integer cycles in Air, so phase matches seamlessly at x = 0!
      wAir.set({ phase: ph });
      wWat.set({ phase: ph });
    }
    // Stretched string live wave
    if (t >= at('str1') && t <= end('str1') + 0.3) {
      strW.set({ phase: ((t - at('str1')) * 1.2) % 1 });
    }
    if (t >= at('strEx') && t <= end('strEx') + 0.3) {
      const f = clamp((t - at('strEx')) / Math.max(2, end('strEx') - at('strEx')));
      stStr.step(1 + f * 3.6);
    }
  };
});
