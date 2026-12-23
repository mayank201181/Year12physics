/* Scene 4: A.2 Momentum, impulse & collisions.
   Momentum p = mv & general Newton's 2nd Law F = Δp/Δt,
   Animated Cricket Ball Rebound Sign-Flip (0.15 kg, -30 -> +30 m s⁻¹, 0.010 s -> 900 N),
   SHOWPIECE Dual F-t Impulse Curves (Hard impact vs Airbag — identical area J = Δp!),
   Conservation of Momentum (1D & 2D from 3rd Law), Elastic vs Inelastic vs Explosion Classifier,
   and Animated 1D Sticky Trolley Collision Worked Example (2.0 kg & 1.0 kg -> +2.5 m s⁻¹, 12.0 J lost). */
scene('momentum', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Momentum & General 2nd Law ('mom1')
  const cMom = ibphyCard(d.fg,
    '**LINEAR MOMENTUM:**  **p = mv**   (vector, **kg m s⁻¹ ≡ N s**)\n**GENERAL NEWTON\'S 2ND LAW:**  **F = Δp / Δt**\n• Works even when **mass flows continuously**:\n  rockets, water jets, and sand falling onto a belt!',
    { w: 700, size: 24, tab: 'MOMENTUM & F = Δp/Δt', tabCol: '#0369A1', stroke: IBPHY.sky, boldFill: '#FFE45C' });

  // 2. Animated Cricket Ball Rebound Sign Flip ('crick1')
  const crkG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, crkG);
  T(crkG, 0, -172, 'IMPULSE SIGN-FLIP — CRICKET BALL REBOUND', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bat vertical bar on left (x=-235), ball moves in from right then rebounds right!
  E('rect', { x: -265, y: -120, width: 22, height: 118, rx: 6, fill: '#D97706', stroke: '#FEF3C7', 'stroke-width': 2.5 }, crkG);
  T(crkG, -254, -130, 'BAT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cBall = E('circle', { cx: 140, cy: -62, r: 16, fill: ball('#EF4444', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, crkG);
  arrow(crkG, 180, -88, 20, -88, { color: '#FCA5A5', width: 4, head: 12 });
  T(crkG, 100, -102, 'Before: u = −30 m s⁻¹', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(crkG, 20, -34, 180, -34, { color: '#56D69B', width: 4, head: 12 });
  T(crkG, 100, -8, 'After: v = +30 m s⁻¹  (+ right)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Wrong vs Right calculation boxes
  E('rect', { x: -320, y: 24, width: 640, height: 54, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2 }, crkG);
  T(crkG, 0, 58, '✗  WRONG: 0.15(30 − 30) = 0  (dropped the minus sign!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -320, y: 94, width: 640, height: 96, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, crkG);
  T(crkG, 0, 130, '✓  Δp = 0.15 × (30 − (−30)) = +9.0 N s  (DOUBLE!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crkG, 0, 168, 'Average force:  F = Δp / Δt = 9.0 / 0.010 = 900 N', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3. SHOWPIECE: Animated Dual F-t Impulse Curves ('imp1')
  const impG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, impG);
  T(impG, 0, -178, 'IMPULSE = AREA UNDER F–t GRAPH (AIRBAG SAFETY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -280, y1: 112, x2: 295, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, impG);
  E('line', { x1: -280, y1: 112, x2: -280, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, impG);
  T(impG, 306, 118, 't', { size: 20, weight: 800, fill: '#E2E8F0' });
  T(impG, -294, -124, 'F', { size: 20, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Sharp hard-impact peak (small Δt, huge peak)
  const hardCurve = E('path', { d: 'M-245,112 Q-206,-328 -167,112 Z', fill: 'rgba(239,68,68,0.34)', stroke: '#FF6B6B', 'stroke-width': 4 }, impG);
  const hardLbl = T(impG, -108, -92, 'Hard impact (~15 ms)\nSmall Δt → HUGE F!', { size: 17.5, weight: 800, fill: '#FCA5A5' });

  // Broad airbag curve (large Δt, much lower peak, SAME area)
  const softCurve = E('path', { d: 'M-245,112 Q15,46 275,112 Z', fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 4 }, impG);
  const softLbl = T(impG, 110, -24, 'Airbag / crumple (~100 ms)\nLarge Δt → 6× LOWER F!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  const areaBadge = chip(impG, 'IDENTICAL AREA  →  SAME Δp!  (Airbag increases Δt, NOT Δp)', { size: 17.5, fill: '#1E293B', stroke: IBPHY.gold, sw: 2.5, color: '#FFE45C' });
  tr(areaBadge, 0, 174);

  // 4. Conservation of Momentum ('cons1')
  const cCons = ibphyCard(d.fg,
    '**ISOLATED SYSTEM (ΣF_ext = 0):**\nBy Newton\'s 3rd Law: **F_AB Δt = −F_BA Δt** → **Δ(p_A + p_B) = 0**\n• **1D:** **m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂**\n• **2D (HL only):** conserve **Σp_x** and **Σp_y** independently!\n• **Explosions from rest:** **0 = m₁v₁ + m₂v₂**',
    { w: 705, size: 23, tab: 'MOMENTUM CONSERVATION', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 5. Collision Classification ('coll1')
  const collSteps = ibphySteps(d.fg, 'COLLISIONS & EXPLOSIONS (ALL ISOLATED CONSERVE p)', [
    ['ELASTIC', 'Momentum **p** conserved · **E_k CONSERVED**'],
    ['INELASTIC', 'Momentum **p** conserved · **E_k DECREASES** (heat/sound)'],
    ['EXPLOSION', 'Momentum **p** conserved · **E_k INCREASES** (stored E)'],
  ], { w: 725, stroke: IBPHY.teal });

  // 6. Animated 1D Sticky Trolley Collision Worked Example ('trol1' + 'trol2')
  const trolG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, trolG);
  T(trolG, 0, -184, 'WORKED EXAMPLE — 1D INELASTIC TROLLEY COLLISION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Frictionless track
  E('line', { x1: -315, y1: -56, x2: 315, y2: -56, stroke: '#94A3B8', 'stroke-width': 5 }, trolG);
  // Trolley 1 (2.0 kg, blue)
  const tr1 = G(trolG);
  E('rect', { x: -46, y: -56, width: 92, height: 44, rx: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tr1);
  E('circle', { cx: -26, cy: -8, r: 8, fill: '#CBD5E1' }, tr1);
  E('circle', { cx: 26, cy: -8, r: 8, fill: '#CBD5E1' }, tr1);
  T(tr1, 0, -28, '2.0 kg', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const tr1v = T(tr1, 0, -68, '+4.5 m s⁻¹ →', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Trolley 2 (1.0 kg, amber)
  const tr2 = G(trolG);
  E('rect', { x: -38, y: -56, width: 76, height: 44, rx: 8, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2.5 }, tr2);
  E('circle', { cx: -20, cy: -8, r: 8, fill: '#CBD5E1' }, tr2);
  E('circle', { cx: 20, cy: -8, r: 8, fill: '#CBD5E1' }, tr2);
  T(tr2, 0, -28, '1.0 kg', { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const tr2v = T(tr2, 0, -68, '← −1.5 m s⁻¹', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Momentum step box
  E('rect', { x: -320, y: -24, width: 640, height: 96, rx: 14, fill: 'rgba(56,189,248,0.13)', stroke: '#38BDF8', 'stroke-width': 2.5 }, trolG);
  T(trolG, 0, 12, 'p_i = (2.0)(+4.5) + (1.0)(−1.5) = 9.0 − 1.5 = +7.5 kg m s⁻¹', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trolG, 0, 50, 'Stuck together (3.0 kg):  v = +7.5 / 3.0 = +2.5 m s⁻¹ (right)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Energy loss box (appears in trol2)
  const tEng = G(trolG);
  E('rect', { x: -320, y: 90, width: 640, height: 114, rx: 14, fill: 'rgba(245,183,49,0.13)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, tEng);
  T(tEng, 0, 122, 'E_ki = ½(2.0)(4.5)² + ½(1.0)(1.5)² = 20.25 + 1.125 = 21.375 J', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(tEng, 0, 154, 'E_kf = ½(3.0)(2.5)² = 9.375 J', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(tEng, 0, 188, 'Kinetic energy dissipated = 21.375 − 9.375 = 12.0 J  (heat + sound)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('crick1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('imp1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cons1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('coll1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('trol1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trol2') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cMom, at('mom1') + 0.05, end('mom1') + 0.2, 780, 375);
  d.pop(crkG, at('crick1') + 0.05, end('crick1') + 0.25, 780, 380);
  d.pop(impG, at('imp1') + 0.05, end('imp1') + 0.25, 780, 385);
  d.pop(cCons, at('cons1') + 0.05, end('cons1') + 0.2, 785, 375);
  d.pop(collSteps, at('coll1') + 0.05, end('coll1') + 0.2, 780, 380);
  d.pop(trolG, at('trol1') + 0.05, end('trol2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Cricket ball bounce animation
    if (t >= at('crick1') && t <= end('crick1') + 0.3) {
      const f = clamp((t - at('crick1')) / Math.max(1.5, end('crick1') - at('crick1')));
      const bx = f < 0.45 ? lerp(210, -225, f / 0.45) : lerp(-225, 210, (f - 0.45) / 0.55);
      attr(cBall, 'cx', bx);
    }
    // Dual F-t curve reveal
    if (t >= at('imp1') && t <= end('imp1') + 0.3) {
      const f = clamp((t - at('imp1')) / Math.max(1, end('imp1') - at('imp1')));
      op(hardCurve, clamp(f * 3.5)); op(hardLbl, clamp(f * 3.5));
      const pSoft = easeOut(clamp((f - 0.32) / 0.32));
      op(softCurve, pSoft); op(softLbl, pSoft);
    }
    if (t >= at('coll1') && t <= end('coll1') + 0.3) {
      const f = clamp((t - at('coll1')) / Math.max(1, end('coll1') - at('coll1')));
      collSteps.step(1 + f * 3.5);
    }
    // Trolley collision animation: collide at f=0.52 during trol1, then glide together right!
    if (t >= at('trol1')) {
      const f = clamp((t - at('trol1')) / Math.max(2, end('trol1') - at('trol1')));
      const hit = 0.52;
      if (f < hit) {
        const q = f / hit;
        tr(tr1, lerp(-230, -46, q), -56);
        tr(tr2, lerp(155, 38, q), -56);
        setText(tr1v, '+4.5 m s⁻¹ →');
        setText(tr2v, '← −1.5 m s⁻¹');
      } else {
        const q = clamp((f - hit) / (1 - hit));
        const shift = lerp(0, 150, q);
        tr(tr1, -46 + shift, -56);
        tr(tr2, 38 + shift, -56);
        setText(tr1v, '+2.5 m s⁻¹ →');
        setText(tr2v, 'STUCK!');
      }
      op(tEng, P(t, at('trol2') + 0.05, 0.45, easeOut));
    }
  };
});
