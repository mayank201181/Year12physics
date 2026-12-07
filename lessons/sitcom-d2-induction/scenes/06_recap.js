/* Scene 6: Save yourself some marks (3 high-yield HL D.4 memory hooks +
   6 rapid confessional IB examiner traps covering every examMistake in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree HL D.4 memory hooks + six Paper 1 & 2 examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**N-C-N:** **Normal** goes with **Cosine**, **Never** the coil plane! (**θ = 90° − α**)', { w: 720, size: 19.5, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**C-O-G:** Flux **Change** → **Oppose** with induced B → Right-Hand **Grip** for current!', { w: 720, size: 19.5, icon: 'tick', stroke: IBPHY.violet, boldFill: '#A78BFA' });
  const hk3 = ibphyCard(d.fg, '**NBA-ω ("NBA Wow!"):** Peak AC EMF **ε₀ = N B A ω = 2π f N B A**!', { w: 720, size: 19.5, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · AREA UNITS & TURNS N', '✗  Dividing cm² by 100 instead of 10,000, or dropping N in NΦ / Faraday’s law\n✓  ALWAYS use **1 cm² = 10⁻⁴ m²** and include **N** in **NΦ** and **ε = −N ΔΦ/Δt**!'],
    ['t2', 'TRAP 2 · PLANE ANGLE & 180° FLIP', '✗  Plugging plane angle α into BA cos θ, or claiming a 180° flip gives zero change\n✓  Use normal **θ = 90° − α** (**N-C-N**) · 180° flip goes **+NBA → −NBA** (**2NBA**)!'],
    ['t3', 'TRAP 3 · LENZ WORDING ("CHANGE")', '✗  Writing "Lenz’s law opposes the magnetic field" (markscheme loses credit!)\n✓  ALWAYS state: opposes the **CHANGE** in magnetic flux that produces it!'],
    ['t4', 'TRAP 4 · OPEN COIL & FALLING PULSES', '✗  Saying zero EMF in an open coil, or drawing identical entry and exit pulses\n✓  Open coil HAS **EMF** (**I = 0**) · Exit pulse = **opposite, taller, narrower, equal area**!'],
    ['t5', 'TRAP 5 · B²L² SCALING & UNIFORM LOOP', '✗  Forgetting to square B & L in F_B, or saying a loop wholly inside B has current\n✓  **F_B = B²L²v/R** (double B or L → **4×**!) · Wholly inside uniform B: **ε_net = 0**!'],
    ['t6', 'TRAP 6 · ω = 2πf, 90° SHIFT & 2f', '✗  Dropping 2π, putting max EMF at max flux, or doubling f without doubling ε₀\n✓  **ω = 2πf** · Max EMF at **zero flux** (**90°** shift) · **f → 2f** doubles **ε₀** AND **f**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.32), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.64), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
