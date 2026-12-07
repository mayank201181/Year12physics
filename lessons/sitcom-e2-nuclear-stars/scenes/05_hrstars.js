/* Scene 5: E.5 [SL] The Hertzsprung-Russell (HR) Diagram & Stellar Evolution.
   SHOWPIECE 1 Animated Hertzsprung-Russell Diagram with INVERTED Temperature Axis ('hr1' + 'size1'),
   HR Radius Ratio Worked Example R_X = 40 R_sun ('ratio1'),
   Main-Sequence Mass-Luminosity & Lifetime L ~ M^3.5, tau ~ M^-2.5 ('life1'),
   SHOWPIECE 2A Animated Low/Medium-Mass Star Track -> Red Giant -> Planetary Nebula -> White Dwarf ('low1'),
   and SHOWPIECE 2B Animated High-Mass Star Track -> Red Supergiant -> Fe-56 Collapse -> Type II Supernova -> Neutron Star / Black Hole ('high1'). */
scene('hrstars', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. SHOWPIECE 1: Animated HR Diagram ('hr1' + 'size1')
  const hrG = G(d.fg);
  E('rect', { x: -355, y: -234, width: 710, height: 468, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, hrG);
  T(hrG, 0, -196, 'HERTZSPRUNG–RUSSELL (HR) DIAGRAM · HOT LEFT ← → COOL RIGHT!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot box: x from -270 to +312 (width 582), y from -140 to +128 (height 268)
  E('rect', { x: -270, y: -140, width: 582, height: 268, fill: '#050C1B', stroke: '#94A3B8', 'stroke-width': 2 }, hrG);

  // Spectral classes O B A F G K M above top border
  [['O', -236, '#38BDF8'], ['B', -154, '#60A5FA'], ['A', -30, '#FFFFFF'], ['F', 48, '#FEF08A'], ['G', 112, '#FDE047'], ['K', 194, '#FB923C'], ['M', 274, '#FF6B6B']].forEach(([sp, sx, col]) => {
    T(hrG, sx, -148, sp, { size: 15, weight: 800, anchor: 'middle', fill: col });
  });

  // Y-axis ticks (log L / L_sun)
  [['10⁶', -126], ['10⁴', -76], ['10²', -26], ['1', 24], ['10⁻²', 74], ['10⁻⁴', 122]].forEach(([lbl, gy]) => {
    T(hrG, -278, gy + 5, lbl, { size: 13.5, weight: 700, anchor: 'end', fill: '#CBD5E1' });
  });
  T(hrG, -328, -2, 'L/L☉', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // X-axis INVERTED temperature ticks
  [['40 000', -238], ['20 000', -116], ['10 000', 8], ['5 800', 114], ['3 000', 268]].forEach(([lbl, gx]) => {
    T(hrG, gx, 148, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });
  T(hrG, 20, 174, '← HOTTER (Blue)    Surface Temperature T / K (log)    COOLER (Red) →', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Constant-radius diagonal dashed lines (100 R_sun, 1 R_sun, 0.01 R_sun)
  E('line', { x1: -158, y1: -140, x2: 312, y2: -34, stroke: '#334155', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, hrG);
  E('line', { x1: -195, y1: -48, x2: 312, y2: 68, stroke: '#334155', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, hrG);
  E('line', { x1: -270, y1: 32, x2: 175, y2: 128, stroke: '#334155', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, hrG);
  T(hrG, 265, -52, '100 R☉', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(hrG, 265, 50, '1 R☉', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(hrG, 108, 118, '0.01 R☉', { size: 12.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  // 4 Stellar Regions
  // Supergiants (very top)
  E('ellipse', { cx: 112, cy: -108, rx: 162, ry: 22, fill: 'rgba(239,68,68,0.24)', stroke: '#FF6B6B', 'stroke-width': 2 }, hrG);
  T(hrG, 112, -102, 'SUPERGIANTS (10⁴–10⁶ L☉)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Red Giants (upper-right)
  E('ellipse', { cx: 196, cy: -22, rx: 82, ry: 26, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 2 }, hrG);
  T(hrG, 196, -24, 'RED GIANTS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hrG, 196, -8, 'Cool, huge R', { size: 12, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Main Sequence diagonal band
  E('path', { d: 'M -234 -112 C -122 -74, 8 -20, 114 24 C 185 52, 236 86, 274 114', fill: 'none', stroke: 'rgba(56,189,248,0.24)', 'stroke-width': 32, 'stroke-linecap': 'round' }, hrG);
  const msPath = E('path', { d: 'M -234 -112 C -122 -74, 8 -20, 114 24 C 185 52, 236 86, 274 114', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, hrG);
  T(hrG, -46, -26, 'MAIN SEQUENCE (L ∝ M³·⁵)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // White Dwarfs (bottom-left)
  E('ellipse', { cx: -110, cy: 90, rx: 94, ry: 24, fill: 'rgba(167,139,250,0.24)', stroke: '#A78BFA', 'stroke-width': 2 }, hrG);
  T(hrG, -110, 88, 'WHITE DWARFS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(hrG, -110, 105, 'Hot, Earth-sized R', { size: 12, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Sun marker
  E('circle', { cx: 114, cy: 24, r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, hrG);
  T(hrG, 100, 44, 'Sun (G, 5800 K)', { size: 13, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Betelgeuse & Sirius B callout beacons (light up on 'size1'!)
  const betelG = G(hrG);
  E('circle', { cx: 242, cy: -108, r: 16, fill: glow('#FF6B6B') }, betelG);
  E('circle', { cx: 242, cy: -108, r: 8, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, betelG);
  T(betelG, 232, -68, 'Betelgeuse (~900 R☉)', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const siriusG = G(hrG);
  E('circle', { cx: -162, cy: 84, r: 14, fill: glow('#38BDF8') }, siriusG);
  E('circle', { cx: -162, cy: 84, r: 5, fill: '#FFFFFF', stroke: '#38BDF8', 'stroke-width': 2 }, siriusG);
  T(siriusG, -162, 54, 'Sirius B (~0.008 R☉)', { size: 13, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Mnemonic footer bar
  E('rect', { x: -332, y: 186, width: 664, height: 38, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 1.8 }, hrG);
  T(hrG, 0, 211, 'Hook: Oh Be A Fine Girl/Guy, Kiss Me (O–B–A–F–G–K–M)  ·  Larger R → upper-right!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. HR Radius Ratio Worked Example ('ratio1')
  const ratSteps = ibphySteps(d.fg, 'WORKED EXAMPLE [SL] · STELLAR RADIUS RATIO', [
    ['1. Ratio law', 'L_X / L_☉ = **(R_X / R_☉)² (T_X / T_☉)⁴**'],
    ['2. Substitute', '**100 = (R_X / R_☉)² × (½)⁴**  (T_X = ½ T_☉)'],
    ['3. Simplify', '100 = (R_X / R_☉)² / 16 ⇒ **(R_X / R_☉)² = 1600**'],
    ['4. Square root', '**R_X / R_☉ = 40** (40× the Sun\'s radius!)'],
  ], { w: 720, stroke: IBPHY.gold });

  // 3. Main-Sequence Mass-Luminosity & Lifetime ('life1')
  const lifeG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, lifeG);
  T(lifeG, 0, -176, 'MAIN SEQUENCE MASS–LUMINOSITY & STELLAR LIFETIME', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -140, width: 656, height: 92, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lifeG);
  T(lifeG, 0, -104, 'Luminosity:  L / L₀ = (M / M₀)³·⁵    ·    Fuel supply ∝ M', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lifeG, 0, -68, 'Main-sequence lifetime:   τ ∝ M / L ∝ M⁻²·⁵', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Three star comparison cards
  const starRows = [
    ['10 M☉ Blue O-Star', 'L ≈ 3200 L☉', '~300× FASTER (millions of yr)!', '#38BDF8', -12],
    ['1 M☉ Sun (G-Star)', 'L = 1 L☉', 'Steady H fusion (~10 billion yr)', '#FFE45C', 64],
    ['0.2 M☉ Red Dwarf', 'L ≈ 0.004 L☉', 'Sips H for TRILLIONS of years!', '#FF6B6B', 140],
  ];
  starRows.forEach(([nm, lum, life, col, ry]) => {
    E('rect', { x: -328, y: ry - 26, width: 656, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, lifeG);
    E('circle', { cx: -294, cy: ry + 6, r: nm.startsWith('10') ? 17 : nm.startsWith('1') ? 12 : 8, fill: col }, lifeG);
    T(lifeG, -264, ry + 12, nm, { size: 17, weight: 800, anchor: 'start', fill: col });
    T(lifeG, -84, ry + 12, lum, { size: 16, weight: 800, anchor: 'start', fill: '#FFFFFF', font: FB });
    T(lifeG, 316, ry + 12, life, { size: 15.5, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
  });

  // 4. SHOWPIECE 2A: Low/Medium-Mass Star Track (M < 8 M_sun) ('low1')
  const lowG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.good, 'stroke-width': 4 }, lowG);
  T(lowG, 0, -182, 'STELLAR FATE 1 · LOW / MEDIUM-MASS STAR (M < 8 M☉)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 animated stage stations across the panel
  const lStages = [
    ['1. Main Seq', 'Core H → He', -245, -42, 24, '#FDE047', '#EA580C'],
    ['2. Red Giant', 'He → C / O', -80, -42, 42, '#FF6B6B', '#991B1B'],
    ['3. Planetary\nNebula', 'Envelope ejected', 90, -42, 34, '#38BDF8', '#0F766E'],
    ['4. White Dwarf', 'Hot C/O core', 248, -42, 11, '#FFFFFF', '#93C5FD'],
  ];
  const lowNodes = lStages.map(([nm, sub, sx, sy, sr, c1, c2], i) => {
    const sg = G(lowG);
    if (i === 2) {
      E('circle', { cx: sx, cy: sy, r: 44, fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, opacity: 0.75 }, sg);
      E('circle', { cx: sx, cy: sy, r: 28, fill: 'none', stroke: '#56D69B', 'stroke-width': 4, opacity: 0.85 }, sg);
      E('circle', { cx: sx, cy: sy, r: 7, fill: '#FFFFFF' }, sg);
    } else {
      E('circle', { cx: sx, cy: sy, r: sr * 1.45, fill: glow(c1) }, sg);
      E('circle', { cx: sx, cy: sy, r: sr, fill: ball(c1, c2), stroke: '#FFFFFF', 'stroke-width': 1.5 }, sg);
    }
    T(sg, sx, 28, nm, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });
    T(sg, sx, 74, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return sg;
  });
  arrow(lowG, -206, -42, -134, -42, { color: '#56D69B', width: 4, head: 10 });
  arrow(lowG, -24, -42, 34, -42, { color: '#56D69B', width: 4, head: 10 });
  arrow(lowG, 146, -42, 224, -42, { color: '#56D69B', width: 4, head: 10 });

  E('rect', { x: -330, y: 102, width: 660, height: 100, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, lowG);
  T(lowG, 0, 134, 'Stabilized against gravity by ELECTRON DEGENERACY PRESSURE!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lowG, 0, 166, 'Chandrasekhar limit ≈ 1.4 M☉ (maximum mass of a White Dwarf)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lowG, 0, 192, 'No fusion left — cools slowly along bottom-left of the HR diagram!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. SHOWPIECE 2B: High-Mass Star Track (M > 8 M_sun) & Iron-56 Collapse ('high1')
  const highG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.bad, 'stroke-width': 4 }, highG);
  T(highG, 0, -188, 'STELLAR FATE 2 · HIGH-MASS STAR (M > 8 M☉) & IRON-56 COLLAPSE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Red Supergiant onion-shell core ending at Fe-56
  const ox = -215, oy = -36;
  [[78, '#EF4444'], [62, '#F97316'], [48, '#F5B731'], [34, '#38BDF8'], [20, '#94A3B8']].forEach(([r, col]) => {
    E('circle', { cx: ox, cy: oy, r, fill: col, stroke: '#0F172A', 'stroke-width': 2 }, highG);
  });
  T(highG, ox, oy + 5, '⁵⁶Fe', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(highG, ox, 66, 'Red Supergiant Shells', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(highG, ox, 86, 'He→C→Ne→O→Si→Fe-56', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Middle: Supernova flash ring!
  arrow(highG, -128, -36, -74, -36, { color: '#FFE45C', width: 4, head: 10 });
  const snRing = E('circle', { cx: -2, cy: -36, r: 58, fill: glow('#FFE45C') }, highG);
  const snStar = spark(highG, 36, { color: '#FF8A3D', seed: 5 }); tr(snStar, -2, -36);
  T(highG, -2, 66, 'TYPE II SUPERNOVA', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(highG, -2, 86, 'Forges Au, I, U!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Branch to Neutron Star OR Black Hole
  arrow(highG, 56, -54, 128, -94, { color: '#38BDF8', width: 4, head: 10 });
  arrow(highG, 56, -18, 128, 22, { color: '#A78BFA', width: 4, head: 10 });

  E('rect', { x: 134, y: -136, width: 196, height: 82, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.2 }, highG);
  T(highG, 232, -106, 'NEUTRON STAR', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(highG, 232, -82, 'Neutron degeneracy', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(highG, 232, -62, 'O–V limit ~2–3 M☉', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 134, y: -16, width: 196, height: 82, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.2 }, highG);
  T(highG, 232, 14, 'BLACK HOLE', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(highG, 232, 38, 'Remnant > O–V limit', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(highG, 232, 58, 'Complete collapse!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Iron-56 tie-back banner at bottom!
  E('rect', { x: -332, y: 112, width: 664, height: 96, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, highG);
  T(highG, 0, 146, 'WHY COLLAPSE AT IRON-56?  Past the E_B/A peak, fusing Fe is ENDOTHERMIC!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(highG, 0, 180, 'Radiation pressure vanishes in a split second → core implodes → Supernova!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('size1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ratio1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('life1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('low1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('high1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'shock' } } });

  d.pop(hrG, at('hr1') + 0.05, end('size1') + 0.25, 780, 385);
  d.pop(ratSteps, at('ratio1') + 0.05, end('ratio1') + 0.25, 780, 385);
  d.pop(lifeG, at('life1') + 0.05, end('life1') + 0.25, 785, 380);
  d.pop(lowG, at('low1') + 0.05, end('low1') + 0.25, 780, 385);
  d.pop(highG, at('high1') + 0.05, end('high1') + 0.35, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('hr1') && t <= end('size1') + 0.3) {
      const p = P(t, at('hr1') + 0.2, 1.5, easeOut);
      msPath.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      const onSize = t >= at('size1') - 0.05;
      op(betelG, onSize ? 0.55 + 0.45 * wave(t, 0.8) : 0);
      op(siriusG, onSize ? 0.55 + 0.45 * wave(t, 0.8, 0.5) : 0);
    }
    if (t >= at('ratio1') && t <= end('ratio1') + 0.3) {
      ratSteps.step(1 + 3 * P(t, at('ratio1') + 0.3, Math.max(2, (end('ratio1') - at('ratio1')) * 0.65), linear));
    }
    if (t >= at('low1') && t <= end('low1') + 0.3) {
      lowNodes.forEach((n, i) => op(n, P(t, at('low1') + i * 0.9, 0.45, easeOut)));
    }
    if (t >= at('high1')) {
      snStar.upd(t);
      op(snRing, 0.45 + 0.55 * wave(t, 0.7));
    }
  };
});
