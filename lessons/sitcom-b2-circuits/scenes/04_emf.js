/* Scene 4: B.5 EMF, internal resistance & cells.
   EMF vs p.d. + Primary vs Secondary cells (charging V = ε + Ir > ε),
   Car Battery Ignition Discovery (12.6 V -> 9.6 V at 150 A -> r = 0.020 Ω + aged phones),
   SHOWPIECE Real Cell Schematic + Animated V = ε − Ir Graph (y-intercept ε, gradient −r, x-intercept ε/r,
   live green Terminal V & red Lost Volts bar, false-origin warning),
   Two-Load Worked Example (5.0 Ω -> 1.5 A, 11.0 Ω -> 0.75 A -> r = 1.0 Ω, ε = 9.0 V),
   Series/Parallel Cell Packs & Reversed-Cell Trap (ε₁ − ε₂, ALWAYS r₁ + r₂),
   Animated Maximum Power Transfer Curve (R = r -> P_max = ε²/4r = 24 W at 50%),
   and Grid Efficiency (R ≫ r) vs Safe 5 kV Supply (MΩ r) vs 12 V Car Battery (0.01 Ω). */
scene('emf', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. EMF vs p.d. & Primary vs Secondary Cells ('emf1')
  const cEmf = ibphyCompare(d.fg,
    { title: 'EMF (ε) · ENERGY IN', col: '#56D69B', body: '• Non-electrical (chemical) → **electrical energy per coulomb** by a source\n• **Primary cells**: irreversible chemistry (disposable)\n• **Secondary cells**: reversible' },
    { title: 'p.d. (V) · ENERGY OUT', col: '#38BDF8', body: '• Electrical → thermal/light **per coulomb** across external load\n• Discharging: **V = ε − Ir < ε**\n• **Charging** (into +): **V = ε + Ir > ε**!' },
    { w: 720 });

  // 2. Car Battery Starter Discovery ('car1')
  const carG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, carG);
  T(carG, 0, -172, 'REAL CELL EQUATION:  ε = I(R + r)  →  V = ε − Ir', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Open Circuit 12.6 V vs Right: Cranking 150 A -> 9.6 V
  E('rect', { x: -326, y: -132, width: 292, height: 184, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, carG);
  T(carG, -180, -96, 'ENGINE OFF (I = 0 A)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(carG, -180, -48, 'V = ε = 12.6 V', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(carG, -180, -6, 'Zero current → zero Ir', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(carG, -180, 30, 'Nothing switched on', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  arrow(carG, -26, -40, 26, -40, { color: '#FFE45C', width: 5, head: 14 });

  E('rect', { x: 34, y: -132, width: 292, height: 184, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, carG);
  T(carG, 180, -96, 'STARTER ON (I = 150 A)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(carG, 180, -48, 'V = 9.6 V  (−3.0 V!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(carG, 180, -6, 'Lost volts:  Ir = 3.0 V', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(carG, 180, 30, 'r = 3.0 / 150 = 0.020 Ω!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Live voltage gauge bar at bottom
  E('rect', { x: -326, y: 74, width: 652, height: 116, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2 }, carG);
  T(carG, 0, 108, '12.6 V EMF  =  9.6 V Terminal p.d. (External)  +  3.0 V Lost Volts (Heat in r)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Stacked bar (width 560: x=-280..280)
  const vTermBar = E('rect', { x: -280, y: 126, width: 560, height: 24, rx: 6, fill: '#56D69B' }, carG);
  const vLostBar = E('rect', { x: 280, y: 126, width: 0, height: 24, rx: 6, fill: '#EF4444' }, carG);
  T(carG, 0, 176, 'Same reason ageing smartphone batteries shut down early under heavy load!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Real Cell Schematic + Animated V = ε − Ir Graph ('graph1')
  const viG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, viG);
  T(viG, 0, -186, 'TERMINAL p.d. GRAPH:  V = (−r) I + ε', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Real Cell Model (x=-332..-72)
  E('rect', { x: -332, y: -146, width: 254, height: 112, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, viG);
  T(viG, -205, -122, 'REAL CELL (Terminals X, Y)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Wires & cell + r inside dashed box
  E('line', { x1: -316, y1: -76, x2: -280, y2: -76, stroke: '#FFFFFF', 'stroke-width': 3 }, viG);
  E('line', { x1: -280, y1: -98, x2: -280, y2: -54, stroke: '#FFFFFF', 'stroke-width': 3 }, viG);
  E('line', { x1: -266, y1: -90, x2: -266, y2: -62, stroke: '#FFFFFF', 'stroke-width': 6 }, viG);
  T(viG, -273, -38, 'ε', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -266, y1: -76, x2: -214, y2: -76, stroke: '#FFFFFF', 'stroke-width': 3 }, viG);
  E('rect', { x: -214, y: -90, width: 74, height: 28, rx: 4, fill: '#7C2D12', stroke: '#FB923C', 'stroke-width': 2.5 }, viG);
  T(viG, -177, -70, 'r', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -140, y1: -76, x2: -94, y2: -76, stroke: '#FFFFFF', 'stroke-width': 3 }, viG);
  // Terminals X and Y + Voltmeter + Load R
  E('circle', { cx: -316, cy: -76, r: 5, fill: '#38BDF8' }, viG);
  E('circle', { cx: -94, cy: -76, r: 5, fill: '#38BDF8' }, viG);
  E('path', { d: 'M-316,-76 L-316,10 L-225,10 M-185,10 L-94,10 L-94,-76', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5 }, viG);
  E('circle', { cx: -205, cy: 10, r: 20, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, viG);
  T(viG, -205, 17, 'V', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('path', { d: 'M-316,10 L-316,74 L-246,74 M-164,74 L-94,74 L-94,10', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, viG);
  E('rect', { x: -246, y: 60, width: 82, height: 28, rx: 4, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, viG);
  T(viG, -205, 80, 'Load R', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: Animated V-I Graph (origin at x=12, y=82; x to 315; y up to -130)
  E('line', { x1: 12, y1: 82, x2: 325, y2: 82, stroke: '#94A3B8', 'stroke-width': 2.5 }, viG);
  E('line', { x1: 12, y1: 82, x2: 12, y2: -138, stroke: '#94A3B8', 'stroke-width': 2.5 }, viG);
  T(viG, 326, 72, 'I / A', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(viG, 2, -128, 'V', { size: 17, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Dashed horizontal line at EMF y=-110
  E('line', { x1: 12, y1: -110, x2: 268, y2: -110, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, viG);
  // Straight line from (12, -110) to (268, 82)
  E('line', { x1: 12, y1: -110, x2: 268, y2: 82, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, viG);
  // Intercept dots & labels
  E('circle', { cx: 12, cy: -110, r: 5.5, fill: '#FFE45C' }, viG);
  T(viG, 0, -104, 'ε', { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('circle', { cx: 268, cy: 82, r: 5.5, fill: '#FF6B6B' }, viG);
  T(viG, 256, 108, 'I_sc = ε/r', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(viG, 198, -120, 'gradient = −r', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Live animated vertical split bar showing Lost Volts (red) & Terminal V (green)
  const gLost = E('line', { x1: 140, y1: -110, x2: 140, y2: -14, stroke: '#FF6B6B', 'stroke-width': 5 }, viG);
  const gTerm = E('line', { x1: 140, y1: -14, x2: 140, y2: 82, stroke: '#56D69B', 'stroke-width': 5 }, viG);
  const gDot = E('circle', { cx: 140, cy: -14, r: 6.5, fill: '#FFFFFF', stroke: '#38BDF8', 'stroke-width': 3 }, viG);
  const lblLost = T(viG, 152, -56, 'Lost Ir', { size: 15.5, weight: 800, anchor: 'start', fill: '#FF6B6B' });
  const lblTerm = T(viG, 128, 42, 'Term V', { size: 15.5, weight: 800, anchor: 'end', fill: '#56D69B' });

  // False-origin trap banner at bottom
  E('rect', { x: -332, y: 126, width: 664, height: 76, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, viG);
  T(viG, 0, 158, 'FALSE-ORIGIN TRAP: Check whether the x-axis starts at I = 0!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(viG, 0, 188, 'If NOT, NEVER read y-intercept visually → compute r = −ΔV/ΔI then ε = V + Ir!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Two-Load Worked Example ('loads1')
  const twoG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, twoG);
  T(twoG, 0, -168, 'WORKED EXAMPLE — FINDING ε AND r FROM TWO LOADS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(twoG, 0, -126, 'Load 1:  R = 5.0 Ω gives I = 1.5 A     |     Load 2:  R = 11.0 Ω gives I = 0.75 A', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -324, y: -96, width: 648, height: 274, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, twoG);
  const tRows = [
    ['Eq (1):  ε = 1.5 (5.0 + r)  =  7.5 + 1.5 r', '#FFFFFF', -52],
    ['Eq (2):  ε = 0.75 (11.0 + r)  =  8.25 + 0.75 r', '#FFFFFF', -6],
    ['Set equal:  7.5 + 1.5 r = 8.25 + 0.75 r   →   0.75 r = 0.75', '#38BDF8', 42],
    ['Solve:  r = 1.0 Ω   →   ε = 1.5 (5.0 + 1.0) = 9.0 V!', '#56D69B', 94],
    ['Check Eq (2):  0.75 (11.0 + 1.0) = 9.0 V  ✓', '#FFE45C', 142],
  ].map(([txt, col, yy]) => T(twoG, 0, yy, txt, { size: 19.5, weight: 800, anchor: 'middle', fill: col }));

  // 5. Series/Parallel Cell Packs & Reversed-Cell Trap ('pack1')
  const pkG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, pkG);
  T(pkG, 0, -174, 'COMBINING IDENTICAL CELLS & REVERSED-CELL TRAP', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -140, width: 316, height: 158, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pkG);
  T(pkG, -170, -104, 'N CELLS IN SERIES', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pkG, -170, -58, 'ε_tot = N ε', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pkG, -170, -12, 'r_tot = N r', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 12, y: -140, width: 316, height: 158, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, pkG);
  T(pkG, 170, -104, 'N CELLS IN PARALLEL', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pkG, 170, -58, 'ε_tot = ε', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pkG, 170, -12, 'r_tot = r / N', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Reversed cell trap box
  E('rect', { x: -328, y: 40, width: 656, height: 150, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3 }, pkG);
  T(pkG, 0, 78, 'REVERSED CELL IN SERIES — CLASSIC EXAM TRAP!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(pkG, 0, 120, 'EMF subtracts:   ε_net = ε₁ − ε₂', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pkG, 0, 162, 'Internal resistance ALWAYS ADDS:   r_tot = r₁ + r₂!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Animated Maximum Power Transfer Curve ('maxp1')
  const mpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, mpG);
  T(mpG, 0, -180, 'MAXIMUM POWER TRANSFER:  P_load = ε²R / (R + r)²', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Graph on left (origin -300, 68; R=0..6r -> x=-300..10; P=0..Pmax -> y=68..-112)
  E('line', { x1: -300, y1: 68, x2: 24, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, mpG);
  E('line', { x1: -300, y1: 68, x2: -300, y2: -128, stroke: '#94A3B8', 'stroke-width': 2.5 }, mpG);
  T(mpG, 28, 74, 'R', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(mpG, -308, -118, 'P', { size: 17, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Plot exact curve P(u) = 4u/(1+u)^2 for u = R/r in [0, 5.5]
  let pD = '';
  for (let i = 0; i <= 55; i++) {
    const u = i * 0.1;
    const val = (4 * u) / ((1 + u) * (1 + u));
    const px = -300 + (u / 5.5) * 305;
    const py = 68 - val * 168;
    pD += (i === 0 ? 'M' : 'L') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
  }
  const mpPath = E('path', { d: pD, fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, mpG);
  const peakX = -300 + (1 / 5.5) * 305; // -244.5
  const peakY = 68 - 168; // -100
  E('line', { x1: peakX, y1: peakY, x2: peakX, y2: 68, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, mpG);
  const mpDot = E('circle', { cx: peakX, cy: peakY, r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, mpG);
  T(mpG, peakX, 92, 'R = r', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mpG, peakX + 94, peakY - 16, 'Peak P_max = ε²/(4r)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right worked example box
  E('rect', { x: 52, y: -124, width: 278, height: 222, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, mpG);
  T(mpG, 191, -90, 'WORKED EXAMPLE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mpG, 191, -56, 'ε = 12.0 V,  r = 1.5 Ω', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mpG, 191, -22, 'Set R = r = 1.5 Ω', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mpG, 191, 14, 'I = 12.0 / 3.0 = 4.0 A', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mpG, 191, 48, 'P_max = 4.0² × 1.5 = 24 W', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mpG, 191, 82, 'η = R/(R+r) = 50%!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(mpG, 0, 156, 'At R = r, HALF the battery power heats the load and HALF heats the battery!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mpG, 0, 188, 'Efficiency:  η = P_load / P_total = R / (R + r)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 7. Efficiency (R >> r) & Lab Supply Safety ('eff1')
  const cEff = ibphyCompare(d.fg,
    { title: 'POWER VS EFFICIENCY', col: '#56D69B', body: '• **Max Power (R = r)**: radio aerials & solar-panel trackers (**η = 50%**)\n• **Max Efficiency (R ≫ r)**: Singapore power grid — minimal loss in generator coils!' },
    { title: 'INTERNAL r & SAFETY', col: '#F5B731', body: '• **5 kV school supply**: **MΩ** internal **r** caps current to about **1 mA**, but the shock is still nasty — **don’t touch**!\n• **12 V car battery**: **r ≈ 0.01 Ω** delivers hundreds of amps — can weld a wrench!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('car1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('graph1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('loads1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pack1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('maxp1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('eff1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cEmf, at('emf1') + 0.05, end('emf1') + 0.2, 780, 380);
  d.pop(carG, at('car1') + 0.05, end('car1') + 0.25, 780, 380);
  d.pop(viG, at('graph1') + 0.05, end('graph1') + 0.25, 780, 385);
  d.pop(twoG, at('loads1') + 0.05, end('loads1') + 0.25, 780, 380);
  d.pop(pkG, at('pack1') + 0.05, end('pack1') + 0.25, 785, 380);
  d.pop(mpG, at('maxp1') + 0.05, end('maxp1') + 0.25, 780, 385);
  d.pop(cEff, at('eff1') + 0.05, end('eff1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('car1') && t <= end('car1') + 0.3) {
      const p = P(t, at('car1') + 1.8, 1.4, ease);
      const lostW = lerp(0, 560 * (3.0 / 12.6), p);
      const termW = 560 - lostW;
      attr(vTermBar, 'width', termW);
      attr(vLostBar, 'x', -280 + termW);
      attr(vLostBar, 'width', lostW);
    }
    if (t >= at('graph1') && t <= end('graph1') + 0.3) {
      const f = clamp((t - at('graph1')) / Math.max(2, end('graph1') - at('graph1')));
      const s = 0.30 + 0.36 * (0.5 - 0.5 * Math.cos(f * Math.PI * 1.6));
      const gx = lerp(12, 268, s);
      const gy = lerp(-110, 82, s);
      attr(gLost, 'x1', gx); attr(gLost, 'x2', gx); attr(gLost, 'y2', gy);
      attr(gTerm, 'x1', gx); attr(gTerm, 'x2', gx); attr(gTerm, 'y1', gy);
      attr(gDot, 'cx', gx); attr(gDot, 'cy', gy);
      attr(lblLost, 'x', gx + 10); attr(lblLost, 'y', (-110 + gy) / 2 + 5);
      attr(lblTerm, 'x', gx - 10); attr(lblTerm, 'y', (gy + 82) / 2 + 5);
    }
    if (t >= at('loads1') && t <= end('loads1') + 0.3) {
      const f = clamp((t - at('loads1')) / Math.max(1.5, end('loads1') - at('loads1')));
      tRows.forEach((r, i) => op(r, clamp(f * 5.2 - i * 0.7)));
    }
    if (t >= at('maxp1') && t <= end('maxp1') + 0.3) {
      const f = clamp((t - at('maxp1')) / Math.max(2, end('maxp1') - at('maxp1')));
      attr(mpPath, 'stroke-dashoffset', (1 - easeOut(clamp(f * 1.8))).toFixed(4));
      op(mpDot, clamp((f - 0.2) * 4));
    }
  };
});
