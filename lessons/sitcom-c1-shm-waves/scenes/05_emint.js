/* Scene 5: C.2 EM spectrum & intensity.
   Animated perpendicular E & B transverse EM wave at c = 3.00 × 10⁸ m s⁻¹ (em1),
   SHOWPIECE 1 animated 7-band EM spectrum with scanner + X-ray/gamma origin & JWST (spec1),
   Wi-Fi 5.00 GHz worked example (wifi1),
   SHOWPIECE 2 animated Inverse-Square Law diverging cone (1A / 4A / 9A) + solar probe (inv1),
   inverse-square assumptions & Voyager 1 card (invLimit),
   live Intensity-Amplitude I ∝ A² & A ∝ 1/r scaling board (amp1),
   and isotropic loudspeaker worked example (spkEx). */
scene('emint', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Animated Transverse EM Wave ('em1')
  const emG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, emG);
  T(emG, 0, -178, 'ELECTROMAGNETIC WAVES:  c = 3.00 × 10⁸ m s⁻¹', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Propagation axis
  arrow(emG, -300, -18, 304, -18, { color: '#94A3B8', width: 3 });
  T(emG, 296, -30, 'c →', { size: 17, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  // Vertical E-field wave & slanted B-field wave
  const eWave = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, emG);
  const bWave = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, emG);
  const eVecs = [], bVecs = [];
  for (let i = 0; i < 16; i++) {
    const x = -270 + i * 36;
    eVecs.push({ x, el: E('line', { x1: x, y1: -18, x2: x, y2: -18, stroke: 'rgba(56,189,248,0.55)', 'stroke-width': 2 }, emG) });
    bVecs.push({ x, el: E('line', { x1: x, y1: -18, x2: x, y2: -18, stroke: 'rgba(245,183,49,0.55)', 'stroke-width': 2 }, emG) });
  }
  T(emG, -278, -112, 'E-field (vertical)', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(emG, -278, 72, 'B-field (perpendicular, 90° to E)', { size: 16.5, weight: 800, fill: '#FFE45C' });

  E('rect', { x: -322, y: 100, width: 644, height: 92, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, emG);
  T(emG, 0, 134, 'ALL EM waves are transverse & obey  c = f λ  in vacuum!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(emG, 0, 168, 'Gamma rays NEVER outrun radio waves in vacuum — same c!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. SHOWPIECE 1: Animated 7-Band EM Spectrum ('spec1')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, spG);
  T(spG, 0, -182, 'THE SEVEN CONTINUOUS EM SPECTRUM BANDS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, -326, -142, '← Longer λ (lower f)', { size: 15.5, weight: 800, fill: '#38BDF8' });
  T(spG, 326, -142, 'Shorter λ (higher f) →', { size: 15.5, weight: 800, anchor: 'end', fill: '#C4B5FD' });

  // 7 bands across x = -326..+326 (width 652), y = -124..-44 (height 80)
  const bands = [
    { name: 'Radio', x: -326, w: 96, fill: '#991B1B', stroke: '#FCA5A5' },
    { name: 'Micro', x: -230, w: 96, fill: '#9A3412', stroke: '#FDBA74' },
    { name: 'IR', x: -134, w: 92, fill: '#92400E', stroke: '#FCD34D' },
    { name: 'Vis', x: -42, w: 72, fill: '#1E293B', stroke: '#FFFFFF', rainbow: true },
    { name: 'UV', x: 30, w: 94, fill: '#5B21B6', stroke: '#C4B5FD' },
    { name: 'X-ray', x: 124, w: 100, fill: '#075985', stroke: '#7DD3FC' },
    { name: 'Gamma', x: 224, w: 102, fill: '#1E3A8A', stroke: '#93C5FD' },
  ];
  bands.forEach(b => {
    if (b.rainbow) {
      const rcols = ['#EF4444', '#F59E0B', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6'];
      rcols.forEach((rc, k) => E('rect', { x: b.x + k * 12, y: -124, width: 12, height: 80, fill: rc }, spG));
      E('rect', { x: b.x, y: -124, width: b.w, height: 80, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.5 }, spG);
    } else {
      E('rect', { x: b.x, y: -124, width: b.w, height: 80, fill: b.fill, stroke: b.stroke, 'stroke-width': 2 }, spG);
      T(spG, b.x + b.w / 2, -78, b.name, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
  });
  // Scanner highlight bar
  const scanBox = E('rect', { x: -326, y: -128, width: 96, height: 88, rx: 6, fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5 }, spG);

  // Wavelength scale ticks (row 1) + visible band callout cleanly staggered below (row 2)
  T(spG, -230, -24, '10⁻¹ m', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(spG, -134, -24, '10⁻³ m', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(spG, 124, -24, '10⁻⁸ m', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(spG, 224, -24, '10⁻¹¹ m', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(spG, 0, 2, 'Visible band:  700 nm (red)  →  400 nm (violet)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Lower info cards
  E('rect', { x: -326, y: 20, width: 314, height: 114, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#7DD3FC', 'stroke-width': 2 }, spG);
  T(spG, -169, 50, 'X-RAY vs GAMMA ORIGIN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(spG, -169, 80, 'Overlap in λ! Distinguished by origin:', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(spG, -169, 110, 'X-rays: electrons · Gamma: NUCLEI!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 12, y: 20, width: 314, height: 114, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2 }, spG);
  T(spG, 169, 50, 'JWST INFRARED MIRROR', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 169, 80, 'Cosmic expansion stretches starlight', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(spG, 169, 110, 'into IR: JWST sees 0.6–28 μm!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(spG, 0, 180, 'Mnemonic: Real Men In Violet Underwear X-ray Ghosts!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Wi-Fi Worked Example ('wifi1')
  const stWifi = ibphySteps(d.fg, 'WORKED EXAMPLE — WI-FI ROUTER (f = 5.00 GHz)', [
    ['SI UNITS', 'f = **5.00 × 10⁹ Hz**,  c = **3.00 × 10⁸ m s⁻¹**'],
    ['FORMULA', 'λ = c / f = (3.00 × 10⁸) / (5.00 × 10⁹)'],
    ['RESULT', 'λ = **0.0600 m**  (**6.00 cm**)'],
    ['EM BAND', 'Between 10⁻³ m & 10⁻¹ m → **MICROWAVE**!'],
  ], { w: 720, stroke: IBPHY.sky });

  // 4. SHOWPIECE 2: Animated Inverse-Square Law Cone ('inv1')
  const inG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, inG);
  T(inG, 0, -182, 'INVERSE-SQUARE LAW:  I = P / (4πr²)  →  I ∝ 1/r²', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Point source at (-268, -28)
  const sx = -268, sy = -28;
  // Diverging cone rays
  E('line', { x1: sx, y1: sy, x2: 274, y2: -136, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, inG);
  E('line', { x1: sx, y1: sy, x2: 274, y2: 80, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, inG);
  // Expanding pulse arcs
  const pulses = [0, 1, 2].map(() => E('path', { d: '', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, opacity: 0 }, inG));
  E('circle', { cx: sx, cy: sy, r: 24, fill: glow('#FFE45C') }, inG);
  E('circle', { cx: sx, cy: sy, r: 11, fill: '#FFE45C', stroke: '#B45309', 'stroke-width': 2.5 }, inG);
  T(inG, sx, sy + 36, 'Point source', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(inG, sx, sy + 56, 'Power P', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1' });

  // Patch 1 at r (x = -120): 1x1 box (30 x 44)
  E('rect', { x: -135, y: -50, width: 30, height: 44, rx: 3, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, inG);
  T(inG, -120, -22, '1A', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(inG, -120, 88, 'r  →  I', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Patch 2 at 2r (x = +34): 2x2 grid (60 x 88)
  E('rect', { x: 4, y: -72, width: 60, height: 88, rx: 3, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, inG);
  E('line', { x1: 34, y1: -72, x2: 34, y2: 16, stroke: '#7DD3FC', 'stroke-width': 1.5 }, inG);
  E('line', { x1: 4, y1: -28, x2: 64, y2: -28, stroke: '#7DD3FC', 'stroke-width': 1.5 }, inG);
  T(inG, 34, -84, '4A', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(inG, 34, 88, '2r  →  I / 4', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Patch 3 at 3r (x = +206): 3x3 grid (90 x 132)
  E('rect', { x: 161, y: -94, width: 90, height: 132, rx: 3, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, inG);
  [191, 221].forEach(lx => E('line', { x1: lx, y1: -94, x2: lx, y2: 38, stroke: '#7DD3FC', 'stroke-width': 1.4 }, inG));
  [-50, -6].forEach(ly => E('line', { x1: 161, y1: ly, x2: 251, y2: ly, stroke: '#7DD3FC', 'stroke-width': 1.4 }, inG));
  T(inG, 206, -106, '9A', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(inG, 206, 88, '3r  →  I / 9', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom Solar Probe banner
  E('rect', { x: -326, y: 112, width: 652, height: 82, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, inG);
  T(inG, 0, 144, 'Intensity  I = P / A  (W m⁻²)   ·   Ratio shortcut:  I₂ / I₁ = (r₁ / r₂)²', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(inG, 0, 174, 'Solar probe: 900 W at 1 AU  →  5× farther (5 AU) = 900 / 25 = 36 W!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Inverse-square assumptions + Voyager 1 ('invLimit')
  const cLim = ibphyCard(d.fg,
    '**WHEN DOES I ∝ 1/r² BREAK DOWN?**\n• Requires an **isotropic point source** spreading in a **non-absorbing medium**!\n• **Collimated laser beams** barely diverge (nearly constant area → not 1/r²)\n• **Fog or murky water** absorbs energy on top of spreading\n• **Voyager 1** (23 W **focused beam**, >24 billion km): received **I ≈ 10⁻²² W m⁻²**!',
    { w: 715, size: 22, tab: 'ASSUMPTIONS & REAL SPACE', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#FFE45C' });

  // 6. Intensity-Amplitude Scaling Board ('amp1')
  const amG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, amG);
  T(amG, 0, -178, 'LINKING INTENSITY & AMPLITUDE:  I ∝ A²  →  A ∝ 1/r', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left wave at distance r (amp = 64, intensity = I)
  E('rect', { x: -326, y: -140, width: 312, height: 220, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, amG);
  T(amG, -170, -110, 'AT DISTANCE  r', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const aw1 = sineWave(amG, { w: 260, amp: 56, wl: 130, color: '#38BDF8', width: 4 });
  tr(aw1, -300, -24);
  T(amG, -170, 58, 'Intensity = I   ·   Amp = A₀', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right wave at distance 2r (amp = 28 = half!, intensity = I/4!)
  E('rect', { x: 14, y: -140, width: 312, height: 220, rx: 14, fill: 'rgba(86,214,155,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, amG);
  T(amG, 170, -110, 'AT DISTANCE  2r', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const aw2 = sineWave(amG, { w: 260, amp: 28, wl: 130, color: '#56D69B', width: 4 });
  tr(aw2, 40, -24);
  T(amG, 170, 58, 'Intensity = I/4   ·   Amp = A₀/2', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -326, y: 102, width: 652, height: 90, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, amG);
  T(amG, 0, 136, 'SHM oscillator energy E ∝ A²  ⇒  I ∝ A²   (I₂ / I₁ = (A₂ / A₁)²)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(amG, 0, 168, 'With spherical I ∝ 1/r²:  A ∝ √I ∝ 1/r  (2× r → ¼ I and ½ A)!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Loudspeaker Worked Example ('spkEx')
  const stSpk = ibphySteps(d.fg, 'ISOTROPIC LOUDSPEAKER (P = 12.0 W)', [
    ['AT r₁ = 2.0 m', 'I₁ = 12.0 / (16π) ≈ **0.239 W m⁻²**'],
    ['TO r₂ = 6.0 m', 'Distance triples:  r₂ / r₁ = **3**'],
    ['INTENSITY', 'By I ∝ 1/r²:  I₂ / I₁ = 1 / 3² = **1 / 9**'],
    ['AMPLITUDE', 'By I ∝ A²:  A₂ / A₁ = √(1/9) = **1 / 3**'],
  ], { w: 720, stroke: IBPHY.gold });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('spec1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('wifi1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('inv1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('invLimit') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('amp1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('spkEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(emG, at('em1') + 0.05, end('em1') + 0.25, 780, 385);
  d.pop(spG, at('spec1') + 0.05, end('spec1') + 0.25, 780, 385);
  d.pop(stWifi, at('wifi1') + 0.05, end('wifi1') + 0.25, 780, 385);
  d.pop(inG, at('inv1') + 0.05, end('inv1') + 0.25, 780, 385);
  d.pop(cLim, at('invLimit') + 0.05, end('invLimit') + 0.2, 785, 375);
  d.pop(amG, at('amp1') + 0.05, end('amp1') + 0.25, 780, 385);
  d.pop(stSpk, at('spkEx') + 0.05, end('spkEx') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    // Live transverse E & B EM wave
    if (t >= at('em1') && t <= end('em1') + 0.3) {
      const ph = (t - at('em1')) * 1.1;
      let dE = '', dB = '';
      for (let i = 0; i <= 72; i++) {
        const x = -280 + i * 7.8;
        const s = Math.sin(TAU * (i * 7.8 / 220 - ph));
        const ey = -18 - 74 * s;
        const bx = x - 26 * s, by = -18 + 38 * s;
        dE += (i ? 'L' : 'M') + x.toFixed(1) + ',' + ey.toFixed(1);
        dB += (i ? 'L' : 'M') + bx.toFixed(1) + ',' + by.toFixed(1);
      }
      attr(eWave, 'd', dE); attr(bWave, 'd', dB);
      eVecs.forEach(({ x, el }) => {
        const s = Math.sin(TAU * ((x + 280) / 220 - ph));
        attr(el, 'y2', -18 - 74 * s);
      });
      bVecs.forEach(({ x, el }) => {
        const s = Math.sin(TAU * ((x + 280) / 220 - ph));
        attr(el, 'x2', x - 26 * s); attr(el, 'y2', -18 + 38 * s);
      });
    }
    // Sweeping scanner across 7 EM bands
    if (t >= at('spec1') && t <= end('spec1') + 0.3) {
      const f = clamp((t - at('spec1')) / Math.max(2, end('spec1') - at('spec1')));
      const idx = Math.min(bands.length - 1, Math.floor(f * bands.length));
      const b = bands[idx];
      attr(scanBox, 'x', b.x); attr(scanBox, 'width', b.w);
    }
    if (t >= at('wifi1') && t <= end('wifi1') + 0.3) {
      const f = clamp((t - at('wifi1')) / Math.max(2, end('wifi1') - at('wifi1')));
      stWifi.step(1 + f * 3.6);
    }
    // Expanding spherical wavefront pulses inside inverse-square cone
    if (t >= at('inv1') && t <= end('inv1') + 0.3) {
      const dt = t - at('inv1');
      pulses.forEach((p, idx) => {
        const f = ((dt * 0.45) + idx / 3) % 1;
        const rad = 28 + f * 490;
        const ang = 0.195;
        const x1 = sx + rad * Math.cos(ang), y1 = sy - rad * Math.sin(ang);
        const x2 = sx + rad * Math.cos(ang), y2 = sy + rad * Math.sin(ang);
        attr(p, 'd', `M${x1.toFixed(1)},${y1.toFixed(1)} A${rad.toFixed(1)},${rad.toFixed(1)} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`);
        op(p, Math.sin(f * Math.PI) * 0.65);
      });
    }
    // Live waves in I ∝ A² panel
    if (t >= at('amp1') && t <= end('amp1') + 0.3) {
      const ph = ((t - at('amp1')) * 1.0) % 1;
      aw1.set({ phase: ph }); aw2.set({ phase: ph });
    }
    if (t >= at('spkEx') && t <= end('spkEx') + 0.3) {
      const f = clamp((t - at('spkEx')) / Math.max(2, end('spkEx') - at('spkEx')));
      stSpk.step(1 + f * 3.6);
    }
  };
});
