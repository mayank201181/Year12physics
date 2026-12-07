/* Scene 5: B.5 Potential dividers, sensors & faults.
   Potential divider equation V_out = V_in * R₂/(R₁ + R₂) & V₁/V₂ = R₁/R₂,
   Potentiometer (0 V to V_in) vs Series Rheostat compare card,
   SHOWPIECE Animated Semiconductor Sensor Divider + Live Sweeping R vs T/Light Curve (NTC, LDR, Strain Gauge),
   Server-Room Cooling Fan 3-arrow logic (wire across fixed R₁),
   Automatic Streetlight Trigger Worked Example (9.0 V, 4.0 kΩ -> 6.0 V -> R₂ = 8.0 kΩ),
   Loaded Divider Worked Example (12.0 V, 600 Ω + 600 Ω loaded by 300 Ω -> R_eff = 200 Ω -> 3.0 V),
   and Open-Circuit vs Short-Circuit Fault Diagnostics. */
scene('dividers', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Potential Divider Equation ('div1')
  const cDiv = ibphyCard(d.fg,
    '**POTENTIAL DIVIDER (UNLOADED):**\n• Same series current: **I = V_in / (R₁ + R₂)**\n• Output across **R₂**:  **V_out = V_in × R₂ / (R₁ + R₂)**\n• Fast ratio shortcut:  **V₁ / V₂ = R₁ / R₂**  (always **V₁ + V₂ = V_in**!)',
    { w: 710, size: 24, tab: 'POTENTIAL DIVIDER RULE', tabCol: '#0369A1', stroke: IBPHY.sky, boldFill: '#FFE45C' });

  // 2. Potentiometer vs Series Rheostat ('pot1')
  const cPot = ibphyCompare(d.fg,
    { title: 'POTENTIOMETER (3 TERMINALS)', col: '#56D69B', body: '• Sliding wiper taps fraction of uniform resistance track\n• Varies **V_out** smoothly from **0 V** all the way to **V_in**\n• Essential to plot lamp **I–V** curves from **(0, 0)**!' },
    { title: 'SERIES RHEOSTAT (2 TERMINALS)', col: '#FF6B6B', body: '• Variable resistor wired in series with the lamp\n• Lamp always keeps a finite share of **V_in**\n• **Cannot reach 0 V** while circuit stays closed!' },
    { w: 720 });

  // 3. SHOWPIECE: Animated Semiconductor Sensor Divider + Live R vs T/Light Curve ('sens1')
  const snG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, snG);
  T(snG, 0, -186, 'SEMICONDUCTOR SENSORS:  NTC THERMISTOR & LDR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Potential Divider Schematic (x=-305..-55)
  E('line', { x1: -258, y1: -140, x2: -108, y2: -140, stroke: '#F2F7FA', 'stroke-width': 3 }, snG);
  E('line', { x1: -258, y1: 68, x2: -108, y2: 68, stroke: '#F2F7FA', 'stroke-width': 3 }, snG);
  T(snG, -268, -134, '+V_in', { size: 15.5, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(snG, -268, 74, '0 V', { size: 15.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  // Vertical chain at x=-192
  E('line', { x1: -192, y1: -140, x2: -192, y2: -118, stroke: '#F2F7FA', 'stroke-width': 3 }, snG);
  E('rect', { x: -210, y: -118, width: 36, height: 64, rx: 4, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 2.5 }, snG);
  T(snG, -222, -80, 'R₁', { size: 17, weight: 800, anchor: 'end', fill: '#38BDF8' });
  E('line', { x1: -192, y1: -54, x2: -192, y2: -18, stroke: '#F2F7FA', 'stroke-width': 3 }, snG);
  E('circle', { cx: -192, cy: -36, r: 5, fill: '#56D69B' }, snG);
  E('line', { x1: -192, y1: -36, x2: -108, y2: -36, stroke: '#56D69B', 'stroke-width': 2.5 }, snG);
  // Sensor box R2 with thermistor hockey-stick diagonal
  E('rect', { x: -210, y: -18, width: 36, height: 64, rx: 4, fill: '#065F46', stroke: '#56D69B', 'stroke-width': 2.5 }, snG);
  E('polyline', { points: '-220,38 -212,38 -165,-10', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, snG);
  T(snG, -222, 18, 'R₂', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -192, y1: 46, x2: -192, y2: 68, stroke: '#F2F7FA', 'stroke-width': 3 }, snG);
  E('circle', { cx: -108, cy: -36, r: 5, fill: '#56D69B' }, snG);
  E('circle', { cx: -108, cy: 68, r: 5, fill: '#56D69B' }, snG);
  T(snG, -96, 22, 'V_out', { size: 17, weight: 800, anchor: 'start', fill: '#56D69B' });

  // Right: Live Decreasing R Curve (origin at x=25, y=68; x to 315; y up to -135)
  E('line', { x1: 25, y1: 68, x2: 325, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, snG);
  E('line', { x1: 25, y1: 68, x2: 25, y2: -138, stroke: '#94A3B8', 'stroke-width': 2.5 }, snG);
  T(snG, 175, 92, 'Temperature (NTC) or Light (LDR)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(snG, 16, -124, 'R₂', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B' });
  // Smooth steep decreasing curve: R(u) = exp(-3u)
  let rD = '';
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const cx = 36 + u * 276;
    const cy = 62 - 182 * Math.exp(-3.1 * u);
    rD += (i === 0 ? 'M' : 'L') + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ';
  }
  E('path', { d: rD, fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, snG);
  const sensDot = E('circle', { cx: 36, cy: -120, r: 7.5, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, snG);
  const sensRead = T(snG, 206, -98, 'Cold/Dark → High R₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom mechanism + Strain Gauge banner
  E('rect', { x: -330, y: 118, width: 660, height: 84, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 2 }, snG);
  T(snG, 0, 150, 'Heat / Photons → MORE free charge carriers (n ↑) → Semiconductor R ↓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(snG, 0, 182, 'Metallic Strain Gauge (bridges): stretching increases L & shrinks A → R = ρL/A ↑', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Server-Room Cooling Fan 3-Arrow Chain ('fan1')
  const fanG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, fanG);
  T(fanG, 0, -168, 'DESIGN LOGIC — HOT SERVER-ROOM COOLING FAN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fanG, 0, -126, 'Goal: Trigger voltage must RISE when temperature rises (12 V supply)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4 chain boxes horizontally (-264, -88, +88, +264)
  const fBoxes = [
    [-256, 'T ↑', 'Room heats up', '#FF6B6B'],
    [-86, 'R_therm ↓', 'More carriers n', '#F5B731'],
    [86, 'V_therm ↓', 'Smaller share', '#38BDF8'],
    [256, 'V_fixed ↑', 'Fan switches ON!', '#56D69B'],
  ].map(([cx, big, sm, col], i) => {
    const b = G(fanG);
    E('rect', { x: cx - 70, y: -80, width: 140, height: 128, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, b);
    T(b, cx, -26, big, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(b, cx, 18, sm, { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    if (i < 3) arrow(b, cx + 72, -16, cx + 98, -16, { color: '#FFE45C', width: 4, head: 10 });
    return b;
  });

  E('rect', { x: -322, y: 78, width: 644, height: 98, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, fanG);
  T(fanG, 0, 114, 'WIRE THE FAN TRIGGER ACROSS THE FIXED RESISTOR R₁!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fanG, 0, 150, 'Because V_therm + V_fixed = 12 V is constant — swap R₁ & R₂ to invert logic!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Automatic Streetlight Worked Example ('street1')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, stG);
  T(stG, 0, -168, 'WORKED EXAMPLE — AUTOMATIC STREETLIGHT TRIGGER', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, -126, 'V_in = 9.0 V   ·   Fixed R₁ = 4.0 kΩ   ·   Triggers at V_out = 6.0 V across LDR (R₂)', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -324, y: -96, width: 648, height: 272, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#56D69B', 'stroke-width': 2.5 }, stG);
  T(stG, 0, -54, '1. Divider formula:  6.0 / 9.0 = R₂ / (4.0 + R₂)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(stG, 0, -6, '2. Fast ratio shortcut:  V₁ = 9.0 − 6.0 = 3.0 V,   V₂ = 6.0 V', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(stG, 0, 44, '3. Since V₂ = 2 × V₁   →   R₂ = 2 × R₁ = 2 × 4.0 = 8.0 kΩ!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const stChip = chip(stG, 'Dusk falls → Light ↓ → R_LDR rises past 8.0 kΩ → Streetlight ON!', { size: 17.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(stChip, 0, 122);

  // 6. Loaded Potential Divider Worked Example ('dload1')
  const dlG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, dlG);
  T(dlG, 0, -168, 'WORKED EXAMPLE — LOADED POTENTIAL DIVIDER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dlG, 0, -126, 'V_in = 12.0 V,  R₁ = R₂ = 600 Ω  →  Connect R_L = 300 Ω across R₂', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -324, y: -96, width: 648, height: 272, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 2.5 }, dlG);
  T(dlG, 0, -54, 'Unloaded:  V_out = 12.0 × 600 / 1200 = 6.0 V', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(dlG, 0, -4, 'Parallel bottom:  R_eff = (600 × 300)/(600 + 300) = 200 Ω', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dlG, 0, 48, 'Loaded output:  V_out = 12.0 × 200 / (600 + 200) = 3.0 V!', { size: 21, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(dlG, 0, 114, 'Output voltage is CUT IN HALF! Need R_L ≫ R₂ to avoid loading.', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Circuit Fault Diagnostics ('fault1')
  const cFault = ibphyCompare(d.fg,
    { title: 'OPEN-CIRCUIT BREAK', col: '#FF6B6B', body: '• Broken wire or blown lamp in series\n• Current drops to **I = 0 A** everywhere\n• Voltmeter across intact R reads **0 V** (IR = 0)\n• Across the **break**: reads **FULL EMF ε**!' },
    { title: 'SHORT-CIRCUIT BYPASS', col: '#F5B731', body: '• Zero-resistance wire across one component\n• p.d. across shorted part drops to **0 V**\n• Total circuit **R** drops → total **I** rises\n• Other series parts get a larger share of **V_in**!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pot1') - 0.05, { set: 'room', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('sens1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('fan1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('street1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('dload1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('fault1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cDiv, at('div1') + 0.05, end('div1') + 0.2, 780, 375);
  d.pop(cPot, at('pot1') + 0.05, end('pot1') + 0.2, 780, 380);
  d.pop(snG, at('sens1') + 0.05, end('sens1') + 0.25, 780, 385);
  d.pop(fanG, at('fan1') + 0.05, end('fan1') + 0.25, 780, 380);
  d.pop(stG, at('street1') + 0.05, end('street1') + 0.25, 780, 380);
  d.pop(dlG, at('dload1') + 0.05, end('dload1') + 0.25, 780, 380);
  d.pop(cFault, at('fault1') + 0.05, end('fault1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('sens1') && t <= end('sens1') + 0.3) {
      const f = clamp((t - at('sens1')) / Math.max(2, end('sens1') - at('sens1')));
      const u = 0.08 + 0.84 * (0.5 - 0.5 * Math.cos(f * Math.PI * 1.4));
      const dx = 36 + u * 276;
      const dy = 62 - 182 * Math.exp(-3.1 * u);
      attr(sensDot, 'cx', dx); attr(sensDot, 'cy', dy);
      setText(sensRead, u < 0.45 ? 'Cold/Dark → High R₂' : 'Hot/Bright → Low R₂');
    }
    if (t >= at('fan1') && t <= end('fan1') + 0.3) {
      const f = clamp((t - at('fan1')) / Math.max(1.5, end('fan1') - at('fan1')));
      fBoxes.forEach((b, i) => op(b, clamp(f * 4.6 - i * 0.7)));
    }
  };
});
