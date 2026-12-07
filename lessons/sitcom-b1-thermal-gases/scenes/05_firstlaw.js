/* Scene 5: B.4 First Law of Thermodynamics & p-V Processes [HL].
   First Law Energy-Flow Piston (Q = ΔU + W, Heat IN = Energy UP + Push OUT),
   SHOWPIECE Animated 4-Process p-V Diagram Showcase (Isobaric, Isovolumetric, Isothermal, Adiabatic),
   Mnemonic Strip (Iso-BAR / Iso-CHOR / Iso-THERM / A-DIA-batic),
   Adiabat vs Isotherm Slope Zoom, Rapid Adiabatic Compression Pump Confessional,
   Isobaric Expansion Worked Example (+4000 J, +6000 J, +10 000 J), and Closed p-V Loops. */
scene('firstlaw', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('stage', ibphyStageBg(d.bg));
  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. First Law Energy-Flow & IB Sign Conventions ('hl1')
  const flG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, flG);
  const hlTag = chip(flG, 'HIGHER LEVEL · B.4', { size: 19, fill: '#7C3AED', stroke: '#FFFFFF', sw: 2, color: '#FFFFFF' });
  tr(hlTag, -225, -225, 1, -2);
  T(flG, 0, -172, 'FIRST LAW OF THERMODYNAMICS (IB SIGNS)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -320, y: -140, width: 640, height: 84, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, flG);
  T(flG, 0, -102, 'Q  =  ΔU  +  W', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(flG, 0, -68, 'Heat IN (+Q)  =  Energy UP (+ΔU)  +  Push OUT (+W)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Three sign convention cards
  [
    [-216, 'HEAT  Q', '+Q: supplied TO gas', '−Q: leaves gas', '#EF4444'],
    [0, 'INTERNAL  ΔU', 'ΔU = (3/2) nR ΔT', 'State function (T only!)', '#38BDF8'],
    [216, 'WORK  W', '+W: BY gas (expand)', '−W: ON gas (compress)', '#56D69B'],
  ].forEach(([x, title, l1, l2, col]) => {
    E('rect', { x: x - 98, y: -34, width: 196, height: 158, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, flG);
    T(flG, x, 0, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(flG, x, 42, l1, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(flG, x, 82, l2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  T(flG, 0, 178, 'Graphically:  W = signed area under P–V curve  (Isobaric: W = P ΔV)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 2. SHOWPIECE: Animated 4-Process P-V Diagram Showcase ('proc1' + 'proc2')
  const pvG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -186, 'FOUR FUNDAMENTAL THERMODYNAMIC PROCESSES [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: P-V graph (origin -310, 128; x to 15; y to -138)
  E('line', { x1: -310, y1: 128, x2: 20, y2: 128, stroke: '#94A3B8', 'stroke-width': 3 }, pvG);
  E('line', { x1: -310, y1: 128, x2: -310, y2: -140, stroke: '#94A3B8', 'stroke-width': 3 }, pvG);
  T(pvG, -145, 160, 'Volume V', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(pvG, -328, -132, 'P', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Common starting state at (-230, -82)
  const pIsobar = E('path', { d: 'M-230,-82 L-18,-82', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, pvG);
  const pIsochor = E('path', { d: 'M-230,-82 L-230,86', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, pvG);
  const pIsoth = E('path', { d: 'M-230,-82 Q-148,-18 -20,20', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, pvG);
  const pAdiab = E('path', { d: 'M-230,-82 Q-170,22 -55,86', fill: 'none', stroke: '#F06A8A', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, pvG);
  E('circle', { cx: -230, cy: -82, r: 7, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2 }, pvG);

  T(pvG, -110, -96, 'Isobaric (P const)', { size: 15, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(pvG, -242, 40, 'V\nconst', { size: 14, weight: 800, anchor: 'end', fill: '#38BDF8', lh: 16 });
  T(pvG, -70, 4, 'Isothermal', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pvG, -92, 112, 'Adiabatic (steeper!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  // Right: 4 compact process equation cards
  const pRows = [
    ['Iso-BAR (P const)', 'W = PΔV · Q = (5/2)PΔV', '#F5B731'],
    ['Iso-CHOR (V const)', 'W = 0 · Q = ΔU = (3/2)VΔP', '#38BDF8'],
    ['Iso-THERM (T const)', 'ΔU = 0 · Q = W (PV = const)', '#56D69B'],
    ['A-DIA-batic (Q = 0)', 'ΔU = −W · PV^(5/3) = const', '#F06A8A'],
  ].map(([name, eq, col], i) => {
    const r = G(pvG), y = -114 + i * 68;
    tr(r, 184, y);
    E('rect', { x: -148, y: -26, width: 296, height: 56, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, 0, -4, name, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(r, 0, 19, eq, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return r;
  });
  const pvFoot = T(pvG, 0, 202, 'Greek a-diabatos = "impassable" → ZERO thermal energy crosses the wall!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Adiabat vs Isotherm Slope Zoom ('adiab1')
  const adG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, adG);
  T(adG, 0, -174, 'WHY AN ADIABAT IS ALWAYS STEEPER THAN AN ISOTHERM', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (-290, 118) -> (25, 118) & (-290, -125)
  E('line', { x1: -290, y1: 118, x2: 35, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, adG);
  E('line', { x1: -290, y1: 118, x2: -290, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, adG);
  // Two faint isotherms T_high and T_low
  E('path', { d: 'M-240,-105 Q-145,-35 12,2', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5 }, adG);
  E('path', { d: 'M-240,12 Q-145,65 12,92', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, adG);
  // Steeper adiabat dropping from T_high to T_low
  const adLine = E('path', { d: 'M-240,-105 Q-170,12 -32,84', fill: 'none', stroke: '#F06A8A', 'stroke-width': 5.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, adG);
  E('circle', { cx: -240, cy: -105, r: 7, fill: '#FFFFFF' }, adG);
  T(adG, -55, -24, 'Isotherm T_H\n(P ∝ V⁻¹)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 20 });
  T(adG, -155, 80, 'Adiabat (Q = 0)\n(P ∝ V⁻⁵/³)', { size: 16, weight: 800, anchor: 'middle', fill: '#F06A8A', lh: 20 });
  T(adG, -20, 110, 'Lower isotherm T_L', { size: 14.5, weight: 700, anchor: 'middle', fill: '#38BDF8' });

  // Right explanation card
  E('rect', { x: 64, y: -120, width: 266, height: 245, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 2.5 }, adG);
  T(adG, 197, -84, 'ADIABATIC EXPANSION', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(adG, 197, -46, '• Q = 0, gas expands (+W)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(adG, 197, -14, '• ΔU = −W < 0  →  T drops!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(adG, 197, 22, '• Drops onto LOWER isotherm', { size: 16.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(adG, 197, 62, 'PV^(5/3) = const', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(adG, 197, 96, 'T V^(2/3) = const', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(adG, 0, 178, 'Same start point → Adiabat ALWAYS dives steeper than Isotherm!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Rapid Adiabatic Compression Pump Confessional ('pump1')
  const pmG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, pmG);
  T(pmG, 0, -162, 'RAPID ADIABATIC COMPRESSION (Q = 0)  →  HEATS UP!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Pump cylinder left
  E('rect', { x: -290, y: -88, width: 120, height: 210, rx: 10, fill: 'rgba(239,68,68,0.14)', stroke: '#CBD5E1', 'stroke-width': 4 }, pmG);
  const pmGas = E('rect', { x: -286, y: -50, width: 112, height: 168, fill: 'rgba(249,115,22,0.40)' }, pmG);
  const pmPlung = E('rect', { x: -286, y: -62, width: 112, height: 20, rx: 4, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2 }, pmG);
  const pmTh = thermometer(pmG, 155, '#EF4444'); tr(pmTh, -110, 112);
  // Explanation right
  E('rect', { x: -55, y: -112, width: 375, height: 245, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F97316', 'stroke-width': 2.5 }, pmG);
  T(pmG, 132, -74, 'BIKE PUMP & DIESEL ENGINE', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(pmG, 132, -34, 'Too fast for heat to escape: Q = 0', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pmG, 132, 4, 'Work done ON gas → W < 0', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(pmG, 132, 44, 'First Law: ΔU = −W > 0', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pmG, 132, 86, 'T spikes > 800 K in a diesel\nengine — ignites with NO spark!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 23 });

  // 5. Worked Isobaric Expansion ('isob1')
  const ibG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, ibG);
  T(ibG, 0, -178, 'WORKED EXAMPLE — ISOBARIC EXPANSION [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini P-V shaded rectangle on left
  E('line', { x1: -315, y1: 112, x2: -60, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, ibG);
  E('line', { x1: -315, y1: 112, x2: -315, y2: -115, stroke: '#94A3B8', 'stroke-width': 3 }, ibG);
  const wRect = E('rect', { x: -265, y: -42, width: 0, height: 154, fill: 'rgba(34,197,94,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, ibG);
  E('line', { x1: -265, y1: -42, x2: -95, y2: -42, stroke: '#FFE45C', 'stroke-width': 4.5 }, ibG);
  T(ibG, -180, 44, 'W = +4000 J', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ibG, -265, 138, '0.025', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(ibG, -95, 138, '0.045 m³', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(ibG, -245, -58, 'P = 2.0×10⁵ Pa', { size: 16, weight: 800, fill: '#FFE45C' });

  // Right 3-step boxes
  [
    ['(a) WORK DONE BY GAS', 'W = PΔV = (2.0×10⁵)(0.020) = +4000 J', '#56D69B', -124],
    ['(b) INTERNAL ENERGY', 'ΔU = (3/2)PΔV = 1.5(4000) = +6000 J', '#38BDF8', -20],
    ['(c) FIRST LAW HEAT', 'Q = ΔU + W = +10 000 J  (60% ΔU, 40% W)', '#FFE45C', 84],
  ].forEach(([h, eq, col, y]) => {
    E('rect', { x: -28, y, width: 356, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, ibG);
    T(ibG, 150, y + 32, h, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(ibG, 150, y + 64, eq, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // 6. Closed Cycles: Clockwise vs Anticlockwise ('cyc1')
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -174, 'CLOSED P–V CYCLES:  ΔU_cycle = 0  →  W_net = Q_H − Q_C', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Clockwise Heat Engine
  E('rect', { x: -322, y: -136, width: 306, height: 295, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, cycG);
  T(cycG, -169, -104, 'CLOCKWISE = HEAT ENGINE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('ellipse', { cx: -169, cy: 4, rx: 86, ry: 56, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', 'stroke-width': 4 }, cycG);
  const cwDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, cycG);
  T(cycG, -169, 10, 'W_net > 0', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cycG, -169, 98, 'Enclosed area = net work OUT', { size: 16, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(cycG, -169, 128, 'W_net = Q_H − Q_C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Anticlockwise Refrigerator / Heat Pump
  E('rect', { x: 16, y: -136, width: 306, height: 295, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cycG);
  T(cycG, 169, -104, 'ANTICLOCKWISE = FRIDGE', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('ellipse', { cx: 169, cy: 4, rx: 86, ry: 56, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 4 }, cycG);
  const ccwDot = E('circle', { r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, cycG);
  T(cycG, 169, 10, 'W_net < 0', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cycG, 169, 98, 'External work pumps heat', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(cycG, 169, 128, 'Cold → Hot via compressor', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycG, 0, 192, 'Exam strategy: draw a (ΔU, W, Q) table per leg & verify ΣΔU = 0!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('proc1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('proc2') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('adiab1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('pump1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('isob1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cyc1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(flG, at('hl1') + 0.05, end('hl1') + 0.2, 780, 385);
  d.pop(pvG, at('proc1') + 0.05, end('proc2') + 0.25, 780, 385);
  d.pop(adG, at('adiab1') + 0.05, end('adiab1') + 0.2, 780, 385);
  d.pop(pmG, at('pump1') + 0.05, end('pump1') + 0.2, 785, 375);
  d.pop(ibG, at('isob1') + 0.05, end('isob1') + 0.2, 780, 385);
  d.pop(cycG, at('cyc1') + 0.05, end('cyc1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('proc1') && t <= end('proc2') + 0.3) {
      const f = clamp((t - at('proc1')) / Math.max(1, end('proc1') - at('proc1')));
      attr(pIsobar, 'stroke-dashoffset', (1 - easeOut(clamp(f * 4))).toFixed(4));
      attr(pIsochor, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.2) * 4))).toFixed(4));
      attr(pIsoth, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.42) * 4))).toFixed(4));
      attr(pAdiab, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.65) * 4))).toFixed(4));
      pRows.forEach((r, i) => op(r, t >= at('proc2') ? 1 : clamp((f * 4.5) - i)));
      op(pvFoot, t >= at('proc2') ? 1 : 0.35);
    }
    if (t >= at('adiab1') && t <= end('adiab1') + 0.3) {
      const p = P(t, at('adiab1') + 0.2, 1.3, easeOut);
      attr(adLine, 'stroke-dashoffset', (1 - p).toFixed(4));
    }
    if (t >= at('pump1') && t <= end('pump1') + 0.3) {
      const p = wave(t - at('pump1'), 2.2);
      const y = lerp(-62, 34, p);
      attr(pmPlung, 'y', y); attr(pmGas, 'y', y + 18); attr(pmGas, 'height', 118 - (y + 18));
      pmTh.set(lerp(0.22, 0.94, p));
    }
    if (t >= at('isob1') && t <= end('isob1') + 0.3) {
      const p = P(t, at('isob1') + 0.15, 1.2, easeOut);
      attr(wRect, 'width', (170 * p).toFixed(1));
    }
    if (t >= at('cyc1') && t <= end('cyc1') + 0.3) {
      const a = (t * 1.4) % TAU;
      attr(cwDot, 'cx', -169 + Math.cos(a) * 86); attr(cwDot, 'cy', 4 + Math.sin(a) * 56);
      attr(ccwDot, 'cx', 169 + Math.cos(-a) * 86); attr(ccwDot, 'cy', 4 + Math.sin(-a) * 56);
    }
  };
});
