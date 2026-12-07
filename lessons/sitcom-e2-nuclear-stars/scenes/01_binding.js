/* Scene 1: E.3 [SL] Mass Defect, Binding Energy & Radioactive Decay.
   Nuclide & Competing Nuclear Forces ('nuc1'),
   Mass Defect Balance & E = Delta m c^2 ('mass1'),
   Helium-4 5-Decimal Worked Example ('he4'),
   SHOWPIECE Animated Binding Energy per Nucleon Curve peaking at Fe-56 / Ni-62 ('curve1'),
   Four Decay Modes & Conservation Table ('dec1'),
   Spontaneous & Random Misconception Bust ('spon1'),
   and GM Tube Background Radiation Half-Life Worked Example + Isotope Dating ('half1'). */
scene('binding', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Nuclide Notation & Competing Forces ('nuc1')
  const nucG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, nucG);
  T(nucG, 0, -182, 'E.3 [SL] NUCLIDES, ISOTOPES & NUCLEAR FORCES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Nuclide box + animated clustered nucleus
  E('rect', { x: -330, y: -148, width: 315, height: 280, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2.5 }, nucG);
  T(nucG, -278, -108, 'A', { size: 26, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(nucG, -278, -76, 'Z', { size: 26, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(nucG, -268, -82, 'X', { size: 52, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  T(nucG, -205, -110, 'A = nucleons (p + n)', { size: 15, weight: 700, anchor: 'start', fill: '#FFE45C', font: FB });
  T(nucG, -205, -88, 'Z = protons (element)', { size: 15, weight: 700, anchor: 'start', fill: '#FCA5A5', font: FB });
  T(nucG, -205, -66, 'N = A − Z neutrons', { size: 15, weight: 700, anchor: 'start', fill: '#93C5FD', font: FB });

  // Animated nucleus cluster
  const nucClust = G(nucG);
  tr(nucClust, -172, 34);
  const nucleons = [
    [-26, -18, true], [2, -24, false], [26, -14, true],
    [-34, 8, false], [-8, 2, true], [18, 12, false],
    [-16, 28, true], [14, 32, false], [36, 10, true],
  ];
  nucleons.forEach(([nx, ny, isP]) => {
    E('circle', { cx: nx, cy: ny, r: 14, fill: ball(isP ? '#EF4444' : '#60A5FA', isP ? '#991B1B' : '#1E40AF'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, nucClust);
    T(nucClust, nx, ny + 5, isP ? '+' : 'n', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  // Repulsion outward arrows vs strong-force glue glow
  const strongRing = E('circle', { cx: -172, cy: 34, r: 58, fill: 'none', stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, nucG);
  arrow(nucG, -242, 34, -296, 34, { color: '#FF6B6B', width: 3.5, head: 10 });
  arrow(nucG, -102, 34, -48, 34, { color: '#FF6B6B', width: 3.5, head: 10 });
  T(nucG, -172, 114, 'Isotopes: same Z, different N', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Competing forces
  E('rect', { x: 2, y: -148, width: 328, height: 132, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.2 }, nucG);
  T(nucG, 166, -118, 'Electrostatic (Coulomb) Repulsion', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(nucG, 166, -88, '• Between all protons (+ to +)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nucG, 166, -62, '• LONG-RANGE across whole nucleus', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(nucG, 166, -36, '• Grows rapidly as Z increases', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 2, y: -4, width: 328, height: 136, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.2 }, nucG);
  T(nucG, 166, 26, 'Strong Nuclear Force (All Nucleons)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(nucG, 166, 56, '• Attractive ~1–2 fm (repulsive < 0.5 fm)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nucG, 166, 82, '• VERY SHORT-RANGE (zero beyond ~3 fm)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(nucG, 166, 108, '• Pulls immediate neighbours only!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -330, y: 146, width: 660, height: 58, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2 }, nucG);
  T(nucG, 0, 182, 'Z ≤ 20: N ≈ Z  ·  Heavy stable nuclei need N > Z (glue!)  ·  None stable past Z = 82 (Pb)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Mass Defect & Binding Energy Balance ('mass1')
  const massG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, massG);
  T(massG, 0, -176, 'MASS DEFECT (Δm) & NUCLEAR BINDING ENERGY (E_B)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tilted balance beam: separated nucleons HEAVIER on left, bound nucleus LIGHTER on right
  const beamG = G(massG);
  tr(beamG, 0, -40);
  E('polygon', { points: '0,68 -24,108 24,108', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, beamG);
  const barG = G(beamG);
  E('line', { x1: -215, y1: 0, x2: 215, y2: 0, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, barG);
  // Left pan (heavier: 2p + 2n separate)
  E('rect', { x: -275, y: 4, width: 130, height: 12, rx: 6, fill: '#94A3B8' }, barG);
  [[-252, -16, true], [-222, -16, false], [-192, -16, true], [-162, -16, false]].forEach(([px, py, isP]) => {
    E('circle', { cx: px, cy: py, r: 12, fill: ball(isP ? '#EF4444' : '#60A5FA', isP ? '#991B1B' : '#1E40AF'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, barG);
  });
  T(barG, -210, -40, 'Separated nucleons', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(barG, -210, 36, 'HEAVIER!', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  // Right pan (lighter: bound He-4)
  E('rect', { x: 145, y: 4, width: 130, height: 12, rx: 6, fill: '#94A3B8' }, barG);
  [[198, -14, true], [220, -14, false], [202, -32, false], [222, -32, true]].forEach(([px, py, isP]) => {
    E('circle', { cx: px, cy: py, r: 12, fill: ball(isP ? '#EF4444' : '#60A5FA', isP ? '#991B1B' : '#1E40AF'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, barG);
  });
  T(barG, 210, -56, 'Bound ⁴He nucleus', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(barG, 210, 36, 'LIGHTER by Δm!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Formulas & constants below balance
  E('rect', { x: -328, y: 74, width: 656, height: 124, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: IBPHY.teal, 'stroke-width': 2.5 }, massG);
  T(massG, 0, 106, 'Δm = Z m_p + (A − Z) m_n − m_nucleus   ·   E_B = Δm c²', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(massG, 0, 139, 'E_B = minimum work to separate a nucleus into free nucleons at infinity', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(massG, 0, 174, '1 u = 1.661 × 10⁻²⁷ kg = 931.5 MeV c⁻²   ·   1 MeV = 1.60 × 10⁻¹³ J', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Helium-4 Worked Example ('he4')
  const heSteps = ibphySteps(d.fg, 'WORKED EXAMPLE [SL] · HELIUM-4 BINDING ENERGY', [
    ['1. Separate', '2(1.00728) + 2(1.00867) = **4.03190 u** (2p + 2n)'],
    ['2. Subtract', 'Δm = 4.03190 − 4.00151 = **0.03039 u**'],
    ['3. Total E_B', 'E_B = 0.03039 × 931.5 = **28.31 MeV ≈ 28.3 MeV**'],
    ['4. Per nucleon', 'E_B / A = 28.31 / 4 = **7.08 MeV nucleon⁻¹**'],
  ], { w: 715, stroke: IBPHY.gold });

  // 4. SHOWPIECE: Animated Binding Energy per Nucleon Curve ('curve1')
  const curveG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, curveG);
  T(curveG, 0, -190, 'BINDING ENERGY PER NUCLEON (E_B / A) VS NUCLEON NUMBER A', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Graph plot area: x from -280 to 315 (A: 0..250 -> x = -280 + A * 2.34), y from 106 (0 MeV) to -144 (10 MeV) -> 25px/MeV
  E('rect', { x: -328, y: -162, width: 656, height: 300, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2 }, curveG);
  // Gridlines (2, 4, 6, 8 MeV)
  [2, 4, 6, 8].forEach(v => {
    const gy = 106 - v * 25;
    E('line', { x1: -280, y1: gy, x2: 312, y2: gy, stroke: '#1E293B', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, curveG);
    T(curveG, -288, gy + 5, String(v), { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });
  });
  T(curveG, -288, 110, '0', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });
  T(curveG, -288, -138, '10', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });
  // Axes
  E('line', { x1: -280, y1: 112, x2: -280, y2: -150, stroke: '#E2E8F0', 'stroke-width': 2.5 }, curveG);
  E('line', { x1: -286, y1: 106, x2: 318, y2: 106, stroke: '#E2E8F0', 'stroke-width': 2.5 }, curveG);
  [0, 50, 100, 150, 200, 250].forEach(a => {
    const gx = -280 + a * 2.34;
    T(curveG, gx, 127, String(a), { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  });
  T(curveG, -308, -22, 'MeV', { size: 13, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(curveG, 290, 96, 'A →', { size: 14, weight: 800, anchor: 'end', fill: '#BAE6FD' });

  // Vertical peak dashed line at Fe-56 (A=56 -> x = -280 + 131 = -149, E_B/A=8.79 -> y = 106 - 220 = -114)
  E('line', { x1: -149, y1: -114, x2: -149, y2: 106, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, curveG);

  // Curve path (progressive draw via pathLength=1)
  // H-2(-275,78), He-4(-270,-71), Li-6(-264,-28), C-12(-252,-86), O-16(-242,-94), Fe-56(-149,-114), Ni-62(-135,-114), U-235(270,-84)
  const bePath = E('path', {
    d: 'M -275 78 L -270 -71 L -264 -28 L -252 -86 L -242 -94 C -215 -105, -178 -113, -149 -114 C -90 -114, 15 -104, 110 -96 C 185 -90, 235 -87, 286 -81',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1',
  }, curveG);

  // Key markers
  E('circle', { cx: -270, cy: -71, r: 5.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, curveG);
  T(curveG, -260, -68, '⁴He (7.08)', { size: 13.5, weight: 800, anchor: 'start', fill: '#56D69B' });

  const feDot = E('circle', { cx: -149, cy: -114, r: 7, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, curveG);
  const feHalo = E('circle', { cx: -149, cy: -114, r: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, curveG);
  T(curveG, -142, -132, '⁵⁶Fe (8.79) / ⁶²Ni (8.795 MeV) PEAK!', { size: 15, weight: 800, anchor: 'start', fill: '#FFE45C' });

  E('circle', { cx: 270, cy: -84, r: 6, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, curveG);
  T(curveG, 270, -98, '²³⁵U (7.59)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Fusion and Fission arrows + badges
  const fusArr = arrow(curveG, -248, 44, -175, -72, { color: '#56D69B', width: 4, head: 12 });
  E('rect', { x: -245, y: 42, width: 92, height: 48, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, curveG);
  T(curveG, -199, 63, 'FUSION', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(curveG, -199, 80, 'Steep climb!', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const fisArr = arrow(curveG, 250, -48, -95, -86, { color: '#FF6B6B', width: 4, head: 12 });
  E('rect', { x: 40, y: -26, width: 175, height: 50, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, curveG);
  T(curveG, 127, -4, 'FISSION', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(curveG, 127, 14, 'Heavy → medium climb!', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Bottom MRP vs BPR hook bar
  E('rect', { x: -328, y: 150, width: 656, height: 64, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBPHY.gold, 'stroke-width': 2.2 }, curveG);
  T(curveG, 0, 177, 'MRP:  Q = (Σm_reactants − Σm_products) c²', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(curveG, 0, 202, 'BPR:  Q = ΣE_(B,products) − ΣE_(B,reactants)   (opposite order!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Four Radioactive Decay Modes Table ('dec1')
  const decG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, decG);
  T(decG, 0, -182, 'FOUR DECAY MODES · CONSERVE A, Z, E, p & LEPTON NUMBER', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const modes = [
    ['α  Alpha', '⁴₂He nucleus', 'A − 4, Z − 2', 'Stopped by paper / ~5 cm air', '#F5B731'],
    ['β⁻ Beta−', 'n → p + e⁻ + ν̄_e', 'A same, Z + 1', 'Stopped by few mm Al (antineutrino!)', '#38BDF8'],
    ['β⁺ Beta+', 'p → n + e⁺ + ν_e', 'A same, Z − 1', 'Annihilates e⁻ → 2γ (PET: F-18)', '#A78BFA'],
    ['γ  Gamma', 'High-energy photon', 'A & Z unchanged', 'Reduced by thick Pb (Tc-99m 6 h)', '#56D69B'],
  ];
  modes.forEach(([name, emit, chg, stop, col], idx) => {
    const ry = -126 + idx * 78;
    E('rect', { x: -332, y: ry - 26, width: 664, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, decG);
    T(decG, -314, ry + 11, name, { size: 18.5, weight: 800, anchor: 'start', fill: col });
    T(decG, -182, ry + 10, emit, { size: 17, weight: 800, anchor: 'start', fill: '#FFFFFF', font: FB });
    T(decG, 6, ry + 10, chg, { size: 16, weight: 700, anchor: 'start', fill: '#FFE45C', font: FB });
    T(decG, 318, ry + 10, stop, { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  E('rect', { x: -332, y: 158, width: 664, height: 48, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, decG);
  T(decG, 0, 189, 'β⁻ ALWAYS emits antineutrino ν̄_e   ·   β⁺ ALWAYS emits neutrino ν_e!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // 6. Spontaneous & Random Misconception Bust ('spon1')
  const sponC = ibphyCompare(d.fg,
    { title: 'MYTH: HEAT SPEEDS DECAY', body: 'Thermal energy (~0.03 eV) and chemical bonds (~eV) are **MILLIONS** of times weaker than nuclear binding energies (~MeV)!', col: IBPHY.bad },
    { title: 'REALITY: SPONTANEOUS', body: 'Decay is **spontaneous** & **random**.\nHalf-life **T_½** = average time for half the undecayed nuclei to decay.\nAfter **n** half-lives: **(1/2)^n** remains!', col: IBPHY.good },
    { w: 710 });

  // 7. GM Tube Background Radiation Half-Life Worked Example + Dating ('half1')
  const halfG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, halfG);
  T(halfG, 0, -182, 'WORKED EXAMPLE [SL] · HALF-LIFE WITH BACKGROUND RADIATION', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(halfG, 0, -148, 'GM tube: 340 s⁻¹ · Background: 20 s⁻¹ · T_½ = 12 h · Reading at 36 h?', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Step boxes across middle
  const hBoxes = [
    ['1. SUBTRACT BG', '340 − 20', '= 320 s⁻¹', '#38BDF8', -240],
    ['2. HALVE 3× (36/12)', '320 → 160 → 80', '→ 40 s⁻¹', '#F5B731', 0],
    ['3. ADD BG BACK', '40 + 20', '= 60 s⁻¹!', '#56D69B', 240],
  ];
  const hNodes = hBoxes.map(([t1, t2, t3, col, bx]) => {
    const bg = G(halfG);
    E('rect', { x: bx - 102, y: -116, width: 204, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, bg);
    T(bg, bx, -84, t1, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, bx, -36, t2, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(bg, bx, 12, t3, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return bg;
  });
  arrow(halfG, -134, -36, -106, -36, { color: '#E2E8F0', width: 4, head: 10 });
  arrow(halfG, 106, -36, 134, -36, { color: '#E2E8F0', width: 4, head: 10 });

  // Real-world radiometric dating strip
  E('rect', { x: -330, y: 66, width: 660, height: 132, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.2 }, halfG);
  T(halfG, 0, 100, 'REAL-WORLD ISOTOPE CLOCKS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(halfG, 0, 134, '• Radiocarbon ¹⁴C (T_½ = 5730 yr): dates organic artefacts up to ~50 000 yr', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(halfG, 0, 168, '• Uranium–Lead ²³⁸U → ²⁰⁶Pb (T_½ = 4.5 × 10⁹ yr): Earth zircons at 4.4 Gyr!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mass1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('he4') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('curve1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dec1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('spon1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('half1') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(nucG, at('nuc1') + 0.05, end('nuc1') + 0.25, 780, 385);
  d.pop(massG, at('mass1') + 0.05, end('mass1') + 0.25, 780, 385);
  d.pop(heSteps, at('he4') + 0.05, end('he4') + 0.25, 780, 385);
  d.pop(curveG, at('curve1') + 0.05, end('curve1') + 0.25, 780, 385);
  d.pop(decG, at('dec1') + 0.05, end('dec1') + 0.25, 780, 385);
  d.pop(sponC, at('spon1') + 0.05, end('spon1') + 0.25, 785, 380);
  d.pop(halfG, at('half1') + 0.05, end('half1') + 0.35, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('nuc1') && t <= end('nuc1') + 0.3) {
      op(strongRing, 0.4 + 0.6 * wave(t, 1.1));
      tr(nucClust, -172, 34 + Math.sin(t * 5) * 2.5);
    }
    if (t >= at('mass1') && t <= end('mass1') + 0.3) {
      const tilt = lerp(0, -10.5, P(t, at('mass1') + 0.3, 0.9, easeOut));
      tr(barG, 0, 0, 1, tilt);
    }
    if (t >= at('he4') && t <= end('he4') + 0.3) {
      heSteps.step(1 + 3 * P(t, at('he4') + 0.3, Math.max(2, (end('he4') - at('he4')) * 0.65), linear));
    }
    if (t >= at('curve1') && t <= end('curve1') + 0.3) {
      const pc = P(t, at('curve1') + 0.15, 1.6, easeOut);
      bePath.setAttribute('stroke-dashoffset', (1 - pc).toFixed(4));
      fusArr.set(P(t, mid('curve1', 0.35), 0.7, easeOut));
      fisArr.set(P(t, mid('curve1', 0.45), 0.7, easeOut));
      op(feHalo, pc > 0.5 ? 0.35 + 0.65 * wave(t, 0.9) : 0);
      op(feDot, pc > 0.45 ? 1 : 0);
    }
    if (t >= at('half1')) {
      hNodes.forEach((n, i) => op(n, P(t, at('half1') + i * 1.1, 0.45, easeOut)));
    }
  };
});
