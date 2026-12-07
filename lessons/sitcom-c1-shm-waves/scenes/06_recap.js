/* Scene 6: Save yourself some marks (3 high-yield Theme C.1–C.2 memory hooks +
   6 rapid confessional IB examiner traps covering all 7 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree C.1–C.2 memory hooks + six Paper 1 & 2 examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**More Mass / Longer Length = Lazier (Longer T)** · 2π√(m/k) & 2π√(l/g)!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**[HL] X–V–A: Sin → Cos → Minus Sin** (v leads by π/2; a antiphase π)!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.violet, boldFill: '#C4B5FD' });
  const hk3 = ibphyCard(d.fg, '**Real Men In Violet Underwear X-ray Ghosts** (Red 700 nm → Violet 400 nm)!', { w: 720, size: 17.5, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SHM & SLOPE', '✗  Dropping the minus sign / "towards equilibrium", or reading a–x slope as ω\n✓  State BOTH clauses (**a = −ω²x**) · Take **√|slope|** to get **ω**!'],
    ['t2', 'TRAP 2 · PERIOD T', '✗  Thinking bigger amplitude lengthens T, or weaker Moon g slows a spring\n✓  Spring **2π√(m/k)** ignores **x₀ & g** · Pendulum **2π√(l/g)** ignores **m** (θ ≤ 10°)!'],
    ['t3', 'TRAP 3 · [HL] RADIANS', '✗  Leaving calculator in DEGREES, or putting E_k = E_p at half amplitude (x₀/2)\n✓  Switch to **RADIANS** · Equal sharing **E_k = E_p** sits at **±x₀/√2 ≈ ±0.707x₀**!'],
    ['t4', 'TRAP 4 · WAVE GRAPHS', '✗  Reading T off y–x, confusing 2A with A, or putting compressions at peaks\n✓  **y–x → λ**, **y–t → T** · Midline-to-crest = **A** · Compression = **y=0, − slope**!'],
    ['t5', 'TRAP 5 · MEDIUM & μ', '✗  Changing frequency f at a boundary, or plugging grams directly into μ = m/L\n✓  **Frequency f NEVER changes** across media · Convert **g → kg** before **√(F_T/μ)**!'],
    ['t6', 'TRAP 6 · EM & INVERSE²', '✗  Claiming gamma beats radio in vacuum, or forgetting to square I ∝ 1/r² & I ∝ A²\n✓  ALL EM waves travel at **c = 3.00 × 10⁸ m s⁻¹** · Double r → **I/4 & A/2** · **nm = 10⁻⁹ m**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 720, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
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
