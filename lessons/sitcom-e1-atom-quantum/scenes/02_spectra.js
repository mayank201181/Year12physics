/* Scene 2: E.1 [SL] Discrete Energy Levels, Photons & Line Spectra.
   Negative Bound Energy Levels ('lev1'),
   SHOWPIECE Live Animated Hydrogen Energy-Level Ladder with Photon Emission/Absorption ('phot1'),
   Emission vs Absorption Spectra Strip + JWST/Sodium/Cs-133 ('spec1'),
   Isotropic 4pi Re-Emission Diagram ('iso1'),
   Lazy Bears Purr Hydrogen Series Card ('ser1'),
   Balmer H-alpha Worked Example 658/656 nm ('balm1'),
   and Animated n=4 Pair-Counting 6-Line Cascade ('cnt1'). */
scene('spectra', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. SHOWPIECE: Hydrogen Energy-Level Ladder ('lev1' + 'phot1')
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -186, 'E.1 [SL] DISCRETE HYDROGEN ENERGY LEVELS & PHOTONS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Energy level horizontal lines (left x=-270 to x=+135)
  const lvls = [
    { n: 'n = ∞', e: '0.00 eV (free)', y: -134, dash: true, col: '#94A3B8' },
    { n: 'n = 4', e: '−0.85 eV', y: -96, col: '#E2E8F0' },
    { n: 'n = 3', e: '−1.51 eV', y: -54, col: '#E2E8F0' },
    { n: 'n = 2', e: '−3.40 eV', y: 12, col: '#E2E8F0' },
    { n: 'n = 1', e: '−13.6 eV (ground)', y: 118, col: '#FFE45C', sw: 3.5 },
  ];
  lvls.forEach(L => {
    E('line', {
      x1: -255, y1: L.y, x2: 95, y2: L.y, stroke: L.col,
      'stroke-width': L.sw || 2.5, 'stroke-dasharray': L.dash ? '6 5' : null,
    }, ladG);
    T(ladG, -265, L.y + 6, L.n, { size: 16.5, weight: 800, anchor: 'end', fill: L.col });
    T(ladG, 108, L.y + 6, L.e, { size: 15.5, weight: 700, anchor: 'start', fill: L.col, font: FB });
  });

  // Transitions group (lights up during 'phot1')
  const transG = G(ladG);
  // Upward absorption arrow n=1 -> n=2 (green)
  arrow(transG, -236, 114, -236, 17, { color: '#56D69B', width: 4, head: 12 });
  T(transG, -224, 62, 'Absorb\n10.2 eV', { size: 13.5, weight: 800, anchor: 'start', fill: '#56D69B' });
  // Lyman UV n=2 -> n=1 (violet)
  arrow(transG, -135, 16, -135, 113, { color: '#A78BFA', width: 4, head: 12 });
  T(transG, -125, 62, 'Lyman UV\n122 nm', { size: 13.5, weight: 800, anchor: 'start', fill: '#C4B5FD' });
  // Balmer red n=3 -> n=2
  arrow(transG, -28, -50, -28, 7, { color: '#FF6B6B', width: 4, head: 12 });
  T(transG, -28, -62, '656 nm', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Balmer cyan n=4 -> n=2
  arrow(transG, 52, -92, 52, 7, { color: '#38BDF8', width: 4, head: 12 });
  T(transG, 52, -104, '486 nm', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Animated emitted photon wave packet flying right from Balmer drop
  const photPkt = G(transG);
  E('path', { d: 'M0,0 Q8,-10 16,0 T32,0 T48,0 T64,0', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, photPkt);
  E('polygon', { points: '72,0 60,-6 60,6', fill: '#FF6B6B' }, photPkt);
  T(photPkt, 32, -14, 'hf', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom formula & conversion strip
  E('rect', { x: -330, y: 144, width: 660, height: 68, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, ladG);
  T(ladG, 0, 174, 'ΔE = E_i − E_f = hf = hc/λ    (all-or-nothing photon match!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ladG, 0, 200, 'h = 6.63 × 10⁻³⁴ J s  ·  c = 3.00 × 10⁸ m s⁻¹  ·  1 eV = 1.60 × 10⁻¹⁹ J', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Emission vs Absorption Line Spectra Strip ('spec1')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, specG);
  T(specG, 0, -176, 'EMISSION VS ABSORPTION — ATOMIC FINGERPRINTS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Emission bar (dark background + sharp coloured lines at identical x positions)
  T(specG, -318, -124, 'EMISSION (hot low-pressure gas): bright lines on dark background', { size: 16.5, weight: 800, fill: '#BAE6FD' });
  E('rect', { x: -318, y: -112, width: 636, height: 68, rx: 8, fill: '#020617', stroke: '#475569', 'stroke-width': 2.5 }, specG);
  const specLines = [
    { x: -245, col: '#8B5CF6', nm: '410' },
    { x: -200, col: '#3B82F6', nm: '434' },
    { x: -103, col: '#06B6D4', nm: '486' },
    { x: 215, col: '#EF4444', nm: '656 nm' },
  ];
  specLines.forEach(s => {
    E('line', { x1: s.x, y1: -108, x2: s.x, y2: -48, stroke: s.col, 'stroke-width': 6 }, specG);
    E('line', { x1: s.x, y1: -44, x2: s.x, y2: 14, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, specG);
  });

  // Absorption bar (continuous rainbow gradient + dark gaps at EXACT same x!)
  T(specG, -318, 2, 'ABSORPTION (white light through cool gas): dark lines at IDENTICAL λ', { size: 16.5, weight: 800, fill: '#FFE45C' });
  const rId = 'e1Rainbow';
  const rGrad = E('linearGradient', { id: rId, x1: 0, y1: 0, x2: 1, y2: 0 }, defs());
  [['0', '#6D28D9'], ['0.14', '#6D28D9'], ['0.26', '#2563EB'], ['0.34', '#06B6D4'], ['0.47', '#22C55E'], ['0.61', '#EAB308'], ['0.72', '#EA580C'], ['0.80', '#DC2626'], ['1', '#B91C1C']].forEach(([o, c]) => {
    E('stop', { offset: o, 'stop-color': c }, rGrad);
  });
  E('rect', { x: -318, y: 14, width: 636, height: 68, rx: 8, fill: `url(#${rId})`, stroke: '#475569', 'stroke-width': 2.5 }, specG);
  specLines.forEach(s => {
    E('line', { x1: s.x, y1: 16, x2: s.x, y2: 80, stroke: '#020617', 'stroke-width': 6.5 }, specG);
    T(specG, s.x, 104, s.nm, { size: 14.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  });

  // Real-world footer
  E('rect', { x: -318, y: 124, width: 636, height: 74, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2 }, specG);
  T(specG, 0, 154, 'JWST stellar spectroscopy  ·  589 nm yellow sodium lamps', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(specG, 0, 180, 'Cs-133 atomic clocks (9,192,631,770 Hz defines the SI second!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Isotropic 4pi Re-Emission Diagram ('iso1')
  const isoG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, isoG);
  T(isoG, 0, -165, 'PAPER 2 TRAP — WHY ARE ABSORPTION LINES DARK?', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // White beam from left hitting cool gas cloud -> telescope on right
  arrow(isoG, -315, -18, -110, -18, { color: '#FFE45C', width: 6, head: 15 });
  T(isoG, -225, -40, 'White light beam', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Cool gas cloud
  E('circle', { cx: -30, cy: -18, r: 66, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, isoG);
  T(isoG, -30, -12, 'Cool Gas', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 8 isotropic re-emission arrows radiating in all 4pi directions
  const isoRays = [];
  for (let i = 0; i < 8; i++) {
    const ang = i * TAU / 8 + 0.35;
    const l = arrow(isoG, -30 + Math.cos(ang) * 70, -18 + Math.sin(ang) * 70, -30 + Math.cos(ang) * 126, -18 + Math.sin(ang) * 126, { color: '#FF6B6B', width: 3.5, head: 10 });
    isoRays.push(l);
  }
  // Weakened forward beam to telescope
  arrow(isoG, 108, -18, 260, -18, { color: '#94A3B8', width: 3, head: 11 });
  E('rect', { x: 266, y: -42, width: 58, height: 48, rx: 8, fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, isoG);
  T(isoG, 295, -12, 'Eye', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(isoG, 184, -36, 'Dark gap at λ!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -318, y: 112, width: 636, height: 76, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, isoG);
  T(isoG, 0, 144, 'Atoms DO re-emit those exact photons — NOT trapped forever!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(isoG, 0, 172, 'Re-emission scatters ISOTROPICALLY in all 4π steradians, dimming our line of sight.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Lazy Bears Purr Series Mnemonic ('ser1')
  const serS = ibphySteps(d.fg, 'HYDROGEN SERIES — "LAZY BEARS PURR"', [
    ['LYMAN', 'To **n = 1** → **UV** (largest ΔE, shortest λ)'],
    ['BALMER', 'To **n = 2** → **Visible** (656 nm, 486 nm)'],
    ['PASCHEN', 'To **n = 3** → **IR** (smallest ΔE, longest λ)'],
    ['INVERSE', '**E = hc/λ** ⇒ Bigger ΔE = **SHORTER λ**!'],
  ], { w: 710, stroke: IBPHY.gold });

  // 5. Balmer Worked Example ('balm1')
  const balmG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, balmG);
  T(balmG, 0, -176, 'WORKED EXAMPLE — BALMER RED LINE (n = 3 → n = 2)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bRows = [
    ['STEP 1 · GAP', 'ΔE = E₃ − E₂ = −1.51 − (−3.40) = **1.89 eV**', '#38BDF8'],
    ['STEP 2 · eV→J', 'ΔE = 1.89 × 1.60 × 10⁻¹⁹ = **3.024 × 10⁻¹⁹ J**', '#56D69B'],
    ['STEP 3 · hc/ΔE', 'λ = (6.63×10⁻³⁴ × 3.00×10⁸) / (3.024×10⁻¹⁹)', '#FFE45C'],
    ['ANSWER', 'λ = **6.58 × 10⁻⁷ m = 658 nm** (656 nm precise, red H-α!)', '#FCA5A5'],
  ];
  const bEls = bRows.map(([tag, txt, col], i) => {
    const r = G(balmG), y = -115 + i * 82;
    E('rect', { x: -322, y: y - 28, width: 644, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, y + 10, tag, { size: 16, weight: 800, fill: col });
    T(r, -148, y + 10, txt, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 6. Counting Spectral Lines n=4 -> 6 lines ('cnt1')
  const cntG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -176, 'COUNTING DISTINCT EMISSION LINES — N(N − 1) / 2', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cy = { 4: -112, 3: -68, 2: 2, 1: 102 };
  [4, 3, 2, 1].forEach(n => {
    E('line', { x1: -280, y1: cy[n], x2: 195, y2: cy[n], stroke: n === 1 ? '#FFE45C' : '#CBD5E1', 'stroke-width': n === 1 ? 3 : 2.2 }, cntG);
    T(cntG, -290, cy[n] + 6, 'n = ' + n, { size: 16.5, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  });
  const pairs = [
    [4, 3, -235, '#FF6B6B', '4→3'],
    [4, 2, -160, '#38BDF8', '4→2'],
    [4, 1, -85, '#A78BFA', '4→1'],
    [3, 2, -5, '#F59E0B', '3→2'],
    [3, 1, 70, '#C084FC', '3→1'],
    [2, 1, 145, '#818CF8', '2→1'],
  ];
  const pArrows = pairs.map(([hi, lo, x, col, lbl]) => {
    const g = G(cntG);
    arrow(g, x, cy[hi] + 4, x, cy[lo] - 4, { color: col, width: 4.5, head: 12 });
    T(g, x, cy[hi] - 10, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    return g;
  });
  const longPill = chip(cntG, 'Longest λ = smallest ΔE (4 → 3)!', { size: 14.5, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFE45C' });
  tr(longPill, 198, -142);

  E('rect', { x: -322, y: 126, width: 644, height: 70, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cntG);
  T(cntG, 0, 158, 'N = 4 levels  ⇒  4 × 3 / 2 = 6 distinct emission lines!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cntG, 0, 184, 'Energy levels converge upward → top adjacent jump gives longest λ.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('phot1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('spec1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('iso1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ser1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('balm1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('cnt1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ladG, at('lev1') + 0.05, end('phot1') + 0.25, 780, 385);
  d.pop(specG, at('spec1') + 0.05, end('spec1') + 0.25, 780, 385);
  d.pop(isoG, at('iso1') + 0.05, end('iso1') + 0.25, 785, 380);
  d.pop(serS, at('ser1') + 0.05, end('ser1') + 0.25, 780, 385);
  d.pop(balmG, at('balm1') + 0.05, end('balm1') + 0.25, 780, 385);
  d.pop(cntG, at('cnt1') + 0.05, end('cnt1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('lev1') && t <= end('phot1') + 0.3) {
      const onP = t >= at('phot1') - 0.05;
      op(transG, onP ? P(t, at('phot1'), 0.45, easeOut) : 0);
      if (onP) {
        const fp = ((t - at('phot1')) * 0.7) % 1;
        tr(photPkt, lerp(-12, 230, fp), -22);
        op(photPkt, Math.sin(fp * Math.PI));
      }
    }
    if (t >= at('iso1') && t <= end('iso1') + 0.3) {
      const f = clamp((t - at('iso1') - 0.3) / 1.4);
      isoRays.forEach((r, i) => r.set(clamp(f * 1.4 - i * 0.05)));
    }
    if (t >= at('ser1') && t <= end('ser1') + 0.3) {
      const f = clamp((t - at('ser1')) / Math.max(1.5, end('ser1') - at('ser1') - 0.5));
      serS.step(1 + f * 3.6);
    }
    if (t >= at('balm1') && t <= end('balm1') + 0.3) {
      const f = clamp((t - at('balm1')) / Math.max(1.5, end('balm1') - at('balm1') - 0.5));
      bEls.forEach((el, i) => op(el, clamp((f * 4.2) - i * 0.85)));
    }
    if (t >= at('cnt1')) {
      const f = clamp((t - at('cnt1')) / Math.max(1.5, end('cnt1') - at('cnt1') - 0.5));
      pArrows.forEach((el, i) => op(el, clamp((f * 7) - i * 0.8)));
      op(longPill, P(t, at('cnt1') + 2.2, 0.35, pop));
    }
  };
});
