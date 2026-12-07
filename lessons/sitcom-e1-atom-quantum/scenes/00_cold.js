/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 4-blunder E.1-E.2 mock ->
   Dr Lin 0/4 IB Mark Alert -> Quanta's 7300x alpha-vs-electron & constant nuclear density card ->
   Flux's One Photon One Electron card -> Vector's Massless Photon vs de Broglie Electron card ->
   Ethan's Paper 2 reset -> FRAME OF REFERENCE Episode 9: One Photon, One Electron! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 9: One Photon, One Electron!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · E.1–E.2 Atomic & Quantum', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "Alpha particles bounce back off orbiting electrons"\n2. "Brighter red light boosts photoelectron E_(k,max)"\n3. "Heavier nuclei pack more nucleons so they are denser"\n4. "Calculate an electron\'s energy with E = hc/λ"',
    { w: 695, size: 22.5, tab: "ETHAN'S E.1–E.2 MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated Quanta panel: 7300x mass ratio + constant nuclear density ('quanta1')
  const qG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, qG);
  T(qG, 0, -160, 'NUCLEAR REALITY CHECK — E.1 (SL & HL)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top demo: alpha bowling ball sweeping past tiny electron vs bouncing off heavy +79e gold nucleus
  E('rect', { x: -315, y: -125, width: 630, height: 185, rx: 14, fill: 'rgba(20,184,166,0.1)', stroke: '#14B8A6', 'stroke-width': 2.5 }, qG);
  T(qG, 0, -94, 'α-particle (+2e) is ~7300× heavier than an electron!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Tiny electron
  E('circle', { cx: -110, cy: -16, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, qG);
  T(qG, -110, 14, 'e⁻ (tiny)', { size: 15, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  // Heavy gold nucleus
  E('circle', { cx: 195, cy: -16, r: 28, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 3 }, qG);
  T(qG, 195, -9, '+79e', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(qG, 195, 34, 'Dense Gold Nucleus', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Animated alpha ball bouncing back off gold nucleus
  const qAlpha = G(qG);
  E('circle', { r: 14, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2 }, qAlpha);
  T(qAlpha, 0, 5, 'α', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  E('path', { d: 'M-265,-24 L140,-24 Q158,-24 158,-14 Q158,-4 -180,26', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5', opacity: 0.7 }, qG);

  // Bottom strip: constant nuclear density
  E('rect', { x: -315, y: 84, width: 630, height: 88, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, qG);
  T(qG, 0, 120, 'R = R₀ A¹/³  ⇒  V ∝ A  ⇒  A cancels in ρ = M / V!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(qG, 0, 152, 'ALL nuclei share ONE constant density (~2.3 × 10¹⁷ kg m⁻³)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Flux card ('flux1')
  const cFlux = ibphyCard(d.fg,
    '**ONE PHOTON, ONE ELECTRON (E.2 HL):**\n• Each photon carries discrete energy **E = hf**\n• Higher **intensity** = more photons per second (**photocurrent**)\n• Higher **frequency** = faster electrons (**E_(k,max)** & **V_s**)!',
    { w: 695, size: 23, tab: 'PHOTOELECTRIC RULE', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  // Vector comparison panel ('vector1')
  const cVec = ibphyCompare(d.fg,
    { title: 'MASSLESS PHOTON', body: 'Moves at **c** (m = 0)\nEnergy: **E = hf = hc/λ**\nMomentum: **p = h/λ**', col: IBPHY.gold },
    { title: 'MASSIVE ELECTRON', body: 'Rest mass **m_e** (v < c)\nWavelength: **λ = h/p**\n**λ = h / √(2mE_k)** — NOT hc/E!', col: IBPHY.sky },
    { w: 700 });

  const cPanic = ibphyCard(d.fg,
    '**RESET THE LAB BENCH!**\nRebuilding **E.1–E.2 Atomic & Quantum Physics** before Paper 2!',
    { w: 660, size: 26, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('quanta1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('vector1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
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
  d.lower('quanta', at('quanta1') + 0.1, 2.7);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.lower('vector', at('vector1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 775, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(qG, at('quanta1') + 0.06, end('quanta1') + 0.2, 785, 375);
  d.pop(cFlux, at('flux1') + 0.08, end('flux1') + 0.2, 785, 365);
  d.pop(cVec, at('vector1') + 0.08, end('vector1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('quanta1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('quanta1') && t <= end('quanta1') + 0.3) {
      const f = ((t - at('quanta1')) * 0.55) % 1;
      let ax, ay;
      if (f < 0.52) {
        const u = f / 0.52;
        ax = lerp(-265, 148, easeOut(u));
        ay = -24;
      } else {
        const u = (f - 0.52) / 0.48;
        ax = lerp(148, -190, easeIn(u));
        ay = lerp(-12, 26, u);
      }
      tr(qAlpha, ax, ay);
    }
  };
});
