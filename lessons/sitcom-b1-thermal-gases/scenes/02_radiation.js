/* Scene 2: B.1 Blackbody radiation, Stefan-Boltzmann law, Wien's displacement law & apparent brightness.
   Stefan-Boltzmann T^4 scaling (1000 K -> 3000 K = 81x), Celsius Mirage confessional (20->40 C = +30%),
   SHOWPIECE Animated Blackbody Spectrum (3000 K / 4500 K / 6000 K + visible rainbow band + sliding Wien peaks),
   Inverse-square concentric light shells (b = L / 4πd²), Worked Star Example (500 nm -> 5800 K, L = 3.95×10²⁶ W),
   and JWST 40 K Sunshield + 310 K Thermal Camera card. */
scene('radiation', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('stage', ibphyStageBg(d.bg));
  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Stefan-Boltzmann T^4 Power Scaling ('bb1')
  const sbG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, sbG);
  T(sbG, 0, -174, 'IDEAL BLACK BODY & STEFAN–BOLTZMANN LAW', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sbG, 0, -138, 'Absorbs 100% of all wavelengths · Best possible emitter at temperature T', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Formula box
  E('rect', { x: -320, y: -112, width: 640, height: 78, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sbG);
  T(sbG, 0, -76, 'L = σ A T⁴    (real surface: P = e σ A T⁴)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sbG, 0, -47, 'σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴   ·   T MUST BE IN KELVIN!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Animated 1000 K vs 3000 K comparison bars (1x vs 81x)
  T(sbG, -225, 22, '1000 K (Dull red)', { size: 19, weight: 800, anchor: 'middle', fill: '#F87171' });
  E('rect', { x: -255, y: 120, width: 60, height: 14, rx: 4, fill: '#EF4444' }, sbG);
  T(sbG, -225, 160, '1× power', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  arrow(sbG, -145, 76, -35, 76, { color: '#FFE45C', width: 5, head: 14 });
  T(sbG, -90, 56, 'T × 3', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(sbG, 145, 22, '3000 K (Blazing filament)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bar81 = E('rect', { x: 85, y: 134, width: 120, height: 0, rx: 8, fill: linGrad('#FFE45C', '#F59E0B', true), stroke: '#FFFFFF', 'stroke-width': 2 }, sbG);
  const lbl81 = T(sbG, 145, 162, '3⁴ = 81× POWER!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Celsius Mirage Confessional ('cels1')
  const cCels = ibphyCard(d.fg,
    '**THE CELSIUS MIRAGE:**\n• 20 °C → 40 °C looks "doubled", so students guess **2⁴ = 16×**!\n• True Kelvin: **293 K → 313 K** (only **+6.8%**!)\n• True radiation jump: **(313 / 293)⁴ = 1.30×** (**+30%**, NOT 16×!)',
    { w: 700, size: 23.5, tab: 'KELVIN MANDATORY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Animated Blackbody Spectral Intensity & Wien Shift ('wien1')
  const wnG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, wnG);
  T(wnG, 0, -184, "BLACKBODY SPECTRUM & WIEN'S DISPLACEMENT LAW", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Visible rainbow band (x = -195..-120, y = -142..126)
  const bandCols = ['#6366F1', '#3B82F6', '#22C55E', '#EAB308', '#F97316', '#EF4444'];
  bandCols.forEach((col, i) => E('rect', { x: -195 + i * 12.5, y: -142, width: 13, height: 268, fill: col, opacity: 0.25 }, wnG));
  T(wnG, -158, -124, 'Visible', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Axes: origin (-290, 126), x to 310, y up to -146
  E('line', { x1: -290, y1: 126, x2: 316, y2: 126, stroke: '#94A3B8', 'stroke-width': 3 }, wnG);
  E('line', { x1: -290, y1: 126, x2: -290, y2: -148, stroke: '#94A3B8', 'stroke-width': 3 }, wnG);
  T(wnG, 15, 166, 'Wavelength λ (μm)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(wnG, -314, -142, 'I_λ', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  [[-195, '0.4'], [-120, '0.7'], [20, '1.5'], [210, '2.5']].forEach(([x, lbl]) => T(wnG, x, 146, lbl, { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8' }));

  // Three Planck-like curves (3000 K red, 4500 K amber, 6000 K blue-white)
  const c3000 = E('path', { d: 'M-240,125 C-180,120 -110,55 -40,55 C30,55 120,104 295,123', fill: 'none', stroke: '#EF4444', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, wnG);
  const c4500 = E('path', { d: 'M-265,125 C-220,115 -165,-25 -115,-25 C-60,-25 30,72 295,121', fill: 'none', stroke: '#F59E0B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, wnG);
  const c6000 = E('path', { d: 'M-276,125 C-246,105 -202,-128 -164,-128 C-122,-128 -45,25 60,92 C140,115 220,121 295,123', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, wnG);

  // Peak vertical markers
  const pk3 = E('line', { x1: -40, y1: 55, x2: -40, y2: 126, stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, wnG);
  const pk4 = E('line', { x1: -115, y1: -25, x2: -115, y2: 126, stroke: '#F59E0B', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, wnG);
  const pk6 = E('line', { x1: -164, y1: -128, x2: -164, y2: 126, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, wnG);

  const l3 = T(wnG, 46, 56, '3000 K (0.97 μm)', { size: 16.5, weight: 800, fill: '#F87171' });
  const l4 = T(wnG, -34, -26, '4500 K (0.64 μm)', { size: 16.5, weight: 800, fill: '#F5B731' });
  const l6 = T(wnG, -86, -112, '6000 K (Sun)', { size: 17.5, weight: 800, fill: '#38BDF8' });

  // Wien formula callout box in top-right empty space
  E('rect', { x: 102, y: -146, width: 234, height: 112, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, wnG);
  T(wnG, 219, -114, 'λ_max T = 2.90×10⁻³ m K', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wnG, 219, -82, 'λ_max ∝ 1/T  (peak ←)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(wnG, 219, -52, 'Area under curve ∝ T⁴', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wnG, 0, 204, 'Hotter black bodies peak at SHORTER λ & radiate MUCH more power!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 4. Inverse-Square Law: Luminosity vs Apparent Brightness ('bright1')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, brG);
  T(brG, 0, -174, 'LUMINOSITY L  vs  APPARENT BRIGHTNESS b', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stSun = sun(brG, 32); tr(stSun, -185, 10);
  const sh1 = E('circle', { cx: -185, cy: 10, r: 72, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, brG);
  const sh2 = E('circle', { cx: -185, cy: 10, r: 142, fill: 'none', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, brG);
  T(brG, -120, -64, 'd', { size: 19, weight: 800, fill: '#38BDF8' });
  T(brG, -185, -142, '2d  (4× area → ¼ b!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F5B731' });

  // Right summary cards
  E('rect', { x: 20, y: -120, width: 305, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, brG);
  T(brG, 172, -84, 'LUMINOSITY  L  (W)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 172, -52, 'Total power emitted by star', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brG, 172, -24, 'L = σ (4π R²) T⁴', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 20, y: 12, width: 305, height: 122, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, brG);
  T(brG, 172, 48, 'BRIGHTNESS  b  (W m⁻²)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(brG, 172, 82, 'b = L / (4π d²)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(brG, 172, 114, 'Inverse-square law: d × 2 → b ÷ 4', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(brG, 0, 186, 'Ratio shortcut:  L₂ / L₁ = (R₂ / R₁)² (T₂ / T₁)⁴', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Worked Example: Star Temperature & Luminosity ('star1')
  const stSteps = ibphySteps(d.fg, 'WORKED EXAMPLE — STAR (λ_max = 500 nm, R = 7.0×10⁸ m)', [
    ['STEP 1', 'Convert nm → m: **λ_max = 5.00 × 10⁻⁷ m**'],
    ['STEP 2', 'Wien: **T = 2.90×10⁻³ / 5.00×10⁻⁷ = 5800 K**'],
    ['STEP 3', 'Area: **A = 4π(7.0×10⁸)² = 6.16 × 10¹⁸ m²**'],
    ['STEP 4', '**L = σ A T⁴ = 3.95 × 10²⁶ W**  (Solar!)'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 6. JWST & Thermal Cameras ('jwst1')
  const cJwst = ibphyCard(d.fg,
    "**INFRARED ASTRONOMY & THERMAL CAMERAS:**\n• **JWST** cools mirrors to **~40 K** behind a 5-layer sunshield so its own **σAT⁴** glow doesn't blind IR sensors!\n• Human skin at **310 K** peaks at **λ_max = 9.4 μm** (far-IR), letting thermal cameras spot fever & heat leaks!",
    { w: 700, size: 23, tab: 'REAL-WORLD RADIATION', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cels1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('wien1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('bright1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('star1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('jwst1') - 0.05, { set: 'room', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(sbG, at('bb1') + 0.05, end('bb1') + 0.2, 780, 380);
  d.pop(cCels, at('cels1') + 0.05, end('cels1') + 0.2, 785, 375);
  d.pop(wnG, at('wien1') + 0.05, end('wien1') + 0.25, 780, 385);
  d.pop(brG, at('bright1') + 0.05, end('bright1') + 0.2, 780, 385);
  d.pop(stSteps, at('star1') + 0.05, end('star1') + 0.2, 780, 385);
  d.pop(cJwst, at('jwst1') + 0.05, end('jwst1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('bb1') && t <= end('bb1') + 0.3) {
      const p = P(t, at('bb1') + 0.6, 1.4, easeOut);
      const h = 100 * p;
      attr(bar81, 'y', 134 - h); attr(bar81, 'height', h);
      op(lbl81, clamp((p - 0.3) * 2));
    }
    if (t >= at('wien1') && t <= end('wien1') + 0.3) {
      const f = clamp((t - at('wien1')) / Math.max(1, end('wien1') - at('wien1')));
      const p3 = easeOut(clamp(f * 3.0)), p4 = easeOut(clamp((f - 0.25) * 3.0)), p6 = easeOut(clamp((f - 0.5) * 2.8));
      attr(c3000, 'stroke-dashoffset', (1 - p3).toFixed(4)); op(pk3, p3); op(l3, p3);
      attr(c4500, 'stroke-dashoffset', (1 - p4).toFixed(4)); op(pk4, p4); op(l4, p4);
      attr(c6000, 'stroke-dashoffset', (1 - p6).toFixed(4)); op(pk6, p6); op(l6, p6);
    }
    if (t >= at('bright1') && t <= end('bright1') + 0.3) {
      stSun.upd(t);
      const p = P(t, at('bright1') + 0.2, 1.1, easeOut);
      op(sh1, clamp(p * 2));
      op(sh2, clamp((p - 0.35) * 2));
    }
    if (t >= at('star1') && t <= end('star1') + 0.3) {
      const f = clamp((t - at('star1')) / Math.max(1, end('star1') - at('star1')));
      stSteps.step(1 + f * 4.2);
    }
  };
});
