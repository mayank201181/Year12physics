/* Scene 2: D.4 [HL] Faraday's Law & Lenz's Law.
   Faraday's Law & 10 T MRI Zero-EMF ('far1'), Open vs Closed Circuit ('open1'),
   SHOWPIECE 1: Synchronized NΦ-t Negative Gradient & ε-t Area-Under-Curve ('graph1'),
   Lenz's Law & Conservation of Energy ('lenz1'), SHOWPIECE 2: Animated C-O-G Chain ('cog1'),
   and Worked Example 3 Ramping Field ('rampEx'). */
scene('faraday', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Faraday's Law & 10 T MRI Static-Field Trap ('far1')
  const farG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, farG);
  T(farG, 0, -182, "FARADAY'S LAW OF ELECTROMAGNETIC INDUCTION [HL]", { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Main formula box
  E('rect', { x: -325, y: -146, width: 650, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, farG);
  T(farG, 0, -98, 'ε  =  −N (ΔΦ / Δt)  =  −Δ(NΦ) / Δt', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(farG, 0, -56, '"Magnitude of induced EMF is directly proportional to rate of change of flux linkage"', { size: 15, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Split contrast: Static 10 T MRI vs Tiny Changing B
  E('rect', { x: -325, y: -16, width: 314, height: 146, rx: 14, fill: 'rgba(255,107,107,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, farG);
  T(farG, -168, 16, '✗  STEADY 10 T MRI MAGNET', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(farG, -168, 48, 'Stationary coil · ΔΦ = 0', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(farG, -168, 84, 'ε = 0.00 V  (ZERO!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(farG, -168, 114, 'Huge static B ≠ induced EMF!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 11, y: -16, width: 314, height: 146, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, farG);
  T(farG, 168, 16, '✓  CHANGING MAGNETIC FLUX', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(farG, 168, 48, 'Moving magnet / ramping B / spin', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(farG, 168, 84, 'ΔΦ / Δt ≠ 0  →  EMF!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(farG, 168, 114, 'Faster change = larger |ε|!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -325, y: 146, width: 650, height: 50, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, farG);
  T(farG, 0, 178, 'Induced EMF (ε) = voltage from changing magnetic flux (unit: volt, V = Wb s⁻¹)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Open vs Closed Circuit ('open1')
  const openG = ibphyCompare(d.fg,
    { title: 'OPEN CIRCUIT (GAP)', col: IBPHY.gold,
      body: '• Changing flux **STILL induces EMF ε** across the open ends!\n• **Induced current I = 0 A**\n• **NO magnetic braking force** (zero Lenz drag!)' },
    { title: 'CLOSED CONDUCTING LOOP', col: IBPHY.good,
      body: '• Changing flux induces **EMF ε**\n• **Current I = ε / R flows!**\n• **Opposing magnetic braking** & Joule heating **I²Rt**!' },
    { w: 720 });

  // 3. SHOWPIECE 1: Synchronized NΦ-t Negative Gradient & ε-t Area-Under-Curve ('graph1')
  const grpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, grpG);
  T(grpG, 0, -182, 'GRAPH LINKS:  ε = −d(NΦ)/dt   &   AREA = |Δ(NΦ)|', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top plot: NΦ(t) piecewise linear ramp up (x=-250..-90), flat (-90..90), ramp down faster (90..190)
  // Axes top: y0 = -28, top y = -132
  E('line', { x1: -260, y1: -28, x2: 295, y2: -28, stroke: '#94A3B8', 'stroke-width': 2 }, grpG);
  E('line', { x1: -250, y1: -20, x2: -250, y2: -144, stroke: '#94A3B8', 'stroke-width': 2 }, grpG);
  T(grpG, -278, -126, 'NΦ', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(grpG, 304, -24, 't', { size: 15, weight: 800, fill: '#CBD5E1' });
  // Piecewise NΦ path: (-250,-28) -> (-90,-124) -> (90,-124) -> (190,-28) -> (280,-28)
  E('path', { d: 'M-250,-28 L-90,-124 L90,-124 L190,-28 L280,-28', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, grpG);
  T(grpG, -172, -104, 'slope > 0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(grpG, 0, -134, 'slope = 0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(grpG, 198, -94, 'steeper slope < 0', { size: 13.5, weight: 800, anchor: 'start', fill: '#F5B731' });

  // Bottom plot: ε(t) = -d(NΦ)/dt: axis at y = 84
  E('line', { x1: -260, y1: 84, x2: 295, y2: 84, stroke: '#94A3B8', 'stroke-width': 2 }, grpG);
  E('line', { x1: -250, y1: 150, x2: -250, y2: 8, stroke: '#94A3B8', 'stroke-width': 2 }, grpG);
  T(grpG, -278, 22, 'ε', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(grpG, 304, 88, 't', { size: 15, weight: 800, fill: '#CBD5E1' });
  // Negative pulse (-250..-90, depth +44 -> y=128), zero (-90..90), positive taller pulse (90..190, height -70 -> y=14)
  // Check area equality: width1=160, h1=44 -> 7040; width2=100, h2=70.4 -> 7040! Exact!
  const areaNeg = E('rect', { x: -250, y: 84, width: 0, height: 44, fill: 'rgba(255,107,107,0.34)' }, grpG);
  const areaPos = E('rect', { x: 90, y: 14, width: 0, height: 70, fill: 'rgba(86,214,155,0.34)' }, grpG);
  E('path', { d: 'M-250,84 L-250,128 L-90,128 L-90,84 L90,84 L90,14 L190,14 L190,84 L280,84', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, grpG);
  T(grpG, -170, 112, '−Area', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(grpG, 140, 56, '+Area', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Synchronized vertical gold cursor
  const grpCur = E('line', { x1: -250, y1: -144, x2: -250, y2: 146, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, grpG);
  const grpDotTop = E('circle', { cx: -250, cy: -28, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, grpG);
  const grpDotBot = E('circle', { cx: -250, cy: 128, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, grpG);

  E('rect', { x: -325, y: 158, width: 650, height: 46, rx: 10, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, grpG);
  T(grpG, 0, 188, 'Instantaneous ε = negative slope of NΦ–t   |   Area under ε–t = |Δ(NΦ)| = N|ΔΦ|', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Lenz's Law & Conservation of Energy ('lenz1')
  const lenzG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, lenzG);
  T(lenzG, 0, -182, "LENZ'S LAW = CONSERVATION OF ENERGY IN DISGUISE [HL]", { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: REALITY (Opposes change -> Repels -> Work = I²Rt)
  E('rect', { x: -325, y: -142, width: 316, height: 264, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.5 }, lenzG);
  T(lenzG, -167, -110, '✓  REALITY (LENZ MINUS)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Approaching N pole -> coil induces N pole -> repels
  E('rect', { x: -292, y: -76, width: 42, height: 32, rx: 4, fill: '#3B82F6' }, lenzG);
  E('rect', { x: -250, y: -76, width: 42, height: 32, rx: 4, fill: '#EF4444' }, lenzG);
  T(lenzG, -271, -54, 'S', { size: 16, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(lenzG, -229, -54, 'N', { size: 16, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(lenzG, -172, -54, '→←', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -136, y: -82, width: 92, height: 44, rx: 8, fill: 'rgba(245,183,49,0.2)', stroke: '#F5B731', 'stroke-width': 3 }, lenzG);
  T(lenzG, -90, -54, 'Ind. N', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lenzG, -167, -4, 'Near face becomes NORTH', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lenzG, -167, 24, 'REPELS approaching magnet!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(lenzG, -167, 56, 'You push against repulsion:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lenzG, -167, 86, 'Work W = Fd  →  Heat I²Rt', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: FORBIDDEN (Helps change -> Free energy!)
  E('rect', { x: 9, y: -142, width: 316, height: 264, rx: 14, fill: 'rgba(255,107,107,0.10)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, lenzG);
  T(lenzG, 167, -110, '✗  IF LENZ WERE PLUS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: 42, y: -76, width: 42, height: 32, rx: 4, fill: '#3B82F6' }, lenzG);
  E('rect', { x: 84, y: -76, width: 42, height: 32, rx: 4, fill: '#EF4444' }, lenzG);
  T(lenzG, 63, -54, 'S', { size: 16, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(lenzG, 105, -54, 'N', { size: 16, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(lenzG, 162, -54, '→→', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('rect', { x: 198, y: -82, width: 92, height: 44, rx: 8, fill: 'rgba(59,130,246,0.2)', stroke: '#3B82F6', 'stroke-width': 3 }, lenzG);
  T(lenzG, 244, -54, 'Ind. S?', { size: 16, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(lenzG, 167, -4, 'Attraction speeds magnet up!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lenzG, 167, 24, 'Faster v → bigger I → more pull!', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(lenzG, 167, 56, 'Unbounded E_k + electrical heat', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(lenzG, 167, 86, 'FORBIDDEN PERPETUAL MOTION!', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  E('rect', { x: -325, y: 138, width: 650, height: 58, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, lenzG);
  T(lenzG, 0, 174, 'Induced EMF / current ALWAYS opposes the CHANGE in magnetic flux!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. SHOWPIECE 2: Animated C-O-G 3-Step Chain ('cog1')
  const cogG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, cogG);
  T(cogG, 0, -182, 'LENZ DIRECTION CHAIN  ·  C-O-G (CHANGE → OPPOSE → GRIP)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left live solenoid + approaching bar magnet
  E('rect', { x: -325, y: -140, width: 320, height: 256, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, cogG);
  const cogMag = G(cogG);
  E('rect', { x: -46, y: -18, width: 46, height: 36, rx: 4, fill: '#3B82F6' }, cogMag);
  E('rect', { x: 0, y: -18, width: 46, height: 36, rx: 4, fill: '#EF4444' }, cogMag);
  T(cogMag, -23, 6, 'S', { size: 17, weight: 800, anchor: 'middle', fill: '#FFF' });
  T(cogMag, 23, 6, 'N', { size: 17, weight: 800, anchor: 'middle', fill: '#FFF' });
  // Solenoid on right of left panel (-120..-24, y=-68..42)
  E('rect', { x: -124, y: -62, width: 98, height: 92, rx: 8, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, cogG);
  for (let i = 0; i < 5; i++) {
    const xx = -112 + i * 19;
    E('path', { d: `M${xx},-62 C${xx + 8},-40 ${xx + 8},8 ${xx},30`, fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5 }, cogG);
  }
  // Induced opposing B arrow pointing left out of solenoid
  const indBArr = G(cogG);
  E('line', { x1: -64, y1: -16, x2: -146, y2: -16, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-linecap': 'round' }, indBArr);
  E('polygon', { points: '-154,-16 -142,-23 -142,-9', fill: '#FF6B6B' }, indBArr);
  T(indBArr, -108, -80, 'Induced B_ind ← (Ind. N)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Animated current pulse dots up along front windings
  const cogDots = [];
  for (let i = 0; i < 4; i++) {
    cogDots.push(E('circle', { cx: -108 + i * 24, cy: 10, r: 4.5, fill: '#56D69B' }, cogG));
  }
  T(cogG, -165, 68, 'v → raises rightward flux', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(cogG, -165, 96, 'Grip thumb ←  ⇒  front I UP!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right C-O-G checklist
  E('rect', { x: 14, y: -140, width: 311, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, cogG);
  const cRow1 = G(cogG);
  T(cRow1, 32, -98, '1. CHANGE (C)', { size: 17, weight: 800, fill: '#38BDF8' });
  T(cRow1, 32, -72, 'Is flux rising or falling, which way?', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  const cRow2 = G(cogG);
  T(cRow2, 32, -26, '2. OPPOSE (O)', { size: 17, weight: 800, fill: '#FF6B6B' });
  T(cRow2, 32, 0, 'Rising → anti-parallel B_ind', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(cRow2, 32, 22, 'Falling → parallel B_ind', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
  const cRow3 = G(cogG);
  T(cRow3, 32, 66, '3. GRIP (G)', { size: 17, weight: 800, fill: '#56D69B' });
  T(cRow3, 32, 92, 'RH thumb = B_ind → fingers = I!', { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });

  E('rect', { x: -325, y: 136, width: 650, height: 60, rx: 12, fill: 'rgba(185,28,28,0.22)', stroke: '#EF4444', 'stroke-width': 2 }, cogG);
  T(cogG, 0, 173, 'IB EXAM RULE: Always write "opposes the CHANGE in flux" — never drop CHANGE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Worked Example 3: Ramping Field ('rampEx')
  const rampExG = ibphySteps(d.fg, 'WORKED EXAMPLE 3 — RAMPING MAGNETIC FIELD [HL]', [
    ['AREA A', 'Square **4.0 cm**: **A = (0.040)² = 1.6 × 10⁻³ m²**'],
    ['ΔB & Δt', '**ΔB = 0.65 − 0.15 = 0.50 T** in **Δt = 0.080 s**'],
    ['FARADAY', '**|ε| = NA(ΔB/Δt) = 500 × 1.6×10⁻³ × 6.25**'],
    ['(a) EMF ε', '**|ε| = 0.80 × 6.25 = 5.0 V**'],
    ['(b) CURRENT', '**I = ε / R = 5.0 / 2.5 = 2.0 A**'],
  ], { w: 720, stroke: IBPHY.emerald });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('open1') - 0.05, { set: 'room', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('graph1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('lenz1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cog1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rampEx') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(farG, at('far1') + 0.05, end('far1') + 0.25, 780, 380);
  d.pop(openG, at('open1') + 0.05, end('open1') + 0.25, 780, 380);
  d.pop(grpG, at('graph1') + 0.05, end('graph1') + 0.25, 780, 380);
  d.pop(lenzG, at('lenz1') + 0.05, end('lenz1') + 0.25, 780, 380);
  d.pop(cogG, at('cog1') + 0.05, end('cog1') + 0.25, 780, 380);
  d.pop(rampExG, at('rampEx') + 0.05, end('rampEx') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('graph1') && t <= end('graph1') + 0.3) {
      const dur = Math.max(1, end('graph1') - at('graph1'));
      const p = clamp((t - at('graph1')) / (dur * 0.88));
      const x = lerp(-250, 260, p);
      attr(grpCur, 'x1', x); attr(grpCur, 'x2', x);
      let yTop = -28, yBot = 84;
      if (x < -90) {
        const f = (x + 250) / 160;
        yTop = lerp(-28, -124, f); yBot = 128;
        attr(areaNeg, 'width', x + 250); attr(areaPos, 'width', 0);
      } else if (x < 90) {
        yTop = -124; yBot = 84;
        attr(areaNeg, 'width', 160); attr(areaPos, 'width', 0);
      } else if (x < 190) {
        const f = (x - 90) / 100;
        yTop = lerp(-124, -28, f); yBot = 14;
        attr(areaNeg, 'width', 160); attr(areaPos, 'width', x - 90);
      } else {
        yTop = -28; yBot = 84;
        attr(areaNeg, 'width', 160); attr(areaPos, 'width', 100);
      }
      attr(grpDotTop, 'cx', x); attr(grpDotTop, 'cy', yTop);
      attr(grpDotBot, 'cx', x); attr(grpDotBot, 'cy', yBot);
    }
    if (t >= at('cog1') && t <= end('cog1') + 0.3) {
      const dt = t - at('cog1');
      const w = wave(dt, 2.6);
      tr(cogMag, -258 + w * 46, -16);
      cogDots.forEach((dot, i) => {
        const cy = 22 - ((dt * 54 + i * 20) % 76);
        attr(dot, 'cy', cy);
      });
      const dur = Math.max(1, end('cog1') - at('cog1'));
      op(cRow1, P(t, at('cog1'), 0.35, linear));
      op(cRow2, P(t, at('cog1') + dur * 0.25, 0.35, linear));
      op(cRow3, P(t, at('cog1') + dur * 0.5, 0.35, linear));
    }
    if (t >= at('rampEx')) {
      rampExG.step(1 + 4.5 * clamp((t - at('rampEx')) / Math.max(1, end('rampEx') - at('rampEx'))));
    }
  };
});
