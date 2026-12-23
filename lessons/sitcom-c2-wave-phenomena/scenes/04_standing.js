/* Scene 4: C.4 Standing Waves on Strings & Pipes, Damping & Resonance.
   Formation 4-criteria & Progressive vs Standing ('form1'), Animated 2-Loop Phase/Spacing Wave
   ('space1'), SHOWPIECE 1 Live Oscillating String & Pipe Harmonics Comparator ('pipes1'),
   Organ Pipe Worked Example ('pipeEx'), Mystery Pipe Detective ('mystEx'), Three Damping Regimes
   ('damp1'), SHOWPIECE 2 Animated Forced Resonance & Damping Curves ('res1'), and Taipei 101 + End
   Correction ('tmd1'). */
scene('standing', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Formation & Progressive vs Standing ('form1')
  const cForm = ibphyCompare(d.fg,
    { title: '4 FORMATION CRITERIA', col: '#38BDF8', body: 'Two **progressive waves** with:\n1. Equal **frequency f**\n2. Equal **wavelength λ**\n3. Equal **amplitude A**\n4. **Opposite directions** superposing!' },
    { title: 'STANDING VS PROGRESSIVE', col: '#56D69B', body: '• **ZERO net energy transfer** along wave\n• Amplitude: **0** at **nodes (N)**, max at **antinodes (A)**\n• Progressive: constant **A**, transfers energy' },
    { w: 720 });

  // 2. Animated 2-Loop Standing Wave: Phase & Spacing ('space1')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, spG);
  T(spG, 0, -180, 'STANDING WAVE PHASE & SPACINGS (N–N = λ/2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Equilibrium line & oscillating 2-loop wave (x=-270..270, centre y=-36)
  E('line', { x1: -270, y1: -36, x2: 270, y2: -36, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, spG);
  // Dashed envelope
  E('path', { d: 'M-270,-36 Q-135,-132 0,-36 Q135,60 270,-36', fill: 'none', stroke: 'rgba(56,189,248,0.35)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, spG);
  E('path', { d: 'M-270,-36 Q-135,60 0,-36 Q135,-132 270,-36', fill: 'none', stroke: 'rgba(56,189,248,0.35)', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, spG);
  const spWave = E('path', { fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, spG);

  // Nodes (red) & Antinodes (teal)
  [-270, 0, 270].forEach(nx => {
    E('circle', { cx: nx, cy: -36, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, spG);
    T(spG, nx, -12, 'N', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  });
  T(spG, -135, -104, 'A (in phase: 0 rad)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spG, 135, -104, 'A (antiphase: π rad)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCD34D' });

  // Spacing brackets
  E('line', { x1: -270, y1: 58, x2: 0, y2: 58, stroke: '#FFE45C', 'stroke-width': 3 }, spG);
  T(spG, -135, 82, 'N – N = λ / 2  (NOT λ!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: 0, y1: 58, x2: 135, y2: 58, stroke: '#56D69B', 'stroke-width': 3 }, spG);
  T(spG, 68, 82, 'N – A = λ / 4', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom string speed & phase summary
  E('rect', { x: -325, y: 112, width: 650, height: 86, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, spG);
  T(spG, 0, 146, 'Points between adjacent nodes: IN PHASE (0 rad) · Across a node: ANTIPHASE (π)', { size: 15.2, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(spG, 0, 178, 'Stretched string wave speed:  v = √(T / μ)  — tighter string raises EVERY harmonic!', { size: 15.2, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. SHOWPIECE 1: Live Animated Harmonics on Strings & Pipes ('pipes1')
  const hpG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, hpG);
  T(hpG, 0, -184, 'HARMONICS ON STRINGS & AIR PIPES (LENGTH L)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top row: Fixed string / Open-open pipe (ALL harmonics: λ_n = 2L/n)
  E('rect', { x: -328, y: -152, width: 656, height: 128, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hpG);
  T(hpG, -310, -124, 'Fixed String (N–N) & Open–Open Pipe (A–A, flute): ALL harmonics (1, 2, 3…)', { size: 16.5, weight: 800, fill: '#38BDF8' });
  // n=1 and n=2 live string loops
  const st1 = E('path', { fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, hpG);
  const st2 = E('path', { fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, hpG);
  [-300, -120, -40, 140].forEach(x => E('circle', { cx: x, cy: -72, r: 5, fill: '#EF4444' }, hpG));
  E('circle', { cx: 50, cy: -72, r: 5, fill: '#EF4444' }, hpG);
  T(hpG, -210, -34, 'n=1: λ₁ = 2L, f₁', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(hpG, 50, -34, 'n=2: λ₂ = L, 2f₁', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hpG, 240, -68, 'f_n = n v / (2L)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Middle row: Open-closed pipe (ODD harmonics ONLY: λ = 4L/(2k-1))
  E('rect', { x: -328, y: -10, width: 656, height: 146, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, hpG);
  T(hpG, -310, 18, 'Open–Closed Pipe (N–A, clarinet): ODD HARMONICS ONLY (1, 3, 5…)!', { size: 16.5, weight: 800, fill: '#F06A8A' });
  // Pipe 1 (1st harmonic, closed left x=-300, open right x=-120)
  E('path', { d: 'M-120,40 L-300,40 L-300,96 L-120,96', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, hpG);
  const oc1 = E('path', { fill: 'none', stroke: '#A78BFA', 'stroke-width': 4 }, hpG);
  E('circle', { cx: -300, cy: 68, r: 5, fill: '#EF4444' }, hpG);
  T(hpG, -210, 122, '1st: λ₁ = 4L, f₁', { size: 15.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  // Pipe 2 (3rd harmonic, closed left x=-40, open right x=140)
  E('path', { d: 'M140,40 L-40,40 L-40,96 L140,96', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3 }, hpG);
  const oc3 = E('path', { fill: 'none', stroke: '#F5B731', 'stroke-width': 4 }, hpG);
  E('circle', { cx: -40, cy: 68, r: 5, fill: '#EF4444' }, hpG);
  E('circle', { cx: 80, cy: 68, r: 5, fill: '#EF4444' }, hpG);
  T(hpG, 50, 122, '3rd: λ₃ = 4L/3, 3f₁', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hpG, 240, 74, 'f = (2k−1)v/(4L)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom bottle octave jump & pressure note
  E('rect', { x: -328, y: 150, width: 656, height: 56, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, hpG);
  T(hpG, 0, 183, 'Closed end = disp. NODE / press. ANTINODE · Open both ends → λ halves (octave up!)', { size: 14.8, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Worked Example: Organ Pipe ('pipeEx')
  const cPipeEx = ibphyCompare(d.fg,
    { title: 'OPEN–CLOSED (L = 0.85 m)', col: '#A78BFA', body: '• **v = 340 m s⁻¹**\n• **λ₁ = 4L = 3.40 m**\n• **f₁ = 340 / 3.40 = 100 Hz**\n• Next mode = **3rd**: **3f₁ = 300 Hz** (NOT 200!)' },
    { title: 'OPEN–OPEN (L = 0.85 m)', col: '#38BDF8', body: '• **v = 340 m s⁻¹**\n• **λ₁ = 2L = 1.70 m**\n• **f₁ = 340 / 1.70 = 200 Hz**\n• Next mode = **2nd**: **2f₁ = 400 Hz**' },
    { w: 720 });

  // 5. Worked Example: Mystery Pipe ('mystEx')
  const mystSteps = ibphySteps(d.fg, 'MYSTERY PIPE — CONSECUTIVE 420 Hz & 700 Hz', [
    ['RATIO', '420 / 700 = **3 / 5** → consecutive **ODD** integers!'],
    ['PIPE TYPE', 'Odd-only harmonics prove the pipe is **OPEN–CLOSED**'],
    ['FIND f₁', 'Spacing Δf = 2f₁ = 700 − 420 = 280 Hz → **f₁ = 140 Hz**'],
    ['FIND L', 'L = v / (4f₁) = 340 / (4 × 140) = **0.607 m**'],
  ], { w: 720, stroke: IBPHY.gold });

  // 6. Three Damping Regimes ('damp1')
  const dampG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, dampG);
  T(dampG, 0, -174, 'THREE DAMPING REGIMES (RESISTIVE ENERGY LOSS)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (x=-300..300, equilibrium y=40)
  E('line', { x1: -300, y1: 40, x2: 300, y2: 40, stroke: '#94A3B8', 'stroke-width': 2.2 }, dampG);
  E('line', { x1: -300, y1: -135, x2: -300, y2: 118, stroke: '#94A3B8', 'stroke-width': 2.2 }, dampG);
  T(dampG, 308, 46, 't', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(dampG, -310, -124, 'x', { size: 17, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Light damping curve (exponentially decaying oscillations)
  const lPts = [], cPts = [], hPts = [];
  for (let i = 0; i <= 120; i++) {
    const f = i / 120, x = -300 + f * 580;
    lPts.push([x, 40 - 150 * Math.exp(-2.8 * f) * Math.cos(f * 26)]);
    cPts.push([x, 40 - 150 * Math.exp(-8.5 * f) * (1 + 5 * f)]);
    hPts.push([x, 40 - 150 * Math.exp(-2.0 * f)]);
  }
  E('path', { d: 'M' + lPts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L'), fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, dampG);
  E('path', { d: 'M' + cPts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L'), fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5 }, dampG);
  E('path', { d: 'M' + hPts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L'), fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, dampG);

  T(dampG, 180, -108, 'Light (underdamped): decays over many swings', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(dampG, 290, -76, 'Critical: FASTEST return, NO overshoot (car shocks!)', { size: 16.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(dampG, 290, -44, 'Heavy (overdamped): creeps slowly, no swing', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });

  E('rect', { x: -322, y: 132, width: 644, height: 60, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, dampG);
  T(dampG, 0, 167, 'Critical damping = shortest time to equilibrium without oscillating (car shocks & meters)!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. SHOWPIECE 2: Animated Resonance Amplitude Curve ('res1')
  const resG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, resG);
  T(resG, 0, -180, 'FORCED RESONANCE (f_d = f₀) & EFFECT OF DAMPING', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (origin -280, 108; x to 285; y to -135)
  E('line', { x1: -280, y1: 108, x2: 295, y2: 108, stroke: '#94A3B8', 'stroke-width': 2.5 }, resG);
  E('line', { x1: -280, y1: 108, x2: -280, y2: -140, stroke: '#94A3B8', 'stroke-width': 2.5 }, resG);
  T(resG, 0, 146, 'Driving frequency  f_d', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(resG, -296, -128, 'A', { size: 19, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Dashed f0 line at x=0
  E('line', { x1: 0, y1: -136, x2: 0, y2: 108, stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, resG);
  T(resG, 0, 128, 'f₀', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Three resonance curves: Light (sharp tall near f0), Moderate (lower, broader, shifted left), Heavy (flat, further left)
  const rLight = E('path', { d: 'M-280,68 C-120,62 -46,20 -8,-122 C28,20 110,82 280,100', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, resG);
  const rMod = E('path', { d: 'M-280,68 C-130,66 -62,30 -22,-32 C20,30 110,84 280,102', fill: 'none', stroke: '#F5B731', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, resG);
  const rHeavy = E('path', { d: 'M-280,68 C-190,67 -110,48 -54,48 C20,48 120,88 280,104', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, resG);

  T(resG, 18, -112, 'Light damping (tall, sharp at f₀)', { size: 16, weight: 800, fill: '#38BDF8' });
  T(resG, 30, -34, 'Moderate (lower, broader, left-shifted)', { size: 15.5, weight: 800, fill: '#FFE45C' });
  T(resG, 108, 36, 'Heavy (flat, shifted < f₀)', { size: 15.5, weight: 800, fill: '#56D69B' });

  E('rect', { x: -325, y: 160, width: 650, height: 48, rx: 12, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2 }, resG);
  T(resG, 0, 189, 'Heavier damping: LOWERS peak · BROADENS curve · SHIFTS peak slightly below f₀!', { size: 15.2, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 8. Real-World Taipei 101 & End Correction ('tmd1')
  const cTmd = ibphyCompare(d.fg,
    { title: 'TAIPEI 101 MASS DAMPER', col: '#F5B731', body: '• Giant damped pendulum tuned to skyscraper swaying **f₀**\n• Absorbs resonant **wind & seismic** energy\n• Keeps structural sway safe!' },
    { title: 'REAL PIPE END CORRECTION', col: '#38BDF8', body: '• Air slightly beyond open rim oscillates too\n• Effective length **L_eff = L + e** (or **L + 2e** open–open)\n• Slightly **lowers** real resonant pitch!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('space1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pipes1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pipeEx') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mystEx') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('damp1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('res1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('tmd1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cForm, at('form1') + 0.05, end('form1') + 0.2, 780, 380);
  d.pop(spG, at('space1') + 0.05, end('space1') + 0.25, 780, 380);
  d.pop(hpG, at('pipes1') + 0.05, end('pipes1') + 0.25, 780, 380);
  d.pop(cPipeEx, at('pipeEx') + 0.05, end('pipeEx') + 0.2, 780, 380);
  d.pop(mystSteps, at('mystEx') + 0.05, end('mystEx') + 0.25, 780, 380);
  d.pop(dampG, at('damp1') + 0.05, end('damp1') + 0.25, 780, 380);
  d.pop(resG, at('res1') + 0.05, end('res1') + 0.25, 780, 380);
  d.pop(cTmd, at('tmd1') + 0.05, end('tmd1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    // Live 2-loop standing wave
    if (t >= at('space1') && t <= end('space1') + 0.3) {
      const a = Math.sin((t - at('space1')) * 5.2) * 52;
      let dStr = '';
      for (let x = -270; x <= 270; x += 6) {
        const y = -36 - a * Math.sin(((x + 270) / 270) * Math.PI);
        dStr += (x === -270 ? 'M' : 'L') + x + ',' + y.toFixed(1);
      }
      attr(spWave, 'd', dStr);
    }
    // Live harmonics on strings & open-closed pipes
    if (t >= at('pipes1') && t <= end('pipes1') + 0.3) {
      const dt = t - at('pipes1');
      const a1 = Math.sin(dt * 4.2) * 26, a2 = Math.sin(dt * 6.5) * 24;
      let p1 = '', p2 = '', c1 = '', c3 = '';
      for (let i = 0; i <= 36; i++) {
        const f = i / 36;
        p1 += (i ? 'L' : 'M') + (-300 + f * 180).toFixed(1) + ',' + (-72 - a1 * Math.sin(f * Math.PI)).toFixed(1);
        p2 += (i ? 'L' : 'M') + (-40 + f * 180).toFixed(1) + ',' + (-72 - a2 * Math.sin(f * TAU)).toFixed(1);
        c1 += (i ? 'L' : 'M') + (-300 + f * 180).toFixed(1) + ',' + (68 - a1 * Math.sin(f * Math.PI * 0.5)).toFixed(1);
        c3 += (i ? 'L' : 'M') + (-40 + f * 180).toFixed(1) + ',' + (68 - a2 * Math.sin(f * Math.PI * 1.5)).toFixed(1);
      }
      attr(st1, 'd', p1); attr(st2, 'd', p2); attr(oc1, 'd', c1); attr(oc3, 'd', c3);
    }
    if (t >= at('mystEx') && t <= end('mystEx') + 0.3) {
      const f = clamp((t - at('mystEx')) / Math.max(2, end('mystEx') - at('mystEx')));
      mystSteps.step(1 + f * 4);
    }
    // Resonance curves progressive draw
    if (t >= at('res1') && t <= end('res1') + 0.3) {
      const f = clamp((t - at('res1')) / Math.max(2, end('res1') - at('res1')));
      attr(rLight, 'stroke-dashoffset', (1 - easeOut(clamp(f * 3.0))).toFixed(4));
      attr(rMod, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.25) * 3.0))).toFixed(4));
      attr(rHeavy, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.50) * 3.0))).toFixed(4));
    }
  };
});
