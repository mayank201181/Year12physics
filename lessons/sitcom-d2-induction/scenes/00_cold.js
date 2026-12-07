/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 5-blunder HL D.4 mock sheet ->
   Dr Lin 0/5 HL Induction Alert -> Flux's SHOWPIECE animated Tilted Coil & 90°-Shifted Wave Preview
   (static B = ZERO EMF, θ to normal) -> Vector's 180° Flip & Lenz Energy Conservation card ->
   Quanta's Eddy Braking Terminal Speed & AC Generator 2f Scaling card -> Ethan's Paper 2 panic ->
   FRAME OF REFERENCE Episode 8 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 8: Change It or Lose It!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · Theme D.4 [HL]', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "A 10 T static MRI field induces huge voltage"\n2. "Plug the plane angle directly into Φ = BA cos θ"\n3. "Flipping a coil 180° gives zero flux change"\n4. "Copper pipes make falling magnets hover still"\n5. "Doubling generator speed only doubles frequency"',
    { w: 700, size: 22.5, tab: "ETHAN'S D.4 [HL] MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 5  HL INDUCTION ALERT', '#EF4444');

  // Showpiece cold-open panel for Flux ('flux1'): Animated Changing Flux & Normal Rule Preview
  const fluxG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, fluxG);
  T(fluxG, 0, -176, 'CHANGE IT OR LOSE IT!  ·  FARADAY & NORMAL RULE [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Live tilted coil + uniform B lines + normal vector
  E('rect', { x: -322, y: -138, width: 332, height: 256, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#334155', 'stroke-width': 1.5 }, fluxG);
  T(fluxG, -156, -110, 'Uniform B-field (rightward)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  for (let i = 0; i < 4; i++) {
    const yy = -74 + i * 44;
    E('line', { x1: -298, y1: yy, x2: -18, y2: yy, stroke: '#38BDF8', 'stroke-width': 2, opacity: 0.65 }, fluxG);
    E('polygon', { points: `-14,${yy} -24,${yy - 5} -24,${yy + 5}`, fill: '#38BDF8', opacity: 0.8 }, fluxG);
  }
  const cx0 = -160, cy0 = -8;
  const coilGrp = G(fluxG); tr(coilGrp, cx0, cy0);
  E('ellipse', { cx: 0, cy: 0, rx: 18, ry: 66, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 4.5 }, coilGrp);
  // Normal vector arrow (perpendicular to coil ellipse, pointing along +x in coil frame)
  E('line', { x1: 0, y1: 0, x2: 78, y2: 0, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, coilGrp);
  E('polygon', { points: '86,0 74,-6 74,6', fill: '#FF6B6B' }, coilGrp);
  T(coilGrp, 62, -12, 'n', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const fluxRead = T(fluxG, -156, 98, 'Φ = BA cos θ', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right callout column
  E('rect', { x: 28, y: -138, width: 296, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 176, -104, 'D.4 REALITY CHECK', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fluxG, 176, -66, '• Static 10 T MRI → ε = 0 V!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(fluxG, 176, -34, '• Only Δ(NΦ)/Δt induces ε', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 50, y1: -10, x2: 302, y2: -10, stroke: '#475569', 'stroke-width': 2 }, fluxG);
  T(fluxG, 176, 22, 'N-C-N Geometry Rule:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fluxG, 176, 52, 'θ = angle to NORMAL n', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fluxG, 176, 82, 'NEVER the coil plane!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(fluxG, 176, 106, '(Plane angle α → θ = 90° − α)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Bottom strip
  E('rect', { x: -322, y: 136, width: 646, height: 56, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, fluxG);
  T(fluxG, 1, 170, 'ε = −N (ΔΦ / Δt)  ·  No flux change = ZERO induced EMF!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cVec = ibphyCard(d.fg,
    '**180° FLIP & LENZ ENERGY LAW [HL]:**\n• Flux is **signed**: flipping **180°** goes **+NBA → −NBA** (**|Δ(NΦ)| = 2NBA**!)\n• Faraday minus sign = **Lenz’s law**: opposes the **CHANGE** in flux\n• Forbids perpetual motion — guarantees **conservation of energy**!',
    { w: 700, size: 22, tab: 'LENZ & SIGN GUARD', tabCol: '#B45309', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**EDDY BRAKING & AC GENERATORS [HL]:**\n• Copper-pipe eddy braking obeys **F_B ∝ v** → slow **terminal speed v_T**, never hover!\n• Doubling generator spin **f → 2f** doubles **BOTH** frequency AND peak EMF!\n• **ε₀ = NBAω = 2πfNBA** (**90° out of phase** with flux linkage!)',
    { w: 700, size: 21.5, tab: 'ENERGY & WAVE GUARD', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**UNPLUG THE SOLENOID!**\nRebuilding **Theme D.4 Electromagnetic Induction [HL]** before Paper 2!',
    { w: 680, size: 25, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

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
      const deg = -60 * wave(t - at('flux1'), 3.2);
      tr(coilGrp, cx0, cy0, 1, deg);
      const th = Math.round(Math.abs(deg));
      const cval = Math.cos(th * Math.PI / 180).toFixed(2);
      setText(fluxRead, `θ = ${th}°  →  Φ = ${cval} BA`);
    }
  };
});
