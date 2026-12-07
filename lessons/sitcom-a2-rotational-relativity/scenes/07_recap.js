/* Scene 7: Save yourself some marks (4 high-yield IB HL A.4–A.5 memory hooks +
   6 rapid confessional IB examiner traps covering all examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS [HL]**\nFour A.4–A.5 memory hooks + six classic IB examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**6-Symbol Key:** m→I · F→τ · p→L · x→θ · v→ω · a→α', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**Rolling Race:** Sphere (2/5) > Cylinder (1/2) > Hollow (2/3) > Hoop (1)', { w: 720, size: 18.5, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });
  const hk3 = ibphyCard(d.fg, '**Proper Time is TINY (Δt₀ = min); Proper Length is LONG (L₀ = max)**', { w: 720, size: 18.5, icon: 'tick', stroke: IBPHY.violet, boldFill: '#C4B5FD' });
  const hk4 = ibphyCard(d.fg, '**Positive +v Scissors Shut toward 45°:** θ = tan⁻¹(v/c) for ct′ & x′', { w: 720, size: 18.5, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · A.4 HL', '✗  Plugging rpm/degrees into SUVAT or writing joules for torque\n✓  Convert to **rad s⁻¹** first (× 2π/60) & ALWAYS write **N m**!'],
    ['t2', 'TRAP 2 · A.4 HL', '✗  Writing mgh = ½mv² on a ramp, or saying static friction wastes heat\n✓  Include **½Iω²**! No-slip static friction does **ZERO work**!'],
    ['t3', 'TRAP 3 · A.4 HL', '✗  Assuming tucking skater keeps E_k fixed, or wrong angle in τ = Fr sin θ\n✓  **L** stays constant, **E_k = L²/(2I)** rises, **θ** sits between **r** & **F**!'],
    ['t4', 'TRAP 4 · A.5 HL', '✗  Swapping Δt with Δt₀ (or L with L₀), or shrinking perpendicular width\n✓  **Δt₀** = ONE clock at both events; **L = L₀/γ** parallel to **v ONLY**!'],
    ['t5', 'TRAP 5 · A.5 HL', '✗  Dropping ² or √ in γ = 1/√(1−v²/c²), or mixing closing speed with u′\n✓  Lab closing speed can be 1.6c, but ship relative velocity **u′ < c**!'],
    ['t6', 'TRAP 6 · A.5 HL', '✗  Flipping sign of v in Lorentz/u′, or drawing S′ simultaneity flat\n✓  Check **v** sign carefully & draw S′ simultaneity **PARALLEL to x′**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 195);
  d.pop(hk2, mid('hooks', 0.2), end('hooks') + 0.25, 775, 310);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 425);
  d.pop(hk4, mid('hooks', 0.64), end('hooks') + 0.25, 775, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
