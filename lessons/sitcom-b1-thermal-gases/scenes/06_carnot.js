/* Scene 6: B.4 Carnot Heat Engines, Efficiency, Entropy & The Second Law [HL].
   Thermal Efficiency η = W_net / Q_H (denominator trap!), SHOWPIECE Dual Animated Carnot Cycle
   (A->B->C->D->A) + Reservoir Energy Flow Diagram, Carnot Ceiling η = 1 - T_C/T_H (800 K/300 K = 62.5%),
   Clausius & Boltzmann Entropy + Microstate Expansion Animation, 3 Forms of the Second Law,
   Worked 600 K/300 K Carnot vs Irreversible Conduction Compare, and Fridge/Freezing Puddle Confessional. */
scene('carnot', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('stage', ibphyStageBg(d.bg));
  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Heat Engine Efficiency & Denominator Rule ('eng1')
  const cEng = ibphyCard(d.fg,
    '**THERMAL EFFICIENCY OF ANY HEAT ENGINE:**\n**η = W_net / Q_H = (Q_H − Q_C) / Q_H = 1 − Q_C / Q_H**\n• **Q_H** = ONLY total **heat INPUT** (sum legs with **Q > 0**!)\n• **TRAP:** NEVER divide by **Q_net** — that would falsely give η = 100%!',
    { w: 710, size: 23, tab: 'HEAT ENGINE EFFICIENCY [HL]', tabCol: '#7C3AED', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Dual Animated Carnot Cycle + Heat Engine Reservoir Flow ('carn1')
  const cnG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, cnG);
  T(cnG, 0, -188, 'THE CARNOT CYCLE & HEAT ENGINE FLOW [HL]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Carnot P-V diagram (axes origin -320, 140; x to 95; y to -145)
  E('line', { x1: -320, y1: 140, x2: 100, y2: 140, stroke: '#94A3B8', 'stroke-width': 3 }, cnG);
  E('line', { x1: -320, y1: 140, x2: -320, y2: -145, stroke: '#94A3B8', 'stroke-width': 3 }, cnG);
  T(cnG, -110, 172, 'Volume V', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(cnG, -338, -135, 'P', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Carnot vertices: A(-252,-106), B(-76,-42), C(48,86), D(-176,34)
  const fillLoop = E('path', { d: 'M-252,-106 Q-165,-72 -76,-42 Q-12,24 48,86 Q-64,66 -176,34 Q-218,-36 -252,-106 Z', fill: 'rgba(56,189,248,0.22)' }, cnG);
  E('path', { d: 'M-252,-106 Q-165,-72 -76,-42', fill: 'none', stroke: '#EF4444', 'stroke-width': 4.5 }, cnG);
  E('path', { d: 'M-76,-42 Q-12,24 48,86', fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5 }, cnG);
  E('path', { d: 'M48,86 Q-64,66 -176,34', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, cnG);
  E('path', { d: 'M-176,34 Q-218,-36 -252,-106', fill: 'none', stroke: '#14B8A6', 'stroke-width': 4.5 }, cnG);

  [[-252, -106, 'A', '#EF4444', -14, -8], [-76, -42, 'B', '#A78BFA', 14, -8], [48, 86, 'C', '#38BDF8', 14, 14], [-176, 34, 'D', '#14B8A6', -18, 14]].forEach(([x, y, lbl, col, dx, dy]) => {
    E('circle', { cx: x, cy: y, r: 5.5, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, cnG);
    T(cnG, x + dx, y + dy, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(cnG, -146, -112, '1. Isoth. T_H (Q_H in →)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cnG, 40, -2, '2. Adiab.\n(Q=0) ↘', { size: 14, weight: 800, anchor: 'middle', fill: '#C4B5FD', lh: 17 });
  T(cnG, -70, 106, '← 3. Isoth. T_C (Q_C out)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cnG, -264, -10, '4. Adiab.\n↖ (Q=0)', { size: 14, weight: 800, anchor: 'middle', fill: '#5EEAD4', lh: 17 });
  T(cnG, -110, 6, 'Shaded area\nW_net = Q_H − Q_C', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 19 });

  // Animated dot tracing Carnot loop
  const carDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, cnG);

  // Right: Reservoir Energy Flow Diagram (x = 128..338)
  E('rect', { x: 126, y: -146, width: 212, height: 294, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, cnG);
  E('rect', { x: 148, y: -126, width: 168, height: 42, rx: 10, fill: 'rgba(239,68,68,0.24)', stroke: '#EF4444', 'stroke-width': 2.5 }, cnG);
  T(cnG, 232, -99, 'Hot Reservoir T_H', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('circle', { cx: 212, cy: -2, r: 30, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, cnG);
  T(cnG, 212, 4, 'Engine', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 148, y: 84, width: 168, height: 42, rx: 10, fill: 'rgba(56,189,248,0.24)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cnG);
  T(cnG, 232, 111, 'Cold Reservoir T_C', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  arrow(cnG, 212, -82, 212, -34, { color: '#EF4444', width: 5, head: 13 });
  T(cnG, 184, -54, 'Q_H', { size: 16.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  arrow(cnG, 244, -2, 314, -2, { color: '#56D69B', width: 5, head: 13 });
  T(cnG, 286, -16, 'W_net', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(cnG, 212, 30, 212, 80, { color: '#38BDF8', width: 5, head: 13 });
  T(cnG, 184, 62, 'Q_C', { size: 16.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });

  T(cnG, 0, 204, 'Adiabats are steeper than isotherms · Maximum work between T_H and T_C!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Carnot Ceiling & 800 K / 300 K Power Plant ('ceil1')
  const cCeil = ibphyCard(d.fg,
    '**CARNOT EFFICIENCY CEILING (KELVIN ONLY!):**\n**η_Carnot = 1 − T_C / T_H**\n• Coal plant (**800 K** steam, **300 K** river): **η ≤ 1 − 300/800 = 62.5%**!\n• **Strategy:** Lowering **T_C** by **ΔT** lifts **η** MORE than raising **T_H** by **ΔT**!',
    { w: 710, size: 23, tab: 'UNBREAKABLE CEILING [HL]', tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 4. Clausius & Boltzmann Entropy + Microstate Expansion ('ent1')
  const enG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, enG);
  T(enG, 0, -174, 'ENTROPY S (J K⁻¹) — ENERGY DISPERSAL & MICROSTATES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top two formula cards
  E('rect', { x: -322, y: -140, width: 308, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, enG);
  T(enG, -168, -108, 'MACROSCOPIC (CLAUSIUS)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(enG, -168, -70, 'ΔS = ΔQ / T', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(enG, -168, -42, 'Reversible isothermal (T in K!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 14, y: -140, width: 308, height: 112, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2.5 }, enG);
  T(enG, 168, -108, 'MICROSCOPIC (BOLTZMANN)', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(enG, 168, -70, 'S = k_B ln Ω', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(enG, 168, -42, 'Ω = number of microstates', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Bottom animated partition-removal box showing microstates multiplying
  E('rect', { x: -322, y: -4, width: 644, height: 186, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, enG);
  E('rect', { x: -292, y: 24, width: 320, height: 130, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#CBD5E1', 'stroke-width': 3 }, enG);
  const wall = E('line', { x1: -132, y1: 24, x2: -132, y2: 154, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, enG);
  const rr = rng(88), mDots = [];
  for (let i = 0; i < 14; i++) {
    const x0 = -278 + rr() * 130, y0 = 38 + rr() * 102, x1 = -278 + rr() * 290, y1 = 38 + rr() * 102;
    mDots.push({ el: E('circle', { cx: x0, cy: y0, r: 7, fill: ball('#5EEAD4', '#0F766E') }, enG), x0, y0, x1, y1 });
  }
  T(enG, 178, 56, 'Partition removed:', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(enG, 178, 92, 'Gas spreads spontaneously', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(enG, 178, 128, 'Ω multiplies  →  ΔS > 0!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Three Equivalent Forms of the Second Law ('sec1')
  const secSteps = ibphySteps(d.fg, 'SECOND LAW OF THERMODYNAMICS — THREE FORMS [HL]', [
    ['ENTROPY', 'Isolated **ΔS_total ≥ 0** (0 only if reversible)'],
    ['KELVIN', 'No cyclic engine turns heat **100% into work**'],
    ['CLAUSIUS', 'Heat never flows **cold → hot** without work'],
  ], { w: 720, stroke: IBPHY.gold });

  // 6. Worked 600 K / 300 K Carnot vs Direct Conduction ('ex1')
  const cEx = ibphyCompare(d.fg,
    { title: 'REVERSIBLE CARNOT (600K/300K)', col: '#56D69B',
      body: '**Q_H = 1200 J**, **η = 1−300/600 = 50%**\n• **W_net = 600 J**, **Q_C = 600 J**\n• ΔS = −1200/600 + 600/300\n• **ΔS_total = −2.0 + 2.0 = 0 J K⁻¹**' },
    { title: 'IRREVERSIBLE CONDUCTION', col: '#F06A8A',
      body: 'Direct **1200 J** flow: **600 K → 300 K**\n• **W_net = 0 J**, all 1200 J → cold!\n• ΔS = −1200/600 + 1200/300\n• **ΔS_total = −2.0 + 4.0 = +2.0 J K⁻¹ > 0!**' },
    { w: 720 });

  // 7. Freezing Puddle & Refrigerator Confessional ('fridge1')
  const cFridge = ibphyCard(d.fg,
    '**WHY A FRIDGE DOES NOT BREAK THE SECOND LAW:**\n• Local entropy drops (**4 °C** interior or freezing ice: **ΔS_local < 0**)\n• Yet compressor work **W_in** dumps **Q_H = Q_C + W_in** into the room\n• **ΔS_surroundings > |ΔS_local|** → **ΔS_universe > 0** always wins!',
    { w: 700, size: 23, tab: 'LOCAL vs UNIVERSE ENTROPY', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  d.shot(0, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('carn1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ceil1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ent1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sec1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fridge1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cEng, at('eng1') + 0.05, end('eng1') + 0.2, 785, 375);
  d.pop(cnG, at('carn1') + 0.05, end('carn1') + 0.25, 780, 385);
  d.pop(cCeil, at('ceil1') + 0.05, end('ceil1') + 0.2, 780, 380);
  d.pop(enG, at('ent1') + 0.05, end('ent1') + 0.2, 780, 385);
  d.pop(secSteps, at('sec1') + 0.05, end('sec1') + 0.2, 780, 385);
  d.pop(cEx, at('ex1') + 0.05, end('ex1') + 0.2, 780, 380);
  d.pop(cFridge, at('fridge1') + 0.05, end('fridge1') + 0.3, 785, 375);

  // Quad bezier helper for Carnot dot
  const qBez = (p0, pc, p1, u) => {
    const m = 1 - u;
    return [m * m * p0[0] + 2 * m * u * pc[0] + u * u * p1[0], m * m * p0[1] + 2 * m * u * pc[1] + u * u * p1[1]];
  };
  const cLegs = [
    [[-252, -106], [-165, -72], [-76, -42]],
    [[-76, -42], [-12, 24], [48, 86]],
    [[48, 86], [-64, 66], [-176, 34]],
    [[-176, 34], [-218, -36], [-252, -106]],
  ];

  return t => {
    d.upd(t);
    if (t >= at('carn1') && t <= end('carn1') + 0.3) {
      const cyc = ((t - at('carn1')) * 0.22) % 1;
      const idx = Math.min(3, Math.floor(cyc * 4)), u = (cyc * 4) - idx;
      const [x, y] = qBez(cLegs[idx][0], cLegs[idx][1], cLegs[idx][2], u);
      attr(carDot, 'cx', x); attr(carDot, 'cy', y);
      op(fillLoop, 0.7 + 0.3 * wave(t, 1.8));
    }
    if (t >= at('ent1') && t <= end('ent1') + 0.3) {
      const p = P(t, at('ent1') + 0.8, 1.8, ease);
      op(wall, 1 - p);
      mDots.forEach(m => { attr(m.el, 'cx', lerp(m.x0, m.x1, p)); attr(m.el, 'cy', lerp(m.y0, m.y1, p)); });
    }
    if (t >= at('sec1') && t <= end('sec1') + 0.3) {
      const f = clamp((t - at('sec1')) / Math.max(1, end('sec1') - at('sec1')));
      secSteps.step(1 + f * 3.4);
    }
  };
});
