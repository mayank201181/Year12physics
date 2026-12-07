/* Scene 3: A.2 Newton's laws, FBDs & friction.
   FBD real-forces-only rule & equilibrium, Newton's 3 laws, Book-on-Table 3rd-Law Trap diagram,
   Self-adjusting static friction discovery (10 kg crate on 20° ramp -> 33.6 N not 41.5 N),
   SHOWPIECE Animated Inclined-Plane FBD & Worked Example (5.0 kg, 30°, μ_d=0.25 -> a=2.78 m s⁻²),
   Animated Connected-Masses Pulley Trick (3.0 kg + 2.0 kg -> a=3.92 m s⁻², T=11.8 N),
   and IB FA2025 Elastic, Buoyant & Viscous Forces trio (Hooke, Archimedes, Stokes). */
scene('forces', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('quanta');

  // 1. FBD & Equilibrium ('fbd1')
  const cFbd = ibphyCard(d.fg,
    '**FREE-BODY DIAGRAM RULES:**\n• Isolate **ONE** object; draw **REAL external forces ON it**:\n  Weight, Normal, Tension, Friction, Drag, Upthrust\n• **NEVER** draw velocity or **ma** on an FBD!\n• **Equilibrium (ΣF = 0):** stationary **OR** constant velocity!',
    { w: 705, size: 23, tab: 'REAL FORCES ONLY', tabCol: '#0369A1', stroke: IBPHY.sky, boldFill: '#FFE45C' });

  // 2. Newton's Three Laws ('laws1')
  const lawsSteps = ibphySteps(d.fg, "NEWTON'S THREE LAWS OF MOTION", [
    ['1ST LAW', 'Constant velocity unless **ΣF ≠ 0** (inertia)'],
    ['2ND LAW', '**F = Δp/Δt**  (constant mass: **F_net = ma**)'],
    ['3RD LAW', '**F_AB = −F_BA** · same type · **2 DIFFERENT bodies**'],
  ], { w: 725, stroke: IBPHY.gold });

  // 3. Book-on-Table 3rd-Law Trap Diagram ('third1')
  const thirdG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, thirdG);
  T(thirdG, 0, -168, "NEWTON'S 3RD-LAW TRAP — BOOK ON A TABLE", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: WRONG pair (W and F_N on same book)
  E('rect', { x: -325, y: -128, width: 310, height: 310, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, thirdG);
  T(thirdG, -170, -90, '✗  NOT A 3RD-LAW PAIR', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Table & book
  E('rect', { x: -255, y: 20, width: 170, height: 14, rx: 3, fill: '#64748B' }, thirdG);
  E('rect', { x: -218, y: -14, width: 96, height: 34, rx: 5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, thirdG);
  T(thirdG, -170, 9, 'BOOK', { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
  arrow(thirdG, -170, -14, -170, -68, { color: '#56D69B', width: 4, head: 12 });
  T(thirdG, -124, -46, 'F_N', { size: 17, weight: 800, fill: '#56D69B' });
  arrow(thirdG, -170, 20, -170, 74, { color: '#FF6B6B', width: 4, head: 12 });
  T(thirdG, -124, 62, 'W', { size: 17, weight: 800, fill: '#FF6B6B' });
  T(thirdG, -170, 118, 'Same object (book)\nDifferent force types!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right half: TRUE 3rd-Law pair (Book & Earth gravity)
  E('rect', { x: 15, y: -128, width: 310, height: 310, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, thirdG);
  T(thirdG, 170, -90, '✓  TRUE 3RD-LAW PAIR', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 122, y: -62, width: 96, height: 30, rx: 5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, thirdG);
  T(thirdG, 170, -42, 'BOOK', { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('circle', { cx: 170, cy: 64, r: 34, fill: ball('#22C55E', '#15803D'), stroke: '#BAE6FD', 'stroke-width': 3 }, thirdG);
  T(thirdG, 170, 70, 'EARTH', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(thirdG, 152, -30, 152, 22, { color: '#FFE45C', width: 4, head: 12 });
  arrow(thirdG, 188, 28, 188, -24, { color: '#FFE45C', width: 4, head: 12 });
  T(thirdG, 170, 128, 'Gravity on book ↔\nBook pulls Earth UP!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Self-Adjusting Static vs Dynamic Friction ('fric1')
  const fricG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, fricG);
  T(fricG, 0, -172, 'STATIC FRICTION IS SELF-ADJUSTING (F_f ≤ μ_s F_N)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -138, width: 640, height: 156, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, fricG);
  T(fricG, 0, -104, '10 kg crate at rest on 20° ramp  (μ_s = 0.45, μ_d = 0.30)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(fricG, 0, -64, 'Max static ceiling:  μ_s mg cos 20° = 41.5 N', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(fricG, 0, -28, 'Downhill weight:  mg sin 20° = 33.6 N  (< 41.5 N)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fricG, 0, 8, 'True static friction = 33.6 N (NOT 41.5 N — else it moves uphill!)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -320, y: 38, width: 640, height: 148, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fricG);
  T(fricG, 0, 74, 'Static (impending slip): F_f ≤ μ_s F_N  (threshold: tan θ_max = μ_s)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fricG, 0, 114, 'Dynamic (active sliding): F_f = μ_d F_N  (typically μ_d < μ_s)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fricG, 0, 154, 'Depends on normal reaction F_N (not area, and F_N ≠ mg on slopes!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. SHOWPIECE: Animated Inclined Plane FBD + 30° Worked Example ('ramp1' + 'ramp2')
  const rampG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, rampG);
  T(rampG, 0, -188, 'INCLINED PLANE FBD — SIN SLIDES · COS CLINGS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Ramp polygon on left side of panel: base (-310,120) to (10,120), top (10,-40) -> angle 26.6° (clean visual for 30°)
  E('polygon', { points: '-310,120 10,120 10,-40', fill: 'rgba(100,116,139,0.45)', stroke: '#94A3B8', 'stroke-width': 3 }, rampG);
  T(rampG, -242, 108, 'θ', { size: 20, weight: 800, fill: '#FFE45C' });

  // Sliding block group centred on ramp mid (-140, 22), rotated -26.57°
  const blkG = G(rampG);
  tr(blkG, -140, 16);
  const blkBox = G(blkG);
  E('rect', { x: -32, y: -22, width: 64, height: 44, rx: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5, transform: 'rotate(-26.57)' }, blkBox);
  T(blkBox, 0, 7, '5 kg', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A', transform: 'rotate(-26.57)' });

  // Real forces (solid): F_N up-left (-40,-80), F_f up-right (+56,-28), mg straight down (0,+92)
  const arrFN = arrow(blkG, 0, 0, -38, -76, { color: '#56D69B', width: 4.5, head: 13 });
  T(blkG, -48, -82, 'F_N', { size: 18, weight: 800, anchor: 'end', fill: '#56D69B' });
  const arrFf = arrow(blkG, 0, 0, 56, -28, { color: '#F5B731', width: 4.5, head: 13 });
  T(blkG, 62, -30, 'F_f', { size: 18, weight: 800, anchor: 'start', fill: '#FFE45C' });
  const arrMg = arrow(blkG, 0, 0, 0, 92, { color: '#FF6B6B', width: 4.5, head: 13 });
  T(blkG, 10, 98, 'mg', { size: 18, weight: 800, anchor: 'start', fill: '#FCA5A5' });

  // Dashed components: mg cos θ (+36,+72), mg sin θ (-56,+28)
  const compG = G(blkG);
  E('line', { x1: 0, y1: 0, x2: 36, y2: 72, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, compG);
  T(compG, 42, 70, 'mg cos θ', { size: 14.5, weight: 800, fill: '#BAE6FD' });
  E('line', { x1: 0, y1: 0, x2: -56, y2: 28, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, compG);
  T(compG, -68, 50, 'mg sin θ', { size: 14.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Right side: Step-by-step calculation box (appears during ramp2)
  const rCalc = G(rampG);
  E('rect', { x: 34, y: -145, width: 298, height: 292, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rCalc);
  T(rCalc, 183, -110, '5.0 kg · θ = 30° · μ_d = 0.25', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rCalc, 50, -72, 'mg sin 30° = 24.53 N', { size: 17, weight: 700, fill: '#BAE6FD', font: FB });
  T(rCalc, 50, -36, 'F_N = mg cos 30° = 42.48 N', { size: 17, weight: 700, fill: '#56D69B', font: FB });
  T(rCalc, 50, 0, 'F_f = 0.25 × 42.48 = 10.62 N', { size: 17, weight: 700, fill: '#FFE45C', font: FB });
  T(rCalc, 50, 38, 'F_net = 24.53 − 10.62 = 13.91 N', { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
  E('line', { x1: 48, y1: 58, x2: 316, y2: 58, stroke: '#64748B', 'stroke-width': 2 }, rCalc);
  T(rCalc, 183, 96, 'a = 13.91 / 5.0 = 2.78 m s⁻²', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rCalc, 183, 128, 'Mass cancels: g(sin θ − μ_d cos θ)!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const rampTip = chip(rampG, 'SIN Slides down the Slope · COS Clings to the Contact!', { size: 18, fill: '#1E293B', stroke: IBPHY.gold, sw: 2.5, color: '#FFE45C' });
  tr(rampTip, 0, 186);

  // 6. Connected Masses Pulley Trick ('pulley1')
  const pulG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, pulG);
  T(pulG, 0, -172, 'CONNECTED MASSES — WHOLE-SYSTEM PULLEY TRICK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Smooth table + pulley wheel
  E('rect', { x: -310, y: -42, width: 220, height: 22, rx: 4, fill: '#64748B' }, pulG);
  E('rect', { x: -310, y: -20, width: 26, height: 145, fill: '#475569' }, pulG);
  E('circle', { cx: -84, cy: -42, r: 18, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 3 }, pulG);
  // String & animated blocks
  const pStrH = E('line', { x1: -220, y1: -60, x2: -84, y2: -60, stroke: '#FFE45C', 'stroke-width': 3.5 }, pulG);
  const pStrV = E('line', { x1: -66, y1: -42, x2: -66, y2: 36, stroke: '#FFE45C', 'stroke-width': 3.5 }, pulG);
  const blk1 = G(pulG);
  E('rect', { x: -34, y: -42, width: 68, height: 42, rx: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, blk1);
  T(blk1, 0, -14, '3.0 kg', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const blk2 = G(pulG);
  E('rect', { x: -28, y: 0, width: 56, height: 46, rx: 6, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, blk2);
  T(blk2, 0, 29, '2.0 kg', { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Right-side two-step solution
  E('rect', { x: -16, y: -128, width: 344, height: 290, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, pulG);
  T(pulG, 156, -88, 'STEP 1: Whole system (M = 5.0 kg)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pulG, 156, -50, 'Tension T is internal & cancels!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(pulG, 156, -14, 'Driving weight = 2.0 × 9.81 = 19.62 N', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pulG, 156, 22, 'a = 19.62 / 5.0 = 3.92 m s⁻²', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 4, y1: 46, x2: 308, y2: 46, stroke: '#64748B', 'stroke-width': 2 }, pulG);
  T(pulG, 156, 82, 'STEP 2: Isolate 3.0 kg table block', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pulG, 156, 122, 'T = 3.0 × 3.924 = 11.8 N', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 7. IB FA2025 Elastic, Buoyant & Viscous Forces Trio ('fluid1')
  const fluidSteps = ibphySteps(d.fg, 'IB FA2025 A.2 — ELASTIC, BUOYANCY & DRAG', [
    ["HOOKE'S", '**F_H = −kx**  (restoring spring, k in N m⁻¹)'],
    ['BUOYANCY', '**F_b = ρVg**  (fluid ρ, submerged volume V)'],
    ['STOKES', '**F_d = 6πηrv**  (small slow laminar sphere)'],
    ['TERMINAL', 'In a fluid: **F_b + F_d = mg**  (ΣF = 0)'],
  ], { w: 725, stroke: IBPHY.teal });

  d.shot(0, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('laws1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('third1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('fric1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('ramp1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ramp2') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pulley1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('fluid1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(cFbd, at('fbd1') + 0.05, end('fbd1') + 0.2, 780, 375);
  d.pop(lawsSteps, at('laws1') + 0.05, end('laws1') + 0.2, 780, 380);
  d.pop(thirdG, at('third1') + 0.05, end('third1') + 0.2, 780, 380);
  d.pop(fricG, at('fric1') + 0.05, end('fric1') + 0.2, 785, 380);
  d.pop(rampG, at('ramp1') + 0.05, end('ramp2') + 0.25, 780, 385);
  d.pop(pulG, at('pulley1') + 0.05, end('pulley1') + 0.25, 780, 380);
  d.pop(fluidSteps, at('fluid1') + 0.05, end('fluid1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('laws1') && t <= end('laws1') + 0.3) {
      const f = clamp((t - at('laws1')) / Math.max(1, end('laws1') - at('laws1')));
      lawsSteps.step(1 + f * 3.5);
    }
    if (t >= at('ramp1') && t <= end('ramp2') + 0.3) {
      const f1 = clamp((t - at('ramp1')) / Math.max(1, end('ramp1') - at('ramp1')));
      arrFN.set(clamp(f1 * 3));
      arrFf.set(clamp(f1 * 3 - 0.3));
      arrMg.set(clamp(f1 * 3 - 0.6));
      op(compG, easeOut(clamp((f1 - 0.35) / 0.35)));
      const on2 = t >= at('ramp2') - 0.05;
      op(rCalc, on2 ? P(t, at('ramp2') + 0.05, 0.45, easeOut) : 0.15);
      // Slight smooth slide down slope during ramp2
      const sl = on2 ? clamp((t - at('ramp2')) / Math.max(1.5, end('ramp2') - at('ramp2'))) : 0;
      const dist = 20 * sl * sl;
      tr(blkG, -140 - dist * 0.894, 16 + dist * 0.447);
    }
    if (t >= at('pulley1') && t <= end('pulley1') + 0.3) {
      const f = clamp((t - at('pulley1') - 0.2) / Math.max(1.5, end('pulley1') - at('pulley1') - 0.4));
      const dx = 62 * f * f;
      tr(blk1, -248 + dx, -42);
      attr(pStrH, 'x1', -214 + dx);
      tr(blk2, -66, 26 + dx);
      attr(pStrV, 'y2', 26 + dx);
    }
    if (t >= at('fluid1')) {
      const f = clamp((t - at('fluid1')) / Math.max(1, end('fluid1') - at('fluid1')));
      fluidSteps.step(1 + f * 4.5);
    }
  };
});
