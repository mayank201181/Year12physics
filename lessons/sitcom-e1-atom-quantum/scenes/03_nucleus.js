/* Scene 3: E.1 [HL] Closest Approach, Nuclear Radius & Bohr Quantization.
   HL Transition Banner ('hltag'),
   SHOWPIECE Animated Head-on alpha Closest Approach + 5.00 MeV Gold Worked Example ('close1' + 'close2'),
   High-Energy Strong-Force Deviation Graph ('dev1'),
   Electron Diffraction Nuclear Sizing Graph ('ediff1'),
   R = R0 A^(1/3) Curve & Copper-64 Check ('rad1'),
   Animated Constant Nuclear Density Cancellation Proof ('dens1'),
   and Bohr Angular Momentum & Hydrogen Energy Levels ('bohr1'). */
scene('nucleus', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 0. HL Banner ('hltag')
  const hlCard = ibphyCard(d.fg,
    '**HIGHER LEVEL EXTENSION — E.1 & E.2 [HL]**\n• Probing a nucleus **100,000× smaller** than an atom\n• Closest approach, nuclear radius **R = R₀A¹/³**, & Bohr quantization\n• Followed by **E.2 Quantum Physics [HL]**!',
    { w: 700, size: 23, tab: 'HIGHER LEVEL [HL]', tabCol: '#7C3AED', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  // 1. SHOWPIECE: Head-on Closest Approach + 5.00 MeV Worked Example ('close1' + 'close2')
  const closeG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, closeG);
  T(closeG, 0, -186, 'E.1 [HL] DISTANCE OF CLOSEST APPROACH (HEAD-ON α)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top arena: alpha decelerating to turn point d outside gold nucleus (+Ze)
  E('rect', { x: -328, y: -152, width: 656, height: 162, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2.5 }, closeG);
  // Gold nucleus at x=+225, y=-76
  E('circle', { cx: 225, cy: -76, r: 42, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, closeG);
  E('circle', { cx: 225, cy: -76, r: 16, fill: ball('#EF4444', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2 }, closeG);
  T(closeG, 225, -71, '+Ze', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(closeG, 225, -18, 'Au (+79e, R = 6.98 fm)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Turning point marker at x=+40
  E('line', { x1: 40, y1: -124, x2: 40, y2: -28, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, closeG);
  T(closeG, 40, -130, 'Turn (E_k = 0)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Distance d bracket
  E('line', { x1: 44, y1: -36, x2: 221, y2: -36, stroke: '#56D69B', 'stroke-width': 2.5 }, closeG);
  T(closeG, 132, -44, 'd = 45.5 fm  (>> R_Au!)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Animated alpha ball
  const caBall = G(closeG);
  E('circle', { r: 13, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2 }, caBall);
  T(caBall, 0, 5, 'α', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Live Energy Conversion bar inside arena (left bottom)
  T(closeG, -304, -124, 'Kinetic E_k', { size: 13.5, weight: 800, fill: '#38BDF8' });
  const ekBar = E('rect', { x: -304, y: -116, width: 150, height: 14, rx: 7, fill: '#38BDF8' }, closeG);
  T(closeG, -304, -84, 'Electrostatic E_p', { size: 13.5, weight: 800, fill: '#F5B731' });
  const epBar = E('rect', { x: -304, y: -76, width: 10, height: 14, rx: 7, fill: '#F5B731' }, closeG);

  // Formula strip (close1)
  E('rect', { x: -328, y: 24, width: 656, height: 64, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, closeG);
  T(closeG, 0, 62, 'E_k = k(2e)(Ze) / d = 2Zke² / d    (k = 8.99 × 10⁹ N m² C⁻²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Worked Example card (fades in during 'close2')
  const cEx2 = G(closeG);
  E('rect', { x: -328, y: 102, width: 656, height: 108, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, cEx2);
  T(cEx2, 0, 132, '5.00 MeV α on Au (Z = 79):  E_k = 5.00×10⁶ × 1.60×10⁻¹⁹ = 8.00 × 10⁻¹³ J', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cEx2, 0, 162, 'd = (8.99×10⁹ × 158 × (1.60×10⁻¹⁹)²) / (8.00×10⁻¹³) = 4.55 × 10⁻¹⁴ m (45.5 fm)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cEx2, 0, 192, '45.5 fm is ~6.5× larger than R_Au = 6.98 fm  ⇒  d is an UPPER BOUND only!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Strong-Force Deviation Graph ('dev1')
  const devG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, devG);
  T(devG, 0, -176, 'E.1 [HL] DEVIATIONS FROM RUTHERFORD (~25–30 MeV α)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -245, y1: 88, x2: 288, y2: 88, stroke: '#94A3B8', 'stroke-width': 3 }, devG);
  E('line', { x1: -245, y1: 88, x2: -245, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, devG);
  T(devG, 20, 118, 'Scattering angle θ (high-energy α-particles)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(devG, -258, -24, 'Intensity', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Pure Rutherford dashed blue curve
  E('path', { d: 'M-228,-118 Q-110,-35 268,26', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, devG);
  T(devG, 180, -8, 'Pure Coulomb\n(Rutherford)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Actual strong-force curve dipping BELOW
  const sfCurve = E('path', { d: 'M-228,-118 Q-110,-35 -18,2 Q105,46 268,78', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, devG);
  T(devG, 178, 66, 'Observed (dips BELOW!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Deviation callout
  E('rect', { x: -322, y: 136, width: 644, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, devG);
  T(devG, 0, 174, 'Within ~10⁻¹⁵ m, attractive SHORT-RANGE strong nuclear force alters scattering!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Electron Diffraction Nuclear Sizing ('ediff1')
  const edG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, edG);
  T(edG, 0, -176, 'E.1 [HL] HIGH-ENERGY ELECTRON DIFFRACTION (D = 2R)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Graph axes (left side)
  E('line', { x1: -300, y1: 82, x2: 36, y2: 82, stroke: '#94A3B8', 'stroke-width': 3 }, edG);
  E('line', { x1: -300, y1: 82, x2: -300, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, edG);
  T(edG, -132, 112, 'Diffraction angle θ', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(edG, -306, -126, 'log I', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Diffraction curve with clear 1st minimum at x=-152
  const edCurve = E('path', { d: 'M-296,-108 Q-205,-72 -152,58 Q-120,-8 -74,16 Q-24,70 28,42', fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, edG);
  E('circle', { cx: -152, cy: 58, r: 6.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, edG);
  E('line', { x1: -152, y1: 58, x2: -152, y2: 82, stroke: '#FF6B6B', 'stroke-width': 2.5 }, edG);
  T(edG, -126, -34, '1st min: θ_min', { size: 15, weight: 800, anchor: 'start', fill: '#FCA5A5' });

  // Right explanation card
  E('rect', { x: 56, y: -124, width: 274, height: 224, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, edG);
  T(edG, 193, -86, 'FIRST MINIMUM:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(edG, 193, -46, 'sin θ ≈ λ / D', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 78, y1: -20, x2: 308, y2: -20, stroke: '#475569', 'stroke-width': 2 }, edG);
  T(edG, 193, 12, 'Why electrons beat α?', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(edG, 193, 42, '• Electrons are LEPTONS', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(edG, 193, 66, '  (ignore strong force!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(edG, 193, 92, '• Reach λ ~ 1 fm easily', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -322, y: 136, width: 652, height: 60, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, edG);
  T(edG, 0, 172, 'Sharpest direct measurement of nuclear diameter D = 2R!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. R = R0 A^(1/3) Curve ('rad1')
  const radG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, radG);
  T(radG, 0, -176, 'E.1 [HL] NUCLEAR RADIUS LAW — R = R₀ A¹/³', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Graph axes
  E('line', { x1: -292, y1: 72, x2: 38, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, radG);
  E('line', { x1: -292, y1: 72, x2: -292, y2: -124, stroke: '#94A3B8', 'stroke-width': 3 }, radG);
  T(radG, -126, 102, 'Nucleon number A', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(radG, -300, -132, 'R (fm)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Cube-root curve R = 1.2 * A^(1/3) from A=0..210
  let crD = '';
  for (let i = 0; i <= 40; i++) {
    const A = i * 5.25;
    const x = -292 + (A / 210) * 316;
    const R = 1.2 * Math.cbrt(A);
    const y = 72 - (R / 8.0) * 182;
    crD += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
  }
  const crPath = E('path', { d: crD, fill: 'none', stroke: '#14B8A6', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, radG);
  // Sample points: He-4 (1.9 fm), Cu-64 (4.8 fm), Au-197 (6.98 fm)
  [[4, 1.90, 'He-4', 24, 14], [64, 4.80, 'Cu-64 (4.8 fm)', 26, 22], [197, 6.98, 'Au-197 (7.0 fm)', -45, -16]].forEach(([A, R, lbl, dx, dy]) => {
    const px = -292 + (A / 210) * 316, py = 72 - (R / 8.0) * 182;
    E('circle', { cx: px, cy: py, r: 5.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, radG);
    T(radG, px + dx, py + dy, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });

  // Right formula & ratio box
  E('rect', { x: 56, y: -124, width: 274, height: 224, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 2.5 }, radG);
  T(radG, 193, -84, 'R = R₀ A¹/³', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(radG, 193, -50, 'R₀ = 1.20 × 10⁻¹⁵ m (1.20 fm)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: 76, y1: -30, x2: 310, y2: -30, stroke: '#475569', 'stroke-width': 2 }, radG);
  T(radG, 193, 2, 'Cu-64 quick check:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(radG, 193, 28, '64¹/³ = 4 → R = 4.80 fm', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(radG, 193, 62, 'RATIO SHORTCUT:', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(radG, 193, 86, 'R₂ / R₁ = (A₂ / A₁)¹/³', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: 128, width: 652, height: 68, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2 }, radG);
  T(radG, 0, 168, 'Radius grows as the CUBE ROOT of A — so volume scales linearly: V ∝ A!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Constant Nuclear Density Cancellation Proof ('dens1')
  const densG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, densG);
  T(densG, 0, -172, 'E.1 [HL] PROOF — ALL NUCLEI HAVE CONSTANT DENSITY!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -134, width: 644, height: 112, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, densG);
  T(densG, 0, -96, 'Mass:  M ≈ A · u      (u = 1.661 × 10⁻²⁷ kg)', { size: 19, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(densG, 0, -52, 'Volume:  V = (4/3)π R³ = (4/3)π R₀³ · A', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Big fraction with animated red strike cancelling A!
  E('rect', { x: -322, y: -4, width: 644, height: 118, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, densG);
  T(densG, -195, 62, 'ρ = M / V =', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(densG, -42, 34, 'A · u', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -116, y1: 52, x2: 34, y2: 52, stroke: '#FFFFFF', 'stroke-width': 3 }, densG);
  T(densG, -42, 86, '(4/3)π R₀³ · A', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cancTop = strike(densG, -68, 26, -46, '#FF6B6B');
  const cancBot = strike(densG, 18, 79, 40, '#FF6B6B');
  T(densG, 180, 48, '= 3u / (4π R₀³)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(densG, 180, 86, '≈ 2.3 × 10¹⁷ kg m⁻³', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: 130, width: 644, height: 64, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, densG);
  T(densG, 0, 168, 'A cancels completely → Neutron-star density! Bigger A is NOT denser!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Bohr Model & Quantized Angular Momentum ('bohr1')
  const bohrG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, bohrG);
  T(bohrG, 0, -176, 'E.1 [HL] BOHR MODEL (1913) — QUANTIZED ORBITS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: concentric quantized radii r_n proportional to n^2 (n=1, n=2)
  const bcx = -190, bcy = -12;
  E('circle', { cx: bcx, cy: bcy, r: 30, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, bohrG);
  E('circle', { cx: bcx, cy: bcy, r: 100, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, bohrG);
  E('circle', { cx: bcx, cy: bcy, r: 10, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 1.5 }, bohrG);
  T(bohrG, bcx, bcy - 36, 'n = 1', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bohrG, bcx, bcy - 108, 'n = 2  (r₂ = 4 r₁)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const bohrE = E('circle', { r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, bohrG);
  T(bohrG, bcx, 118, 'r_n ∝ n²  (stable orbits)', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right: Equations + n=2 Worked Example
  E('rect', { x: -45, y: -136, width: 374, height: 278, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bohrG);
  T(bohrG, 142, -98, 'L = mvr = nh / (2π)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bohrG, 142, -62, 'E_n = −13.6 / n²  eV   (n = 1, 2, 3…)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -22, y1: -42, x2: 306, y2: -42, stroke: '#475569', 'stroke-width': 2 }, bohrG);
  T(bohrG, 142, -10, 'WORKED CHECK (n = 2):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(bohrG, 142, 22, 'E₂ = −13.6 / 2² = −3.40 eV', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bohrG, 142, 54, 'Ionize (to E = 0):  ΔE = +3.40 eV', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(bohrG, 142, 86, 'L = 2h / (2π) = h / π', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bohrG, 142, 118, 'L = 2.11 × 10⁻³⁴ J s', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -322, y: 156, width: 652, height: 48, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2 }, bohrG);
  T(bohrG, 0, 187, 'Watch sign: level energy E_n is NEGATIVE; ionization energy ΔE is POSITIVE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cam: [1, 1.04, 620, 320] })
    .shot(at('close1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('close2') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('dev1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'shock' } } })
    .shot(at('ediff1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rad1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dens1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('bohr1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(hlCard, at('hltag') + 0.05, end('hltag') + 0.25, 600, 390);
  d.pop(closeG, at('close1') + 0.05, end('close2') + 0.25, 780, 385);
  d.pop(devG, at('dev1') + 0.05, end('dev1') + 0.25, 785, 380);
  d.pop(edG, at('ediff1') + 0.05, end('ediff1') + 0.25, 780, 385);
  d.pop(radG, at('rad1') + 0.05, end('rad1') + 0.25, 780, 385);
  d.pop(densG, at('dens1') + 0.05, end('dens1') + 0.25, 785, 380);
  d.pop(bohrG, at('bohr1') + 0.05, end('bohr1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Head-on alpha approach & recoil with live E_k <-> E_p bars
    if (t >= at('close1') && t <= end('close2') + 0.3) {
      const f = ((t - at('close1')) * 0.42) % 1;
      const dist = f < 0.5 ? easeOut(f / 0.5) : 1 - easeIn((f - 0.5) / 0.5);
      tr(caBall, lerp(-125, 40, dist), -76);
      attr(ekBar, 'width', Math.max(8, lerp(150, 6, dist)));
      attr(epBar, 'width', Math.max(8, lerp(6, 150, dist)));
      op(cEx2, t >= at('close2') - 0.05 ? P(t, at('close2'), 0.4, easeOut) : 0);
    }
    if (t >= at('dev1') && t <= end('dev1') + 0.3) {
      attr(sfCurve, 'stroke-dashoffset', (1 - P(t, at('dev1') + 0.3, 1.5, easeOut)).toFixed(4));
    }
    if (t >= at('ediff1') && t <= end('ediff1') + 0.3) {
      attr(edCurve, 'stroke-dashoffset', (1 - P(t, at('ediff1') + 0.25, 1.4, easeOut)).toFixed(4));
    }
    if (t >= at('rad1') && t <= end('rad1') + 0.3) {
      attr(crPath, 'stroke-dashoffset', (1 - P(t, at('rad1') + 0.2, 1.3, easeOut)).toFixed(4));
    }
    if (t >= at('dens1') && t <= end('dens1') + 0.3) {
      const p = P(t, at('dens1') + 1.2, 0.5, easeOut);
      cancTop.set(p); cancBot.set(p);
    }
    if (t >= at('bohr1')) {
      const ang = (t - at('bohr1')) * 2.2;
      attr(bohrE, 'cx', bcx + Math.cos(ang) * 100);
      attr(bohrE, 'cy', bcy + Math.sin(ang) * 100);
    }
  };
});
