/* Scene 4: B.3 Ideal gas laws & kinetic theory of gases.
   Macroscopic Equation of State PV = nRT = Nk_B T + Combined Gas Law,
   Animated Compressing Piston Worked Example (4.0 mol He -> P doubles to 1.0×10⁶ Pa),
   5 Kinetic Model Assumptions + Real Gas Rule, SHOWPIECE Animated Gas Chamber + Maxwell-Boltzmann
   Speed Curves, Microscopic Pressure Compare (Higher T = 2 reasons vs Boyle = 1 reason),
   3D Pressure P = (1/3)ρv_rms² & He vs N₂ speeds, and Monatomic Neon Internal Energy Worked Example. */
scene('gases', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Ideal Gas Equation & 3 Empirical Laws ('law1')
  const lwG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, lwG);
  T(lwG, 0, -174, 'IDEAL GAS EQUATION OF STATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -140, width: 644, height: 96, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lwG);
  T(lwG, 0, -100, 'P V = n R T = N k_B T', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lwG, 0, -64, 'P = F/A (Pa) · V (m³) · T (K!) · n = N/N_A · R = 8.31 J K⁻¹ mol⁻¹', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Three empirical law cards
  [
    [-216, "BOYLE'S LAW", 'Const T', 'P ∝ 1/V', 'P₁V₁ = P₂V₂', '#38BDF8'],
    [0, "CHARLES'S LAW", 'Const P', 'V ∝ T', 'V₁/T₁ = V₂/T₂', '#56D69B'],
    [216, 'PRESSURE LAW', 'Const V', 'P ∝ T', 'P₁/T₁ = P₂/T₂', '#F5B731'],
  ].forEach(([x, title, con, prop, eq, col]) => {
    E('rect', { x: x - 98, y: -24, width: 196, height: 148, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, lwG);
    T(lwG, x, 8, title, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(lwG, x, 38, con, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(lwG, x, 72, prop, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(lwG, x, 104, eq, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });

  E('rect', { x: -322, y: 144, width: 644, height: 54, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, lwG);
  T(lwG, 0, 178, 'Combined Gas Law (fixed n):  (P₁V₁)/T₁ = (P₂V₂)/T₂   — T ALWAYS KELVIN!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Animated Compressing Cylinder Worked Example ('cyl1')
  const cyG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.emerald, 'stroke-width': 4 }, cyG);
  T(cyG, 0, -178, 'WORKED EXAMPLE — HELIUM CYLINDER (4.0 mol)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Animated Piston Cylinder (chamber x=-315..-135, y=-95..125)
  E('rect', { x: -315, y: -95, width: 180, height: 220, rx: 10, fill: 'rgba(56,189,248,0.10)', stroke: '#CBD5E1', 'stroke-width': 4 }, cyG);
  const cylGas = E('rect', { x: -311, y: -55, width: 172, height: 176, fill: 'rgba(56,189,248,0.24)' }, cyG);
  const piston = G(cyG);
  E('rect', { x: -311, y: -14, width: 172, height: 24, rx: 4, fill: '#94A3B8', stroke: '#F8FAFC', 'stroke-width': 2.5 }, piston);
  E('rect', { x: -235, y: -90, width: 20, height: 76, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, piston);
  tr(piston, 0, -45);
  const cylLbl = T(cyG, -225, 162, 'V₁ = 0.020 m³ · 300 K', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: Two-step calculation
  const cS1 = G(cyG);
  E('rect', { x: -102, y: -136, width: 432, height: 142, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cS1);
  T(cS1, 114, -104, '(a) INITIAL PRESSURE  (27 °C → 300 K)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cS1, 114, -68, 'P₁ = nRT₁ / V₁ = (4.0 × 8.31 × 300) / 0.020', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cS1, 114, -32, 'P₁ = 4.986 × 10⁵ Pa  ≈  5.0 × 10⁵ Pa', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cS2 = G(cyG);
  E('rect', { x: -102, y: 24, width: 432, height: 158, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, cS2);
  T(cS2, 114, 56, '(b) COMPRESS TO 0.012 m³ & 87 °C (360 K)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cS2, 114, 92, 'P₂ = P₁ × (0.020/0.012) × (360/300)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cS2, 114, 128, 'P₂ = P₁ × (5/3) × (6/5) = 2 P₁', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(cS2, 114, 162, 'P₂ = 1.0 × 10⁶ Pa  (EXACT DOUBLE!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3. Five Kinetic Theory Assumptions ('assump1')
  const asSteps = ibphySteps(d.fg, 'FIVE ASSUMPTIONS OF THE KINETIC MODEL', [
    ['1. RANDOM', 'Many identical point particles in **random motion**'],
    ['2. VOLUME', '**Molecular volume negligible** vs container'],
    ['3. FORCES', '**No forces** except during collisions (**E_p = 0**)'],
    ['4. ELASTIC', '**Elastic** collisions; negligible duration'],
    ['REAL GAS', 'Ideal at **LOW pressure** & **HIGH temperature**!'],
  ], { w: 720, stroke: IBPHY.teal });

  // 4. SHOWPIECE: Animated Gas Chamber + Maxwell-Boltzmann Distribution ('kmt1')
  const mbG = G(d.fg);
  E('rect', { x: -358, y: -230, width: 716, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, mbG);
  T(mbG, 0, -184, 'KINETIC THEORY & MAXWELL–BOLTZMANN SPEEDS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Live bouncing gas particle box
  const gBox = particleBox(mbG, 210, 230, { n: 22, r: 7.5, color: '#38BDF8', dark: '#0369A1', state: 'gas', seed: 41 });
  tr(gBox, -326, -124);
  const gTemp = T(mbG, -221, 142, 'Heating gas: T₁ → T₂', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mbG, -221, 168, 'Faster wall collisions!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Maxwell-Boltzmann axes (origin -74, 120; x to 326; y to -130)
  E('line', { x1: -74, y1: 120, x2: 326, y2: 120, stroke: '#94A3B8', 'stroke-width': 3 }, mbG);
  E('line', { x1: -74, y1: 120, x2: -74, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, mbG);
  T(mbG, 126, 158, 'Molecular speed v (m s⁻¹)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mbG, -92, -130, 'N', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // Cold curve (narrow, tall) and Hot curve (broad, lower)
  const coldC = E('path', { d: 'M-74,120 C-30,118 -4,-104 38,-104 C80,-104 114,98 188,118 L310,120', fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 4 }, mbG);
  const hotC = E('path', { d: 'M-74,120 C-15,118 55,-14 128,-14 C200,-14 252,82 322,116', fill: 'rgba(239,68,68,0.20)', stroke: '#EF4444', 'stroke-width': 4 }, mbG);
  const v1L = E('line', { x1: 52, y1: -98, x2: 52, y2: 120, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, mbG);
  const v2L = E('line', { x1: 152, y1: -8, x2: 152, y2: 120, stroke: '#EF4444', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, mbG);
  T(mbG, 52, -112, 'Cold T₁ (tall)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const hotLbl = T(mbG, 214, -30, 'Hot T₂ (broad, flat)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(mbG, 52, 138, 'v_rms(T₁)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mbG, 152, 138, 'v_rms(T₂)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(mbG, 0, 202, 'Total area under curve = total molecules N  (UNCHANGED when heated!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Microscopic Pressure Compare ('micro1')
  const cMic = ibphyCompare(d.fg,
    { title: 'HIGHER T  (FIXED V)', col: '#F5B731',
      body: '**TWO microscopic reasons:**\n1. Higher speed → **more frequent** wall hits\n2. Higher speed → **larger Δp** per hit!\n• Both boost F = Δp/Δt!' },
    { title: "SMALLER V  (FIXED T · BOYLE)", col: '#38BDF8',
      body: '**ONE microscopic reason ONLY:**\n1. Shorter wall distance → **more frequent** hits!\n• Average speed & **Δp** stay **UNCHANGED** (T is constant!)' },
    { w: 720 });

  // 6. 3D Pressure & Equal KE for He vs N2 ('rms1')
  const rmsG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, rmsG);
  T(rmsG, 0, -174, 'KINETIC PRESSURE & EQUAL AVERAGE KE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -140, width: 644, height: 84, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rmsG);
  T(rmsG, 0, -104, 'P = (1/3) ρ v_rms²      ·      E_k = ½ m v_rms² = (3/2) k_B T', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rmsG, 0, -72, 'Factor 1/3 comes from random motion in 3D axes (x, y, z)!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Animated He (fast tiny) vs N2 (slower heavier) race tracks at same T
  E('rect', { x: -322, y: -34, width: 644, height: 162, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, rmsG);
  T(rmsG, 0, -4, 'SAME TEMPERATURE T  →  SAME AVERAGE KE  →  v_rms ∝ 1/√m', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rmsG, -304, 46, 'Light He (4 g/mol):', { size: 17, weight: 800, fill: '#38BDF8' });
  T(rmsG, -304, 102, 'Heavy N₂ (28 g/mol):', { size: 17, weight: 800, fill: '#F5B731' });
  const heBall = E('circle', { cx: -80, cy: 40, r: 11, fill: ball('#38BDF8', '#0369A1') }, rmsG);
  const n2Ball = E('circle', { cx: -80, cy: 96, r: 17, fill: ball('#F5B731', '#B45309') }, rmsG);
  T(rmsG, 215, 46, '2.65× FASTER!', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(rmsG, 215, 102, 'Slower, retained', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(rmsG, 0, 174, 'Fast H₂ & He exceed Earth escape speed (11.2 km s⁻¹) → lost to space!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Monatomic Neon Internal Energy Worked Example ('intg1')
  const cNeon = ibphyCard(d.fg,
    '**MONATOMIC IDEAL GAS INTERNAL ENERGY (E_p = 0):**\n**U = N E_k = (3/2) N k_B T = (3/2) n R T = (3/2) P V**\n• Worked (**2.0 mol Ne at 400 K**):\n  **E_k = 1.5(1.38×10⁻²³)(400) = 8.28 × 10⁻²¹ J**\n  **U = 1.5(2.0)(8.31)(400) = 9972 J ≈ 9.97 kJ**',
    { w: 710, size: 22.5, tab: 'WORKED EXAMPLE — NEON', tabCol: '#0F766E', stroke: IBPHY.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cyl1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('assump1') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('kmt1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('micro1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rms1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('intg1') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(lwG, at('law1') + 0.05, end('law1') + 0.2, 780, 385);
  d.pop(cyG, at('cyl1') + 0.05, end('cyl1') + 0.2, 780, 385);
  d.pop(asSteps, at('assump1') + 0.05, end('assump1') + 0.2, 780, 390);
  d.pop(mbG, at('kmt1') + 0.05, end('kmt1') + 0.25, 780, 385);
  d.pop(cMic, at('micro1') + 0.05, end('micro1') + 0.2, 780, 380);
  d.pop(rmsG, at('rms1') + 0.05, end('rms1') + 0.2, 780, 385);
  d.pop(cNeon, at('intg1') + 0.05, end('intg1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('cyl1') && t <= end('cyl1') + 0.3) {
      const f = clamp((t - at('cyl1')) / Math.max(1, end('cyl1') - at('cyl1')));
      const comp = ease(clamp((f - 0.42) / 0.4));
      const py = lerp(-45, 22, comp);
      tr(piston, 0, py);
      attr(cylGas, 'y', py + 10); attr(cylGas, 'height', 121 - (py + 10));
      setText(cylLbl, comp > 0.5 ? 'V₂ = 0.012 m³ · 360 K (2× P!)' : 'V₁ = 0.020 m³ · 300 K');
      op(cS1, clamp(f * 3.5));
      op(cS2, clamp((f - 0.4) * 3.5));
    }
    if (t >= at('assump1') && t <= end('assump1') + 0.3) {
      const f = clamp((t - at('assump1')) / Math.max(1, end('assump1') - at('assump1')));
      asSteps.step(1 + f * 5.2);
    }
    if (t >= at('kmt1') && t <= end('kmt1') + 0.3) {
      const f = clamp((t - at('kmt1')) / Math.max(1, end('kmt1') - at('kmt1')));
      gBox.set('gas', t, lerp(0.2, 0.95, ease(f)));
      const hp = easeOut(clamp((f - 0.22) * 2.2));
      op(hotC, hp); op(v2L, hp); op(hotLbl, hp);
      setText(gTemp, f > 0.45 ? 'Hot T₂: higher v_rms!' : 'Cold T₁ → Heating…');
    }
    if (t >= at('rms1') && t <= end('rms1') + 0.3) {
      const bounce = (u, a, b) => { const L = b - a, m = ((u - a) % (2 * L) + 2 * L) % (2 * L); return a + (m < L ? m : 2 * L - m); };
      attr(heBall, 'cx', bounce(-80 + t * 265, -85, 118));
      attr(n2Ball, 'cx', bounce(-80 + t * 100, -85, 118));
    }
  };
});
