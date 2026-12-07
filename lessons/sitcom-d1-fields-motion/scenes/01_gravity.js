/* Scene 1: D.1 Newton's Gravitation, Field Strength, Circular Orbits & Kepler's Third Law (SL).
   SHOWPIECE 1: Animated ISS Free-Fall Orbit ('iss1'), Radial vs Local Uniform Field ('newt1'),
   Circular Orbit & Kepler's Laws ('orb1'), SHOWPIECE 2: Animated Geostationary Orbit ('geo1'),
   ISS Worked Example ('issEx'), and Kepler Ratio Shortcut ('kepEx'). */
scene('gravity', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. SHOWPIECE 1: Animated ISS Free-Fall Orbit ('iss1')
  const issG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, issG);
  T(issG, 0, -180, 'ISS ORBIT: CONTINUOUS FREE FALL, NOT ZERO GRAVITY!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left orbital diagram centred at (-150, -8)
  const ox = -150, oy = -8, orbR = 114;
  E('circle', { cx: ox, cy: oy, r: orbR, fill: 'none', stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, issG);
  E('circle', { cx: ox, cy: oy, r: 58, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2.5 }, issG);
  E('path', { d: `M${ox - 34},${oy - 14} Q${ox - 10},${oy - 32} ${ox + 18},${oy - 10} Q${ox + 8},${oy + 18} ${ox - 24},${oy + 16} Z`, fill: '#22C55E', opacity: 0.65 }, issG);
  T(issG, ox, oy + 7, 'Earth', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const radLine = E('line', { x1: ox, y1: oy, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, issG);
  const velVec = E('line', { stroke: '#4ADE80', 'stroke-width': 4, 'stroke-linecap': 'round' }, issG);
  const velHead = E('polygon', { fill: '#4ADE80' }, issG);
  const fgVec = E('line', { stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-linecap': 'round' }, issG);
  const fgHead = E('polygon', { fill: '#FF6B6B' }, issG);
  const issSat = G(issG);
  E('rect', { x: -16, y: -5, width: 32, height: 10, rx: 3, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 1.5 }, issSat);
  E('circle', { r: 7, fill: '#FACC15', stroke: '#FEF08A', 'stroke-width': 2 }, issSat);
  const lblV = T(issG, 0, 0, 'v', { size: 16, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  const lblF = T(issG, 0, 0, 'F_g', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right data box
  E('rect', { x: 18, y: -138, width: 308, height: 254, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, issG);
  T(issG, 172, -104, 'ISS ALTITUDE CHECK', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(issG, 172, -68, 'R_E = 6370 km  ·  h = 400 km', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(issG, 172, -38, 'r = R_E + h = 6770 km', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  E('line', { x1: 42, y1: -16, x2: 302, y2: -16, stroke: '#475569', 'stroke-width': 2 }, issG);
  T(issG, 172, 18, 'g / g₀ = (6370 / 6770)² ≈ 0.885', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(issG, 172, 54, '89% OF SURFACE GRAVITY!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(issG, 172, 86, 'Sideways v = 7.67 km s⁻¹ curves', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(issG, 172, 108, 'around Earth → continuous FREE FALL!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -325, y: 132, width: 650, height: 64, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, issG);
  T(issG, 0, 171, 'Field = region where mass, charge or current feels a non-contact force!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Newton's Law & Radial vs Local Uniform Field ('newt1')
  const newtG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, newtG);
  T(newtG, 0, -180, "NEWTON'S GRAVITATION  &  FIELD STRENGTH g", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Radial field + expanding sphere shell
  E('rect', { x: -325, y: -140, width: 318, height: 248, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, newtG);
  T(newtG, -166, -110, 'Global Radial Field (g = GM/r²)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const rx0 = -166, ry0 = -8;
  const shellRing = E('circle', { cx: rx0, cy: ry0, r: 52, fill: 'none', stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, newtG);
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    const x1 = rx0 + Math.cos(a) * 86, y1 = ry0 + Math.sin(a) * 86;
    const x2 = rx0 + Math.cos(a) * 34, y2 = ry0 + Math.sin(a) * 34;
    E('line', { x1, y1, x2, y2, stroke: '#60A5FA', 'stroke-width': 2.2 }, newtG);
    const xm = rx0 + Math.cos(a) * 58, ym = ry0 + Math.sin(a) * 58;
    const ux = -Math.cos(a), uy = -Math.sin(a), px = -uy, py = ux;
    E('polygon', { points: `${(xm + ux * 7).toFixed(1)},${(ym + uy * 7).toFixed(1)} ${(xm - ux * 5 + px * 5).toFixed(1)},${(ym - uy * 5 + py * 5).toFixed(1)} ${(xm - ux * 5 - px * 5).toFixed(1)},${(ym - uy * 5 - py * 5).toFixed(1)}`, fill: '#60A5FA' }, newtG);
  }
  E('circle', { cx: rx0, cy: ry0, r: 26, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2 }, newtG);
  T(newtG, rx0, ry0 + 6, 'M', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(newtG, -166, 94, 'Sphere area 4πr² → g ∝ 1/r² (inward!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Equations + Local Uniform + Inside Sphere
  E('rect', { x: 10, y: -140, width: 315, height: 248, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, newtG);
  T(newtG, 168, -106, 'KEY FORMULAS & LIMITS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(newtG, 168, -70, 'F = G m₁ m₂ / r²', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(newtG, 168, -42, 'G = 6.67 × 10⁻¹¹ N m² kg⁻²', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(newtG, 168, -10, 'g = F/m = GM/r²  (N kg⁻¹ ≡ m s⁻²)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 32, y1: 12, x2: 304, y2: 12, stroke: '#475569', 'stroke-width': 2 }, newtG);
  T(newtG, 168, 42, 'Local surface (h ≪ R_E): uniform 9.81', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(newtG, 168, 70, 'Inside uniform solid Earth: g(r) ∝ r', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCD34D', font: FB });
  T(newtG, 168, 94, '(drops linearly to 0 at centre!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -325, y: 128, width: 650, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, newtG);
  T(newtG, 0, 167, 'ALWAYS measure r CENTRE-TO-CENTRE: r = R + h (never just h!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Circular Orbits & Kepler's Third Law ('orb1')
  const cOrb = ibphySteps(d.fg, "CIRCULAR ORBITS & KEPLER'S THIRD LAW", [
    ['CENTRIPETAL', '**GMm / r² = mv² / r**  →  mass **m** cancels!'],
    ['ORBIT SPEED', '**v = √(GM / r)**  →  **higher orbits are SLOWER!**'],
    ['KEPLER 3RD', '**v = 2πr/T** ⇒ **T² = (4π²/GM) r³** (**T² ∝ r³**)'],
    ['PAPER 1B', 'Plot **T² vs r³** → slope **4π²/(GM)** weighs stars!'],
    ['KEPLER 1 & 2', 'Orbits = **ellipses**; **equal areas in equal times**'],
  ], { w: 720, stroke: IBPHY.gold });

  // 4. SHOWPIECE 2: Animated Geostationary Orbit ('geo1')
  const geoG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, geoG);
  T(geoG, 0, -180, 'GEOSTATIONARY SATELLITE  ·  THREE STRICT CONDITIONS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left spinning Earth + synced satellite (centred at -150, -6)
  const gx = -150, gy = -6, gr = 114;
  E('circle', { cx: gx, cy: gy, r: gr, fill: 'none', stroke: '#14B8A6', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, geoG);
  E('circle', { cx: gx, cy: gy, r: 44, fill: ball('#2563EB', '#1E3A8A'), stroke: '#93C5FD', 'stroke-width': 2.5 }, geoG);
  T(geoG, gx, gy + 5, 'North', { size: 13.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(geoG, gx, gy + 20, 'Pole', { size: 13.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  const geoBeam = E('line', { x1: gx, y1: gy, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, geoG);
  const cityDot = E('circle', { r: 6, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, geoG);
  const geoSat = G(geoG);
  E('rect', { x: -14, y: -6, width: 28, height: 12, rx: 3, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 1.5 }, geoSat);
  T(geoG, gx, 128, 'Earth & satellite spin in lockstep!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right checklist box
  E('rect', { x: 18, y: -136, width: 308, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, geoG);
  T(geoG, 172, -102, '3 IB EXAM CONDITIONS', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(geoG, 172, -62, '✓ 1. Period T = 24 h (86 400 s)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(geoG, 172, -24, '✓ 2. Directly above EQUATOR', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(geoG, 172, 14, '✓ 3. Moves WEST-TO-EAST', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 42, y1: 38, x2: 302, y2: 38, stroke: '#475569', 'stroke-width': 2 }, geoG);
  T(geoG, 172, 70, 'Fixed orbital radius:', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(geoG, 172, 100, 'r = 4.22 × 10⁷ m  (h ≈ 35 800 km)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  E('rect', { x: -325, y: 142, width: 650, height: 54, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, geoG);
  T(geoG, 0, 176, 'Stays stationary over one equatorial spot → fixed rooftop satellite dishes!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Worked Example 1: ISS Calculation ('issEx')
  const issExG = ibphySteps(d.fg, 'WORKED EXAMPLE — ISS (M = 5.97×10²⁴ kg, h = 400 km)', [
    ['RADIUS r', '**r = R_E + h = 6.37 + 0.40 = 6.77 × 10⁶ m**'],
    ['(a) FIELD g', '**g = GM / r² = 8.69 N kg⁻¹** (89% of g₀!)'],
    ['(b) SPEED v', '**v = √(GM / r) = 7.67 × 10³ m s⁻¹**'],
    ['(c) PERIOD T', '**T = 2πr / v = 5546 s = 92.4 minutes**'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 6. Worked Example 2: Kepler Ratio Shortcut ('kepEx')
  const kepExG = ibphySteps(d.fg, 'KEPLER RATIO SHORTCUT — TWO MOONS AROUND ONE PLANET', [
    ['GIVEN', 'Moon A: **2.0×10⁵ km, 3.0 d** · Moon B: **8.0×10⁵ km**'],
    ['RATIO', 'Same **M** → **(T_B / T_A)² = 4³ = 64**'],
    ['ROOT', 'Square root: **T_B / T_A = √64 = 8** (**G, M** cancel!)'],
    ['ANSWER', '**T_B = 8 × 3.0 = 24 days**'],
  ], { w: 720, stroke: IBPHY.gold });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('newt1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('orb1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 475, s: 0.96, mood: 'smug' } } })
    .shot(at('geo1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('issEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('kepEx') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(issG, at('iss1') + 0.05, end('iss1') + 0.25, 780, 380);
  d.pop(newtG, at('newt1') + 0.05, end('newt1') + 0.25, 780, 380);
  d.pop(cOrb, at('orb1') + 0.05, end('orb1') + 0.2, 780, 380);
  d.pop(geoG, at('geo1') + 0.05, end('geo1') + 0.25, 780, 380);
  d.pop(issExG, at('issEx') + 0.05, end('issEx') + 0.25, 780, 380);
  d.pop(kepExG, at('kepEx') + 0.05, end('kepEx') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    // ISS live circular orbit with perpendicular v and inward F_g
    if (t >= at('iss1') && t <= end('iss1') + 0.3) {
      const ang = -0.85 - (t - at('iss1')) * 0.72;
      const sx = ox + Math.cos(ang) * orbR, sy = oy + Math.sin(ang) * orbR;
      tr(issSat, sx, sy, 1, ang * 180 / Math.PI + 90);
      attr(radLine, 'x2', sx); attr(radLine, 'y2', sy);
      // Tangential velocity (CCW: sin(ang), -cos(ang))
      const tx = Math.sin(ang), ty = -Math.cos(ang);
      const vx2 = sx + tx * 54, vy2 = sy + ty * 54;
      attr(velVec, 'x1', sx); attr(velVec, 'y1', sy); attr(velVec, 'x2', vx2); attr(velVec, 'y2', vy2);
      const vpx = -ty, vpy = tx;
      attr(velHead, 'points', `${(vx2 + tx * 8).toFixed(1)},${(vy2 + ty * 8).toFixed(1)} ${(vx2 - tx * 4 + vpx * 6).toFixed(1)},${(vy2 - ty * 4 + vpy * 6).toFixed(1)} ${(vx2 - tx * 4 - vpx * 6).toFixed(1)},${(vy2 - ty * 4 - vpy * 6).toFixed(1)}`);
      attr(lblV, 'x', vx2 + tx * 18); attr(lblV, 'y', vy2 + ty * 18 + 5);
      // Inward gravity force (-cos(ang), -sin(ang))
      const ix = -Math.cos(ang), iy = -Math.sin(ang);
      const fx2 = sx + ix * 44, fy2 = sy + iy * 44;
      attr(fgVec, 'x1', sx); attr(fgVec, 'y1', sy); attr(fgVec, 'x2', fx2); attr(fgVec, 'y2', fy2);
      const fpx = -iy, fpy = ix;
      attr(fgHead, 'points', `${(fx2 + ix * 8).toFixed(1)},${(fy2 + iy * 8).toFixed(1)} ${(fx2 - ix * 4 + fpx * 6).toFixed(1)},${(fy2 - iy * 4 + fpy * 6).toFixed(1)} ${(fx2 - ix * 4 - fpx * 6).toFixed(1)},${(fy2 - iy * 4 - fpy * 6).toFixed(1)}`);
      attr(lblF, 'x', fx2 + ix * 16 + fpx * 12); attr(lblF, 'y', fy2 + iy * 16 + fpy * 12 + 4);
    }
    // Expanding 4pi r^2 sphere pulse
    if (t >= at('newt1') && t <= end('newt1') + 0.3) {
      const p = ((t - at('newt1')) * 0.45) % 1;
      attr(shellRing, 'r', lerp(30, 88, p));
      op(shellRing, Math.sin(p * Math.PI));
    }
    if (t >= at('orb1') && t <= end('orb1') + 0.3) {
      cOrb.step(1 + 4.5 * clamp((t - at('orb1')) / Math.max(1, end('orb1') - at('orb1'))));
    }
    // Geostationary lockstep rotation (west-to-east = CCW looking down at North Pole)
    if (t >= at('geo1') && t <= end('geo1') + 0.3) {
      const ang = -0.6 - (t - at('geo1')) * 0.65;
      const cx = gx + Math.cos(ang) * 44, cy = gy + Math.sin(ang) * 44;
      const sx = gx + Math.cos(ang) * gr, sy = gy + Math.sin(ang) * gr;
      attr(cityDot, 'cx', cx); attr(cityDot, 'cy', cy);
      tr(geoSat, sx, sy, 1, ang * 180 / Math.PI + 90);
      attr(geoBeam, 'x1', cx); attr(geoBeam, 'y1', cy); attr(geoBeam, 'x2', sx); attr(geoBeam, 'y2', sy);
    }
    if (t >= at('issEx') && t <= end('issEx') + 0.3) {
      issExG.step(1 + 3.5 * clamp((t - at('issEx')) / Math.max(1, end('issEx') - at('issEx'))));
    }
    if (t >= at('kepEx')) {
      kepExG.step(1 + 3.5 * clamp((t - at('kepEx')) / Math.max(1, end('kepEx') - at('kepEx'))));
    }
  };
});
