/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 4-blunder Theme B mock sheet ->
   Dr Lin 0/4 IB Mark Alert -> Vector's animated Kelvin vs Celsius Gauge Purge ->
   Flux's Latent Heat & Greenhouse card -> Quanta's Adiabatic & Carnot card ->
   Ethan's Paper 2 panic -> FRAME OF REFERENCE Episode 3: Always Use Kelvin! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 3: Always Use Kelvin!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · Theme B (SL + HL)', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "40 °C doubles 20 °C → radiated power jumps 16×!"\n2. "Melting stops warming → thermal energy vanishes!"\n3. "Greenhouse gases act like a reflective glass roof!"\n4. "[HL] Q = 0 compression: T fixed, work ON gas is +W!"',
    { w: 700, size: 22.5, tab: "ETHAN'S THEME B MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated Kelvin Gauge + First Law Sign Panel for Vector ('vec1')
  const kelvG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, kelvG);
  T(kelvG, 0, -162, 'CELSIUS TRAP PURGE — ALWAYS USE KELVIN!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 0.5 });

  // Left thermometer (20 C = 293 K) and right thermometer (40 C = 313 K)
  const th1 = thermometer(kelvG, 145, '#38BDF8'); tr(th1, -225, 25); th1.set(0.54);
  T(kelvG, -225, 62, '20 °C = 293 K', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const th2 = thermometer(kelvG, 145, '#F59E0B'); tr(th2, -65, 25); th2.set(0.64);
  T(kelvG, -65, 62, '40 °C = 313 K', { size: 19, weight: 800, anchor: 'middle', fill: '#F5B731' });

  arrow(kelvG, -182, -45, -110, -45, { color: '#FFE45C', width: 4, head: 13 });
  T(kelvG, -146, -62, '+6.8% T', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right comparison boxes: fake 16x crossed out vs real +30%
  const fakeBox = G(kelvG);
  E('rect', { x: 25, y: -125, width: 295, height: 74, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, fakeBox);
  T(fakeBox, 172, -92, 'Celsius ratio: (40/20)⁴', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(fakeBox, 172, -63, '= 16×  (WRONG!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const fakeX = cross(kelvG, 24, '#FF6B6B'); tr(fakeX, 172, -88);

  const realBox = G(kelvG);
  E('rect', { x: 25, y: -28, width: 295, height: 84, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, realBox);
  T(realBox, 172, 6, 'Kelvin ratio: (313/293)⁴', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(realBox, 172, 38, '= 1.30×  (+30% ONLY!)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom IB First Law sign bar
  E('rect', { x: -320, y: 112, width: 640, height: 70, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, kelvG);
  T(kelvG, 0, 144, 'IB First Law [HL]:  Q = ΔU + W', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kelvG, 0, 170, 'Expansion (work BY gas) → +W  ·  Compression (work ON gas) → −W', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const cFlux = ibphyCard(d.fg,
    '**PHASE CHANGE (B.1):**\n• Melting raises **intermolecular PE** at constant **KE (T)**!\n**ALBEDO & GREENHOUSE (B.2):**\n• Albedo **α** = reflected; absorbed = **(1 − α)**\n• Greenhouse gases **absorb & re-emit IR** in all directions!',
    { w: 700, size: 22.5, tab: 'B.1 & B.2 REALITY CHECK', tabCol: '#6D28D9', stroke: IBPHY.violet, boldFill: '#FFE45C' });

  const cQuanta = ibphyCard(d.fg,
    '**THERMODYNAMICS LOCKS [HL]:**\n• Adiabatic compression (**Q = 0**): **W < 0** → **ΔU = −W > 0** (heats up!)\n• Carnot ceiling **η = 1 − T_C / T_H** obeys **Kelvin ONLY**!\n• Ideal gas **PV = nRT** obeys **Kelvin ONLY**!',
    { w: 700, size: 23, tab: 'B.3 & B.4 RULES', tabCol: '#0F766E', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const cPanic = ibphyCard(d.fg,
    '**STOP THE MOCK!**\nRebuilding **B.1–B.4 Thermal, Gases & Thermo** before Paper 2!',
    { w: 660, size: 26, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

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
  d.pop(kelvG, at('vec1') + 0.06, end('vec1') + 0.2, 785, 375);
  d.pop(cFlux, at('flux1') + 0.08, end('flux1') + 0.2, 785, 365);
  d.pop(cQuanta, at('quanta1') + 0.08, end('quanta1') + 0.2, 785, 365);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('vec1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('vec1') && t < at('flux1')) {
      const p = P(t, at('vec1') + 0.45, 0.7, easeOut);
      op(fakeBox, 1 - 0.55 * p);
      op(fakeX, clamp(p * 2));
      tr(fakeX, 172, -88, 0.5 + 0.6 * clamp(p));
      op(realBox, clamp((p - 0.15) * 1.8));
    } else {
      op(fakeBox, 1); op(fakeX, 0); op(realBox, 1);
    }
  };
});
