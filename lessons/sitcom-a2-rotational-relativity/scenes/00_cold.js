/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 4 HL traps ->
   Dr Lin 0/4 HL Mark Alert -> Vector's animated mini ramp race & N m ≠ J badge ->
   Flux's Proper Time TINY / Proper Length LONG card -> Quanta's animated Minkowski scissors ->
   Ethan panic -> FRAME OF REFERENCE Episode 2 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 2: Spin Faster, Tick Slower'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · IB DP Physics 2025 [HL]', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "Torque = 10 J (and plug rpm straight in!)"\n2. "My heavy hollow hoop beats that cylinder"\n3. "Moving clocks give Δt = Δt₀ / γ"\n4. "S′ simultaneity lines stay flat horizontal"',
    { w: 695, size: 24, tab: "ETHAN'S HL PREDICTIONS", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  HL MARK ALERT', '#EF4444');

  // Vector bespoke animated preview: mini ramp race + N m != J ('vector1')
  const vecG = G(d.fg);
  E('rect', { x: -345, y: -198, width: 690, height: 396, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, vecG);
  T(vecG, 0, -152, 'A.4 RIGID BODY REALITY CHECK [HL]', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Mini incline
  E('polygon', { points: '-290,48 270,48 -290,-108', fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3 }, vecG);
  // Solid cylinder rolling ahead
  const cylG = G(vecG);
  E('circle', { r: 22, fill: ball('#38BDF8', '#1D4ED8'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, cylG);
  E('line', { x1: -18, y1: 0, x2: 18, y2: 0, stroke: '#FFFFFF', 'stroke-width': 2.5 }, cylG);
  E('line', { x1: 0, y1: -18, x2: 0, y2: 18, stroke: '#FFFFFF', 'stroke-width': 2.5 }, cylG);
  // Thin hoop trailing behind
  const hoopG = G(vecG);
  E('circle', { r: 22, fill: 'none', stroke: '#F97316', 'stroke-width': 6 }, hoopG);
  E('line', { x1: -16, y1: 0, x2: 16, y2: 0, stroke: '#FDBA74', 'stroke-width': 2 }, hoopG);
  T(vecG, 130, -108, 'Solid cylinder (c = 1/2) WINS!', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vecG, 130, -76, 'Thin hoop (c = 1) trails behind!', { size: 19, weight: 700, anchor: 'middle', fill: '#FB923C', font: FB });
  const nmChip = chip(vecG, 'TORQUE UNIT = N m   (NEVER JOULES!)', { size: 21, fill: '#7F1D1D', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(nmChip, 0, 126);

  // Flux card ('flux1')
  const cFlux = ibphyCard(d.fg,
    '**INVARIANT LIGHT SPEED c:**\nSame in EVERY inertial frame!\n• **Proper Time is TINY** → **Δt = γΔt₀**  (≥ Δt₀)\n• **Proper Length is LONG** → **L = L₀ / γ**  (≤ L₀)',
    { w: 695, size: 24, tab: 'A.5 RELATIVITY RULE [HL]', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  // Quanta bespoke animated Minkowski scissor preview ('quanta1')
  const qG = G(d.fg);
  E('rect', { x: -345, y: -198, width: 690, height: 396, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, qG);
  T(qG, 0, -152, 'MINKOWSKI SPACETIME SCISSORS [HL]', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Origin at (-120, 120) inside qG
  E('line', { x1: -240, y1: 120, x2: 140, y2: 120, stroke: '#94A3B8', 'stroke-width': 3 }, qG);
  E('line', { x1: -120, y1: 155, x2: -120, y2: -115, stroke: '#94A3B8', 'stroke-width': 3 }, qG);
  T(qG, 152, 126, 'x', { size: 22, weight: 800, fill: '#CBD5E1' });
  T(qG, -120, -125, 'ct', { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  // 45° light cone
  E('line', { x1: -120, y1: 120, x2: 100, y2: -100, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, qG);
  T(qG, 106, -98, '45° light', { size: 18, weight: 800, fill: '#FFE45C' });
  // Animated scissoring ct' and x' lines
  const qCtP = E('line', { x1: -120, y1: 120, x2: -120, y2: -95, stroke: '#38BDF8', 'stroke-width': 4 }, qG);
  const qXP = E('line', { x1: -120, y1: 120, x2: 95, y2: 120, stroke: '#38BDF8', 'stroke-width': 4 }, qG);
  const qSim = E('line', { x1: -95, y1: 25, x2: 115, y2: -45, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, qG);
  const qCtLbl = T(qG, -35, -75, "ct′", { size: 22, weight: 800, fill: '#38BDF8' });
  const qXLbl = T(qG, 100, 48, "x′", { size: 22, weight: 800, fill: '#38BDF8' });
  // Right callout inside qG
  E('rect', { x: 165, y: -95, width: 160, height: 195, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, qG);
  T(qG, 245, -52, 'BOTH TILT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(qG, 245, -20, 'θ = tan⁻¹(v/c)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qG, 245, 22, 'Simultaneity\nin S′ runs\nPARALLEL\nto x′!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const cPanic = ibphyCard(d.fg,
    '**STOP THE TAPE!**\nRebuilding **A.4 Rigid Bodies** & **A.5 Relativity [HL]** before the mock!',
    { w: 665, size: 26, tab: 'HL MOCK EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('vector1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('quanta1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('ethan2') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ethan: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      prof_lin: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      vector: { x: 600, y: 635, s: 0.45, mood: 'happy' },
      flux: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      quanta: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('ethan', at('ethan1') + 0.1, 2.7);
  d.lower('prof_lin', at('lin1') + 0.1, 2.6);
  d.lower('vector', at('vector1') + 0.1, 2.7);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.lower('quanta', at('quanta1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);
  d.shake(at('vector1') + 0.2, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 775, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(vecG, at('vector1') + 0.06, end('vector1') + 0.2, 785, 365);
  d.pop(cFlux, at('flux1') + 0.08, end('flux1') + 0.2, 785, 365);
  d.pop(qG, at('quanta1') + 0.06, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('vector1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('vector1') && t < at('flux1')) {
      const p = clamp((t - at('vector1')) / Math.max(1, end('vector1') - at('vector1')));
      const qCyl = ease(clamp(p * 1.15)), qHoop = ease(clamp(p * 0.78));
      // slope from (-265,-118) to (230,20)
      const cx = lerp(-265, 230, qCyl), cy = lerp(-118, 20, qCyl);
      const hx = lerp(-265, 230, qHoop), hy = lerp(-118, 20, qHoop);
      tr(cylG, cx, cy, 1, qCyl * 620);
      tr(hoopG, hx, hy, 1, qHoop * 620);
    }
    if (t >= at('quanta1') && t < at('ethan2')) {
      const p = ease(clamp((t - at('quanta1')) / Math.max(1, (end('quanta1') - at('quanta1')) * 0.85)));
      const beta = lerp(0.05, 0.58, p);
      const len = 215;
      const cpx = -120 + len * beta, cpy = 120 - len;
      const xpx = -120 + len, xpy = 120 - len * beta;
      attr(qCtP, 'x2', cpx); attr(qCtP, 'y2', cpy);
      attr(qXP, 'x2', xpx); attr(qXP, 'y2', xpy);
      attr(qCtLbl, 'x', cpx + 12); attr(qCtLbl, 'y', cpy + 8);
      attr(qXLbl, 'x', xpx + 10); attr(qXLbl, 'y', xpy + 6);
      // Parallel to x' simultaneity line
      attr(qSim, 'x1', -115); attr(qSim, 'y1', 20);
      attr(qSim, 'x2', 95); attr(qSim, 'y2', 20 - 210 * beta);
    }
  };
});
