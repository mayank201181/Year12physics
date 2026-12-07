/* Scene 7: Save yourself some marks (4 high-yield Theme B memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const banner = ibphyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Theme B memory hooks + six SL & HL IB examiner traps',
    { w: 720, size: 28, stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const hk1 = ibphyCard(d.fg, '**K-W-S-C-G:** Kinetic, Wien, Stefan–Boltzmann, Carnot & Gas laws ALL demand **Kelvin**!', { w: 720, size: 18, icon: 'tick', stroke: IBPHY.sky, boldFill: '#38BDF8' });
  const hk2 = ibphyCard(d.fg, '**Water Makes Carbon Nice:** Primary GHGs = **H₂O, CH₄, CO₂, N₂O** (IR-active dipole vibrations)!', { w: 720, size: 18, icon: 'tick', stroke: IBPHY.teal, boldFill: '#56D69B' });
  const hk3 = ibphyCard(d.fg, '**Iso-BAR (P) · Iso-CHOR (V) · Iso-THERM (T) · A-DIA-batic (Q = 0)** [HL]', { w: 720, size: 18, icon: 'tick', stroke: IBPHY.violet, boldFill: '#C4B5FD' });
  const hk4 = ibphyCard(d.fg, '**[HL] First Law:** **Heat IN (+Q) = Energy UP (+ΔU) + Push OUT (+W)**!', { w: 720, size: 18.5, icon: 'tick', stroke: IBPHY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · KELVIN ONLY', '✗  Plugging °C into PV = nRT, L = σAT⁴, λ_max T, η_Carnot, or ΔS\n✓  ALWAYS convert **T = t/°C + 273.15** first (only ΔT matches °C)!'],
    ['t2', 'TRAP 2 · ALBEDO & 1/4', '✗  Using albedo α as the absorbed fraction, or forgetting ÷ 4\n✓  Absorbed solar intensity is **I_abs = (1 − α) S / 4**!'],
    ['t3', 'TRAP 3 · ICE & BRIGHTNESS', '✗  Dropping melted-ice warming m_i c_w (T_f − 0), or mixing L & b\n✓  Include **m_i L_f + m_i c_w T_f** · **L** is W; **b = L/(4πd²)** is W m⁻²!'],
    ['t4', 'TRAP 4 · BOYLE & UNITS', '✗  Saying Boyle molecules move faster at const T, or skipping cm³ → m³\n✓  Const T = same speed, higher **frequency** · **1 cm³ = 10⁻⁶ m³**, **1 kPa = 10³ Pa**!'],
    ['t5', 'TRAP 5 · FIRST LAW [HL]', '✗  Treating work ON gas as +W, or setting Q = (3/2)nRΔT when W ≠ 0\n✓  IB convention: **+W = work BY gas** · Always check **Q = ΔU + W**!'],
    ['t6', 'TRAP 6 · CARNOT & Q_H [HL]', '✗  Dividing efficiency by Q_net, or using °C in η_Carnot = 1 − T_C/T_H\n✓  Use **ONLY heat input Q_H** (**η = W_net / Q_H**) & **Kelvin** in Carnot!'],
  ].map(([id, tab, text]) => [id, ibphyCard(d.fg, text, { w: 715, size: 22, tab, tabCol: '#B91C1C', stroke: IBPHY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'vector', cast: { vector: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 192);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 316);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 775, 440);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 775, 562);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
