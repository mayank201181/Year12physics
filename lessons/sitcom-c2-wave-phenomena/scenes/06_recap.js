/* Scene 6: Save yourself some marks (4 high-yield Theme C.3–C.5 memory hooks +
   6 rapid confessional IB examiner traps covering every examMistake in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour C.3–C.5 memory hooks + six Paper 1 & 2 examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**FST – SFA**: Fast-to-Slow **Towards** normal · Slow-to-Fast **Away**!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**Open–Closed = Odd Only (1, 3, 5)** · Open–Open & String = ALL!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.violet, boldFill: '#A78BFA' });
  const hk3 = ibphyCard(d.fg, '**Red = Receding (longer λ)** · **Blue = Coming closer (shorter λ)**!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.rose, boldFill: '#FF6B6B' });
  const hk4 = ibphyCard(d.fg, '**[HL] Top = Observer, Bottom = Source** · **Approach = Bigger f\'**!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SNELL & TIR', '✗  Using surface angle, changing f in glass, or trying TIR air → glass\n✓  Measure to **NORMAL** (90° − surface) · **f constant** · TIR needs **n₁ > n₂**!'],
    ['t2', 'TRAP 2 · DOUBLE SLIT', '✗  Counting 1st–6th fringes as 6 spacings, or thinking wider d widens s\n✓  **k fringes = (k − 1) spacings** · Convert **nm/mm → m** · Wider **d squeezes s**!'],
    ['t3', 'TRAP 3 · [HL] SINGLE-SLIT', '✗  Reading θ = λ/b as full width or degrees, or mixing with grating maxima\n✓  **θ = λ/b** is **1st MINIMUM** in **RADIANS** (full **2λ/b**) · Grating = **nλ = d sin θ**!'],
    ['t4', 'TRAP 4 · [HL] GRATING', '✗  Plugging lines/mm as d, using s = λD/d, or rounding d/λ UP\n✓  **d = 1/(N × 10³)** · Always use **sin θ** · Round **d/λ DOWN** for **n_max**!'],
    ['t5', 'TRAP 5 · PIPES & NODES', '✗  Setting N–N = 1λ, inverting pressure sketches, or answering 2f₁ open–closed\n✓  **N–N = λ/2** · Closed = **disp. node / press. antinode** · Next open–closed = **3f₁**!'],
    ['t6', 'TRAP 6 · [HL] DOPPLER', '✗  Equal sound shifts for source vs observer, or skipping ×2 on echoes\n✓  **v/(v−u) > (v+u)/v** · Observer keeps **λ fixed** · Reflected radar/ultrasound = **×2**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 192);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 775, 428);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 775, 546);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
