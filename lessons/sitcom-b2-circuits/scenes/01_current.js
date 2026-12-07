/* Scene 1: B.5 Current, drift speed & I-V curves.
   Conventional current vs electron drift (I = Δq/Δt), Animated Copper Wire Drift Speed (I = nAvq),
   Potential Difference (V = W/q) & Resistance (R = V/I), Ohm's Law constant-T rule,
   SHOWPIECE Animated 3-Panel I-V Characteristics (Ohmic, Tungsten Filament Lamp, Semiconductor Diode),
   and Filament Lamp Chord-vs-Tangent Worked Example (2.0 V / 0.40 A = 5.0 Ω, 6.0 V / 0.60 A = 10.0 Ω, NOT 20 Ω). */
scene('current', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux');

  // 1. Conventional Current vs Electron Flow ('cur1')
  const cCur = ibphyCompare(d.fg,
    { title: 'CONVENTIONAL CURRENT', col: '#F5B731', body: '**I = Δq / Δt**  (1 A = 1 C s⁻¹)\n• Direction **positive charge** would flow\n• External circuit: **+ to −**\n• Used in all circuit arrows & rules' },
    { title: 'ELECTRON DRIFT (METALS)', col: '#38BDF8', body: '**Free conduction electrons**\n• Negative charge: **e = 1.60 × 10⁻¹⁹ C**\n• External circuit: **− to +**\n• Opposite to conventional **I**!' },
    { w: 720 });

  // 2. Animated Copper Wire Drift Speed Panel ('drift1')
  const drG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, drG);
  T(drG, 0, -176, 'DRIFT VELOCITY IN COPPER:  I = n A v q', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Copper cylinder wire (x=-295..295, y=-118..-22)
  E('rect', { x: -295, y: -118, width: 590, height: 96, rx: 14, fill: 'rgba(217,119,6,0.22)', stroke: '#F59E0B', 'stroke-width': 3 }, drG);
  E('ellipse', { cx: -295, cy: -70, rx: 14, ry: 48, fill: 'rgba(245,158,11,0.35)', stroke: '#F59E0B', 'stroke-width': 3 }, drG);
  E('ellipse', { cx: 295, cy: -70, rx: 14, ry: 48, fill: 'rgba(245,158,11,0.2)', stroke: '#F59E0B', 'stroke-width': 3 }, drG);
  T(drG, -295, -130, 'Area A = 1.0 × 10⁻⁶ m²', { size: 16.5, weight: 800, anchor: 'start', fill: '#FCD34D' });
  T(drG, 295, -130, 'I = 1.6 A  →', { size: 18, weight: 800, anchor: 'end', fill: '#56D69B' });

  // Electric field fast pulse bar sweeping through wire
  const eWave = E('rect', { x: -280, y: -112, width: 75, height: 84, rx: 8, fill: 'rgba(255,228,92,0.28)' }, drG);
  T(drG, 0, -4, '← Electrons crawl slowly (0.12 mm s⁻¹)  |  Electric field zips near c →', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Slow moving electrons inside wire
  const rr = rng(42);
  const eDots = [];
  for (let i = 0; i < 16; i++) {
    const x0 = -265 + i * 35 + (rr() - 0.5) * 12;
    const y0 = -102 + (i % 3) * 32 + (rr() - 0.5) * 6;
    const eg = G(drG);
    E('circle', { r: 8, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, eg);
    T(eg, 0, 4, '−', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    eDots.push({ eg, x0, y0 });
  }

  // Calculation breakdown box
  E('rect', { x: -322, y: 20, width: 644, height: 176, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#38BDF8', 'stroke-width': 2.5 }, drG);
  T(drG, 0, 56, 'n = 8.5 × 10²⁸ m⁻³,   q = 1.60 × 10⁻¹⁹ C,   I = 1.6 A', { size: 18.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(drG, 0, 102, 'v = I / (n A q) ≈ 1.2 × 10⁻⁴ m s⁻¹  (0.12 mm s⁻¹!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(drG, 0, 148, 'Instant lamp glow: like pushing water in an already-full garden hose!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Potential Difference & Resistance Definitions ('pd1')
  const cPd = ibphyCompare(d.fg,
    { title: 'POTENTIAL DIFFERENCE (V)', col: '#56D69B', body: '**V = W / q**   (**1 V = 1 J C⁻¹**)\n• Electrical energy transferred to heat, light, or work **per coulomb**\n• Measured **across** a component' },
    { title: 'ELECTRICAL RESISTANCE (R)', col: '#F5B731', body: '**R = V / I**   (**1 Ω = 1 V A⁻¹**)\n• Purely the **ratio V / I** at a given operating point\n• Always holds — even for non-ohmic components!' },
    { w: 720 });

  // 4. Ohm's Law Boundary Rule ('ohm1')
  const cOhm = ibphyCard(d.fg,
    '**OHM\'S LAW IS NOT JUST "V = IR"!**\n• Empirical law: **I ∝ V** (direct proportionality)\n• **MANDATORY IB CONDITION:** Provided **temperature and other physical conditions remain constant**!\n• Graph test: BOTH a **straight line** AND **passes through (0, 0)**!',
    { w: 710, size: 23.5, tab: "IB DEFINITION · OHM'S LAW", tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  // 5. SHOWPIECE: Animated 3-Panel I-V Characteristic Graphs ('iv1')
  const ivG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, ivG);
  T(ivG, 0, -184, 'THREE CLASSIC I–V CHARACTERISTIC GRAPHS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeAxes = (cx, cy, yAxisAt) => {
    const p = G(ivG);
    E('rect', { x: cx - 104, y: -152, width: 208, height: 274, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, p);
    // Horizontal V axis
    E('line', { x1: cx - 86, y1: yAxisAt, x2: cx + 86, y2: yAxisAt, stroke: '#94A3B8', 'stroke-width': 2.2 }, p);
    // Vertical I axis
    E('line', { x1: cx, y1: -112, x2: cx, y2: 74, stroke: '#94A3B8', 'stroke-width': 2.2 }, p);
    T(p, cx + 86, yAxisAt - 8, 'V', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
    T(p, cx + 10, -104, 'I', { size: 15, weight: 800, anchor: 'start', fill: '#CBD5E1' });
    return p;
  };

  // Panel 1: Ohmic Resistor (cx=-225, origin y=-20)
  const p1 = makeAxes(-225, 0, -20);
  T(p1, -225, -126, '1. Ohmic Resistor', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const c1 = E('path', { d: 'M-292,50 L-158,-90', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, p1);
  T(p1, -225, 102, 'Constant R = V/I', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Panel 2: Tungsten Filament Lamp (cx=0, origin y=-20)
  const p2 = makeAxes(0, 0, -20);
  T(p2, 0, -126, '2. Filament Lamp', { size: 17, weight: 800, anchor: 'middle', fill: '#F5B731' });
  const c2 = E('path', { d: 'M-78,34 C-42,30 -16,12 0,-20 C16,-52 42,-70 78,-74', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, p2);
  T(p2, 0, 102, 'Hotter → R rises', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 3: Semiconductor Diode (cx=225, origin y=34)
  const p3 = makeAxes(225, 0, 34);
  T(p3, 225, -126, '3. Silicon Diode', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const c3 = E('path', { d: 'M148,34 L252,34 C266,34 274,16 280,-28 L290,-94', fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, p3);
  T(p3, 266, 56, '~0.7 V', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(p3, 225, 102, 'One-way (> 0.7 V)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom physical explanation banner
  E('rect', { x: -328, y: 138, width: 656, height: 68, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, ivG);
  T(ivG, 0, 168, 'Filament heating → wider lattice ion vibrations → more electron collisions → R ↑', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ivG, 0, 194, 'Diode blocks reverse bias (V < 0); resistance drops steeply past ~0.7 V!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Worked Example: Resistance on a Non-Ohmic Curve ('lamp1' + 'lamp2')
  const lmpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, lmpG);
  T(lmpG, 0, -178, 'WORKED EXAMPLE — NON-OHMIC FILAMENT LAMP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left graph: V=0..6 V -> x=-300..-20; I=0..0.7 A -> y=95..-115
  E('line', { x1: -300, y1: 95, x2: -10, y2: 95, stroke: '#94A3B8', 'stroke-width': 2.5 }, lmpG);
  E('line', { x1: -300, y1: 95, x2: -300, y2: -120, stroke: '#94A3B8', 'stroke-width': 2.5 }, lmpG);
  T(lmpG, -6, 102, 'V', { size: 18, weight: 800, fill: '#E2E8F0' });
  T(lmpG, -310, -112, 'I', { size: 18, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  // Curve through (0,0)->(-300,95), (2,0.4)->(-210,-25), (6,0.6)->(-30,-85)
  E('path', { d: 'M-300,95 Q-245,-5 -210,-25 Q-130,-68 -30,-85', fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5 }, lmpG);
  // Chord 1 to (2.0 V, 0.40 A)
  const ch1 = E('line', { x1: -300, y1: 95, x2: -210, y2: -25, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, lmpG);
  // Chord 2 to (6.0 V, 0.60 A)
  const ch2 = E('line', { x1: -300, y1: 95, x2: -30, y2: -85, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, lmpG);
  // Wrong secant between the two points
  const wrongSec = G(lmpG);
  E('line', { x1: -210, y1: -25, x2: -30, y2: -85, stroke: '#FF6B6B', 'stroke-width': 4 }, wrongSec);
  T(wrongSec, -120, -80, 'ΔV/ΔI = 20 Ω ✗', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('circle', { cx: -210, cy: -25, r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, lmpG);
  T(lmpG, -210, 118, '2.0 V', { size: 16, weight: 700, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: -30, cy: -85, r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, lmpG);
  T(lmpG, -30, 118, '6.0 V', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B' });

  // Right step boxes
  const lStep1 = G(lmpG);
  E('rect', { x: 24, y: -126, width: 306, height: 122, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lStep1);
  T(lStep1, 177, -92, 'COORDINATE RATIO  R = V/I', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lStep1, 177, -54, 'At 2.0 V:  2.0 / 0.40 = 5.0 Ω', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lStep1, 177, -20, 'At 6.0 V:  6.0 / 0.60 = 10.0 Ω', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const lStep2 = G(lmpG);
  E('rect', { x: 24, y: 14, width: 306, height: 118, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, lStep2);
  T(lStep2, 177, 48, 'WHY NOT ΔV / ΔI ?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(lStep2, 177, 82, '(6.0 − 2.0) / (0.60 − 0.40) = 20 Ω', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lStep2, 177, 112, 'Differential slope ≠ Resistance!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(lmpG, 0, 182, 'R doubled (5.0 → 10.0 Ω) from heating · Always use the chord from (0, 0)!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('drift1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pd1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ohm1') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('iv1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('lamp1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lamp2') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cCur, at('cur1') + 0.05, end('cur1') + 0.2, 780, 380);
  d.pop(drG, at('drift1') + 0.05, end('drift1') + 0.25, 780, 385);
  d.pop(cPd, at('pd1') + 0.05, end('pd1') + 0.2, 780, 380);
  d.pop(cOhm, at('ohm1') + 0.05, end('ohm1') + 0.2, 785, 375);
  d.pop(ivG, at('iv1') + 0.05, end('iv1') + 0.25, 780, 385);
  d.pop(lmpG, at('lamp1') + 0.05, end('lamp2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('drift1') && t <= end('drift1') + 0.3) {
      const dt = t - at('drift1');
      // Electrons crawl slowly right-to-left
      eDots.forEach(({ eg, x0, y0 }) => {
        const x = -275 + (((x0 + 275 - dt * 16) % 550) + 550) % 550;
        tr(eg, x, y0);
      });
      // Fast E-field pulse sweeps left-to-right repeatedly
      const wx = -285 + ((dt * 380) % 500);
      attr(eWave, 'x', wx);
    }
    if (t >= at('iv1') && t <= end('iv1') + 0.3) {
      const f = clamp((t - at('iv1')) / Math.max(2, end('iv1') - at('iv1')));
      attr(c1, 'stroke-dashoffset', (1 - easeOut(clamp(f * 3.2))).toFixed(4));
      attr(c2, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.25) * 3.2))).toFixed(4));
      attr(c3, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.52) * 3.2))).toFixed(4));
    }
    if (t >= at('lamp1')) {
      const p1 = P(t, at('lamp1') + 0.05, 0.5, easeOut);
      op(lStep1, p1); op(ch1, p1); op(ch2, P(t, at('lamp1') + 0.9, 0.5, easeOut));
      const p2 = P(t, at('lamp2') + 0.08, 0.45, easeOut);
      op(lStep2, p2); op(wrongSec, p2);
    }
  };
});
