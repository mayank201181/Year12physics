/* Scene 1: C.3 Refraction, Snell's Law, Critical Angle, TIR & Diffraction.
   Wavefronts vs rays & Normal rule ('wave1'), SHOWPIECE Animated Snell's Law Tank ('snell1'),
   Animated Critical-Angle Ray Sweep ('tir1'), Submarine Optical Fibre Worked Example ('fibEx'),
   Crown Glass vs Air-to-Glass Contrast ('glass1'), and Animated Aperture Diffraction Tank ('diff1'). */
scene('refract', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Wavefronts, Rays & Normal ('wave1')
  const cWave = ibphyCompare(d.fg,
    { title: 'WAVEFRONTS & RAYS', col: '#38BDF8', body: '• **Wavefront:** joins neighbouring points oscillating **in phase** (e.g. all along one crest)\n• **Ray:** direction of energy transfer, **perpendicular (90°)** to wavefronts' },
    { title: 'MEASURING ANGLES', col: '#F5B731', body: '• Angles **θ₁, θ₂** are ALWAYS measured between the **ray and the NORMAL**\n• Never to the surface!\n• Surface angle given? **Subtract from 90°!**' },
    { w: 720 });

  // 2. SHOWPIECE: Animated Snell's Law Wavefront Tank ('snell1')
  const snG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, snG);
  T(snG, 0, -180, "SNELL'S LAW:  n₁ sin θ₁ = n₂ sin θ₂   (n = c / v)", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tank left: x=-325..20, y=-140..108
  E('rect', { x: -325, y: -140, width: 345, height: 124, fill: 'rgba(148,163,184,0.10)', stroke: '#475569', 'stroke-width': 1.5 }, snG);
  E('rect', { x: -325, y: -16, width: 345, height: 124, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 1.5 }, snG);
  E('line', { x1: -325, y1: -16, x2: 20, y2: -16, stroke: '#38BDF8', 'stroke-width': 3 }, snG);
  T(snG, -316, -118, 'Air: n₁=1.00, fast v₁', { size: 14, weight: 800, fill: '#E2E8F0' });
  T(snG, -316, 94, 'Glass: n₂=1.50, slow v₂', { size: 14, weight: 800, fill: '#38BDF8' });

  // Normal
  E('line', { x1: -152, y1: -132, x2: -152, y2: 100, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, snG);
  T(snG, -142, -116, 'Normal', { size: 14, weight: 800, fill: '#FFE45C' });

  // Rays
  E('line', { x1: -264, y1: -128, x2: -152, y2: -16, stroke: '#FF6B6B', 'stroke-width': 4 }, snG);
  E('line', { x1: -152, y1: -16, x2: -98, y2: 96, stroke: '#FF6B6B', 'stroke-width': 4 }, snG);
  E('path', { d: 'M-152,-64 A48,48 0 0 0 -186,-50', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, snG);
  T(snG, -176, -68, 'θ₁', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M-152,36 A52,52 0 0 0 -127,31', fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, snG);
  T(snG, -130, 58, 'θ₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Marching wavefronts in Air & Glass
  const sAir = [], sGlass = [];
  for (let i = 0; i < 5; i++) {
    sAir.push(E('line', { stroke: '#38BDF8', 'stroke-width': 3, 'stroke-linecap': 'round' }, snG));
    sGlass.push(E('line', { stroke: '#56D69B', 'stroke-width': 3, 'stroke-linecap': 'round' }, snG));
  }

  // Right ratio & FST-SFA panel
  E('rect', { x: 46, y: -140, width: 280, height: 248, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, snG);
  T(snG, 186, -104, 'FULL SNELL RATIO', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(snG, 186, -64, 'n₁/n₂ = sin θ₂/sin θ₁', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(snG, 186, -32, '= v₂/v₁ = λ₂/λ₁', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: 72, y1: -8, x2: 300, y2: -8, stroke: '#475569', 'stroke-width': 2 }, snG);
  T(snG, 186, 26, 'f STAYS CONSTANT!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(snG, 186, 60, 'FST: Fast→Slow Towards', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCD34D', font: FB });
  T(snG, 186, 88, 'SFA: Slow→Fast Away', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCD34D', font: FB });

  // Bottom analogy strip
  E('rect', { x: -325, y: 128, width: 650, height: 68, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, snG);
  T(snG, 0, 158, 'Marching band hits mud diagonally: first side slows → whole front pivots!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(snG, 0, 184, 'v = fλ: fixed source frequency f forces λ to shrink in exact ratio to v!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. Animated Critical Angle & TIR Sweep ('tir1')
  const tirG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, tirG);
  T(tirG, 0, -180, 'CRITICAL ANGLE & TOTAL INTERNAL REFLECTION (TIR)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left boundary tank: top rarer n2, bottom denser n1
  E('rect', { x: -325, y: -138, width: 345, height: 118, fill: 'rgba(148,163,184,0.08)' }, tirG);
  E('rect', { x: -325, y: -20, width: 345, height: 128, fill: 'rgba(245,183,49,0.18)' }, tirG);
  E('line', { x1: -325, y1: -20, x2: 20, y2: -20, stroke: '#F5B731', 'stroke-width': 3 }, tirG);
  E('line', { x1: -152, y1: -128, x2: -152, y2: 100, stroke: '#94A3B8', 'stroke-width': 2.2, 'stroke-dasharray': '6 5' }, tirG);
  T(tirG, -312, -112, 'Less dense (lower n₂)', { size: 15.5, weight: 800, fill: '#CBD5E1' });
  T(tirG, -312, 92, 'Denser medium (higher n₁)', { size: 15.5, weight: 800, fill: '#FCD34D' });

  // Dynamic sweeping rays from bottom-left to (-152, -20)
  const tInc = E('line', { x1: -152, y1: -20, x2: -220, y2: 90, stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, tirG);
  const tRefr = E('line', { x1: -152, y1: -20, x2: -80, y2: -120, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, tirG);
  const tRefl = E('line', { x1: -152, y1: -20, x2: -50, y2: 80, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, tirG);
  const tMode = T(tirG, -152, -144, 'θ₁ < θ_c : Refracts away', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right condition box
  E('rect', { x: 44, y: -138, width: 282, height: 246, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, tirG);
  T(tirG, 185, -100, 'BOTH CONDITIONS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tirG, 185, -62, '1. Denser → Rarer', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tirG, 185, -34, '(n₁ > n₂ strictly!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(tirG, 185, 10, '2. Angle θ₁ > θ_c', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tirG, 185, 42, 'At θ₁ = θ_c, θ₂ = 90°:', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tirG, 185, 80, 'sin θ_c = n₂ / n₁', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -325, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, tirG);
  T(tirG, 0, 166, 'Past θ_c, NO refracted ray exists — 100% of wave energy reflects internally!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Worked Example: Optical Fibre ('fibEx')
  const fibG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, fibG);
  T(fibG, 0, -180, 'WORKED EXAMPLE — SUBMARINE OPTICAL FIBRE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step-index fibre graphic (y=-138..-24)
  E('rect', { x: -315, y: -138, width: 630, height: 114, rx: 14, fill: 'rgba(148,163,184,0.18)', stroke: '#94A3B8', 'stroke-width': 2.5 }, fibG);
  E('rect', { x: -315, y: -110, width: 630, height: 58, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2 }, fibG);
  T(fibG, -300, -118, 'Cladding: n₂ = 1.44', { size: 15, weight: 800, fill: '#CBD5E1' });
  T(fibG, 300, -30, 'Core: n₁ = 1.52  (>95% intercontinental internet!)', { size: 15, weight: 800, anchor: 'end', fill: '#BAE6FD' });

  // Zig-zag IR beam inside fibre core
  const zigPts = [[-305, -81], [-220, -108], [-110, -54], [0, -108], [110, -54], [220, -108], [305, -66]];
  E('path', { d: 'M' + zigPts.map(p => p.join(',')).join(' L'), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5 }, fibG);
  const irDot = E('circle', { r: 7, fill: '#FFE45C', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fibG);

  // Two calculation boxes
  E('rect', { x: -315, y: 2, width: 300, height: 132, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fibG);
  T(fibG, -165, 36, '(a) CORE LIGHT SPEED', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fibG, -165, 72, 'v = c / n₁ = (3.00 × 10⁸) / 1.52', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(fibG, -165, 110, 'v = 1.97 × 10⁸ m s⁻¹', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  E('rect', { x: 15, y: 2, width: 300, height: 132, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, fibG);
  T(fibG, 165, 36, '(b) CRITICAL ANGLE θ_c', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fibG, 165, 72, 'sin θ_c = 1.44 / 1.52 = 0.9474', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(fibG, 165, 110, 'θ_c = 71.3° (3 s.f.)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(fibG, 0, 182, 'Check n₁ > n₂ first (1.52 > 1.44) → TIR keeps pulses locked inside the core!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Crown Glass vs Air-to-Glass ('glass1')
  const cGlass = ibphyCompare(d.fg,
    { title: 'GLASS → AIR (n₁ > n₂) ✓', col: '#56D69B', body: '• Crown glass **n₁ = 1.50** to air **n₂ = 1.00**\n• **sin θ_c = 1.00 / 1.50 = 0.6667**\n• **θ_c = 41.8°** — TIR occurs past **41.8°**!' },
    { title: 'AIR → GLASS (n₁ < n₂) ✗', col: '#FF6B6B', body: '• Ray ALWAYS bends **towards normal**\n• **n₂ / n₁ = 1.50 > 1** (impossible for sin!)\n• **TIR is IMPOSSIBLE** entering denser glass!' },
    { w: 720 });

  // 6. Animated Aperture Diffraction Tank ('diff1')
  const difG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, difG);
  T(difG, 0, -180, 'DIFFRACTION PAST AN APERTURE OF WIDTH b', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: narrow b ≈ λ (strong curved spreading)
  E('rect', { x: -325, y: -140, width: 306, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, difG);
  T(difG, -172, -110, 'Narrow gap: b ≈ λ', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Barrier with narrow gap
  E('line', { x1: -210, y1: -88, x2: -210, y2: -22, stroke: '#E2E8F0', 'stroke-width': 7 }, difG);
  E('line', { x1: -210, y1: 6, x2: -210, y2: 72, stroke: '#E2E8F0', 'stroke-width': 7 }, difG);
  // Straight incident wavefronts
  const dInc1 = [], dArc1 = [];
  for (let i = 0; i < 4; i++) {
    dInc1.push(E('line', { y1: -80, y2: 64, stroke: '#38BDF8', 'stroke-width': 3 }, difG));
    dArc1.push(E('path', { fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, difG));
  }
  T(difG, -172, 92, 'Strong semicircular spreading!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right panel: wide b >> λ (mostly straight, slight edge curve)
  E('rect', { x: 19, y: -140, width: 306, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#F5B731', 'stroke-width': 2.5 }, difG);
  T(difG, 172, -110, 'Wide gap: b ≫ λ', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 134, y1: -88, x2: 134, y2: -54, stroke: '#E2E8F0', 'stroke-width': 7 }, difG);
  E('line', { x1: 134, y1: 38, x2: 134, y2: 72, stroke: '#E2E8F0', 'stroke-width': 7 }, difG);
  const dInc2 = [], dOut2 = [];
  for (let i = 0; i < 4; i++) {
    dInc2.push(E('line', { y1: -80, y2: 64, stroke: '#38BDF8', 'stroke-width': 3 }, difG));
    dOut2.push(E('path', { fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, difG));
  }
  T(difG, 172, 92, 'Nearly straight; slight edge curve', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom invariant badge
  E('rect', { x: -325, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2.5 }, difG);
  T(difG, 0, 166, 'Diffraction changes NEITHER wave speed v, frequency f, NOR wavelength λ!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('snell1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tir1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('fibEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('glass1') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('diff1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cWave, at('wave1') + 0.05, end('wave1') + 0.2, 780, 380);
  d.pop(snG, at('snell1') + 0.05, end('snell1') + 0.25, 780, 380);
  d.pop(tirG, at('tir1') + 0.05, end('tir1') + 0.25, 780, 380);
  d.pop(fibG, at('fibEx') + 0.05, end('fibEx') + 0.25, 780, 380);
  d.pop(cGlass, at('glass1') + 0.05, end('glass1') + 0.2, 785, 380);
  d.pop(difG, at('diff1') + 0.05, end('diff1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // Snell wavefront marching
    if (t >= at('snell1') && t <= end('snell1') + 0.3) {
      const ph = ((t - at('snell1')) * 0.65) % 1;
      sAir.forEach((ln, i) => {
        const s = (i + ph) / 5;
        const cx = lerp(-260, -158, s), cy = lerp(-124, -22, s);
        attr(ln, 'x1', cx - 18); attr(ln, 'y1', cy + 18);
        attr(ln, 'x2', cx + 18); attr(ln, 'y2', cy - 18);
        op(ln, Math.min(1, s * 5, (1 - s) * 5));
      });
      sGlass.forEach((ln, i) => {
        const s = (i + ph) / 5;
        const cx = lerp(-147, -101, s), cy = lerp(-5, 90, s);
        attr(ln, 'x1', cx - 22); attr(ln, 'y1', cy + 10);
        attr(ln, 'x2', cx + 22); attr(ln, 'y2', cy - 10);
        op(ln, Math.min(1, s * 5, (1 - s) * 5));
      });
    }
    // TIR sweep animation
    if (t >= at('tir1') && t <= end('tir1') + 0.3) {
      const f = clamp((t - at('tir1')) / Math.max(2, end('tir1') - at('tir1')));
      // Sweep incident angle from 24° to 60° (critical angle at 42°)
      const deg = lerp(24, 60, ease(f));
      const rad = deg * Math.PI / 180;
      const L = 115;
      attr(tInc, 'x2', -152 - Math.sin(rad) * L);
      attr(tInc, 'y2', -20 + Math.cos(rad) * L);
      const s2 = 1.50 * Math.sin(rad);
      if (s2 < 0.995) {
        const r2 = Math.asin(s2);
        attr(tRefr, 'x2', -152 + Math.sin(r2) * 105);
        attr(tRefr, 'y2', -20 - Math.cos(r2) * 105);
        op(tRefr, 1); op(tRefl, 0.25);
        attr(tRefl, 'x2', -152 + Math.sin(rad) * L);
        attr(tRefl, 'y2', -20 + Math.cos(rad) * L);
        setText(tMode, deg > 39 ? 'θ₁ ≈ θ_c : Skims boundary (θ₂ = 90°)' : 'θ₁ < θ_c : Refracts away from normal');
        tMode.setAttribute('fill', deg > 39 ? '#FFE45C' : '#38BDF8');
      } else {
        op(tRefr, 0); op(tRefl, 1);
        attr(tRefl, 'x2', -152 + Math.sin(rad) * L);
        attr(tRefl, 'y2', -20 + Math.cos(rad) * L);
        setText(tMode, 'θ₁ > θ_c : 100% TOTAL INTERNAL REFLECTION!');
        tMode.setAttribute('fill', '#56D69B');
      }
    }
    // Fibre IR pulse dot traveling along zig-zag
    if (t >= at('fibEx') && t <= end('fibEx') + 0.3) {
      const prog = ((t - at('fibEx')) * 0.42) % 1;
      const segs = zigPts.length - 1;
      const pos = prog * segs;
      const idx = Math.min(segs - 1, Math.floor(pos));
      const frac = pos - idx;
      attr(irDot, 'cx', lerp(zigPts[idx][0], zigPts[idx + 1][0], frac));
      attr(irDot, 'cy', lerp(zigPts[idx][1], zigPts[idx + 1][1], frac));
    }
    // Diffraction wavefronts animation
    if (t >= at('diff1')) {
      const ph = ((t - at('diff1')) * 0.6) % 1;
      for (let i = 0; i < 4; i++) {
        const s = (i + ph) / 4;
        // Left narrow slit
        const x1 = lerp(-310, -214, s);
        attr(dInc1[i], 'x1', x1); attr(dInc1[i], 'x2', x1);
        op(dInc1[i], Math.min(1, s * 5, (1 - s) * 5));
        const r = lerp(12, 108, s);
        attr(dArc1[i], 'd', `M${(-210 + r * 0.12).toFixed(1)},${(-8 - r * 0.92).toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(-210 + r * 0.12).toFixed(1)},${(-8 + r * 0.92).toFixed(1)}`);
        op(dArc1[i], Math.min(1, s * 5, (1 - s) * 4));
        // Right wide slit
        const x2 = lerp(34, 130, s);
        attr(dInc2[i], 'x1', x2); attr(dInc2[i], 'x2', x2);
        op(dInc2[i], Math.min(1, s * 5, (1 - s) * 5));
        const xo = lerp(146, 242, s), bend = s * 16;
        attr(dOut2[i], 'd', `M${(xo - bend).toFixed(1)},${(-54 - bend * 0.4).toFixed(1)} Q${xo.toFixed(1)},-54 ${xo.toFixed(1)},-40 L${xo.toFixed(1)},24 Q${xo.toFixed(1)},38 ${(xo - bend).toFixed(1)},${(38 + bend * 0.4).toFixed(1)}`);
        op(dOut2[i], Math.min(1, s * 5, (1 - s) * 4));
      }
    }
  };
});
