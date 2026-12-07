/* Scene 7: Save yourself some marks (3 high-yield E.1-E.2 memory hooks +
   6 rapid confessional IB examiner traps covering all 7 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree E.1–E.2 memory hooks + six SL & HL examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**Lazy Bears Purr [SL]:** **Lyman** (n=1, UV) · **Balmer** (n=2, Visible) · **Paschen** (n=3, IR)!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**F for Fast, I for I-current [HL]:** **Frequency** → E_(k,max) & V_s · **Intensity** → current!', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });
  const hk3 = ibphyCard(d.fg, '**Diffraction Chain [HL]:** **Voltage ↑ → Momentum ↑ → Wavelength λ ↓ → Rings SHRINK!**', { w: 720, size: 19, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 [SL] · UNITS & λ', '✗  Plugging eV straight into E = hf or thinking bigger E means longer λ\n✓  Convert **eV → J (× 1.60×10⁻¹⁹)** FIRST · Bigger **ΔE** = **SHORTER λ**!'],
    ['t2', 'TRAP 2 [SL] · ABSORPTION', '✗  Writing that cool gas atoms "never re-emit" absorbed photons\n✓  They DO re-emit — **isotropically** across 4π, away from our beam!'],
    ['t3', 'TRAP 3 [HL] · NUCLEUS', '✗  Using +e instead of +2e for α, or forgetting cube root in R = R₀A¹/³\n✓  α-particle charge is **+2e** · Always take **A¹/³** (cube root)!'],
    ['t4', 'TRAP 4 [HL] · MILLIKAN', '✗  Swapping gradient of V_s vs f (h/e) with E_(k,max) vs f (h)\n✓  Check y-axis! And **hf − Φ** is **MAX** energy (deep e⁻ lose E)!'],
    ['t5', 'TRAP 5 [HL] · COMPTON', '✗  Evaluating (1 − cos θ) in radians or thinking Δλ depends on λ_i\n✓  Use **DEGREES** (cos 60° = 0.5) · **Δλ** depends ONLY on angle **θ**!'],
    ['t6', 'TRAP 6 [HL] · DE BROGLIE', '✗  Using E = hc/λ for electrons, or equating proton & e⁻ λ at 100 V\n✓  Use **λ = h/√(2mE_k)** · Proton (1836× mass) has **~43× shorter λ**!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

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
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
