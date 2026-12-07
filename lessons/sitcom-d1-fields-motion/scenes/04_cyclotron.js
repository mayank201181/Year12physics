/* Scene 4: D.3 Motion of Charges in Electromagnetic Fields & Bainbridge Mass Spectrometer (SL).
   Animated Proton vs Electron Flip ('lor1'), SHOWPIECE 1: Synchronous Cyclotron Orbits ('cyc1'),
   SHOWPIECE 2: Animated Bainbridge Mass Spectrometer ('vsel1'), Carbon-12 Worked Example ('specEx'),
   and Animated Uniform E-Field (Parabola) vs Uniform B-Field (Circle) Showdown ('evsb1'). */
scene('cyclotron', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const drawCross = (p, x, y, r) => {
    r = r || 6;
    E('circle', { cx: x, cy: y, r, fill: 'none', stroke: '#38BDF8', 'stroke-width': 1.5, opacity: 0.7 }, p);
    E('line', { x1: x - r * 0.6, y1: y - r * 0.6, x2: x + r * 0.6, y2: y + r * 0.6, stroke: '#38BDF8', 'stroke-width': 1.5, opacity: 0.7 }, p);
    E('line', { x1: x + r * 0.6, y1: y - r * 0.6, x2: x - r * 0.6, y2: y + r * 0.6, stroke: '#38BDF8', 'stroke-width': 1.5, opacity: 0.7 }, p);
  };

  // 1. Lorentz Force & Proton vs Electron Flip ('lor1')
  const lorG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, lorG);
  T(lorG, 0, -180, "LORENTZ FORCE (F = qvB sin θ) & FLEMING'S LEFT-HAND RULE", { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Uniform B into page chamber with proton bending UP and electron bending DOWN
  E('rect', { x: -324, y: -138, width: 344, height: 248, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lorG);
  T(lorG, -152, -112, 'B INTO PAGE  (⊗) · v → right', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  for (let gx = -270; gx <= -20; gx += 62) for (let gy = -82; gy <= 78; gy += 52) drawCross(lorG, gx, gy, 5.5);

  // Entry beam + curved paths (B into page, v right: +q curves UP, -e curves DOWN)
  E('line', { x1: -314, y1: -8, x2: -240, y2: -8, stroke: '#E2E8F0', 'stroke-width': 3 }, lorG);
  E('path', { d: 'M-240,-8 Q-120,-10 -46,-92', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, lorG);
  E('path', { d: 'M-240,-8 Q-120,-6 -46,76', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, lorG);
  const pDot = E('circle', { r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, lorG);
  const eDot = E('circle', { r: 8, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, lorG);
  T(lorG, -126, -88, '+q bends UP', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lorG, -126, 92, 'e⁻ bends DOWN!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: FBI Rule + Electron Flip box
  E('rect', { x: 42, y: -138, width: 284, height: 248, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, lorG);
  T(lorG, 184, -104, 'LEFT-HAND RULE: F-B-I', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lorG, 184, -68, 'Thumb  →  Force (F)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(lorG, 184, -38, '1st finger  →  B-field (N→S)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(lorG, 184, -8, '2nd finger  →  +Current (I)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('line', { x1: 64, y1: 14, x2: 304, y2: 14, stroke: '#475569', 'stroke-width': 2 }, lorG);
  T(lorG, 184, 46, 'ELECTRON / −ION FLIP!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(lorG, 184, 74, 'Point 2nd finger OPPOSITE', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(lorG, 184, 96, 'to electron velocity v!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -324, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, lorG);
  T(lorG, 0, 167, 'F = 0 if stationary (v = 0) OR moving parallel/antiparallel to B (θ = 0°, 180°)!', { size: 14.8, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE 1: Synchronous Cyclotron Zero-Work Orbits ('cyc1')
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -180, 'ZERO WORK DONE  ·  CYCLOTRON PERIOD INDEPENDENT OF v!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Two concentric orbits (r and 2r) in uniform B into page, BOTH synced to same period T!
  E('rect', { x: -324, y: -138, width: 340, height: 248, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cycG);
  const cx0 = -154, cy0 = -14;
  for (let gx = -280; gx <= -28; gx += 62) for (let gy = -100; gy <= 72; gy += 56) drawCross(cycG, gx, gy, 5);
  E('circle', { cx: cx0, cy: cy0, r: 46, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, cycG);
  E('circle', { cx: cx0, cy: cy0, r: 92, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, cycG);
  const cP1 = E('circle', { r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, cycG);
  const cP2 = E('circle', { r: 8.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, cycG);
  const cF2 = E('line', { stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, cycG);
  const cV2 = E('line', { stroke: '#4ADE80', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, cycG);
  T(cycG, cx0, 96, 'Speed v (r) & 2v (2r) finish in SAME T!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Derivation & Real-World Box
  E('rect', { x: 36, y: -138, width: 290, height: 248, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, cycG);
  T(cycG, 181, -104, 'CIRCULAR MOTION IN B', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cycG, 181, -70, 'F ⊥ v  ⇒  W = Fs cos 90° = 0', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cycG, 181, -40, 'qvB = mv² / r', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cycG, 181, -6, 'r = m v / (q B)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cycG, 181, 28, 'T = 2πr / v = 2πm / (qB)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 58, y1: 48, x2: 304, y2: 48, stroke: '#475569', 'stroke-width': 2 }, cycG);
  T(cycG, 181, 76, 'Oblique θ → HELIX (Aurora!)', { size: 15, weight: 800, anchor: 'middle', fill: '#A78BFA', font: FB });
  T(cycG, 181, 100, 'CERN LHC: 8.3 T dipole magnets', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, cycG);
  T(cycG, 0, 167, 'Static B changes DIRECTION ONLY — never speed or E_k (E-field accelerates)!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. SHOWPIECE 2: Animated Bainbridge Mass Spectrometer ('vsel1')
  const msG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, msG);
  T(msG, 0, -180, 'BAINBRIDGE MASS SPECTROMETER  ·  SELECTOR + DEFLECTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Velocity Selector (x=-315..-20, y=-128..112)
  T(msG, -172, -138, '1. Velocity Selector (v = E/B)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: -278, y: -108, width: 214, height: 12, rx: 3, fill: '#DC2626', stroke: '#FCA5A5', 'stroke-width': 1.5 }, msG);
  T(msG, -171, -116, '+ Plate (E downward ↓)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -278, y: 74, width: 214, height: 12, rx: 3, fill: '#2563EB', stroke: '#93C5FD', 'stroke-width': 1.5 }, msG);
  T(msG, -171, 105, '− Plate  ·  B into page (⊗)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  [-248, -94].forEach(ex => {
    E('line', { x1: ex, y1: -96, x2: ex, y2: 74, stroke: '#F87171', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, msG);
    E('polygon', { points: `${ex},-46 ${ex - 4.5},-56 ${ex + 4.5},-56`, fill: '#F87171' }, msG);
  });
  drawCross(msG, -220, -64, 5.5); drawCross(msG, -122, -64, 5.5);
  drawCross(msG, -220, 44, 5.5); drawCross(msG, -122, 44, 5.5);

  // Straight beam through selector
  E('line', { x1: -322, y1: -9, x2: -18, y2: -9, stroke: '#FACC15', 'stroke-width': 3 }, msG);
  // Balanced force vectors at x=-171, y=-9
  E('line', { x1: -171, y1: -16, x2: -171, y2: -54, stroke: '#56D69B', 'stroke-width': 3 }, msG);
  E('polygon', { points: '-171,-61 -176,-51 -166,-51', fill: '#56D69B' }, msG);
  T(msG, -171, -74, 'F_B = qvB', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -171, y1: -2, x2: -171, y2: 36, stroke: '#FF6B6B', 'stroke-width': 3 }, msG);
  E('polygon', { points: '-171,43 -176,33 -166,33', fill: '#FF6B6B' }, msG);
  T(msG, -171, 62, 'F_e = qE', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Collimating slit wall & detector plate at x=-26..-14
  E('rect', { x: -26, y: -130, width: 12, height: 112, fill: '#64748B' }, msG);
  E('rect', { x: -26, y: 0, width: 12, height: 112, fill: '#64748B' }, msG);

  // Right: Deflection chamber (B' into page)
  T(msG, 154, -138, "2. Deflection Chamber (r = mv / qB')", { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -14, y: -130, width: 338, height: 242, fill: 'rgba(30,41,59,0.5)', stroke: '#475569', 'stroke-width': 2 }, msG);
  for (let gx = 46; gx <= 290; gx += 76) for (let gy = -95; gy <= 80; gy += 76) drawCross(msG, gx, gy, 5.5);

  // Two semicircles curving UP from slit (-14, -9) back to detector wall x=-14!
  // r1 = 36 (diameter 72 -> hits y = -81), r2 = 58 (diameter 116 -> hits y = -125)
  E('path', { d: 'M-14,-9 A36,36 0 0 0 -14,-81', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, msG);
  E('path', { d: 'M-14,-9 A58,58 0 0 0 -14,-125', fill: 'none', stroke: '#FACC15', 'stroke-width': 3.5 }, msG);
  E('circle', { cx: -14, cy: -81, r: 5.5, fill: '#56D69B' }, msG);
  E('circle', { cx: -14, cy: -125, r: 5.5, fill: '#FACC15' }, msG);
  T(msG, 148, -56, 'Lighter m₁ (r₁)', { size: 15, weight: 800, fill: '#56D69B' });
  T(msG, 148, -104, 'Heavier m₂ (r₂)', { size: 15, weight: 800, fill: '#FFE45C' });
  const ion1 = E('circle', { r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 1.8 }, msG);
  const ion2 = E('circle', { r: 6.5, fill: '#FACC15', stroke: '#0F172A', 'stroke-width': 1.8 }, msG);

  // Detector formula box inside bottom-right of chamber
  E('rect', { x: 14, y: 24, width: 294, height: 72, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2 }, msG);
  T(msG, 161, 53, 'v = E / B  (independent of q & m)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(msG, 161, 79, 'Detector gap Δd = 2(r₂ − r₁) (DIAMETER)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 132, width: 650, height: 60, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, msG);
  T(msG, 0, 168, 'Isotopes hit at distance 2r from the slit — NEVER forget the factor of 2!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Worked Example 7: Carbon-12 Mass Spectrometer ('specEx')
  const specG = ibphySteps(d.fg, 'CARBON-12 SPECTROMETER (E = 4.0×10⁴ V m⁻¹, B = 0.20 T)', [
    ['(a) SELECT', '**v = E/B = (4.0×10⁴)/0.20 = 2.0×10⁵ m s⁻¹**'],
    ['(b) RADIUS', '**r = mv/(qB) = (3.984×10⁻²¹)/(3.20×10⁻²⁰)**'],
    ['VALUE r', '**r = 0.1245 m ≈ 0.125 m (12.5 cm)**'],
    ['DETECTOR', 'Strikes plate at **diameter 2r = 25.0 cm**!'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 5. Uniform E-Field (Parabola) vs Uniform B-Field (Circle) Showdown ('evsb1')
  const ebG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, ebG);
  T(ebG, 0, -180, 'PERPENDICULAR ENTRY:  UNIFORM E-FIELD  vs  UNIFORM B-FIELD', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Uniform E-field -> Parabola
  E('rect', { x: -324, y: -138, width: 312, height: 248, rx: 14, fill: 'rgba(240,106,138,0.08)', stroke: '#F06A8A', 'stroke-width': 2.5 }, ebG);
  T(ebG, -168, -110, 'Uniform E-Field → PARABOLA', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -292, y: -88, width: 248, height: 10, rx: 3, fill: '#DC2626' }, ebG);
  E('rect', { x: -292, y: 42, width: 248, height: 10, rx: 3, fill: '#2563EB' }, ebG);
  [-250, -168, -86].forEach(ex => {
    E('line', { x1: ex, y1: -78, x2: ex, y2: 42, stroke: '#F87171', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, ebG);
  });
  E('path', { d: 'M-292,-56 Q-170,-56 -64,34', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, ebG);
  const paraDot = E('circle', { r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, ebG);
  T(ebG, -168, 76, 'Constant force direction', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ebG, -168, 98, 'Speed & E_k INCREASE!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Uniform B-field -> Circle
  E('rect', { x: 12, y: -138, width: 312, height: 248, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ebG);
  T(ebG, 168, -110, 'Uniform B-Field → CIRCLE', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  for (let gx = 62; gx <= 274; gx += 70) for (let gy = -66; gy <= 28; gy += 46) drawCross(ebG, gx, gy, 5);
  E('circle', { cx: 168, cy: -18, r: 54, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, ebG);
  const circDot = E('circle', { r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, ebG);
  T(ebG, 168, 76, 'Force rotates ⊥ v always', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ebG, 168, 98, 'Speed & E_k CONSTANT (W = 0)!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -324, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2 }, ebG);
  T(ebG, 0, 167, 'Uniform E accelerates along a parabola; uniform B steers along a circle!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cyc1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vsel1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('specEx') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('evsb1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(lorG, at('lor1') + 0.05, end('lor1') + 0.25, 780, 380);
  d.pop(cycG, at('cyc1') + 0.05, end('cyc1') + 0.25, 780, 380);
  d.pop(msG, at('vsel1') + 0.05, end('vsel1') + 0.25, 780, 380);
  d.pop(specG, at('specEx') + 0.05, end('specEx') + 0.25, 780, 380);
  d.pop(ebG, at('evsb1') + 0.05, end('evsb1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    // Proton vs Electron live split
    if (t >= at('lor1') && t <= end('lor1') + 0.3) {
      const f = ((t - at('lor1')) * 0.55) % 1;
      const u = 1 - f;
      // Quadratic bezier from (-240,-8) ctrl (-120,-10) to (-46,-92) / (-46,76)
      attr(pDot, 'cx', u * u * (-240) + 2 * u * f * (-120) + f * f * (-46));
      attr(pDot, 'cy', u * u * (-8) + 2 * u * f * (-10) + f * f * (-92));
      attr(eDot, 'cx', u * u * (-240) + 2 * u * f * (-120) + f * f * (-46));
      attr(eDot, 'cy', u * u * (-8) + 2 * u * f * (-6) + f * f * (76));
    }
    // Synchronous cyclotron orbits (IDENTICAL angular velocity!)
    if (t >= at('cyc1') && t <= end('cyc1') + 0.3) {
      const ang = -(t - at('cyc1')) * 1.65;
      attr(cP1, 'cx', cx0 + Math.cos(ang) * 46); attr(cP1, 'cy', cy0 + Math.sin(ang) * 46);
      const x2 = cx0 + Math.cos(ang) * 92, y2 = cy0 + Math.sin(ang) * 92;
      attr(cP2, 'cx', x2); attr(cP2, 'cy', y2);
      attr(cF2, 'x1', x2); attr(cF2, 'y1', y2);
      attr(cF2, 'x2', x2 - Math.cos(ang) * 34); attr(cF2, 'y2', y2 - Math.sin(ang) * 34);
      attr(cV2, 'x1', x2); attr(cV2, 'y1', y2);
      attr(cV2, 'x2', x2 + Math.sin(ang) * 36); attr(cV2, 'y2', y2 - Math.cos(ang) * 36);
    }
    // Bainbridge mass spectrometer live ions
    if (t >= at('vsel1') && t <= end('vsel1') + 0.3) {
      const p = ((t - at('vsel1')) * 0.42) % 1;
      if (p < 0.45) {
        const sx = lerp(-310, -14, p / 0.45);
        attr(ion1, 'cx', sx); attr(ion1, 'cy', -9);
        attr(ion2, 'cx', sx); attr(ion2, 'cy', -9);
      } else {
        const s = (p - 0.45) / 0.55;
        const a = Math.PI / 2 - s * Math.PI; // CCW semicircle from bottom (-14,-9) via right to top
        attr(ion1, 'cx', -14 + Math.cos(a) * 36); attr(ion1, 'cy', -45 + Math.sin(a) * 36);
        attr(ion2, 'cx', -14 + Math.cos(a) * 58); attr(ion2, 'cy', -67 + Math.sin(a) * 58);
      }
    }
    if (t >= at('specEx') && t <= end('specEx') + 0.3) {
      specG.step(1 + 3.5 * clamp((t - at('specEx')) / Math.max(1, end('specEx') - at('specEx'))));
    }
    if (t >= at('evsb1')) {
      const p = ((t - at('evsb1')) * 0.52) % 1;
      const u = 1 - p;
      attr(paraDot, 'cx', u * u * (-292) + 2 * u * p * (-170) + p * p * (-64));
      attr(paraDot, 'cy', u * u * (-56) + 2 * u * p * (-56) + p * p * (34));
      const ang = -(t - at('evsb1')) * 1.9;
      attr(circDot, 'cx', 168 + Math.cos(ang) * 54);
      attr(circDot, 'cy', -18 + Math.sin(ang) * 54);
    }
  };
});
