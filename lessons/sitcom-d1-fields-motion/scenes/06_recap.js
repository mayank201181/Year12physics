/* Scene 6: Save yourself some marks (3 high-yield Theme D.1–D.3 memory hooks +
   6 rapid confessional IB examiner traps covering every examMistake in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree D.1–D.3 memory hooks + six Paper 1 & 2 examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**FBI Left-Hand Rule:** Thumb = **Force**, 1st = **B-field**, 2nd = **+Current I** (flip for e⁻!)', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**[HL] Scalar Potential = Single r** (**V_g, V_e, E_p**) · **Vector Field/Force = Squared r²**!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.violet, boldFill: '#A78BFA' });
  const hk3 = ibphyCard(d.fg, '**Parallel Currents:** **Same = Friends (ATTRACT)** · **Opposite = Foes (REPEL)**!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · RADIUS & SI UNITS', '✗  Using altitude h alone, or plugging cm / km / days directly into equations\n✓  ALWAYS use **r = R + h** centre-to-centre, and convert **cm/km → m**, **h/days → s**!'],
    ['t2', 'TRAP 2 · [HL] MINUS SIGNS', '✗  Dropping minus on V_g or E_T, or saying V_g = 0 at Earth–Moon neutral point\n✓  Keep **V_g = −GM/r** & **E_T = −GMm/(2r)** · Neutral point has **gradient = 0**, **V_g < 0**!'],
    ['t3', 'TRAP 3 · [HL] 1/r vs 1/r²', '✗  Mixing 1/r potential with 1/r² field, forgetting r², or dropping √2 in escape\n✓  **Scalar = Single r**, **Vector = r²** · **v_esc = √(2GM/r) = √2 · v_orb**!'],
    ['t4', 'TRAP 4 · TEST CHARGE & 3RD LAW', '✗  Defining E or V_e "per unit charge", or saying big Q pushes harder than tiny q\n✓  ALWAYS write **per unit POSITIVE test charge** · Newton 3rd law = **EQUAL forces**!'],
    ['t5', 'TRAP 5 · ELECTRON FLIP & ZERO WORK', '✗  Pointing 2nd finger ALONG electron v, or saying static B increases proton speed\n✓  Flip 2nd finger **OPPOSITE** to e⁻ velocity · Static **B** does **ZERO work** (**circle**)!'],
    ['t6', 'TRAP 6 · DIAMETER & WIRES', '✗  Giving radius r on a spectrometer detector, or saying parallel currents repel\n✓  Detector distance is **DIAMETER 2r** (**2[r₂ − r₁]**) · Same-direction currents **ATTRACT**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.32), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.64), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
