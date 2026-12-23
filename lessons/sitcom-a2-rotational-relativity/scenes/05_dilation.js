/* Scene 5: A.5 Time dilation, length contraction & atmospheric muons [HL].
   Proper Time Δt₀ vs Proper Length L₀ definitions -> Golden Mnemonic (TINY vs LONG, parallel ONLY) ->
   Interstellar Voyage worked example (4.80 ly at 0.800c -> 6.00 yr / 3.60 yr / 2.88 ly) ->
   SHOWPIECE Dual-Frame Atmospheric Muon Lab (Earth 22.0 μs vs Muon 1.00 km) ->
   Real-world GPS Satellites (−7 μs / +45 μs, >11 km/day) & CERN LHC (γ ≈ 7460). */
scene('dilation', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('flux'); d.who('quanta');

  // 1. Proper Time vs Proper Length ('prop1')
  const propComp = ibphyCompare(d.fg,
    { title: 'PROPER TIME  Δt₀', col: '#38BDF8', body: '**ONE clock present at BOTH events** (same x)\n• NOT always Earth!\n• **Shortest** time in any inertial frame\n• Dilated: **Δt = γΔt₀ ≥ Δt₀**' },
    { title: 'PROPER LENGTH  L₀', col: '#56D69B', body: 'Measured in object\'s **REST frame** (endpoints at rest)\n• **Longest** possible length\n• Contracted: **L = L₀ / γ ≤ L₀**\n• **Parallel to v ONLY!**' },
    { w: 725 });

  // 2. Golden Mnemonic ('mnem1')
  const mnG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, mnG);
  T(mnG, 0, -160, 'NEVER FLIP GAMMA AGAIN!  (γ ≥ 1 ALWAYS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -116, width: 644, height: 92, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, mnG);
  T(mnG, 0, -76, 'Proper Time is TINY  (Δt₀ = min)', { size: 25, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mnG, 0, -40, 'Multiply by γ  ⇒  Δt = γ Δt₀   ("Moving clocks run slow")', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -322, y: -4, width: 644, height: 92, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, mnG);
  T(mnG, 0, 36, 'Proper Length is LONG  (L₀ = max)', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mnG, 0, 72, 'Divide by γ  ⇒  L = L₀ / γ   (Perpendicular height UNCHANGED!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const perpChip = chip(mnG, 'CHECK DIRECTION: Δt ≥ Δt₀ (bigger)  ·  L ≤ L₀ (smaller)', { size: 19, fill: '#7F1D1D', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(perpChip, 0, 148);

  // 3. Interstellar Voyage Worked Example ('star1' + 'star2')
  const starG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, starG);
  const stHead = T(starG, 0, -176, 'INTERSTELLAR VOYAGE:  L₀ = 4.80 ly  ·  v = 0.800c', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top strip: Earth -> Star gap with flying ship
  E('circle', { cx: -270, cy: -98, r: 22, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#FFFFFF', 'stroke-width': 2 }, starG);
  T(starG, -270, -60, 'Earth', { size: 17, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  E('circle', { cx: 270, cy: -98, r: 20, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 2 }, starG);
  T(starG, 270, -60, 'Star', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -240, y1: -98, x2: 240, y2: -98, stroke: '#475569', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, starG);
  const shipG = G(starG); tr(shipG, -200, -98);
  E('polygon', { points: '24,0 -18,-12 -10,0 -18,12', fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, shipG);
  // Two frame result cards
  E('rect', { x: -325, y: -26, width: 310, height: 185, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, starG);
  T(starG, -170, 10, 'EARTH FRAME  (γ = 5/3)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(starG, -170, 48, 'Gap at rest ⇒ L₀ = 4.80 ly\n\nΔt = L₀ / v\n   = 4.80 / 0.800\n   = 6.00 years', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const shipBox = G(starG);
  E('rect', { x: 15, y: -26, width: 310, height: 185, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, shipBox);
  T(shipBox, 170, 10, 'SPACECRAFT FRAME', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shipBox, 170, 48, 'Clock at BOTH events ⇒ Δt₀!\nΔt₀ = 6.00 / (5/3) = 3.60 yr\n\nContracted gap:\nL = 4.80 / (5/3) = 2.88 ly', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const starCheck = chip(starG, 'CROSS-CHECK:  L / v = 2.88 / 0.800 = 3.60 years — EXACT!', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(starCheck, 0, 188);

  // 4. SHOWPIECE: Dual-Frame Atmospheric Muon Lab ('muon1' + 'muon2' + 'muon3')
  const muG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, muG);
  const muHead = T(muG, 0, -186, 'ATMOSPHERIC MUONS: v = 0.995c (γ ≈ 10.01) · τ₀ = 2.20 μs', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Earth Frame (tall 10.0 km sky)
  const muLeft = G(muG);
  E('rect', { x: -332, y: -146, width: 316, height: 300, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, muLeft);
  T(muLeft, -174, -118, 'EARTH FRAME (TIME DILATION)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Atmosphere column (-295..-215, y=-88..112)
  E('rect', { x: -298, y: -88, width: 76, height: 196, rx: 8, fill: linGrad('#1E3A8A', '#38BDF8', true), stroke: '#93C5FD', 'stroke-width': 2 }, muLeft);
  E('rect', { x: -308, y: 108, width: 96, height: 16, rx: 4, fill: '#22C55E' }, muLeft);
  T(muLeft, -260, 140, 'Sea level', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const muBall1 = E('circle', { cx: -260, cy: -74, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, muLeft);
  T(muLeft, -116, -68, 'Height L₀:\n10.0 km', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(muLeft, -116, -2, 'Dilated clock:\nτ = γτ₀\n= 22.0 μs', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(muLeft, -116, 86, 'Mean range:\n6.58 km\n(not 660 m!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right: Muon Rest Frame (squished 1.00 km sky!)
  const muRight = G(muG);
  E('rect', { x: 16, y: -146, width: 316, height: 300, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, muRight);
  T(muRight, 174, -118, 'MUON FRAME (LENGTH CONTRACTION)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // Squished atmosphere block moving up!
  const sqAtm = G(muRight); tr(sqAtm, 88, 65);
  E('rect', { x: -38, y: -24, width: 76, height: 42, rx: 6, fill: linGrad('#5B21B6', '#A78BFA', true), stroke: '#DDD6FE', 'stroke-width': 2 }, sqAtm);
  E('rect', { x: -48, y: 18, width: 96, height: 14, rx: 4, fill: '#22C55E' }, sqAtm);
  const muBall2 = E('circle', { cx: 88, cy: -52, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, muRight);
  T(muRight, 88, -72, 'Muon at rest', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(muRight, 234, -68, 'Proper life:\nτ₀ = 2.20 μs', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(muRight, 234, -2, 'Contracted sky:\nL = L₀ / γ\n= 1.00 km!', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(muRight, 234, 86, 'Passes in:\n3.35 μs\n(huge survival!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const muFoot = chip(muG, 'BOTH FRAMES AGREE ON THE EXACT SAME SURVIVAL FRACTION!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(muFoot, 0, 194);

  // 5. Real-World Proof: GPS & CERN LHC ('gps1')
  const gpsComp = ibphyCompare(d.fg,
    { title: 'GPS SATELLITES', col: '#38BDF8', body: 'Orbit at **~3.9 km s⁻¹**\n• SR dilation: **−7 μs/day**\n• GR gravity: **+45 μs/day**\n• Without corrections:\n  **>11 km/day** map drift!' },
    { title: 'CERN LHC PROTONS', col: '#FFE45C', body: 'Speed **0.999999991c**\n• Lorentz factor **γ ≈ 7460**\n• Short-lived B mesons live\n  ten or more times longer:\n  they fly about 1 cm!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mnem1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('star1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('star2') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('muon1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('muon2') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('muon3') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('gps1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(propComp, at('prop1') + 0.05, end('prop1') + 0.2, 780, 380);
  d.pop(mnG, at('mnem1') + 0.05, end('mnem1') + 0.2, 785, 375);
  d.pop(starG, at('star1') + 0.05, end('star2') + 0.2, 780, 385);
  d.pop(muG, at('muon1') + 0.05, end('muon3') + 0.2, 780, 385);
  d.pop(gpsComp, at('gps1') + 0.05, end('gps1') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('star1') && t < at('muon1')) {
      const p = clamp((t - at('star1')) / Math.max(1, end('star2') - at('star1')));
      tr(shipG, lerp(-220, 220, ease(p)), -98);
      const on2 = t >= at('star2') - 0.05;
      op(shipBox, on2 ? P(t, at('star2'), 0.35, pop) : 0.2);
      op(starCheck, on2 ? P(t, at('star2') + 0.9, 0.35, pop) : 0);
      setText(stHead, on2 ? 'SPACECRAFT: PROPER TIME 3.60 yr  &  L = 2.88 ly!'
        : 'INTERSTELLAR VOYAGE:  L₀ = 4.80 ly  ·  v = 0.800c');
    }
    if (t >= at('muon1') && t < at('gps1')) {
      const on2 = t >= at('muon2') - 0.05, on3 = t >= at('muon3') - 0.05;
      op(muLeft, on2 ? 1 : 0.35);
      op(muRight, on3 ? 1 : 0.22);
      op(muFoot, on3 ? P(t, at('muon3') + 0.5, 0.35, pop) : 0);
      if (on2) {
        const p2 = ((t - at('muon2')) * 0.32) % 1;
        attr(muBall1, 'cy', lerp(-76, 98, p2));
      }
      if (on3) {
        const p3 = ((t - at('muon3')) * 0.32) % 1;
        tr(sqAtm, 88, lerp(85, -36, p3));
      }
      setText(muHead, on3 ? 'MUON REST FRAME: 10.0 km SKY SHRINKS TO 1.00 km!'
        : on2 ? 'EARTH FRAME: MUON CLOCK DILATES 10× TO 22.0 μs!'
        : 'ATMOSPHERIC MUONS: CLASSICAL RANGE 660 m YET DETECTED AT SEA LEVEL!');
    }
  };
});
