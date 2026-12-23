/* Scene 2: D.1–D.2 [HL] Gravitational & Electric Potentials, Equipotentials & Escape Speed.
   Gravitational Potential Well ('vg1'), SHOWPIECE 1: Orbital Energy & Drag Paradox ('drag1'),
   Escape Speed ('esc1'), Mars Worked Example ('marsEx'), Electric Potential Comparison ('ve1'),
   Midpoint Scalar Superposition ('midEx'), SHOWPIECE 2: Concentric Equipotentials & Gradient ('eqp1'),
   and Earth-Moon Neutral Point Saddle Peak ('neut1'). */
scene('potentials', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Gravitational Potential Well ('vg1')
  const vgG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, vgG);
  T(vgG, 0, -180, '[HL] GRAVITATIONAL POTENTIAL WELL  (V_g = −GM / r)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -305, y1: -110, x2: 18, y2: -110, stroke: '#CBD5E1', 'stroke-width': 2.5 }, vgG);
  E('polygon', { points: '22,-110 11,-116 11,-104', fill: '#CBD5E1' }, vgG);
  E('line', { x1: -295, y1: -126, x2: -295, y2: 102, stroke: '#CBD5E1', 'stroke-width': 2.5 }, vgG);
  T(vgG, 10, -120, 'r → ∞', { size: 15, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  T(vgG, -318, -105, '0', { size: 15, weight: 800, fill: '#E2E8F0' });
  T(vgG, -322, 10, 'V_g', { size: 16, weight: 800, fill: '#38BDF8' });
  E('line', { x1: -250, y1: -110, x2: -250, y2: 96, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, vgG);
  T(vgG, -250, -118, 'R', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  let vgD = '';
  const vgPt = s => [-250 + s * 254, -110 + 186 / lerp(1.0, 6.2, s)];
  for (let i = 0; i <= 50; i++) {
    const [x, y] = vgPt(i / 50);
    vgD += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
  }
  E('path', { d: vgD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, vgG);
  const climbDot = E('circle', { r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, vgG);
  T(vgG, -134, 96, 'Climbing out: ΔV_g > 0 → W = mΔV_g > 0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right definitions box
  E('rect', { x: 42, y: -136, width: 286, height: 244, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vgG);
  T(vgG, 185, -102, 'SCALAR DEFINITIONS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vgG, 185, -66, 'V_g = −GM / r  (J kg⁻¹)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vgG, 185, -34, 'E_p = m V_g = −GMm / r', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vgG, 185, 0, 'Work: W = m ΔV_g', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 64, y1: 22, x2: 306, y2: 22, stroke: '#475569', 'stroke-width': 2 }, vgG);
  T(vgG, 185, 52, '• Work per unit mass from ∞', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(vgG, 185, 80, '• Purely attractive & V_g(∞) = 0', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -325, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, vgG);
  T(vgG, 0, 167, 'Always NEGATIVE! External work lifts a mass out of the potential well.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE 1: Circular Orbital Energies & Atmospheric Drag Paradox ('drag1')
  const drG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, drG);
  T(drG, 0, -180, '[HL] ORBITAL ENERGY TRIAD & ATMOSPHERIC DRAG PARADOX', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Spiralling satellite under drag (centred at -168, -14)
  const dx0 = -168, dy0 = -14;
  E('circle', { cx: dx0, cy: dy0, r: 96, fill: 'none', stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, drG);
  E('circle', { cx: dx0, cy: dy0, r: 58, fill: 'none', stroke: '#F06A8A', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, drG);
  E('circle', { cx: dx0, cy: dy0, r: 28, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2 }, drG);
  T(drG, dx0, dy0 + 5, 'M', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const dragSat = E('circle', { r: 8, fill: '#FACC15', stroke: '#FFFFFF', 'stroke-width': 2 }, drG);
  const dragLbl = T(drG, dx0, 108, 'Drag shrinks r → v INCREASES!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Live Energy Bar Chart around E = 0 line (y = -48)
  E('rect', { x: 8, y: -140, width: 318, height: 256, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, drG);
  const zeroY = -48;
  E('line', { x1: 28, y1: zeroY, x2: 306, y2: zeroY, stroke: '#CBD5E1', 'stroke-width': 2.5 }, drG);
  T(drG, 20, zeroY + 5, '0', { size: 14, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  const barEk = E('rect', { x: 54, y: zeroY - 40, width: 58, height: 40, rx: 6, fill: '#56D69B' }, drG);
  const barEp = E('rect', { x: 138, y: zeroY, width: 58, height: 80, rx: 6, fill: '#38BDF8' }, drG);
  const barEt = E('rect', { x: 222, y: zeroY, width: 58, height: 40, rx: 6, fill: '#F06A8A' }, drG);
  T(drG, 83, -118, 'E_k (+)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(drG, 167, 102, 'E_p (−)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(drG, 251, 102, 'E_T (−)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  E('rect', { x: -325, y: 130, width: 650, height: 66, rx: 12, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2 }, drG);
  T(drG, 0, 158, 'E_k = +GMm/(2r) · E_p = −GMm/r · E_T = −GMm/(2r) = −E_k = ½E_p', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(drG, 0, 183, 'Bound orbit: E_T < 0! Drag makes E_T more negative → r drops → E_k RISES!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Escape Speed ('esc1')
  const cEsc = ibphyCard(d.fg,
    '**[HL] ESCAPE VELOCITY (E_T = 0 AT INFINITY):**\n• Set **½mv_esc² − GMm / r = 0** (minimum speed to reach **∞**)\n• **v_esc = √(2GM / r) = √(2gr) = √2 · v_orb ≈ 1.414 v_orb**\n• A **+41.4%** speed boost doubles **E_k** — independent of **mass m** and **launch angle** (ignoring air resistance)!',
    { w: 715, size: 22.5, tab: '[HL] ESCAPE SPEED', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 4. Worked Example 3: Mars Surface Potential & Escape Speed ('marsEx')
  const marsG = ibphySteps(d.fg, '[HL] MARS EXAMPLE (M = 6.42×10²³ kg, R = 3.39×10⁶ m)', [
    ['(a) FORMULA', '**V_g = −GM / R**  (keep the minus sign!)'],
    ['(a) VALUE', '**V_g = −1.26 × 10⁷ J kg⁻¹** (surface)'],
    ['(b) ESCAPE', '**½mv_esc² + mV_g = 0** ⇒ **v_esc = √(−2 V_g)**'],
    ['(b) VALUE', '**v_esc = 5.03 × 10³ m s⁻¹** (**5.03 km s⁻¹**)'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 5. Electric Potential Comparison ('ve1')
  const cVe = ibphyCompare(d.fg,
    { title: 'GRAVITATIONAL V_g [HL]', col: '#38BDF8', body: '• **V_g = −GM / r**  (J kg⁻¹)\n• Always **NEGATIVE** (pure attraction)\n• Work per unit mass from **∞**\n• **E_p = −GMm / r**' },
    { title: 'ELECTRIC V_e [HL]', col: '#56D69B', body: '• **V_e = kq / r = q / (4πε₀r)**  (V)\n• **+ hill** near **+q**, **− well** near **−q**\n• Work per unit **POSITIVE** charge\n• **SCALAR sum:** add signs directly!' },
    { w: 720 });

  // 6. Worked Example 4: Midpoint Scalar Superposition ('midEx')
  const midG = ibphySteps(d.fg, '[HL] ELECTRIC POTENTIAL SUPERPOSITION (+4.0 μC & −2.0 μC)', [
    ['MIDPOINT r', 'Charges **0.60 m** apart → **r = 0.30 m**'],
    ['SCALAR SUM', '**V_e = k(q₁ + q₂) / r** (add signs directly!)'],
    ['NET CHARGE', '**q₁ + q₂ = (+4.0 − 2.0) μC = +2.0 μC**'],
    ['ANSWER', '**V_e = (8.99×10⁹ × 2.0×10⁻⁶)/0.30 = +6.0×10⁴ V**'],
  ], { w: 720, stroke: IBPHY.teal });

  // 7. SHOWPIECE 2: Concentric Equipotentials & Negative Gradient ('eqp1')
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -180, '[HL] EQUIPOTENTIALS ⊥ FIELD LINES  (g = −ΔV_g / Δr)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Concentric widening equipotentials around M (-148, -10)
  const ex0 = -148, ey0 = -10;
  [39, 59, 118].forEach(rad => E('circle', { cx: ex0, cy: ey0, r: rad, fill: 'none', stroke: '#FACC15', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, eqG));
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    const x1 = ex0 + Math.cos(a) * 128, y1 = ey0 + Math.sin(a) * 128;
    const x2 = ex0 + Math.cos(a) * 28, y2 = ey0 + Math.sin(a) * 28;
    E('line', { x1, y1, x2, y2, stroke: '#60A5FA', 'stroke-width': 2 }, eqG);
  }
  E('circle', { cx: ex0, cy: ey0, r: 24, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2 }, eqG);
  T(eqG, ex0, ey0 + 6, 'M', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eqG, ex0 + 5, ey0 - 43, '−30', { size: 13.5, weight: 800, fill: '#FDE047' });
  T(eqG, ex0 + 5, ey0 - 63, '−20', { size: 13.5, weight: 800, fill: '#FDE047' });
  T(eqG, ex0 + 96, ey0 - 70, '−10', { size: 13.5, weight: 800, fill: '#FDE047' });
  const eqOrb = E('circle', { r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, eqG);
  T(eqG, ex0, 126, 'Equal ΔV gaps WIDEN outward!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: 3 Rules + Mnemonic
  E('rect', { x: 26, y: -136, width: 300, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, eqG);
  T(eqG, 176, -102, 'EQUIPOTENTIAL RULES', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqG, 176, -66, 'g = −ΔV_g/Δr  ·  E = −ΔV_e/Δr', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(eqG, 176, -30, '1. ZERO work along ring (W = 0)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(eqG, 176, 0, '2. Field ALWAYS 90° to surface', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(eqG, 176, 30, '3. Crowded rings = stronger field', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('line', { x1: 48, y1: 52, x2: 304, y2: 52, stroke: '#475569', 'stroke-width': 2 }, eqG);
  T(eqG, 176, 80, 'Scalar Potential = Single r', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqG, 176, 106, 'Vector Field/Force = Squared r²', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  E('rect', { x: -325, y: 140, width: 650, height: 56, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, eqG);
  T(eqG, 0, 174, 'Minus sign: field lines ALWAYS point downhill (towards lower potential)!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 8. Earth-Moon Neutral Point Saddle Peak ('neut1')
  const nuG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, nuG);
  T(nuG, 0, -180, '[HL] EARTH–MOON NEUTRAL POINT:  g = 0,  BUT  V_g < 0!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Graph axes across width
  E('line', { x1: -290, y1: -118, x2: 290, y2: -118, stroke: '#CBD5E1', 'stroke-width': 2.5 }, nuG);
  T(nuG, -310, -113, '0', { size: 15, weight: 800, fill: '#E2E8F0' });
  E('circle', { cx: -265, cy: -118, r: 22, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2 }, nuG);
  T(nuG, -265, -112, 'E', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 265, cy: -118, r: 14, fill: ball('#94A3B8', '#475569'), stroke: '#E2E8F0', 'stroke-width': 2 }, nuG);
  T(nuG, 265, -112, 'M', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Potential profile curve V(x) = -A/(x-xE) - B/(xM-x)
  let nuD = '';
  for (let i = 0; i <= 280; i++) {
    const f = lerp(0.235, 0.9952, i / 280);
    const x = lerp(-265, 265, f);
    const v = -(81 / f) - (1 / (1 - f));
    const y = clamp(-118 - v * 0.6, -118, 92);
    nuD += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
  }
  E('path', { d: nuD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, nuG);
  // Neutral point at f = 0.9 (mass ratio 81 : 1 -> x = 212, y = -58)
  const npx = 212, npy = -58;
  E('line', { x1: npx - 58, y1: npy, x2: npx + 58, y2: npy, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, nuG);
  E('circle', { cx: npx, cy: npy, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, nuG);
  T(nuG, npx - 62, npy - 20, 'Neutral Point: gradient ΔV_g/Δr = 0 → g = 0', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(nuG, 64, 86, 'Saddle peak stays BELOW zero (V_E + V_M < 0)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -325, y: 124, width: 650, height: 68, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2 }, nuG);
  T(nuG, 0, 152, 'Vector fields g_E and g_M point opposite and CANCEL (g = 0),', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nuG, 0, 178, 'but negative scalar potentials ADD — V_total is NEVER zero between masses!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('drag1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('esc1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('marsEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ve1') - 0.05, { set: 'room', cast: { quanta: { x: 205, y: 475, s: 0.96, mood: 'happy' } } })
    .shot(at('midEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('eqp1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('neut1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(vgG, at('vg1') + 0.05, end('vg1') + 0.25, 780, 380);
  d.pop(drG, at('drag1') + 0.05, end('drag1') + 0.25, 780, 380);
  d.pop(cEsc, at('esc1') + 0.05, end('esc1') + 0.2, 780, 380);
  d.pop(marsG, at('marsEx') + 0.05, end('marsEx') + 0.25, 780, 380);
  d.pop(cVe, at('ve1') + 0.05, end('ve1') + 0.2, 780, 380);
  d.pop(midG, at('midEx') + 0.05, end('midEx') + 0.25, 780, 380);
  d.pop(eqG, at('eqp1') + 0.05, end('eqp1') + 0.25, 780, 380);
  d.pop(nuG, at('neut1') + 0.05, end('neut1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('vg1') && t <= end('vg1') + 0.3) {
      const s = lerp(0.08, 0.85, wave(t - at('vg1'), 3.6));
      const [cx, cy] = vgPt(s);
      attr(climbDot, 'cx', cx); attr(climbDot, 'cy', cy);
    }
    // Drag paradox live spiral + bar update
    if (t >= at('drag1') && t <= end('drag1') + 0.3) {
      const f = clamp((t - at('drag1')) / Math.max(2, end('drag1') - at('drag1')));
      const rad = lerp(96, 58, ease(f));
      const ang = -(t - at('drag1')) * lerp(1.4, 2.8, f);
      attr(dragSat, 'cx', dx0 + Math.cos(ang) * rad);
      attr(dragSat, 'cy', dy0 + Math.sin(ang) * rad);
      const ekH = lerp(34, 62, ease(f));
      const epH = ekH * 2;
      attr(barEk, 'y', zeroY - ekH); attr(barEk, 'height', ekH);
      attr(barEp, 'y', zeroY); attr(barEp, 'height', epH);
      attr(barEt, 'y', zeroY); attr(barEt, 'height', ekH);
      setText(dragLbl, f > 0.55 ? 'Lower r → MORE negative E_T, FASTER v!' : 'Drag shrinks r → v INCREASES!');
    }
    if (t >= at('marsEx') && t <= end('marsEx') + 0.3) {
      marsG.step(1 + 3.5 * clamp((t - at('marsEx')) / Math.max(1, end('marsEx') - at('marsEx'))));
    }
    if (t >= at('midEx') && t <= end('midEx') + 0.3) {
      midG.step(1 + 3.5 * clamp((t - at('midEx')) / Math.max(1, end('midEx') - at('midEx'))));
    }
    if (t >= at('eqp1') && t <= end('eqp1') + 0.3) {
      const ang = (t - at('eqp1')) * 1.1;
      attr(eqOrb, 'cx', ex0 + Math.cos(ang) * 59);
      attr(eqOrb, 'cy', ey0 + Math.sin(ang) * 59);
    }
  };
});
