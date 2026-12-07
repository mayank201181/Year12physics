/* Scene 4: D.4 [HL] Motional EMF & Sliding Rails.
   SHOWPIECE 1: Animated Sliding Rod on Conducting U-Rails ('deriv1'),
   Microscopic Electron Force Balance with No Wires ('deriv2'),
   SHOWPIECE 2: Live Current, Magnetic Braking & Power Balance ('brake1'),
   Worked Example 5 Sliding Rod ('rodEx'), Worked Example 6 Vertical Rails ('vertEx'),
   Aircraft Wingspan & Fuselage Paradox ('wing1'), and Animated Loop Crossing B ('loop1'). */
scene('motional', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  const drawXGrid = (parent, x0, y0, cols, rows, dx, dy) => {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = x0 + c * dx, cy = y0 + r * dy;
        E('circle', { cx, cy, r: 6, fill: 'none', stroke: '#38BDF8', 'stroke-width': 1.4, opacity: 0.65 }, parent);
        E('path', { d: `M${cx - 3.5},${cy - 3.5} L${cx + 3.5},${cy + 3.5} M${cx + 3.5},${cy - 3.5} L${cx - 3.5},${cy + 3.5}`, stroke: '#38BDF8', 'stroke-width': 1.4, opacity: 0.65 }, parent);
      }
    }
  };

  // 1. SHOWPIECE 1: Sliding Rod Swept Area Derivation ('deriv1')
  const der1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, der1G);
  T(der1G, 0, -182, 'MOTIONAL EMF  ε = B v L  ·  DERIVATION 1 (SWEPT AREA)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top diagram region (-325..325, -144..38)
  E('rect', { x: -325, y: -144, width: 650, height: 184, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, der1G);
  T(der1G, 308, -120, 'Uniform B into page (⊗)', { size: 14.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  drawXGrid(der1G, -220, -110, 8, 3, 72, 56);
  // U-rails
  E('polyline', { points: '290,-98 -260,-98 -260,6 290,6', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 4 }, der1G);
  E('rect', { x: -272, y: -68, width: 24, height: 44, rx: 3, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, der1G);
  T(der1G, -292, -40, 'R', { size: 17, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  // Swept area highlight rectangle (animated)
  const sweptRect = E('rect', { x: -40, y: -96, width: 100, height: 100, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, der1G);
  const sweptLbl = T(der1G, 10, -40, 'ΔA = LvΔt', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Sliding rod
  const slideRod1 = G(der1G);
  E('rect', { x: -7, y: -108, width: 14, height: 124, rx: 4, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, slideRod1);
  E('line', { x1: 12, y1: -46, x2: 72, y2: -46, stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round' }, slideRod1);
  E('polygon', { points: '80,-46 68,-53 68,-39', fill: '#56D69B' }, slideRod1);
  T(slideRod1, 88, -40, 'v', { size: 17, weight: 800, fill: '#56D69B' });
  T(slideRod1, 0, 28, 'Rod (L)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom derivation strip
  E('rect', { x: -325, y: 54, width: 650, height: 142, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, der1G);
  T(der1G, 0, 88, '1. Distance Δx = v Δt   ⇒   Swept Area ΔA = L v Δt', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(der1G, 0, 120, '2. Flux Change ΔΦ = B ΔA = B L v Δt   (N = 1, θ = 0°)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(der1G, 0, 156, '3. Faraday:  |ε| = ΔΦ / Δt = B v L   (oblique: B v L sin φ)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Derivation 2: Microscopic Lorentz Force Balance ('deriv2')
  const der2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, der2G);
  T(der2G, 0, -182, 'DERIVATION 2: ELECTRON FORCE BALANCE (NO WIRES NEEDED!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Isolated metal rod moving right in B into page
  E('rect', { x: -325, y: -140, width: 314, height: 262, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, der2G);
  drawXGrid(der2G, -294, -108, 4, 3, 84, 78);
  // Metal rod
  E('rect', { x: -196, y: -112, width: 54, height: 196, rx: 10, fill: 'rgba(245,158,11,0.34)', stroke: '#F59E0B', 'stroke-width': 3.5 }, der2G);
  T(der2G, -169, -86, '+ + +', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(der2G, -169, 70, '− − −', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Free electron in center with balanced forces
  const eDot = E('circle', { cx: -169, cy: -14, r: 12, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, der2G);
  T(der2G, -169, -9, 'e⁻', { size: 12.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
  // Upward electric force F_E = eE on negative electron (pointing up toward +)
  E('line', { x1: -169, y1: -28, x2: -169, y2: -64, stroke: '#56D69B', 'stroke-width': 3.5 }, der2G);
  E('polygon', { points: '-169,-72 -175,-60 -163,-60', fill: '#56D69B' }, der2G);
  T(der2G, -114, -56, 'F_E = eE', { size: 14, weight: 800, fill: '#56D69B' });
  // Downward magnetic force F_B = evB on negative electron
  E('line', { x1: -169, y1: 0, x2: -169, y2: 36, stroke: '#FF6B6B', 'stroke-width': 3.5 }, der2G);
  E('polygon', { points: '-169,44 -175,32 -163,32', fill: '#FF6B6B' }, der2G);
  T(der2G, -114, 36, 'F_B = evB', { size: 14, weight: 800, fill: '#FCA5A5' });
  // Velocity arrow right
  E('line', { x1: -134, y1: -14, x2: -74, y2: -14, stroke: '#FFE45C', 'stroke-width': 3.5 }, der2G);
  E('polygon', { points: '-66,-14 -78,-20 -78,-8', fill: '#FFE45C' }, der2G);
  T(der2G, -54, -8, 'v', { size: 17, weight: 800, fill: '#FFE45C' });
  T(der2G, -168, 108, 'Internal E points + → − (down)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right derivation steps
  E('rect', { x: 8, y: -140, width: 317, height: 262, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#14B8A6', 'stroke-width': 2.5 }, der2G);
  T(der2G, 166, -106, 'MICROSCOPIC PROOF', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(der2G, 166, -68, '1. Lorentz push: F_B = e v B', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(der2G, 166, -34, '2. Pile-up builds E = ε / L', { size: 15.5, weight: 700, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(der2G, 166, 4, '3. Steady-state balance:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(der2G, 166, 36, 'e E = e v B   ⇒   E = v B', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(der2G, 166, 74, 'ε = E L = B v L', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(der2G, 166, 104, 'Works for isolated wings/rods!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -325, y: 138, width: 650, height: 58, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, der2G);
  T(der2G, 0, 174, 'Theme A.5 Special Relativity link: in the rod’s rest frame, moving B creates E’ = vB!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE 2: Closed Loop Current, Magnetic Braking & Power Balance ('brake1')
  const brkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, brkG);
  T(brkG, 0, -182, 'MAGNETIC BRAKING FORCE & POWER CONSERVATION [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top live rail loop with animated anticlockwise current dots + opposing forces
  E('rect', { x: -325, y: -144, width: 650, height: 170, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, brkG);
  drawXGrid(brkG, -200, -114, 7, 2, 78, 86);
  // Closed loop wire with animated current dots (anticlockwise: up rod, left top rail, down R, right bottom rail)
  const loopWire = wire(brkG, [[120, 4], [120, -110], [-254, -110], [-254, 4], [120, 4]], { color: '#CBD5E1', width: 4, dotColor: '#A78BFA', dot: 5.5, spacing: 54 });
  E('rect', { x: -266, y: -76, width: 24, height: 46, rx: 3, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, brkG);
  T(brkG, -284, -46, 'R', { size: 16, weight: 800, anchor: 'end', fill: '#FFF' });
  E('rect', { x: 112, y: -118, width: 16, height: 132, rx: 4, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2 }, brkG);
  T(brkG, 98, -50, 'I ↑', { size: 15, weight: 800, anchor: 'end', fill: '#C4B5FD' });
  // Braking force left (red)
  E('line', { x1: 108, y1: -76, x2: 12, y2: -76, stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, brkG);
  E('polygon', { points: '2,-76 16,-84 16,-68', fill: '#FF6B6B' }, brkG);
  T(brkG, 4, -88, 'F_B = BIL (left)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Applied pulling force right (sky) & v (green)
  E('line', { x1: 132, y1: -76, x2: 228, y2: -76, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, brkG);
  E('polygon', { points: '238,-76 224,-84 224,-68', fill: '#38BDF8' }, brkG);
  T(brkG, 246, -70, 'F_app', { size: 15, weight: 800, fill: '#38BDF8' });
  E('line', { x1: 132, y1: -34, x2: 204, y2: -34, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, brkG);
  E('polygon', { points: '214,-34 202,-40 202,-28', fill: '#56D69B' }, brkG);
  T(brkG, 224, -28, 'v', { size: 16, weight: 800, fill: '#56D69B' });

  // Bottom equation boxes (2x2 grid)
  E('rect', { x: -325, y: 40, width: 316, height: 156, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, brkG);
  T(brkG, -167, 72, 'CURRENT & BRAKING', { size: 16.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(brkG, -167, 106, 'I = ε / R = B v L / R', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brkG, -167, 138, 'F_B = B I L = B² L² v / R', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(brkG, -167, 174, '⚠ Double B or L → 4× F_B & P!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 9, y: 40, width: 316, height: 156, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, brkG);
  T(brkG, 167, 72, 'EXACT POWER BALANCE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brkG, 167, 106, 'P_mech = F_app v = B²L²v² / R', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(brkG, 167, 138, 'P_elec = ε²/R = I²R = B²L²v²/R', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(brkG, 167, 174, 'P_mech = P_elec  (Energy conserved!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Worked Example 5: Sliding Rod Power Balance ('rodEx')
  const rodExG = ibphySteps(d.fg, 'WORKED EXAMPLE 5 — SLIDING ROD POWER BALANCE', [
    ['(a) EMF ε', '**ε = B v L = 0.60 × 5.0 × 0.40 = 1.2 V**'],
    ['(b) CURRENT', '**I = ε / R = 1.2 / 1.5 = 0.80 A**'],
    ['(c) FORCE', '**F_app = F_B = 0.60 × 0.80 × 0.40 = 0.192 N**'],
    ['(d) P_mech', '**P_mech = F_app v = 0.192 × 5.0 = 0.96 W**'],
    ['(d) P_elec', '**P_elec = I²R = (0.80)² × 1.5 = 0.96 W** ✓'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 5. Worked Example 6: Rod Falling on Vertical Rails ('vertEx')
  const vertExG = ibphySteps(d.fg, 'WORKED EXAMPLE 6 — VERTICAL RAILS TERMINAL SPEED', [
    ['GIVEN', '**0.040 kg, L = 0.50 m, R = 0.50 Ω, 0.70 T**'],
    ['BALANCE', 'At terminal **v_T**: **F_B = mg** ⇒ **B²L²v_T / R = mg**'],
    ['REARRANGE', '**v_T = m g R / (B² L²)**  (**g = 9.8 m s⁻²**)'],
    ['COMPUTE', '**v_T = (0.040 × 9.8 × 0.50) / (0.70² × 0.50²)**'],
    ['ANSWER', '**v_T = 0.196 / 0.1225 = 1.60 m s⁻¹**'],
  ], { w: 720, stroke: IBPHY.sky });

  // 6. Aircraft Wingspan & Fuselage Return-Wire Paradox ('wing1')
  const wingG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, wingG);
  T(wingG, 0, -182, 'AIRCRAFT WINGSPAN EMF & RETURN-WIRE PARADOX', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top aircraft diagram
  E('rect', { x: -325, y: -140, width: 650, height: 176, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, wingG);
  // Vertical B_V arrows pointing down through wings
  for (let i = 0; i < 7; i++) {
    const xx = -260 + i * 86;
    E('line', { x1: xx, y1: -124, x2: xx, y2: 14, stroke: '#38BDF8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4', opacity: 0.65 }, wingG);
    E('polygon', { points: `${xx},22 ${xx - 4.5},12 ${xx + 4.5},12`, fill: '#38BDF8', opacity: 0.75 }, wingG);
  }
  T(wingG, -304, -112, 'Wingspan L = 32 m  ·  v = 250 m s⁻¹', { size: 15, weight: 800, anchor: 'start', fill: '#FFE45C', font: FB });
  T(wingG, 304, -112, 'Earth B_V = 5.0×10⁻⁵ T ↓', { size: 14.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  // Stylized wing + fuselage silhouette
  E('rect', { x: -195, y: -62, width: 390, height: 18, rx: 8, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 2 }, wingG);
  E('ellipse', { cx: 0, cy: -53, rx: 24, ry: 34, fill: '#CBD5E1', stroke: '#475569', 'stroke-width': 2 }, wingG);
  T(wingG, -214, -47, '+', { size: 22, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(wingG, 214, -47, '−', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(wingG, 0, 12, 'ε = B_V v L = 5.0×10⁻⁵ × 250 × 32 = 0.40 V', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom paradox card
  E('rect', { x: -325, y: 52, width: 650, height: 144, rx: 14, fill: 'rgba(255,107,107,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, wingG);
  T(wingG, 0, 88, 'CAN YOU LIGHT A CABIN BULB BETWEEN THE WINGTIPS?  NO!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wingG, 0, 124, '• Use ONLY vertical B_V (horizontal B_H is parallel to wing-velocity plane → 0!)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(wingG, 0, 156, '• Any return wire inside the plane also moves at v → develops OPPOSING 0.40 V!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wingG, 0, 182, 'Closed loop encloses constant flux → ε_net = 0.40 − 0.40 = 0 V!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. Animated Closed Loop Crossing Uniform B ('loop1')
  const loopG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, loopG);
  T(loopG, 0, -182, 'CLOSED LOOP ENTERING, CROSSING & EXITING UNIFORM B', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -325, y: -140, width: 650, height: 220, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, loopG);
  // Central finite B region (-140..140)
  E('rect', { x: -135, y: -124, width: 270, height: 188, rx: 10, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, loopG);
  drawXGrid(loopG, -100, -90, 4, 3, 66, 62);
  T(loopG, 0, -104, 'Uniform B Region (⊗)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Moving square loop (80x80)
  const mvLoop = G(loopG);
  const mvRect = E('rect', { x: -40, y: -40, width: 80, height: 80, rx: 6, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 4.5 }, mvLoop);
  const mvLbl = T(mvLoop, 0, 6, 'I', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const loopStatus = T(loopG, 0, 114, 'ENTERING: Φ rising → I flows!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -325, y: 138, width: 650, height: 58, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, loopG);
  T(loopG, 0, 174, 'Wholly inside B: both sides induce BvL opposing each other → ε_net = 0 (ΔΦ = 0)!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('deriv2') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('brake1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('rodEx') - 0.05, { set: 'room', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vertEx') - 0.05, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('wing1') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('loop1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(der1G, at('deriv1') + 0.05, end('deriv1') + 0.25, 780, 380);
  d.pop(der2G, at('deriv2') + 0.05, end('deriv2') + 0.25, 780, 380);
  d.pop(brkG, at('brake1') + 0.05, end('brake1') + 0.25, 780, 380);
  d.pop(rodExG, at('rodEx') + 0.05, end('rodEx') + 0.25, 780, 380);
  d.pop(vertExG, at('vertEx') + 0.05, end('vertEx') + 0.25, 780, 380);
  d.pop(wingG, at('wing1') + 0.05, end('wing1') + 0.25, 785, 380);
  d.pop(loopG, at('loop1') + 0.05, end('loop1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('deriv1') && t <= end('deriv1') + 0.3) {
      const p = wave(t - at('deriv1'), 3.4);
      const rx = lerp(-40, 175, p);
      tr(slideRod1, rx, 0);
      attr(sweptRect, 'width', Math.max(8, rx + 40));
      attr(sweptLbl, 'x', -40 + (rx + 40) / 2);
      op(sweptLbl, rx > 18 ? 1 : 0);
    }
    if (t >= at('deriv2') && t <= end('deriv2') + 0.3) {
      const bob = Math.sin((t - at('deriv2')) * 4) * 3;
      attr(eDot, 'cy', -14 + bob);
    }
    if (t >= at('brake1') && t <= end('brake1') + 0.3) {
      loopWire.upd(t - at('brake1'), 78);
    }
    if (t >= at('rodEx') && t <= end('rodEx') + 0.3) {
      rodExG.step(1 + 4.5 * clamp((t - at('rodEx')) / Math.max(1, end('rodEx') - at('rodEx'))));
    }
    if (t >= at('vertEx') && t <= end('vertEx') + 0.3) {
      vertExG.step(1 + 4.5 * clamp((t - at('vertEx')) / Math.max(1, end('vertEx') - at('vertEx'))));
    }
    if (t >= at('loop1')) {
      const dur = Math.max(1, end('loop1') - at('loop1'));
      const p = clamp((t - at('loop1')) / (dur * 0.88));
      const lx = lerp(-245, 245, p);
      tr(mvLoop, lx, -24);
      const leftEdge = lx - 40, rightEdge = lx + 40;
      const entering = rightEdge > -135 && leftEdge < -135;
      const inside = leftEdge >= -135 && rightEdge <= 135;
      const exiting = leftEdge < 135 && rightEdge > 135;
      if (entering) {
        attr(mvRect, 'stroke', '#56D69B'); setText(mvLbl, 'I ↺');
        setText(loopStatus, 'ENTERING: Φ rising → anticlockwise current I flows!');
      } else if (inside) {
        attr(mvRect, 'stroke', '#94A3B8'); setText(mvLbl, 'I = 0');
        setText(loopStatus, 'WHOLLY INSIDE: ΔΦ = 0 → ε_net = BvL − BvL = 0!');
      } else if (exiting) {
        attr(mvRect, 'stroke', '#FB923C'); setText(mvLbl, 'I ↻');
        setText(loopStatus, 'EXITING: Φ falling → clockwise current I flows!');
      } else {
        attr(mvRect, 'stroke', '#64748B'); setText(mvLbl, 'I = 0');
        setText(loopStatus, 'OUTSIDE FIELD: B = 0 → no induced EMF');
      }
    }
  };
});
