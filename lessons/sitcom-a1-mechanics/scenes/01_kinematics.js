/* Scene 1: A.1 Motion graphs & SUVAT.
   Scalars vs vectors, 3-graph Gradient/Area Decoder (s-t, v-t, a-t),
   SHOWPIECE Animated v-t Trapezium Proof of s = ut + ½at²,
   4-row SUVAT "Spot the Missing Letter" selector, Constant-Acceleration Rule,
   and Animated Braking Car Worked Example (u = 24.0 m s⁻¹, s = 72.0 m -> a = -4.00 m s⁻², t = 6.00 s). */
scene('kinematics', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux');

  // 1. Scalars vs Vectors ('scal1')
  const cScal = ibphyCompare(d.fg,
    { title: 'SCALARS (MAGNITUDE)', col: '#F5B731', body: '**Magnitude only**\n• **Distance**: total path length\n• **Speed**: rate of distance\n• Always ≥ 0' },
    { title: 'VECTORS (+ DIRECTION)', col: '#38BDF8', body: '**Magnitude + direction**\n• **Displacement s** (m)\n• **Velocity v = Δs/Δt** (m s⁻¹)\n• **Accel. a = Δv/Δt** (m s⁻²)\n• Turning alone accelerates!' },
    { w: 720 });

  // 2. Motion Graphs 3-Row Decoder ('graph1')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, grG);
  T(grG, 0, -168, 'MOTION GRAPHS — GRADIENT & AREA DECODER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Table headers
  E('rect', { x: -325, y: -135, width: 650, height: 42, rx: 8, fill: 'rgba(167,139,250,0.2)' }, grG);
  T(grG, -262, -106, 'GRAPH', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(grG, -78, -106, 'GRADIENT GIVES…', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(grG, 180, -106, 'AREA GIVES…', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const gRows = [
    ['s – t', 'Instantaneous velocity v', 'Not physically meaningful', '#38BDF8'],
    ['v – t', 'Instantaneous accel. a', 'Signed = Δs | Total = dist.', '#56D69B'],
    ['a – t', 'Rate of change (jerk)', 'Change in velocity Δv', '#F5B731'],
  ].map(([gName, grad, area, col], i) => {
    const r = G(grG), y = -48 + i * 84;
    tr(r, 0, y);
    E('rect', { x: -325, y: -32, width: 650, height: 68, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -262, 8, gName, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(r, -78, 7, grad, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(r, 180, 7, area, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    return r;
  });

  // 3. SHOWPIECE: Animated v-t Trapezium Proof of s = ut + ½at² ('area1')
  const areaG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, areaG);
  T(areaG, 0, -178, 'WHY s = ut + ½at² ?  AREA UNDER A v–t GRAPH', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin at (-250, 115), x to 60, y up to -125
  E('line', { x1: -250, y1: 115, x2: 85, y2: 115, stroke: '#94A3B8', 'stroke-width': 3 }, areaG);
  E('line', { x1: -250, y1: 115, x2: -250, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, areaG);
  T(areaG, 95, 121, 't', { size: 20, weight: 800, fill: '#E2E8F0' });
  T(areaG, -264, -124, 'v', { size: 20, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Rectangle ut: x=-250..40, y=15..115 (height 100)
  const rectU = E('rect', { x: -250, y: 15, width: 290, height: 100, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, areaG);
  const rectLbl = T(areaG, -105, 74, 'Rectangle = u t', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Triangle ½at²: (-250,15) -> (40,15) -> (40,-105)
  const triA = E('polygon', { points: '-250,15 40,15 40,-105', fill: 'rgba(245,183,49,0.30)', stroke: '#F5B731', 'stroke-width': 2.5 }, areaG);
  const triLbl = T(areaG, -48, -12, 'Triangle = ½·t·(at)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Velocity line from (-250,15) to (40,-105)
  const vLine = E('line', { x1: -250, y1: 15, x2: 40, y2: -105, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, areaG);
  T(areaG, -262, 22, 'u', { size: 21, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(areaG, -262, -98, 'v = u+at', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -250, y1: -105, x2: 40, y2: -105, stroke: '#56D69B', 'stroke-width': 1.5, 'stroke-dasharray': '5 5', opacity: 0.5 }, areaG);
  T(areaG, 40, 142, 't', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  // Right-side summary formula stack
  E('rect', { x: 112, y: -115, width: 222, height: 230, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, areaG);
  T(areaG, 223, -76, 'TOTAL AREA', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(areaG, 223, -34, 'Rect:  ut', { size: 20, weight: 700, anchor: 'middle', fill: '#38BDF8' });
  T(areaG, 223, 8, 'Tri:   ½at²', { size: 20, weight: 700, anchor: 'middle', fill: '#F5B731' });
  E('line', { x1: 132, y1: 30, x2: 314, y2: 30, stroke: '#64748B', 'stroke-width': 2 }, areaG);
  T(areaG, 223, 72, 's = ut + ½at²', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(areaG, 0, 188, 'Constant acceleration → straight v–t line → exact trapezium area!', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Four SUVAT Equations ('suvat1')
  const suvatSteps = ibphySteps(d.fg, 'SUVAT — SPOT THE MISSING LETTER', [
    ['NO s', '**v = u + at**   (velocity–time)'],
    ['NO v', '**s = ut + ½at²**   (displacement–time)'],
    ['NO t', '**v² = u² + 2as**   (velocity–displacement)'],
    ['NO a', '**s = ((u + v)/2)t**   (average velocity)'],
  ], { w: 720, stroke: IBPHY.accent });

  // 5. Constant Acceleration Only Warning ('const1')
  const cConst = ibphyCard(d.fg,
    '**CONSTANT ACCELERATION ONLY!**\n✗ Skydiver with air drag (a changes!)\n✗ Mass oscillating on a spring (a changes!)\n✓ Lock a **+ direction** first: upwards **+** → free fall **a = −9.81 m s⁻²**!',
    { w: 700, size: 24, tab: 'SUVAT BOUNDARY RULE', tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 6. Animated Braking Car Worked Example ('brake1' + 'brake2')
  const brkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, brkG);
  T(brkG, 0, -178, 'WORKED EXAMPLE — UNIFORM BRAKING CAR', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Road track
  E('rect', { x: -315, y: -62, width: 630, height: 14, rx: 4, fill: '#475569' }, brkG);
  E('line', { x1: -285, y1: -34, x2: 275, y2: -34, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, brkG);
  T(brkG, -5, -10, 's = 72.0 m', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Car sprite
  const carG = G(brkG);
  E('rect', { x: -42, y: -38, width: 84, height: 26, rx: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, carG);
  E('path', { d: 'M-24,-38 L-12,-56 L18,-56 L28,-38 Z', fill: '#BAE6FD', stroke: '#FFFFFF', 'stroke-width': 2 }, carG);
  E('circle', { cx: -24, cy: -10, r: 10, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3 }, carG);
  E('circle', { cx: 24, cy: -10, r: 10, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3 }, carG);
  tr(carG, -255, -62);

  // Knowns pills
  T(brkG, -220, -134, 'u = 24.0 m s⁻¹', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(brkG, 0, -134, 'v = 0 m s⁻¹', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brkG, 220, -134, 's = 72.0 m', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 1 box
  const bStep1 = G(brkG);
  E('rect', { x: -315, y: 16, width: 630, height: 82, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, bStep1);
  T(bStep1, 0, 50, 'No t →  v² = u² + 2as  →  0 = 24.0² + 2a(72.0)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bStep1, 0, 82, '144a = −576   →   a = −4.00 m s⁻²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 2 box
  const bStep2 = G(brkG);
  E('rect', { x: -315, y: 114, width: 630, height: 82, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, bStep2);
  T(bStep2, 0, 148, 'No a →  s = ((u + v)/2)t  →  72.0 = 12.0 t  →  t = 6.00 s', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bStep2, 0, 180, 'Check with v = u + at:  24.0 + (−4.00)(6.00) = 0  ✓', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('graph1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('area1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('suvat1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('const1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('brake1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cScal, at('scal1') + 0.05, end('scal1') + 0.2, 780, 380);
  d.pop(grG, at('graph1') + 0.05, end('graph1') + 0.2, 780, 380);
  d.pop(areaG, at('area1') + 0.05, end('area1') + 0.25, 780, 385);
  d.pop(suvatSteps, at('suvat1') + 0.05, end('suvat1') + 0.2, 780, 385);
  d.pop(cConst, at('const1') + 0.05, end('const1') + 0.2, 785, 375);
  d.pop(brkG, at('brake1') + 0.05, end('brake2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('graph1') && t <= end('graph1') + 0.3) {
      const f = clamp((t - at('graph1')) / Math.max(1, end('graph1') - at('graph1')));
      gRows.forEach((r, i) => op(r, clamp((f * 3.4) - i)));
    }
    if (t >= at('area1') && t <= end('area1') + 0.3) {
      const f = clamp((t - at('area1')) / Math.max(1, end('area1') - at('area1')));
      attr(vLine, 'stroke-dashoffset', (1 - easeOut(clamp(f * 2.5))).toFixed(4));
      const rp = easeOut(clamp((f - 0.25) / 0.3));
      const tp = easeOut(clamp((f - 0.55) / 0.3));
      op(rectU, rp); op(rectLbl, rp);
      op(triA, tp); op(triLbl, tp);
    }
    if (t >= at('suvat1') && t <= end('suvat1') + 0.3) {
      const f = clamp((t - at('suvat1')) / Math.max(1, end('suvat1') - at('suvat1')));
      suvatSteps.step(1 + f * 4.5);
    }
    if (t >= at('brake1')) {
      const p1 = clamp((t - at('brake1')) / Math.max(1, end('brake1') - at('brake1')));
      // Uniform deceleration: x(p) = x0 + dx * (2p - p^2)
      const q = 2 * p1 - p1 * p1;
      tr(carG, lerp(-255, 240, q), -62);
      op(bStep1, clamp(p1 * 3));
      const p2 = P(t, at('brake2') + 0.05, 0.45, easeOut);
      op(bStep2, p2);
    }
  };
});
