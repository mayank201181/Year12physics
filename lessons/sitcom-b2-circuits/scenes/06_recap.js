/* Scene 6: Save yourself some marks (3 high-yield Theme B.5 memory hooks +
   6 rapid confessional IB examiner traps covering all examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree B.5 Circuits memory hooks + six Paper 1 & 2 examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**Ammeter = Almost zero Ω (Series)** · **Voltmeter = Vast Ω (Parallel)**!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**Junction = Charge (KCL, ΣI = 0)** · **Loop = Energy (KVL, ΣV = 0)**!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });
  const hk3 = ibphyCard(d.fg, '**More energy in → More carriers free → Less resistance** (NTC & LDR)!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · OHM & I–V', '✗  Using tangent gradient 1/(dI/dV) on curves, or omitting constant T\n✓  Always **chord ratio R = V/I** · Ohm\'s law needs **I ∝ V at constant T**!'],
    ['t2', 'TRAP 2 · PARALLEL 1/R', '✗  Stopping at 1/R_p = 0.25 Ω⁻¹ instead of inverting to 4.0 Ω\n✓  **INVERT at the end** · Sanity check (2 branches): **½R_smallest ≤ R_p < R_smallest**!'],
    ['t3', 'TRAP 3 · WIRE AREA', '✗  Plugging diameter into πr², or using 1 mm² = 10⁻³ m²\n✓  Convert **mm → m** and halve **BEFORE** squaring · Stretching to **2L → 4R**!'],
    ['t4', 'TRAP 4 · CELLS & V–I', '✗  Reading a false-origin intercept visually, or subtracting r when flipped\n✓  Compute **r = −ΔV/ΔI** & **ε = V + Ir** · Internal **r ALWAYS ADDS**!'],
    ['t5', 'TRAP 5 · POWER FORM', '✗  Assuming higher R always dissipates more power in every circuit\n✓  **Series** (same I): **P = I²R** (big R) · **Parallel** (same V): **P = V²/R** (small R)!'],
    ['t6', 'TRAP 6 · SENSORS', '✗  Ignoring divider loading, or saying NTC R falls "as atoms vibrate less"\n✓  Load lowers **R_eff & V_out** · NTC **carrier density n surges** · **mA × kΩ = V**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 22, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
