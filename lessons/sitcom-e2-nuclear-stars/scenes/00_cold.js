/* Scene 0: Cold open (card: False). IB Physics Lab P1: Ethan's 5-blunder E.3-E.5 mock ->
   Dr Lin 0/4 IB Mark Alert -> Quanta's animated Iron-56 binding-energy climb ->
   Vector's Spontaneous Decay + Moderator vs Control Rods card ->
   Flux's Inverted HR Temperature + Mass-Lifetime card ->
   Ethan's Paper 2 reset -> FRAME OF REFERENCE Episode 10: Climb to Iron-56! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBPHY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibphyRoom(d.bg));
  d.add('title', ibphyTitle(d.bg, 'Episode 10: Climb to Iron-56!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const cLoc = pill('IB Physics Lab P1 · Singapore · E.3–E.5 Nuclear & Stars', { stroke: IBPHY.accent });

  const cEthan = ibphyCard(d.fg,
    '1. "Fission releases energy because binding energy decreases"\n2. "Heating uranium speeds up its half-life"\n3. "Control rods slow neutrons down in a reactor"\n4. "Hotter stars sit on the right & massive stars live longest!"',
    { w: 705, size: 22, tab: "ETHAN'S E.3–E.5 MOCK", tabCol: '#1D4ED8', stroke: IBPHY.accent, boldFill: '#FFE45C' });

  const stmp = ibphyStamp(d.fg, '0 / 4  IB MARK ALERT', '#EF4444');

  // Bespoke animated Quanta panel: climbing UP to Fe-56 / Ni-62 ('quanta1')
  const qG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, qG);
  T(qG, 0, -160, 'BINDING ENERGY REALITY CHECK — E.3 & E.4', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini binding-energy hill inside card
  E('rect', { x: -315, y: -130, width: 630, height: 215, rx: 14, fill: '#081326', stroke: '#14B8A6', 'stroke-width': 2.5 }, qG);
  E('line', { x1: -275, y1: 58, x2: 285, y2: 58, stroke: '#94A3B8', 'stroke-width': 2 }, qG);
  E('line', { x1: -275, y1: 58, x2: -275, y2: -108, stroke: '#94A3B8', 'stroke-width': 2 }, qG);
  T(qG, -284, -30, 'E_B/A', { size: 15, weight: 800, anchor: 'end', fill: '#BAE6FD' });
  T(qG, 275, 76, 'Nucleon number A', { size: 14, weight: 700, anchor: 'end', fill: '#94A3B8' });
  // Curve rising steeply left to peak at (-120, -76) then gently falling right to (255, -24)
  E('path', { d: 'M-266,40 L-252,-46 L-238,-18 L-215,-58 C-185,-72 -148,-80 -120,-80 C-40,-80 110,-52 255,-22', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, qG);
  E('circle', { cx: -120, cy: -80, r: 8, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, qG);
  T(qG, -120, -96, '⁵⁶Fe / ⁶²Ni PEAK (≈8.8 MeV)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Upward fusion and fission arrows
  arrow(qG, -246, 30, -155, -52, { color: '#56D69B', width: 4, head: 12 });
  T(qG, -210, 26, 'FUSION ↑', { size: 16, weight: 800, anchor: 'start', fill: '#56D69B' });
  arrow(qG, 225, -4, -78, -58, { color: '#FF6B6B', width: 4, head: 12 });
  T(qG, 115, 10, '← FISSION climbs UP', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Animated climbing beads on both slopes
  const fusBead = E('circle', { r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, qG);
  const fisBead = E('circle', { r: 7, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, qG);

  // Bottom bar
  E('rect', { x: -315, y: 102, width: 630, height: 78, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, qG);
  T(qG, 0, 134, 'BOTH fusion & fission INCREASE total binding energy!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(qG, 0, 164, 'Products are more tightly bound → rest mass DROPS → E = Δm c² released!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Vector comparison card ('vector1')
  const cVec = ibphyCompare(d.fg,
    { title: 'MODERATOR (H₂O / C)', body: '**SLOWS** fast neutrons to thermal speed (~0.025 eV)\nvia elastic collisions with **light** nuclei', col: IBPHY.sky },
    { title: 'CONTROL RODS (B / Cd)', body: '**ABSORB** neutrons to regulate or shut down the chain reaction\nDecay itself is **spontaneous** — heat changes NOTHING!', col: IBPHY.gold },
    { w: 710 });

  // Bespoke Flux HR & Lifetime card ('flux1')
  const fG = G(d.fg);
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, fG);
  T(fG, 0, -155, 'ASTROPHYSICS REALITY CHECK — E.5', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Inverted T-axis gradient bar
  E('rect', { x: -310, y: -120, width: 620, height: 86, rx: 14, fill: linGrad('#3B82F6', '#EF4444', false), stroke: '#FFFFFF', 'stroke-width': 2.5 }, fG);
  T(fG, -290, -84, '← HOT BLUE', { size: 20, weight: 800, anchor: 'start', fill: '#FFFFFF' });
  T(fG, -290, -54, '40 000 K (O/B)', { size: 17, weight: 700, anchor: 'start', fill: '#E0F2FE', font: FB });
  T(fG, 0, -70, 'INVERTED HR AXIS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fG, 290, -84, 'COOL RED →', { size: 20, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(fG, 290, -54, '3 000 K (K/M)', { size: 17, weight: 700, anchor: 'end', fill: '#FEE2E2', font: FB });
  // Mass-luminosity lifetime box
  E('rect', { x: -310, y: -12, width: 620, height: 184, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, fG);
  T(fG, 0, 28, 'Main Sequence:  L ∝ M³·⁵   ⇒   Lifetime  τ ∝ M / L ∝ M⁻²·⁵', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fG, 0, 74, 'More massive stars burn fuel FURIOUSLY — dying FAR SOONER!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fG, 0, 114, '10 M☉ blue O-star: burns out ~300× faster than the Sun', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(fG, 0, 148, 'Low-mass red dwarf: sips hydrogen for trillions of years!', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const cPanic = ibphyCard(d.fg,
    '**RESET THE GM TUBE & TELESCOPE!**\nRebuilding **E.3–E.5 Nuclear Physics & Astrophysics** before Paper 2!',
    { w: 680, size: 25, tab: 'PAPER 2 EMERGENCY', tabCol: '#B91C1C', stroke: IBPHY.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('ethan1') - 0.05, { set: 'room', cast: { ethan: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('lin1') - 0.05, { set: 'room', cast: { prof_lin: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, ethan: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('quanta1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('vector1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('flux1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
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
  d.lower('vector', at('vector1') + 0.1, 2.7);
  d.lower('flux', at('flux1') + 0.1, 2.7);
  d.shake(at('lin1') + 0.12, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cEthan, at('ethan1') + 0.08, end('ethan1') + 0.2, 780, 355);
  d.pop(stmp, at('lin1') + 0.12, end('lin1') + 0.25, 615, 290);
  d.pop(qG, at('quanta1') + 0.06, end('quanta1') + 0.2, 785, 375);
  d.pop(cVec, at('vector1') + 0.08, end('vector1') + 0.2, 785, 365);
  d.pop(fG, at('flux1') + 0.06, end('flux1') + 0.2, 785, 375);
  d.pop(cPanic, at('ethan2') + 0.06, end('ethan2') + 0.2, 775, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('lin1') && t < at('quanta1')) stmp.set(P(t, at('lin1') + 0.12, 0.35, linear));
    if (t >= at('quanta1') && t <= end('quanta1') + 0.3) {
      const f = ((t - at('quanta1')) * 0.52) % 1;
      attr(fusBead, 'cx', lerp(-252, -135, ease(f)));
      attr(fusBead, 'cy', lerp(24, -68, ease(f)));
      attr(fisBead, 'cx', lerp(240, -90, ease(f)));
      attr(fisBead, 'cy', lerp(-18, -74, ease(f)));
    }
  };
});
