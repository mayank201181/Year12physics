/* Scene 1: D.4 [HL] Magnetic Flux & Flux Linkage.
   Rain-Hoop Analogy ('rain1'), SHOWPIECE 1: Animated Tilted Coil & Normal Angle Rule ('angle1'),
   Flux Linkage, Webers & Gauss's Law ('units1'), Three Ways to Change Flux ('three1'),
   Worked Example 1 Tilted Circular Coil ('tiltEx'), and SHOWPIECE 2: Animated 180° Flip ('flipEx'). */
scene('flux', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Rain-Hoop Discovery Analogy ('rain1')
  const rainG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, rainG);
  T(rainG, 0, -182, 'MAGNETIC FLUX Φ  ·  THE RAIN-HOOP ANALOGY [HL]', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Three rain columns: theta=0 (flat), theta=60 (half), theta=90 (edge-on)
  const cols = [
    { x: -215, title: 'θ = 0° (Flat)', sub: 'cos 0° = 1.0', res: 'MAX: Φ = BA', col: '#56D69B', rot: 0 },
    { x: 0,    title: 'θ = 60° (Tilted)', sub: 'cos 60° = 0.5', res: 'HALF: Φ = 0.5 BA', col: '#FFE45C', rot: 60 },
    { x: 215,  title: 'θ = 90° (Edge-on)', sub: 'cos 90° = 0', res: 'ZERO: Φ = 0', col: '#FF6B6B', rot: 90 },
  ];
  const rainDrops = [];
  cols.forEach((c, ci) => {
    E('rect', { x: c.x - 98, y: -142, width: 196, height: 262, rx: 14, fill: 'rgba(56,189,248,0.07)', stroke: c.col, 'stroke-width': 2 }, rainG);
    T(rainG, c.x, -114, c.title, { size: 16, weight: 800, anchor: 'middle', fill: c.col });
    // Vertical rain streaks
    for (let k = 0; k < 5; k++) {
      const rx = c.x - 56 + k * 28;
      const drop = E('line', { x1: rx, y1: -88, x2: rx, y2: -70, stroke: '#38BDF8', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0.75 }, rainG);
      rainDrops.push({ el: drop, base: -88 + ((ci * 17 + k * 23) % 90) });
    }
    // Hoop cross-section centered at (c.x, -14)
    const rad = c.rot * Math.PI / 180;
    const dx = Math.cos(rad) * 56, dy = Math.sin(rad) * 56;
    E('line', { x1: c.x - dx, y1: -14 - dy, x2: c.x + dx, y2: -14 + dy, stroke: '#F5B731', 'stroke-width': 6, 'stroke-linecap': 'round' }, rainG);
    // Normal vector (perpendicular up-right)
    const nx = Math.sin(rad) * 40, ny = -Math.cos(rad) * 40;
    E('line', { x1: c.x, y1: -14, x2: c.x + nx, y2: -14 + ny, stroke: '#FF6B6B', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, rainG);
    E('circle', { cx: c.x + nx, cy: -14 + ny, r: 4, fill: '#FF6B6B' }, rainG);
    T(rainG, c.x, 76, c.sub, { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(rainG, c.x, 104, c.res, { size: 15.5, weight: 800, anchor: 'middle', fill: c.col, font: FB });
  });

  E('rect', { x: -322, y: 138, width: 644, height: 58, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, rainG);
  T(rainG, 0, 174, 'Φ = B A cos θ = (B cos θ) A   ·   Only B_⊥ = B cos θ pierces the loop!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE 1: Animated Tilted Coil & N-C-N Geometry Rule ('angle1')
  const angG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, angG);
  T(angG, 0, -182, 'GOLDEN GEOMETRY RULE  ·  N-C-N: NORMAL WITH COSINE!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left live diagram box (-325..55, -144..118)
  E('rect', { x: -325, y: -144, width: 382, height: 262, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, angG);
  for (let i = 0; i < 5; i++) {
    const yy = -108 + i * 44;
    E('line', { x1: -305, y1: yy, x2: 36, y2: yy, stroke: '#38BDF8', 'stroke-width': 1.8, opacity: 0.55 }, angG);
    E('polygon', { points: `42,${yy} 32,${yy - 4.5} 32,${yy + 4.5}`, fill: '#38BDF8', opacity: 0.7 }, angG);
  }
  T(angG, -296, -120, 'Uniform B →', { size: 15, weight: 800, fill: '#38BDF8' });

  const ax0 = -148, ay0 = -16;
  // Horizontal B reference from centre
  E('line', { x1: ax0, y1: ay0, x2: ax0 + 124, y2: ay0, stroke: '#38BDF8', 'stroke-width': 2.6, 'stroke-dasharray': '5 4' }, angG);
  T(angG, ax0 + 132, ay0 + 5, 'B', { size: 16, weight: 800, fill: '#38BDF8' });

  const tiltCoil = G(angG); tr(tiltCoil, ax0, ay0);
  E('ellipse', { cx: 0, cy: 0, rx: 22, ry: 74, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 4 }, tiltCoil);
  E('line', { x1: 0, y1: -74, x2: 0, y2: 74, stroke: '#FDE68A', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, tiltCoil);
  // Normal n arrow along +x
  E('line', { x1: 0, y1: 0, x2: 96, y2: 0, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, tiltCoil);
  E('polygon', { points: '104,0 92,-6 92,6', fill: '#FF6B6B' }, tiltCoil);
  // Right-angle marker between coil plane & normal
  E('polyline', { points: '0,-14 14,-14 14,0', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2 }, tiltCoil);
  T(tiltCoil, 82, -13, 'Normal n', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  const thetaArc = E('path', { fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, angG);
  const thetaLbl = T(angG, ax0 + 62, ay0 - 24, 'θ', { size: 17, weight: 800, fill: '#FFE45C' });
  const liveAngTxt = T(angG, -134, 102, 'θ = 35°  (plane α = 55°)  →  cos θ = 0.82', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right live bar + conversion rules
  E('rect', { x: 74, y: -144, width: 251, height: 262, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, angG);
  T(angG, 200, -112, 'LIVE FLUX METER', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 100, y: -92, width: 200, height: 22, rx: 8, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, angG);
  const fluxBar = E('rect', { x: 102, y: -90, width: 160, height: 18, rx: 6, fill: '#56D69B' }, angG);
  E('line', { x1: 92, y1: -50, x2: 306, y2: -50, stroke: '#475569', 'stroke-width': 1.8 }, angG);
  T(angG, 200, -22, 'Plane ⊥ B → θ = 0°', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(angG, 200, 4, 'Φ = BA  (MAX)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(angG, 200, 36, 'Plane ∥ B → θ = 90°', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(angG, 200, 62, 'Φ = 0  (ZERO)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(angG, 200, 96, 'Given plane α: θ = 90°−α', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -325, y: 136, width: 650, height: 60, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, angG);
  T(angG, 0, 173, 'N-C-N: Normal goes with Cosine, NEVER the plane!  (cos θ = sin α)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Flux Linkage, Webers & Gauss's Law ('units1')
  const unitG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.teal, 'stroke-width': 4 }, unitG);
  T(unitG, 0, -182, 'FLUX LINKAGE NΦ, WEBERS (Wb) & GAUSS’S LAW [HL]', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Flux linkage & SI units
  E('rect', { x: -325, y: -140, width: 326, height: 256, rx: 14, fill: 'rgba(20,184,166,0.10)', stroke: '#14B8A6', 'stroke-width': 2.5 }, unitG);
  T(unitG, -162, -106, 'N-TURN COIL LINKAGE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(unitG, -162, -66, 'NΦ = N B A cos θ', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -302, y1: -44, x2: -22, y2: -44, stroke: '#334155', 'stroke-width': 2 }, unitG);
  T(unitG, -162, -14, 'SI Unit: weber (Wb)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(unitG, -162, 18, '1 Wb = 1 T m² = 1 V s', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(unitG, -162, 48, '1 T = 1 Wb m⁻² (flux / area)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(unitG, -162, 86, '⚠  1 cm² = 10⁻⁴ m²  (NOT 10⁻²!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right box: Gauss's law for magnetism (closed 3D surface)
  E('rect', { x: 18, y: -140, width: 307, height: 256, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#A78BFA', 'stroke-width': 2.5 }, unitG);
  T(unitG, 172, -106, 'CLOSED SURFACE: Φ_net = 0', { size: 17, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  // Dashed Gaussian sphere enclosing bar magnet
  E('circle', { cx: 172, cy: -2, r: 64, fill: 'rgba(167,139,250,0.09)', stroke: '#A78BFA', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, unitG);
  E('rect', { x: 134, y: -16, width: 38, height: 26, rx: 4, fill: '#EF4444' }, unitG);
  E('rect', { x: 172, y: -16, width: 38, height: 26, rx: 4, fill: '#3B82F6' }, unitG);
  T(unitG, 153, 3, 'N', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(unitG, 191, 3, 'S', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('path', { d: 'M140,-16 C114,-54 230,-54 204,-16', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.2 }, unitG);
  E('path', { d: 'M140,10 C114,48 230,48 204,10', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.2 }, unitG);
  T(unitG, 172, 92, 'No monopoles → lines in = lines out!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -325, y: 134, width: 650, height: 62, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, unitG);
  T(unitG, 0, 172, 'N is dimensionless count → both Φ and NΦ carry SI unit weber (Wb)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Three Ways to Change Flux Linkage ('three1')
  const thrG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, thrG);
  T(thrG, 0, -182, 'THREE WAYS TO CHANGE NΦ = N B A cos θ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wCards = [
    { x: -215, num: '1. CHANGE B', col: '#38BDF8', desc1: 'Move bar magnet', desc2: 'or ramp coil B', eq: 'ΔΦ = A ΔB' },
    { x: 0,    num: '2. CHANGE A', col: '#56D69B', desc1: 'Slide rod on rails', desc2: 'or cross B edge', eq: 'ΔΦ = B ΔA' },
    { x: 215,  num: '3. CHANGE θ', col: '#F5B731', desc1: 'Rotate coil in B', desc2: '(AC generator!)', eq: 'ΔΦ = BA Δ(cos θ)' },
  ];
  wCards.forEach(w => {
    E('rect', { x: w.x - 98, y: -140, width: 196, height: 262, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: w.col, 'stroke-width': 2.5 }, thrG);
    T(thrG, w.x, -108, w.num, { size: 17.5, weight: 800, anchor: 'middle', fill: w.col });
    T(thrG, w.x, 56, w.desc1, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(thrG, w.x, 80, w.desc2, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(thrG, w.x, 108, w.eq, { size: 15.5, weight: 800, anchor: 'middle', fill: w.col, font: FB });
  });
  // Mini animated visuals inside each column (centred around y = -28)
  // Col 1: pulsing magnet moving toward coil
  const miniMag = G(thrG);
  E('rect', { x: -46, y: -12, width: 28, height: 24, rx: 4, fill: '#3B82F6' }, miniMag);
  E('rect', { x: -18, y: -12, width: 28, height: 24, rx: 4, fill: '#EF4444' }, miniMag);
  T(miniMag, -4, 5, 'N', { size: 13, weight: 800, anchor: 'middle', fill: '#FFF' });
  E('ellipse', { cx: -165, cy: -28, rx: 14, ry: 34, fill: 'none', stroke: '#F5B731', 'stroke-width': 4 }, thrG);
  // Col 2: sliding rod expanding rectangle
  E('polyline', { points: '58,-58 -58,-58 -58,2 58,2', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3.5 }, thrG);
  const miniArea = E('rect', { x: -56, y: -56, width: 64, height: 56, fill: 'rgba(86,214,155,0.22)' }, thrG);
  const miniRod = E('rect', { x: 6, y: -64, width: 10, height: 72, rx: 3, fill: '#F5B731' }, thrG);
  // Col 3: spinning coil in field
  E('line', { x1: 148, y1: -28, x2: 282, y2: -28, stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, thrG);
  const miniSpin = E('ellipse', { cx: 215, cy: -28, rx: 28, ry: 36, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 4 }, thrG);

  E('rect', { x: -325, y: 138, width: 650, height: 58, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, thrG);
  T(thrG, 0, 174, 'Hold B, A, and θ all steady → Δ(NΦ) = 0 → ZERO induced EMF!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Worked Example 1: Tilted Circular Coil ('tiltEx')
  const tiltExG = ibphySteps(d.fg, 'WORKED EXAMPLE 1 — TILTED CIRCULAR COIL [HL]', [
    ['GIVEN', '**N = 250**, **r = 4.0 cm**, **B = 0.30 T**, plane **30°**'],
    ['NORMAL θ', 'Spot trap! **θ = 90° − 30° = 60°** (**cos 60° = 0.5**)'],
    ['AREA A', '**A = π (0.040)² = 5.027 × 10⁻³ m²**'],
    ['FLUX Φ', '**Φ = 0.30 × 5.027×10⁻³ × 0.5 = 7.54 × 10⁻⁴ Wb**'],
    ['LINKAGE', '**NΦ = 250 × 7.540×10⁻⁴ = 0.188 Wb** (3 s.f.)'],
  ], { w: 720, stroke: IBPHY.emerald });

  // 6. SHOWPIECE 2: Animated 180° Coil Flip ('flipEx')
  const flipG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, flipG);
  T(flipG, 0, -182, 'WORKED EXAMPLE 2 — FLIPPING A COIL 180° (2NBA TRAP!)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left animated flip panel (-325..28, -140..118)
  E('rect', { x: -325, y: -140, width: 354, height: 258, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2 }, flipG);
  for (let i = 0; i < 4; i++) {
    const yy = -94 + i * 48;
    E('line', { x1: -305, y1: yy, x2: 12, y2: yy, stroke: '#38BDF8', 'stroke-width': 2, opacity: 0.55 }, flipG);
    E('polygon', { points: `18,${yy} 8,${yy - 4.5} 8,${yy + 4.5}`, fill: '#38BDF8', opacity: 0.75 }, flipG);
  }
  const fx0 = -148, fy0 = -20;
  const flipCoil = G(flipG); tr(flipCoil, fx0, fy0);
  E('ellipse', { cx: 0, cy: 0, rx: 18, ry: 68, fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 4.5 }, flipCoil);
  E('line', { x1: 0, y1: 0, x2: 84, y2: 0, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, flipCoil);
  E('polygon', { points: '92,0 80,-6 80,6', fill: '#FF6B6B' }, flipCoil);
  const flipN = T(flipCoil, 66, -14, 'n', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const flipRead = T(flipG, -148, 96, 'θ = 0°  →  NΦ = +0.40 Wb', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right arithmetic breakdown
  E('rect', { x: 46, y: -140, width: 279, height: 258, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#F06A8A', 'stroke-width': 2.5 }, flipG);
  T(flipG, 186, -108, 'SIGNED FLUX MATH', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flipG, 186, -74, 'N = 400 · B = 0.40 T', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(flipG, 186, -48, 'A = 2.5 × 10⁻³ m²', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 66, y1: -28, x2: 304, y2: -28, stroke: '#475569', 'stroke-width': 1.8 }, flipG);
  T(flipG, 186, 0, 'θ₁ = 0°:  NΦ₁ = +0.40 Wb', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(flipG, 186, 30, 'θ₂ = 180°: NΦ₂ = −0.40 Wb', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(flipG, 186, 66, 'Δ(NΦ) = −0.40 − 0.40', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(flipG, 186, 98, '|Δ(NΦ)| = 0.80 Wb = 2NBA!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -325, y: 136, width: 650, height: 60, rx: 12, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2 }, flipG);
  T(flipG, 0, 173, 'Flipping 180° reverses the normal → change is 2NBA (DOUBLE), NEVER zero!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('angle1') - 0.05, { set: 'stage', cast: { flux: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('units1') - 0.05, { set: 'room', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('three1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('tiltEx') - 0.05, { set: 'stage', cast: { ethan: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('flipEx') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(rainG, at('rain1') + 0.05, end('rain1') + 0.25, 780, 380);
  d.pop(angG, at('angle1') + 0.05, end('angle1') + 0.25, 780, 380);
  d.pop(unitG, at('units1') + 0.05, end('units1') + 0.25, 780, 380);
  d.pop(thrG, at('three1') + 0.05, end('three1') + 0.25, 780, 380);
  d.pop(tiltExG, at('tiltEx') + 0.05, end('tiltEx') + 0.25, 780, 380);
  d.pop(flipG, at('flipEx') + 0.05, end('flipEx') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('rain1') && t <= end('rain1') + 0.3) {
      const dt = t - at('rain1');
      rainDrops.forEach(rd => {
        const y = -88 + (((rd.base + 88) + dt * 85) % 120);
        attr(rd.el, 'y1', y); attr(rd.el, 'y2', y + 18);
      });
    }
    if (t >= at('angle1') && t <= end('angle1') + 0.3) {
      const thDeg = 18 + 66 * wave(t - at('angle1'), 5.2);
      const thRad = thDeg * Math.PI / 180;
      tr(tiltCoil, ax0, ay0, 1, -thDeg);
      const R = 52;
      const ex = ax0 + R * Math.cos(thRad), ey = ay0 - R * Math.sin(thRad);
      attr(thetaArc, 'd', `M${(ax0 + R).toFixed(1)},${ay0} A${R},${R} 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)}`);
      op(thetaLbl, thDeg > 10 ? 1 : 0);
      attr(thetaLbl, 'x', ax0 + (R + 18) * Math.cos(thRad * 0.5));
      attr(thetaLbl, 'y', ay0 - (R + 18) * Math.sin(thRad * 0.5) + 5);
      const c = Math.cos(thRad);
      attr(fluxBar, 'width', Math.max(4, 196 * c));
      const thI = Math.round(thDeg);
      setText(liveAngTxt, `θ = ${thI}°  (plane α = ${90 - thI}°)  →  cos θ = ${c.toFixed(2)}`);
    }
    if (t >= at('three1') && t <= end('three1') + 0.3) {
      const w = wave(t - at('three1'), 2.2);
      tr(miniMag, -242 + w * 40, -28);
      const rw = 36 + w * 60;
      attr(miniArea, 'width', rw);
      attr(miniRod, 'x', -56 + rw);
      attr(miniSpin, 'rx', Math.max(4, 30 * Math.abs(Math.cos((t - at('three1')) * 1.8))));
    }
    if (t >= at('tiltEx') && t <= end('tiltEx') + 0.3) {
      tiltExG.step(1 + 4.5 * clamp((t - at('tiltEx')) / Math.max(1, end('tiltEx') - at('tiltEx'))));
    }
    if (t >= at('flipEx')) {
      const p = P(t, at('flipEx') + 1.0, 2.4, ease);
      const deg = 180 * p;
      tr(flipCoil, fx0, fy0, 1, -deg); attr(flipN, 'transform', `rotate(${deg.toFixed(1)} 66 -19)`);
      const val = 0.40 * Math.cos(deg * Math.PI / 180);
      const sign = val >= 0 ? '+' : '−';
      setText(flipRead, `θ = ${Math.round(deg)}°  →  NΦ = ${sign}${Math.abs(val).toFixed(2)} Wb`);
    }
  };
});
