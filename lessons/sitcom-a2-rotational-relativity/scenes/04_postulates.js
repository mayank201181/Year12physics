/* Scene 4: A.5 Galilean crisis & Einstein's postulates [HL].
   Galilean transformations -> 0.5c Train Torch Crisis vs Maxwell c & Michelson-Morley ->
   Einstein's Two Postulates (1905) -> Lorentz Factor γ Curve + Pythagorean Shortcuts ->
   SHOWPIECE Animated Side-by-Side Light Clock deriving Δt = γΔt₀ from Pythagoras! */
scene('postulates', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('flux'); d.who('quanta');

  // 1. Inertial Frames & Galilean Transformations ('gal1')
  const galCard = ibphyCard(d.fg,
    '**INERTIAL REFERENCE FRAME:**\nNon-accelerating frame where Newton\'s 1st law holds.\n\n**GALILEAN TRANSFORMATIONS (S′ moves at +v):**\n• **x′ = x − vt**    • **t′ = t**  (universal absolute time)\n• **u′ = u − v**    • **F = ma** stays invariant (a′ = a)',
    { w: 715, size: 24, tab: 'A.5 CLASSICAL BASELINE [HL]', tabCol: '#1D4ED8', stroke: IBPHY.sky, boldFill: '#FFE45C' });

  // 2. Maxwell's Crisis on a 0.5c Train ('crisis1')
  const crG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, crG);
  T(crG, 0, -166, "MAXWELL'S CRISIS: TORCH ON A 0.5c TRAIN", { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Train car
  const trainG = G(crG); tr(trainG, -155, -24);
  E('rect', { x: -135, y: -42, width: 250, height: 84, rx: 14, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3.5 }, trainG);
  T(trainG, -10, 8, 'TRAIN  v = 0.5c →', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -85, cy: 52, r: 12, fill: '#94A3B8' }, trainG);
  E('circle', { cx: 65, cy: 52, r: 12, fill: '#94A3B8' }, trainG);
  // Light beam shooting forward
  const beam = E('line', { x1: -20, y1: -24, x2: 295, y2: -24, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, crG);
  T(crG, 178, -46, 'Light pulse at c', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Clash boxes
  E('rect', { x: -322, y: 66, width: 305, height: 118, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, crG);
  T(crG, -170, 102, '✗ GALILEAN PREDICTION', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(crG, -170, 138, 'c + 0.5c = 1.5c  (u′ = c − v ≠ c)\nBROKEN!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  E('rect', { x: 17, y: 66, width: 305, height: 118, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, crG);
  T(crG, 170, 102, '✓ MAXWELL + MICHELSON–MORLEY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(crG, 170, 138, 'c = 1 / √(μ₀ε₀) ALWAYS!\nNull experiment confirms invariant c', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Einstein's Two Postulates (1905) ('post1')
  const postSteps = ibphySteps(d.fg, "EINSTEIN'S TWO POSTULATES OF SPECIAL RELATIVITY (1905)", [
    ['POSTULATE 1', '**Laws of physics** have the same form in all inertial frames.'],
    ['POSTULATE 2', 'Vacuum light speed **c** is identical for all inertial observers!'],
    ['CONSEQUENCE', 'Since speed = distance / time, **time & space MUST bend**!'],
  ], { w: 725, stroke: IBPHY.gold });

  // 4. Lorentz Factor γ Curve & Pythagorean Shortcuts ('gamma1')
  const gamG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, gamG);
  T(gamG, 0, -174, 'THE LORENTZ FACTOR:  γ = 1 / √(1 − v²/c²) ≥ 1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini graph left (-305..10, y=-115..115)
  E('line', { x1: -295, y1: 115, x2: 18, y2: 115, stroke: '#94A3B8', 'stroke-width': 3 }, gamG);
  E('line', { x1: -295, y1: 115, x2: -295, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, gamG);
  E('line', { x1: 5, y1: 115, x2: 5, y2: -120, stroke: '#EF4444', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, gamG);
  T(gamG, 5, 142, 'v = c', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gamG, -145, 142, 'Speed v / c →', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(gamG, -308, 92, '1', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(gamG, -308, -108, 'γ', { size: 20, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Smooth gamma curve
  let gPath = '';
  for (let i = 0; i <= 40; i++) {
    const beta = (i / 40) * 0.985;
    const gm = Math.min(8.5, 1 / Math.sqrt(1 - beta * beta));
    const gx = -295 + beta * 300;
    const gy = 115 - (gm / 8.5) * 230;
    gPath += (i ? 'L' : 'M') + gx.toFixed(1) + ',' + gy.toFixed(1) + ' ';
  }
  const gCurve = E('path', { d: gPath, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, gamG);
  // Right shortcut cards
  E('rect', { x: 45, y: -124, width: 280, height: 266, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#14B8A6', 'stroke-width': 2.5 }, gamG);
  T(gamG, 185, -86, 'EXAM PYTHAGOREAN RATIOS', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ratios = [
    ['v = 0.60c', 'γ = 1.25  (5/4)'],
    ['v = 0.80c', 'γ = 1.67  (5/3)'],
    ['v = 0.995c', 'γ ≈ 10.0'],
  ];
  ratios.forEach(([vTxt, gTxt], i) => {
    const yy = -38 + i * 58;
    E('rect', { x: 64, y: yy - 22, width: 242, height: 44, rx: 10, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, gamG);
    T(gamG, 185, yy + 7, `${vTxt}  ⇒  ${gTxt}`, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  T(gamG, 0, 188, 'PRO TIP: Cancel c inside v²/c² immediately — skip 3 × 10⁸!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE: Animated Side-by-Side Light Clock ('clock1' + 'clock2')
  const clkG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, clkG);
  const clkHead = T(clkG, 0, -186, "LIGHT CLOCK IN REST FRAME S′  (PROPER TIME Δt₀)", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Rest Frame S' (-335..-105, y=-146..154)
  E('rect', { x: -335, y: -146, width: 220, height: 298, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, clkG);
  T(clkG, -225, -118, "Rest Frame S′", { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -275, y: -88, width: 100, height: 10, rx: 3, fill: '#94A3B8' }, clkG);
  E('rect', { x: -275, y: 78, width: 100, height: 10, rx: 3, fill: '#94A3B8' }, clkG);
  E('line', { x1: -225, y1: 78, x2: -225, y2: -78, stroke: 'rgba(255,228,92,0.35)', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, clkG);
  const ph1 = E('circle', { cx: -225, cy: 78, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, clkG);
  T(clkG, -162, 6, 'd =\nc(Δt₀/2)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(clkG, -225, 114, 'Same x′ position', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(clkG, -225, 138, 'Proper time Δt₀', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right panel: Observer Frame S (-95..335, y=-146..154)
  const sPanel = G(clkG);
  E('rect', { x: -95, y: -146, width: 430, height: 298, rx: 14, fill: 'rgba(245,183,49,0.08)', stroke: '#F5B731', 'stroke-width': 2.5 }, sPanel);
  T(sPanel, 120, -118, 'Observer Frame S  (Clock moves right at v →)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 mirror snapshots
  E('rect', { x: -64, y: 78, width: 70, height: 10, rx: 3, fill: '#94A3B8' }, sPanel);
  E('rect', { x: 85, y: -88, width: 70, height: 10, rx: 3, fill: '#94A3B8' }, sPanel);
  E('rect', { x: 234, y: 78, width: 70, height: 10, rx: 3, fill: '#94A3B8' }, sPanel);
  // Right triangle legs
  E('line', { x1: 120, y1: -78, x2: 120, y2: 78, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, sPanel);
  E('line', { x1: -29, y1: 78, x2: 120, y2: 78, stroke: '#56D69B', 'stroke-width': 3.5 }, sPanel);
  E('polyline', { points: '106,78 106,64 120,64', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2 }, sPanel);
  // Diagonal light path
  const diagPath = E('path', { d: 'M-29,78 L120,-78 L269,78', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, sPanel);
  const ph2 = E('circle', { cx: -29, cy: 78, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, sPanel);
  T(sPanel, 30, -18, 'c(Δt/2)', { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(sPanel, 130, 8, 'c(Δt₀/2)', { size: 16, weight: 800, fill: '#38BDF8' });
  T(sPanel, 45, 108, 'v(Δt/2)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sPanel, 120, 138, 'Longer diagonal at SAME speed c ⇒ Δt > Δt₀!', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  const pythFoot = chip(clkG, 'PYTHAGORAS:  (cΔt)² = (cΔt₀)² + (vΔt)²   ⇒   Δt = γΔt₀', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(pythFoot, 0, 194);

  d.shot(0, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('crisis1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('post1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gamma1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('clock1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('clock2') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(galCard, at('gal1') + 0.05, end('gal1') + 0.2, 780, 380);
  d.pop(crG, at('crisis1') + 0.05, end('crisis1') + 0.2, 780, 385);
  d.pop(postSteps, at('post1') + 0.05, end('post1') + 0.2, 780, 385);
  d.pop(gamG, at('gamma1') + 0.05, end('gamma1') + 0.2, 780, 385);
  d.pop(clkG, at('clock1') + 0.05, end('clock2') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('crisis1') && t <= end('crisis1') + 0.3) {
      const p = clamp((t - at('crisis1')) / Math.max(1, end('crisis1') - at('crisis1')));
      tr(trainG, lerp(-190, -110, ease(p)), -24);
      attr(beam, 'x2', lerp(-20, 300, easeOut(clamp(p * 1.4))));
    }
    if (t >= at('post1') && t <= end('post1') + 0.3) {
      const f = clamp((t - at('post1')) / Math.max(1, end('post1') - at('post1')));
      postSteps.step(1 + f * 3.8);
    }
    if (t >= at('gamma1') && t <= end('gamma1') + 0.3) {
      const p = clamp((t - at('gamma1')) / Math.max(1, (end('gamma1') - at('gamma1')) * 0.7));
      attr(gCurve, 'stroke-dashoffset', (1 - easeOut(p)).toFixed(4));
    }
    if (t >= at('clock1')) {
      const on2 = t >= at('clock2') - 0.05;
      // Bounce vertical photon in S'
      const ph = ((t - at('clock1')) * 0.55) % 1;
      const y1 = ph < 0.5 ? lerp(78, -78, ph * 2) : lerp(-78, 78, (ph - 0.5) * 2);
      attr(ph1, 'cy', y1);
      op(sPanel, on2 ? P(t, at('clock2'), 0.4, linear) : 0.22);
      op(pythFoot, on2 ? P(t, at('clock2') + 0.6, 0.4, pop) : 0);
      setText(clkHead, on2 ? 'MOVING CLOCK IN S: PYTHAGORAS DERIVES  Δt = γΔt₀!'
        : "LIGHT CLOCK IN REST FRAME S′  (PROPER TIME Δt₀)");
      if (on2) {
        const p2 = clamp((t - at('clock2')) / Math.max(1, (end('clock2') - at('clock2')) * 0.78));
        attr(diagPath, 'stroke-dashoffset', (1 - ease(p2)).toFixed(4));
        const px2 = p2 < 0.5 ? lerp(-29, 120, p2 * 2) : lerp(120, 269, (p2 - 0.5) * 2);
        const py2 = p2 < 0.5 ? lerp(78, -78, p2 * 2) : lerp(-78, 78, (p2 - 0.5) * 2);
        attr(ph2, 'cx', px2); attr(ph2, 'cy', py2);
      }
    }
  };
});
