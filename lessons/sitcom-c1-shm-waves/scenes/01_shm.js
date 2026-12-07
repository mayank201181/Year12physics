/* Scene 1: C.1 SHM, pendulums & springs.
   Oscillation vocabulary vs bouncing ball (shm1), SHOWPIECE animated a-x defining graph (ax1),
   Worked Example a-x -> omega, T, k (axEx), SHOWPIECE dual isochronous mass-spring animation (spring1),
   SHOWPIECE live simple pendulum + Taipei 101 & quartz clocks (pend1),
   Earth vs Mars live dual-frequency pendulum (mars1), live SL energy exchange bars (enerSL),
   and vertical shift / parallel vs series springs card (springNote). */
scene('shm', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux');

  // Helper: build a zigzag horizontal spring path from x0 to x1 at y
  function springD(x0, x1, y, coils, amp) {
    const lead = 14, inner = Math.max(20, (x1 - x0) - 2 * lead);
    let s = `M${x0.toFixed(1)},${y.toFixed(1)} L${(x0 + lead).toFixed(1)},${y.toFixed(1)}`;
    for (let i = 0; i < coils; i++) {
      const xa = x0 + lead + (i + 0.25) * inner / coils;
      const xb = x0 + lead + (i + 0.75) * inner / coils;
      s += ` L${xa.toFixed(1)},${(y - amp).toFixed(1)} L${xb.toFixed(1)},${(y + amp).toFixed(1)}`;
    }
    s += ` L${(x1 - lead).toFixed(1)},${y.toFixed(1)} L${x1.toFixed(1)},${y.toFixed(1)}`;
    return s;
  }

  // 1. Vocabulary & Bouncing ball vs SHM ('shm1')
  const cVocab = ibphyCompare(d.fg,
    { title: 'OSCILLATION VOCABULARY', col: '#38BDF8', body: '• **x**: signed displacement from **x = 0**\n• **x₀**: amplitude (max |x|)\n• **T**: period (s)  ·  **f = 1/T** (Hz)\n• **ω = 2πf = 2π/T** (rad s⁻¹)' },
    { title: 'PERIODIC ≠ SHM!', col: '#FF6B6B', body: '• Bouncing superball repeats with fixed **T**\n• Yet mid-air **a = −g** (constant!)\n• Sudden upward impulse at floor\n• **NOT** proportional to displacement!' },
    { w: 720 });

  // 2. SHOWPIECE 1: Defining SHM a-x Graph ('ax1')
  const axG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, axG);
  T(axG, 0, -178, 'DEFINING EQUATION OF SHM:   a = −ω²x', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes on left (origin at -160, 0)
  E('line', { x1: -312, y1: 0, x2: -6, y2: 0, stroke: '#94A3B8', 'stroke-width': 2.6 }, axG);
  E('line', { x1: -160, y1: -130, x2: -160, y2: 132, stroke: '#94A3B8', 'stroke-width': 2.6 }, axG);
  T(axG, 4, 6, 'x', { size: 19, weight: 800, fill: '#E2E8F0' });
  T(axG, -148, -118, 'a', { size: 19, weight: 800, fill: '#E2E8F0' });
  // Dashed bounds at (-270, -96) and (-50, +96)
  E('line', { x1: -270, y1: -96, x2: -270, y2: 0, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, axG);
  E('line', { x1: -270, y1: -96, x2: -160, y2: -96, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, axG);
  E('line', { x1: -50, y1: 96, x2: -50, y2: 0, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, axG);
  E('line', { x1: -50, y1: 96, x2: -160, y2: 96, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, axG);
  // Straight line a = -w^2 x
  const axLine = E('line', { x1: -270, y1: -96, x2: -50, y2: 96, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, axG);
  E('circle', { cx: -270, cy: -96, r: 6, fill: '#38BDF8' }, axG);
  E('circle', { cx: -50, cy: 96, r: 6, fill: '#38BDF8' }, axG);
  E('circle', { cx: -160, cy: 0, r: 4.5, fill: '#FFFFFF' }, axG);
  const axMarker = E('circle', { cx: -160, cy: 0, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, axG);
  T(axG, -270, 22, '−x₀', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(axG, -50, -12, '+x₀', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(axG, -150, -90, '+ω²x₀', { size: 15, weight: 800, fill: '#38BDF8' });
  T(axG, -170, 102, '−ω²x₀', { size: 15, weight: 800, anchor: 'end', fill: '#38BDF8' });
  const slopeBadge = chip(axG, 'gradient = −ω²', { size: 16.5, fill: '#1E3A8A', stroke: '#38BDF8', sw: 2, color: '#FFE45C' });
  tr(slopeBadge, -74, -56);

  // Right IB Paper 2 Clauses box
  E('rect', { x: 26, y: -134, width: 304, height: 268, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, axG);
  T(axG, 178, -98, '2 MANDATORY IB MARKS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(axG, 46, -54, '1. Acceleration is directly', { size: 17.5, weight: 700, fill: '#56D69B', font: FB });
  T(axG, 46, -26, '   proportional to x (a ∝ x)', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(axG, 46, 20, '2. Always directed towards', { size: 17.5, weight: 700, fill: '#FF6B6B', font: FB });
  T(axG, 46, 48, '   equilibrium (minus sign!)', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(axG, 178, 104, 'Straight line through (0, 0)!', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(axG, 0, 186, 'Angular frequency:  ω = 2πf = 2π / T   (rad s⁻¹)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Worked Example 1 ('axEx')
  const stEx1 = ibphySteps(d.fg, 'WORKED EXAMPLE — ω, T & k (m = 0.25 kg)', [
    ['ENDPOINTS', '(+0.040 m, −16.0) & (−0.040 m, +16.0 m s⁻²)'],
    ['GRADIENT', '(−16 − 16) / 0.080 = **−400 s⁻² = −ω²**'],
    ['FIND ω & T', 'ω = √400 = **20 rad s⁻¹** · T = **0.314 s**'],
    ['SPRING k', 'k = mω² = 0.25 × 400 = **100 N m⁻¹**'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 4. SHOWPIECE 2: Dual Isochronous Mass-Spring Oscillator ('spring1')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, spG);
  T(spG, 0, -178, 'MASS–SPRING:  T = 2π√(m/k)  — ISOCHRONOUS!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Shared wall & equilibrium dashed line
  E('rect', { x: -318, y: -136, width: 18, height: 244, rx: 4, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, spG);
  E('line', { x1: -20, y1: -144, x2: -20, y2: 118, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, spG);
  T(spG, -20, -150, 'x = 0 (both cross TOGETHER!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Track 1 (amplitude x0 = 60px, y = -76)
  E('line', { x1: -300, y1: -44, x2: 316, y2: -44, stroke: '#475569', 'stroke-width': 2.5 }, spG);
  const spPath1 = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, spG);
  const blk1 = G(spG);
  E('rect', { x: -28, y: -28, width: 56, height: 56, rx: 8, fill: '#1D4ED8', stroke: '#93C5FD', 'stroke-width': 3 }, blk1);
  T(blk1, 0, 7, 'm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(spG, 290, -108, 'Amp = x₀', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8' });

  // Track 2 (amplitude 2*x0 = 120px, y = +50)
  E('line', { x1: -300, y1: 82, x2: 316, y2: 82, stroke: '#475569', 'stroke-width': 2.5 }, spG);
  const spPath2 = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, spG);
  const blk2 = G(spG);
  E('rect', { x: -28, y: -28, width: 56, height: 56, rx: 8, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 3 }, blk2);
  T(blk2, 0, 7, 'm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(spG, 290, 18, 'Amp = 2x₀', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });

  E('rect', { x: -324, y: 128, width: 648, height: 74, rx: 12, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2 }, spG);
  T(spG, 0, 158, 'F = −kx → a = −(k/m)x → ω² = k/m → T = 2π√(m/k)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(spG, 0, 186, 'Double stretch = double restoring force → SAME T! Independent of x₀ AND g!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. SHOWPIECE 3: Simple Pendulum ('pend1')
  const penG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, penG);
  T(penG, 0, -178, 'SIMPLE PENDULUM (θ ≤ 10°):   T = 2π√(l/g)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pivot on left (-165, -134)
  E('line', { x1: -245, y1: -134, x2: -85, y2: -134, stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linecap': 'round' }, penG);
  E('line', { x1: -165, y1: -134, x2: -165, y2: 78, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, penG);
  const pString = E('line', { x1: -165, y1: -134, x2: -165, y2: 52, stroke: '#E2E8F0', 'stroke-width': 3.5 }, penG);
  const pBob = G(penG);
  E('circle', { r: 22, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, pBob);
  T(pBob, 0, 6, 'm', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const pForce = E('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-linecap': 'round' }, penG);
  T(penG, -165, 102, 'Small angles: sin θ ≈ θ = x/l', { size: 16, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right derivation & real-world box
  E('rect', { x: 8, y: -134, width: 320, height: 242, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, penG);
  T(penG, 168, -98, 'WHY MASS m CANCELS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(penG, 168, -62, 'F = −mg sin θ ≈ −(mg/l)x', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(penG, 168, -28, 'a = F/m = −(g/l)x  →  ω² = g/l', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(penG, 168, 12, 'T = 2π√(l/g)   (θ ≤ 10°)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(penG, 168, 52, 'Depends ONLY on l and g —', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(penG, 168, 78, 'NEVER on bob mass m!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom real-world strip
  E('rect', { x: -324, y: 124, width: 648, height: 74, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, penG);
  T(penG, 0, 154, 'Taipei 101: 660-tonne tuned pendulum slashes typhoon sway up to 40%!', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(penG, 0, 182, 'Quartz clocks: isochronous SHM at 32,768 = 2¹⁵ Hz keeps steady time!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Worked Example 2: Earth vs Mars Live Dual Pendulums ('mars1')
  const marG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, marG);
  T(marG, 0, -178, 'WORKED EXAMPLE — PENDULUM (l = 1.20 m): EARTH vs MARS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Earth (x = -165)
  E('rect', { x: -322, y: -140, width: 306, height: 266, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, marG);
  T(marG, -169, -108, 'EARTH  (g = 9.8 m s⁻²)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -220, y1: -84, x2: -118, y2: -84, stroke: '#94A3B8', 'stroke-width': 4 }, marG);
  const eStr = E('line', { x1: -169, y1: -84, x2: -169, y2: 36, stroke: '#E2E8F0', 'stroke-width': 3 }, marG);
  const eBob = E('circle', { cx: -169, cy: 36, r: 16, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2 }, marG);
  T(marG, -169, 80, 'T = 2π√(1.20 / 9.8)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(marG, -169, 108, 'T_Earth = 2.20 s  (faster!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Mars (x = +169)
  E('rect', { x: 16, y: -140, width: 306, height: 266, rx: 16, fill: 'rgba(249,115,22,0.1)', stroke: '#FB923C', 'stroke-width': 2.5 }, marG);
  T(marG, 169, -108, 'MARS  (g = 3.7 m s⁻²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FB923C' });
  E('line', { x1: 118, y1: -84, x2: 220, y2: -84, stroke: '#94A3B8', 'stroke-width': 4 }, marG);
  const mStr = E('line', { x1: 169, y1: -84, x2: 169, y2: 36, stroke: '#E2E8F0', 'stroke-width': 3 }, marG);
  const mBob = E('circle', { cx: 169, cy: 36, r: 16, fill: ball('#FB923C', '#C2410C'), stroke: '#FFFFFF', 'stroke-width': 2 }, marG);
  T(marG, 169, 80, 'T_Mars = 2.20 × √(9.8/3.7)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(marG, 169, 108, 'T_Mars = 3.58 s  (sluggish!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(marG, 0, 174, 'Weaker g → weaker restoring pull → LONGER period  (T ∝ 1/√g)!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Qualitative SL Energy Exchange ('enerSL')
  const enG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, enG);
  T(enG, 0, -178, 'SL ENERGY EXCHANGE:   E_T = E_k + E_p = CONSTANT', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Oscillator track (y = -88, x = -220..+220)
  E('line', { x1: -240, y1: -64, x2: 240, y2: -64, stroke: '#64748B', 'stroke-width': 3 }, enG);
  E('line', { x1: 0, y1: -124, x2: 0, y2: -54, stroke: '#56D69B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, enG);
  T(enG, -238, -34, '−x₀ (v=0, max E_p)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(enG, 0, -34, 'x = 0 (max v, E_k)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(enG, 238, -34, '+x₀ (v=0, max E_p)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const enBlk = E('rect', { x: -24, y: -112, width: 48, height: 46, rx: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, enG);

  // Live horizontal bar meters for E_k, E_p, E_T
  const mEk = meter(enG, { w: 460, h: 28, color: '#22C55E', label: 'Kinetic Energy  E_k  (max at x = 0)', labelSize: 17.5, labelFill: '#56D69B' });
  tr(mEk, -230, 26);
  const mEp = meter(enG, { w: 460, h: 28, color: '#FB923C', label: 'Potential Energy  E_p  (max at ±x₀)', labelSize: 17.5, labelFill: '#FDBA74' });
  tr(mEp, -230, 96);
  const mEt = meter(enG, { w: 460, h: 28, color: '#F5B731', label: 'Total Energy  E_T = E_k + E_p  (constant)', labelSize: 17.5, labelFill: '#FFE45C' });
  tr(mEt, -230, 166);
  mEt.set(1);

  // 8. Vertical shift + Parallel vs Series springs ('springNote')
  const cSprN = ibphyCard(d.fg,
    '**SPRING CONFIGURATIONS:**\n• **Vertical spring:** Gravity only shifts equilibrium down by **mg/k** — period **T = 2π√(m/k)** stays **identical**!\n• **Parallel (2 identical springs):** **k_eff = 2k** → stiffer → **T / √2**\n• **Series (end-to-end):** **k_eff = k/2** → softer → **T × √2**',
    { w: 715, size: 22.5, tab: 'BONUS SPRING INSIGHTS', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ax1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('axEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('spring1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('pend1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mars1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('enerSL') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('springNote') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(cVocab, at('shm1') + 0.05, end('shm1') + 0.2, 780, 380);
  d.pop(axG, at('ax1') + 0.05, end('ax1') + 0.25, 780, 385);
  d.pop(stEx1, at('axEx') + 0.05, end('axEx') + 0.25, 780, 385);
  d.pop(spG, at('spring1') + 0.05, end('spring1') + 0.25, 780, 385);
  d.pop(penG, at('pend1') + 0.05, end('pend1') + 0.25, 780, 385);
  d.pop(marG, at('mars1') + 0.05, end('mars1') + 0.25, 780, 385);
  d.pop(enG, at('enerSL') + 0.05, end('enerSL') + 0.25, 780, 385);
  d.pop(cSprN, at('springNote') + 0.05, end('springNote') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    // a-x marker animation
    if (t >= at('ax1') && t <= end('ax1') + 0.3) {
      const s = Math.sin((t - at('ax1')) * 2.6);
      attr(axMarker, 'cx', -160 + s * 110);
      attr(axMarker, 'cy', s * 96);
      op(axLine, 1);
    }
    // Worked example steps
    if (t >= at('axEx') && t <= end('axEx') + 0.3) {
      const f = clamp((t - at('axEx')) / Math.max(2, end('axEx') - at('axEx')));
      stEx1.step(1 + f * 3.6);
    }
    // Dual isochronous mass-spring animation (EXACT same phase!)
    if (t >= at('spring1') && t <= end('spring1') + 0.3) {
      const s = Math.cos((t - at('spring1')) * 2.8);
      const x1 = -20 + s * 64;
      const x2 = -20 + s * 138;
      tr(blk1, x1, -74);
      tr(blk2, x2, 52);
      attr(spPath1, 'd', springD(-300, x1 - 28, -74, 9, 14));
      attr(spPath2, 'd', springD(-300, x2 - 28, 52, 9, 14));
    }
    // Simple pendulum animation (small angle swing)
    if (t >= at('pend1') && t <= end('pend1') + 0.3) {
      const ang = 0.28 * Math.sin((t - at('pend1')) * 2.5);
      const L = 186;
      const bx = -165 + L * Math.sin(ang);
      const by = -134 + L * Math.cos(ang);
      attr(pString, 'x2', bx); attr(pString, 'y2', by);
      tr(pBob, bx, by);
      // Tangential restoring force back toward equilibrium
      const fx = -Math.cos(ang) * Math.sin(ang) * 165;
      const fy = Math.sin(ang) * Math.sin(ang) * 165;
      attr(pForce, 'x1', bx); attr(pForce, 'y1', by);
      attr(pForce, 'x2', bx + fx); attr(pForce, 'y2', by + fy);
    }
    // Earth vs Mars dual pendulum (true frequency ratio sqrt(9.8/3.7) = 1.627)
    if (t >= at('mars1') && t <= end('mars1') + 0.3) {
      const dt = t - at('mars1');
      const aE = 0.30 * Math.cos(dt * 2.86);
      const aM = 0.30 * Math.cos(dt * 1.76);
      const L = 122;
      const ex = -169 + L * Math.sin(aE), ey = -84 + L * Math.cos(aE);
      attr(eStr, 'x2', ex); attr(eStr, 'y2', ey);
      attr(eBob, 'cx', ex); attr(eBob, 'cy', ey);
      const mx = 169 + L * Math.sin(aM), my = -84 + L * Math.cos(aM);
      attr(mStr, 'x2', mx); attr(mStr, 'y2', my);
      attr(mBob, 'cx', mx); attr(mBob, 'cy', my);
    }
    // SL energy exchange bars
    if (t >= at('enerSL') && t <= end('enerSL') + 0.3) {
      const ph = (t - at('enerSL')) * 2.2;
      const s = Math.sin(ph);
      attr(enBlk, 'x', -24 + s * 210);
      const ep = s * s;
      const ek = 1 - ep;
      mEk.set(ek);
      mEp.set(ep);
    }
  };
});
