/* Scene 4: E.5 [SL] Nuclear Fusion, Hydrostatic Equilibrium, Stellar Parallax & Starlight.
   Animated Proton-Proton Chain & Extreme Conditions ('pp1'),
   Animated Hydrostatic Equilibrium Cross-Section ('hydro1'),
   SHOWPIECE Animated Stellar Parallax Geometry ('para1'),
   Animated Wien's Displacement Law Blackbody Curves ('wien1'),
   Stefan-Boltzmann Luminosity & Inverse-Square Brightness ('lum1'),
   and Full Astrophysics Chain Worked Example p -> d -> L -> R ('chain1'). */
scene('fusion', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Proton-Proton Chain & Fusion Conditions ('pp1')
  const ppG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -182, 'E.5 [SL] STELLAR NUCLEAR FUSION · PROTON–PROTON CHAIN', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fusion collision arena
  E('rect', { x: -330, y: -148, width: 660, height: 196, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2 }, ppG);
  const pNodes = [[-220, -82], [-220, -24], [-164, -82], [-164, -24]].map(() => {
    const g = G(ppG);
    E('circle', { r: 15, fill: ball('#EF4444', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, 5, '¹H', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });
  const fusFlash = E('circle', { cx: -20, cy: -52, r: 56, fill: glow('#FFE45C') }, ppG);
  const heOut = G(ppG);
  [[-12, -10, true], [12, -10, false], [-10, 12, false], [12, 12, true]].forEach(([x, y, isP]) => {
    E('circle', { cx: x, cy: y, r: 13, fill: ball(isP ? '#EF4444' : '#60A5FA', isP ? '#991B1B' : '#1E40AF'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, heOut);
  });
  T(heOut, 0, 42, '⁴₂He', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const prodLbl = T(ppG, 188, -14, '+ 2 e⁺ + 2 ν_e + γ\n(~26.7 MeV!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 24 });
  T(ppG, -200, 32, '4 ¹₁H (protons)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Conditions + ITER below
  E('rect', { x: -330, y: 66, width: 660, height: 136, rx: 14, fill: 'rgba(245,183,49,0.13)', stroke: IBPHY.gold, 'stroke-width': 2.2 }, ppG);
  T(ppG, 0, 98, '4 ¹₁H  →  ⁴₂He + 2 e⁺ + 2 ν_e + γ   (~26.7 MeV released)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ppG, 0, 132, 'Requires extreme T (~10⁷ K) + quantum tunnelling to overcome Coulomb repulsion', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ppG, 0, 160, 'and reach strong nuclear force (~10⁻¹⁵ m), plus high density for high collision rate!', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(ppG, 0, 188, 'ITER tokamak (France): magnetic confinement of D–T plasma at 150 million K!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Animated Hydrostatic Equilibrium ('hydro1')
  const hydroG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, hydroG);
  T(hydroG, 0, -176, 'HYDROSTATIC EQUILIBRIUM — WHY STARS STAY STABLE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Glowing main-sequence star with balanced radial arrows
  const starCx = -150, starCy = -8;
  E('circle', { cx: starCx, cy: starCy, r: 126, fill: glow('#F5B731') }, hydroG);
  const starBody = E('circle', { cx: starCx, cy: starCy, r: 88, fill: ball('#FDE047', '#EA580C'), stroke: '#FEF08A', 'stroke-width': 3 }, hydroG);
  E('circle', { cx: starCx, cy: starCy, r: 34, fill: '#FFFFFF', opacity: 0.72 }, hydroG);
  T(hydroG, starCx, starCy + 6, 'Core H', { size: 15, weight: 800, anchor: 'middle', fill: '#9A3412' });

  // 4 outward radiation/gas pressure arrows + 4 inward gravity arrows
  const outArrs = G(hydroG), inArrs = G(hydroG);
  [0, 90, 180, 270].forEach(deg => {
    const rad = deg * Math.PI / 180;
    const x0 = starCx + Math.cos(rad) * 38, y0 = starCy + Math.sin(rad) * 38;
    const x1 = starCx + Math.cos(rad) * 86, y1 = starCy + Math.sin(rad) * 86;
    arrow(outArrs, x0, y0, x1, y1, { color: '#38BDF8', width: 5, head: 12 });
    const g0x = starCx + Math.cos(rad + Math.PI / 4) * 140, g0y = starCy + Math.sin(rad + Math.PI / 4) * 140;
    const g1x = starCx + Math.cos(rad + Math.PI / 4) * 90, g1y = starCy + Math.sin(rad + Math.PI / 4) * 90;
    arrow(inArrs, g0x, g0y, g1x, g1y, { color: '#FF6B6B', width: 5, head: 12 });
  });

  // Right: Balance breakdown
  E('rect', { x: 22, y: -126, width: 308, height: 112, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, hydroG);
  T(hydroG, 176, -92, 'INWARD GRAVITY', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(hydroG, 176, -60, 'Pulls stellar gas mass', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hydroG, 176, -36, 'toward the core', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(hydroG, 176, 12, 'EXACTLY BALANCES', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 22, y: 28, width: 308, height: 124, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hydroG);
  T(hydroG, 176, 62, 'OUTWARD PRESSURE', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hydroG, 176, 94, '• Radiation pressure (fusion γ)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hydroG, 176, 122, '• Thermal gas pressure', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 3. SHOWPIECE: Animated Stellar Parallax Geometry ('para1')
  const paraG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, paraG);
  T(paraG, 0, -192, 'STELLAR PARALLAX GEOMETRY · d (pc) = 1 / p (arcsec)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Space diagram box (x: -332..+332, y: -162..+84)
  E('rect', { x: -332, y: -162, width: 664, height: 248, rx: 14, fill: '#050C1B', stroke: '#334155', 'stroke-width': 2 }, paraG);
  // Distant background stars along right edge
  [[-120], [-82], [-44], [-6], [32], [62]].forEach(([sy], i) => {
    E('circle', { cx: 304, cy: sy, r: i % 2 ? 2.5 : 3.5, fill: '#E2E8F0', opacity: 0.85 }, paraG);
  });
  T(paraG, 294, -142, 'Distant background stars', { size: 12.5, weight: 700, anchor: 'end', fill: '#94A3B8' });

  // Sun & Earth's orbit (left)
  const sunX = -246, sunY = -38;
  E('ellipse', { cx: sunX, cy: sunY, rx: 26, ry: 88, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, paraG);
  E('circle', { cx: sunX, cy: sunY, r: 16, fill: ball('#FFE066', '#EA580C') }, paraG);
  T(paraG, sunX - 24, sunY + 5, 'Sun', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Earth Jan (top) & Earth Jul (bottom)
  E('circle', { cx: sunX, cy: sunY - 88, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, paraG);
  T(paraG, sunX - 16, sunY - 90, 'Jan', { size: 13, weight: 800, anchor: 'end', fill: '#BAE6FD' });
  E('circle', { cx: sunX, cy: sunY + 88, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, paraG);
  T(paraG, sunX - 16, sunY + 96, 'Jul', { size: 13, weight: 800, anchor: 'end', fill: '#BAE6FD' });
  // 1 AU baseline bracket (Sun to Jan)
  E('line', { x1: sunX, y1: sunY, x2: sunX, y2: sunY - 88, stroke: '#56D69B', 'stroke-width': 3 }, paraG);
  T(paraG, sunX + 10, sunY - 46, '1 AU', { size: 14, weight: 800, anchor: 'start', fill: '#56D69B' });

  // Nearby star at (60, -38)
  const starX = 60, starY = -38;
  E('line', { x1: sunX, y1: sunY, x2: starX, y2: starY, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, paraG);
  T(paraG, -95, -46, 'd', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Sight lines from Jan and Jul through nearby star to background
  E('line', { x1: sunX, y1: sunY - 88, x2: 292, y2: 29, stroke: '#FFE45C', 'stroke-width': 2.2, opacity: 0.7 }, paraG);
  E('line', { x1: sunX, y1: sunY + 88, x2: 292, y2: -105, stroke: '#FFE45C', 'stroke-width': 2.2, opacity: 0.7 }, paraG);
  // Live animated sight-line sweeping as Earth orbits!
  const orbEarth = E('circle', { r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, paraG);
  const sweepLine = E('line', { x1: sunX, y1: sunY, x2: 292, y2: -38, stroke: '#56D69B', 'stroke-width': 3 }, paraG);
  const appStar = E('circle', { cx: 292, cy: -38, r: 6, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 1.5 }, paraG);

  // Nearby star sprite on top
  const nStar = spark(paraG, 14, { color: '#FFE45C', seed: 2 }); tr(nStar, starX, starY);
  T(paraG, starX, starY - 26, 'Nearby star', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Angle p arc label (between Sun-star and Jan-star -> HALF the 6-month shift!)
  T(paraG, starX - 42, starY - 12, 'p', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(paraG, 245, -34, '2p shift', { size: 13.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Formulas & constants strip below
  E('rect', { x: -332, y: 100, width: 664, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.2 }, paraG);
  T(paraG, 0, 130, 'p = HALF the 6-month shift (1 AU baseline)   ·   d (pc) = 1 / p (arcsec)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(paraG, 0, 162, '1 pc = 3.26 ly = 3.09 × 10¹⁶ m', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(paraG, 0, 192, 'Ground telescopes limited to ≲ 100 pc (atmosphere) · ESA Gaia maps ~2 billion stars!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Animated Wien's Displacement Law ('wien1')
  const wienG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, wienG);
  T(wienG, 0, -176, "WIEN'S DISPLACEMENT LAW · BLACKBODY SURFACE TEMPERATURE", { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot area (x: -290..+295, y: 80..-125)
  E('rect', { x: -328, y: -146, width: 656, height: 256, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2 }, wienG);
  // Visible spectrum band
  E('rect', { x: -135, y: -132, width: 118, height: 210, fill: linGrad('#6366F1', '#EF4444', false), opacity: 0.16 }, wienG);
  T(wienG, -76, -114, 'Visible', { size: 13, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('line', { x1: -282, y1: 82, x2: -282, y2: -132, stroke: '#E2E8F0', 'stroke-width': 2 }, wienG);
  E('line', { x1: -288, y1: 78, x2: 302, y2: 78, stroke: '#E2E8F0', 'stroke-width': 2 }, wienG);
  T(wienG, -290, -24, 'I', { size: 16, weight: 800, anchor: 'end', fill: '#BAE6FD' });
  T(wienG, 294, 100, 'Wavelength λ →', { size: 14, weight: 800, anchor: 'end', fill: '#BAE6FD' });

  // Three blackbody curves: Hot Blue (10 000 K), Sun (5 800 K), Cool Red (3 500 K)
  const wBlue = E('path', { d: 'M -276 78 C -242 -118, -195 -126, -155 -66 C -100 18, 20 64, 280 76', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, wienG);
  const wSun = E('path', { d: 'M -258 78 C -190 -44, -125 -66, -72 -18 C 12 46, 130 70, 280 76', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, wienG);
  const wRed = E('path', { d: 'M -205 78 C -105 26, 20 4, 96 28 C 165 50, 225 68, 290 76', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1' }, wienG);

  T(wienG, -198, -108, 'Hot Blue (short λ_max)', { size: 14, weight: 800, anchor: 'start', fill: '#38BDF8' });
  T(wienG, -88, -56, 'Sun ~5800 K', { size: 14, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(wienG, 98, 4, 'Cool Red (long λ_max)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -328, y: 126, width: 656, height: 74, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: IBPHY.violet, 'stroke-width': 2.5 }, wienG);
  T(wienG, 0, 158, 'λ_max T = 2.90 × 10⁻³ m K   (T in kelvin, λ_max in metres)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wienG, 0, 188, 'Hotter stars peak at SHORTER (bluer) λ  ·  Cooler stars peak at LONGER (redder) λ!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Stefan-Boltzmann Luminosity & Inverse-Square Brightness ('lum1')
  const lumC = ibphyCompare(d.fg,
    { title: 'LUMINOSITY L (Watts)', body: 'Total radiant power emitted across all wavelengths:\n**L = σ A T⁴ = 4π R² σ T⁴**\nσ = **5.67 × 10⁻⁸** W m⁻² K⁻⁴', col: IBPHY.gold },
    { title: 'BRIGHTNESS b (W m⁻²)', body: 'Intensity received at Earth across a sphere of radius **d**:\n**b = L / (4π d²)**\nConvert **d** from pc to **METRES**!', col: IBPHY.sky },
    { w: 710 });

  // 6. Full Astrophysics Chain Worked Example ('chain1')
  const chSteps = ibphySteps(d.fg, 'WORKED EXAMPLE [SL] · p = 0.050", T = 6000 K', [
    ['1. Distance d', 'd = 1 / 0.050 = **20 pc** = **6.18 × 10¹⁷ m**'],
    ['2. Luminosity', 'L = 4π d² b = **1.54 × 10²⁸ W** (~40 L_☉)'],
    ['3. Radius R', 'R = √(L / 4πσT⁴) = **4.08 × 10⁹ m** (~5.9 R_☉)'],
    ['4. Chain', '**λ_max → T**, **p → d**, **b → L**, then **R**!'],
  ], { w: 720, stroke: IBPHY.teal });

  d.shot(0, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('hydro1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('para1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wien1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('lum1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('chain1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ppG, at('pp1') + 0.05, end('pp1') + 0.25, 780, 385);
  d.pop(hydroG, at('hydro1') + 0.05, end('hydro1') + 0.25, 780, 385);
  d.pop(paraG, at('para1') + 0.05, end('para1') + 0.25, 780, 385);
  d.pop(wienG, at('wien1') + 0.05, end('wien1') + 0.25, 785, 380);
  d.pop(lumC, at('lum1') + 0.05, end('lum1') + 0.25, 780, 385);
  d.pop(chSteps, at('chain1') + 0.05, end('chain1') + 0.35, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('pp1') && t <= end('pp1') + 0.3) {
      const cyc = ((t - at('pp1')) * 0.42) % 1;
      const starts = [[-228, -88], [-228, -18], [-172, -88], [-172, -18]];
      if (cyc < 0.45) {
        const u = ease(cyc / 0.45);
        pNodes.forEach((p, i) => { op(p, 1); tr(p, lerp(starts[i][0], -20, u), lerp(starts[i][1], -52, u)); });
        op(fusFlash, 0); op(heOut, 0); op(prodLbl, 0);
      } else {
        const u = easeOut((cyc - 0.45) / 0.55);
        pNodes.forEach(p => op(p, 0));
        op(fusFlash, u < 0.3 ? 1 - u * 3.3 : 0);
        op(heOut, 1); tr(heOut, lerp(-20, 62, u), -52);
        op(prodLbl, u > 0.25 ? 1 : 0);
      }
    }
    if (t >= at('hydro1') && t <= end('hydro1') + 0.3) {
      const pulse = 1 + 0.04 * Math.sin(t * 4);
      tr(starBody, starCx * (1 - pulse), starCy * (1 - pulse), pulse);
      op(outArrs, 0.72 + 0.28 * wave(t, 1.2));
      op(inArrs, 0.72 + 0.28 * wave(t, 1.2, 0.5));
    }
    if (t >= at('para1') && t <= end('para1') + 0.3) {
      nStar.upd(t);
      const ang = (t - at('para1')) * 1.4;
      const ex = sunX + Math.sin(ang) * 26;
      const ey = sunY - Math.cos(ang) * 88;
      attr(orbEarth, 'cx', ex); attr(orbEarth, 'cy', ey);
      // Project line from (ex, ey) through nearby star (starX, starY) to x = 292
      const slope = (starY - ey) / (starX - ex);
      const by = starY + slope * (292 - starX);
      attr(sweepLine, 'x1', ex); attr(sweepLine, 'y1', ey);
      attr(sweepLine, 'x2', 292); attr(sweepLine, 'y2', by);
      attr(appStar, 'cy', by);
    }
    if (t >= at('wien1') && t <= end('wien1') + 0.3) {
      const p1 = P(t, at('wien1') + 0.15, 1.1, easeOut);
      const p2 = P(t, at('wien1') + 0.55, 1.1, easeOut);
      const p3 = P(t, at('wien1') + 0.95, 1.1, easeOut);
      wBlue.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4));
      wSun.setAttribute('stroke-dashoffset', (1 - p2).toFixed(4));
      wRed.setAttribute('stroke-dashoffset', (1 - p3).toFixed(4));
    }
    if (t >= at('chain1')) {
      chSteps.step(1 + 3 * P(t, at('chain1') + 0.3, Math.max(2, (end('chain1') - at('chain1')) * 0.65), linear));
    }
  };
});
