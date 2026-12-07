/* Scene 6: Save yourself some marks (3 high-yield E.3-E.5 memory hooks +
   6 rapid confessional IB examiner traps covering all 7 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree E.3–E.5 memory hooks + six SL & HL examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**MRP vs BPR [SL]:** **Mass** = Reactants − Products · **Binding Energy** = Products − Reactants!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**Reactor Roles [SL]:** **Moderator** Makes neutrons **Mellow** (slows) · **Control rods Catch** (absorb)!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });
  const hk3 = ibphyCard(d.fg, '**HR Classes [SL]:** **Oh Be A Fine Girl/Guy, Kiss Me** (O–B–A–F–G–K–M: **HOT LEFT → COOL RIGHT**)!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 [SL] · BG & D.P.', '✗  Halving raw GM counts without subtracting background, or rounding masses early\n✓  **Subtract background FIRST** (add back at end) · Keep **5 decimal places**!'],
    ['t2', 'TRAP 2 [SL] · BE & HEAT', '✗  Saying fission/fusion lowers BE, or claiming heat speeds up half-life\n✓  Total **BE INCREASES** (mass drops) · Decay is **spontaneous** (heat = zero effect)!'],
    ['t3', 'TRAP 3 [HL] · DECAY LAW', '✗  Using days⁻¹ in A = λN for Bq, keeping minus on λ, or mixing N with N₀ − N\n✓  Use **s⁻¹** for Bq · **λ is positive** · **N** = remaining, **N₀ − N** = decayed!'],
    ['t4', 'TRAP 4 [SL] · REACTOR', '✗  Swapping moderator with control rods, or multiplying P_elec by efficiency\n✓  Moderator **slows**; control rods **absorb** · Write **P_th = P_elec / η** (DIVIDE)!'],
    ['t5', 'TRAP 5 [SL] · PARALLAX', '✗  Plugging parsecs straight into b = L/(4πd²), or using full 6-month shift for p\n✓  Convert **1 pc = 3.09 × 10¹⁶ m** · Parallax **p** is **HALF** the 6-month shift!'],
    ['t6', 'TRAP 6 [SL] · HR & LIFE', '✗  Reading HR temperature left-to-right, or thinking massive stars live longer\n✓  **HOT LEFT, COOL RIGHT** · Main sequence **L ∝ M³·⁵** ⇒ **τ ∝ M⁻²·⁵** (shorter)!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 720, size: 21, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
