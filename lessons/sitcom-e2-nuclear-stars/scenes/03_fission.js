/* Scene 3: E.4 [SL] Nuclear Fission & Power Reactors.
   Animated Induced U-235 Fission Event ('fis1'),
   BPR Fission Energy Worked Example 174 MeV ('qval1'),
   Animated Branching Chain Reaction & Critical Mass ('chain1'),
   SHOWPIECE Animated Pressurized Thermal Nuclear Reactor ('react1'),
   Light-Nucleus Elastic Moderation & Mnemonic Panel ('mod1'),
   Efficiency P_elec = eta P_th & 1.58 kg/day Fuel Consumption ('pow1'),
   and Radioactive Waste, Advantages & Safety Trade-offs ('waste1'). */
scene('fission', S => {
  const { at, end, mid } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Animated Induced U-235 Fission ('fis1')
  const fisG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, fisG);
  T(fisG, 0, -182, 'E.4 [SL] INDUCED NUCLEAR FISSION OF URANIUM-235', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animation arena
  E('rect', { x: -330, y: -148, width: 660, height: 228, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2 }, fisG);
  // Slow thermal neutron entering from left
  const nIn = G(fisG);
  E('circle', { r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, nIn);
  T(nIn, 0, -18, 'Slow n (~0.025 eV)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // U-235 target nucleus at (-95, -34)
  const uNuc = G(fisG);
  E('circle', { r: 36, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, uNuc);
  T(uNuc, 0, 6, '²³⁵U', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  tr(uNuc, -95, -34);
  // Flash halo
  const fFlash = E('circle', { cx: -40, cy: -34, r: 52, fill: glow('#FFE45C') }, fisG);
  // Two daughters (Ba-141, Kr-92) + 3 fast neutrons
  const baNuc = G(fisG);
  E('circle', { r: 28, fill: ball('#56D69B', '#15803D'), stroke: '#FFFFFF', 'stroke-width': 2 }, baNuc);
  T(baNuc, 0, 5, '¹⁴¹Ba', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const krNuc = G(fisG);
  E('circle', { r: 24, fill: ball('#A78BFA', '#6D28D9'), stroke: '#FFFFFF', 'stroke-width': 2 }, krNuc);
  T(krNuc, 0, 5, '⁹²Kr', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const fastNs = [-48, 0, 48].map(() => E('circle', { r: 7.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, fisG));
  const fastLbl = T(fisG, 245, -34, '3 fast n (~2 MeV)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Equation & KE breakdown below
  E('rect', { x: -330, y: 98, width: 660, height: 102, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2.2 }, fisG);
  T(fisG, 0, 132, '²³⁵₉₂U + ¹₀n  →  ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + ~200 MeV', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fisG, 0, 166, 'Check top: 235 + 1 = 141 + 92 + 3  ·  ~80–85% becomes fragment KE → heats fuel!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. BPR Worked Example ('qval1')
  const qSteps = ibphySteps(d.fg, 'WORKED EXAMPLE [SL] · FISSION ENERGY (BPR!)', [
    ['1. Reactants', '²³⁵U: 235 × 7.59 = **1783.65 MeV** (free n: **0** BE)'],
    ['2. Products', '¹⁴¹Ba + ⁹²Kr = 1174.53 + 782.92 = **1957.45 MeV**'],
    ['3. Subtract', 'Q = 1957.45 − 1783.65 = **173.8 ≈ 174 MeV**'],
    ['4. Joules', '173.8 × 1.60 × 10⁻¹³ = **2.78 × 10⁻¹¹ J**'],
  ], { w: 720, stroke: IBPHY.gold });

  // 3. Chain Reaction & Critical Mass ('chain1')
  const chainG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, chainG);
  T(chainG, 0, -176, 'CHAIN REACTIONS & CRITICAL MASS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const chCols = [
    ['BELOW CRITICAL MASS', 'Too many neutrons\nescape surface', 'Chain dies out', '#94A3B8', -222],
    ['CONTROLLED REACTOR', 'Exactly 1 neutron\nper fission triggers next', 'Steady power!', '#56D69B', 0],
    ['UNCONTROLLED WEAPON', '> 1 neutron per\nfission triggers next', 'Exponential blast!', '#FF6B6B', 222],
  ];
  chCols.forEach(([title, mid1, bot, col, cx]) => {
    E('rect', { x: cx - 102, y: -136, width: 204, height: 244, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, chainG);
    T(chainG, cx, -104, title, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(chainG, cx, 10, mid1, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });
    T(chainG, cx, 84, bot, { size: 16, weight: 800, anchor: 'middle', fill: col });
  });
  // Mini chain diagrams inside each column top half
  // Left: 1 fission -> neutrons escape out
  E('circle', { cx: -222, cy: -52, r: 12, fill: '#94A3B8' }, chainG);
  arrow(chainG, -210, -56, -155, -76, { color: '#94A3B8', width: 2.5, head: 8 });
  arrow(chainG, -210, -48, -155, -28, { color: '#94A3B8', width: 2.5, head: 8 });
  // Center: 1 -> 1 -> 1 linear steady chain (others absorbed)
  [-62, 0, 62].forEach(x => E('circle', { cx: x, cy: -52, r: 11, fill: '#56D69B' }, chainG));
  arrow(chainG, -50, -52, -13, -52, { color: '#FFE45C', width: 3, head: 8 });
  arrow(chainG, 12, -52, 49, -52, { color: '#FFE45C', width: 3, head: 8 });
  // Right: 1 -> 2 -> 4 branching explosion
  E('circle', { cx: 158, cy: -52, r: 9, fill: '#FF6B6B' }, chainG);
  [[212, -74], [212, -30], [272, -88], [272, -60], [272, -40], [272, -16]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 7, fill: '#FF6B6B' }, chainG));
  [[167, -56, 204, -72], [167, -48, 204, -32], [219, -76, 264, -87], [219, -72, 264, -61], [219, -32, 264, -39], [219, -28, 264, -17]].forEach(([x1, y1, x2, y2]) => E('line', { x1, y1, x2, y2, stroke: '#FCA5A5', 'stroke-width': 2 }, chainG));

  E('rect', { x: -326, y: 126, width: 652, height: 68, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, chainG);
  T(chainG, 0, 166, 'Critical mass = minimum fuel mass & geometry for a self-sustaining chain reaction!', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4. SHOWPIECE: Animated Pressurized Thermal Nuclear Reactor ('react1')
  const reactG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, reactG);
  T(reactG, 0, -192, 'PRESSURIZED THERMAL FISSION REACTOR — EVERY IB ROLE', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Concrete & Steel Biological Shield (left: x=-332..-98, y=-140..+148)
  E('rect', { x: -332, y: -140, width: 234, height: 288, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, reactG);
  T(reactG, -215, -120, 'Concrete & Steel Shield', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  // Reactor pressure vessel (moderator H2O fill)
  E('rect', { x: -310, y: -106, width: 190, height: 222, rx: 24, fill: '#0C4A6E', stroke: '#38BDF8', 'stroke-width': 3 }, reactG);
  T(reactG, -215, 102, 'Moderator (H₂O/C)', { size: 13, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  // Enriched U-235 fuel rods (orange/red)
  [-282, -238, -194, -150].forEach(fx => {
    E('rect', { x: fx, y: -28, width: 16, height: 112, rx: 3, fill: '#EF4444', stroke: '#FCA5A5', 'stroke-width': 1.5 }, reactG);
  });
  T(reactG, -215, 134, 'Fuel rods (3–5% ²³⁵U)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Movable Control Rods (B/Cd) descending from top
  const ctrlG = G(reactG);
  E('rect', { x: -272, y: -120, width: 114, height: 10, rx: 3, fill: '#E2E8F0' }, ctrlG);
  [-260, -216, -172].forEach(cx => {
    E('rect', { x: cx, y: -112, width: 12, height: 104, rx: 2, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 1.5 }, ctrlG);
  });
  T(reactG, -215, -154, 'Control rods (B/Cd)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated bouncing neutrons inside reactor core
  const rN1 = E('circle', { r: 5.5, fill: '#FFE45C' }, reactG);
  const rN2 = E('circle', { r: 5.5, fill: '#38BDF8' }, reactG);

  // Primary Coolant Loop -> Heat Exchanger (center: x=-12..+84)
  E('path', { d: 'M -120 -64 L 36 -64 L 36 -30 C 14 -18 58 -4 36 8 C 14 20 58 34 36 46 L 36 74 L -120 74', fill: 'none', stroke: '#EF4444', 'stroke-width': 6, 'stroke-linejoin': 'round' }, reactG);
  E('path', { d: 'M 36 46 L 36 74 L -120 74', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linejoin': 'round' }, reactG);
  const coolDot = E('circle', { r: 5, fill: '#FFFFFF' }, reactG);

  // Heat Exchanger vessel
  E('rect', { x: -4, y: -102, width: 82, height: 204, rx: 14, fill: 'rgba(148,163,184,0.16)', stroke: '#CBD5E1', 'stroke-width': 2.5 }, reactG);
  T(reactG, 37, -112, 'Heat Exchanger', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Secondary steam loop -> Turbine -> AC Generator (right: x=120..330)
  E('path', { d: 'M 54 -102 L 54 -128 L 196 -128 L 196 -52', fill: 'none', stroke: '#F5B731', 'stroke-width': 5, 'stroke-linejoin': 'round' }, reactG);
  T(reactG, 134, -138, 'Steam', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M 196 14 L 196 86 L 78 86', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, reactG);

  // Turbine blades rotating
  E('polygon', { points: '164,-52 228,-64 228,14 164,2', fill: 'rgba(245,183,49,0.22)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, reactG);
  const turbG = G(reactG); tr(turbG, 196, -24);
  [0, 60, 120].forEach(ang => E('line', { x1: -20, y1: 0, x2: 20, y2: 0, stroke: '#FFE45C', 'stroke-width': 4, transform: `rotate(${ang})` }, turbG));
  T(reactG, 196, 36, 'Turbine', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Shaft + AC Gen
  E('line', { x1: 228, y1: -24, x2: 254, y2: -24, stroke: '#E2E8F0', 'stroke-width': 4 }, reactG);
  E('rect', { x: 254, y: -56, width: 74, height: 64, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, reactG);
  T(reactG, 291, -28, 'AC', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(reactG, 291, -8, 'Gen', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(reactG, 291, 32, 'To Grid!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom isolation summary
  E('rect', { x: -332, y: 162, width: 664, height: 50, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, reactG);
  T(reactG, 0, 194, 'Secondary loop isolates steam turbine from radioactive primary coolant!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 5. Light Moderator Elastic Collision Physics + Mnemonic ('mod1')
  const modG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, modG);
  T(modG, 0, -172, 'MEMORY HOOK · MODERATOR VS CONTROL RODS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -140, width: 656, height: 76, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, modG);
  T(modG, 0, -108, 'Moderator Makes neutrons Mellow (SLOWS via elastic collisions)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(modG, 0, -80, 'Control rods Catch neutrons (ABSORB with boron / cadmium)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Elastic collision visual: Light target (H/C) vs Heavy target (Pb)
  E('rect', { x: -328, y: -44, width: 314, height: 158, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.2 }, modG);
  T(modG, -171, -14, 'LIGHT NUCLEUS (¹H, ²H, ¹²C)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const nLight = E('circle', { cx: -275, cy: 36, r: 11, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, modG);
  const tLight = E('circle', { cx: -165, cy: 36, r: 12, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, modG);
  T(modG, -171, 92, 'M ≈ m  ⇒  MAX KE transfer!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 14, y: -44, width: 314, height: 158, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.2 }, modG);
  T(modG, 171, -14, 'HEAVY NUCLEUS (Lead Pb)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const nHeavy = E('circle', { cx: 65, cy: 36, r: 11, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, modG);
  E('circle', { cx: 230, cy: 36, r: 30, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, modG);
  T(modG, 230, 42, 'Pb', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(modG, 171, 92, 'M >> m  ⇒  bounces back fast!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -328, y: 132, width: 656, height: 58, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, modG);
  T(modG, 0, 168, 'Head-on elastic KE transfer fraction = 4mM / (m + M)²  (100% when M = m!)', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 6. Efficiency & Fuel Consumption Worked Example ('pow1')
  const powSteps = ibphySteps(d.fg, 'EFFICIENCY & FUEL · 1500 MW THERMAL (1 DAY)', [
    ['1. Efficiency', '**P_elec = η P_th** ⇒ **P_th = P_elec / η** (DIVIDE!)'],
    ['2. Per fission', 'Δm = 0.215 u → **200 MeV = 3.20 × 10⁻¹¹ J**'],
    ['3. One day', '86 400 s: E = 1.296×10¹⁴ J ⇒ **4.05×10²⁴** fissions'],
    ['4. Fuel mass', 'Only **1.58 kg ²³⁵U/day** (~1.5 g converts to E!)'],
  ], { w: 720, stroke: IBPHY.gold });

  // 7. Pros vs Cons & Waste ('waste1')
  const wasteC = ibphyCompare(d.fg,
    { title: 'ADVANTAGES', body: '• Energy density **~8 × 10¹³ J kg⁻¹** (coal: **3 × 10⁷**)\n• Continuous baseload power\n• Near-zero operational **CO₂**', col: IBPHY.good },
    { title: 'WASTE & SAFETY', body: '• Intensely **β⁻/γ** fragments (**¹³⁷Cs, ⁹⁰Sr, ²³⁹Pu**)\n• Cooling ponds → **vitrification** → deep repositories\n• Meltdown risk (Chernobyl, Fukushima) & decommissioning', col: IBPHY.bad },
    { w: 710 });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('qval1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('chain1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('react1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('mod1') - 0.05, { conf: 'quanta', cast: { quanta: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('pow1') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('waste1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'neutral' } } });

  d.pop(fisG, at('fis1') + 0.05, end('fis1') + 0.25, 780, 385);
  d.pop(qSteps, at('qval1') + 0.05, end('qval1') + 0.25, 780, 385);
  d.pop(chainG, at('chain1') + 0.05, end('chain1') + 0.25, 780, 385);
  d.pop(reactG, at('react1') + 0.05, end('react1') + 0.25, 780, 385);
  d.pop(modG, at('mod1') + 0.05, end('mod1') + 0.25, 785, 380);
  d.pop(powSteps, at('pow1') + 0.05, end('pow1') + 0.25, 780, 385);
  d.pop(wasteC, at('waste1') + 0.05, end('waste1') + 0.35, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('fis1') && t <= end('fis1') + 0.3) {
      const cyc = ((t - at('fis1')) * 0.42) % 1;
      if (cyc < 0.38) {
        const u = cyc / 0.38;
        op(nIn, 1); tr(nIn, lerp(-290, -125, u), -34);
        op(uNuc, 1); op(fFlash, 0); op(baNuc, 0); op(krNuc, 0); op(fastLbl, 0);
        fastNs.forEach(fn => op(fn, 0));
      } else {
        const u = easeOut((cyc - 0.38) / 0.62);
        op(nIn, 0); op(uNuc, 0);
        op(fFlash, u < 0.25 ? 1 - u * 4 : 0);
        op(baNuc, 1); tr(baNuc, lerp(-65, 110, u), lerp(-34, -92, u));
        op(krNuc, 1); tr(krNuc, lerp(-65, 115, u), lerp(-34, 24, u));
        op(fastLbl, u > 0.3 ? 1 : 0);
        fastNs.forEach((fn, i) => {
          op(fn, 1);
          attr(fn, 'cx', lerp(-55, 290, u));
          attr(fn, 'cy', lerp(-34, -34 + (i - 1) * 58, u));
        });
      }
    }
    if (t >= at('qval1') && t <= end('qval1') + 0.3) {
      qSteps.step(1 + 3 * P(t, at('qval1') + 0.3, Math.max(2, (end('qval1') - at('qval1')) * 0.65), linear));
    }
    if (t >= at('react1') && t <= end('react1') + 0.3) {
      // Smooth control rod breathing + turbine spin + neutrons + coolant dot
      tr(ctrlG, 0, Math.sin(t * 1.4) * 16);
      tr(turbG, 196, -24, 1, (t * 220) % 360);
      attr(rN1, 'cx', -215 + Math.sin(t * 4.2) * 72); attr(rN1, 'cy', 10 + Math.cos(t * 3.1) * 56);
      attr(rN2, 'cx', -215 + Math.cos(t * 2.8) * 68); attr(rN2, 'cy', 18 + Math.sin(t * 3.8) * 52);
      const cf = (t * 0.6) % 1;
      attr(coolDot, 'cx', cf < 0.5 ? lerp(-120, 36, cf * 2) : lerp(36, -120, (cf - 0.5) * 2));
      attr(coolDot, 'cy', cf < 0.5 ? -64 : 74);
    }
    if (t >= at('mod1') && t <= end('mod1') + 0.3) {
      const cyc = ((t - at('mod1')) * 0.52) % 1;
      if (cyc < 0.45) {
        const u = cyc / 0.45;
        attr(nLight, 'cx', lerp(-285, -187, u));
        attr(tLight, 'cx', -165);
        attr(nHeavy, 'cx', lerp(60, 190, u));
      } else {
        const u = (cyc - 0.45) / 0.55;
        // Light collision: neutron nearly stops, H nucleus shoots away!
        attr(nLight, 'cx', lerp(-187, -175, u));
        attr(tLight, 'cx', lerp(-165, -45, easeOut(u)));
        // Heavy collision: neutron bounces right back fast!
        attr(nHeavy, 'cx', lerp(190, 58, u));
      }
    }
    if (t >= at('pow1') && t <= end('pow1') + 0.3) {
      powSteps.step(1 + 3 * P(t, at('pow1') + 0.3, Math.max(2, (end('pow1') - at('pow1')) * 0.65), linear));
    }
  };
});
