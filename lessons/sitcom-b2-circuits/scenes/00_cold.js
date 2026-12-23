/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 4-trap B.5 Circuits mock sheet ->
   Dr Lin 0/4 IB Mark Alert -> Flux's animated Chord-vs-Tangent I-V curve + Charge/Volts banner ->
   Vector's Reciprocal/Radius/Power card -> Quanta's Reversed Cell & Meter Loading card ->
   Ethan's Paper 2 panic -> FRAME OF REFERENCE Episode 4: Charge Stays, Volts Drop! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 4: Charge Stays, Volts Drop!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · IB DP Physics 2025', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "Current gets used up passing through lamps"\n2. "Lamp resistance = 1 / tangent slope on I–V"\n3. "1/R_p = 1/4 + 1/12 = 1/3 → R_p = 0.33 Ω"\n4. "Flipping a cell subtracts its internal r too"',
    { w: 695, size: 23.5, tab: "ETHAN'S B.5 CIRCUITS MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Showpiece cold-open panel for Flux ('flux1'): Chord vs Tangent on I-V curve
  const chordG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, chordG);
  T(chordG, 0, -162, 'CHARGE STAYS, VOLTS DROP · CHORD RATIO R = V / I', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini axes (origin at -240, 88; x to 40; y up to -110)
  E('line', { x1: -240, y1: 88, x2: 50, y2: 88, stroke: '#94A3B8', 'stroke-width': 3 }, chordG);
  E('line', { x1: -240, y1: 88, x2: -240, y2: -115, stroke: '#94A3B8', 'stroke-width': 3 }, chordG);
  T(chordG, 62, 94, 'V', { size: 20, weight: 800, fill: '#E2E8F0' });
  T(chordG, -252, -108, 'I', { size: 20, weight: 800, anchor: 'end', fill: '#E2E8F0' });

  // Filament lamp curve (concave down in Q1)
  E('path', { d: 'M-240,88 C-170,-12 -75,-62 28,-74', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linecap': 'round' }, chordG);
  // Point P on curve at (-30, -64)
  const ptX = -30, ptY = -64;
  // Green chord from origin (-240, 88) to (-30, -64)
  const chordLine = E('line', { x1: -240, y1: 88, x2: ptX, y2: ptY, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, chordG);
  // Red local tangent line passing through (-30, -64) with flat slope
  const tanG = G(chordG);
  E('line', { x1: -145, y1: -42, x2: 50, y2: -80, stroke: '#FF6B6B', 'stroke-width': 4 }, tanG);
  T(tanG, -88, -86, 'tangent (WRONG)', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const tanX = cross(chordG, 18, '#FF6B6B'); tr(tanX, -82, -55);

  E('circle', { cx: ptX, cy: ptY, r: 7, fill: '#FFFFFF', stroke: '#56D69B', 'stroke-width': 3 }, chordG);
  T(chordG, -96, 54, 'Chord: R = V/I ✓', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right callout box
  E('rect', { x: 90, y: -110, width: 236, height: 204, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2 }, chordG);
  T(chordG, 208, -72, 'B.5 BEDROCK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chordG, 208, -32, '• Charge conserved', { size: 17.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(chordG, 208, -2, '  (ΣI = 0 at a junction)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(chordG, 208, 36, '• Energy drops as V', { size: 17.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(chordG, 208, 66, '  (ΣV = 0 around loop)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom strip
  E('rect', { x: -320, y: 124, width: 640, height: 60, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, chordG);
  T(chordG, 0, 161, 'Non-ohmic resistance is ALWAYS R = V / I — NEVER 1 / (dI/dV)!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cVec = ibphyCard(d.fg,
    '**CIRCUIT DISCIPLINE:**\n• Invert **1/R_p** at the final step (**R_p < smallest branch**!)\n• Convert **mm → m** and halve diameter **BEFORE** squaring!\n• **Series** (same I): **P = I²R** · **Parallel** (same V): **P = V²/R**!',
    { w: 700, size: 23, tab: 'RESISTORS & POWER', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**REAL CELLS & DIVIDERS:**\n• Reversed cell subtracts **EMF (ε₁ − ε₂)**\n• Internal resistances **ALWAYS ADD (r₁ + r₂)**!\n• Real voltmeters & loads pull divider **V_out DOWN**!',
    { w: 700, size: 23.5, tab: 'REAL-CIRCUIT RULES', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**UNPLUG THE MOCK!**\nRebuilding **Theme B.5 Electrical Circuits** before Paper 2!',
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
  d.pop(chordG, at('flux1') + 0.06, end('flux1') + 0.2, 785, 375);
  d.pop(cVec, at('vec1') + 0.08, end('vec1') + 0.2, 785, 365);
  d.pop(cQuanta, at('quanta1') + 0.08, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('flux1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('flux1') && t < at('vec1')) {
      const p = P(t, at('flux1') + 1.2, 0.7, easeOut);
      op(tanG, 1 - 0.65 * p);
      op(tanX, clamp(p * 2));
      tr(tanX, -82, -55, 0.5 + 0.55 * clamp(p));
      op(chordLine, 0.4 + 0.6 * clamp(p * 2));
    } else {
      op(tanG, 1); op(tanX, 0); op(chordLine, 1);
    }
  };
});
