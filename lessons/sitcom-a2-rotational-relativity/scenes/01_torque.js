/* Scene 1: A.4 Torque, equilibrium & rotational SUVAT [HL].
   Classroom door discovery -> Linear–Angular Dictionary (radians! + a_t & a_c) ->
   Rotational SUVAT -> Flywheel 600 rpm worked example -> SHOWPIECE Animated Lever-Arm Torque Resolver ->
   Pure Couple Wheel -> Complete Static Equilibrium -> Hinged 12.0 kg Beam worked example (T = 118 N). */
scene('torque', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector');

  // 1. Classroom door discovery ('door1')
  const doorG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, doorG);
  T(doorG, 0, -158, 'WHY DOES THE SAME FORCE TURN DIFFERENTLY?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top-down door slab
  E('rect', { x: -270, y: -22, width: 430, height: 28, rx: 6, fill: '#3B82F6', stroke: '#93C5FD', 'stroke-width': 3 }, doorG);
  E('circle', { cx: -270, cy: -8, r: 12, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 3 }, doorG);
  T(doorG, -270, 32, 'HINGE\n(r = 0)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 3 pushes
  arrow(doorG, -210, 95, -210, 12, { color: '#FB923C', width: 5 });
  T(doorG, -210, 124, 'Small r\n(weak τ)', { size: 17, weight: 700, anchor: 'middle', fill: '#FB923C', font: FB });
  arrow(doorG, 130, 102, 130, 12, { color: '#56D69B', width: 7 });
  T(doorG, 130, 128, 'Max r, 90°\n(MAX τ!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(doorG, 290, -8, 174, -8, { color: '#EF4444', width: 6 });
  T(doorG, 240, -34, 'θ = 0°/180°\nτ = 0!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const doorChip = chip(doorG, 'τ  =  F r sin θ   (ONLY perpendicular force turns!)', { size: 20, fill: '#1E293B', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(doorChip, 0, -96);

  // 2. Linear-Angular Dictionary ('dict1')
  const dictG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, dictG);
  T(dictG, 0, -168, 'LINEAR–ANGULAR DICTIONARY  (ALWAYS IN RADIANS!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const dictRows = [
    ['s = rθ', 'Angular displacement θ  (2π rad = 360°)'],
    ['v = rω', 'Angular velocity ω = Δθ/Δt  (rad s⁻¹)'],
    ['a_t = rα', 'Tangential accel. α = Δω/Δt  (rad s⁻²)'],
    ['ω = 2πf', 'Period link ω = 2π / T  (rad s⁻¹)'],
  ];
  dictRows.forEach(([eq, desc], i) => {
    const ry = -112 + i * 62;
    E('rect', { x: -325, y: ry - 22, width: 155, height: 44, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dictG);
    T(dictG, -247, ry + 7, eq, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(dictG, -152, ry + 7, desc, { size: 20, weight: 700, fill: '#F8FAFC', font: FB });
  });
  E('rect', { x: -325, y: 126, width: 650, height: 66, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, dictG);
  T(dictG, 0, 154, 'TWO perpendicular accelerations on a spinning disc:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dictG, 0, 180, 'Tangential a_t = rα (speed)  ⊥  Centripetal a_c = v²/r = ω²r (direction)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Rotational SUVAT ('suvat1')
  const suvatSteps = ibphySteps(d.fg, 'ROTATIONAL SUVAT  (CONSTANT α ONLY)', [
    ['EQ 1', '**ω_f  =  ω_i + αt**   (mirrors v = u + at)'],
    ['EQ 2', '**Δθ  =  ω_i t + ½αt²**   (mirrors s = ut + ½at²)'],
    ['EQ 3', '**Δθ  =  ½(ω_i + ω_f)t**   (average angular speed)'],
    ['EQ 4', '**ω_f²  =  ω_i² + 2αΔθ**   (time-free equation!)'],
  ], { w: 720, stroke: IBPHY.accent });

  // 4. Worked Example: Flywheel ('fly1')
  const flySteps = ibphySteps(d.fg, 'WORKED EXAMPLE: FLYWHEEL  (0 → 600 rpm in 8.0 s)', [
    ['1. RAD s⁻¹', '**ω_f = (600 × 2π) / 60 = 20π ≈ 62.83 rad s⁻¹**'],
    ['2. FIND α', '**α = (20π − 0) / 8.0 = 2.5π ≈ 7.85 rad s⁻²**'],
    ['3. FIND Δθ', '**Δθ = ½(0 + 20π)(8.0) = 80π rad**'],
    ['4. REVS', '**N = 80π / (2π) = 40 revolutions!**'],
  ], { w: 720, stroke: IBPHY.gold });

  // 5. SHOWPIECE: Animated Lever-Arm Torque Resolver ('tau1')
  const tauG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, tauG);
  T(tauG, 0, -176, 'TORQUE RESOLVER:  τ = F r sin θ = F d_⊥', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beam from pivot (-250, 40) to force point (130, 40)
  E('rect', { x: -250, y: 30, width: 380, height: 20, rx: 5, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, tauG);
  E('polygon', { points: '-250,50 -272,88 -228,88', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, tauG);
  E('circle', { cx: -250, cy: 40, r: 8, fill: '#FFE45C' }, tauG);
  T(tauG, -250, 114, 'Pivot P', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // r dimension line
  E('line', { x1: -242, y1: 72, x2: 128, y2: 72, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, tauG);
  T(tauG, -58, 96, 'r (distance from pivot)', { size: 18, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  // Animated Force vector F, F sin theta component, angle label
  const fLine = E('line', { x1: 130, y1: 30, x2: 220, y2: -100, stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round' }, tauG);
  const fDot = E('circle', { cx: 220, cy: -100, r: 7, fill: '#EF4444' }, tauG);
  const fLbl = T(tauG, 234, -96, 'F', { size: 24, weight: 800, fill: '#EF4444' });
  const perpLine = E('line', { x1: 130, y1: 30, x2: 130, y2: -100, stroke: '#A78BFA', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, tauG);
  const perpLbl = T(tauG, 114, -46, 'F sin θ', { size: 20, weight: 800, anchor: 'end', fill: '#C4B5FD' });
  const refH = E('line', { x1: 130, y1: 30, x2: 265, y2: 30, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, tauG);
  const angRead = T(tauG, 240, 14, 'θ = 55°', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tauRead = chip(tauG, 'SI UNIT: N m   (NEVER write joules — τ is turning effect!)', { size: 19, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 3, color: '#FFE45C' });
  tr(tauRead, 0, 168);

  // 6. Pure Couple Wheel ('couple1')
  const cplG = G(d.fg);
  E('rect', { x: -350, y: -212, width: 700, height: 424, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, cplG);
  T(cplG, 0, -166, 'PURE COUPLE:  ΣF = 0  ·  τ_couple = F d', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wheel = G(cplG); tr(wheel, -130, 8);
  E('circle', { r: 102, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 6 }, wheel);
  E('line', { x1: -102, y1: 0, x2: 102, y2: 0, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, wheel);
  E('line', { x1: 0, y1: -102, x2: 0, y2: 102, stroke: 'rgba(148,163,184,0.35)', 'stroke-width': 2.5 }, wheel);
  E('circle', { r: 8, fill: '#FFE45C' }, wheel);
  T(cplG, -130, -8, 'd', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(cplG, -232, 8, -232, 132, { color: '#EF4444', width: 6 });
  T(cplG, -252, 88, 'F', { size: 24, weight: 800, anchor: 'end', fill: '#EF4444' });
  arrow(cplG, -28, 8, -28, -116, { color: '#EF4444', width: 6 });
  T(cplG, -8, -56, 'F', { size: 24, weight: 800, fill: '#EF4444' });
  // Proof card on right
  E('rect', { x: 35, y: -115, width: 285, height: 245, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#14B8A6', 'stroke-width': 2.5 }, cplG);
  T(cplG, 178, -74, 'WHY PIVOT-FREE?', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cplG, 178, -32, '• Equal magnitude F\n• Opposite directions\n• Parallel lines, gap d\n• Net force ΣF = 0', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(cplG, 178, 92, 'F(x + d) − Fx = Fd\nPivot x cancels!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 7. Complete Static Equilibrium ('eq1')
  const eqComp = ibphyCompare(d.fg,
    { title: '1. TRANSLATIONAL', col: '#38BDF8', body: '**ΣF_x = 0  &  ΣF_y = 0**\nZero linear acceleration\n• Draw exact force\n  application points\n• Never collapse beam to a dot!' },
    { title: '2. ROTATIONAL', col: '#56D69B', body: '**Στ = 0  (ANY pivot!)**\nClockwise = Anticlockwise\n• **PRO TIP:** Pick pivot\n  at the hinge to cancel\n  unknown reaction forces!' },
    { w: 720 });

  // 8. Worked Example: Hinged 12.0 kg, 4.00 m Beam ('beam1')
  const beamG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, beamG);
  T(beamG, 0, -176, 'WORKED EXAMPLE: HINGED BEAM  (12.0 kg, 4.00 m)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Wall & beam
  E('rect', { x: -308, y: -130, width: 22, height: 220, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 2 }, beamG);
  E('rect', { x: -286, y: 12, width: 320, height: 18, rx: 4, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 2.5 }, beamG);
  E('circle', { cx: -286, cy: 21, r: 8, fill: '#FFE45C' }, beamG);
  T(beamG, -276, 54, 'Pivot P\n(r = 0)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Weight at midpoint (-126, 30)
  arrow(beamG, -126, 30, -126, 118, { color: '#EF4444', width: 5 });
  T(beamG, -126, 144, 'W = 117.72 N\n(r = 2.00 m)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Cable from right end (34, 12) up to wall (-286, -120) at 30°
  E('line', { x1: 34, y1: 12, x2: -286, y2: -120, stroke: '#56D69B', 'stroke-width': 4 }, beamG);
  T(beamG, -52, -48, 'T (30.0°)', { size: 19, weight: 800, fill: '#56D69B' });
  T(beamG, 34, 54, 'r = 4.00 m', { size: 16, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  // Right calculation box
  E('rect', { x: 74, y: -135, width: 256, height: 320, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, beamG);
  T(beamG, 202, -96, 'MOMENTS ABOUT P', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(beamG, 90, -56, 'CW weight torque:\n117.72 × 2.00\n= 235.44 N m', { size: 17, weight: 700, fill: '#FCA5A5', font: FB });
  T(beamG, 90, 38, 'ACW cable torque:\nT × 4.00 × sin 30°\n= 2.00 T', { size: 17, weight: 700, fill: '#56D69B', font: FB });
  E('rect', { x: 88, y: 122, width: 228, height: 48, rx: 10, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 2.5 }, beamG);
  T(beamG, 202, 153, 'T = 118 N (3 s.f.)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dict1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('suvat1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('fly1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tau1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('couple1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('eq1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('beam1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(doorG, at('door1') + 0.05, end('door1') + 0.2, 780, 380);
  d.pop(dictG, at('dict1') + 0.05, end('dict1') + 0.2, 780, 385);
  d.pop(suvatSteps, at('suvat1') + 0.05, end('suvat1') + 0.2, 780, 385);
  d.pop(flySteps, at('fly1') + 0.05, end('fly1') + 0.2, 780, 385);
  d.pop(tauG, at('tau1') + 0.05, end('tau1') + 0.2, 780, 385);
  d.pop(cplG, at('couple1') + 0.05, end('couple1') + 0.2, 780, 385);
  d.pop(eqComp, at('eq1') + 0.05, end('eq1') + 0.2, 780, 380);
  d.pop(beamG, at('beam1') + 0.05, end('beam1') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('suvat1') && t <= end('suvat1') + 0.3) {
      const f = clamp((t - at('suvat1')) / Math.max(1, end('suvat1') - at('suvat1')));
      suvatSteps.step(1 + f * 4.5);
    }
    if (t >= at('fly1') && t <= end('fly1') + 0.3) {
      const f = clamp((t - at('fly1')) / Math.max(1, end('fly1') - at('fly1')));
      flySteps.step(1 + f * 4.5);
    }
    if (t >= at('tau1') && t <= end('tau1') + 0.3) {
      const p = clamp((t - at('tau1')) / Math.max(1, end('tau1') - at('tau1')));
      const deg = lerp(25, 85, ease(p));
      const rad = deg * Math.PI / 180, L = 155;
      const fx = 130 + L * Math.cos(rad), fy = 30 - L * Math.sin(rad);
      attr(fLine, 'x2', fx); attr(fLine, 'y2', fy);
      attr(fDot, 'cx', fx); attr(fDot, 'cy', fy);
      attr(fLbl, 'x', fx + 14); attr(fLbl, 'y', fy + 6);
      attr(perpLine, 'y2', fy);
      attr(perpLbl, 'y', (30 + fy) / 2 + 6);
      setText(angRead, `θ = ${Math.round(deg)}° (sin=${Math.sin(rad).toFixed(2)})`);
    }
    if (t >= at('couple1') && t <= end('couple1') + 0.3) {
      const rot = -(t - at('couple1')) * 45;
      tr(wheel, -130, 8, 1, rot);
    }
  };
});
