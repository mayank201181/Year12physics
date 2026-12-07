/* Scene 3: A.4 Rolling without slipping [HL].
   Brass cylinder vs thin hollow pipe mystery -> Animated No-Slip Contact Point & Zero-Work Static Friction ->
   Total Rolling Energy & Mass/Radius Cancellation -> SHOWPIECE Live 4-Body Incline Rolling Race + KE Split Bars ->
   Solid Cylinder 1.80 m Worked Example (v = 4.85 m s⁻¹) -> Static Friction Coupled Equations Strategy. */
scene('rolling', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector');

  // 1. No-slip contact point diagram ('race1' + 'noslip1')
  const nsG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, nsG);
  const nsHead = T(nsG, 0, -176, 'SAME MASS, SAME RADIUS — WHY DID THE HOOP LOSE?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Ground line
  E('line', { x1: -310, y1: 108, x2: 310, y2: 108, stroke: '#64748B', 'stroke-width': 5 }, nsG);
  // Rolling wheel at (-175, 22), radius 84
  const nsWheel = G(nsG); tr(nsWheel, -175, 22);
  E('circle', { r: 84, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 6 }, nsWheel);
  E('line', { x1: -80, y1: 0, x2: 80, y2: 0, stroke: 'rgba(148,163,184,0.45)', 'stroke-width': 3 }, nsWheel);
  E('line', { x1: 0, y1: -80, x2: 0, y2: 80, stroke: 'rgba(148,163,184,0.45)', 'stroke-width': 3 }, nsWheel);
  E('circle', { r: 8, fill: '#FFE45C' }, nsWheel);
  // Velocity arrows at top, centre, and contact point
  arrow(nsG, -175, -62, -62, -62, { color: '#56D69B', width: 5 });
  T(nsG, -52, -56, 'Top: 2v', { size: 18, weight: 800, fill: '#56D69B' });
  arrow(nsG, -175, 22, -78, 22, { color: '#38BDF8', width: 5 });
  T(nsG, -68, 28, 'CM: +v', { size: 18, weight: 800, fill: '#38BDF8' });
  // Contact point highlight
  E('circle', { cx: -175, cy: 108, r: 10, fill: '#FFE45C', stroke: '#EF4444', 'stroke-width': 3 }, nsG);
  T(nsG, -175, 142, 'Contact: +v − Rω = 0!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right info box
  E('rect', { x: 82, y: -120, width: 245, height: 245, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, nsG);
  T(nsG, 204, -80, 'NO-SLIP RULES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nsG, 204, -36, '• v = Rω   &   a = Rα\n• Contact v_rel = 0\n• Static friction f_s\n  supplies torque τ\n• P = f_s · 0 = ZERO!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  const nsFoot = chip(nsG, 'STATIC FRICTION DOES ZERO WORK  (NO HEAT LOST!)', { size: 18.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(nsFoot, 0, 184);

  // 2. Total Rolling Energy & Cancellation ('energy1')
  const enG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, enG);
  T(enG, 0, -166, 'ROLLING ENERGY CONSERVATION  (c = I / mR²)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -124, width: 644, height: 74, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, enG);
  T(enG, 0, -78, 'E_(k,total) = ½mv² + ½Iω² = ½mv² (1 + c)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(enG, 0, -16, 'Set equal to mgh  (with ω = v / R):', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -322, y: 12, width: 644, height: 84, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, enG);
  T(enG, 0, 64, 'v  =  √( 2gh / (1 + c) )', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cancChip = chip(enG, 'MASS m & RADIUS R CANCEL!  ONLY SHAPE FACTOR c MATTERS!', { size: 18.5, fill: '#7C2D12', stroke: '#F5B731', sw: 3, color: '#FFE45C' });
  tr(cancChip, 0, 152);

  // 3. SHOWPIECE: Live 4-Body Incline Race + KE Split Bars ('order1')
  const raceG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, raceG);
  T(raceG, 0, -186, 'MASS CLOSE TO THE HEART WINS THE START!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left ramp: triangle (-330, 150) -> (28, 150) -> (-330, -82)
  E('polygon', { points: '-330,150 28,150 -330,-82', fill: '#1E293B', stroke: '#64748B', 'stroke-width': 3 }, raceG);
  T(raceG, -342, 42, 'h', { size: 20, weight: 800, anchor: 'end', fill: '#56D69B' });
  // 4 racers with distinct visual fills & relative speed factor sqrt(1/(1+c))
  const racers = [
    { name: '1st Solid Sphere (2/5)', col: '#56D69B', dk: '#15803D', speed: Math.sqrt(1 / 1.4), hollow: false },
    { name: '2nd Solid Cylinder (1/2)', col: '#38BDF8', dk: '#1D4ED8', speed: Math.sqrt(1 / 1.5), hollow: false },
    { name: '3rd Hollow Sphere (2/3)', col: '#A78BFA', dk: '#6D28D9', speed: Math.sqrt(1 / 1.667), hollow: 'mid' },
    { name: '4th Thin Hoop (1)', col: '#F97316', dk: '#C2410C', speed: Math.sqrt(1 / 2.0), hollow: 'thin' },
  ];
  const rNodes = racers.map(r => {
    const g = G(raceG);
    if (r.hollow === 'thin') {
      E('circle', { r: 17, fill: 'none', stroke: r.col, 'stroke-width': 5 }, g);
    } else if (r.hollow === 'mid') {
      E('circle', { r: 17, fill: 'rgba(167,139,250,0.22)', stroke: r.col, 'stroke-width': 4 }, g);
    } else {
      E('circle', { r: 17, fill: ball(r.col, r.dk), stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    }
    E('line', { x1: -13, y1: 0, x2: 13, y2: 0, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    return g;
  });
  // Right panel: Order + KE split bars
  E('rect', { x: 46, y: -145, width: 294, height: 345, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, raceG);
  T(raceG, 193, -110, 'RACE ORDER (c = I/mR²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  racers.forEach((r, i) => {
    const yy = -74 + i * 32;
    E('circle', { cx: 68, cy: yy - 5, r: 7, fill: r.col }, raceG);
    T(raceG, 84, yy, r.name, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  });
  // KE Split bars (Cylinder 66.7%/33.3% vs Hoop 50%/50%)
  T(raceG, 193, 66, 'ENERGY SPLIT (TOTAL = mgh)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(raceG, 62, 92, 'Cylinder (c=½): 66.7% Trans / 33.3% Rot', { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: 62, y: 100, width: 174, height: 22, rx: 4, fill: '#3B82F6' }, raceG);
  E('rect', { x: 236, y: 100, width: 88, height: 22, rx: 4, fill: '#F97316' }, raceG);
  T(raceG, 62, 146, 'Thin Hoop (c=1): 50% Trans / 50% Rot', { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
  E('rect', { x: 62, y: 154, width: 131, height: 22, rx: 4, fill: '#3B82F6' }, raceG);
  E('rect', { x: 193, y: 154, width: 131, height: 22, rx: 4, fill: '#F97316' }, raceG);
  T(raceG, 0, 206, '2/5 < 1/2 < 2/3 < 1   ⇒   Smaller c means MORE translational speed!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Worked Example: Solid Cylinder down h = 1.80 m ('cyl1')
  const cylSteps = ibphySteps(d.fg, 'WORKED EXAMPLE: SOLID CYLINDER (h = 1.80 m)', [
    ['GIVEN', 'm = 3.0 kg, R = 0.15 m, **I = ½mR²**, h = 1.80 m'],
    ['ENERGY', '**mgh = ½mv² + ½(½mR²)(v/R)² = ¾mv²**'],
    ['SOLVE v', '**v = √(4gh / 3) = √(4 × 9.81 × 1.80 / 3) = √23.544**'],
    ['ANSWER', '**v = 4.85 m s⁻¹** (3 s.f.) — m and R cancelled!'],
  ], { w: 725, stroke: IBPHY.sky });

  // 5. Exam Strategy: Coupled Equations for Static Friction f_s ('fric1')
  const cFric = ibphyCard(d.fg,
    '**IB EXAM STRATEGY FOR ROLLING RAMPS:**\n1. Need final speed **v**? Use **energy conservation** first — fastest path!\n2. Asked for **static friction f_s** or **acceleration a**?\n   Write BOTH:\n   • **mg sin θ − f_s = ma**   (translation)\n   • **f_s R = I α = I(a / R)**   (rotation), then eliminate **f_s**!',
    { w: 715, size: 23, tab: 'FORCE vs ENERGY STRATEGY', tabCol: '#0E7490', stroke: IBPHY.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'sad' } } })
    .shot(at('noslip1') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('energy1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('order1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('cyl1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fric1') - 0.05, { conf: 'prof_lin', cast: { prof_lin: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(nsG, at('race1') + 0.05, end('noslip1') + 0.2, 780, 385);
  d.pop(enG, at('energy1') + 0.05, end('energy1') + 0.2, 780, 385);
  d.pop(raceG, at('order1') + 0.05, end('order1') + 0.2, 780, 385);
  d.pop(cylSteps, at('cyl1') + 0.05, end('cyl1') + 0.2, 780, 385);
  d.pop(cFric, at('fric1') + 0.05, end('fric1') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('race1') && t < at('energy1')) {
      const on2 = t >= at('noslip1') - 0.05;
      tr(nsWheel, -175, 22, 1, (t - at('race1')) * 70);
      setText(nsHead, on2 ? 'ROLLING WITHOUT SLIPPING: CONTACT POINT v = 0!'
        : 'SAME MASS, SAME RADIUS — WHY DID THE HOOP LOSE?');
    }
    if (t >= at('order1') && t <= end('order1') + 0.3) {
      const p = clamp((t - at('order1')) / Math.max(1, (end('order1') - at('order1')) * 0.85));
      // slope line slightly above triangle hypotenuse: (-312,-96) -> (4,116)
      racers.forEach((r, i) => {
        const frac = ease(clamp(p * (r.speed / racers[0].speed) * 1.05));
        const ox = lerp(-310, 8, frac);
        const oy = lerp(-96, 114, frac) - i * 4; // subtle visual offset so all 4 are visible cleanly
        tr(rNodes[i], ox, oy, 1, frac * 680);
      });
    }
    if (t >= at('cyl1') && t <= end('cyl1') + 0.3) {
      const f = clamp((t - at('cyl1')) / Math.max(1, end('cyl1') - at('cyl1')));
      cylSteps.step(1 + f * 4.6);
    }
  };
});
