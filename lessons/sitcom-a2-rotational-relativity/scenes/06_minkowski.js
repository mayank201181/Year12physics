/* Scene 6: A.5 Lorentz transformations, velocity addition & Minkowski spacetime diagrams [HL].
   Animated Train & Two Lightning Bolts -> Full Lorentz Transformations -> Relativistic Velocity Addition ->
   Head-On Ships Worked Example (−0.946c) -> Invariant Spacetime Interval (Δs)² + Event B Verification ->
   SHOWPIECE Live Animated Minkowski Spacetime Diagram (45° light cone, scissoring ct'/x', Event B before A!). */
scene('minkowski', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Animated Train & Two Lightning Bolts ('train1')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, trG);
  T(trG, 0, -168, 'RELATIVITY OF SIMULTANEITY: TRAIN & LIGHTNING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Track
  E('line', { x1: -315, y1: 35, x2: 315, y2: 35, stroke: '#64748B', 'stroke-width': 5 }, trG);
  // Moving train car
  const trCar = G(trG); tr(trCar, -50, -18);
  E('rect', { x: -165, y: -42, width: 330, height: 84, rx: 14, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3.5 }, trCar);
  E('circle', { cx: 0, cy: -8, r: 12, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, trCar);
  T(trCar, 0, 28, 'Midpoint passenger (v →)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Lightning bolts at rear (-225) & front (+185) in platform frame
  const bRear = bolt(trG, 0.55, '#FFE45C'); tr(bRear, -225, -104, 0.55);
  const bFront = bolt(trG, 0.55, '#FFE45C'); tr(bFront, 185, -104, 0.55);
  // Expanding light pulses toward midpoint
  const pRear = E('circle', { cx: -225, cy: -18, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  const pFront = E('circle', { cx: 185, cy: -18, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  E('rect', { x: -322, y: 66, width: 644, height: 118, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, trG);
  T(trG, 0, 102, 'Platform: bolts strike SIMULTANEOUSLY (both flashes arrive together).', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(trG, 0, 134, 'Passenger moves TOWARD front flash & AWAY from rear flash:', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(trG, 0, 166, 'Front flash hits FIRST  ⇒  Front bolt struck EARLIER in S′!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Full Lorentz Coordinate Transformations ('lor1')
  const lorG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, lorG);
  T(lorG, 0, -168, 'LORENTZ TRANSFORMATIONS  (S′ MOVES AT +v ALONG +x)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -124, width: 644, height: 120, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, lorG);
  T(lorG, 0, -76, 'x′ = γ (x − vt)        ·        t′ = γ (t − vx / c²)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lorG, 0, -30, 'Symmetric form (β = v/c):   x′ = γ(x − βct)   ·   ct′ = γ(ct − βx)', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -322, y: 18, width: 644, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, lorG);
  T(lorG, 0, 56, 'Simultaneity split:  Δt = 0, Δx ≠ 0  ⇒  Δt′ = −γ v Δx / c² ≠ 0!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lorG, 0, 92, 'Inverse (S′ → S): swap primed/unprimed & flip v → −v (+vt′, +vx′/c²)', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const lorChip = chip(lorG, 'Also valid for coordinate intervals Δx′ and Δt′!', { size: 19, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(lorChip, 0, 162);

  // 3. Relativistic Velocity Addition ('vel1')
  const velCard = ibphyCard(d.fg,
    '**RELATIVISTIC VELOCITY ADDITION:**\n• From **S → S′**:   **u′ = (u − v) / (1 − uv / c²)**\n• Inverse (**S′ → S**, flip v → −v):   **u = (u′ + v) / (1 + u′v / c²)**\n\n**LIGHT BEAM CHECK (u = c):**\n**u′ = (c − v) / (1 − v/c) = c**   —   nothing ever exceeds **c**!',
    { w: 715, size: 24, tab: 'VELOCITY ADDITION [HL]', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 4. Worked Example: Head-On Ships ('ships1')
  const shSteps = ibphySteps(d.fg, 'WORKED EXAMPLE: HEAD-ON SHIPS (+0.80c vs −0.60c)', [
    ['SET FRAME', 'S′ = Ship A (**v = +0.80c**); Ship B has **u = −0.60c** in S'],
    ['FORMULA', '**u′ = (−0.60c − 0.80c) / (1 − (−0.60)(0.80))**'],
    ['COMPUTE', '**u′ = −1.40c / (1 + 0.48) = −1.40c / 1.48 ≈ −0.946c**'],
    ['TRAP CHECK', 'Speed **0.946c < c** (NEVER Galilean 1.40c closing speed!)'],
  ], { w: 725, stroke: '#EF4444' });

  // 5. Invariant Spacetime Interval & Event B Check ('inv1' + 'inv2')
  const invG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, invG);
  const invHead = T(invG, 0, -176, 'THE INVARIANT SPACETIME INTERVAL  (Δs)²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -138, width: 644, height: 64, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 3 }, invG);
  T(invG, 0, -96, '(Δs)²  =  (cΔt)² − (Δx)²  =  (cΔt′)² − (Δx′)²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // 3 classification badges
  const cats = [
    [-216, '(Δs)² > 0', 'TIMELIKE', 'Causal link ok\nΔt₀ = Δs / c', '#56D69B'],
    [0, '(Δs)² = 0', 'LIGHTLIKE', 'Null interval\nLight ray path', '#FFE45C'],
    [216, '(Δs)² < 0', 'SPACELIKE', 'No causal link\nOrder can flip!', '#F472B6'],
  ];
  const catG = G(invG);
  cats.forEach(([cx, cond, name, sub, col]) => {
    E('rect', { x: cx - 100, y: -52, width: 200, height: 142, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, catG);
    T(catG, cx, -20, cond, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(catG, cx, 12, name, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(catG, cx, 44, sub, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  // Event B verification box (highlights on inv2)
  const verBox = G(invG);
  E('rect', { x: -322, y: 106, width: 644, height: 98, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, verBox);
  T(verBox, 0, 136, 'WORKED CHECK (v = 0.60c, γ = 1.25 · Event B: x = 500 m, ct = 1000 m):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(verBox, 0, 166, 'x′ = 1.25(500 − 600) = −125 m   ·   ct′ = 1.25(1000 − 300) = 875 m', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(verBox, 0, 193, 'In S: 1000² − 500² = 750 000 m²   =   In S′: 875² − (−125)² = 750 000 m²!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. SHOWPIECE: Live Animated Minkowski Spacetime Diagram ('mink1' + 'mink2' + 'mink3')
  const mkG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, mkG);
  const mkHead = T(mkG, 0, -188, 'MINKOWSKI SPACETIME DIAGRAM:  x vs ct  (45° LIGHT CONE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate origin inside mkG: ox = -180, oy = 148
  const ox = -180, oy = 148;
  // Subtle grid
  for (let i = -1; i <= 5; i++) {
    E('line', { x1: ox + i * 50, y1: -145, x2: ox + i * 50, y2: 180, stroke: 'rgba(148,163,184,0.16)', 'stroke-width': 1.5 }, mkG);
  }
  for (let j = 0; j <= 5; j++) {
    E('line', { x1: -270, y1: oy - j * 55, x2: 100, y2: oy - j * 55, stroke: 'rgba(148,163,184,0.16)', 'stroke-width': 1.5 }, mkG);
  }
  // 45° Light cone (x = ±ct)
  E('line', { x1: ox, y1: oy, x2: ox + 275, y2: oy - 275, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, mkG);
  E('line', { x1: ox, y1: oy, x2: ox - 110, y2: oy - 110, stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, mkG);
  T(mkG, ox + 225, oy - 252, 'Light cone (45°)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // S frame axes (x and ct)
  E('line', { x1: -285, y1: oy, x2: 105, y2: oy, stroke: '#E2E8F0', 'stroke-width': 3.5 }, mkG);
  T(mkG, 118, oy + 6, 'x', { size: 22, weight: 800, fill: '#FFFFFF' });
  E('line', { x1: ox, y1: 185, x2: ox, y2: -142, stroke: '#E2E8F0', 'stroke-width': 3.5 }, mkG);
  T(mkG, ox - 10, -144, 'ct', { size: 22, weight: 800, anchor: 'end', fill: '#FFFFFF' });

  // Animated scissoring S' axes (ct' and x')
  const ctPLine = E('line', { x1: ox, y1: oy, x2: ox, y2: oy - 265, stroke: '#38BDF8', 'stroke-width': 4.5 }, mkG);
  const xPLine = E('line', { x1: ox, y1: oy, x2: ox + 265, y2: oy, stroke: '#38BDF8', 'stroke-width': 4.5 }, mkG);
  const ctPLbl = T(mkG, ox + 10, -110, "ct′", { size: 22, weight: 800, fill: '#38BDF8' });
  const xPLbl = T(mkG, ox + 272, oy + 6, "x′", { size: 22, weight: 800, fill: '#38BDF8' });
  const angTxt = T(mkG, ox + 30, oy - 188, 'θ', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Simultaneous Events A & B in S (same horizontal ct = oy - 115 = 33)
  const evG = G(mkG);
  const evY = oy - 115;
  E('line', { x1: ox, y1: evY, x2: ox + 215, y2: evY, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, evG);
  // Line through B parallel to x' (beta = 0.55 at mink3): from B(ox+170, evY) back to ct' axis
  const simB = E('line', { x1: ox + 170, y1: evY, x2: ox + 170, y2: evY, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, evG);
  const simA = E('line', { x1: ox + 65, y1: evY, x2: ox + 65, y2: evY, stroke: '#A78BFA', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, evG);
  E('circle', { cx: ox + 65, cy: evY, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, evG);
  T(evG, ox + 58, evY - 14, 'A', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('circle', { cx: ox + 170, cy: evY, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, evG);
  T(evG, ox + 178, evY - 14, 'B', { size: 19, weight: 800, fill: '#56D69B' });

  // Right-side Key Panel inside mkG (x = 140..340)
  E('rect', { x: 136, y: -145, width: 204, height: 325, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#475569', 'stroke-width': 2 }, mkG);
  T(mkG, 238, -110, 'KEY GEOMETRY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mkG, 150, -76, '• Light cone = 45°\n• Mass: steeper >45°', { size: 15.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(mkG, 150, -18, '• +v Scissors Shut!\n  tan θ = v / c\n  (0.80c → 38.7°)', { size: 15.5, weight: 700, fill: '#38BDF8', font: FB });
  T(mkG, 150, 62, '• Constant t′:\n  PARALLEL to x′\n• Constant x′:\n  PARALLEL to ct′', { size: 15.5, weight: 700, fill: '#C4B5FD', font: FB });
  const bFirst = T(mkG, 238, 162, 'B BEFORE A in S′!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const mkFoot = T(mkG, 0, 206, 'Lines of simultaneity in S′ run PARALLEL to x′ — NEVER horizontal!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('lor1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('vel1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ships1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('inv1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('inv2') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('mink1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mink2') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('mink3') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(trG, at('train1') + 0.05, end('train1') + 0.2, 780, 385);
  d.pop(lorG, at('lor1') + 0.05, end('lor1') + 0.2, 780, 385);
  d.pop(velCard, at('vel1') + 0.05, end('vel1') + 0.2, 780, 380);
  d.pop(shSteps, at('ships1') + 0.05, end('ships1') + 0.2, 780, 385);
  d.pop(invG, at('inv1') + 0.05, end('inv2') + 0.2, 780, 385);
  d.pop(mkG, at('mink1') + 0.05, end('mink3') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('train1') && t <= end('train1') + 0.3) {
      const p = clamp((t - at('train1')) / Math.max(1, (end('train1') - at('train1')) * 0.85));
      const tx = lerp(-50, 26, ease(p));
      tr(trCar, tx, -18);
      // Pulses move inward at speed c from -225 and +185
      attr(pRear, 'cx', lerp(-225, -45, p));
      attr(pFront, 'cx', lerp(185, -5, p)); // crosses moving midpoint earlier!
    }
    if (t >= at('ships1') && t <= end('ships1') + 0.3) {
      const f = clamp((t - at('ships1')) / Math.max(1, end('ships1') - at('ships1')));
      shSteps.step(1 + f * 4.6);
    }
    if (t >= at('inv1') && t < at('mink1')) {
      const on2 = t >= at('inv2') - 0.05;
      op(verBox, on2 ? P(t, at('inv2'), 0.35, pop) : 0.18);
      setText(invHead, on2 ? 'LORENTZ + INVARIANT CHECK: 750 000 m² IN BOTH FRAMES!'
        : 'THE INVARIANT SPACETIME INTERVAL  (Δs)²');
    }
    if (t >= at('mink1')) {
      const on2 = t >= at('mink2') - 0.05, on3 = t >= at('mink3') - 0.05;
      let beta = 0;
      if (on2 && !on3) {
        const p2 = clamp((t - at('mink2')) / Math.max(1, (end('mink2') - at('mink2')) * 0.78));
        beta = lerp(0.05, 0.55, ease(p2));
      } else if (on3) {
        beta = 0.55;
      }
      const len = 265;
      const cpx = ox + len * beta, cpy = oy - len;
      const xpx = ox + len, xpy = oy - len * beta;
      op(ctPLine, on2 ? 1 : 0); op(xPLine, on2 ? 1 : 0);
      op(ctPLbl, on2 ? 1 : 0); op(xPLbl, on2 ? 1 : 0);
      op(angTxt, on2 ? 1 : 0);
      if (on2) {
        attr(ctPLine, 'x2', cpx); attr(ctPLine, 'y2', cpy);
        attr(xPLine, 'x2', xpx); attr(xPLine, 'y2', xpy);
        attr(ctPLbl, 'x', cpx - 22); attr(ctPLbl, 'y', cpy - 6);
        attr(xPLbl, 'x', xpx + 8); attr(xPLbl, 'y', xpy + 8);
      }
      op(evG, on3 ? P(t, at('mink3'), 0.35, linear) : 0);
      op(bFirst, on3 ? P(t, at('mink3') + 0.8, 0.35, pop) : 0);
      if (on3) {
        const p3 = ease(clamp((t - at('mink3') - 0.3) / Math.max(1, (end('mink3') - at('mink3')) * 0.65)));
        // Line from B (ox+170, evY) parallel to x' (slope dy/dx = -beta = -0.55) to ct' (dx = beta*dt -> x - ox = beta*(oy - y))
        // Solve intersection with ct' line: y - evY = -beta*(x - (ox+170)) & x - ox = beta*(oy - y)
        // Here ox=0 relative: x_int = beta*(115 + beta*(x_int - 170)) -> x_int*(1 - beta^2) = beta*(115 - 170*beta)
        const bIntDx = (beta * (115 - 170 * beta)) / (1 - beta * beta);
        const bIntDy = bIntDx / beta; // oy - y_int
        const bx2 = ox + bIntDx, by2 = oy - bIntDy;
        attr(simB, 'x2', lerp(ox + 170, bx2, p3));
        attr(simB, 'y2', lerp(evY, by2, p3));
        const aIntDx = (beta * (115 - 65 * beta)) / (1 - beta * beta);
        const aIntDy = aIntDx / beta;
        const ax2 = ox + aIntDx, ay2 = oy - aIntDy;
        attr(simA, 'x2', lerp(ox + 65, ax2, p3));
        attr(simA, 'y2', lerp(evY, ay2, p3));
      }
      setText(mkHead, on3 ? "SIMULTANEITY IN S′: PARALLEL TO x′ ⇒ B HAPPENS BEFORE A!"
        : on2 ? 'POSITIVE +v SCISSORS SHUT TOWARD 45°  (θ = tan⁻¹(v/c))'
        : 'MINKOWSKI SPACETIME DIAGRAM:  x vs ct  (45° LIGHT CONE)');
      setText(mkFoot, on3 ? 'Parallel to x′ hits ct′ LOWER for B than A ⇒ B occurs BEFORE A in S′!'
        : 'Lines of simultaneity in S′ run PARALLEL to x′ — NEVER horizontal!');
    }
  };
});
