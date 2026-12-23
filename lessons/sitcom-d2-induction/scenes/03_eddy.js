/* Scene 3: D.4 [HL] Falling Magnets & Eddy Currents.
   SHOWPIECE 1: Bar Magnet Falling Through Coil + Live Double-Pulse ε-t Trace ('drop1'),
   Asymmetric Pulse & Equal Areas Breakdown ('asym1'),
   SHOWPIECE 2: Plastic vs Copper Pipe Race with Live Eddy-Current Rings ('pipe1'),
   Terminal Velocity & Joule Heating ('term1'), Vertical Slit vs Horizontal Washers ('slit1'),
   and Real-World Induction Applications ('apps1'). */
scene('eddy', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. SHOWPIECE 1: Bar Magnet Falling Through Coil + Live Double-Pulse Trace ('drop1')
  const dropG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, dropG);
  T(dropG, 0, -182, 'CLASSIC IB EXPERIMENT: MAGNET FALLING THROUGH A COIL', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Solenoid tube & falling magnet (-325..-115)
  E('rect', { x: -325, y: -140, width: 205, height: 266, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, dropG);
  const fallMag = G(dropG);
  E('rect', { x: -16, y: -32, width: 32, height: 32, rx: 3, fill: '#3B82F6', stroke: '#93C5FD', 'stroke-width': 1.5 }, fallMag);
  E('rect', { x: -16, y: 0, width: 32, height: 32, rx: 3, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 1.5 }, fallMag);
  T(fallMag, 0, -10, 'S', { size: 15, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(fallMag, 0, 22, 'N', { size: 15, weight: 800, anchor: 'middle', fill: '#FFF' });

  // Coil windings around middle (-264..-180, y=-44..44)
  E('rect', { x: -264, y: -44, width: 84, height: 88, rx: 6, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 2.5 }, dropG);
  for (let i = 0; i < 5; i++) {
    const yy = -34 + i * 17;
    E('path', { d: `M-264,${yy} C-240,${yy + 7} -204,${yy + 7} -180,${yy}`, fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, dropG);
  }
  const dropPhase = T(dropG, -222, 108, '1. ENTRY (repels N)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Live Double-Pulse ε-t Graph (-98..325)
  E('rect', { x: -102, y: -140, width: 427, height: 266, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#A78BFA', 'stroke-width': 2 }, dropG);
  E('line', { x1: -76, y1: -6, x2: 306, y2: -6, stroke: '#CBD5E1', 'stroke-width': 2 }, dropG);
  E('line', { x1: -70, y1: 112, x2: -70, y2: -120, stroke: '#CBD5E1', 'stroke-width': 2 }, dropG);
  T(dropG, -84, -106, 'ε', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dropG, 312, -2, 't', { size: 15, weight: 800, fill: '#CBD5E1' });

  // Pulse 1 (entry, x=-50..82, width=132, peak=-74 -> height 68)
  // Zero middle (82..136)
  // Pulse 2 (exit, x=136..226, width=90, peak=+94 -> depth 100)
  E('path', { d: 'M-50,-6 C-18,-6 -8,-74 16,-74 C40,-74 50,-6 82,-6 Z', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, dropG);
  E('line', { x1: 82, y1: -6, x2: 136, y2: -6, stroke: '#94A3B8', 'stroke-width': 3 }, dropG);
  E('path', { d: 'M136,-6 C158,-6 164,94 181,94 C198,94 204,-6 226,-6 Z', fill: 'rgba(251,146,60,0.30)', stroke: '#FB923C', 'stroke-width': 3 }, dropG);

  T(dropG, 16, -86, 'Entry (slower)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dropG, 16, -26, '+A₁', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(dropG, 109, -22, 'ε = 0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(dropG, 181, 46, '−A₂', { size: 15, weight: 800, anchor: 'middle', fill: '#FED7AA' });
  T(dropG, 240, 108, 'Exit (faster!)', { size: 14, weight: 800, anchor: 'middle', fill: '#FB923C' });

  const dropCur = E('line', { x1: -50, y1: -116, x2: -50, y2: 108, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, dropG);

  E('rect', { x: -325, y: 142, width: 650, height: 54, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, dropG);
  T(dropG, 0, 176, 'Entry: repels incoming pole  |  Inside: ΔΦ/Δt = 0  |  Exit: attracts departing tail!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Asymmetric Double-Pulse & Equal Areas Breakdown ('asym1')
  const asymG = ibphySteps(d.fg, 'WHY EXIT PULSE IS TALLER, NARROWER & EQUAL AREA', [
    ['GRAVITY', 'Magnet accelerates downward → **v_exit > v_entry**'],
    ['TALLER', 'Faster exit → steeper **|ΔΦ/Δt|** → **larger peak |ε|**'],
    ['NARROWER', 'Passes bottom edge faster → **shorter time Δt**'],
    ['OPPOSITE', 'Flux now **decreases** → **reversed polarity**!'],
    ['EQUAL AREA', 'Flux **0 → NΦ_max → 0** ⇒ **|A₁| = |A₂| = NΦ_max**!'],
  ], { w: 720, stroke: IBPHY.gold });

  // 3. SHOWPIECE 2: Plastic vs Copper Pipe Race ('pipe1')
  const pipeG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, pipeG);
  T(pipeG, 0, -182, 'PLASTIC vs COPPER PIPE  ·  EDDY-CURRENT BRAKING [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left tube: Plastic (free fall)
  E('rect', { x: -292, y: -124, width: 74, height: 244, rx: 8, fill: 'rgba(203,213,225,0.15)', stroke: '#94A3B8', 'stroke-width': 3 }, pipeG);
  T(pipeG, -255, -138, 'PLASTIC', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const plasMag = G(pipeG);
  E('rect', { x: -16, y: -22, width: 32, height: 22, rx: 2, fill: '#3B82F6' }, plasMag);
  E('rect', { x: -16, y: 0, width: 32, height: 22, rx: 2, fill: '#EF4444' }, plasMag);
  T(pipeG, -255, 146, 'No currents →', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(pipeG, -255, 168, 'FAST FREE FALL!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  // Middle tube: Copper (slow motion + swirling eddy rings)
  E('rect', { x: -128, y: -124, width: 74, height: 244, rx: 8, fill: 'rgba(217,119,6,0.28)', stroke: '#F59E0B', 'stroke-width': 3.5 }, pipeG);
  T(pipeG, -91, -138, 'COPPER', { size: 16, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  const eddyTop = E('ellipse', { cx: -91, cy: -36, rx: 42, ry: 9, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '8 4' }, pipeG);
  const eddyBot = E('ellipse', { cx: -91, cy: 26, rx: 42, ry: 9, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 4' }, pipeG);
  const copMag = G(pipeG);
  E('rect', { x: -16, y: -22, width: 32, height: 22, rx: 2, fill: '#3B82F6' }, copMag);
  E('rect', { x: -16, y: 0, width: 32, height: 22, rx: 2, fill: '#EF4444' }, copMag);
  T(pipeG, -91, 146, 'Eddy loops →', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(pipeG, -91, 168, 'SLOW FLOAT!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right explanation card
  E('rect', { x: 12, y: -136, width: 312, height: 274, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F59E0B', 'stroke-width': 2.5 }, pipeG);
  T(pipeG, 168, -102, '3-PILLAR IB PROOF', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pipeG, 32, -62, '1. FARADAY:', { size: 15.5, weight: 800, fill: '#38BDF8' });
  T(pipeG, 32, -38, 'Changing flux induces swirling', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(pipeG, 32, -16, 'circular eddy currents in copper.', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(pipeG, 32, 20, '2. LENZ:', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(pipeG, 32, 44, 'Bottom ring repels, top attracts', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(pipeG, 32, 66, '→ UPWARD braking force!', { size: 14.5, weight: 800, fill: '#56D69B', font: FB });
  T(pipeG, 32, 102, '3. ENERGY: GPE → I²R heat!', { size: 15.5, weight: 800, fill: '#FFE45C' });

  // 4. Terminal Velocity & Why Hovering is Impossible ('term1')
  const termG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, termG);
  T(termG, 0, -182, 'TERMINAL VELOCITY v_T & WHY HOVERING IS IMPOSSIBLE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left free-body force balance diagram
  E('rect', { x: -325, y: -140, width: 280, height: 262, rx: 14, fill: 'rgba(20,184,166,0.10)', stroke: '#14B8A6', 'stroke-width': 2.5 }, termG);
  T(termG, -185, -108, 'AT TERMINAL SPEED v_T', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Magnet + equal opposing arrows
  E('rect', { x: -230, y: -28, width: 36, height: 50, rx: 5, fill: '#EF4444', stroke: '#FFF', 'stroke-width': 2 }, termG);
  E('line', { x1: -212, y1: -32, x2: -212, y2: -84, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, termG);
  E('polygon', { points: '-212,-94 -220,-80 -204,-80', fill: '#56D69B' }, termG);
  T(termG, -178, -62, 'F_mag ∝ v', { size: 15, weight: 800, fill: '#56D69B' });
  E('line', { x1: -212, y1: 26, x2: -212, y2: 78, stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, termG);
  E('polygon', { points: '-212,88 -220,74 -204,74', fill: '#FF6B6B' }, termG);
  T(termG, -178, 66, 'W = mg', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(termG, -185, 110, 'F_mag = mg → net F = 0', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right explanation box
  E('rect', { x: -26, y: -140, width: 351, height: 262, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, termG);
  T(termG, 150, -106, 'CAN IT STOP & HOVER?  NO!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(termG, 150, -68, '• Induced current scales with v (I ∝ v)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(termG, 150, -36, '• If v = 0 → ΔΦ/Δt = 0 → I = 0!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(termG, 150, -6, '• Braking vanishes → gravity pulls down!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('line', { x1: -4, y1: 20, x2: 304, y2: 20, stroke: '#475569', 'stroke-width': 2 }, termG);
  T(termG, 150, 54, 'POWER BALANCE AT CONSTANT v_T:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(termG, 150, 88, 'Rate of GPE loss (mg v_T) = I²R heat!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -325, y: 138, width: 650, height: 58, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, termG);
  T(termG, 0, 174, 'Kinetic energy stays constant at v_T → 100% of lost GPE heats the copper!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Vertical Slit vs Horizontal Washers ('slit1')
  const slitG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, slitG);
  T(slitG, 0, -182, 'IB THINK-DEEPER TWIST: VERTICAL SLIT vs HORIZONTAL RINGS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Vertical Slit (fast drop)
  E('rect', { x: -325, y: -140, width: 314, height: 266, rx: 14, fill: 'rgba(255,107,107,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, slitG);
  T(slitG, -168, -108, 'VERTICAL SLIT  →  FALLS FASTER', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: -206, y: -82, width: 32, height: 126, rx: 4, fill: 'rgba(217,119,6,0.35)', stroke: '#F59E0B', 'stroke-width': 2.5 }, slitG);
  E('rect', { x: -162, y: -82, width: 32, height: 126, rx: 4, fill: 'rgba(217,119,6,0.35)', stroke: '#F59E0B', 'stroke-width': 2.5 }, slitG);
  T(slitG, -168, -14, 'GAP', { size: 12, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(slitG, -168, 72, 'Cuts the big loops round the pipe', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(slitG, -168, 96, 'small loops stay → weaker braking!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Horizontal Washers (still slow!)
  E('rect', { x: 11, y: -140, width: 314, height: 266, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.5 }, slitG);
  T(slitG, 168, -108, 'HORIZONTAL RINGS → STILL SLOW!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  for (let i = 0; i < 6; i++) {
    E('rect', { x: 130, y: -82 + i * 22, width: 76, height: 14, rx: 4, fill: 'rgba(217,119,6,0.45)', stroke: '#F59E0B', 'stroke-width': 2 }, slitG);
  }
  T(slitG, 168, 72, 'Eddy loops circle HORIZONTALLY', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(slitG, 168, 96, 'around each washer → STILL BRAKES!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -325, y: 142, width: 650, height: 54, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, slitG);
  T(slitG, 0, 176, 'Same principle: laminating transformer cores breaks eddy loops to cut heat loss!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 6. Real-World Induction Applications ('apps1')
  const appG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, appG);
  T(appG, 0, -182, 'REAL-WORLD ELECTROMAGNETIC INDUCTION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const apps = [
    { x: -215, col: '#38BDF8', title: 'EDDY BRAKES', l1: 'Roller coasters &', l2: 'drop-tower rides', l3: 'Thick metal fins in B', l4: 'Wear-free, fail-safe!' },
    { x: 0,    col: '#F59E0B', title: 'INDUCTION HOBS', l1: '20–50 kHz AC coil', l2: 'under glass cooktop', l3: 'Eddy currents heat', l4: 'pan base via I²R!' },
    { x: 215,  col: '#A78BFA', title: 'GUITARS & MICS', l1: 'Vibrating steel string', l2: 'or mic diaphragm', l3: 'Continuously alters Φ', l4: '→ AC audio signal!' },
  ];
  apps.forEach(a => {
    E('rect', { x: a.x - 98, y: -136, width: 196, height: 274, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: a.col, 'stroke-width': 2.5 }, appG);
    T(appG, a.x, -98, a.title, { size: 17, weight: 800, anchor: 'middle', fill: a.col });
    E('line', { x1: a.x - 76, y1: -80, x2: a.x + 76, y2: -80, stroke: '#475569', 'stroke-width': 1.8 }, appG);
    T(appG, a.x, -42, a.l1, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(appG, a.x, -14, a.l2, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(appG, a.x, 28, a.l3, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(appG, a.x, 62, a.l4, { size: 14.5, weight: 800, anchor: 'middle', fill: a.col, font: FB });
  });
  E('rect', { x: -325, y: 154, width: 650, height: 46, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, appG);
  T(appG, 0, 184, 'Every one obeys Faraday’s ε = −N(ΔΦ/Δt) + Lenz’s conservation of energy!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('asym1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pipe1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('term1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('slit1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('apps1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(dropG, at('drop1') + 0.05, end('drop1') + 0.25, 780, 380);
  d.pop(asymG, at('asym1') + 0.05, end('asym1') + 0.25, 780, 380);
  d.pop(pipeG, at('pipe1') + 0.05, end('pipe1') + 0.25, 780, 380);
  d.pop(termG, at('term1') + 0.05, end('term1') + 0.25, 780, 380);
  d.pop(slitG, at('slit1') + 0.05, end('slit1') + 0.25, 785, 380);
  d.pop(appG, at('apps1') + 0.05, end('apps1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('drop1') && t <= end('drop1') + 0.3) {
      const dur = Math.max(1, end('drop1') - at('drop1'));
      const p = clamp((t - at('drop1')) / (dur * 0.88));
      // Accelerating drop y = -102 + 190 * p^1.35
      const my = -102 + 190 * Math.pow(p, 1.35);
      tr(fallMag, -222, my);
      const cx = lerp(-50, 232, p);
      attr(dropCur, 'x1', cx); attr(dropCur, 'x2', cx);
      if (cx < 82) setText(dropPhase, '1. ENTRY (repels N)');
      else if (cx < 136) setText(dropPhase, '2. INSIDE (ε = 0)');
      else setText(dropPhase, '3. EXIT (attracts S)');
    }
    if (t >= at('asym1') && t <= end('asym1') + 0.3) {
      asymG.step(1 + 4.5 * clamp((t - at('asym1')) / Math.max(1, end('asym1') - at('asym1'))));
    }
    if (t >= at('pipe1') && t <= end('pipe1') + 0.3) {
      const dt = (t - at('pipe1')) % 3.8;
      // Plastic drops fast in 0.7s
      const pFast = clamp(dt / 0.65);
      tr(plasMag, -255, lerp(-96, 94, pFast * pFast));
      // Copper drifts slowly over 3.5s
      const pSlow = clamp(dt / 3.5);
      const cy = lerp(-96, 90, pSlow);
      tr(copMag, -91, cy);
      attr(eddyTop, 'cy', clamp(cy - 30, -112, 108));
      attr(eddyBot, 'cy', clamp(cy + 30, -112, 108));
    }
  };
});
