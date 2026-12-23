/* Scene 5: D.4 [HL] Rotating-Coil AC Generators & Sinusoidal EMF Graphs.
   AC Generator Equations & NBA-ω ('spin1'),
   SHOWPIECE 1: Spinning Coil + Synchronized Cosine NΦ(t) & Sine ε(t) 90° Phase Shift ('phase1'),
   SHOWPIECE 2: Animated Doubling Spin Rate f -> 2f Oscilloscope Overlay ('double1'),
   Slip Rings (AC) vs Split-Ring Commutator (DC) + Load Torque ('rings1'),
   Worked Example 7 Peak EMF & Doubling Speed ('genEx'), and
   Worked Example 8 Oscilloscope Reverse-Engineer + Quick Check ('oscEx'). */
scene('acgen', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. AC Generator Equations & NBA-ω ('spin1')
  const spinG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, spinG);
  T(spinG, 0, -182, 'ROTATING-COIL AC GENERATOR  ·  NBA-ω ("NBA WOW!")', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -325, y: -144, width: 650, height: 266, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.5 }, spinG);
  T(spinG, 0, -110, 'Start at t = 0 with coil plane ⊥ B (θ = 0°), spinning at ω = 2πf = 2π/T:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(spinG, -295, -62, '1. Flux Linkage:', { size: 17, weight: 800, fill: '#38BDF8' });
  T(spinG, -100, -62, 'NΦ(t)  =  N B A cos(ωt)', { size: 22, weight: 800, fill: '#FFFFFF' });

  T(spinG, -295, -14, '2. Faraday Law:', { size: 17, weight: 800, fill: '#56D69B' });
  T(spinG, -100, -14, 'ε(t) = −d(NΦ)/dt = N B A ω sin(ωt)', { size: 20, weight: 800, fill: '#56D69B' });

  E('rect', { x: -292, y: 14, width: 584, height: 64, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 2.5 }, spinG);
  T(spinG, 0, 56, 'Peak EMF:   ε₀  =  N B A ω  =  2π f N B A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(spinG, 0, 106, 'Motional check: 2 sides of length L at v = ωr → 2NBL(ωr) sin(ωt) = NBAω sin(ωt)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -325, y: 138, width: 650, height: 58, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, spinG);
  T(spinG, 0, 174, 'Mnemonic: NBA-ω ("NBA Wow!") — all four factors (N, B, A, ω) scale ε₀ linearly!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE 1: Synchronized Spinning Coil + 90° Phase-Shifted Waves ('phase1')
  const phG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, phG);
  T(phG, 0, -182, '90° (π/2 rad) PHASE SHIFT:  NΦ(t)  vs  ε(t)  [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Rotating coil indicator (-325..-145, -138..128)
  E('rect', { x: -325, y: -138, width: 178, height: 266, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, phG);
  T(phG, -236, -110, 'Coil vs B →', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  for (let i = 0; i < 4; i++) {
    const yy = -68 + i * 32;
    E('line', { x1: -306, y1: yy, x2: -168, y2: yy, stroke: '#38BDF8', 'stroke-width': 1.6, opacity: 0.5 }, phG);
  }
  const phCoil = G(phG); tr(phCoil, -236, -20);
  E('line', { x1: 0, y1: -48, x2: 0, y2: 48, stroke: '#F5B731', 'stroke-width': 7, 'stroke-linecap': 'round' }, phCoil);
  E('circle', { cx: 0, cy: -48, r: 6, fill: '#FF6B6B' }, phCoil);
  E('line', { x1: 0, y1: 0, x2: 42, y2: 0, stroke: '#FF6B6B', 'stroke-width': 3 }, phCoil);
  const phInfo1 = T(phG, -236, 72, 'θ = 0° (⊥ B)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const phInfo2 = T(phG, -236, 102, 'Φ = MAX · ε = 0', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Stacked Cosine (top) & Sine (bottom) graphs (x = -102..302 -> width = 404 -> T/4 = 101)
  const gx0 = -102, gw = 404;
  // Vertical T/4 guides
  for (let k = 1; k <= 4; k++) {
    const xk = gx0 + k * gw / 4;
    E('line', { x1: xk, y1: -136, x2: xk, y2: 122, stroke: '#334155', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, phG);
  }
  // Top cosine axis (cy = -74, amp = 42)
  E('line', { x1: gx0, y1: -74, x2: gx0 + gw + 14, y2: -74, stroke: '#94A3B8', 'stroke-width': 1.8 }, phG);
  E('line', { x1: gx0, y1: -126, x2: gx0, y2: -22, stroke: '#94A3B8', 'stroke-width': 1.8 }, phG);
  T(phG, gx0 - 10, -110, 'NΦ', { size: 15, weight: 800, anchor: 'end', fill: '#38BDF8' });
  let cosD = '', sinD = '';
  for (let i = 0; i <= 80; i++) {
    const f = i / 80, x = gx0 + f * gw;
    const yc = -74 - 42 * Math.cos(f * TAU);
    const ys = 64 - 42 * Math.sin(f * TAU);
    cosD += (i ? ' L' : 'M') + x.toFixed(1) + ',' + yc.toFixed(1);
    sinD += (i ? ' L' : 'M') + x.toFixed(1) + ',' + ys.toFixed(1);
  }
  E('path', { d: cosD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, phG);
  T(phG, 240, -118, 'NBA cos(ωt)', { size: 14, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Bottom sine axis (cy = 64, amp = 42)
  E('line', { x1: gx0, y1: 64, x2: gx0 + gw + 14, y2: 64, stroke: '#94A3B8', 'stroke-width': 1.8 }, phG);
  E('line', { x1: gx0, y1: 12, x2: gx0, y2: 118, stroke: '#94A3B8', 'stroke-width': 1.8 }, phG);
  T(phG, gx0 - 10, 26, 'ε', { size: 16, weight: 800, anchor: 'end', fill: '#FB923C' });
  E('path', { d: sinD, fill: 'none', stroke: '#FB923C', 'stroke-width': 3.5 }, phG);
  T(phG, 240, 20, 'ε₀ sin(ωt)', { size: 14, weight: 800, anchor: 'middle', fill: '#FB923C' });

  ['0', 'T/4', 'T/2', '3T/4', 'T'].forEach((lbl, k) => {
    T(phG, gx0 + k * gw / 4, 134, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });

  // Live sweeping time cursor
  const phCur = E('line', { x1: gx0, y1: -134, x2: gx0, y2: 120, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, phG);
  const phDotC = E('circle', { cx: gx0, cy: -116, r: 6.5, fill: '#38BDF8', stroke: '#FFF', 'stroke-width': 2 }, phG);
  const phDotS = E('circle', { cx: gx0, cy: 64, r: 6.5, fill: '#FB923C', stroke: '#FFF', 'stroke-width': 2 }, phG);

  E('rect', { x: -325, y: 148, width: 650, height: 50, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, phG);
  T(phG, 0, 180, 'MAX EMF occurs when FLUX = 0 (plane ∥ B)  ·  ZERO EMF when FLUX = MAX (plane ⊥ B)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 2: Doubling Spin Rate f -> 2f Oscilloscope Overlay ('double1')
  const dblG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, dblG);
  T(dblG, 0, -182, 'DOUBLE SPIN RATE (f → 2f): TWO GRAPH CHANGES AT ONCE!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top oscilloscope overlay (-300..300, cy = -24, base amp = 34, doubled amp = 68)
  E('rect', { x: -325, y: -144, width: 650, height: 214, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2 }, dblG);
  T(dblG, -304, -118, '-- Original f (Peak ε₀, Period T)', { size: 14.5, weight: 800, anchor: 'start', fill: '#38BDF8' });
  T(dblG, 304, -118, '— Double 2f: 2× Peak (2ε₀) & T/2!', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const dx0 = -268, dw = 548, dcy = -22;
  E('line', { x1: dx0, y1: dcy, x2: dx0 + dw + 14, y2: dcy, stroke: '#94A3B8', 'stroke-width': 1.8 }, dblG);
  E('line', { x1: dx0, y1: dcy - 78, x2: dx0, y2: dcy + 78, stroke: '#94A3B8', 'stroke-width': 1.8 }, dblG);
  T(dblG, dx0 - 10, dcy - 30, '+ε₀', { size: 13.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(dblG, dx0 - 10, dcy - 64, '+2ε₀', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  let w1D = '', w2D = '';
  for (let i = 0; i <= 100; i++) {
    const f = i / 100, x = dx0 + f * dw;
    const y1 = dcy - 34 * Math.sin(f * TAU);
    const y2 = dcy - 68 * Math.sin(f * 2 * TAU);
    w1D += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y1.toFixed(1);
    w2D += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y2.toFixed(1);
  }
  E('path', { d: w1D, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, dblG);
  const wave2Path = E('path', { d: w2D, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4 }, dblG);

  // Bottom scaling summary table
  E('rect', { x: -325, y: 82, width: 650, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2 }, dblG);
  T(dblG, -195, 114, 'CHANGE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dblG, -10, 114, 'PEAK NΦ₀ = NBA', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dblG, 148, 114, 'PEAK ε₀', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dblG, 262, 114, 'PERIOD T', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -306, y1: 124, x2: 306, y2: 124, stroke: '#475569', 'stroke-width': 1.5 }, dblG);
  T(dblG, -195, 152, 'Double spin (f → 2f)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dblG, -10, 152, 'Unchanged', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(dblG, 148, 152, 'DOUBLES (2ε₀)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(dblG, 262, 152, 'HALVES (T/2)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dblG, -195, 182, 'Double N, B, or A', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dblG, -10, 182, 'DOUBLES', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(dblG, 148, 182, 'DOUBLES (2ε₀)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(dblG, 262, 182, 'Unchanged', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Slip Rings (AC) vs Split-Ring Commutator (DC) + Load Torque ('rings1')
  const rngG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, rngG);
  T(rngG, 0, -182, 'SLIP RINGS (AC)  vs  SPLIT-RING COMMUTATOR (DC)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Slip rings -> AC sine
  E('rect', { x: -325, y: -140, width: 314, height: 256, rx: 14, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rngG);
  T(rngG, -168, -108, 'TWO SLIP RINGS (AC)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -292, y1: -32, x2: -44, y2: -32, stroke: '#64748B', 'stroke-width': 1.5 }, rngG);
  let acD = '';
  for (let i = 0; i <= 48; i++) {
    const f = i / 48, x = -286 + f * 236, y = -32 - 36 * Math.sin(f * TAU);
    acD += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
  }
  E('path', { d: acD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, rngG);
  T(rngG, -168, 38, 'Continuous contact per end', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rngG, -168, 66, 'Output: ε(t) = ε₀ sin(ωt)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(rngG, -168, 94, 'Reverses polarity every T/2', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Split-ring commutator -> DC |sin|
  E('rect', { x: 11, y: -140, width: 314, height: 256, rx: 14, fill: 'rgba(86,214,155,0.10)', stroke: '#56D69B', 'stroke-width': 2.5 }, rngG);
  T(rngG, 168, -108, 'SPLIT-RING COMMUTATOR (DC)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 44, y1: -10, x2: 292, y2: -10, stroke: '#64748B', 'stroke-width': 1.5 }, rngG);
  let dcD = '';
  for (let i = 0; i <= 48; i++) {
    const f = i / 48, x = 50 + f * 236, y = -10 - 52 * Math.abs(Math.sin(f * TAU));
    dcD += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
  }
  E('path', { d: dcD, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, rngG);
  T(rngG, 168, 38, 'Swaps contacts at ε = 0', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rngG, 168, 66, 'Output: ε_DC = |ε₀ sin(ωt)|', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(rngG, 168, 94, 'Pulsating unidirectional lobes!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -325, y: 134, width: 650, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, rngG);
  T(rngG, 0, 160, 'LOAD TORQUE & EV REGEN: Closing load draws I → opposing Lenz torque (harder to spin)!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rngG, 0, 184, 'Higher load resistance R → smaller I → EASIER to turn (ε₀ unchanged)!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Worked Example 7: Peak EMF & Doubling Speed ('genEx')
  const genExG = ibphySteps(d.fg, 'WORKED EXAMPLE 7 — 50 Hz AC GENERATOR (SINGAPORE)', [
    ['(a) PEAK NΦ₀', '**NΦ₀ = 200 × 0.20 × 0.015 = 0.60 Wb**'],
    ['(b) ω AT 50 Hz', '**ω = 2πf = 2π(50) = 100π ≈ 314.2 rad s⁻¹**'],
    ['(b) PEAK ε₀', '**ε₀ = 0.60 × 100π = 60π ≈ 188 V** (3 s.f.)'],
    ['(c) AT 100 Hz', 'Double **f** → **ε₀’ = 120π ≈ 377 V** (**2×**!)'],
    ['(c) PERIOD T’', '**T’ = 1 / 100 = 0.010 s (10 ms)** (half of 20 ms!)'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 6. Worked Example 8: Oscilloscope Trace + Quick Check ('oscEx')
  const oscExG = ibphySteps(d.fg, 'WORKED EXAMPLE 8 — OSCILLOSCOPE TRACE TO NΦ₀', [
    ['GIVEN TRACE', 'Amplitude **ε₀ = 12.0 V**, period **T = 0.040 s**'],
    ['FREQ & ω', '**f = 1/0.040 = 25 Hz** → **ω = 50π rad s⁻¹**'],
    ['LINKAGE NΦ₀', '**NΦ₀ = ε₀ / ω = 12.0 / (50π) = 0.0764 Wb**'],
    ['QUICK CHECK', '**N=100, A=0.020, B=0.40, ω=25** → **ε₀ = 20 V**'],
  ], { w: 720, stroke: IBPHY.gold });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('phase1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('double1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('rings1') - 0.05, { set: 'room', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('genEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('oscEx') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(spinG, at('spin1') + 0.05, end('spin1') + 0.25, 780, 380);
  d.pop(phG, at('phase1') + 0.05, end('phase1') + 0.25, 780, 380);
  d.pop(dblG, at('double1') + 0.05, end('double1') + 0.25, 780, 380);
  d.pop(rngG, at('rings1') + 0.05, end('rings1') + 0.25, 780, 380);
  d.pop(genExG, at('genEx') + 0.05, end('genEx') + 0.25, 780, 380);
  d.pop(oscExG, at('oscEx') + 0.05, end('oscEx') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('phase1') && t <= end('phase1') + 0.3) {
      const f = ((t - at('phase1')) * 0.16) % 1;
      const deg = f * 360;
      tr(phCoil, -236, -20, 1, deg);
      const cx = gx0 + f * gw;
      attr(phCur, 'x1', cx); attr(phCur, 'x2', cx);
      attr(phDotC, 'cx', cx); attr(phDotC, 'cy', -74 - 42 * Math.cos(f * TAU));
      attr(phDotS, 'cx', cx); attr(phDotS, 'cy', 64 - 42 * Math.sin(f * TAU));
      const angI = Math.round(deg);
      const cP = Math.abs(Math.cos(f * TAU)), sP = Math.abs(Math.sin(f * TAU));
      setText(phInfo1, `θ = ${angI}°`);
      setText(phInfo2, sP < 0.1 ? 'Φ ≈ MAX · ε ≈ 0' : cP < 0.1 ? 'Φ ≈ 0 · |ε| ≈ MAX!' : `|Φ| = ${Math.round(cP * 100)}% · |ε| = ${Math.round(sP * 100)}%`);
    }
    if (t >= at('double1') && t <= end('double1') + 0.3) {
      const p = P(t, at('double1') + 0.6, 1.2, ease);
      op(wave2Path, p);
    }
    if (t >= at('genEx') && t <= end('genEx') + 0.3) {
      genExG.step(1 + 4.5 * clamp((t - at('genEx')) / Math.max(1, end('genEx') - at('genEx'))));
    }
    if (t >= at('oscEx')) {
      oscExG.step(1 + 3.5 * clamp((t - at('oscEx')) / Math.max(1, end('oscEx') - at('oscEx'))));
    }
  };
});
