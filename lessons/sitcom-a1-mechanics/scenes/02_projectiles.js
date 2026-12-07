/* Scene 2: A.1 Projectiles & air resistance.
   Balcony drop-vs-horizontal-fire discovery (Sphere A & Sphere B land together),
   SHOWPIECE Live Animated 2D Oblique Projectile with constant v_x and changing v_y vectors,
   Peak-of-Flight trap bust, Golf Ball Worked Example (u=25.0 m s⁻¹, θ=36.9° -> H=11.5 m, R=61.2 m),
   Air Resistance asymmetric curve vs vacuum parabola, and Terminal Velocity balance (F_d = mg). */
scene('projectiles', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Balcony Spheres Simultaneous Landing ('balc1')
  const balcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, balcG);
  T(balcG, 0, -178, 'BALCONY DISCOVERY — INDEPENDENT MOTIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Balcony & ground
  E('rect', { x: -320, y: -128, width: 110, height: 24, rx: 4, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, balcG);
  E('rect', { x: -320, y: -104, width: 42, height: 234, fill: '#334155' }, balcG);
  E('line', { x1: -320, y1: 130, x2: 320, y2: 130, stroke: '#56D69B', 'stroke-width': 4 }, balcG);
  T(balcG, 0, 162, 'Both start with u_y = 0, fall height h → land TOGETHER at t = √(2h/g)!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(balcG, 0, 194, 'a_x = 0 (gravity is strictly vertical)   |   a_y = −9.81 m s⁻²', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Horizontal dashed sync line moving down with both spheres
  const syncLine = E('line', { x1: -210, y1: -116, x2: 260, y2: -116, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '6 5', opacity: 0.7 }, balcG);
  // Ideal horizontal parabola path guide for Sphere B
  let bPathD = '';
  for (let i = 0; i <= 24; i++) {
    const f = i / 24;
    bPathD += (i ? 'L' : 'M') + lerp(-196, 260, f).toFixed(1) + ',' + lerp(-116, 118, f * f).toFixed(1);
  }
  E('path', { d: bPathD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 5', opacity: 0.6 }, balcG);

  const sphA = G(balcG);
  E('circle', { r: 14, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, sphA);
  T(sphA, -22, 6, 'A (drop)', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const sphB = G(balcG);
  E('circle', { r: 14, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2 }, sphB);
  T(sphB, 22, 6, 'B (18 m s⁻¹)', { size: 16, weight: 800, anchor: 'start', fill: '#38BDF8' });

  // 2. SHOWPIECE: Animated 2D Oblique Projectile with Live Vector Components ('decomp1' + 'peak1')
  const projG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, projG);
  const projTitle = T(projG, 0, -184, '2D OBLIQUE PROJECTILE — LIVE VECTOR SPLIT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -285, y1: 122, x2: 295, y2: 122, stroke: '#94A3B8', 'stroke-width': 3 }, projG);
  E('line', { x1: -285, y1: 122, x2: -285, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, projG);
  T(projG, 308, 127, 'x', { size: 19, weight: 800, fill: '#E2E8F0' });
  T(projG, -298, -128, 'y', { size: 19, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Ideal parabola: x = lerp(-285, 255, u), y = 122 - 220 * 4 * u * (1 - u)  (peak at u=0.5 -> x=-15, y=-98)
  let pD = '';
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    pD += (i ? 'L' : 'M') + lerp(-285, 255, u).toFixed(1) + ',' + (122 - 880 * u * (1 - u)).toFixed(1);
  }
  E('path', { d: pD, fill: 'none', stroke: 'rgba(56,189,248,0.32)', 'stroke-width': 4 }, projG);
  const pTrace = E('path', { d: pD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, projG);

  // Peak marker
  E('line', { x1: -15, y1: -98, x2: -15, y2: 122, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, projG);
  const peakBadge = chip(projG, 'PEAK: v_y = 0,  v_x = u cos θ,  a = 9.81 m s⁻² ↓', { size: 16.5, fill: '#7F1D1D', stroke: '#F5B731', sw: 2.5, color: '#FFE45C' });
  tr(peakBadge, -15, -142);

  // Moving projectile with live v_x (green) and v_y (red) arrows
  const pBall = G(projG);
  const vxLine = E('line', { x1: 0, y1: 0, x2: 78, y2: 0, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, pBall);
  E('polygon', { points: '86,0 72,-7 72,7', fill: '#56D69B' }, pBall);
  T(pBall, 44, -10, 'v_x', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const vyLine = E('line', { x1: 0, y1: 0, x2: 0, y2: -70, stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, pBall);
  const vyHead = E('polygon', { points: '0,-78 -7,-64 7,-64', fill: '#FF6B6B' }, pBall);
  const vyLbl = T(pBall, -24, -36, 'v_y', { size: 17, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  E('circle', { r: 10, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 2 }, pBall);

  // Bottom 2-column equation strip
  E('rect', { x: -325, y: 142, width: 315, height: 66, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, projG);
  T(projG, -168, 170, 'Horizontal (a_x = 0):', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(projG, -168, 196, 'v_x = u cos θ  |  x = (u cos θ)t', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 10, y: 142, width: 315, height: 66, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, projG);
  T(projG, 168, 170, 'Vertical (a_y = −g):', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(projG, 168, 196, 'u_y = u sin θ  |  v_y = u_y − gt', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Golf Ball Worked Example ('golf1' + 'golf2')
  const golfG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, golfG);
  T(golfG, 0, -178, 'WORKED EXAMPLE — GOLF BALL (u = 25.0 m s⁻¹, θ = 36.9°)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Part 1: Resolve + H
  E('rect', { x: -320, y: -145, width: 640, height: 148, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, golfG);
  T(golfG, 0, -110, '1. Resolve: u_x = 25.0 × 0.800 = 20.0 m s⁻¹ | u_y = 15.0 m s⁻¹', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(golfG, 0, -70, '2. Max height (v_y = 0):  0 = 15.0² − 2(9.81)H', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(golfG, 0, -28, 'H = 225 / 19.62 = 11.47 m  ≈  11.5 m', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Part 2: Time T + Range R + Cliff tip
  const gPart2 = G(golfG);
  E('rect', { x: -320, y: 20, width: 640, height: 175, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, gPart2);
  T(gPart2, 0, 56, '3. Total flight time (y = 0):  T = 2u_y / g = 30.0 / 9.81 = 3.058 s', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(gPart2, 0, 96, '4. Range:  R = u_x T = 20.0 × 3.058 = 61.16 m  ≈  61.2 m', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cliffPill = chip(gPart2, 'CLIFF TIP: set y = −h at ground · optimal launch angle < 45°!', { size: 16.5, fill: '#1E293B', stroke: IBPHY.gold, sw: 2, color: '#FFE45C' });
  tr(cliffPill, 0, 152);

  // 4. Air Resistance Curve Comparison ('drag1')
  const dragG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, dragG);
  T(dragG, 0, -172, 'AIR RESISTANCE — VACUUM VS REAL DRAG', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -285, y1: 112, x2: 295, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, dragG);
  E('line', { x1: -285, y1: 112, x2: -285, y2: -125, stroke: '#94A3B8', 'stroke-width': 3 }, dragG);
  // Ideal blue parabola
  E('path', { d: 'M-285,112 Q-15,-290 255,112', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, dragG);
  T(dragG, 118, -98, 'Ideal (no drag)', { size: 18, weight: 800, fill: '#38BDF8' });
  // Asymmetric amber drag curve (lower, shorter, steeper descent)
  const dragCurve = E('path', { d: 'M-285,112 C-155,-95 15,-72 95,112', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-dasharray': '10 6', pathLength: 1 }, dragG);
  T(dragG, -150, 42, 'With air drag', { size: 18, weight: 800, fill: '#FFE45C' });
  T(dragG, 115, 58, 'Steeper\ndescent!', { size: 17, weight: 800, fill: '#FCA5A5' });
  T(dragG, 0, 158, 'Lower peak  ·  Shorter range  ·  Asymmetric steeper descent (shuttlecock!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Terminal Velocity Animated Falling Sphere ('term1')
  const termG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, termG);
  T(termG, 0, -168, 'TERMINAL VELOCITY — FLUID DRAG BALANCE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Falling sphere on left side
  E('circle', { cx: -175, cy: 22, r: 28, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 3 }, termG);
  T(termG, -175, 29, 'm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Constant downward weight arrow
  arrow(termG, -175, 52, -175, 146, { color: '#FF6B6B', width: 5, head: 15 });
  T(termG, -175, 174, 'Weight mg (constant)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Growing upward drag arrow
  const fdLine = E('line', { x1: -175, y1: -8, x2: -175, y2: -30, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, termG);
  const fdHead = E('polygon', { points: '-175,-40 -183,-24 -167,-24', fill: '#56D69B' }, termG);
  const fdLbl = T(termG, -175, -124, 'Drag F_d ↑ (grows with v)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right-side explanation box
  E('rect', { x: -18, y: -112, width: 342, height: 248, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2.5 }, termG);
  T(termG, 153, -68, 'As speed v increases:', { size: 20, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(termG, 153, -24, '1. Upward drag F_d rises', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(termG, 153, 18, '2. Net force (mg − F_d) shrinks', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(termG, 153, 62, '3. When F_d = mg:', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(termG, 153, 102, 'F_net = 0,  a = 0 → v_term!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('decomp1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('peak1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('golf1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('golf2') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('drag1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('term1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(balcG, at('balc1') + 0.05, end('balc1') + 0.25, 780, 385);
  d.pop(projG, at('decomp1') + 0.05, end('peak1') + 0.25, 780, 385);
  d.pop(golfG, at('golf1') + 0.05, end('golf2') + 0.25, 780, 385);
  d.pop(dragG, at('drag1') + 0.05, end('drag1') + 0.25, 785, 380);
  d.pop(termG, at('term1') + 0.05, end('term1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    // Balcony spheres drop in sync
    if (t >= at('balc1') && t <= end('balc1') + 0.3) {
      const f = clamp((t - at('balc1') - 0.3) / Math.max(1.5, end('balc1') - at('balc1') - 0.6));
      const yy = lerp(-116, 118, f * f);
      tr(sphA, -196, yy);
      tr(sphB, lerp(-196, 260, f), yy);
      attr(syncLine, 'y1', yy); attr(syncLine, 'y2', yy);
    }
    // Live oblique projectile: sweep u from 0.05..0.95 during decomp1, then pause right at peak u=0.5 during peak1!
    if (t >= at('decomp1') && t <= end('peak1') + 0.3) {
      const onPeak = t >= at('peak1') - 0.05;
      let u;
      if (!onPeak) {
        const f = clamp((t - at('decomp1')) / Math.max(1, end('decomp1') - at('decomp1')));
        u = lerp(0.05, 0.92, f);
      } else {
        const fp = clamp((t - at('peak1')) / 0.8);
        u = lerp(0.32, 0.5, easeOut(fp));
      }
      const px = lerp(-285, 255, u);
      const py = 122 - 880 * u * (1 - u);
      tr(pBall, px, py);
      attr(pTrace, 'stroke-dashoffset', (1 - (onPeak ? 1 : u)).toFixed(4));
      // Vertical velocity vector scales linearly from -76 (u=0) to 0 (u=0.5) to +76 (u=1)
      const vyLen = (u - 0.5) * 156;
      const showVy = Math.abs(vyLen) > 7;
      op(vyLine, showVy ? 1 : 0); op(vyHead, showVy ? 1 : 0); op(vyLbl, showVy ? 1 : 0);
      if (showVy) {
        attr(vyLine, 'y2', vyLen);
        const dir = vyLen > 0 ? 1 : -1;
        attr(vyHead, 'points', `0,${(vyLen + dir * 10).toFixed(1)} -7,${(vyLen - dir * 4).toFixed(1)} 7,${(vyLen - dir * 4).toFixed(1)}`);
        attr(vyLbl, 'y', vyLen * 0.55);
      }
      op(peakBadge, onPeak ? P(t, at('peak1') + 0.15, 0.35, pop) : 0.25);
    }
    // Golf part 2 fade-in
    if (t >= at('golf1') && t <= end('golf2') + 0.3) {
      op(gPart2, P(t, at('golf2') + 0.05, 0.45, easeOut));
    }
    // Terminal velocity growing drag arrow until F_d = mg (length 94)
    if (t >= at('term1')) {
      const f = easeOut(clamp((t - at('term1') - 0.2) / Math.max(1.2, (end('term1') - at('term1')) * 0.65)));
      const yTip = lerp(-30, -102, f);
      attr(fdLine, 'y2', yTip);
      attr(fdHead, 'points', `-175,${(yTip - 10).toFixed(1)} -183,${(yTip + 6).toFixed(1)} -167,${(yTip + 6).toFixed(1)}`);
    }
  };
});
