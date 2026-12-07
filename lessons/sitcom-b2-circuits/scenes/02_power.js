/* Scene 2: B.5 Resistivity, wire scaling & power.
   Resistivity R = ρL/A, SHOWPIECE Animated Wire Stretching (2L -> A/2 -> 4R) & Diameter Halving (d/2 -> 4R),
   Nichrome Wire Worked Example (L=2.5 m, d=0.40 mm -> R=21.9≈22 Ω, P=6.6 W; double L & d -> 11 Ω),
   Series (P = I²R) vs Parallel (P = V²/R) Power Comparison, and High-Voltage National Power Grid (10× V -> 100× less I²R loss). */
scene('power', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Resistivity card ('rho1')
  const cRho = ibphyCard(d.fg,
    '**RESISTIVITY EQUATION:**  **R = ρ L / A**\n• **L** = wire length (m), **A** = cross-sectional area (m²)\n• **Resistivity ρ** (unit **Ω m**) depends ONLY on **material and temperature**\n• Cutting or reshaping a copper wire changes **R**, NEVER **ρ**!',
    { w: 710, size: 23.5, tab: 'INTRINSIC MATERIAL PROPERTY', tabCol: '#0369A1', stroke: IBPHY.sky, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Wire Stretching & Diameter Halving ('scale1')
  const scG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -178, 'WIRE SCALING TRAPS:  A = πr² = πd² / 4', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top sub-panel: Constant-Volume Stretch Animation (L -> 2L, A -> A/2, R -> 4R)
  E('rect', { x: -325, y: -146, width: 650, height: 176, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2 }, scG);
  T(scG, 0, -118, 'CONSTANT-VOLUME STRETCH (V₀ = A L = constant)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const wireRect = E('rect', { x: -130, y: -92, width: 260, height: 56, rx: 10, fill: 'rgba(245,183,49,0.45)', stroke: '#FFE45C', 'stroke-width': 3 }, scG);
  const wireLbl = T(scG, 0, -56, 'L,  A  →  R', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(scG, 0, 12, 'Stretch to 2L → area halves to A/2 → R\' = ρ(2L)/(A/2) = 4R!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom sub-panel: Diameter Scaling
  E('rect', { x: -325, y: 48, width: 650, height: 146, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2 }, scG);
  // Two circles: d vs d/2
  E('circle', { cx: -215, cy: 118, r: 44, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, scG);
  T(scG, -215, 124, 'd', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(scG, -155, 118, -95, 118, { color: '#FFE45C', width: 4, head: 12 });
  E('circle', { cx: -52, cy: 118, r: 22, fill: 'rgba(239,68,68,0.35)', stroke: '#FF6B6B', 'stroke-width': 3 }, scG);
  T(scG, -52, 124, 'd/2', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(scG, 152, 92, 'Halve diameter d → A ÷ 4', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 152, 128, 'R scales as L / d² → 4× R!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(scG, 152, 164, 'Convert mm → m BEFORE squaring!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Nichrome Wire Worked Example ('nich1' + 'nich2')
  const niG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, niG);
  T(niG, 0, -178, 'WORKED EXAMPLE — NICHROME HEATING WIRE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(niG, 0, -138, 'L = 2.5 m   ·   d = 0.40 mm   ·   ρ = 1.10 × 10⁻⁶ Ω m   ·   V = 12 V', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const nStep1 = G(niG);
  E('rect', { x: -324, y: -112, width: 648, height: 146, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, nStep1);
  T(nStep1, 0, -76, '1. Radius in metres:  r = 0.20 mm = 2.0 × 10⁻⁴ m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nStep1, 0, -38, '2. Area:  A = π(2.0 × 10⁻⁴)² = 1.257 × 10⁻⁷ m²', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(nStep1, 0, 4, '3. R = (1.10 × 10⁻⁶ × 2.5) / (1.257 × 10⁻⁷) = 21.88 ≈ 22 Ω', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nStep2 = G(niG);
  E('rect', { x: -324, y: 52, width: 648, height: 146, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, nStep2);
  T(nStep2, 0, 88, '4. Power on 12 V:  P = V²/R = 144 / 21.88 = 6.58 ≈ 6.6 W', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nStep2, 0, 130, 'Scaling check — 2× length (5.0 m) AND 2× diameter (0.80 mm):', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(nStep2, 0, 166, 'Net factor = 2 / 2² = 2 / 4 = ½   →   R₂ = 22.0 / 2 = 11 Ω!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Power & Series vs Parallel Comparison ('pow1')
  const pwG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, pwG);
  T(pwG, 0, -176, 'ELECTRICAL POWER:  P = I V = I² R = V² / R', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pwG, 0, -136, 'Energy dissipated:  E = P t = V I t   ·   Pick the CONSTANT quantity!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Left box: Series
  E('rect', { x: -328, y: -102, width: 316, height: 282, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, pwG);
  T(pwG, -170, -60, 'SERIES (Same I)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pwG, -170, -12, 'Use  P = I² R', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pwG, -170, 38, 'P ∝ R', { size: 24, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(pwG, -170, 88, 'LARGER resistor', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pwG, -170, 118, 'dissipates MORE power', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pwG, -170, 152, '(gets bigger share of V)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: Parallel
  E('rect', { x: 12, y: -102, width: 316, height: 282, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, pwG);
  T(pwG, 170, -60, 'PARALLEL (Same V)', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pwG, 170, -12, 'Use  P = V² / R', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pwG, 170, 38, 'P ∝ 1 / R', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pwG, 170, 88, 'SMALLER resistor', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pwG, 170, 118, 'dissipates MORE power', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pwG, 170, 152, '(draws bigger share of I)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. National Power Grid Real-World Panel ('grid1')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, grG);
  T(grG, 0, -168, 'HIGH-VOLTAGE POWER GRIDS — SLASHING I²R LOSS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Generator -> Step-up -> High-V transmission line -> City
  E('rect', { x: -318, y: -96, width: 132, height: 90, rx: 12, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 2.5 }, grG);
  T(grG, -252, -58, 'STATION', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(grG, -252, -30, 'Fixed P=VI', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C' });

  const gridWire = wire(grG, [[-186, -52], [186, -52]], { color: '#38BDF8', width: 5, dot: 5, dotColor: '#FFE45C', spacing: 52 });
  T(grG, 0, -82, 'Step V up 10×  →  Current I drops 10×', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(grG, 0, -14, 'R_cable (long transmission wires)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 186, y: -96, width: 132, height: 90, rx: 12, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 2.5 }, grG);
  T(grG, 252, -58, 'CITY GRID', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(grG, 252, -30, 'Step down', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B' });

  // 100x callout box
  E('rect', { x: -318, y: 30, width: 636, height: 146, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, grG);
  T(grG, 0, 74, 'Cable Joule heating:   P_loss = I² R_cable', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(grG, 0, 118, 'I ÷ 10   →   (I / 10)² = I² / 100', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(grG, 0, 154, '10× higher transmission voltage cuts cable heat loss by 100×!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('scale1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('nich1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pow1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('grid1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cRho, at('rho1') + 0.05, end('rho1') + 0.2, 780, 375);
  d.pop(scG, at('scale1') + 0.05, end('scale1') + 0.25, 780, 385);
  d.pop(niG, at('nich1') + 0.05, end('nich2') + 0.25, 780, 385);
  d.pop(pwG, at('pow1') + 0.05, end('pow1') + 0.25, 780, 380);
  d.pop(grG, at('grid1') + 0.05, end('grid1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('scale1') && t <= end('scale1') + 0.3) {
      const f = clamp((t - at('scale1') - 1.0) / Math.max(2, end('scale1') - at('scale1') - 1.8));
      const p = ease(f);
      const w = lerp(240, 480, p);
      const h = lerp(56, 28, p);
      attr(wireRect, 'x', -w / 2);
      attr(wireRect, 'y', -64 - h / 2);
      attr(wireRect, 'width', w);
      attr(wireRect, 'height', h);
      setText(wireLbl, p < 0.5 ? 'L,  A   →   R' : '2L,  A/2   →   4R!');
    }
    if (t >= at('nich1') && t <= end('nich2') + 0.3) {
      op(nStep1, P(t, at('nich1') + 0.05, 0.45, easeOut));
      op(nStep2, P(t, at('nich2') + 0.05, 0.45, easeOut));
    }
    if (t >= at('grid1')) {
      gridWire.upd(t - at('grid1'), 38);
    }
  };
});
