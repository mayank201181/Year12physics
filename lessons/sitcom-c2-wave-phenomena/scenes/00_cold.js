/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 5-trap C.3–C.5 mock sheet ->
   Dr Lin 0/5 IB Mark Alert -> Flux's animated Snell Normal & Wavefront panel + HL θ=λ/b badge ->
   Vector's Standing Waves & Odd-Only Pipes card -> Quanta's Redshift & HL Doppler Sign card ->
   Ethan's Paper 2 laser panic -> FRAME OF REFERENCE Episode 6 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 6: Bend to the Normal, Mind the Shift!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · IB DP Physics 2025', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "Glass lowers frequency & TIR works air → glass"\n2. "Single-slit θ = λ/b is full width in degrees"\n3. "Adjacent nodes on a string sit 1λ apart"\n4. "Open–closed pipe next mode is 2f₁"\n5. "Approaching siren uses v + u_s underneath"',
    { w: 700, size: 22.5, tab: "ETHAN'S C.3–C.5 MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 5  IB MARK ALERT', '#EF4444');

  // Showpiece cold-open panel for Flux ('flux1'): Animated Snell normal + compressed glass wavefronts
  const fluxG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, fluxG);
  T(fluxG, 0, -170, 'REFRACTION NORMAL · FREQUENCY f NEVER CHANGES!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Air / Glass box (x=-315..35, y=-132..118)
  E('rect', { x: -315, y: -132, width: 350, height: 125, fill: 'rgba(56,189,248,0.08)' }, fluxG);
  E('rect', { x: -315, y: -7, width: 350, height: 125, fill: 'rgba(56,189,248,0.24)' }, fluxG);
  E('line', { x1: -315, y1: -7, x2: 35, y2: -7, stroke: '#38BDF8', 'stroke-width': 3 }, fluxG);
  T(fluxG, -302, -108, 'Air (n₁ = 1.00, λ₁)', { size: 15.5, weight: 800, fill: '#BAE6FD' });
  T(fluxG, -302, 102, 'Glass (n₂ = 1.50, λ₂ < λ₁)', { size: 15.5, weight: 800, fill: '#38BDF8' });

  // Normal line
  E('line', { x1: -140, y1: -124, x2: -140, y2: 110, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, fluxG);
  T(fluxG, -130, -110, 'Normal', { size: 15, weight: 800, fill: '#FFE45C' });

  // Incident ray & refracted ray (bends towards normal)
  E('line', { x1: -245, y1: -112, x2: -140, y2: -7, stroke: '#FF6B6B', 'stroke-width': 4 }, fluxG);
  E('line', { x1: -140, y1: -7, x2: -86, y2: 102, stroke: '#FF6B6B', 'stroke-width': 4 }, fluxG);

  // Moving incident & refracted wavefront bars
  const incWfs = [], refWfs = [];
  for (let i = 0; i < 4; i++) {
    incWfs.push(E('line', { stroke: '#38BDF8', 'stroke-width': 3, 'stroke-linecap': 'round' }, fluxG));
    refWfs.push(E('line', { stroke: '#56D69B', 'stroke-width': 3, 'stroke-linecap': 'round' }, fluxG));
  }

  // Angle arcs & labels
  E('path', { d: 'M-140,-52 A45,45 0 0 0 -172,-39', fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, fluxG);
  T(fluxG, -162, -56, 'θ₁', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-140,42 A49,49 0 0 0 -118,37', fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, fluxG);
  T(fluxG, -121, 64, 'θ₂', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Wrong surface angle crossed out
  const wrongAng = G(fluxG);
  T(wrongAng, -245, -18, 'surface angle ✗', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right callout column
  E('rect', { x: 64, y: -132, width: 256, height: 250, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 192, -96, 'C.3 CHECKLIST', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fluxG, 192, -58, '• f stays CONSTANT', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fluxG, 192, -26, '• Angles to NORMAL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(fluxG, 192, 6, '• TIR needs n₁ > n₂', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCD34D', font: FB });
  T(fluxG, 192, 46, '[HL] Single-Slit:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(fluxG, 192, 74, 'θ = λ/b = 1st MIN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fluxG, 192, 100, '(RADIANS, half-width!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom strip
  E('rect', { x: -320, y: 136, width: 640, height: 54, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 0, 170, 'Fast-to-Slow Towards · Slow-to-Fast Away · Central width = 2λ/b!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cVec = ibphyCard(d.fg,
    '**C.4 STANDING WAVES & PIPES:**\n• **ZERO net energy transfer** along a standing wave\n• Adjacent nodes sit **λ / 2** apart (NEVER 1λ!)\n• Open–closed pipes allow **ODD harmonics ONLY (1, 3, 5)**!',
    { w: 700, size: 23, tab: 'STANDING WAVES', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**C.5 DOPPLER EFFECT (SL & HL):**\n• **[SL]** Receding galaxy → longer **λ** (**redshift**, **Δλ/λ ≈ v/c**)\n• **[HL]** Approaching siren: **f\' = f · v / (v − u_s)** (**HIGHER f\'**!)\n• Moving source & observer give **different** sound shifts!',
    { w: 700, size: 23, tab: 'DOPPLER SIGN GUARD', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**KILL THE LASER BEAM!**\nRebuilding **Theme C.3–C.5 Waves & Doppler** before Paper 2!',
    { w: 660, size: 26, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('vec1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('quanta1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('ethan2') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ethan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      prof_lin: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      vector: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      flux: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      quanta: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('ethan', at('ethan1') + 0.1, 2.7);
  d.lower('prof_lin', at('lin1') + 0.1, 2.6);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.lower('vector', at('vec1') + 0.1, 2.7);
  d.lower('quanta', at('quanta1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);
  d.shake(at('flux1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 775, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(fluxG, at('flux1') + 0.06, end('flux1') + 0.2, 785, 375);
  d.pop(cVec, at('vec1') + 0.08, end('vec1') + 0.2, 785, 365);
  d.pop(cQuanta, at('quanta1') + 0.08, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('flux1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('flux1') && t < at('vec1')) {
      const ph = ((t - at('flux1')) * 0.7) % 1;
      // Incident ray unit dir: (0.707, 0.707), perp: (-0.707, 0.707)
      incWfs.forEach((ln, i) => {
        const s = ((i + ph) / 4);
        const cx = lerp(-235, -148, s), cy = lerp(-102, -15, s);
        attr(ln, 'x1', cx - 18); attr(ln, 'y1', cy + 18);
        attr(ln, 'x2', cx + 18); attr(ln, 'y2', cy - 18);
        op(ln, Math.min(1, s * 5, (1 - s) * 5));
      });
      // Refracted ray unit dir: (0.444, 0.896), perp: (-0.896, 0.444)
      refWfs.forEach((ln, i) => {
        const s = ((i + ph) / 4);
        const cx = lerp(-134, -90, s), cy = lerp(5, 94, s);
        attr(ln, 'x1', cx - 22); attr(ln, 'y1', cy + 11);
        attr(ln, 'x2', cx + 22); attr(ln, 'y2', cy - 11);
        op(ln, Math.min(1, s * 5, (1 - s) * 5));
      });
    }
  };
});
