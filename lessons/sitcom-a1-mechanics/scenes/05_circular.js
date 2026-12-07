/* Scene 5: A.2 Uniform circular motion.
   SHOWPIECE Live Animated Circular Orbit with rotating tangent v ⊥ inward F_c, a_c vectors,
   Animated String-Snap Tangent Cutaway (killing centrifugal myth + zero work),
   Flat Circular Bend Worked Example (1200 kg, r=50.0 m, μ_s=0.60 -> v_max=17.2 m s⁻¹),
   Formula 1 Marina Bay Downforce Real-World Card, and Animated Vertical Loop (v_min = √(gr)). */
scene('circular', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux');

  // 1. SHOWPIECE: Live Animated Uniform Circular Motion Orbit ('ucm1')
  const ucmG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, ucmG);
  T(ucmG, 0, -184, 'UNIFORM CIRCULAR MOTION — CONSTANT SPEED, CHANGING v', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left orbit circle centred at (-150, 10), radius 115
  const cx = -150, cy = 10, R = 115;
  E('circle', { cx, cy, r: R, fill: 'none', stroke: '#64748B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, ucmG);
  E('circle', { cx, cy, r: 5, fill: '#FFFFFF' }, ucmG);
  const radLine = E('line', { x1: cx, y1: cy, x2: cx, y2: cy - R, stroke: '#94A3B8', 'stroke-width': 2 }, ucmG);

  // Rotating orb + tangent v (blue) + inward F_c, a_c (red)
  const orbG = G(ucmG);
  // In orb-local coords (pointing outward along +x, tangent clockwise along +y):
  // Let's rotate orbG by angle deg so +x points radially outward, +y points tangent clockwise!
  E('line', { x1: 0, y1: 0, x2: 0, y2: 78, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, orbG);
  E('polygon', { points: '0,88 -8,72 8,72', fill: '#38BDF8' }, orbG);
  E('line', { x1: 0, y1: 0, x2: -68, y2: 0, stroke: '#FF6B6B', 'stroke-width': 5, 'stroke-linecap': 'round' }, orbG);
  E('polygon', { points: '-78,0 -62,-8 -62,8', fill: '#FF6B6B' }, orbG);
  E('polyline', { points: '-14,0 -14,14 0,14', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2 }, orbG);
  E('circle', { r: 12, fill: ball('#FFE45C', '#D97706'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, orbG);

  T(ucmG, -150, 168, 'Blue = tangent v   |   Red = inward F_c, a_c   |   v ⊥ F_c', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right-side formula box
  E('rect', { x: 16, y: -135, width: 312, height: 270, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ucmG);
  T(ucmG, 172, -96, 'IB DATA BOOKLET FORMULAS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ucmG, 172, -52, 'ω = Δθ/Δt = 2π/T = 2πf', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ucmG, 172, -20, '(rad s⁻¹ · convert rpm ÷ 60!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ucmG, 172, 20, 'v = ω r', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ucmG, 172, 62, 'a = v²/r = ω²r = 4π²r/T²', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ucmG, 172, 106, 'F_c = mv²/r = mω²r', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. Animated String-Snap Cutaway ('snap1')
  const snapG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, snapG);
  T(snapG, 0, -178, 'STRING SNAPS! — NO "CENTRIFUGAL" FORCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sx0 = -155, sy0 = 15, sR = 98;
  E('circle', { cx: sx0, cy: sy0, r: sR, fill: 'none', stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, snapG);
  E('circle', { cx: sx0, cy: sy0, r: 5, fill: '#FFFFFF' }, snapG);
  const sStr = E('line', { x1: sx0, y1: sy0, x2: sx0, y2: sy0 - sR, stroke: '#FFE45C', 'stroke-width': 3 }, snapG);
  // Tangent escape track at top (sx0, sy0-sR) -> going right
  E('line', { x1: sx0, y1: sy0 - sR, x2: 140, y2: sy0 - sR, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, snapG);
  T(snapG, 36, sy0 - sR - 18, 'Flies along TANGENT (1st Law!)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Crossed-out fake radial outward path
  E('line', { x1: sx0, y1: sy0 - sR, x2: sx0, y2: sy0 - sR - 62, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '5 4', opacity: 0.6 }, snapG);
  tr(cross(snapG, 13, '#FF6B6B'), sx0, sy0 - sR - 36);
  const sBall = E('circle', { cx: sx0, cy: sy0 - sR, r: 12, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, snapG);

  // Right-side summary points
  E('rect', { x: 18, y: -32, width: 312, height: 220, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#F06A8A', 'stroke-width': 2.5 }, snapG);
  T(snapG, 174, 8, '• F_c = resultant of REAL forces', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(snapG, 174, 42, '(tension, friction, gravity, normal)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(snapG, 174, 84, '• NEVER draw F_c on an FBD!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(snapG, 174, 126, '• Since F_c ⊥ v (cos 90° = 0):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(snapG, 174, 162, 'Centripetal force does ZERO work!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3. Flat Circular Bend Worked Example ('bend1')
  const bendG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, bendG);
  T(bendG, 0, -168, 'WORKED EXAMPLE — FLAT CIRCULAR BEND (NO SKID)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bendG, 0, -124, '1200 kg car  ·  radius r = 50.0 m  ·  μ_s = 0.60  ·  g = 9.81 m s⁻²', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -320, y: -95, width: 640, height: 270, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, bendG);
  T(bendG, 0, -52, '1. Vertical equilibrium on flat tarmac:   F_N = mg', { size: 19.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bendG, 0, -8, '2. Static friction supplies inward F_c:   mv²/r ≤ μ_s F_N = μ_s mg', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bendG, 0, 38, '3. Mass m CANCELS on both sides!   v_max = √(μ_s g r)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bendG, 0, 88, 'v_max = √(0.60 × 9.81 × 50.0) = √294.3 = 17.2 m s⁻¹', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bendG, 0, 140, 'Independent of car mass — same limit for a sports car or lorry!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Formula 1 Marina Bay Real-World Card ('f1')
  const cF1 = ibphyCard(d.fg,
    '**MARINA BAY FORMULA 1 CORNERING:**\n• Aerodynamic wings push cars **down** onto the tarmac\n• Normal reaction **F_N** jumps WITHOUT adding mass **m**!\n• Max static tyre friction **F_f = μ_s F_N** multiplies →\n  cars corner at over **4g** lateral acceleration!',
    { w: 705, size: 24, tab: 'SINGAPORE REAL WORLD', tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 5. Animated Vertical Loop Diagram ('loop1')
  const loopG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, loopG);
  T(loopG, 0, -182, 'VERTICAL CIRCULAR LOOPS — TOP VS BOTTOM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical circle on left (-165, 10, r=108)
  const lx = -165, ly = 10, lR = 108;
  E('circle', { cx: lx, cy: ly, r: lR, fill: 'none', stroke: '#94A3B8', 'stroke-width': 4 }, loopG);
  // Top cart
  E('circle', { cx: lx, cy: ly - lR, r: 11, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, loopG);
  arrow(loopG, lx - 10, ly - lR + 12, lx - 10, ly - lR + 58, { color: '#FF6B6B', width: 4, head: 11 });
  arrow(loopG, lx + 10, ly - lR + 12, lx + 10, ly - lR + 48, { color: '#56D69B', width: 4, head: 11 });
  T(loopG, lx, ly - lR - 18, 'TOP (both down)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Bottom cart
  E('circle', { cx: lx, cy: ly + lR, r: 11, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, loopG);
  arrow(loopG, lx, ly + lR - 12, lx, ly + lR - 72, { color: '#56D69B', width: 4.5, head: 12 });
  arrow(loopG, lx, ly + lR + 12, lx, ly + lR + 54, { color: '#FF6B6B', width: 4, head: 11 });
  T(loopG, lx + 16, ly + lR - 46, 'F_N', { size: 16, weight: 800, fill: '#56D69B' });
  T(loopG, lx + 16, ly + lR + 44, 'mg', { size: 16, weight: 800, fill: '#FCA5A5' });

  // Right-side equations
  E('rect', { x: -12, y: -135, width: 342, height: 138, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, loopG);
  T(loopG, 159, -100, 'TOP OF LOOP (weight helps)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(loopG, 159, -64, 'F_N + mg = mv²/r   (or T + mg)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(loopG, 159, -24, 'Min contact (F_N = 0):  v_min = √(gr)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -12, y: 20, width: 342, height: 130, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, loopG);
  T(loopG, 159, 54, 'BOTTOM OF LOOP (max F_N / T)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(loopG, 159, 92, 'F_N − mg = mv²/r  →  F_N = mg + mv²/r', { size: 15.8, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(loopG, 159, 128, 'Teardrop loops: tighter top r, wider bottom r!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('snap1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('bend1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('f1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('loop1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(ucmG, at('ucm1') + 0.05, end('ucm1') + 0.25, 780, 385);
  d.pop(snapG, at('snap1') + 0.05, end('snap1') + 0.25, 780, 385);
  d.pop(bendG, at('bend1') + 0.05, end('bend1') + 0.25, 780, 380);
  d.pop(cF1, at('f1') + 0.05, end('f1') + 0.2, 785, 375);
  d.pop(loopG, at('loop1') + 0.05, end('loop1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Live orbiting body during ucm1
    if (t >= at('ucm1') && t <= end('ucm1') + 0.3) {
      const ang = (t - at('ucm1')) * 1.15 - Math.PI / 2;
      const ox = cx + R * Math.cos(ang), oy = cy + R * Math.sin(ang);
      attr(radLine, 'x2', ox); attr(radLine, 'y2', oy);
      tr(orbG, ox, oy, 1, ang * 180 / Math.PI);
    }
    // String snap animation during snap1: orbits to top (f=0..0.42), snaps at top, flies tangent right!
    if (t >= at('snap1') && t <= end('snap1') + 0.3) {
      const f = clamp((t - at('snap1')) / Math.max(1.5, end('snap1') - at('snap1')));
      const snapAt = 0.42;
      if (f < snapAt) {
        const ang = lerp(-Math.PI * 1.5, -Math.PI / 2, f / snapAt);
        const bx = sx0 + sR * Math.cos(ang), by = sy0 + sR * Math.sin(ang);
        attr(sBall, 'cx', bx); attr(sBall, 'cy', by);
        attr(sStr, 'x2', bx); attr(sStr, 'y2', by); op(sStr, 1);
      } else {
        const q = clamp((f - snapAt) / (1 - snapAt));
        attr(sBall, 'cx', lerp(sx0, 145, q)); attr(sBall, 'cy', sy0 - sR);
        op(sStr, 0);
      }
    }
  };
});
