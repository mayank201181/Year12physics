/* Scene 3: C.3 [HL] Single-Slit Diffraction, Double-Slit Modulation & Diffraction Gratings.
   Single-slit first minimum θ=λ/b & 2λ/b central peak ('ss1'), SHOWPIECE Animated Modulated
   Double-Slit Envelope with Missing Orders d/b=3 ('mod1'), Modulation Worked Example ('modEx'),
   Diffraction Grating nλ=d sin θ & n_max floor ('grat1'), More Slits N -> I∝N², sharper ('slitsN'),
   Grating Worked Example 600 lines/mm ('gratEx'), and White-Light Grating vs Prism ('gwhite'). */
scene('grating', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. [HL] Single-Slit Diffraction Intensity & First Minimum ('ss1')
  const ssG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, ssG);
  T(ssG, 0, -180, '[HL] SINGLE-SLIT DIFFRACTION: FIRST MINIMUM θ ≈ λ / b', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (y=75 baseline, x=-305..305, centre x=0)
  E('line', { x1: -310, y1: 75, x2: 310, y2: 75, stroke: '#94A3B8', 'stroke-width': 2.5 }, ssG);
  E('line', { x1: 0, y1: -145, x2: 0, y2: 88, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, ssG);
  T(ssG, 315, 81, 'θ', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(ssG, 14, -132, 'Intensity I', { size: 16, weight: 800, fill: '#E2E8F0' });

  // sinc² curve: zeros at ±120 (±λ/b), ±240 (±2λ/b)
  const sincPts = [];
  for (let x = -295; x <= 295; x += 3) {
    const u = (x / 120) * Math.PI;
    const val = Math.abs(u) < 0.01 ? 1 : Math.pow(Math.sin(u) / u, 2);
    sincPts.push([x, 75 - val * 195]);
  }
  const sincPath = E('path', {
    d: 'M' + sincPts.map(p => p[0] + ',' + p[1].toFixed(1)).join(' L'),
    fill: 'rgba(240,106,138,0.25)', stroke: '#F06A8A', 'stroke-width': 4,
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, ssG);

  // Minima dots & labels
  [-240, -120, 120, 240].forEach(x => E('circle', { cx: x, cy: 75, r: 5, fill: '#FFE45C' }, ssG));
  T(ssG, -240, 100, '−2λ/b', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(ssG, -120, 100, '−λ/b', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ssG, 0, 100, '0', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ssG, 120, 100, '+λ/b', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ssG, 240, 100, '+2λ/b', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Central width bracket 2λ/b
  E('line', { x1: -120, y1: 118, x2: 120, y2: 118, stroke: '#56D69B', 'stroke-width': 3 }, ssG);
  T(ssG, 0, 144, 'Central max width = 2λ/b (TWICE secondary width λ/b!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Secondary peak callout
  T(ssG, 178, 30, '4.5%', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ssG, 272, 52, '1.6%', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Bottom radians warning
  E('rect', { x: -325, y: 158, width: 650, height: 48, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, ssG);
  T(ssG, 0, 187, 'θ = λ/b is FIRST MINIMUM in RADIANS · Narrower slit b → WIDER central peak!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. SHOWPIECE: Animated Modulated Double-Slit Intensity (d/b = 3, Missing Orders ±3) ('mod1')
  const modG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, modG);
  T(modG, 0, -184, '[HL] MODULATED DOUBLE-SLIT ENVELOPE (d/b = 3)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -310, y1: 82, x2: 310, y2: 82, stroke: '#94A3B8', 'stroke-width': 2.5 }, modG);
  E('line', { x1: 0, y1: -148, x2: 0, y2: 92, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, modG);

  // Build exact modulated double-slit & single-slit envelope curves (d/b = 3; first zero at ±168px)
  const envPts = [], modPts = [];
  for (let x = -296; x <= 296; x += 2.5) {
    const beta = (x / 168) * Math.PI;
    const env = Math.abs(beta) < 0.01 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
    const alpha = 3 * beta;
    const mod = env * Math.pow(Math.cos(alpha), 2);
    envPts.push([x, 82 - env * 204]);
    modPts.push([x, 82 - mod * 204]);
  }
  const envLine = E('path', {
    d: 'M' + envPts.map(p => p[0] + ',' + p[1].toFixed(1)).join(' L'),
    fill: 'none', stroke: '#F59E0B', 'stroke-width': 3.5, 'stroke-dasharray': '9 6',
  }, modG);
  const modLine = E('path', {
    d: 'M' + modPts.map(p => p[0] + ',' + p[1].toFixed(1)).join(' L'),
    fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5,
  }, modG);

  // Missing order markers at x = ±168 (n = ±3)
  const missG = G(modG);
  [-168, 168].forEach((mx, i) => {
    E('circle', { cx: mx, cy: 82, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, missG);
    T(missG, mx + (i === 0 ? -34 : 34), 110, i === 0 ? 'n=−3 MISS' : 'n=+3 MISS', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  });
  T(modG, 0, 110, 'n = 0', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(modG, 56, 110, '+1', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(modG, 112, 110, '+2', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(modG, -56, 110, '−1', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(modG, -112, 110, '−2', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(modG, 224, -108, 'Single-slit envelope', { size: 16, weight: 800, anchor: 'middle', fill: '#F59E0B' });
  T(modG, 224, -84, '(zero at ±λ/b)', { size: 15, weight: 700, anchor: 'middle', fill: '#FCD34D', font: FB });

  // Bottom rule strip
  E('rect', { x: -325, y: 130, width: 650, height: 74, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, modG);
  T(modG, 0, 160, 'Missing orders when d sin θ = nλ meets b sin θ = mλ  →  n / m = d / b', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(modG, 0, 188, 'd = 0.24 mm, b = 0.08 mm → d/b = 3 → orders ±3 vanish, 2(3) − 1 = 5 central peaks!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Worked Example: Modulation ('modEx')
  const modSteps = ibphySteps(d.fg, '[HL] WORKED EXAMPLE — MODULATED DOUBLE SLIT', [
    ['GIVEN', 'λ = 600 nm · b = 0.080 mm · d = 0.32 mm · D = 1.60 m'],
    ['1st MIN θ', 'θ = (600 × 10⁻⁹)/(0.080 × 10⁻³) = **7.50 × 10⁻³ rad**'],
    ['FULL WIDTH', 'Half y = Dθ = 12.0 mm → full central width **2y = 24.0 mm**'],
    ['MISSING n', 'd/b = 0.32/0.080 = **4** → **n = 4** missing; **2(4)−1 = 7** peaks'],
  ], { w: 720, stroke: IBPHY.violet });

  // 4. Diffraction Grating Law ('grat1')
  const cGrat = ibphyCard(d.fg,
    '**[HL] DIFFRACTION GRATING:  n λ = d sin θ**\n• Slit spacing **d = 1 / (lines per metre)** — NEVER plug lines/mm directly!\n• **NO small-angle approximation!** Angles hit **20°–70°** (**y = D tan θ**)\n• Since **sin θ ≤ 1**, round **d / λ DOWN** for **n_max** → **2n_max + 1** total spots!',
    { w: 715, size: 23, tab: '[HL] GRATING EQUATION', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 5. Effect of More Slits N ('slitsN')
  const snlG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, snlG);
  T(snlG, 0, -174, '[HL] INCREASING ILLUMINATED SLITS N (FIXED d)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: N=2 broad peaks; Right: N=high razor-sharp peaks
  E('rect', { x: -322, y: -136, width: 306, height: 222, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#94A3B8', 'stroke-width': 2 }, snlG);
  T(snlG, -169, -104, '2 Slits (Broad fringes)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -302, y1: 50, x2: -36, y2: 50, stroke: '#64748B', 'stroke-width': 2 }, snlG);
  E('path', { d: 'M-292,50 Q-260,-30 -228,50 Q-169,-62 -110,50 Q-78,-30 -46,50', fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 3.5 }, snlG);
  T(snlG, -169, 74, 'θ = −1, 0, +1', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  E('rect', { x: 16, y: -136, width: 306, height: 222, rx: 14, fill: 'rgba(86,214,155,0.08)', stroke: '#56D69B', 'stroke-width': 2.5 }, snlG);
  T(snlG, 169, -104, 'Many Slits N (Razor-sharp!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 36, y1: 50, x2: 302, y2: 50, stroke: '#64748B', 'stroke-width': 2 }, snlG);
  // Three tall razor spikes at same horizontal positions
  const spikes = E('path', { d: 'M46,50 L72,50 L78,-76 L84,50 L163,50 L169,-88 L175,50 L254,50 L260,-76 L266,50 L292,50', fill: 'rgba(86,214,155,0.35)', stroke: '#56D69B', 'stroke-width': 3.5 }, snlG);
  T(snlG, 169, 74, 'EXACT SAME angles θ!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three summary pills at bottom
  E('rect', { x: -322, y: 108, width: 644, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#14B8A6', 'stroke-width': 2 }, snlG);
  T(snlG, 0, 142, '• Angles θ: UNCHANGED   ·   Peak Intensity: I ∝ N²   ·   Width: ∝ 1 / N', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(snlG, 0, 174, 'Tiny shift δθ curls N wavelet phasors into a closed polygon → zero!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Grating Worked Example ('gratEx')
  const gSteps = ibphySteps(d.fg, '[HL] WORKED EXAMPLE — 600 LINES mm⁻¹ GRATING', [
    ['FIND d', '600 mm⁻¹ = 6.00 × 10⁵ m⁻¹ → **d = 1.667 × 10⁻⁶ m**'],
    ['n = 2 ANGLE', 'sin θ = (2 × 500 × 10⁻⁹)/(1.667 × 10⁻⁶) = 0.600 → **36.9°**'],
    ['MAX ORDER', 'd / λ = 3.33 → round **DOWN** → **n_max = 3** (sin θ ≤ 1)'],
    ['TOTAL SPOTS', 'Both sides + central n = 0: **2(3) + 1 = 7 maxima**'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 7. White-Light Grating vs Prism & Order Overlap ('gwhite')
  const gwG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, gwG);
  T(gwG, 0, -176, '[HL] WHITE LIGHT THROUGH A GRATING (RED BENDS MORE!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Incident white arrow + grating + dispersed rays
  E('line', { x1: -320, y1: -18, x2: -210, y2: -18, stroke: '#FFFFFF', 'stroke-width': 5 }, gwG);
  T(gwG, -268, -34, 'White light', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -200, y1: -128, x2: -200, y2: 92, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '7 5' }, gwG);
  T(gwG, -200, 114, 'Grating (d)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Screen at x=120
  E('line', { x1: 120, y1: -136, x2: 120, y2: 100, stroke: '#CBD5E1', 'stroke-width': 4 }, gwG);
  // n = 0 white beam
  E('line', { x1: -196, y1: -18, x2: 120, y2: -18, stroke: '#FFFFFF', 'stroke-width': 4 }, gwG);
  E('circle', { cx: 120, cy: -18, r: 6, fill: '#FFFFFF' }, gwG);
  T(gwG, 136, -12, 'n=0 White', { size: 15.5, weight: 800, fill: '#FFFFFF' });

  // n = +1 and -1 Violet & Red rays (Red at LARGER angle!)
  const gRays = G(gwG);
  E('line', { x1: -196, y1: -18, x2: 120, y2: -74, stroke: '#8B5CF6', 'stroke-width': 3.5 }, gRays);
  E('line', { x1: -196, y1: -18, x2: 120, y2: -124, stroke: '#EF4444', 'stroke-width': 3.5 }, gRays);
  T(gRays, 136, -70, 'n=+1 Violet', { size: 15, weight: 800, fill: '#A78BFA' });
  T(gRays, 136, -118, 'n=+1 Red (bigger θ!)', { size: 15, weight: 800, fill: '#FF6B6B' });

  E('line', { x1: -196, y1: -18, x2: 120, y2: 38, stroke: '#8B5CF6', 'stroke-width': 3.5 }, gRays);
  E('line', { x1: -196, y1: -18, x2: 120, y2: 88, stroke: '#EF4444', 'stroke-width': 3.5 }, gRays);
  T(gRays, 136, 42, 'n=−1 Violet', { size: 15, weight: 800, fill: '#A78BFA' });
  T(gRays, 136, 92, 'n=−1 Red', { size: 15, weight: 800, fill: '#FF6B6B' });

  // Bottom prism contrast & order overlap box
  E('rect', { x: -325, y: 128, width: 650, height: 74, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, gwG);
  T(gwG, 0, 158, 'Opposite to a prism: θ_red > θ_violet · Used in exoplanet spectrographs!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(gwG, 0, 186, 'Order overlap from n = 2: 3rd violet (3×400 = 1200 nm) < 2nd red (2×700 = 1400 nm)!', { size: 14.4, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mod1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('modEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grat1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('slitsN') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('gratEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gwhite') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(ssG, at('ss1') + 0.05, end('ss1') + 0.25, 780, 380);
  d.pop(modG, at('mod1') + 0.05, end('mod1') + 0.25, 780, 380);
  d.pop(modSteps, at('modEx') + 0.05, end('modEx') + 0.25, 780, 380);
  d.pop(cGrat, at('grat1') + 0.05, end('grat1') + 0.2, 785, 380);
  d.pop(snlG, at('slitsN') + 0.05, end('slitsN') + 0.25, 780, 380);
  d.pop(gSteps, at('gratEx') + 0.05, end('gratEx') + 0.25, 780, 380);
  d.pop(gwG, at('gwhite') + 0.05, end('gwhite') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('ss1') && t <= end('ss1') + 0.3) {
      const f = P(t, at('ss1') + 0.1, 1.5, easeOut);
      attr(sincPath, 'stroke-dashoffset', (1 - f).toFixed(4));
    }
    if (t >= at('mod1') && t <= end('mod1') + 0.3) {
      op(envLine, P(t, at('mod1') + 0.1, 0.7, easeOut));
      op(modLine, P(t, at('mod1') + 0.8, 0.9, easeOut));
      op(missG, P(t, at('mod1') + 1.8, 0.5, pop));
    }
    if (t >= at('modEx') && t <= end('modEx') + 0.3) {
      const f = clamp((t - at('modEx')) / Math.max(2, end('modEx') - at('modEx')));
      modSteps.step(1 + f * 4);
    }
    if (t >= at('slitsN') && t <= end('slitsN') + 0.3) {
      op(spikes, 0.3 + 0.7 * P(t, at('slitsN') + 0.4, 0.8, easeOut));
    }
    if (t >= at('gratEx') && t <= end('gratEx') + 0.3) {
      const f = clamp((t - at('gratEx')) / Math.max(2, end('gratEx') - at('gratEx')));
      gSteps.step(1 + f * 4);
    }
    if (t >= at('gwhite')) {
      op(gRays, P(t, at('gwhite') + 0.3, 0.7, easeOut));
    }
  };
});
