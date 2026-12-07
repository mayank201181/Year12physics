/* Scene 2: E.3 [HL] Exponential Decay Law, Decay Constant & Neutrino Evidence.
   HL Extension Banner ('hltag'),
   SHOWPIECE 1 Animated Exponential Decay Curve N(t) = N_0 e^(-lambda t) ('law1'),
   Remaining vs Decayed Nuclei Split Bar ('rem1'),
   Iodine-131 Activity & Non-Integer Half-Life Worked Example ('iod1'),
   SHOWPIECE 2 Animated Linearized ln A vs t Graph with Gradient -lambda ('lin1'),
   Measuring Extreme Half-Lives U-238 ('long1'),
   SHOWPIECE 3 Discrete alpha/gamma vs Continuous beta- Energy Spectra ('spec1'),
   and Pauli's 1930 Three-Body Antineutrino Recoil Animation ('neut1'). */
scene('decayhl', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 0. HL Extension Banner ('hltag')
  const hlBanner = ibphyCard(d.fg,
    '**HIGHER LEVEL EXTENSION — E.3 [HL]**\nExponential decay law **N = N_0 e^(−λt)**, **A = λN**, linearized **ln A vs t**, and experimental evidence for **quantized nuclear levels** & the **neutrino**!',
    { w: 710, size: 24, tab: 'IB PHYSICS HL ONLY', tabCol: '#7C3AED', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  // 1. SHOWPIECE 1: Animated Exponential Decay Curve N(t) ('law1')
  const expG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, expG);
  T(expG, 0, -188, 'E.3 [HL] DECAY CONSTANT λ & EXPONENTIAL DECAY LAW', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Live N(t) exponential curve (x: -295..-15, y: 105..-115)
  E('rect', { x: -332, y: -154, width: 342, height: 294, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2 }, expG);
  E('line', { x1: -286, y1: 110, x2: -286, y2: -136, stroke: '#E2E8F0', 'stroke-width': 2.5 }, expG);
  E('line', { x1: -292, y1: 104, x2: -8, y2: 104, stroke: '#E2E8F0', 'stroke-width': 2.5 }, expG);
  T(expG, -294, -120, 'N₀', { size: 14, weight: 800, anchor: 'end', fill: '#BAE6FD' });
  T(expG, -294, -8, '½N₀', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });
  T(expG, -294, 48, '¼N₀', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });
  T(expG, -294, 76, '⅛N₀', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });
  // Half-life dashed grid lines: T_1/2 every 82px -> -204, -122, -40
  [[1, -204, -12], [2, -122, 46], [3, -40, 75]].forEach(([n, gx, gy]) => {
    E('line', { x1: -286, y1: gy, x2: gx, y2: gy, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, expG);
    E('line', { x1: gx, y1: gy, x2: gx, y2: 104, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, expG);
    E('circle', { cx: gx, cy: gy, r: 4.5, fill: '#F5B731' }, expG);
    T(expG, gx, 124, n === 1 ? 'T_½' : n + 'T_½', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  // Exact exponential path: y(x) = 104 - 232 * 2^(-(x + 286) / 82)
  const expPts = [];
  for (let i = 0; i <= 50; i++) {
    const f = i / 50, px = -286 + f * 268, py = 104 - 232 * Math.pow(2, -(f * 268) / 82);
    expPts.push([px, py]);
  }
  const expPath = E('path', { d: openPath(expPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, expG);
  const expDot = E('circle', { r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, expG);

  // Right: Key HL equations box
  E('rect', { x: 24, y: -154, width: 308, height: 294, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.2 }, expG);
  T(expG, 178, -122, 'Decay Constant λ (s⁻¹)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(expG, 178, -94, 'Probability of 1 nucleus', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(expG, 178, -72, 'decaying per unit time', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: 48, y1: -50, x2: 308, y2: -50, stroke: '#475569', 'stroke-width': 1.5 }, expG);
  T(expG, 178, -18, 'A = −dN/dt = λN', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(expG, 178, 10, '1 Bq = 1 decay s⁻¹', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(expG, 178, 48, 'N = N₀ e⁻λᵗ', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(expG, 178, 82, 'A = A₀ e⁻λᵗ', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(expG, 178, 120, 'T_½ = ln(2) / λ', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom bar
  E('rect', { x: -332, y: 156, width: 664, height: 54, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, expG);
  T(expG, 0, 190, 'Unit rule [HL]: A in becquerels (Bq = s⁻¹) STRICTLY requires λ in s⁻¹!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Remaining vs Decayed Nuclei Split Bar ('rem1')
  const remG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, remG);
  T(remG, 0, -170, 'HL PAPER 1 TRAP · REMAINING (N) VS DECAYED (N₀ − N)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated population split bar (width 620, height 68)
  E('rect', { x: -310, y: -120, width: 620, height: 68, rx: 14, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2.5 }, remG);
  const remBar = E('rect', { x: -310, y: -120, width: 620, height: 68, rx: 14, fill: '#38BDF8' }, remG);
  const decBar = E('rect', { x: 310, y: -120, width: 0, height: 68, rx: 14, fill: '#FF6B6B' }, remG);
  const remTxt = T(remG, -290, -78, 'Parent N = 1/8', { size: 17, weight: 800, anchor: 'start', fill: '#0F172A' });
  const decTxt = T(remG, 290, -78, 'Daughter N₀ − N = 7/8', { size: 18, weight: 800, anchor: 'end', fill: '#FFFFFF' });

  // Side-by-side formulas
  E('rect', { x: -310, y: -26, width: 295, height: 132, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, remG);
  T(remG, -162, 10, 'UNDECAYED (Remaining)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(remG, -162, 52, 'N = N₀ e⁻λᵗ', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(remG, -162, 86, 'Surviving parent nuclei', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 15, y: -26, width: 295, height: 132, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, remG);
  T(remG, 162, 10, 'DECAYED (Daughter)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(remG, 162, 52, 'N₀ − N = N₀(1 − e⁻λᵗ)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(remG, 162, 86, 'Transformed into daughters!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });

  E('rect', { x: -310, y: 124, width: 620, height: 68, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 2.2 }, remG);
  T(remG, 0, 165, 'Ratio Daughter : Parent = 7 : 1  ⇒  1/8 parent remains  ⇒  3 half-lives!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Iodine-131 Worked Example ('iod1')
  const iodSteps = ibphySteps(d.fg, 'WORKED EXAMPLE [HL] · IODINE-131 (T_½ = 8.02 d)', [
    ['1. Seconds', 'T_½ = 8.02 × 24 × 3600 = **6.929 × 10⁵ s**'],
    ['2. Find λ', 'λ = ln(2) / (6.929 × 10⁵) = **1.00 × 10⁻⁶ s⁻¹**'],
    ['3. Activity A₀', 'A₀ = λN₀ = (1.00×10⁻⁶)(4.00×10¹⁵) = **4.00×10⁹ Bq**'],
    ['4. At 20.0 d', 'λt = 1.7285 ⇒ A = **7.10 × 10⁸ Bq**'],
  ], { w: 720, stroke: IBPHY.sky });

  // 4. SHOWPIECE 2: Animated Linearized ln A vs t Graph ('lin1')
  const linG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.good, 'stroke-width': 4 }, linG);
  T(linG, 0, -188, 'E.3 [HL] LINEARIZED ln(A) VS t GRAPH · GRADIENT = −λ', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Graph panel (x: -292..-12, y: 105..-125)
  E('rect', { x: -332, y: -154, width: 344, height: 294, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2 }, linG);
  E('line', { x1: -280, y1: 110, x2: -280, y2: -136, stroke: '#E2E8F0', 'stroke-width': 2.5 }, linG);
  E('line', { x1: -286, y1: 104, x2: -6, y2: 104, stroke: '#E2E8F0', 'stroke-width': 2.5 }, linG);
  T(linG, -288, -124, 'ln A', { size: 14.5, weight: 800, anchor: 'end', fill: '#BAE6FD' });
  T(linG, -10, 126, 't / min', { size: 14, weight: 800, anchor: 'end', fill: '#BAE6FD' });

  // Best-fit line from (0, 6.91) -> (-280, -102) to (50.0, 4.41) -> (-40, 48)
  const linLine = E('line', { x1: -280, y1: -102, x2: -40, y2: 48, stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, linG);
  // Gradient triangle (kept cleanly right of y-axis)
  const triPath = E('path', { d: 'M -204 -54 L -204 28 L -72 28', fill: 'none', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, linG);
  T(linG, -208, -10, 'Δ(ln A)', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(linG, -208, 8, '−2.50', { size: 13, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(linG, -138, 46, 'Δt = 50.0 min', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -280, cy: -102, r: 5.5, fill: '#FFE45C' }, linG);
  T(linG, -270, -110, '(0, 6.91) = ln A₀', { size: 13.5, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  E('circle', { cx: -40, cy: 48, r: 5.5, fill: '#FFE45C' }, linG);
  T(linG, -46, 68, '(50.0, 4.41)', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFFFFF' });

  // Right: Algebraic proof + worked solution
  E('rect', { x: 24, y: -154, width: 308, height: 294, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.2 }, linG);
  T(linG, 178, -120, 'ln(A) = ln(A₀) − λt', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(linG, 178, -86, 'y = c + m x  ⇒  m = −λ', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('line', { x1: 48, y1: -66, x2: 308, y2: -66, stroke: '#475569', 'stroke-width': 1.5 }, linG);
  T(linG, 178, -34, 'm = (4.41 − 6.91) / 50.0', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(linG, 178, -4, 'm = −0.0500 min⁻¹', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(linG, 178, 36, 'Drop minus: λ = +0.0500 min⁻¹', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(linG, 178, 76, 'T_½ = 0.69315 / 0.0500', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(linG, 178, 112, 'T_½ = 13.9 minutes!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: 156, width: 664, height: 54, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2 }, linG);
  T(linG, 0, 190, 'Note: base-10 log₁₀(A) vs t has gradient −λ / ln(10) — prefer natural log ln(A)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Extreme Half-Lives: Short vs Billion-Year ('long1')
  const longC = ibphyCompare(d.fg,
    { title: 'SHORT T_½ (s to days)', body: 'Measure count rate over time.\nPlot **ln(A) vs t**.\nExtract **λ = −(gradient)** and **T_½ = ln(2) / λ**.', col: IBPHY.sky },
    { title: 'LONG T_½ (²³⁸U: 4.5 × 10⁹ yr)', body: 'Cannot wait for halving!\n1. Weigh pure sample → **N = (m/M) N_A**\n2. Measure current activity **A**\n3. **λ = A / N** → **T_½ = ln(2) / λ**!', col: IBPHY.gold },
    { w: 710 });

  // 6. SHOWPIECE 3: Discrete alpha/gamma vs Continuous beta- Energy Spectra ('spec1')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, specG);
  T(specG, 0, -182, 'E.3 [HL] DISCRETE α & γ SPECTRA VS CONTINUOUS β⁻ SPECTRUM', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left chart: Discrete alpha/gamma spikes
  E('rect', { x: -332, y: -146, width: 316, height: 266, rx: 14, fill: '#081326', stroke: '#38BDF8', 'stroke-width': 2.2 }, specG);
  T(specG, -174, -118, 'α & γ: DISCRETE SPIKES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -302, y1: 72, x2: -302, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2 }, specG);
  E('line', { x1: -306, y1: 68, x2: -32, y2: 68, stroke: '#E2E8F0', 'stroke-width': 2 }, specG);
  const sp1 = E('line', { x1: -210, y1: 68, x2: -210, y2: -70, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, specG);
  const sp2 = E('line', { x1: -110, y1: 68, x2: -110, y2: -84, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, specG);
  T(specG, -210, -78, 'γ', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(specG, -110, -92, 'α', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(specG, -174, 96, 'Proves QUANTIZED nuclear', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(specG, -174, 114, 'energy levels!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right chart: Continuous beta- curve
  E('rect', { x: 16, y: -146, width: 316, height: 266, rx: 14, fill: '#081326', stroke: '#FF6B6B', 'stroke-width': 2.2 }, specG);
  T(specG, 174, -118, 'β⁻: CONTINUOUS CURVE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: 46, y1: 72, x2: 46, y2: -94, stroke: '#E2E8F0', 'stroke-width': 2 }, specG);
  E('line', { x1: 42, y1: 68, x2: 316, y2: 68, stroke: '#E2E8F0', 'stroke-width': 2 }, specG);
  E('path', { d: 'M 46 68 C 72 -62, 118 -90, 152 -64 C 194 -32, 232 28, 286 68 Z', fill: 'rgba(239,68,68,0.28)' }, specG);
  const betaCurve = E('path', { d: 'M 46 68 C 72 -62, 118 -90, 152 -64 C 194 -32, 232 28, 286 68', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, specG);
  T(specG, 46, 86, '0', { size: 14, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(specG, 286, 86, 'E_max', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(specG, 174, 108, 'Every E_k from 0 to E_max appears!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -332, y: 138, width: 664, height: 64, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: IBPHY.violet, 'stroke-width': 2 }, specG);
  T(specG, 0, 178, 'Where did the missing kinetic energy go in β⁻ decay?!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 7. Three-Body Antineutrino Recoil Animation ('neut1')
  const neutG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, neutG);
  T(neutG, 0, -176, 'E.3 [HL] PAULI (1930) · EVIDENCE FOR THE NEUTRINO', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated 3-body decay arena
  E('rect', { x: -330, y: -140, width: 660, height: 224, rx: 14, fill: '#081326', stroke: '#14B8A6', 'stroke-width': 2.2 }, neutG);
  T(neutG, 0, -110, '3-Body β⁻ Decay:  n → p (daughter) + e⁻ + ν̄_e', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Origin burst flash
  const burst = E('circle', { cx: -20, cy: -16, r: 26, fill: glow('#FFE45C') }, neutG);
  // 3 recoiling particles
  const pDau = G(neutG);
  E('circle', { r: 22, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, pDau);
  T(pDau, 0, 6, 'p', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(pDau, 0, 38, 'Daughter', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pElec = G(neutG);
  E('circle', { r: 12, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, pElec);
  T(pElec, 0, 5, 'e⁻', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(pElec, 0, -20, 'β⁻ (E_β)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const pNu = G(neutG);
  E('circle', { r: 10, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, pNu);
  T(pNu, 0, 26, 'ν̄_e (E_ν)', { size: 14, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Bottom proof box
  E('rect', { x: -330, y: 102, width: 660, height: 96, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: IBPHY.teal, 'stroke-width': 2.2 }, neutG);
  T(neutG, 0, 136, 'E_β + E_ν ≈ E_max   (third neutral, nearly massless particle!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(neutG, 0, 172, 'Conserves energy, momentum, spin & lepton number (ν̄_e in β⁻; ν_e in β⁺)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('law1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rem1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('iod1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lin1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('long1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('spec1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('neut1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(hlBanner, at('hltag') + 0.05, end('hltag') + 0.2, 780, 365);
  d.pop(expG, at('law1') + 0.05, end('law1') + 0.25, 780, 385);
  d.pop(remG, at('rem1') + 0.05, end('rem1') + 0.25, 785, 380);
  d.pop(iodSteps, at('iod1') + 0.05, end('iod1') + 0.25, 780, 385);
  d.pop(linG, at('lin1') + 0.05, end('lin1') + 0.25, 780, 385);
  d.pop(longC, at('long1') + 0.05, end('long1') + 0.25, 780, 385);
  d.pop(specG, at('spec1') + 0.05, end('spec1') + 0.25, 780, 385);
  d.pop(neutG, at('neut1') + 0.05, end('neut1') + 0.35, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('law1') && t <= end('law1') + 0.3) {
      const p = P(t, at('law1') + 0.15, 2.2, easeOut);
      expPath.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      const idx = Math.min(expPts.length - 1, Math.floor(p * (expPts.length - 1)));
      attr(expDot, 'cx', expPts[idx][0]); attr(expDot, 'cy', expPts[idx][1]);
    }
    if (t >= at('rem1') && t <= end('rem1') + 0.3) {
      // Animate parent bar shrinking smoothly from 100% down to 1/8 (12.5%)
      const f = P(t, at('rem1') + 0.35, 2.2, easeOut);
      const frac = lerp(1, 0.125, f);
      const rw = 620 * frac;
      attr(remBar, 'width', rw);
      attr(decBar, 'x', -310 + rw);
      attr(decBar, 'width', 620 - rw);
      op(remTxt, f > 0.7 ? 0 : 1);
      op(decTxt, f > 0.25 ? 1 : 0);
    }
    if (t >= at('iod1') && t <= end('iod1') + 0.3) {
      iodSteps.step(1 + 3 * P(t, at('iod1') + 0.3, Math.max(2, (end('iod1') - at('iod1')) * 0.65), linear));
    }
    if (t >= at('lin1') && t <= end('lin1') + 0.3) {
      const p = P(t, at('lin1') + 0.15, 1.5, easeOut);
      linLine.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      op(triPath, P(t, mid('lin1', 0.35), 0.5, linear));
    }
    if (t >= at('spec1') && t <= end('spec1') + 0.3) {
      const p = P(t, at('spec1') + 0.3, 1.6, easeOut);
      betaCurve.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      op(sp1, P(t, at('spec1') + 0.1, 0.4, easeOut));
      op(sp2, P(t, at('spec1') + 0.25, 0.4, easeOut));
    }
    if (t >= at('neut1')) {
      const cyc = ((t - at('neut1')) * 0.48) % 1;
      const u = easeOut(cyc);
      op(burst, cyc < 0.25 ? 1 - cyc * 4 : 0);
      tr(pDau, lerp(-20, -195, u), lerp(-16, 12, u));
      tr(pElec, lerp(-20, 225, u), lerp(-16, -64, u));
      tr(pNu, lerp(-20, 215, u), lerp(-16, 46, u));
    }
  };
});
