/* Scene 4: E.2 [HL] The Photoelectric Effect & Stopping Potential.
   Animated Zinc Plate Red Laser vs Faint UV Demo ('zinc1'),
   Classical Wave vs Photon Model Showdown ('fail1'),
   Einstein Photoelectric Equation & Surface vs Deep Electrons ('ein1'),
   F for Fast / I for I-current Control Dashboard ('ctrl1'),
   SHOWPIECE Live Animated Millikan V_s vs f Graph with Parallel Metals ('mill1'),
   Paper 1 Y-Axis Graph Trap Comparison ('trap1'),
   and 250 nm UV on Zinc Worked Example ('ex1'). */
scene('photoelec', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Animated Clean Zinc Plate: Bright Red Laser (0 e-) vs Faint UV (instant e-) ('zinc1')
  const zincG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, zincG);
  T(zincG, 0, -182, 'E.2 [HL] PHOTOELECTRIC PUZZLE — CLEAN ZINC PLATE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Ultra-bright RED laser (f < f0) -> ZERO electrons
  E('rect', { x: -328, y: -146, width: 312, height: 274, rx: 14, fill: 'rgba(239,68,68,0.08)', stroke: '#EF4444', 'stroke-width': 2.5 }, zincG);
  T(zincG, -172, -116, 'BLINDING RED LASER (f < f₀)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Thick bright red beam hitting zinc slab
  E('line', { x1: -292, y1: -86, x2: -172, y2: 46, stroke: '#EF4444', 'stroke-width': 14, opacity: 0.45 }, zincG);
  E('line', { x1: -292, y1: -86, x2: -172, y2: 46, stroke: '#FCA5A5', 'stroke-width': 5 }, zincG);
  E('rect', { x: -290, y: 46, width: 236, height: 28, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, zincG);
  T(zincG, -172, 65, 'Zinc Plate (Φ = 4.30 eV)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const zCross = cross(zincG, 18, '#FF6B6B'); tr(zCross, -98, -12);
  T(zincG, -172, 108, 'WAIT AN HOUR → ZERO e⁻!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right half: Faint UV lamp (f >= f0) -> INSTANT electrons
  E('rect', { x: 16, y: -146, width: 312, height: 274, rx: 14, fill: 'rgba(139,92,246,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, zincG);
  T(zincG, 172, -116, 'FAINT UV LAMP (f ≥ f₀)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Thin violet UV rays
  E('line', { x1: 58, y1: -86, x2: 156, y2: 46, stroke: '#A78BFA', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, zincG);
  E('rect', { x: 54, y: 46, width: 236, height: 28, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, zincG);
  T(zincG, 172, 65, 'Zinc Plate (Φ = 4.30 eV)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 3 animated photoelectrons popping off immediately!
  const uvEs = [0, 1, 2].map(() => {
    const g = G(zincG);
    E('circle', { r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, g);
    T(g, 0, 4, 'e⁻', { size: 10, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return g;
  });
  T(zincG, 172, 108, 'INSTANTANEOUS e⁻ EMISSION!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -328, y: 144, width: 656, height: 58, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2 }, zincG);
  T(zincG, 0, 179, 'Classical wave theory CANNOT explain why dim UV beats blinding red!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Classical Wave vs Photon Model Showdown ('fail1')
  const failC = ibphyCompare(d.fg,
    { title: 'CLASSICAL WAVE (FAILS)', body: '• Any bright frequency should eject e⁻\n• Dim light needs a long **soaking delay**\n• Higher intensity should raise **E_(k,max)**', col: IBPHY.bad },
    { title: 'EXPERIMENT + PHOTONS', body: '• Sharp **threshold f₀** (zero if **f < f₀**)\n• **Instantaneous** emission (1 quantum hit)\n• **E_(k,max)** rises linearly with **f** only!', col: IBPHY.good },
    { w: 710 });

  // 3. Einstein 1905 Equation & Surface vs Deep Electrons ('ein1')
  const einG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, einG);
  T(einG, 0, -176, 'E.2 [HL] EINSTEIN (1905) — ONE PHOTON, ONE ELECTRON', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Big equation pill
  E('rect', { x: -315, y: -148, width: 630, height: 60, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 3 }, einG);
  T(einG, 0, -109, 'E_(k,max) = hf − Φ      (Φ = h f₀ = work function)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Metal block cross-section showing Surface e- (max speed) vs Deeper e- (loses energy in collisions)
  E('rect', { x: -315, y: 26, width: 630, height: 98, rx: 10, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, einG);
  T(einG, -295, 50, 'Metal surface', { size: 14, weight: 800, fill: '#BAE6FD' });
  // Surface electron (left)
  E('circle', { cx: -145, cy: 34, r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, einG);
  arrow(einG, -145, 20, -145, -36, { color: '#56D69B', width: 5, head: 14 });
  T(einG, -145, -52, 'Surface e⁻: E_(k,max) = hf − Φ', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Deeper electron (right) collides with lattice ions
  E('circle', { cx: 145, cy: 96, r: 9, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, einG);
  E('path', { d: 'M145,86 L125,64 L162,48 L145,28', fill: 'none', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '4 3' }, einG);
  arrow(einG, 145, 22, 145, -14, { color: '#F5B731', width: 4, head: 11 });
  T(einG, 145, -32, 'Deeper e⁻: loses energy colliding!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -315, y: 140, width: 630, height: 60, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, einG);
  T(einG, 0, 176, 'Emitted photoelectrons span a RANGE from 0 up to E_(k,max) = hf − Φ!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. F for Fast, I for I-current Control Dashboard ('ctrl1')
  const ctrlG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, ctrlG);
  T(ctrlG, 0, -172, 'MEMORY HOOK — F FOR FAST,  I FOR I-CURRENT (f ≥ f₀)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: Frequency -> Fast
  E('rect', { x: -326, y: -134, width: 312, height: 244, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, ctrlG);
  T(ctrlG, -170, -96, 'F  →  FREQUENCY ↑', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ctrlG, -170, -56, 'Bigger photon energy hf', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ctrlG, -170, -22, '⇒ HIGHER E_(k,max)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ctrlG, -170, 12, '⇒ HIGHER stopping V_s', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ctrlG, -170, 56, 'Controls HOW FAST', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(ctrlG, -170, 82, 'each surface electron leaves!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right card: Intensity -> I-current
  E('rect', { x: 14, y: -134, width: 312, height: 244, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBPHY.gold, 'stroke-width': 3 }, ctrlG);
  T(ctrlG, 170, -96, 'I  →  INTENSITY ↑', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ctrlG, 170, -56, 'More photons per second', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ctrlG, 170, -22, '⇒ HIGHER photocurrent I', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ctrlG, 170, 12, '⇒ E_(k,max) & V_s UNCHANGED!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ctrlG, 170, 56, 'Controls HOW MANY', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(ctrlG, 170, 82, 'electrons escape per second!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -326, y: 128, width: 652, height: 64, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2 }, ctrlG);
  T(ctrlG, 0, 166, 'Real world (INTERNAL photoelectric effect): solar panels & camera chips!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. SHOWPIECE: Animated Millikan Stopping-Potential V_s vs f Graph ('mill1')
  const millG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, millG);
  T(millG, 0, -186, 'E.2 [HL] MILLIKAN GRAPH — V_s = (h/e) f − Φ/e', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: x-axis (V_s = 0) at y=+38; y-axis (f = 0) at x=-220
  E('line', { x1: -220, y1: 185, x2: -220, y2: -145, stroke: '#CBD5E1', 'stroke-width': 3 }, millG);
  E('line', { x1: -236, y1: 38, x2: 145, y2: 38, stroke: '#CBD5E1', 'stroke-width': 3 }, millG);
  T(millG, -234, -135, 'V_s', { size: 18, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(millG, 152, 44, 'f', { size: 18, weight: 800, anchor: 'start', fill: '#FFE45C' });

  // Parallel lines with exact slope dy/dx = -0.85:
  // Metal 1 (Na): f0 at x=-120 (y=38) -> y-int at x=-220 is y=38+85=123; top at x=+90 is y=38-178.5=-140.5
  E('line', { x1: -220, y1: 123, x2: -120, y2: 38, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, millG);
  const naLine = E('line', { x1: -120, y1: 38, x2: 90, y2: -140.5, stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, millG);
  E('circle', { cx: -120, cy: 38, r: 5.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, millG);
  T(millG, -120, 62, 'f₀(Na)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(millG, -230, 128, '−Φ₁/e', { size: 14.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(millG, 36, -124, 'Na', { size: 16, weight: 800, fill: '#38BDF8' });

  // Metal 2 (Zn, higher work function, STRICTLY PARALLEL): f0 at x=-52 (y=38) -> y-int at x=-220 is y=38+142.8=180.8; top at x=+132 is y=38-156.4=-118.4
  E('line', { x1: -220, y1: 181, x2: -52, y2: 38, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, millG);
  const znLine = E('line', { x1: -52, y1: 38, x2: 132, y2: -118.4, stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, millG);
  E('circle', { cx: -52, cy: 38, r: 5.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, millG);
  T(millG, -46, 62, 'f₀(Zn)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(millG, -230, 186, '−Φ₂/e', { size: 14.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(millG, 118, -74, 'Zn', { size: 16, weight: 800, fill: '#56D69B' });

  // Slope triangle on Na line
  E('polyline', { points: '-40,-30 30,-30 30,-89.5', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, millG);
  T(millG, -86, -80, 'slope = h/e', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right summary panel
  E('rect', { x: 168, y: -140, width: 168, height: 326, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, millG);
  T(millG, 252, -104, 'e V_s = hf − Φ', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(millG, 252, -62, 'Gradient:', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(millG, 252, -38, 'h/e ≈ 4.14×10⁻¹⁵', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(millG, 252, -18, 'V s (UNIVERSAL!)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 184, y1: 4, x2: 320, y2: 4, stroke: '#475569', 'stroke-width': 2 }, millG);
  T(millG, 252, 34, 'x-intercept:', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(millG, 252, 58, 'f₀ = Φ / h', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('line', { x1: 184, y1: 80, x2: 320, y2: 80, stroke: '#475569', 'stroke-width': 2 }, millG);
  T(millG, 252, 110, 'y-intercept:', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(millG, 252, 134, '−Φ / e', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(millG, 252, 166, '(all metals parallel!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Paper 1 Y-Axis Graph Trap Comparison ('trap1')
  const trapC = ibphyCompare(d.fg,
    { title: 'GRAPH A:  E_(k,max) vs f', body: 'Equation: **E_(k,max) = hf − Φ**\n• Gradient = **h** (Planck\'s constant)\n• y-intercept = **−Φ**\n• x-intercept = **f₀**', col: IBPHY.sky },
    { title: 'GRAPH B:  V_s vs f', body: 'Equation: **V_s = (h/e)f − Φ/e**\n• Gradient = **h / e**\n• y-intercept = **−Φ / e**\n• x-intercept = **f₀** (SAME!)', col: IBPHY.gold },
    { w: 710 });

  // 7. Worked Example: 250 nm UV on Zinc ('ex1')
  const ex1G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, ex1G);
  T(ex1G, 0, -176, 'WORKED EXAMPLE — 250 nm UV ON ZINC (Φ = 4.30 eV)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const eRows = [
    ['1 · PHOTON', 'E = hc/λ = (1.989×10⁻²⁵)/(250 nm) = **7.956×10⁻¹⁹ J (4.97 eV)**', '#38BDF8'],
    ['2 · WORK Φ', 'Φ = 4.30 × 1.60×10⁻¹⁹ = **6.880 × 10⁻¹⁹ J**', '#A78BFA'],
    ['3 · V_s', 'E_(k,max) = **0.67 eV (1.076×10⁻¹⁹ J)**  ⇒  **V_s = 0.67 V**!', '#56D69B'],
    ['4 · v_max', 'v_max = √(2 × 1.076×10⁻¹⁹ / 9.11×10⁻³¹) = **4.86 × 10⁵ m s⁻¹**', '#FFE45C'],
  ];
  const eEls = eRows.map(([tag, txt, col], i) => {
    const r = G(ex1G), y = -114 + i * 82;
    E('rect', { x: -326, y: y - 28, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, y + 10, tag, { size: 15, weight: 800, fill: col });
    T(r, -186, y + 10, txt, { size: 15.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fail1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ein1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ctrl1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mill1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('trap1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(zincG, at('zinc1') + 0.05, end('zinc1') + 0.25, 780, 385);
  d.pop(failC, at('fail1') + 0.05, end('fail1') + 0.25, 785, 380);
  d.pop(einG, at('ein1') + 0.05, end('ein1') + 0.25, 780, 385);
  d.pop(ctrlG, at('ctrl1') + 0.05, end('ctrl1') + 0.25, 780, 385);
  d.pop(millG, at('mill1') + 0.05, end('mill1') + 0.25, 780, 385);
  d.pop(trapC, at('trap1') + 0.05, end('trap1') + 0.25, 785, 380);
  d.pop(ex1G, at('ex1') + 0.05, end('ex1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Animated UV photoelectrons popping off zinc plate
    if (t >= at('zinc1') && t <= end('zinc1') + 0.3) {
      uvEs.forEach((el, i) => {
        const f = ((t - at('zinc1')) * 0.8 + i * 0.33) % 1;
        tr(el, 150 + i * 24 + f * 58, 42 - f * 126);
        op(el, Math.sin(f * Math.PI));
      });
    }
    // Animated parallel Millikan lines drawing cleanly
    if (t >= at('mill1') && t <= end('mill1') + 0.3) {
      attr(naLine, 'stroke-dashoffset', (1 - P(t, at('mill1') + 0.3, 1.1, easeOut)).toFixed(4));
      attr(znLine, 'stroke-dashoffset', (1 - P(t, at('mill1') + 0.9, 1.1, easeOut)).toFixed(4));
    }
    // Worked example row reveal
    if (t >= at('ex1')) {
      const f = clamp((t - at('ex1')) / Math.max(1.5, end('ex1') - at('ex1') - 0.4));
      eEls.forEach((el, i) => op(el, clamp((f * 4.4) - i * 0.85)));
    }
  };
});
