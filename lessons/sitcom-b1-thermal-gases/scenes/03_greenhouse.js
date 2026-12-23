/* Scene 3: B.2 Albedo, emissivity, radiative equilibrium & the greenhouse effect.
   Disc πR² vs Sphere 4πR² (S/4 = 340, (1-α)S/4 = 238), Airless 255 K vs Real 288 K + Emissivity e,
   SHOWPIECE Animated Earth Radiative Energy Balance Sankey Diagram (340 W m⁻² budget),
   Animated CO₂ Dipole Resonance vs Symmetric N₂/O₂, 4-Mark IB Paper 2 Checklist,
   Glass Roof / Ozone Myth Buster, and Animated Positive Ice-Albedo Feedback Loop + Venus. */
scene('greenhouse', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('stage', ibphyStageBg(d.bg));
  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Disc vs Sphere 1/4 Geometry & Albedo ('geom1')
  const gmG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, gmG);
  T(gmG, 0, -178, 'SOLAR CONSTANT S = 1360 W m⁻²  &  ALBEDO α', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Incoming parallel sunbeams hitting circular disc vs full sphere
  for (let i = -2; i <= 2; i++) arrow(gmG, -320, -60 + i * 24, -225, -60 + i * 24, { color: '#F5B731', width: 3.5, head: 10 });
  E('ellipse', { cx: -195, cy: -60, rx: 14, ry: 58, fill: 'rgba(245,183,49,0.28)', stroke: '#FFE45C', 'stroke-width': 3 }, gmG);
  T(gmG, -195, 22, 'Intercept disc', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gmG, -195, 44, 'π R²', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(gmG, -108, -54, '÷', { size: 34, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('circle', { cx: -18, cy: -60, r: 58, fill: ball('#2563EB', '#0F172A'), stroke: '#38BDF8', 'stroke-width': 3 }, gmG);
  E('ellipse', { cx: -18, cy: -60, rx: 58, ry: 18, fill: 'none', stroke: '#7DD3FC', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, gmG);
  T(gmG, -18, 22, 'Radiating sphere', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gmG, -18, 44, '4π R²', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Result box on right
  E('rect', { x: 56, y: -125, width: 276, height: 170, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, gmG);
  T(gmG, 194, -92, 'GEOMETRIC FACTOR ¼', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(gmG, 194, -58, 'S / 4 = 1360 / 4 = 340 W m⁻²', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gmG, 194, -24, 'α = P_scattered / P_incident', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(gmG, 194, 12, 'I_abs = (1−α)S/4 = 238 W m⁻²', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom Albedo Scale bar
  E('rect', { x: -320, y: 78, width: 640, height: 118, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, gmG);
  T(gmG, 0, 108, 'SURFACE ALBEDO α  (REFLECTED FRACTION — ABSORBED = 1 − α)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [[-240, 'Ocean', '0.06', '#1D4ED8'], [-120, 'Forest', '0.15', '#15803D'], [0, 'Earth avg', '0.30', '#38BDF8'], [120, 'Clouds', '0.50', '#94A3B8'], [240, 'Snow', '0.85', '#F8FAFC']].forEach(([x, name, val, col]) => {
    E('rect', { x: x - 48, y: 122, width: 96, height: 56, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2.5 }, gmG);
    T(gmG, x, 146, name, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(gmG, x, 169, 'α ≈ ' + val, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });

  // 2. Emissivity & Airless Earth 255 K vs Real 288 K ('eq1')
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -174, 'EMISSIVITY e  &  RADIATIVE EQUILIBRIUM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -140, width: 644, height: 84, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, eqG);
  T(eqG, 0, -104, 'e = I_emitted / (σ T⁴)    (0 ≤ e ≤ 1;  black body e = 1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(eqG, 0, -72, 'Example (290 K patch):  λ_max = 10.0 μm · e = 321 / 401 = 0.80', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Left: Airless Earth (255 K) vs Right: Real Earth (288 K)
  E('rect', { x: -322, y: -36, width: 310, height: 222, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, eqG);
  T(eqG, -167, -2, 'AIRLESS EARTH (e = 1)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(eqG, -167, 32, 'σ T⁴ = (1 − 0.30)S / 4 = 238', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(eqG, -167, 66, 'T⁴ = 238 / (5.67×10⁻⁸)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(eqG, -167, 108, 'T = 255 K  (−18 °C)', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(eqG, -167, 148, 'Frozen snowball planet!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 12, y: -36, width: 310, height: 222, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, eqG);
  T(eqG, 167, -2, 'REAL EARTH (WITH GHG)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqG, 167, 36, 'Natural greenhouse effect', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(eqG, 167, 68, 'adds +33 K of warming!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqG, 167, 110, 'T = 288 K  (+15 °C)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqG, 167, 148, 'Liquid oceans & life ✓', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });

  // 3. SHOWPIECE: Animated Earth Radiative Energy Balance Sankey Diagram ('sankey1')
  const skG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, skG);
  T(skG, 0, -188, 'SIMPLIFIED EARTH ENERGY BALANCE (W m⁻²)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Atmosphere band (y = -72..-6) and Earth surface (y = 112..168)
  E('rect', { x: -332, y: -72, width: 664, height: 66, rx: 12, fill: 'rgba(14,165,233,0.22)', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '7 4' }, skG);
  T(skG, -314, -44, 'ATMOSPHERE (Greenhouse Gases: H₂O, CO₂, CH₄, N₂O)', { size: 16.5, weight: 800, fill: '#7DD3FC' });
  T(skG, -314, -20, 'Transparent to visible (~0.5 μm) · Absorbs 350 IR → 198 up + 152 down', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });

  E('rect', { x: -332, y: 112, width: 664, height: 56, rx: 12, fill: 'rgba(21,128,61,0.34)', stroke: '#22C55E', 'stroke-width': 2.5 }, skG);
  T(skG, 0, 146, 'EARTH SURFACE (288 K / +15 °C)  ·  238 Solar + 152 Back-IR = 390 Out ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Energy flow arrows
  const fIn = arrow(skG, -255, -148, -255, 108, { color: '#F5B731', width: 10, head: 22 });
  T(skG, -255, -158, 'Solar S/4 = 340', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(skG, -178, 52, 'Absorbed:\n238', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 20 });

  const fRef = arrow(skG, -248, -90, -148, -148, { color: '#FBBF24', width: 6, head: 16, bend: -18 });
  T(skG, -126, -142, 'Reflected: 102', { size: 16, weight: 800, anchor: 'start', fill: '#FDE68A' });

  const fSurf = arrow(skG, -10, 110, -10, -2, { color: '#EF4444', width: 11, head: 22 });
  T(skG, -78, 52, 'Surface IR:\n390', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 20 });

  const fBack = arrow(skG, 104, -6, 104, 108, { color: '#F97316', width: 8, head: 19 });
  T(skG, 178, 52, 'Back-IR:\n152 (+33 K)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74', lh: 20 });

  const fUp = arrow(skG, 104, -74, 104, -150, { color: '#EF4444', width: 8.5, head: 20 });
  T(skG, 104, -158, 'Atm IR: 198', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const fWin = arrow(skG, 260, 110, 260, -150, { color: '#F43F5E', width: 4, head: 14 });
  T(skG, 260, -158, 'Window: 40', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Animated photon beads moving along key flows
  const bSol = E('circle', { r: 6.5, fill: '#FFF7C2', stroke: '#F59E0B', 'stroke-width': 2 }, skG);
  const bIrUp = E('circle', { r: 6.5, fill: '#FCA5A5', stroke: '#DC2626', 'stroke-width': 2 }, skG);
  const bBack = E('circle', { r: 6.5, fill: '#FDBA74', stroke: '#EA580C', 'stroke-width': 2 }, skG);
  const bSpace = E('circle', { r: 6.5, fill: '#FCA5A5', stroke: '#DC2626', 'stroke-width': 2 }, skG);

  T(skG, 0, 204, 'TOP OF ATMOSPHERE BALANCE:  340 in = 102 + 198 + 40 = 340 out ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Molecular Dipole Resonance vs N2/O2 ('mol1')
  const molG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, molG);
  T(molG, 0, -178, 'WATER MAKES CARBON NICE — MOLECULAR RESONANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top half: Active Greenhouse Gas CO2 oscillating + isotropic re-emission
  E('rect', { x: -324, y: -146, width: 648, height: 170, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, molG);
  T(molG, -304, -116, 'GREENHOUSE GASES: H₂O · CH₄ · CO₂ · N₂O  (IR ACTIVE ✓)', { size: 18, weight: 800, fill: '#56D69B' });
  const irIn = sineWave(molG, { w: 135, amp: 14, wl: 34, color: '#EF4444', width: 4 }); tr(irIn, -306, -54);
  T(molG, -240, -16, '10 μm IR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Vibrating CO2 molecule centered at (-75, -54)
  const co2C = E('circle', { cx: -75, cy: -54, r: 16, fill: ball('#94A3B8', '#475569') }, molG);
  const co2L = E('circle', { cx: -115, cy: -54, r: 14, fill: ball('#EF4444', '#991B1B') }, molG);
  const co2R = E('circle', { cx: -35, cy: -54, r: 14, fill: ball('#EF4444', '#991B1B') }, molG);
  T(molG, -75, -14, 'Dipole oscillates!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Isotropic re-emission arrows radiating from CO2
  const isoPts = [[55, -118], [95, -54], [55, 8], [-15, -118], [-15, 8]];
  const isoArrs = isoPts.map(([tx, ty]) => arrow(molG, 20, -54, tx, ty, { color: '#F97316', width: 3.5, head: 11 }));
  T(molG, 205, -72, 'Re-emitted in\nALL directions\n(including DOWN!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74', lh: 23 });

  // Bottom half: N2 / O2 transparent
  E('rect', { x: -324, y: 42, width: 648, height: 152, rx: 16, fill: 'rgba(148,163,184,0.10)', stroke: '#94A3B8', 'stroke-width': 2.5 }, molG);
  T(molG, -304, 74, 'N₂ & O₂ (99% OF DRY AIR — NOT GREENHOUSE GASES ✗)', { size: 18, weight: 800, fill: '#CBD5E1' });
  const n2A = E('circle', { cx: -150, cy: 132, r: 15, fill: ball('#38BDF8', '#1D4ED8') }, molG);
  const n2B = E('circle', { cx: -110, cy: 132, r: 15, fill: ball('#38BDF8', '#1D4ED8') }, molG);
  T(molG, -130, 174, 'Symmetric diatomic', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(molG, 115, 118, 'Zero dipole change (Δp_e = 0)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(molG, 115, 152, '→ Cannot resonantly absorb IR photons!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. 4-Mark IB Paper 2 Checklist ('paper2')
  const p2Steps = ibphySteps(d.fg, 'IB PAPER 2 — 4-MARK GREENHOUSE EXPLANATION', [
    ['MARK 1', '**Short-wave visible** (~0.5 μm) warms Earth'],
    ['MARK 2', 'Surface emits **long-wave IR** (~10 μm)'],
    ['MARK 3', 'GHG absorb IR via **vibrational resonance**'],
    ['MARK 4', 'Re-emit IR **in all directions** (back down!)'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 6. Myth Buster Confessional ('myth1')
  const cMyth = ibphyCard(d.fg,
    '**BUST TWO CLASSIC GREENHOUSE MYTHS:**\n✗ NOT a physical glass roof stopping convection!\n✗ NOT the stratospheric **ozone hole** (ozone blocks UV; greenhouse gases absorb tropospheric IR!)',
    { w: 700, size: 23.5, tab: 'MISCONCEPTION BUSTER', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  // 7. Ice-Albedo Positive Feedback Loop + Venus ('fb1')
  const fbG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, fbG);
  T(fbG, 0, -174, 'ENHANCED GREENHOUSE & ICE-ALBEDO FEEDBACK', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4-node cycle on the left
  const nodes = [
    [-120, -106, 'Global T ↑', '#EF4444', 148, 48, 6],
    [16, 0, 'Snowy ice melts\n(α: 0.85→0.06)', '#38BDF8', 152, 62, -6],
    [-120, 106, 'Lower global α', '#F5B731', 156, 48, 6],
    [-256, 0, 'More\n(1 − α)S / 4', '#F97316', 148, 62, -6],
  ];
  nodes.forEach(([x, y, txt, col, nw, nh, ty]) => {
    E('rect', { x: x - nw / 2, y: y - nh / 2, width: nw, height: nh, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, fbG);
    T(fbG, x, y + ty, txt, { size: 15, weight: 800, anchor: 'middle', fill: col, lh: 19 });
  });
  arrow(fbG, -48, -82, 4, -36, { color: '#FFE45C', width: 4, head: 12 });
  arrow(fbG, 4, 36, -48, 82, { color: '#FFE45C', width: 4, head: 12 });
  arrow(fbG, -192, 82, -242, 36, { color: '#FFE45C', width: 4, head: 12 });
  arrow(fbG, -242, -36, -192, -82, { color: '#FFE45C', width: 4, head: 12 });
  T(fbG, -120, -4, 'POSITIVE\nFEEDBACK', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', lh: 20 });

  // Right Venus box
  E('rect', { x: 126, y: -125, width: 202, height: 265, rx: 16, fill: 'rgba(249,115,22,0.16)', stroke: '#F97316', 'stroke-width': 2.5 }, fbG);
  E('circle', { cx: 227, cy: -62, r: 34, fill: ball('#F59E0B', '#B45309') }, fbG);
  T(fbG, 227, -8, 'VENUS EXTREME', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fbG, 227, 22, 'Bright clouds:\nα ≈ 0.77', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });
  T(fbG, 227, 72, '96% CO₂ runaway\ngreenhouse!', { size: 16, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB, lh: 21 });
  T(fbG, 227, 122, 'T = 735 K!', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(fbG, 0, 186, 'Fossil fuels raise CO₂ & CH₄ → radiative imbalance → higher equilibrium T', { size: 16.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('eq1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sankey1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mol1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('paper2') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('myth1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('fb1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } });

  d.pop(gmG, at('geom1') + 0.05, end('geom1') + 0.2, 780, 385);
  d.pop(eqG, at('eq1') + 0.05, end('eq1') + 0.2, 780, 380);
  d.pop(skG, at('sankey1') + 0.05, end('sankey1') + 0.25, 780, 385);
  d.pop(molG, at('mol1') + 0.05, end('mol1') + 0.2, 780, 385);
  d.pop(p2Steps, at('paper2') + 0.05, end('paper2') + 0.2, 780, 385);
  d.pop(cMyth, at('myth1') + 0.05, end('myth1') + 0.2, 785, 375);
  d.pop(fbG, at('fb1') + 0.05, end('fb1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sankey1') && t <= end('sankey1') + 0.3) {
      const f = clamp((t - at('sankey1')) / Math.max(1, end('sankey1') - at('sankey1')));
      fIn.set(clamp(f * 4));
      fRef.set(clamp((f - 0.12) * 4));
      fSurf.set(clamp((f - 0.28) * 4));
      fWin.set(clamp((f - 0.42) * 4));
      fUp.set(clamp((f - 0.52) * 4));
      fBack.set(clamp((f - 0.62) * 4));
      const cyc = (t * 0.7) % 1;
      attr(bSol, 'cx', -255); attr(bSol, 'cy', lerp(-145, 100, cyc));
      attr(bIrUp, 'cx', -10); attr(bIrUp, 'cy', lerp(104, -4, cyc));
      attr(bBack, 'cx', 104); attr(bBack, 'cy', lerp(-6, 102, cyc));
      attr(bSpace, 'cx', 104); attr(bSpace, 'cy', lerp(-74, -148, cyc));
    }
    if (t >= at('mol1') && t <= end('mol1') + 0.3) {
      irIn.set({ phase: (t * 1.1) % 1 });
      const vib = Math.sin(t * 12) * 9;
      attr(co2C, 'cx', -75 + vib * 0.6);
      attr(co2L, 'cx', -115 - vib * 0.8);
      attr(co2R, 'cx', -35 - vib * 0.8);
      const pulse = 0.45 + 0.55 * wave(t, 0.9);
      isoArrs.forEach(a => a.set(pulse));
      const n2v = Math.sin(t * 8) * 4;
      attr(n2A, 'cx', -150 - n2v); attr(n2B, 'cx', -110 + n2v);
    }
    if (t >= at('paper2') && t <= end('paper2') + 0.3) {
      const f = clamp((t - at('paper2')) / Math.max(1, end('paper2') - at('paper2')));
      p2Steps.step(1 + f * 4.2);
    }
  };
});
