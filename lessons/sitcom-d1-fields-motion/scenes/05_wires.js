/* Scene 5: D.3 Magnetic Force on Current-Carrying Conductors & Parallel Wires (SL).
   Current-Carrying Wire F = BIL sin θ & Microscopic Derivation ('bil1'),
   SHOWPIECE: Animated Parallel Power Cables Attract vs Repel ('par1'),
   Parallel Power-Cable Worked Example ('parEx'), and Unified Theme D Summary Grid ('sumD'). */
scene('wires', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Force on Current-Carrying Wire & Microscopic Proof ('bil1')
  const bilG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, bilG);
  T(bilG, 0, -180, 'FORCE ON A CURRENT-CARRYING WIRE:  F = B I L sin θ', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top microscopic derivation box
  E('rect', { x: -322, y: -142, width: 644, height: 152, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bilG);
  T(bilG, 0, -108, 'WHY F = B I L FOLLOWS STRAIGHT FROM F = q v B', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bilG, 0, -72, 'Wire volume AL holds  N = n A L  drifting electrons (speed v)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bilG, 0, -38, 'Total force:  F = N e v B = (n A v e) B L  =  B I L !', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bilG, 0, -8, '(since electric current  I = n A v e!  At angle θ: F = B I L sin θ)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom motor / railgun insight box
  E('rect', { x: -322, y: 28, width: 644, height: 162, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 2.5 }, bilG);
  T(bilG, 0, 62, 'THINK DEEPER: HOW DO MOTORS DO WORK IF B DOES ZERO WORK?', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bilG, 0, 96, '• Magnetic force pushes electrons sideways inside the rod (Hall voltage)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bilG, 0, 126, '• Resulting ELECTRIC force + BATTERY driving current against back-EMF', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bilG, 0, 156, '  supply 100% of the mechanical energy — static B STILL does ZERO work!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. SHOWPIECE: Animated Parallel Power Cables — Same = Attract vs Opposite = Repel ('par1')
  const parG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, parG);
  T(parG, 0, -180, 'PARALLEL CURRENTS:  F / L = μ₀ I₁ I₂ / (2πr)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Panel: Same direction -> ATTRACT
  E('rect', { x: -324, y: -140, width: 312, height: 244, rx: 14, fill: 'rgba(86,214,155,0.08)', stroke: '#56D69B', 'stroke-width': 2.5 }, parG);
  T(parG, -168, -112, 'SAME DIRECTION = FRIENDS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wA1 = wire(parG, [[-238, 60], [-238, -86]], { color: '#E2E8F0', width: 6, dotColor: '#FFE45C', spacing: 36 });
  const wA2 = wire(parG, [[-98, 60], [-98, -86]], { color: '#E2E8F0', width: 6, dotColor: '#FFE45C', spacing: 36 });
  T(parG, -264, -56, 'I₁↑', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(parG, -72, -56, 'I₂↑', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Circular B1 loop around Wire 1 crossing Wire 2 into page
  E('ellipse', { cx: -238, cy: -14, rx: 46, ry: 16, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, parG);
  // Inward attraction arrows
  E('line', { x1: -224, y1: -14, x2: -182, y2: -14, stroke: '#56D69B', 'stroke-width': 4.5 }, parG);
  E('polygon', { points: '-174,-14 -187,-21 -187,-7', fill: '#56D69B' }, parG);
  E('line', { x1: -112, y1: -14, x2: -154, y2: -14, stroke: '#56D69B', 'stroke-width': 4.5 }, parG);
  E('polygon', { points: '-162,-14 -149,-21 -149,-7', fill: '#56D69B' }, parG);
  T(parG, -168, 90, 'ATTRACT!  (Equal 3rd-law F)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right Panel: Opposite direction -> REPEL
  E('rect', { x: 12, y: -140, width: 312, height: 244, rx: 14, fill: 'rgba(240,106,138,0.08)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, parG);
  T(parG, 168, -112, 'OPPOSITE = FOES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const wR1 = wire(parG, [[106, 60], [106, -86]], { color: '#E2E8F0', width: 6, dotColor: '#FFE45C', spacing: 36 });
  const wR2 = wire(parG, [[230, -86], [230, 60]], { color: '#E2E8F0', width: 6, dotColor: '#38BDF8', spacing: 36 });
  T(parG, 80, -56, 'I₁↑', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(parG, 256, -56, 'I₂↓', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Outward repulsion arrows
  E('line', { x1: 94, y1: -14, x2: 46, y2: -14, stroke: '#FF6B6B', 'stroke-width': 4.5 }, parG);
  E('polygon', { points: '38,-14 51,-21 51,-7', fill: '#FF6B6B' }, parG);
  E('line', { x1: 242, y1: -14, x2: 290, y2: -14, stroke: '#FF6B6B', 'stroke-width': 4.5 }, parG);
  E('polygon', { points: '298,-14 285,-21 285,-7', fill: '#FF6B6B' }, parG);
  T(parG, 168, 90, 'REPEL! (Opposite to static charges!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom constants strip
  E('rect', { x: -324, y: 124, width: 648, height: 68, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, parG);
  T(parG, 0, 152, 'μ₀ = 4π × 10⁻⁷ T m A⁻¹   ⇒   μ₀ / (2π) = 2.00 × 10⁻⁷ N A⁻²', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(parG, 0, 178, 'Even if I₁ ≠ I₂, Newton 3rd law gives EQUAL forces on both cables!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Worked Example 8: Parallel Power Cables ('parEx')
  const parExG = ibphySteps(d.fg, 'POWER-CABLE EXAMPLE (0.10 m, 5 A & 8 A, L = 2.0 m)', [
    ['FORMULA', '**F/L = (μ₀/2π)·(I₁I₂/r)** (**2.00×10⁻⁷**)'],
    ['PER METRE', '**F/L = (2.00×10⁻⁷×5.0×8.0)/0.10 = 8.0×10⁻⁵**'],
    ['FORCE F', '**L = 2.0 m** → **F = 1.6 × 10⁻⁴ N**'],
    ['DIRECTION', 'Same way → **ATTRACT**: 8 A pulled toward 5 A!'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 4. Unified Theme D Summary Grid ('sumD')
  const sumG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, sumG);
  T(sumG, 0, -180, 'THEME D UNIFIED FIELD MAP  ·  SL & [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [
    { x: -224, title: 'GRAVITY (D.1)', col: '#38BDF8', lines: ['Source: Mass M', 'F = G m₁ m₂ / r²', 'g = GM / r² (in)', 'v = √(GM/r)', '[HL] V_g = −GM/r', '[HL] v_esc = √2·v_orb'] },
    { x: 0, title: 'ELECTRIC (D.2)', col: '#F06A8A', lines: ['Source: Charge q', 'F = k q₁ q₂ / r²', 'E = kQ/r² = V/d', 'Millikan: qV/d = mg', '[HL] V_e = kq / r', 'Perp path: Parabola'] },
    { x: 224, title: 'MAGNETIC (D.3)', col: '#56D69B', lines: ['Source: Moving q / I', 'F = qvB sin θ', 'r = mv/(qB) (W = 0!)', 'Selector: v = E/B', 'Wire: F = BIL sin θ', 'F/L = μ₀I₁I₂/(2πr)'] },
  ];
  cols.forEach(c => {
    E('rect', { x: c.x - 102, y: -138, width: 204, height: 266, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: c.col, 'stroke-width': 2.5 }, sumG);
    T(sumG, c.x, -104, c.title, { size: 17, weight: 800, anchor: 'middle', fill: c.col });
    c.lines.forEach((ln, idx) => T(sumG, c.x, -64 + idx * 32, ln, { size: 15, weight: 700, anchor: 'middle', fill: idx >= 4 ? '#FFE45C' : '#F8FAFC', font: FB }));
  });

  E('rect', { x: -326, y: 144, width: 652, height: 52, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, sumG);
  T(sumG, 0, 176, 'Inverse-square unity for Gravity & Electricity · Zero-work steering for B!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('par1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('parEx') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sumD') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(bilG, at('bil1') + 0.05, end('bil1') + 0.25, 780, 380);
  d.pop(parG, at('par1') + 0.05, end('par1') + 0.25, 780, 380);
  d.pop(parExG, at('parEx') + 0.05, end('parEx') + 0.25, 780, 380);
  d.pop(sumG, at('sumD') + 0.05, end('sumD') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('par1') && t <= end('par1') + 0.3) {
      wA1.upd(t, 56); wA2.upd(t, 56);
      wR1.upd(t, 56); wR2.upd(t, 56);
    }
    if (t >= at('parEx') && t <= end('parEx') + 0.3) {
      parExG.step(1 + 3.5 * clamp((t - at('parEx')) / Math.max(1, end('parEx') - at('parEx'))));
    }
  };
});
