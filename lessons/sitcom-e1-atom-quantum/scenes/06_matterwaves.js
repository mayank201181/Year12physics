/* Scene 6: E.2 [HL] de Broglie Matter Waves & Electron Diffraction.
   de Broglie Symmetry: 60 kg Student vs Electron ('deb1'),
   Voltage & Mass Scaling Laws ('volt1'),
   SHOWPIECE 1 Animated Electron Diffraction Tube & Shrinking Concentric Rings ('diff1'),
   2500 V Graphite Worked Example & Electron Microscopes ('ex3'),
   Animated Single-Electron Double-Slit Dot-to-Fringe Accumulation ('dual1'),
   Photon vs Matter Warning Card ('trap2'),
   and SHOWPIECE 2 Animated Bohr Circular Standing Electron Wave 2pi r = n lambda ('stand1'). */
scene('matterwaves', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. de Broglie 1924 Symmetry: Student vs Electron ('deb1')
  const debG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, debG);
  T(debG, 0, -172, 'E.2 [HL] LOUIS DE BROGLIE (1924) — MATTER WAVES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -315, y: -136, width: 630, height: 70, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 3 }, debG);
  T(debG, 0, -91, 'λ = h / p = h / (m v)      (ALL moving matter!)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Left: 60 kg student walking at 1 m/s
  E('rect', { x: -322, y: -44, width: 306, height: 226, rx: 14, fill: 'rgba(239,68,68,0.1)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, debG);
  T(debG, -169, -8, '60 kg Student (1 m s⁻¹)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(debG, -169, 32, 'λ ≈ 10⁻³⁵ m', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(debG, -169, 72, '25 orders of magnitude', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(debG, -169, 96, 'smaller than an atom!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(debG, -169, 138, '→ NO doorway diffraction!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right: Lightweight electron
  E('rect', { x: 16, y: -44, width: 306, height: 226, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, debG);
  T(debG, 169, -8, 'Electron (9.11 × 10⁻³¹ kg)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(debG, 169, 32, 'λ ~ 0.1 nm', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(debG, 169, 72, 'Nearly 10³²× lighter', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(debG, 169, 96, 'than a student!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(debG, 169, 138, '→ MATCHES atomic crystals!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 2. Accelerating Voltage & Mass Scaling Laws ('volt1')
  const voltG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, voltG);
  T(voltG, 0, -172, 'E.2 [HL] VOLTAGE & MASS SCALING LAWS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -134, width: 644, height: 86, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, voltG);
  T(voltG, 0, -98, 'E_k = qV = p² / (2m)   ⇒   p = √(2mE_k) = √(2mqV)', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(voltG, 0, -64, 'λ = h / √(2 m E_k)  =  h / √(2 m q V)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sRows = [
    ['MOMENTUM p', 'Double momentum p  ⇒  wavelength λ **HALVES** (λ ∝ 1/p)', '#38BDF8'],
    ['VOLTAGE V', 'Quadruple voltage V (4×)  ⇒  p doubles  ⇒  λ **HALVES** (∝ 1/√V)', '#56D69B'],
    ['MASS m', 'Same E_k or V: heavier mass (p⁺ vs e⁻)  ⇒  **SHORTER λ** (∝ 1/√m)', '#F5B731'],
  ];
  sRows.forEach(([tag, desc, col], i) => {
    const y = -6 + i * 74;
    E('rect', { x: -322, y: y - 24, width: 644, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, voltG);
    T(voltG, -304, y + 10, tag, { size: 14.5, weight: 800, fill: col });
    T(voltG, -172, y + 10, desc, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  });

  // 3. SHOWPIECE 1: Animated Electron Diffraction Tube & Shrinking Rings ('diff1')
  const diffG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, diffG);
  T(diffG, 0, -186, 'E.2 [HL] ELECTRON DIFFRACTION (1927) — RINGS SHRINK!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Electron gun -> beam -> Graphite target -> diffracted cones
  E('rect', { x: -328, y: -148, width: 400, height: 254, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2.5 }, diffG);
  T(diffG, -128, -120, 'Davisson–Germer (Ni) · G. P. Thomson (metal films)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  // Gun
  E('rect', { x: -310, y: -40, width: 62, height: 42, rx: 6, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 2 }, diffG);
  T(diffG, -279, -14, 'e⁻ gun', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Beam
  E('line', { x1: -248, y1: -19, x2: -145, y2: -19, stroke: '#14B8A6', 'stroke-width': 4 }, diffG);
  // Thin polycrystalline graphite film
  E('rect', { x: -144, y: -74, width: 10, height: 110, rx: 2, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 1.5 }, diffG);
  T(diffG, -139, -84, 'Graphite', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // Live animated cone rays narrowing as V rises!
  const coneT1 = E('line', { x1: -134, y1: -19, x2: 52, y2: -86, stroke: '#4ADE80', 'stroke-width': 2.8 }, diffG);
  const coneB1 = E('line', { x1: -134, y1: -19, x2: 52, y2: 48, stroke: '#4ADE80', 'stroke-width': 2.8 }, diffG);
  const coneT2 = E('line', { x1: -134, y1: -19, x2: 52, y2: -118, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, diffG);
  const coneB2 = E('line', { x1: -134, y1: -19, x2: 52, y2: 80, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, diffG);
  // Live voltage gauge inside tube arena
  const vLbl = T(diffG, -128, 86, 'Accelerating Voltage V: 1.0 kV', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Phosphor Screen face view with live SHRINKING concentric rings!
  const scx = 205, scy = -20;
  E('circle', { cx: scx, cy: scy, r: 108, fill: '#020617', stroke: '#475569', 'stroke-width': 4 }, diffG);
  E('circle', { cx: scx, cy: scy, r: 7, fill: '#4ADE80' }, diffG);
  const ring1 = E('circle', { cx: scx, cy: scy, r: 52, fill: 'none', stroke: '#4ADE80', 'stroke-width': 5, opacity: 0.92 }, diffG);
  const ring2 = E('circle', { cx: scx, cy: scy, r: 88, fill: 'none', stroke: '#86efac', 'stroke-width': 3.5, opacity: 0.78 }, diffG);
  T(diffG, scx, 108, 'Phosphor Screen', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom causal chain strip
  E('rect', { x: -328, y: 126, width: 656, height: 78, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, diffG);
  T(diffG, 0, 158, 'Voltage V ↑   ⇒   Momentum p ↑   ⇒   Wavelength λ = h/√(2meV) ↓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diffG, 0, 188, '⇒   Diffraction angle sin θ ∝ λ/d ↓   ⇒   Concentric rings SHRINK!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Worked Example: 2500 V Electrons on Graphite + TEM ('ex3')
  const ex3G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, ex3G);
  T(ex3G, 0, -176, 'WORKED EXAMPLE — 2500 V ELECTRONS ON GRAPHITE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mRows = [
    ['1 · E_k = eV', 'E_k = 1.60×10⁻¹⁹ × 2500 = **4.00 × 10⁻¹⁶ J**', '#38BDF8'],
    ['2 · p = √2mE', 'p = √(2 × 9.11×10⁻³¹ × 4.00×10⁻¹⁶) = **2.70 × 10⁻²³ kg m s⁻¹**', '#A78BFA'],
    ['3 · λ = h/p', 'λ = 6.63×10⁻³⁴ / 2.70×10⁻²³ = **2.46×10⁻¹¹ m (0.0246 nm)**', '#56D69B'],
    ['4 · TEM LINK', 'Graphite gaps: 0.12 & 0.21 nm. **50–300 kV** TEMs resolve viruses!', '#FFE45C'],
  ];
  const mEls = mRows.map(([tag, txt, col], i) => {
    const r = G(ex3G), y = -114 + i * 82;
    E('rect', { x: -326, y: y - 28, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -308, y + 10, tag, { size: 14.5, weight: 800, fill: col });
    T(r, -182, y + 10, txt, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 5. Animated Single-Electron Double-Slit Wave-Particle Duality ('dual1')
  const dualG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, dualG);
  T(dualG, 0, -176, 'E.2 [HL] WAVE–PARTICLE DUALITY (ONE ELECTRON AT A TIME)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Detector screen rectangle showing accumulating discrete dots into 5 bright interference bands
  E('rect', { x: -315, y: -138, width: 630, height: 184, rx: 12, fill: '#020617', stroke: '#475569', 'stroke-width': 3 }, dualG);
  const rr = rng(42), dots = [];
  const bands = [-220, -110, 0, 110, 220];
  for (let i = 0; i < 85; i++) {
    const b = bands[Math.floor(rr() * bands.length)];
    // Concentrated Gaussian-like scatter around bright fringes
    const dx = (rr() + rr() - 1) * 28;
    const dy = -120 + rr() * 148;
    dots.push(E('circle', { cx: (b + dx).toFixed(1), cy: dy.toFixed(1), r: 3.8, fill: '#4ADE80', opacity: 0.9 }, dualG));
  }
  T(dualG, 0, 68, 'Single localized clicks (PARTICLE) build interference fringes (WAVE PROBABILITY)!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Dual summary boxes
  E('rect', { x: -315, y: 92, width: 304, height: 96, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dualG);
  T(dualG, -163, 126, 'WAVE BEHAVIOUR', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dualG, -163, 154, 'Propagation & interference', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dualG, -163, 174, '(double slits, electron rings)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 11, y: 92, width: 304, height: 96, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, dualG);
  T(dualG, 163, 126, 'PARTICLE BEHAVIOUR', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dualG, 163, 154, 'Localized energy/p exchange', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dualG, 163, 174, '(photoelectric, Compton, dots)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Never Use E = hc/lambda for Electrons Warning ('trap2')
  const trap2C = ibphyCard(d.fg,
    '**STOP! NEVER USE E = hc / λ FOR NON-RELATIVISTIC ELECTRONS OR PROTONS!**\n• **E = hc / λ** applies STRICTLY to **massless photons** moving at speed **c**\n• Non-relativistic particles with mass **m** use **λ = h / p = h / √(2mE_k)**\n• (Only ultra-relativistic **100 MeV** electrons with **v ≈ c** approach **E ≈ pc**!)',
    { w: 710, size: 22, tab: 'MASSIVE VS MASSLESS', tabCol: '#B91C1C', stroke: IBPHY.bad, boldFill: '#FFE45C' });

  // 7. SHOWPIECE 2: Animated Bohr Circular Standing Electron Wave ('stand1')
  const standG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, standG);
  T(standG, 0, -186, 'E.2 [HL] DE BROGLIE EXPLAINS BOHR — STANDING WAVES!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Allowed n = 4 closed standing wave around r=78 at (-165, -24)
  const w1x = -165, w1y = -24, R4 = 78;
  E('circle', { cx: w1x, cy: w1y, r: R4, fill: 'none', stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, standG);
  E('circle', { cx: w1x, cy: w1y, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 1.5 }, standG);
  const standWave = E('path', { d: '', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, standG);
  T(standG, w1x, 86, 'ALLOWED: n = 4 (2πr = 4λ)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(standG, w1x, 108, 'Closed circular standing wave!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Forbidden n = 3.5 destructive self-interference around r=70 at (+165, -24)
  const w2x = 165, w2y = -24, R35 = 70;
  E('circle', { cx: w2x, cy: w2y, r: R35, fill: 'none', stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, standG);
  E('circle', { cx: w2x, cy: w2y, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 1.5 }, standG);
  let forbD = '';
  for (let i = 0; i <= 110; i++) {
    const a = (i / 100) * TAU;
    const r = R35 + 14 * Math.sin(3.5 * a);
    forbD += (i ? 'L' : 'M') + (w2x + Math.cos(a) * r).toFixed(1) + ',' + (w2y + Math.sin(a) * r).toFixed(1);
  }
  const forbWave = E('path', { d: forbD, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, standG);
  T(standG, w2x, 86, 'FORBIDDEN: n = 3.5', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(standG, w2x, 108, 'Destructive self-cancellation!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom derivation strip
  E('rect', { x: -326, y: 128, width: 652, height: 76, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, standG);
  T(standG, 0, 160, '2π r = n λ = n (h / mv)   ⇒   m v r = n h / (2π)   (Bohr derived!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(standG, 0, 188, 'Hydrogen n = 1 (r₁ = 5.29 × 10⁻¹¹ m):  λ₁ = 2π r₁ = 0.332 nm', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('volt1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('diff1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ex3') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('dual1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('trap2') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('stand1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(debG, at('deb1') + 0.05, end('deb1') + 0.25, 780, 385);
  d.pop(voltG, at('volt1') + 0.05, end('volt1') + 0.25, 780, 385);
  d.pop(diffG, at('diff1') + 0.05, end('diff1') + 0.25, 780, 385);
  d.pop(ex3G, at('ex3') + 0.05, end('ex3') + 0.25, 780, 385);
  d.pop(dualG, at('dual1') + 0.05, end('dual1') + 0.25, 785, 380);
  d.pop(trap2C, at('trap2') + 0.05, end('trap2') + 0.25, 785, 380);
  d.pop(standG, at('stand1') + 0.05, end('stand1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Live shrinking diffraction rings as Voltage V increases from 1.0 kV -> 4.0 kV!
    if (t >= at('diff1') && t <= end('diff1') + 0.3) {
      const f = clamp((t - at('diff1') - 1.2) / Math.max(1.5, end('diff1') - at('diff1') - 1.8));
      const vKV = lerp(1.0, 4.0, ease(f));
      const scale = 1 / Math.sqrt(vKV); // lambda proportional to 1/sqrt(V)!
      setText(vLbl, `Accelerating Voltage V: ${vKV.toFixed(1)} kV  (λ × ${scale.toFixed(2)})`);
      attr(ring1, 'r', 52 * scale);
      attr(ring2, 'r', 88 * scale);
      attr(coneT1, 'y2', -19 - 67 * scale);
      attr(coneB1, 'y2', -19 + 67 * scale);
      attr(coneT2, 'y2', -19 - 99 * scale);
      attr(coneB2, 'y2', -19 + 99 * scale);
    }
    if (t >= at('ex3') && t <= end('ex3') + 0.3) {
      const f = clamp((t - at('ex3')) / Math.max(1.5, end('ex3') - at('ex3') - 0.4));
      mEls.forEach((el, i) => op(el, clamp((f * 4.4) - i * 0.85)));
    }
    // Single-electron dots accumulating into fringes
    if (t >= at('dual1') && t <= end('dual1') + 0.3) {
      const f = clamp((t - at('dual1') - 0.2) / Math.max(1.5, end('dual1') - at('dual1') - 0.8));
      const shown = Math.floor(f * dots.length);
      dots.forEach((el, i) => op(el, i <= shown ? 1 : 0));
    }
    // Pulsing allowed n=4 standing wave vs fading forbidden n=3.5 wave
    if (t >= at('stand1')) {
      const amp = 14 * Math.cos((t - at('stand1')) * 3.8);
      let dStr = '';
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * TAU;
        const r = R4 + amp * Math.sin(4 * a);
        dStr += (i ? 'L' : 'M') + (w1x + Math.cos(a) * r).toFixed(1) + ',' + (w1y + Math.sin(a) * r).toFixed(1);
      }
      attr(standWave, 'd', dStr + 'Z');
      op(forbWave, 0.35 + 0.55 * wave(t, 1.1));
    }
  };
});
