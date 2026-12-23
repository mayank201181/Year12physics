/* Scene 5: C.5 Doppler Effect (SL Core & HL Quantitative Equations).
   SHOWPIECE Animated Moving-Source Non-Concentric Wavefronts ('wf1'), SL Core EM Redshift
   Spectrum ('em1'), Galaxy H-α Worked Example ('galEx'), HL Sound Doppler Equations Table ('hlEq'),
   HL Sound Asymmetry Showdown 658.1 Hz vs 652.9 Hz ('asym1'), HL Ambulance & Speedboat Worked
   Examples ('ambEx'), and HL Reflected Double Doppler & Sonic Boom ('dbl1'). */
scene('doppler', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. SHOWPIECE: Animated Moving-Source Wavefronts vs Moving Observer ('wf1')
  const wfG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, wfG);
  T(wfG, 0, -184, 'DOPPLER WAVEFRONTS: MOVING SOURCE (u_s →)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wavefront chamber box (x=-320..320, y=-146..102)
  E('rect', { x: -320, y: -146, width: 640, height: 248, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, wfG);
  // Clip circles inside chamber
  const clipId = 'dopClipEp6';
  const cp = E('clipPath', { id: clipId }, defs());
  E('rect', { x: -318, y: -144, width: 636, height: 244, rx: 12 }, cp);
  const wLayer = G(wfG, { 'clip-path': `url(#${clipId})` });

  // 6 animated expanding non-concentric wavefront rings
  const rings = [];
  for (let i = 0; i < 6; i++) {
    rings.push(E('circle', { cx: 0, cy: -22, r: 10, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3 }, wLayer));
  }
  // Moving source dot + arrow at (92, -22)
  E('circle', { cx: 92, cy: -22, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, wfG);
  E('line', { x1: 104, y1: -22, x2: 148, y2: -22, stroke: '#EF4444', 'stroke-width': 4 }, wfG);
  E('polygon', { points: '156,-22 142,-29 142,-15', fill: '#EF4444' }, wfG);
  T(wfG, 130, -36, 'u_s', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Observer A (behind) & Observer B (ahead)
  E('circle', { cx: -288, cy: -22, r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, wfG);
  T(wfG, -278, 14, 'Obs A (behind)', { size: 15, weight: 800, fill: '#FF6B6B' });
  T(wfG, -278, 38, 'Stretched λ\' > λ', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  T(wfG, -278, 60, 'Lower f\' (receding)', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });

  E('circle', { cx: 288, cy: -22, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, wfG);
  T(wfG, 298, 14, 'Obs B (ahead)', { size: 15, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(wfG, 298, 38, 'Compressed λ\' < λ', { size: 15.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(wfG, 298, 60, 'Higher f\' (approaching)', { size: 14.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  // Bottom contrast banner
  E('rect', { x: -320, y: 120, width: 640, height: 84, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, wfG);
  T(wfG, 0, 152, 'Moving SOURCE changes BOTH wavelength λ\' and frequency f\' (air speed v fixed)', { size: 15.2, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wfG, 0, 182, 'Moving OBSERVER leaves medium λ UNCHANGED — sweeps crests at v ± u_o!', { size: 15.2, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. SL Core: EM Doppler & Animated Redshift Spectrum ('em1')
  const emG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, emG);
  T(emG, 0, -180, 'SL CORE — EM DOPPLER SHIFT (v ≪ c):  Δf/f ≈ Δλ/λ ≈ v/c', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Visible spectrum linearGradient
  const specId = 'ep6VisSpec';
  const spGrad = E('linearGradient', { id: specId, x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, defs());
  [['0%', '#8B5CF6'], ['28%', '#3B82F6'], ['52%', '#22C55E'], ['76%', '#EAB308'], ['100%', '#EF4444']].forEach(([off, col]) => {
    E('stop', { offset: off, 'stop-color': col }, spGrad);
  });

  T(emG, -300, -130, 'Violet (400 nm)', { size: 15.5, weight: 800, fill: '#A78BFA' });
  T(emG, 300, -130, 'Red (700 nm)', { size: 15.5, weight: 800, anchor: 'end', fill: '#FF6B6B' });

  // Lab rest spectrum
  T(emG, -300, -96, 'Lab (at rest):', { size: 16.5, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -300, y: -86, width: 600, height: 52, rx: 8, fill: `url(#${specId})`, stroke: '#CBD5E1', 'stroke-width': 2 }, emG);
  const baseLines = [-190, -50, 120], shiftBy = [46, 53, 62];
  baseLines.forEach(lx => E('line', { x1: lx, y1: -86, x2: lx, y2: -34, stroke: '#0A1424', 'stroke-width': 6 }, emG));

  // Receding galaxy spectrum
  T(emG, -300, 18, 'Receding galaxy (shifted right → REDSHIFT +Δλ):', { size: 16.5, weight: 800, fill: '#FF6B6B' });
  E('rect', { x: -300, y: 28, width: 600, height: 52, rx: 8, fill: `url(#${specId})`, stroke: '#FF6B6B', 'stroke-width': 2.5 }, emG);
  const shiftLines = baseLines.map(lx => E('line', { x1: lx, y1: 28, x2: lx, y2: 80, stroke: '#0A1424', 'stroke-width': 6 }, emG));

  // Shift indicator arrows
  const shArr = G(emG);
  baseLines.forEach((lx, i) => {
    const w = shiftBy[i];
    E('line', { x1: lx, y1: -10, x2: lx + w - 6, y2: -10, stroke: '#FFE45C', 'stroke-width': 3.5 }, shArr);
    E('polygon', { points: `${lx + w},-10 ${lx + w - 12},-16 ${lx + w - 12},-4`, fill: '#FFE45C' }, shArr);
  });
  T(emG, 0, -22, '+Δλ (Red = Receding)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -320, y: 106, width: 640, height: 90, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2 }, emG);
  T(emG, 0, 140, 'Receding → longer λ (REDSHIFT: key evidence for expanding Universe!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(emG, 0, 174, 'Approaching → shorter λ (BLUESHIFT) · Light has NO medium → only relative v!', { size: 15.2, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 3. SL Worked Example: Galactic Recession ('galEx')
  const galSteps = ibphySteps(d.fg, '[SL] WORKED EXAMPLE — GALACTIC H-α REDSHIFT', [
    ['DIRECTION', 'λ\' = 669.4 nm > λ₀ = 656.3 nm → **REDSHIFT (receding)**'],
    ['SHIFT Δλ', 'Δλ = 669.4 − 656.3 = **13.1 nm**'],
    ['SPEED v', 'v = (13.1/656.3) × 3.00 × 10⁸ = **5.99 × 10⁶ m s⁻¹**'],
    ['CHECK v≪c', 'v / c ≈ 0.020 (2% of c) → non-relativistic formula valid!'],
  ], { w: 720, stroke: IBPHY.violet });

  // 4. HL Sound Doppler Equations ('hlEq')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, hlG);
  T(hlG, 0, -176, '[HL] QUANTITATIVE SOUND DOPPLER EQUATIONS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -325, y: -136, width: 312, height: 222, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 3 }, hlG);
  T(hlG, -169, -96, 'MOVING SOURCE (u_s)', { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(hlG, -169, -50, 'f\' = f · v / (v ∓ u_s)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hlG, -169, -8, 'Approaching:  v − u_s  (f\' ↑)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hlG, -169, 26, 'Receding:  v + u_s  (f\' ↓)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(hlG, -169, 64, 'λ\' in air CHANGES: (v ∓ u_s)/f', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: 13, y: -136, width: 312, height: 222, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, hlG);
  T(hlG, 169, -96, 'MOVING OBSERVER (u_o)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hlG, 169, -50, 'f\' = f · (v ± u_o) / v', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hlG, 169, -8, 'Approaching:  v + u_o  (f\' ↑)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hlG, 169, 26, 'Receding:  v − u_o  (f\' ↓)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(hlG, 169, 64, 'λ in air UNCHANGED: v / f', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -325, y: 108, width: 650, height: 84, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, hlG);
  T(hlG, 0, 142, 'TOP = OBSERVER (O on top)  ·  BOTTOM = SOURCE (S underneath)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hlG, 0, 174, 'Never memorise ± blindly: Approach ALWAYS makes fraction > 1 (f\' > f)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. HL Sound Asymmetry Showdown ('asym1')
  const cAsym = ibphyCompare(d.fg,
    { title: '[HL] MOVING SIREN (30 m s⁻¹)', col: '#F06A8A', body: '• **f = 600 Hz**, **v = 340 m s⁻¹**\n• Compresses **λ\'** in air\n• **f\' = 600 × 340 / (340 − 30)**\n• **= 658.1 Hz** (HIGHER!)' },
    { title: '[HL] MOVING YOU (30 m s⁻¹)', col: '#38BDF8', body: '• Parked siren, same **30 m s⁻¹**!\n• Air **λ** stays UNCHANGED\n• **f\' = 600 × (340 + 30) / 340**\n• **= 652.9 Hz** (DIFFERENT!)' },
    { w: 720 });

  // 6. HL Ambulance & Speedboat Worked Examples ('ambEx')
  const ambSteps = ibphySteps(d.fg, '[HL] WORKED EXAMPLES — AMBULANCE & SPEEDBOAT', [
    ['APPROACH', 'u_s = 20 m s⁻¹, 680 Hz: 680 × 340/320 = **722.5 ≈ 723 Hz**'],
    ['RECEDING', 'Source receding (+u_s): 680 × 340/360 = **642.2 ≈ 642 Hz**'],
    ['OBSERVER', 'Boat approaches 400 Hz horn at 17 m s⁻¹ (top +u_o):'],
    ['RESULT', '400 × (340 + 17)/340 = 400 × 1.05 = **420 Hz** (λ fixed!)'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 7. HL Reflected Double Doppler & Sonic Boom ('dbl1')
  const cDbl = ibphyCompare(d.fg,
    { title: '[HL] DOUBLE DOPPLER (ECHO)', col: '#56D69B', body: '• Police radar & medical **blood-flow ultrasound**\n• Target acts as moving **observer** then moving **source**!\n• **f\'\' = f (v+u)/(v−u)** → **Δf/f ≈ 2u/v** (or **2v/c**)' },
    { title: '[HL] SONIC BOOM (u_s = v)', col: '#FF6B6B', body: '• Jet flies at exact speed of sound (**u_s = v**)\n• Denominator **v − u_s → 0**\n• Wavefronts pile up at nose into a **shock wave**!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('em1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('galEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hlEq') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('asym1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('ambEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dbl1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(wfG, at('wf1') + 0.05, end('wf1') + 0.25, 780, 380);
  d.pop(emG, at('em1') + 0.05, end('em1') + 0.25, 780, 380);
  d.pop(galSteps, at('galEx') + 0.05, end('galEx') + 0.25, 780, 380);
  d.pop(hlG, at('hlEq') + 0.05, end('hlEq') + 0.25, 785, 380);
  d.pop(cAsym, at('asym1') + 0.05, end('asym1') + 0.2, 780, 380);
  d.pop(ambSteps, at('ambEx') + 0.05, end('ambEx') + 0.25, 780, 380);
  d.pop(cDbl, at('dbl1') + 0.05, end('dbl1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // Expanding non-concentric Doppler circles emitted from moving source at (92, -22)
    if (t >= at('wf1') && t <= end('wf1') + 0.3) {
      const ph = ((t - at('wf1')) * 0.45) % 1;
      rings.forEach((c, i) => {
        const age = (i + ph) / 6; // 0 (newest at source) -> 1 (oldest shifted left)
        const cx = 92 - age * 195;
        const r = 10 + age * 290;
        attr(c, 'cx', cx); attr(c, 'r', r);
        op(c, Math.min(1, age * 6, (1 - age) * 2.5));
      });
    }
    // Redshift absorption lines sliding smoothly right
    if (t >= at('em1') && t <= end('em1') + 0.3) {
      const p = P(t, at('em1') + 0.6, 1.4, easeOut);
      shiftLines.forEach((ln, i) => {
        const x = baseLines[i] + shiftBy[i] * p;
        attr(ln, 'x1', x); attr(ln, 'x2', x);
      });
      op(shArr, P(t, at('em1') + 1.2, 0.5, linear));
    }
    if (t >= at('galEx') && t <= end('galEx') + 0.3) {
      const f = clamp((t - at('galEx')) / Math.max(2, end('galEx') - at('galEx')));
      galSteps.step(1 + f * 4);
    }
    if (t >= at('ambEx') && t <= end('ambEx') + 0.3) {
      const f = clamp((t - at('ambEx')) / Math.max(2, end('ambEx') - at('ambEx')));
      ambSteps.step(1 + f * 4);
    }
  };
});
