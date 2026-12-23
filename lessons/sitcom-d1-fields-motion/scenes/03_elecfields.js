/* Scene 3: D.2 Coulomb's Law, Electric Field Lines, Millikan Oil-Drop & Magnetic Fields (SL).
   Proton Showdown & Coulomb's Law ('coul1'), Animated Dipole & Parallel Plates ('efld1'),
   Zero-Field Square-Root Shortcut ('zeroEx'), SHOWPIECE: Animated Millikan Oil-Drop Chamber ('mill1'),
   Millikan Worked Example ('millEx'), and 3-Panel Magnetic Fields & Right-Hand Grip Rule ('mag1'). */
scene('elecfields', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Proton Force Showdown & Coulomb's Law ('coul1')
  const coulG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, coulG);
  T(coulG, 0, -180, "COULOMB'S LAW, QUANTIZATION & NEWTON'S 3RD LAW", { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top proton ratio banner
  E('rect', { x: -322, y: -144, width: 644, height: 86, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: '#F06A8A', 'stroke-width': 2.5 }, coulG);
  T(coulG, 0, -110, 'TWO PROTONS:   F_e / F_g = k e² / (G m_p²) ≈ 1.2 × 10³⁶ !', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coulG, 0, -76, 'Gravity rules planets because + and − cancel while mass always adds!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom two columns: Coulomb formula vs Newton 3rd-law equal force demo
  E('rect', { x: -322, y: -38, width: 312, height: 158, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, coulG);
  T(coulG, -166, -4, "COULOMB'S LAW", { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(coulG, -166, 30, 'F = k q₁ q₂ / r² = q₁q₂ / (4πε₀r²)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(coulG, -166, 58, 'k = 8.99×10⁹ · e = 1.60×10⁻¹⁹ C', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(coulG, -166, 86, 'Conserved & quantized (q = ne)', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(coulG, -166, 108, 'Dielectric ε > ε₀ scales F by ε₀/ε', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 10, y: -38, width: 312, height: 158, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.5 }, coulG);
  T(coulG, 166, -4, "NEWTON'S 3RD LAW", { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Big charge +100q and tiny charge +q with equal-length outward arrows
  E('circle', { cx: 112, cy: 52, r: 22, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2 }, coulG);
  T(coulG, 112, 57, '100q', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: 220, cy: 52, r: 12, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2 }, coulG);
  T(coulG, 220, 56, '+q', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: 88, y1: 52, x2: 38, y2: 52, stroke: '#FFE45C', 'stroke-width': 4 }, coulG);
  E('polygon', { points: '32,52 44,46 44,58', fill: '#FFE45C' }, coulG);
  E('line', { x1: 234, y1: 52, x2: 284, y2: 52, stroke: '#FFE45C', 'stroke-width': 4 }, coulG);
  E('polygon', { points: '290,52 278,46 278,58', fill: '#FFE45C' }, coulG);
  T(coulG, 166, 102, 'EQUAL MAGNITUDE, OPPOSITE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -322, y: 136, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, coulG);
  T(coulG, 0, 171, 'Like charges repel; unlike attract — ALWAYS equal force on both!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Electric Dipole & Uniform Parallel Plates ('efld1')
  const efG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, efG);
  T(efG, 0, -180, 'ELECTRIC FIELD STRENGTH  E = F / q  &  E = V / d', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Dipole field (+q to -q)
  E('rect', { x: -325, y: -140, width: 316, height: 248, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 2.5 }, efG);
  T(efG, -167, -110, 'Dipole Field (+q → −q)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const dipLines = [
    'M-230,-10 L-104,-10',
    'M-234,-26 C-204,-68 -130,-68 -100,-26',
    'M-234,6 C-204,48 -130,48 -100,6',
    'M-244,-30 C-222,-96 -112,-96 -90,-30',
    'M-244,10 C-222,76 -112,76 -90,10',
  ];
  dipLines.forEach(dl => E('path', { d: dl, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.2 }, efG));
  [-10, -56, 36, -80, 60].forEach(ay => E('polygon', { points: `-160,${ay} -171,${ay - 5} -171,${ay + 5}`, fill: '#38BDF8' }, efG));
  E('circle', { cx: -248, cy: -10, r: 20, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 2 }, efG);
  T(efG, -248, -4, '+q', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -86, cy: -10, r: 20, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2 }, efG);
  T(efG, -86, -4, '−q', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(efG, -167, 94, 'Never cross · 90° to conductors', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Parallel Plates (E = V/d)
  E('rect', { x: 10, y: -140, width: 315, height: 248, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, efG);
  T(efG, 168, -110, 'Uniform Plates (E = V / d)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 38, y: -82, width: 224, height: 14, rx: 4, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 1.5 }, efG);
  T(efG, 272, -70, '+V', { size: 14, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: 38, y: 46, width: 224, height: 14, rx: 4, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 1.5 }, efG);
  T(efG, 272, 58, '0V', { size: 14, weight: 800, fill: '#93C5FD' });
  [70, 122, 178, 230].forEach(px => {
    E('line', { x1: px, y1: -68, x2: px, y2: 46, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, efG);
    E('polygon', { points: `${px},-4 ${px - 5},-15 ${px + 5},-15`, fill: '#38BDF8' }, efG);
  });
  const eTestPos = E('circle', { cx: 96, cy: -30, r: 9, fill: '#DC2626', stroke: '#FFFFFF', 'stroke-width': 2 }, efG);
  const eTestNeg = E('circle', { cx: 204, cy: 10, r: 9, fill: '#FACC15', stroke: '#0F172A', 'stroke-width': 2 }, efG);
  T(efG, 168, 92, 'N C⁻¹ ≡ V m⁻¹ · Used in inkjet printers!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -325, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, efG);
  T(efG, 0, 167, 'Direction = force on POSITIVE test charge · Negative moves OPPOSITE to E!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Worked Example: Zero-Field Point Square-Root Shortcut ('zeroEx')
  const zeroG = ibphySteps(d.fg, 'ZERO-FIELD SHORTCUT (+3 μC & +12 μC, 0.30 m APART)', [
    ['EQUATE E', '**k q₁ / x² = k q₂ / (0.30 − x)²**'],
    ['RATIO', 'Cancel **k**: **((0.30 − x)/x)² = 12/3 = 4**'],
    ['ROOT IT!', 'Square root (NO quadratic!): **(0.30−x)/x = 2**'],
    ['SOLVE x', '**0.30 − x = 2x** ⇒ **3x = 0.30** ⇒ **x = 0.10 m**!'],
  ], { w: 720, stroke: IBPHY.gold });

  // 4. SHOWPIECE: Animated Millikan Oil-Drop Chamber ('mill1')
  const milG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, milG);
  T(milG, 0, -180, "MILLIKAN'S OIL-DROP EXPERIMENT  ·  CHARGE QUANTIZATION", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left chamber: plates + suspended oil drop
  E('rect', { x: -315, y: -136, width: 324, height: 254, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, milG);
  E('rect', { x: -286, y: -110, width: 266, height: 14, rx: 3, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 1.5 }, milG);
  T(milG, -278, -118, '+V  (Upper plate)', { size: 14, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -286, y: 78, width: 266, height: 14, rx: 3, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 1.5 }, milG);
  T(milG, -278, 108, '0 V  (Lower plate)  ·  gap d', { size: 14, weight: 800, fill: '#93C5FD' });
  [-264, -226, -78, -42].forEach(px => {
    E('line', { x1: px, y1: -96, x2: px, y2: 78, stroke: '#38BDF8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, milG);
    E('polygon', { points: `${px},-2 ${px - 4.5},-13 ${px + 4.5},-13`, fill: '#38BDF8' }, milG);
  });
  T(milG, -248, -64, 'E', { size: 16, weight: 800, fill: '#38BDF8' });

  // Animated hovering droplet group
  const dropG = G(milG);
  E('circle', { r: 16, fill: ball('#FACC15', '#CA8A04'), stroke: '#FEF08A', 'stroke-width': 2.5 }, dropG);
  T(dropG, 0, 5, '−q', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Upward F_e
  E('line', { x1: 0, y1: -16, x2: 0, y2: -64, stroke: '#56D69B', 'stroke-width': 4 }, dropG);
  E('polygon', { points: '0,-72 -7,-58 7,-58', fill: '#56D69B' }, dropG);
  T(dropG, 14, -48, 'F_e = qE', { size: 14.5, weight: 800, fill: '#56D69B' });
  // Downward mg
  E('line', { x1: 0, y1: 16, x2: 0, y2: 64, stroke: '#FF6B6B', 'stroke-width': 4 }, dropG);
  E('polygon', { points: '0,72 -7,58 7,58', fill: '#FF6B6B' }, dropG);
  T(dropG, 14, 58, 'W = mg', { size: 14.5, weight: 800, fill: '#FCA5A5' });

  // Right equilibrium & quantization panel
  E('rect', { x: 28, y: -136, width: 298, height: 254, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, milG);
  T(milG, 177, -100, 'HOVER EQUILIBRIUM', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(milG, 177, -64, 'q E = m g', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(milG, 177, -30, 'q (V / d) = m g', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(milG, 177, 8, 'q = m g d / V', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 50, y1: 30, x2: 304, y2: 30, stroke: '#475569', 'stroke-width': 2 }, milG);
  T(milG, 177, 62, 'Every drop gave q = n e', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(milG, 177, 94, 'e = 1.60 × 10⁻¹⁹ C', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -325, y: 136, width: 650, height: 58, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, milG);
  T(milG, 0, 171, 'Upward force opposite to downward E proves the hovering drop is NEGATIVE!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Millikan Worked Example ('millEx')
  const milExG = ibphySteps(d.fg, 'MILLIKAN EXAMPLE (m = 3.2×10⁻¹⁵ kg, d = 1 cm, +981 V)', [
    ['SI FIELD E', '**d = 0.010 m** → **E = 9.81×10⁴ V m⁻¹** (down)'],
    ['SIGN CHECK', 'Upward **F_e** opposes **E** → **NEGATIVE** drop!'],
    ['CHARGE q', '**q = mg/E = −3.2×10⁻¹⁹ C**'],
    ['ELECTRONS', '**n = q/e = 3.2/1.60 = 2 excess electrons**!'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 6. 3-Panel Magnetic Field Patterns & Right-Hand Grip Rule ('mag1')
  const magG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, magG);
  T(magG, 0, -180, 'MAGNETIC FIELDS (B IN TESLAS) & RIGHT-HAND GRIP RULE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: Bar Magnet (closed loops!)
  E('rect', { x: -326, y: -138, width: 204, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 2 }, magG);
  T(magG, -224, -110, 'Bar Magnet', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  [['M-278,-20 C-306,-66 -142,-66 -170,-20', -54.5], ['M-278,-14 C-336,-104 -112,-104 -170,-14', -81.5], ['M-278,-8 C-306,38 -142,38 -170,-8', 26.5], ['M-278,-14 C-336,76 -112,76 -170,-14', 53.5]].forEach(([p, y]) => {
    E('path', { d: p, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2 }, magG);
    E('polygon', { points: `-215,${y} -227,${y - 5} -227,${y + 5}`, fill: '#38BDF8' }, magG);
  });
  const barM = magnet(magG, 108, 30); tr(barM, -224, -14);
  [-25, -3].forEach(y => {
    E('line', { x1: -174, y1: y, x2: -274, y2: y, stroke: '#FFFFFF', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, magG);
    E('polygon', { points: `-233,${y} -224,${y - 4} -224,${y + 4}`, fill: '#FFFFFF' }, magG);
  });
  T(magG, -224, 72, 'CLOSED LOOPS!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(magG, -224, 94, 'No monopoles!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 2: Straight Wire (concentric circles B ∝ 1/r)
  E('rect', { x: -102, y: -138, width: 204, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2 }, magG);
  T(magG, 0, -110, 'Straight Wire', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  [26, 46, 72].forEach(rr => E('circle', { cx: 0, cy: -14, r: rr, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.2 }, magG));
  E('circle', { cx: 0, cy: -14, r: 10, fill: '#FACC15', stroke: '#FFFFFF', 'stroke-width': 2 }, magG);
  E('circle', { cx: 0, cy: -14, r: 3.5, fill: '#0F172A' }, magG);
  const wireOrb = E('circle', { r: 5.5, fill: '#FFE45C' }, magG);
  T(magG, 0, 72, 'Thumb = I (out)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(magG, 0, 94, 'Fingers = B (∝ 1/r)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 3: Long Solenoid (uniform interior)
  E('rect', { x: 122, y: -138, width: 204, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2 }, magG);
  T(magG, 224, -110, 'Long Solenoid', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  for (let k = -2; k <= 2; k++) E('ellipse', { cx: 224 + k * 24, cy: -14, rx: 10, ry: 32, fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, magG);
  [-28, -14, 0].forEach(yy => {
    E('line', { x1: 150, y1: yy, x2: 298, y2: yy, stroke: '#38BDF8', 'stroke-width': 2.2 }, magG);
    E('polygon', { points: `294,${yy} 283,${yy - 4.5} 283,${yy + 4.5}`, fill: '#38BDF8' }, magG);
  });
  T(magG, 148, -48, 'S', { size: 16, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(magG, 300, -48, 'N', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(magG, 224, 72, 'Uniform inside!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(magG, 224, 94, 'Fingers = I · Thumb = N', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: 128, width: 652, height: 64, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2 }, magG);
  T(magG, 0, 167, 'Moving charges & spin create B — stationary charges NEVER feel B-force!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('efld1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('zeroEx') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('mill1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('millEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mag1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(coulG, at('coul1') + 0.05, end('coul1') + 0.25, 780, 380);
  d.pop(efG, at('efld1') + 0.05, end('efld1') + 0.25, 780, 380);
  d.pop(zeroG, at('zeroEx') + 0.05, end('zeroEx') + 0.25, 780, 380);
  d.pop(milG, at('mill1') + 0.05, end('mill1') + 0.25, 780, 380);
  d.pop(milExG, at('millEx') + 0.05, end('millEx') + 0.25, 780, 380);
  d.pop(magG, at('mag1') + 0.05, end('mag1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('efld1') && t <= end('efld1') + 0.3) {
      const p = ((t - at('efld1')) * 0.55) % 1;
      attr(eTestPos, 'cy', lerp(-54, 34, ease(p)));
      attr(eTestNeg, 'cy', lerp(34, -54, ease(p)));
    }
    if (t >= at('zeroEx') && t <= end('zeroEx') + 0.3) {
      zeroG.step(1 + 3.5 * clamp((t - at('zeroEx')) / Math.max(1, end('zeroEx') - at('zeroEx'))));
    }
    if (t >= at('mill1') && t <= end('mill1') + 0.3) {
      tr(dropG, -153, -10 + Math.sin((t - at('mill1')) * 3.5) * 4);
    }
    if (t >= at('millEx') && t <= end('millEx') + 0.3) {
      milExG.step(1 + 3.5 * clamp((t - at('millEx')) / Math.max(1, end('millEx') - at('millEx'))));
    }
    if (t >= at('mag1')) {
      const ang = -(t - at('mag1')) * 1.8;
      attr(wireOrb, 'cx', Math.cos(ang) * 46);
      attr(wireOrb, 'cy', -14 + Math.sin(ang) * 46);
    }
  };
});
