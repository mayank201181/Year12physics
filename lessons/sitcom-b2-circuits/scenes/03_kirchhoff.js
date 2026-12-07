/* Scene 3: B.5 Kirchhoff's laws & networks.
   Animated Junction Rule (KCL, charge conservation), Loop Rule (KVL, energy conservation),
   Series vs Parallel rules + three 12 Ω resistors puzzle (8.0 Ω),
   SHOWPIECE Animated Mixed Network (18 V, 3.0 Ω series + 4.0 Ω || 12.0 Ω -> 3.0 A, 9.0 V, 2.25 A + 0.75 A)
   with live kit wire() current dots, Ideal vs Non-Ideal Meters + Short-Circuit Switch,
   and Non-Ideal Voltmeter Loading Worked Example (10 kΩ meter drops 6.0 V to 4.0 V). */
scene('kirchhoff', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Animated Junction Rule (KCL) ('kcl1')
  const kclG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, kclG);
  T(kclG, 0, -172, "KIRCHHOFF'S 1ST LAW (JUNCTION RULE):  ΣI = 0", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wIn = wire(kclG, [[-295, -20], [-20, -20]], { color: '#38BDF8', width: 6, dot: 6, dotColor: '#FFE45C', spacing: 46 });
  const wTop = wire(kclG, [[-20, -20], [85, -100], [295, -100]], { color: '#56D69B', width: 5, dot: 5.5, dotColor: '#56D69B', spacing: 50 });
  const wBot = wire(kclG, [[-20, -20], [85, 60], [295, 60]], { color: '#F5B731', width: 5, dot: 5, dotColor: '#F5B731', spacing: 68 });
  E('circle', { cx: -20, cy: -20, r: 12, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, kclG);
  T(kclG, -20, -44, 'Node A', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(kclG, -165, -44, 'I_in = 3.0 A →', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(kclG, 195, -120, 'I₁ = 2.0 A  (3 Ω) →', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kclG, 195, 36, 'I₂ = 1.0 A  (6 Ω) →', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F5B731' });

  E('rect', { x: -322, y: 108, width: 644, height: 86, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, kclG);
  T(kclG, 0, 142, 'CONSERVATION OF ELECTRIC CHARGE:  3.0 A = 2.0 A + 1.0 A', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kclG, 0, 174, 'Current is NEVER "used up" around a loop — charge stays conserved!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Loop Rule (KVL) ('kvl1')
  const kvlG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, kvlG);
  T(kvlG, 0, -172, "KIRCHHOFF'S 2ND LAW (LOOP RULE):  Σε = ΣIR", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Potential elevation bar chart around a 12 V loop (2 Ω + 2 Ω -> 6 V + 6 V)
  E('line', { x1: -295, y1: 68, x2: 295, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, kvlG);
  T(kvlG, -305, 74, '0 V', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1' });
  T(kvlG, -305, -106, '12 V', { size: 16, weight: 700, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -295, y1: -112, x2: 295, y2: -112, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, kvlG);
  // Step path: climb +12V across cell, flat wire, drop -6V across R1, flat, drop -6V across R_p, return 0V
  const kvlPath = E('path', { d: 'M-270,68 L-210,-112 L-70,-112 L-10,-22 L125,-22 L185,68 L270,68', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, kvlG);
  T(kvlG, -238, -28, '+12 V\nCell', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kvlG, -36, -78, '−6.0 V (R₁)', { size: 17, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(kvlG, 182, 16, '−6.0 V (R_p)', { size: 17, weight: 800, anchor: 'start', fill: '#38BDF8' });

  E('rect', { x: -322, y: 108, width: 644, height: 86, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, kvlG);
  T(kvlG, 0, 142, 'CONSERVATION OF ENERGY:  +12 V − 6.0 V − 6.0 V = 0 V', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kvlG, 0, 174, 'Like hiking a mountain loop back to camp: every climb matches descents!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Series vs Parallel + Three 12 Ω Resistors Puzzle ('sp1')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -180, 'SERIES VS PARALLEL NETWORKS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -330, y: -146, width: 318, height: 204, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.5 }, spG);
  T(spG, -171, -110, 'SERIES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, -171, -72, '• Same current I', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spG, -171, -38, '• V splits: V = V₁ + V₂', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spG, -171, 2, 'R_s = R₁ + R₂ + …', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spG, -171, 36, '(> largest resistor)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 12, y: -146, width: 318, height: 204, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spG);
  T(spG, 171, -110, 'PARALLEL', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(spG, 171, -72, '• Same V · I₁/I₂ = R₂/R₁', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spG, 171, -38, '• 1/R_p = 1/R₁ + 1/R₂ + …', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spG, 171, 2, 'Two: R₁R₂/(R₁+R₂) · N: R/N', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 171, 36, '(< smallest branch!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom puzzle box: three 12 Ω -> 8.0 Ω
  E('rect', { x: -330, y: 76, width: 660, height: 120, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, spG);
  T(spG, 0, 110, 'THREE 12 Ω RESISTORS PUZZLE  →  MAKE 8.0 Ω:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, 146, '(12 + 12) = 24 Ω  in parallel with 12 Ω:  1/24 + 1/12 = 3/24 → R_p = 8.0 Ω!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spG, 0, 178, 'Extra parallel branch opens a new path → ideal cell supplies MORE total I!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. SHOWPIECE: Animated Mixed Series-Parallel Network ('mix1' + 'mix2')
  const mxG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, mxG);
  T(mxG, 0, -186, 'MIXED CIRCUIT — COLLAPSE INSIDE-OUT, THEN UNFOLD', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated circuit wires (top rail y=-118, lower parallel y=-40, return y=34)
  const wMain = wire(mxG, [[-268, -52], [-268, -118], [-15, -118]], { color: '#F2F7FA', width: 4, dot: 5, dotColor: '#FFE45C', spacing: 46 });
  const wP1 = wire(mxG, [[-15, -118], [285, -118], [285, 34]], { color: '#56D69B', width: 4, dot: 4.5, dotColor: '#56D69B', spacing: 44 });
  const wP2 = wire(mxG, [[-15, -118], [-15, -40], [285, -40]], { color: '#38BDF8', width: 4, dot: 4.5, dotColor: '#38BDF8', spacing: 70 });
  const wRet = wire(mxG, [[285, 34], [-268, 34], [-268, -24]], { color: '#F2F7FA', width: 4, dot: 5, dotColor: '#FFE45C', spacing: 46 });

  // Cell symbol on left vertical wire (-268, -38)
  E('rect', { x: -288, y: -56, width: 40, height: 34, fill: '#0F172A' }, mxG);
  E('line', { x1: -291, y1: -50, x2: -245, y2: -50, stroke: '#FFFFFF', 'stroke-width': 4 }, mxG);
  E('line', { x1: -281, y1: -36, x2: -255, y2: -36, stroke: '#FFFFFF', 'stroke-width': 7 }, mxG);
  T(mxG, -298, -34, '18 V', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Series resistor 3.0 Ω at (-142, -118)
  E('rect', { x: -187, y: -133, width: 90, height: 30, rx: 5, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, mxG);
  T(mxG, -142, -112, '3.0 Ω', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mxG, -142, -142, 'I = 3.0 A · 9.0 V', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top parallel resistor 4.0 Ω at (130, -118)
  E('rect', { x: 85, y: -133, width: 90, height: 30, rx: 5, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 3 }, mxG);
  T(mxG, 130, -112, '4.0 Ω', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lblI4 = T(mxG, 130, -142, 'I₄ = 2.25 A', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom parallel resistor 12.0 Ω at (130, -40)
  E('rect', { x: 85, y: -55, width: 90, height: 30, rx: 5, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, mxG);
  T(mxG, 130, -34, '12.0 Ω', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lblI12 = T(mxG, 130, -8, 'I₁₂ = 0.75 A  (V_p = 9.0 V)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Junction dots
  E('circle', { cx: -15, cy: -118, r: 5.5, fill: '#EF4444' }, mxG);
  E('circle', { cx: 285, cy: -40, r: 5.5, fill: '#EF4444' }, mxG);

  // Bottom working steps
  const mStep1 = G(mxG);
  E('rect', { x: -326, y: 54, width: 652, height: 72, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, mStep1);
  T(mStep1, 0, 84, '1. Collapse:  R_p = (4.0 × 12.0)/(4.0 + 12.0) = 3.0 Ω   →   R_tot = 3.0 + 3.0 = 6.0 Ω', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mStep1, 0, 114, '2. Total current:  I_tot = 18 / 6.0 = 3.0 A', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mStep2 = G(mxG);
  E('rect', { x: -326, y: 136, width: 652, height: 74, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, mStep2);
  T(mStep2, 0, 166, '3. Unfold:  V_p = 3.0 × 3.0 = 9.0 V   →   I₁₂ = 9.0/12.0 = 0.75 A,  I₄ = 2.25 A', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mStep2, 0, 196, 'KCL junction check:  2.25 A + 0.75 A = 3.0 A  ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Ideal vs Non-Ideal Meters & Short-Circuit Switch ('meter1')
  const cMet = ibphyCompare(d.fg,
    { title: 'IDEAL AMMETER (SERIES)', col: '#56D69B', body: '• Resistance **R_A = 0 Ω**\n• Wired in **series** (same I)\n• Zero voltage drop!\n• Real ammeter adds small R, lowering I slightly' },
    { title: 'IDEAL VOLTMETER (PARALLEL)', col: '#38BDF8', body: '• Resistance **R_V → ∞**\n• Wired in **parallel** (same V)\n• Steals zero current!\n• Parallel closed switch = **0 V short circuit** (lamp off, I ↑)' },
    { w: 720 });

  // 6. Non-Ideal Voltmeter Loading Worked Example ('load1')
  const ldG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, ldG);
  T(ldG, 0, -172, 'NON-IDEAL VOLTMETER LOADING EFFECT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ldG, 0, -134, 'Two 10 kΩ series resistors on 12.0 V  +  10 kΩ voltmeter across lower R', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Left: Unloaded (6.0 V) vs Right: Loaded (4.0 V)
  E('rect', { x: -326, y: -102, width: 298, height: 186, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ldG);
  T(ldG, -177, -64, 'UNLOADED (Ideal V)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ldG, -177, -22, '10 kΩ  +  10 kΩ', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ldG, -177, 18, 'Equal split of 12.0 V:', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ldG, -177, 58, 'True p.d. = 6.0 V', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  arrow(ldG, -22, -8, 22, -8, { color: '#FFE45C', width: 5, head: 14 });

  E('rect', { x: 28, y: -102, width: 298, height: 186, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, ldG);
  T(ldG, 177, -64, 'LOADED (10 kΩ Meter)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(ldG, 177, -22, '10 kΩ ∥ 10 kΩ = 5.0 kΩ', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ldG, 177, 18, '10 kΩ + 5.0 kΩ = 15 kΩ total', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ldG, 177, 58, 'Reads 4.0 V! (−2.0 V)', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: -326, y: 106, width: 652, height: 84, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2 }, ldG);
  T(ldG, 0, 140, 'V_m = 12.0 × 5.0 / (10.0 + 5.0) = 4.0 V', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ldG, 0, 172, 'Finite meter resistance lowers branch resistance → always reads LOWER!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('kvl1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sp1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('mix1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('meter1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('load1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(kclG, at('kcl1') + 0.05, end('kcl1') + 0.25, 780, 380);
  d.pop(kvlG, at('kvl1') + 0.05, end('kvl1') + 0.25, 780, 380);
  d.pop(spG, at('sp1') + 0.05, end('sp1') + 0.25, 780, 385);
  d.pop(mxG, at('mix1') + 0.05, end('mix2') + 0.25, 780, 385);
  d.pop(cMet, at('meter1') + 0.05, end('meter1') + 0.2, 780, 380);
  d.pop(ldG, at('load1') + 0.05, end('load1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('kcl1') && t <= end('kcl1') + 0.3) {
      const dt = t - at('kcl1');
      wIn.upd(dt, 72); wTop.upd(dt, 54); wBot.upd(dt, 30);
    }
    if (t >= at('kvl1') && t <= end('kvl1') + 0.3) {
      const f = clamp((t - at('kvl1')) / Math.max(2, end('kvl1') - at('kvl1') - 0.6));
      attr(kvlPath, 'stroke-dashoffset', (1 - easeOut(clamp(f * 1.3))).toFixed(4));
    }
    if (t >= at('mix1') && t <= end('mix2') + 0.3) {
      const dt = t - at('mix1');
      wMain.upd(dt, 68); wP1.upd(dt, 52); wP2.upd(dt, 24); wRet.upd(dt, 68);
      op(mStep1, P(t, at('mix1') + 0.06, 0.45, easeOut));
      const p2 = P(t, at('mix2') + 0.06, 0.45, easeOut);
      op(mStep2, p2); op(lblI4, p2); op(lblI12, p2);
    }
  };
});
