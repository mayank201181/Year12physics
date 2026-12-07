/* Scene 2: A.4 Moment of inertia, angular momentum & energy [HL].
   I = Σ m_i r_i² quadratic radius visual -> Shape factor table -> 6-symbol translation key ->
   Conservation & E_k = L²/(2I) -> SHOWPIECE Animated Figure Skater Arms-In Rig with live I, ω, L, E_k meters ->
   Real-world Divers, Millisecond Pulsars & F1 KERS flywheels. */
scene('inertia', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('quanta');

  // 1. Moment of Inertia I = Σ m_i r_i² ('moi1')
  const moiG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, moiG);
  T(moiG, 0, -168, 'MOMENT OF INERTIA:  I = Σ m_i r_i²   (kg m²)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Compare r vs 2r dumbbells
  const db1 = G(moiG); tr(db1, -170, -46);
  E('line', { x1: -56, y1: 0, x2: 56, y2: 0, stroke: '#94A3B8', 'stroke-width': 6 }, db1);
  E('circle', { cx: -56, cy: 0, r: 18, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, db1);
  E('circle', { cx: 56, cy: 0, r: 18, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, db1);
  E('circle', { cx: 0, cy: 0, r: 7, fill: '#FFE45C' }, db1);
  T(moiG, -170, 74, 'Distance r', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(moiG, -170, 104, 'I = 2 m r²', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const db2 = G(moiG); tr(db2, 165, -46);
  E('line', { x1: -98, y1: 0, x2: 98, y2: 0, stroke: '#94A3B8', 'stroke-width': 6 }, db2);
  E('circle', { cx: -98, cy: 0, r: 18, fill: ball('#F97316', '#C2410C'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, db2);
  E('circle', { cx: 98, cy: 0, r: 18, fill: ball('#F97316', '#C2410C'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, db2);
  E('circle', { cx: 0, cy: 0, r: 7, fill: '#FFE45C' }, db2);
  T(moiG, 165, 74, 'Distance 2r', { size: 21, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(moiG, 165, 104, 'I = 2 m (2r)² = 4× LARGER!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const moiNote = chip(moiG, 'Depends on BOTH mass AND how far mass sits from the axis!', { size: 19, fill: '#1E293B', stroke: '#38BDF8', sw: 2.5, color: '#FFFFFF' });
  tr(moiNote, 0, 158);

  // 2. Shape factor table ('shapes1')
  const shSteps = ibphySteps(d.fg, 'COMMON RIGID-BODY MOMENTS OF INERTIA', [
    ['SPHERE', 'Solid sphere: **I = (2/5) mR²**   (c = 0.40)'],
    ['CYLINDER', 'Solid cylinder / disc: **I = (1/2) mR²**   (c = 0.50)'],
    ['HOLLOW', 'Thin hollow sphere: **I = (2/3) mR²**   (c ≈ 0.67)'],
    ['HOOP', 'Thin hoop / ring: **I = mR²**   (c = 1.00)'],
    ['THIN ROD', 'Centre: **(1/12) mL²**   ·   End: **(1/3) mL²**'],
  ], { w: 725, stroke: IBPHY.sky });

  // 3. 6-Symbol Dictionary & Rotational Dynamics ('dyn1')
  const dynG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, dynG);
  T(dynG, 0, -168, 'THE 6-SYMBOL ROTATIONAL DICTIONARY [HL]', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pairs = [['m → I', '#38BDF8'], ['F → τ', '#F5B731'], ['p → L', '#56D69B'], ['x → θ', '#A78BFA'], ['v → ω', '#FB923C'], ['a → α', '#F472B6']];
  pairs.forEach(([txt, col], i) => {
    const x = -215 + (i % 3) * 215, y = i < 3 ? -105 : -35;
    E('rect', { x: x - 82, y: y - 24, width: 164, height: 48, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, dynG);
    T(dynG, x, y + 8, txt, { size: 24, weight: 800, anchor: 'middle', fill: col });
  });
  E('rect', { x: -325, y: 24, width: 650, height: 158, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dynG);
  T(dynG, 0, 62, '• Newton 2nd Law:   **τ_net = I α**   (mirrors F = ma)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dynG, 0, 106, '• Angular Momentum:   **L = I ω**   (kg m² s⁻¹ or N m s)', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(dynG, 0, 150, '• Angular Impulse:   **ΔL = τ Δt = Δ(Iω)**   (area under τ–t graph!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  // 4. Conservation & Rotational KE ('cons1')
  const cCons = ibphyCard(d.fg,
    '**CONSERVATION OF ANGULAR MOMENTUM:**\nIf net external torque **Στ_ext = 0**  ⇒  **I₁ω₁ = I₂ω₂**\n\n**ROTATIONAL KINETIC ENERGY:**\n**E_(k,rot) = ½ I ω² = L² / (2I)**\nGolden shortcut: if **L** stays fixed and **I ↓**, then **E_k ↑**!',
    { w: 710, size: 25, tab: 'CONSERVATION + ENERGY', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#FFE45C' });

  // 5. SHOWPIECE: Animated Figure Skater Arms-In Rig ('skate1' + 'skate2')
  const skG = G(d.fg);
  E('rect', { x: -358, y: -232, width: 716, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, skG);
  const skHead = T(skG, 0, -186, 'FIGURE SKATER: ARMS OUT → TUCKED  (Στ_ext = 0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Top-down animated skater spinner at (-185, -10)
  E('circle', { cx: -185, cy: -10, r: 122, fill: 'rgba(56,189,248,0.08)', stroke: '#334155', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, skG);
  const skater = G(skG); tr(skater, -185, -10);
  const armBar = E('line', { x1: -105, y1: 0, x2: 105, y2: 0, stroke: '#38BDF8', 'stroke-width': 12, 'stroke-linecap': 'round' }, skater);
  const handL = E('circle', { cx: -105, cy: 0, r: 14, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, skater);
  const handR = E('circle', { cx: 105, cy: 0, r: 14, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, skater);
  E('circle', { cx: 0, cy: 0, r: 30, fill: ball('#A78BFA', '#5B21B6'), stroke: '#FFFFFF', 'stroke-width': 3 }, skater);
  E('circle', { cx: 0, cy: -8, r: 6, fill: '#FFFFFF' }, skater);
  const skStat = T(skG, -185, 146, 'I₁ = 4.2  ·  ω₁ = 2.5 rad s⁻¹', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: 4 live vertical meters (I, ω, L, E_k)
  E('rect', { x: -28, y: -144, width: 356, height: 305, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, skG);
  const mI = meter(skG, { w: 40, h: 195, vertical: true, color: '#38BDF8', label: 'I', labelSize: 19, labelFill: '#38BDF8' }); tr(mI, 6, -102);
  const mW = meter(skG, { w: 40, h: 195, vertical: true, color: '#F5B731', label: 'ω', labelSize: 19, labelFill: '#FFE45C' }); tr(mW, 92, -102);
  const mL = meter(skG, { w: 40, h: 195, vertical: true, color: '#56D69B', label: 'L (fixed)', labelSize: 16, labelFill: '#56D69B' }); tr(mL, 178, -102);
  const mE = meter(skG, { w: 40, h: 195, vertical: true, color: '#F472B6', label: 'E_k', labelSize: 19, labelFill: '#F472B6' }); tr(mE, 264, -102);
  const vI = T(skG, 26, -112, '4.2', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const vW = T(skG, 112, -112, '2.5', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vL = T(skG, 198, -112, '10.5', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const vE = T(skG, 284, -112, '13.1 J', { size: 16, weight: 800, anchor: 'middle', fill: '#F472B6' });

  const skFoot = T(skG, 0, 202, 'L = 4.2 × 2.5 = 10.5 kg m² s⁻¹  →  ω₂ = 10.5 / 1.5 = 7.0 rad s⁻¹', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Real-World Trio ('real1')
  const rwSteps = ibphySteps(d.fg, 'CONSERVATION OF L & FLYWHEELS IN ACTION', [
    ['DIVERS', 'Tucking cuts **I** by 3–4× → triples/quadruples **ω** mid-air!'],
    ['PULSARS', 'Collapsing star shrinks → **I** plummets → **hundreds rev/s**!'],
    ['F1 KERS', 'Carbon flywheels put mass at the **rim** → huge **I** & **½Iω²**!'],
  ], { w: 720, stroke: IBPHY.violet });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('shapes1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dyn1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cons1') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('skate1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('skate2') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('real1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(moiG, at('moi1') + 0.05, end('moi1') + 0.2, 780, 385);
  d.pop(shSteps, at('shapes1') + 0.05, end('shapes1') + 0.2, 780, 385);
  d.pop(dynG, at('dyn1') + 0.05, end('dyn1') + 0.2, 780, 385);
  d.pop(cCons, at('cons1') + 0.05, end('cons1') + 0.2, 785, 375);
  d.pop(skG, at('skate1') + 0.05, end('skate2') + 0.25, 780, 385);
  d.pop(rwSteps, at('real1') + 0.05, end('real1') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('moi1') && t <= end('moi1') + 0.3) {
      const dt = t - at('moi1');
      tr(db1, -170, -46, 1, dt * 80);
      tr(db2, 165, -46, 1, dt * 20); // 4x harder to accelerate!
    }
    if (t >= at('shapes1') && t <= end('shapes1') + 0.3) {
      const f = clamp((t - at('shapes1')) / Math.max(1, end('shapes1') - at('shapes1')));
      shSteps.step(1 + f * 5.6);
    }
    if (t >= at('skate1') && t < at('real1')) {
      const on2 = t >= at('skate2') - 0.05;
      const tuck = ease(clamp((t - at('skate1') - 0.5) / Math.max(1, (end('skate1') - at('skate1')) * 0.72)));
      const armR = lerp(104, 42, tuck);
      attr(armBar, 'x1', -armR); attr(armBar, 'x2', armR);
      attr(handL, 'cx', -armR); attr(handR, 'cx', armR);
      const curI = lerp(4.2, 1.5, tuck);
      const curW = 10.5 / curI;
      const curE = 0.5 * curI * curW * curW;
      // Smooth integral-like phase for faster rotation as tucked
      const dt = Math.max(0, t - at('skate1'));
      const ang = dt * (95 + 185 * tuck);
      tr(skater, -185, -10, 1, ang);
      mI.set(curI / 4.8);
      mW.set(curW / 7.8);
      mL.set(0.62); // rock-steady L = 10.5!
      mE.set(curE / 42);
      setText(vI, curI.toFixed(1));
      setText(vW, curW.toFixed(1));
      setText(vL, '10.5');
      setText(vE, curE.toFixed(1) + ' J');
      setText(skStat, tuck > 0.7 ? 'TUCKED: I₂ = 1.5 · ω₂ = 7.0 rad s⁻¹' : 'OUT: I₁ = 4.2 · ω₁ = 2.5 rad s⁻¹');
      setText(skHead, on2 ? 'E_k = L² / (2I) JUMPS +23.6 J — MUSCLES DID INTERNAL WORK!'
        : 'FIGURE SKATER: I ↓  ⇒  ω ↑  WHILE L = 10.5 STAYS CONSTANT!');
      setText(skFoot, on2 ? 'ΔE_k = 36.75 − 13.125 = +23.6 J  (L conserved · E_k NOT conserved!)'
        : 'L = 4.2 × 2.5 = 10.5 kg m² s⁻¹  →  ω₂ = 10.5 / 1.5 = 7.0 rad s⁻¹');
    }
    if (t >= at('real1') && t <= end('real1') + 0.3) {
      const f = clamp((t - at('real1')) / Math.max(1, end('real1') - at('real1')));
      rwSteps.step(1 + f * 3.8);
    }
  };
});
