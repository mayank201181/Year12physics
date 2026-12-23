/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 4-trap Theme A mock sheet ->
   Dr Lin 0/4 IB Mark Alert -> Vector's animated FBD Real-Forces-Only Purge ->
   Flux's Projectile Peak & Rebound Sign-Flip card -> Quanta's Momentum & Energy overview ->
   Ethan's Paper 2 panic -> FRAME OF REFERENCE Episode 1: Real Forces Only! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 1: Real Forces Only!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · IB DP Physics 2025', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "At a projectile\'s peak: v = 0 and a = 0"\n2. "Static friction always equals μ_s F_N"\n3. "Draw centrifugal force on circular FBDs"\n4. "Same-speed rebound gives Δp = 0"',
    { w: 690, size: 24, tab: "ETHAN'S THEME A MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated FBD Purge Panel for Vector ('vec1')
  const fbdG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, fbdG);
  T(fbdG, 0, -158, 'FREE-BODY DIAGRAM PURGE — REAL FORCES ONLY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Central isolated mass
  E('circle', { cx: -90, cy: -18, r: 34, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 3 }, fbdG);
  T(fbdG, -90, -10, 'm', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Real forces (green)
  arrow(fbdG, -90, -54, -90, -124, { color: '#56D69B', width: 5, head: 15 });
  T(fbdG, -90, -132, 'F_N (real)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(fbdG, -90, 18, -90, 88, { color: '#56D69B', width: 5, head: 15 });
  T(fbdG, -90, 112, 'mg (real)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  arrow(fbdG, -126, -18, -222, -18, { color: '#56D69B', width: 5, head: 15 });
  T(fbdG, -228, -32, 'T (inward real)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Fake "centrifugal" arrow that gets crossed out & fades
  const fakeG = G(fbdG);
  arrow(fakeG, -54, -18, 66, -18, { color: '#FF6B6B', width: 5, head: 15 });
  T(fakeG, 74, -12, 'centrifugal / ma', { size: 18, weight: 800, anchor: 'start', fill: '#FF6B6B' });
  const fakeX = cross(fbdG, 22, '#FF6B6B'); tr(fakeX, 20, -18);

  // Right-bottom static friction box
  E('rect', { x: -315, y: 126, width: 630, height: 58, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, fbdG);
  T(fbdG, 0, 162, 'Self-adjusting static friction:  F_f ≤ μ_s F_N  (NOT always max!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cFlux = ibphyCard(d.fg,
    '**PROJECTILE PEAK (NO DRAG):**\n• Only **v_y = 0** — sideways **v_x = u cos θ** continues!\n• Acceleration is STILL **g = 9.81 m s⁻²** downwards!\n**REBOUND SIGN FLIP:**\n• Reversing velocity **doubles** impulse: **Δp = m(v − (−u))**!',
    { w: 695, size: 23, tab: 'PEAK & SIGN-FLIP CHECK', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**CONSERVATION LOCKS:**\n• Isolated linear momentum **p** conserved in **ALL** collisions\n• Mechanical energy (**E_k + E_p + E_H**) skips curved paths\n• IB Data Booklet: **g = 9.8 m s⁻²**, not 10 (we use 9.81)',
    { w: 695, size: 24, tab: 'IB THEME A RULES', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**STOP THE MOCK!**\nRebuilding **A.1–A.3 Mechanics** cleanly before Paper 2!',
    { w: 650, size: 27, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('vec1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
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
  d.lower('vector', at('vec1') + 0.1, 2.7);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.lower('quanta', at('quanta1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);
  d.shake(at('vec1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 775, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(fbdG, at('vec1') + 0.06, end('vec1') + 0.2, 785, 370);
  d.pop(cFlux, at('flux1') + 0.08, end('flux1') + 0.2, 785, 365);
  d.pop(cQuanta, at('quanta1') + 0.08, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('vec1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('vec1') && t < at('flux1')) {
      const p = P(t, at('vec1') + 0.55, 0.7, easeOut);
      op(fakeG, 1 - 0.65 * p);
      op(fakeX, clamp(p * 2));
      tr(fakeX, 20, -18, 0.5 + 0.6 * clamp(p));
    } else {
      op(fakeG, 1);
      op(fakeX, 0);
    }
  };
});
