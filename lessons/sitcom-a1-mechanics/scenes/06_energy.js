/* Scene 6: A.3 Work, energy, power & efficiency.
   Mechanical work W = Fs cos θ & F-s graph area, 3 energy stores + rifle/bullet p²/(2m) insight,
   Two-Sleds Path-Independence Discovery (h = 20 m -> v = 19.8 m s⁻¹ + friction mgh = ½mv² + F_f d),
   SHOWPIECE Animated Spring Launcher + Smooth Ramp (k=800, Δx=0.25 m, m=0.50 kg -> 25.0 J -> 10.0 m s⁻¹ -> 5.10 m)
   with live E_H / E_k / E_p energy meters, Power P = Fv & hill-climb, Animated Sankey Diagram (75% motor + MRT),
   and Electric Hoist Worked Example (400 kg, 12.0 m, 16.0 s, 75% -> P_out=2.94 kW, P_in=3.92 kW). */
scene('energy', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Mechanical Work & F-s Area ('work1')
  const cWork = ibphyCard(d.fg,
    '**MECHANICAL WORK:**  **W = F s cos θ**   (scalar, **1 J = 1 N m**)\n• **θ = 90°** (normal, centripetal): **W = 0** (zero work!)\n• **90° < θ ≤ 180°** (friction): **negative work** (removes E)\n• Varying force (spring): **W = Area under F–s graph**!\n  (Compare: Area under **F–t** = impulse Δp!)',
    { w: 710, size: 23, tab: 'WORK DONE & F–s AREA', tabCol: '#0369A1', stroke: IBPHY.sky, boldFill: '#FFE45C' });

  // 2. Three Mechanical Energy Stores + Recoil Insight ('stores1')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, stG);
  T(stG, 0, -172, 'THREE MECHANICAL ENERGY STORES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 store cards across top
  [[-222, 'KINETIC', 'E_k = ½mv²', '= p² / (2m)', '#38BDF8'],
   [0, 'GRAVITATIONAL', 'ΔE_p = mgΔh', '(vertical Δh!)', '#56D69B'],
   [222, 'ELASTIC SPRING', 'E_H = ½kΔx²', '(triangle F–x)', '#F5B731']].forEach(([cx, head, eq, sub, col]) => {
    E('rect', { x: cx - 102, y: -135, width: 204, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, stG);
    T(stG, cx, -96, head, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(stG, cx, -50, eq, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(stG, cx, -10, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });

  // Recoil E_k = p²/(2m) insight box
  E('rect', { x: -324, y: 46, width: 648, height: 146, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, stG);
  T(stG, 0, 82, 'WORK–ENERGY THEOREM:  W_net = ΔE_k   |   RECOIL INSIGHT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, 120, 'Bullet & rifle share equal |p| → E_k = p²/(2m) ∝ 1/m!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stG, 0, 158, 'A 500× lighter bullet carries 500× MORE kinetic energy!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Two-Sleds Path-Independence Discovery ('sleds1')
  const slG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, slG);
  T(slG, 0, -172, 'ENERGY CONSERVATION — PATH-INDEPENDENT SPEED', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Steep straight ramp (left) vs gentle curved slide (right), both same vertical drop h = 20 m
  E('line', { x1: -250, y1: -110, x2: 295, y2: -110, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }, slG);
  E('line', { x1: -250, y1: 50, x2: 295, y2: 50, stroke: '#94A3B8', 'stroke-width': 2.5 }, slG);
  E('line', { x1: -250, y1: -110, x2: -250, y2: 50, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, slG);
  T(slG, -262, -24, 'h = 20 m', { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Hill A steep
  E('path', { d: 'M-225,-110 L-95,50', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, slG);
  T(slG, -170, 82, 'Hill A (steep)\nArrives FIRST!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const sledA = E('circle', { cx: -225, cy: -110, r: 12, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2 }, slG);

  // Hill B gentle curve
  E('path', { d: 'M20,-110 Q140,25 275,50', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, slG);
  T(slG, 155, 82, 'Hill B (gentle curve)\nArrives later', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sledB = E('circle', { cx: 20, cy: -110, r: 12, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, slG);

  // Bottom equations
  T(slG, 0, 146, 'SAME final speed:  v = √(2gh) = √(2 × 9.81 × 20) = 19.8 m s⁻¹!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(slG, 0, 184, 'With friction along slope length d:  mgh = ½mv² + F_f d  (don\'t swap h & d!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. SHOWPIECE: Animated Spring Launcher + Smooth Ramp + Live 3-Bar Energy Meter ('spring1')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, spG);
  T(spG, 0, -186, 'SPRING LAUNCHER TO SMOOTH RAMP (E_H → E_k → E_p)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wall + flat track + ramp (left side x=-325..100, y=50 flat, then ramp up to x=100, y=-110)
  E('rect', { x: -332, y: -20, width: 16, height: 78, rx: 3, fill: '#64748B' }, spG);
  E('path', { d: 'M-316,52 L-60,52 L96,-92', fill: 'none', stroke: '#94A3B8', 'stroke-width': 5, 'stroke-linejoin': 'round' }, spG);
  const sprCoil = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 4, 'stroke-linejoin': 'round' }, spG);
  const sBlk = G(spG);
  E('rect', { x: -18, y: -26, width: 36, height: 26, rx: 5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, sBlk);
  T(sBlk, 0, -7, '0.5', { size: 13, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Live 3-bar energy meter on right side (x=135..335)
  E('rect', { x: 128, y: -135, width: 204, height: 225, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, spG);
  T(spG, 230, -108, 'TOTAL = 25.0 J', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mEH = meter(spG, { w: 34, h: 140, vertical: true, color: '#F5B731', label: 'E_H', labelSize: 15, labelFill: '#FFE45C' });
  tr(mEH, 152, -88);
  const mEK = meter(spG, { w: 34, h: 140, vertical: true, color: '#38BDF8', label: 'E_k', labelSize: 15, labelFill: '#38BDF8' });
  tr(mEK, 213, -88);
  const mEP = meter(spG, { w: 34, h: 140, vertical: true, color: '#56D69B', label: 'E_p', labelSize: 15, labelFill: '#56D69B' });
  tr(mEP, 274, -88);

  // Bottom 3-step equation strip
  E('rect', { x: -325, y: 108, width: 650, height: 96, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2 }, spG);
  T(spG, 0, 140, 'k = 800 N m⁻¹, Δx = 0.25 m  →  E_H = ½(800)(0.25)² = 25.0 J', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, 178, '½(0.50)v² = 25.0 → v = 10.0 m s⁻¹   |   h = 25.0 / (0.50 × 9.81) = 5.10 m', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Power & Efficiency ('pow1')
  const cPow = ibphyCard(d.fg,
    '**MECHANICAL POWER:**  **P = ΔW/Δt = ΔE/Δt = F v**  (1 W = 1 J s⁻¹)\n• Steady speed uphill: **F_drive = F_drag + mg sin θ** → **P = F_drive v**\n**EFFICIENCY:**  **η = E_useful / E_total = P_useful / P_total**\n• Always **≤ 1** (or **≤ 100%**): **P_in** must ALWAYS exceed **P_out**!',
    { w: 710, size: 23, tab: 'POWER & EFFICIENCY', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 6. Animated Sankey Diagram + MRT Regenerative Braking ('sankey1')
  const snkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, snkG);
  T(snkG, 0, -178, 'SANKEY POWER DIAGRAM — MOTOR (η = 75%)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Input trunk: 1000 W (height 120: y=-120 to 0)
  E('rect', { x: -315, y: -120, width: 138, height: 120, fill: '#2563EB', opacity: 0.9 }, snkG);
  T(snkG, -246, -68, 'INPUT', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(snkG, -246, -40, '1000 W', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Useful mechanical straight arrow: 750 W (height 90: y=-120 to -30)
  const snkUse = E('polygon', { points: '-177,-120 190,-120 190,-138 286,-75 190,-12 190,-30 -177,-30', fill: '#16A34A', opacity: 0.92 }, snkG);
  const snkUseT = T(snkG, 26, -70, 'Useful mechanical: 750 W (75%)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Thermal waste curving down: 200 W (height 24: y=-30 to -6)
  const snkTh = E('path', { d: 'M-177,-30 L-76,-30 A110,110 0 0 1 34,80 L48,80 L22,116 L-4,80 L10,80 A86,86 0 0 0 -76,-6 L-177,-6 Z', fill: '#F97316', opacity: 0.92 }, snkG);
  const snkThT = T(snkG, 118, 102, 'Thermal 200 W', { size: 18, weight: 800, fill: '#FDBA74' });

  // Sound waste curving down: 50 W (height 6: y=-6 to 0)
  const snkSnd = E('path', { d: 'M-178,-6 A88,88 0 0 1 -90,82 L-80,82 L-93,106 L-106,82 L-96,82 A82,82 0 0 0 -178,0 Z', fill: '#EAB308', opacity: 0.95 }, snkG);
  const snkSndT = T(snkG, -158, 104, 'Sound 50 W', { size: 17, weight: 800, anchor: 'middle', fill: '#FDE047' });

  E('rect', { x: -325, y: 136, width: 650, height: 64, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, snkG);
  T(snkG, 0, 174, 'Singapore MRT regenerative braking: train E_k → electricity (lifts η!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Electric Hoist Worked Example ('hoist1')
  const hstG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, hstG);
  T(hstG, 0, -168, 'WORKED EXAMPLE — ELECTRIC HOIST (η = 75%)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hstG, 0, -124, '400 kg steel beam raised 12.0 m vertically in 16.0 s  (g = 9.81 m s⁻²)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -320, y: -92, width: 640, height: 266, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, hstG);
  T(hstG, 0, -48, '1. Useful work:  ΔE_p = 400 × 9.81 × 12.0 = 47 088 J', { size: 19.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hstG, 0, -2, '2. Useful output power:  P_out = 47 088 / 16.0 = 2943 W ≈ 2.94 kW', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hstG, 0, 48, '3. Electrical input power:  P_in = P_out / 0.75 = 3924 W ≈ 3.92 kW', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hstChk = chip(hstG, 'SANITY CHECK:  P_in (3.92 kW) > P_out (2.94 kW)  ✓', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(hstChk, 0, 122);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('stores1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sleds1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('spring1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pow1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('sankey1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hoist1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cWork, at('work1') + 0.05, end('work1') + 0.2, 780, 375);
  d.pop(stG, at('stores1') + 0.05, end('stores1') + 0.25, 780, 380);
  d.pop(slG, at('sleds1') + 0.05, end('sleds1') + 0.25, 780, 380);
  d.pop(spG, at('spring1') + 0.05, end('spring1') + 0.25, 780, 385);
  d.pop(cPow, at('pow1') + 0.05, end('pow1') + 0.2, 785, 375);
  d.pop(snkG, at('sankey1') + 0.05, end('sankey1') + 0.25, 780, 385);
  d.pop(hstG, at('hoist1') + 0.05, end('hoist1') + 0.3, 780, 380);

  // Build spring zig-zag path from wall (-316) to xEnd
  const springD = xEnd => {
    const x0 = -316, n = 7, L = Math.max(24, xEnd - x0);
    let p = `M${x0},39 L${(x0 + 8).toFixed(1)},39`;
    for (let i = 0; i < n; i++) {
      const xa = x0 + 8 + ((i + 0.5) / n) * (L - 16);
      const yy = i % 2 ? 50 : 28;
      p += ` L${xa.toFixed(1)},${yy}`;
    }
    p += ` L${xEnd.toFixed(1)},39`;
    return p;
  };

  return t => {
    d.upd(t);
    // Two sleds racing down hills
    if (t >= at('sleds1') && t <= end('sleds1') + 0.3) {
      const f = clamp((t - at('sleds1') - 0.3) / Math.max(2, end('sleds1') - at('sleds1') - 0.6));
      const pA = clamp(f * 1.45);
      attr(sledA, 'cx', lerp(-225, -95, pA * pA));
      attr(sledA, 'cy', lerp(-110, 50, pA * pA));
      const pB = clamp(f * 1.0);
      const q = pB * pB;
      // Quadratic Bezier (20,-110) -> (140,25) -> (275,50)
      const bx = (1 - q) * (1 - q) * 20 + 2 * (1 - q) * q * 140 + q * q * 275;
      const by = (1 - q) * (1 - q) * (-110) + 2 * (1 - q) * q * 25 + q * q * 50;
      attr(sledB, 'cx', bx); attr(sledB, 'cy', by);
    }
    // Spring launcher -> flat track -> smooth ramp + live 3-bar energy meters
    if (t >= at('spring1') && t <= end('spring1') + 0.3) {
      const f = clamp((t - at('spring1')) / Math.max(2, end('spring1') - at('spring1')));
      let bx, by, ang = 0, sprEnd, eH, eK, eP;
      if (f < 0.3) {
        // Spring decompressing: E_H -> E_k
        const q = ease(f / 0.3);
        bx = lerp(-245, -160, q); by = 52; sprEnd = bx - 18;
        eH = 1 - q; eK = q; eP = 0;
      } else if (f < 0.55) {
        // Gliding flat at v = 10.0 m s⁻¹: 100% E_k
        const q = (f - 0.3) / 0.25;
        bx = lerp(-160, -60, q); by = 52; sprEnd = -178;
        eH = 0; eK = 1; eP = 0;
      } else {
        // Climbing smooth ramp: E_k -> E_p (decelerating smoothly to stop at top)
        const q = easeOut(clamp((f - 0.55) / 0.4));
        bx = lerp(-60, 82, q); by = lerp(52, -79, q); ang = -42.7; sprEnd = -178;
        eH = 0; eK = 1 - q; eP = q;
      }
      attr(sprCoil, 'd', springD(sprEnd));
      tr(sBlk, bx, by, 1, ang);
      mEH.set(eH); mEK.set(eK); mEP.set(eP);
    }
    // Sankey arrows pop in smoothly
    if (t >= at('sankey1') && t <= end('sankey1') + 0.3) {
      const f = clamp((t - at('sankey1')) / Math.max(1, end('sankey1') - at('sankey1')));
      op(snkUse, clamp(f * 3.5)); op(snkUseT, clamp(f * 3.5));
      const pw = clamp((f - 0.28) * 3.5);
      op(snkTh, pw); op(snkThT, pw);
      op(snkSnd, pw); op(snkSndT, pw);
    }
  };
});
