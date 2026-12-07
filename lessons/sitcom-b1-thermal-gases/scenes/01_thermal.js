/* Scene 1: B.1 Internal energy, specific/latent heat, calorimetry & thermal transfers.
   Compare Temperature vs Internal Energy, SHOWPIECE animated Heating Curve + Live KE/PE Meters &
   Phase ParticleBox, Lv > Lf breakdown, Animated Ice-in-Water Calorimetry Beaker Worked Example
   (0.20 kg ice + 1.00 kg water @ 40 °C -> 20.1 °C), 3-mode Thermal Transfer panel (Conduction,
   Convection, Radiation), and Singapore Coastal Humidity real-world card. */
scene('thermal', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Temperature vs Internal Energy ('int1')
  const cInt = ibphyCompare(d.fg,
    { title: 'TEMPERATURE T (KELVIN)', col: '#38BDF8',
      body: '**Average random translational KE**\n• **E_k = (3/2) k_B T**\n• **T/K = t/°C + 273.15**\n• Absolute zero: **0 K = −273.15 °C**\n• Red-hot nail: high **T**, small **U**' },
    { title: 'INTERNAL ENERGY U (J)', col: '#F5B731',
      body: '**Total molecular KE + PE**\n• Sums **ALL** particles in body\n• Includes intermolecular bond **PE**\n• Depends on mass & phase\n• Lukewarm pool: huge **U**!' },
    { w: 720 });

  // 2. SHOWPIECE: Animated Heating Curve + Live ParticleBox & KE/PE Bars ('heat1' + 'lat1')
  const hcG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, hcG);
  T(hcG, 0, -184, 'HEATING CURVE: −10 °C ICE → 110 °C STEAM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Graph axes (origin -305, 130; x up to 70; y up to -130)
  E('line', { x1: -305, y1: 130, x2: 75, y2: 130, stroke: '#94A3B8', 'stroke-width': 3 }, hcG);
  E('line', { x1: -305, y1: 130, x2: -305, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, hcG);
  T(hcG, -115, 162, 'Thermal energy supplied Q', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(hcG, -326, -128, 'T(°C)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Dashed 0 °C (y=75) and 100 °C (y=-55) lines
  E('line', { x1: -305, y1: 75, x2: 65, y2: 75, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, hcG);
  E('line', { x1: -305, y1: -55, x2: 65, y2: -55, stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, hcG);
  T(hcG, -314, 80, '0', { size: 16, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(hcG, -314, -50, '100', { size: 16, weight: 800, anchor: 'end', fill: '#94A3B8' });

  // Heating curve polyline vertices:
  // (-290, 112) solid -> (-255, 75) melt start -> (-195, 75) melt end -> (-110, -55) boil start -> (18, -55) boil end -> (58, -110) gas
  const pts = [[-290, 112], [-255, 75], [-195, 75], [-110, -55], [18, -55], [58, -110]];
  const pathD = 'M' + pts.map(p => p[0] + ',' + p[1]).join(' L');
  E('path', { d: pathD, fill: 'none', stroke: 'rgba(148,163,184,0.28)', 'stroke-width': 4 }, hcG);
  const traceP = E('path', { d: pathD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, hcG);

  // Plateau highlight bars
  const meltBar = E('line', { x1: -255, y1: 75, x2: -195, y2: 75, stroke: '#F59E0B', 'stroke-width': 7, 'stroke-linecap': 'round' }, hcG);
  const boilBar = E('line', { x1: -110, y1: -55, x2: 18, y2: -55, stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, hcG);

  T(hcG, -225, 58, 'Melt (mL_f)', { size: 16, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(hcG, -155, 14, 'mcΔT', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(hcG, -46, -72, 'Boil (mL_v >> mL_f)', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(hcG, 38, -118, 'Gas', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Glowing live dot on curve
  const dot = E('circle', { cx: -290, cy: 112, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, hcG);

  // Right column inside panel: Live Particle Box + KE / PE bars
  const pBox = particleBox(hcG, 210, 125, { n: 18, r: 8, color: '#38BDF8', dark: '#0369A1', seed: 29 });
  tr(pBox, 118, -126);
  const stLbl = T(hcG, 223, -138, 'SOLID (lattice)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const keBar = meter(hcG, { w: 210, h: 20, color: '#38BDF8', label: 'Avg KE (Temperature)', labelSize: 16, labelFill: '#BAE6FD' });
  tr(keBar, 118, 48);
  const peBar = meter(hcG, { w: 210, h: 20, color: '#F59E0B', label: 'Intermolecular PE', labelSize: 16, labelFill: '#FDE68A' });
  tr(peBar, 118, 112);

  // Bottom callout banner that upgrades during 'lat1'
  const hcNote = T(hcG, 0, 202, 'Slopes: Q = mcΔT (KE ↑)   ·   Plateaus: Q = mL (PE ↑, T constant)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Animated Calorimetry Beaker Worked Example ('cal1' + 'cal2')
  const calG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, calG);
  T(calG, 0, -182, 'WORKED EXAMPLE — ICE IN WARM WATER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Beaker + falling ice cube + thermometer
  const bk = beaker(calG, 148, 165, { level: 0.65, liquid: '#38BDF8' }); tr(bk, -238, 10);
  const iceCube = G(calG);
  E('rect', { x: -24, y: -24, width: 48, height: 48, rx: 8, fill: '#E0F2FE', stroke: '#7DD3FC', 'stroke-width': 3 }, iceCube);
  T(iceCube, 0, 6, 'ICE', { size: 16, weight: 800, anchor: 'middle', fill: '#0369A1' });
  tr(iceCube, -238, -110);
  const bkTh = thermometer(calG, 128, '#EF4444'); tr(bkTh, -130, 66); bkTh.set(0.8);
  const bkTemp = T(calG, -238, 126, '40.0 °C → 20.1 °C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(calG, -238, 152, '0.20 kg ice + 1.00 kg water', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Step 1 & Step 2 solution cards
  const cStep1 = G(calG);
  E('rect', { x: -82, y: -146, width: 414, height: 140, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cStep1);
  T(cStep1, 125, -114, '1. CHECK IF ALL ICE MELTS', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cStep1, 125, -80, 'Q_melt = 0.20 × 3.34×10⁵ = 66 800 J', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cStep1, 125, -50, 'Q_max = 1.00 × 4200 × 40 = 168 000 J', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cStep1, 125, -20, '168 000 J > 66 800 J → ALL MELTS ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cStep2 = G(calG);
  E('rect', { x: -82, y: 12, width: 414, height: 186, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cStep2);
  T(cStep2, 125, 44, '2. HEAT GAINED = HEAT LOST', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cStep2, 125, 76, 'm_i L_f + m_i c_w (T_f − 0) = m_w c_w (40 − T_f)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cStep2, 125, 108, '66 800 + 840 T_f = 168 000 − 4200 T_f', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cStep2, 125, 140, '5040 T_f = 101 200  →  T_f = 20.1 °C', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cStep2, 125, 174, 'TRAP: Never drop the +840 T_f melted-ice term!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Three Thermal Transfer Mechanisms ('cond1')
  const trG = G(d.fg);
  E('rect', { x: -358, y: -222, width: 716, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, trG);
  T(trG, 0, -176, 'THREE THERMAL ENERGY TRANSFER MECHANISMS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [
    { x: -230, title: 'CONDUCTION', col: '#F59E0B', sub: 'ΔQ/Δt = kA (ΔT/Δx)', lines: ['Solids: phonons', '+ free electrons', 'in metals', '22 °C tile > rug!'] },
    { x: 0, title: 'CONVECTION', col: '#38BDF8', sub: 'Fluid buoyancy', lines: ['Warm fluid expands', 'Density ρ = m/V ↓', 'Warm rises,', 'cool dense sinks'] },
    { x: 230, title: 'RADIATION', col: '#F06A8A', sub: 'EM waves (speed c)', lines: ['Needs NO medium', 'Crosses vacuum', 'Any body T > 0 K', 'emits photons'] },
  ];
  cols.forEach(c => {
    E('rect', { x: c.x - 104, y: -140, width: 208, height: 325, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: c.col, 'stroke-width': 2.5 }, trG);
    T(trG, c.x, -106, c.title, { size: 20, weight: 800, anchor: 'middle', fill: c.col });
    T(trG, c.x, -76, c.sub, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    c.lines.forEach((ln, k) => T(trG, c.x, 76 + k * 27, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
  });
  // Mini animated art inside each column (y ≈ -20 to +45)
  // Conduction slab hot -> cold
  E('rect', { x: -312, y: -42, width: 28, height: 80, rx: 5, fill: '#EF4444' }, trG);
  E('rect', { x: -284, y: -42, width: 108, height: 80, fill: linGrad('#F97316', '#38BDF8') }, trG);
  E('rect', { x: -176, y: -42, width: 28, height: 80, rx: 5, fill: '#2563EB' }, trG);
  const cArr = arrow(trG, -276, -2, -184, -2, { color: '#FFE45C', width: 5, head: 14 });
  // Convection rising waves
  const convW = heatWaves(trG, { n: 3, h: 66, spacing: 24, color: '#38BDF8', width: 4 }); tr(convW, 0, 32);
  // Radiation sine wave
  const radW = sineWave(trG, { w: 164, amp: 20, wl: 46, color: '#F06A8A', width: 4 }); tr(radW, 148, -2);

  // 5. Real-World Singapore Humidity Card ('real1')
  const cReal = ibphyCard(d.fg,
    '**SINGAPORE COASTAL PHYSICS:**\n• Water has huge specific heat (**c = 4200 J kg⁻¹ K⁻¹**), buffering day–night temperature swings!\n• High humidity slows sweat evaporation, reducing **latent-heat (L_v)** skin cooling!',
    { w: 700, size: 23, tab: 'REAL-WORLD B.1', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('heat1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('lat1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('cal1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cal2') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('cond1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('real1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cInt, at('int1') + 0.05, end('int1') + 0.2, 780, 380);
  d.pop(hcG, at('heat1') + 0.05, end('lat1') + 0.25, 780, 385);
  d.pop(calG, at('cal1') + 0.05, end('cal2') + 0.25, 780, 385);
  d.pop(trG, at('cond1') + 0.05, end('cond1') + 0.2, 780, 385);
  d.pop(cReal, at('real1') + 0.05, end('real1') + 0.3, 780, 380);

  // Helper: interpolate along heating curve polyline for u in [0..1]
  const segs = []; let totL = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push([totL, l, pts[i], pts[i + 1], i]); totL += l;
  }
  const curveAt = u => {
    const s = clamp(u) * totL;
    for (const [s0, l, a, b, idx] of segs) if (s <= s0 + l + 0.001) {
      const f = clamp((s - s0) / (l || 1));
      return { x: lerp(a[0], b[0], f), y: lerp(a[1], b[1], f), idx, f };
    }
    return { x: 58, y: -110, idx: 4, f: 1 };
  };

  return t => {
    d.upd(t);
    if (t >= at('heat1') - 0.1 && t <= end('lat1') + 0.4) {
      const f = clamp((t - at('heat1')) / Math.max(1, end('heat1') - at('heat1')));
      const u = t < at('lat1') ? ease(f) : 1;
      attr(traceP, 'stroke-dashoffset', (1 - u).toFixed(4));
      const pt = curveAt(u);
      attr(dot, 'cx', pt.x); attr(dot, 'cy', pt.y);
      const st = pt.idx <= 1 ? 'solid' : (pt.idx <= 3 ? 'liquid' : 'gas');
      const en = clamp((130 - pt.y) / 245);
      pBox.set(st, t, en);
      setText(stLbl, st === 'solid' ? 'SOLID (vibrating lattice)' : st === 'liquid' ? 'LIQUID (sliding bonds)' : 'GAS (free fast motion)');
      keBar.set(clamp((120 - pt.y) / 235));
      // PE rises strongly on melt (idx 1) and boil (idx 3)
      const pe = pt.idx === 0 ? 0.1 : pt.idx === 1 ? lerp(0.1, 0.38, pt.f) : pt.idx === 2 ? 0.38 : pt.idx === 3 ? lerp(0.38, 0.96, pt.f) : 0.98;
      peBar.set(pe);
      const pulse = t >= at('lat1') ? 0.65 + 0.35 * wave(t, 0.9) : 0.9;
      op(meltBar, u > 0.25 ? pulse : 0);
      op(boilBar, u > 0.65 ? pulse : 0);
      setText(hcNote, t >= at('lat1') ? 'L_v >> L_f : boiling breaks ALL bonds + pushes back atmosphere! · ΔT(K) = Δt(°C)' : 'Slopes: Q = mcΔT (KE ↑)   ·   Plateaus: Q = mL (PE ↑, T constant)');
    }
    if (t >= at('cal1') - 0.1 && t <= end('cal2') + 0.4) {
      const p1 = clamp((t - at('cal1')) / Math.max(1, end('cal1') - at('cal1')));
      const drop = easeOut(clamp(p1 * 1.8));
      const melt = clamp((p1 - 0.4) / 0.6);
      tr(iceCube, -238, lerp(-112, -16, drop), Math.max(0.15, 1 - 0.72 * melt), melt * 25);
      op(iceCube, 1 - 0.85 * melt);
      bk.set(lerp(0.60, 0.76, drop));
      bkTh.set(lerp(0.84, 0.50, clamp((t - at('cal1')) / Math.max(1, end('cal2') - at('cal1')))));
      op(cStep1, clamp(p1 * 3));
      op(cStep2, P(t, at('cal2') + 0.05, 0.45, easeOut));
    }
    if (t >= at('cond1') - 0.1 && t <= end('cond1') + 0.3) {
      cArr.set(0.3 + 0.7 * wave(t, 1.4));
      convW.upd(t);
      radW.set({ phase: (t * 0.9) % 1 });
    }
  };
});
