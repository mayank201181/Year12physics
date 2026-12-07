/* Scene 5: E.2 [HL] Compton Scattering & Photon Momentum.
   1923 Graphite X-ray Experiment vs Classical Prediction ('comp1'),
   SHOWPIECE Animated Compton Photon-Electron Billiard Collision ('bill1'),
   Compton Shift Equation & 2.43 pm Constant ('eq1'),
   Animated Scattering Angle Sweep 0 / 90 / 180 deg ('ang1'),
   Worked Example 0.0500 nm at 60 deg -> 0.0512 nm ('ex2'),
   and Visible vs X-ray Fractional Shift, Medical Radiology & Free-Electron Rule ('med1'). */
scene('compton', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Classical Wave Prediction vs 1923 Compton Observation ('comp1')
  const compC = ibphyCompare(d.fg,
    { title: 'CLASSICAL EM WAVE (1923)', body: '• Oscillating E-field shakes electron at **same frequency f**\n• Re-radiated X-ray MUST have **same wavelength**: **Δλ = 0**', col: IBPHY.bad },
    { title: 'COMPTON OBSERVATION', body: '• X-rays off graphite emerge at a **LONGER wavelength** (**λ_f > λ_i**)\n• Wavelength shift **Δλ > 0** grows smoothly with angle **θ**!', col: IBPHY.good },
    { w: 710 });

  // 2. SHOWPIECE: Animated Compton Photon-Electron Billiard Collision ('bill1')
  const billG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, billG);
  T(billG, 0, -186, 'E.2 [HL] COMPTON BILLIARD COLLISION — p = E/c = h/λ', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Arena
  E('rect', { x: -328, y: -152, width: 656, height: 274, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2.5 }, billG);
  // Horizontal reference dashed line through impact point (-20, -10)
  E('line', { x1: -308, y1: -10, x2: 300, y2: -10, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, billG);

  // Incident short-wavelength blue photon wave (static track + moving packet)
  T(billG, -188, -46, 'Incident X-ray photon', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(billG, -188, -26, 'short λ_i · p_i = h / λ_i', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const incWave = G(billG);
  let w1 = 'M-64,0';
  for (let i = 1; i <= 16; i++) w1 += ` L${(-64 + i * 4).toFixed(1)},${(Math.sin(i * 1.45) * 10).toFixed(1)}`;
  E('path', { d: w1, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, incWave);
  E('polygon', { points: '10,0 -2,-6 -2,6', fill: '#38BDF8' }, incWave);

  // Target electron at (-20, -10) that recoils downward-right after impact
  const recElec = G(billG);
  E('circle', { r: 12, fill: ball('#14B8A6', '#0F766E'), stroke: '#FFFFFF', 'stroke-width': 2 }, recElec);
  T(recElec, 0, 4, 'e⁻', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Recoil guide track
  E('line', { x1: -10, y1: -2, x2: 190, y2: 92, stroke: '#14B8A6', 'stroke-width': 2.5, 'stroke-dasharray': '5 5', opacity: 0.6 }, billG);
  T(billG, 188, 108, 'Recoil electron (takes E & p)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Scattered longer-wavelength red photon flying upward-right at angle theta
  E('line', { x1: -10, y1: -16, x2: 245, y2: -124, stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '5 5', opacity: 0.6 }, billG);
  const scatWave = G(billG);
  let w2 = 'M-64,0';
  for (let i = 1; i <= 16; i++) w2 += ` L${(-64 + i * 5.2).toFixed(1)},${(Math.sin(i * 0.92) * 11).toFixed(1)}`;
  E('path', { d: w2, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, scatWave);
  E('polygon', { points: '28,0 16,-6 16,6', fill: '#FF6B6B' }, scatWave);
  T(billG, 162, -130, 'Scattered photon: LONGER λ_f > λ_i', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Angle arc theta
  E('path', { d: 'M 48 -10 A 68 68 0 0 0 42 -36', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, billG);
  T(billG, 62, -20, 'θ', { size: 18, weight: 800, fill: '#FFE45C' });

  // Impact flash ring
  const hitRing = E('circle', { cx: -20, cy: -10, r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, billG);

  // Bottom momentum lock
  E('rect', { x: -328, y: 138, width: 656, height: 68, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, billG);
  T(billG, 0, 168, 'Conserving relativistic energy AND momentum proves massless photons carry', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(billG, 0, 195, 'LINEAR MOMENTUM:   p = E / c = h / λ', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Compton Shift Equation Card ('eq1')
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -166, 'E.2 [HL] THE COMPTON SHIFT EQUATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -124, width: 640, height: 92, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, eqG);
  T(eqG, 0, -68, 'Δλ = λ_f − λ_i = (h / m_e c) (1 − cos θ)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -320, y: -12, width: 640, height: 92, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, eqG);
  T(eqG, 0, 22, 'Compton wavelength of the electron:', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqG, 0, 58, 'h / (m_e c) ≈ 2.43 × 10⁻¹² m  =  2.43 pm  =  0.00243 nm', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -320, y: 100, width: 640, height: 82, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, eqG);
  T(eqG, 0, 134, 'KEY RULE: Δλ is ALWAYS POSITIVE (λ_f ≥ λ_i)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(eqG, 0, 164, 'Depends ONLY on scattering angle θ — NEVER on incident λ_i!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Scattering Angle Sweep 0 / 90 / 180 ('ang1')
  const angG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, angG);
  T(angG, 0, -172, 'SWEEPING SCATTERING ANGLE θ — THREE BENCHMARKS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const benchmarks = [
    ['θ = 0°', 'Straight through', 'cos 0° = +1', '1 − cos θ = 0', 'Δλ = 0', '#38BDF8', -216],
    ['θ = 90°', 'Right angle', 'cos 90° = 0', '1 − cos θ = 1', 'Δλ = 2.43 pm', '#56D69B', 0],
    ['θ = 180°', 'Head-on bounce', 'cos 180° = −1', '1 − cos θ = 2', 'MAX: 4.85 pm', '#FF6B6B', 216],
  ];
  const angCards = benchmarks.map(([deg, sub, cStr, fStr, res, col, cx]) => {
    const g = G(angG);
    E('rect', { x: cx - 100, y: -124, width: 200, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, cx, -86, deg, { size: 26, weight: 800, anchor: 'middle', fill: col });
    T(g, cx, -56, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: cx - 76, y1: -38, x2: cx + 76, y2: -38, stroke: '#475569', 'stroke-width': 2 }, g);
    T(g, cx, -8, cStr, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(g, cx, 24, fStr, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('rect', { x: cx - 84, y: 56, width: 168, height: 52, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, g);
    T(g, cx, 89, res, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    return g;
  });

  E('rect', { x: -316, y: 148, width: 632, height: 48, rx: 10, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, angG);
  T(angG, 0, 179, 'At θ = 180°, photon transfers MAX energy → electron gains MAX recoil E_k!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Worked Example: 0.0500 nm X-ray at 60 deg ('ex2')
  const ex2G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, ex2G);
  T(ex2G, 0, -172, 'WORKED EXAMPLE — 0.0500 nm X-RAY AT θ = 60°', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const c2Rows = [
    ['1 · CONSTANT', 'h / (m_e c) = **2.43 × 10⁻¹² m = 0.00243 nm**', '#38BDF8'],
    ['2 · DEGREES!', 'cos 60° = **0.500**  (check calculator is in DEGREES!)', '#FF6B6B'],
    ['3 · SHIFT Δλ', 'Δλ = 0.00243 × (1 − 0.500) = **0.00122 nm**', '#56D69B'],
    ['4 · ADD TO λ_i', 'λ_f = 0.0500 + 0.00122 = **0.0512 nm**  (λ_f > λ_i ✓)', '#FFE45C'],
  ];
  const c2Els = c2Rows.map(([tag, txt, col], i) => {
    const r = G(ex2G), y = -110 + i * 80;
    E('rect', { x: -322, y: y - 28, width: 644, height: 62, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -304, y + 9, tag, { size: 15.5, weight: 800, fill: col });
    T(r, -158, y + 9, txt, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 6. Visible vs X-ray Fractional Shift, Radiology & Free-Electron Insight ('med1')
  const medC = ibphyCard(d.fg,
    '**WHY X-RAYS & RADIOLOGY?**\n• Visible light (~500 nm): fractional shift **Δλ/λ_i ~ 10⁻⁵** (negligible)\n• X-rays (~0.05 nm): shifts by **several percent** — medical radiology uses **anti-scatter grids** to remove Compton haze!\n**FREE-ELECTRON RULE:** A completely free electron can only **scatter**, never fully absorb a photon (energy & momentum need a lattice!).',
    { w: 710, size: 21, tab: 'REAL WORLD & INSIGHT', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('bill1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('eq1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ang1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('ex2') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('med1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(compC, at('comp1') + 0.05, end('comp1') + 0.25, 780, 385);
  d.pop(billG, at('bill1') + 0.05, end('bill1') + 0.25, 780, 385);
  d.pop(eqG, at('eq1') + 0.05, end('eq1') + 0.25, 780, 385);
  d.pop(angG, at('ang1') + 0.05, end('ang1') + 0.25, 785, 380);
  d.pop(ex2G, at('ex2') + 0.05, end('ex2') + 0.25, 780, 385);
  d.pop(medC, at('med1') + 0.05, end('med1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Looping Compton billiard collision animation
    if (t >= at('bill1') && t <= end('bill1') + 0.3) {
      const f = ((t - at('bill1')) * 0.45) % 1;
      if (f < 0.45) {
        const u = f / 0.45;
        op(incWave, 1); op(scatWave, 0); op(hitRing, 0);
        tr(incWave, lerp(-270, -34, u), -10);
        tr(recElec, -20, -10);
      } else {
        const u = (f - 0.45) / 0.55;
        op(incWave, 0); op(scatWave, 1);
        op(hitRing, Math.max(0, 1 - u * 4));
        tr(hitRing, -20, -10, 0.7 + u * 2.5);
        tr(scatWave, lerp(16, 224, u), lerp(-26, -114, u), 1, -23);
        tr(recElec, lerp(-20, 178, u), lerp(-10, 86, u));
      }
    }
    if (t >= at('ang1') && t <= end('ang1') + 0.3) {
      const f = clamp((t - at('ang1')) / Math.max(1.5, end('ang1') - at('ang1') - 0.4));
      angCards.forEach((el, i) => op(el, clamp((f * 3.5) - i * 0.85)));
    }
    if (t >= at('ex2') && t <= end('ex2') + 0.3) {
      const f = clamp((t - at('ex2')) / Math.max(1.5, end('ex2') - at('ex2') - 0.4));
      c2Els.forEach((el, i) => op(el, clamp((f * 4.4) - i * 0.85)));
    }
  };
});
