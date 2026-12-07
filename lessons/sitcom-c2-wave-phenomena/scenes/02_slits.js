/* Scene 2: C.3 Superposition, Coherence & Young's Double-Slit Interference.
   Superposition & coherence path/phase table ('coh1'), SHOWPIECE Animated Young's Double-Slit
   Laser Bench ('ydse1'), Scaling & k-1 Spacing Trap ('scale1'), Red Laser Worked Example ('ydseEx'),
   White-Light Double-Slit Spectrum ('white1'), and Submerged-in-Water Bonus ('water1'). */
scene('slits', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Superposition, Coherence & Interference Conditions ('coh1')
  const cohG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, cohG);
  T(cohG, 0, -180, 'SUPERPOSITION, COHERENCE & INTERFERENCE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top definition bar
  E('rect', { x: -325, y: -144, width: 650, height: 78, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, cohG);
  T(cohG, 0, -112, 'Superposition: resultant displacement = vector sum of displacements', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cohG, 0, -82, 'Coherent sources: CONSTANT phase difference (same f) → stable fringes!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Constructive vs Destructive panels
  E('rect', { x: -325, y: -44, width: 312, height: 228, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 3 }, cohG);
  T(cohG, -169, -6, 'CONSTRUCTIVE (BRIGHT)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cohG, -169, 34, 'Path diff:  Δ = n λ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cohG, -169, 68, '(n = 0, 1, 2, ...)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cohG, -169, 108, 'Phase diff:  Δφ = 2π n rad', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cohG, -169, 148, 'Crest + Crest → Bright maximum', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 13, y: -44, width: 312, height: 228, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 3 }, cohG);
  T(cohG, 169, -6, 'DESTRUCTIVE (DARK)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(cohG, 169, 34, 'Path diff:  Δ = (n + ½) λ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cohG, 169, 68, '(n = 0, 1, 2, ...)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cohG, 169, 108, 'Phase diff:  Δφ = (2n + 1)π rad', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cohG, 169, 148, 'Crest + Trough → Dark minimum', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. SHOWPIECE: Animated Young's Double-Slit Laser Bench ('ydse1')
  const ydG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, ydG);
  T(ydG, 0, -184, "YOUNG'S DOUBLE-SLIT INTERFERENCE:  s = λ D / d", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Laser source box
  E('rect', { x: -330, y: -32, width: 76, height: 44, rx: 8, fill: '#991B1B', stroke: '#FF6B6B', 'stroke-width': 3 }, ydG);
  T(ydG, -292, -4, 'Laser', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -254, y1: -10, x2: -172, y2: -10, stroke: '#FF6B6B', 'stroke-width': 4 }, ydG);

  // Double-slit barrier at x=-170
  E('line', { x1: -170, y1: -145, x2: -170, y2: -62, stroke: '#E2E8F0', 'stroke-width': 7 }, ydG);
  E('line', { x1: -170, y1: -44, x2: -170, y2: 24, stroke: '#E2E8F0', 'stroke-width': 7 }, ydG);
  E('line', { x1: -170, y1: 42, x2: -170, y2: 125, stroke: '#E2E8F0', 'stroke-width': 7 }, ydG);
  T(ydG, -196, -48, 'S₁', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ydG, -196, 38, 'S₂', { size: 17, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  // Slit separation d bracket
  E('line', { x1: -218, y1: -53, x2: -218, y2: 33, stroke: '#56D69B', 'stroke-width': 2.5 }, ydG);
  T(ydG, -234, -4, 'd', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Expanding ripple arcs from S1 (-170, -53) and S2 (-170, 33), clipped cleanly to bench
  const ydClipId = 'ep6YdseClip';
  const ydCp = E('clipPath', { id: ydClipId }, defs());
  E('rect', { x: -170, y: -145, width: 360, height: 270 }, ydCp);
  const ydRipG = G(ydG, { 'clip-path': `url(#${ydClipId})` });
  const rS1 = [], rS2 = [];
  for (let i = 0; i < 6; i++) {
    rS1.push(E('path', { fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.2 }, ydRipG));
    rS2.push(E('path', { fill: 'none', stroke: '#A78BFA', 'stroke-width': 2.2 }, ydRipG));
  }

  // Centre axis & rays to P (n=1 bright fringe at x=190, y=-68)
  E('line', { x1: -170, y1: -10, x2: 190, y2: -10, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, ydG);
  E('line', { x1: -170, y1: -53, x2: 190, y2: -68, stroke: '#38BDF8', 'stroke-width': 2.5 }, ydG);
  E('line', { x1: -170, y1: 33, x2: 190, y2: -68, stroke: '#A78BFA', 'stroke-width': 2.5 }, ydG);
  // Extra path difference Δ = d sin θ highlighted red
  E('line', { x1: -170, y1: 33, x2: -142, y2: 25, stroke: '#FF6B6B', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, ydG);
  T(ydG, -68, 52, 'Δ = d sin θ = n λ', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Screen at x=190 + Intensity fringes
  E('line', { x1: 190, y1: -145, x2: 190, y2: 125, stroke: '#FFFFFF', 'stroke-width': 4 }, ydG);
  const fringeCurve = E('path', {
    d: 'M192,-136 Q244,-126 192,-112 Q264,-68 192,-38 Q278,-10 192,18 Q264,48 192,92 Q244,106 192,116',
    fill: 'rgba(255,107,107,0.35)', stroke: '#FF6B6B', 'stroke-width': 3,
  }, ydG);
  [-126, -68, -10, 48, 106].forEach((fy, idx) => {
    E('circle', { cx: 190, cy: fy, r: 5.5, fill: '#FF6B6B', stroke: '#FFE45C', 'stroke-width': 1.5 }, ydG);
    if (idx === 1) T(ydG, 178, fy + 5, 'n=1', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
    if (idx === 2) T(ydG, 178, fy + 5, 'n=0', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  });

  // Fringe spacing s bracket on right
  E('line', { x1: 292, y1: -68, x2: 292, y2: -10, stroke: '#56D69B', 'stroke-width': 3 }, ydG);
  E('line', { x1: 284, y1: -68, x2: 300, y2: -68, stroke: '#56D69B', 'stroke-width': 2.5 }, ydG);
  E('line', { x1: 284, y1: -10, x2: 300, y2: -10, stroke: '#56D69B', 'stroke-width': 2.5 }, ydG);
  T(ydG, 314, -33, 's', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Distance D arrow
  E('line', { x1: -170, y1: 148, x2: 190, y2: 148, stroke: '#FFE45C', 'stroke-width': 2.5 }, ydG);
  T(ydG, 10, 174, 'Screen distance D (D ≫ d)  →  s = λ D / d', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ydG, 0, 204, 'Adding a 2nd slit creates DARK bands wherever crest cancels trough!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Scaling & Counting Trap ('scale1')
  const cScale = ibphyCompare(d.fg,
    { title: 'HOW s = λD / d SCALES', col: '#38BDF8', body: '• Longer **λ** (blue → red): **wider s**\n• Farther screen **D**: **wider s**\n• Wider slit gap **d**: **TIGHTER s** (inverse!)' },
    { title: 'COUNTING FRINGES TRAP', col: '#FF6B6B', body: '• Span across **k** bright fringes = **(k − 1) spacings**!\n• 1st to 6th bright fringe = **5s** (NOT 6s!)\n• Central (0th) to 4th bright = **4s**' },
    { w: 720 });

  // 4. Worked Example: Red Laser ('ydseEx')
  const exSteps = ibphySteps(d.fg, 'WORKED EXAMPLE — RED LASER DOUBLE SLIT', [
    ['GIVEN (SI)', 'λ = 632 × 10⁻⁹ m · d = 0.40 × 10⁻³ m · D = 2.50 m'],
    ['SPACING s', 's = (632 × 10⁻⁹ × 2.50) / (0.40 × 10⁻³) = **3.95 mm**'],
    ['0th → 4th', '4 spacings from centre: y₄ = 4 × 3.95 = **15.8 mm**'],
    ['CHECK UNIT', 'Convert **nm (10⁻⁹)**, **μm (10⁻⁶)**, **mm (10⁻³)** FIRST!'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 5. Animated White-Light Double-Slit Spectrum ('white1')
  const whG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, whG);
  T(whG, 0, -168, 'WHITE LIGHT IN YOUNG\'S DOUBLE SLIT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Screen strip (x=-310..310, y=-100..20)
  E('rect', { x: -310, y: -100, width: 620, height: 112, rx: 10, fill: '#090D16', stroke: '#475569', 'stroke-width': 2.5 }, whG);
  // Central white peak at x=0
  E('rect', { x: -24, y: -96, width: 48, height: 104, fill: '#FFFFFF', opacity: 0.96 }, whG);
  // Order ±1 rainbow bands (violet closest to centre, red further out)
  const cols = ['#8B5CF6', '#3B82F6', '#22C55E', '#EAB308', '#EF4444'];
  [-1, 1].forEach(side => {
    cols.forEach((c, ci) => {
      const x1 = side * (66 + ci * 15);
      E('rect', { x: side > 0 ? x1 : x1 - 15, y: -96, width: 15, height: 104, fill: c, opacity: 0.88 }, whG);
      // Order ±2 slightly washed out
      const x2 = side * (175 + ci * 18);
      E('rect', { x: side > 0 ? x2 : x2 - 18, y: -96, width: 18, height: 104, fill: c, opacity: 0.45 }, whG);
    });
  });
  T(whG, 0, 44, 'WHITE CENTRAL MAX (Δ = 0 for all λ)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(whG, -110, -112, 'R ← V', { size: 17, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(whG, 110, -112, 'V → R', { size: 17, weight: 800, anchor: 'middle', fill: '#FCD34D' });
  T(whG, -230, 44, 'Overlaps → white', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(whG, 230, 44, 'Overlaps → white', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });

  E('rect', { x: -315, y: 76, width: 630, height: 104, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, whG);
  T(whG, 0, 112, 'Shorter violet λ → smaller s (closest to centre)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#A78BFA', font: FB });
  T(whG, 0, 148, 'Longer red λ → larger s (furthest out) · Higher orders wash out!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  // 6. Submerged in Water Bonus ('water1')
  const cWater = ibphyCard(d.fg,
    '**SUBMERGE THE DOUBLE-SLIT IN WATER (n = 1.33):**\n• Laser frequency **f** stays **strictly unchanged**!\n• Wavelength shrinks to **λ_water = λ / n** (shorter by 1/1.33)\n• Fringe spacing **s = λD / d** shrinks by **1 / n** — **25% tighter**!',
    { w: 710, size: 23.5, tab: 'THINK DEEPER · WATER TANK', tabCol: '#0369A1', stroke: IBPHY.sky, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ydse1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('scale1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ydseEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('white1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('water1') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(cohG, at('coh1') + 0.05, end('coh1') + 0.2, 780, 380);
  d.pop(ydG, at('ydse1') + 0.05, end('ydse1') + 0.25, 780, 380);
  d.pop(cScale, at('scale1') + 0.05, end('scale1') + 0.2, 780, 380);
  d.pop(exSteps, at('ydseEx') + 0.05, end('ydseEx') + 0.25, 780, 380);
  d.pop(whG, at('white1') + 0.05, end('white1') + 0.25, 780, 380);
  d.pop(cWater, at('water1') + 0.05, end('water1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('ydse1') && t <= end('ydse1') + 0.3) {
      const ph = ((t - at('ydse1')) * 0.55) % 1;
      for (let i = 0; i < 6; i++) {
        const s = (i + ph) / 6;
        const r = lerp(18, 330, s);
        const aFade = Math.min(1, s * 6, (1 - s) * 3) * 0.65;
        attr(rS1[i], 'd', `M${(-170 + r * 0.34).toFixed(1)},${(-53 - r * 0.72).toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(-170 + r * 0.34).toFixed(1)},${(-53 + r * 0.72).toFixed(1)}`);
        op(rS1[i], aFade);
        attr(rS2[i], 'd', `M${(-170 + r * 0.34).toFixed(1)},${(33 - r * 0.72).toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 0 1 ${(-170 + r * 0.34).toFixed(1)},${(33 + r * 0.72).toFixed(1)}`);
        op(rS2[i], aFade);
      }
      op(fringeCurve, 0.55 + 0.45 * P(t, at('ydse1') + 0.6, 0.7, easeOut));
    }
    if (t >= at('ydseEx') && t <= end('ydseEx') + 0.3) {
      const f = clamp((t - at('ydseEx')) / Math.max(2, end('ydseEx') - at('ydseEx')));
      exSteps.step(1 + f * 4);
    }
  };
});
