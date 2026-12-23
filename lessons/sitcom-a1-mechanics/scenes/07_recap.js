/* Scene 7: Save yourself some marks (3 high-yield IB Mechanics memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree IB Mechanics memory hooks + six Paper 1 & 2 examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**Spot the Missing Letter:** Each SUVAT equation omits ONE letter (no s / v / t / a)!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**SIN Slides, COS Clings:** **mg sin θ** down slope · **mg cos θ** into contact!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });
  const hk3 = ibphyCard(d.fg, '**REAL ONLY (FBDs):** Weight, Normal, Tension, Friction, Drag, Upthrust — NO velocity/ma/centrifugal!', { w: 720, size: 18.5, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SIGNS', '✗  Forgetting the minus sign on rebounds: m(v − u) = 0\n✓  Reverse direction flips sign: **|Δp| = m(v_after + v_before)**!'],
    ['t2', 'TRAP 2 · SUVAT & g', '✗  Using SUVAT on skydivers/springs, or using g = 10 m s⁻²\n✓  SUVAT = **constant a ONLY** · **g** from the question, or the Data Booklet’s **9.8 m s⁻²**!'],
    ['t3', 'TRAP 3 · FBDs', '✗  Labelling "centripetal force" or ma on FBDs, or F_N = mg blindly\n✓  Draw **REAL forces only** · Check slopes & angled pulls for **F_N**!'],
    ['t4', 'TRAP 4 · RAMPS', '✗  Setting static friction = μ_s F_N always, or swapping sin/cos\n✓  Static self-adjusts (**F_f ≤ μ_s F_N**) · Check **θ → 0°** (mg sin 0° = 0)!'],
    ['t5', 'TRAP 5 · ENERGY', '✗  Using slope d in mgΔh, height h in F_f d, or getting η > 100%\n✓  Vertical **h** in **mgΔh** · Slope **d** in **F_f d** · Always **P_in > P_out**!'],
    ['t6', 'TRAP 6 · RADIANS', '✗  Leaving angles in degrees in ω = Δθ/Δt or forgetting rpm ÷ 60\n✓  Always use **radians** (1 rev = **2π rad**) & **f = rpm / 60**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
