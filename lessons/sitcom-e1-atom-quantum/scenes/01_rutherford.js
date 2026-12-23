/* Scene 1: E.1 [SL] Rutherford alpha-Scattering & the Nuclear Atom.
   Plum Pudding vs Geiger-Marsden Vacuum Apparatus ('plum1'),
   SHOWPIECE Live Animated Gold Foil alpha-Beam Scattering ('obs1' + 'obs2'),
   Bowling-ball vs Ping-pong-ball Electron Debunk ('elec1'),
   Gold Foil Malleability & Vacuum Design ('foil1'),
   and Classical Orbiting Electron Spiral-in Crisis ('stab1'). */
scene('rutherford', S => {
  const { at, end } = S;
  const d = ibphyDirector(S);

  d.add('room', ibphyRoom(d.bg));
  d.add('stage', ibphyStageBg(d.bg));
  d.who('ethan'); d.who('prof_lin'); d.who('vector'); d.who('flux'); d.who('quanta');

  // 1. Plum Pudding Prediction vs Geiger-Marsden Apparatus ('plum1')
  const plumG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.sky, 'stroke-width': 4 }, plumG);
  T(plumG, 0, -182, 'E.1 [SL] GEIGER–MARSDEN–RUTHERFORD (1909–1911)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Thomson Plum Pudding model
  E('rect', { x: -328, y: -145, width: 295, height: 256, rx: 14, fill: 'rgba(245,183,49,0.1)', stroke: IBPHY.gold, 'stroke-width': 2.5 }, plumG);
  T(plumG, -180, -114, "Thomson's 'Plum Pudding'", { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: -180, cy: -16, r: 66, fill: 'rgba(239,68,68,0.28)', stroke: '#FCA5A5', 'stroke-width': 2.5 }, plumG);
  T(plumG, -180, -54, 'Smeared + charge', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5' });
  [[-205, -24], [-152, -32], [-212, 12], [-176, 20], [-142, 4]].forEach(([ex, ey]) => {
    E('circle', { cx: ex, cy: ey, r: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, plumG);
    T(plumG, ex, ey + 4, '−', { size: 12, weight: 800, anchor: 'middle', fill: '#0F172A' });
  });
  // Straight arrow through plum pudding
  arrow(plumG, -308, -16, -54, -12, { color: '#56D69B', width: 3.5, head: 11 });
  T(plumG, -180, 76, 'Predicted: tiny deflection', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(plumG, -180, 98, '(at most 1°–2°)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: Evacuated chamber + Gold foil + movable ZnS screen
  E('rect', { x: -12, y: -145, width: 340, height: 256, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, plumG);
  T(plumG, 158, -114, 'Evacuated Chamber + ZnS Screen', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Vacuum chamber arc
  E('circle', { cx: 185, cy: -14, r: 78, fill: 'none', stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, plumG);
  // Lead alpha source box
  E('rect', { x: 12, y: -32, width: 58, height: 36, rx: 6, fill: '#475569', stroke: '#E2E8F0', 'stroke-width': 2 }, plumG);
  T(plumG, 41, -8, 'α (+2e)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Beam to thin gold foil
  E('line', { x1: 70, y1: -14, x2: 182, y2: -14, stroke: '#FFE45C', 'stroke-width': 3 }, plumG);
  E('rect', { x: 182, y: -56, width: 7, height: 84, rx: 2, fill: '#F5B731', stroke: '#FEF08A', 'stroke-width': 1.5 }, plumG);
  T(plumG, 185, -66, 'Gold foil', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Movable ZnS detector highlight
  E('path', { d: 'M 250 -52 A 78 78 0 0 1 250 24', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, plumG);
  const flashDot = E('circle', { cx: 262, cy: -14, r: 8, fill: '#4ADE80' }, plumG);
  T(plumG, 158, 92, 'α = ⁴₂He nucleus (+2e) · flashes on ZnS', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Bottom bar
  E('rect', { x: -328, y: 128, width: 656, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#475569', 'stroke-width': 2 }, plumG);
  T(plumG, 0, 168, 'Mono-energetic α beam hits ultra-thin gold foil inside vacuum!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE: Live Animated Rutherford Gold-Foil Beam Scattering ('obs1' + 'obs2')
  const ruthG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.gold, 'stroke-width': 4 }, ruthG);
  T(ruthG, 0, -186, 'RUTHERFORD α-SCATTERING — OBSERVATION → CONCLUSION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Live atomic target arena (x=-330..+45, y=-150..+120)
  E('rect', { x: -330, y: -152, width: 375, height: 274, rx: 14, fill: '#081326', stroke: '#334155', 'stroke-width': 2.5 }, ruthG);
  // Atom boundary circle (~10^-10 m)
  const ncx = -105, ncy = -14;
  E('circle', { cx: ncx, cy: ncy, r: 108, fill: 'rgba(56,189,248,0.07)', stroke: '#38BDF8', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' }, ruthG);
  T(ruthG, ncx, -128, 'Atom ~10⁻¹⁰ m (empty space)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#93C5FD' });
  // Gold nucleus (~10^-15 m)
  E('circle', { cx: ncx, cy: ncy, r: 22, fill: glow('#EF4444') }, ruthG);
  E('circle', { cx: ncx, cy: ncy, r: 11, fill: ball('#EF4444', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 1.5 }, ruthG);
  T(ruthG, ncx, ncy + 4, '+', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ruthG, ncx + 22, ncy + 30, 'Au (+79e)', { size: 13, weight: 800, anchor: 'start', fill: '#FCA5A5' });
  T(ruthG, ncx + 22, ncy + 45, '~7×10⁻¹⁵ m', { size: 12.5, weight: 700, anchor: 'start', fill: '#FCA5A5' });

  // Static trajectory guide paths
  E('path', { d: 'M-318,-88 L30,-88', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, opacity: 0.75 }, ruthG);
  E('path', { d: 'M-318,62 L30,62', fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, opacity: 0.75 }, ruthG);
  E('path', { d: 'M-318,-48 Q-125,-48 18,-132', fill: 'none', stroke: '#F5B731', 'stroke-width': 2.5, opacity: 0.8 }, ruthG);
  E('path', { d: 'M-318,22 Q-125,22 18,104', fill: 'none', stroke: '#F5B731', 'stroke-width': 2.5, opacity: 0.8 }, ruthG);
  const backPath = E('path', { d: 'M-318,-18 Q-132,-18 -132,-13 Q-132,-6 -285,12', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.2 }, ruthG);

  // Moving animated alpha particles along paths
  const aTop = E('circle', { r: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, ruthG);
  const aBot = E('circle', { r: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 1.5 }, ruthG);
  const aMod = E('circle', { r: 6.5, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 1.5 }, ruthG);
  const aBack = E('circle', { r: 7.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, ruthG);
  const backRing = E('circle', { cx: -132, cy: -14, r: 16, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3 }, ruthG);

  // Right: 3 paired observation -> conclusion boxes
  const box1 = G(ruthG);
  E('rect', { x: 60, y: -152, width: 272, height: 82, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, box1);
  T(box1, 196, -122, '> 99% Straight Through', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(box1, 196, -96, '→ Atom is MOSTLY', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(box1, 196, -77, 'EMPTY SPACE (~10⁻¹⁰ m)', { size: 15, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const box2 = G(ruthG);
  E('rect', { x: 60, y: -56, width: 272, height: 82, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBPHY.gold, 'stroke-width': 2 }, box2);
  T(box2, 196, -26, 'Moderate Deflections', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(box2, 196, 0, '→ Nucleus is POSITIVE', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(box2, 196, 19, '(Coulomb repulsion)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  const box3 = G(ruthG);
  E('rect', { x: 60, y: 40, width: 272, height: 82, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, box3);
  T(box3, 196, 70, '~1 in 8000 Backscatter (>90°)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(box3, 196, 95, '→ Tiny, DENSE, MASSIVE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(box3, 196, 114, 'central nucleus (~10⁻¹⁵ m)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom bar
  E('rect', { x: -330, y: 142, width: 662, height: 64, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: IBPHY.teal, 'stroke-width': 2 }, ruthG);
  T(ruthG, 0, 181, 'Paper 2 rule: pair EVERY observation directly to its atomic conclusion!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Bowling Ball vs Ping-Pong Ball Misconception Bust ('elec1')
  const elecG = G(d.fg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.rose, 'stroke-width': 4 }, elecG);
  T(elecG, 0, -150, 'MISCONCEPTION BUST — WHY NOT ELECTRONS?', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bowling ball (alpha)
  E('circle', { cx: -155, cy: -22, r: 58, fill: ball('#F5B731', '#B45309'), stroke: '#FFFFFF', 'stroke-width': 3 }, elecG);
  T(elecG, -155, -24, 'α (+2e)', { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(elecG, -155, 4, '~7300 m_e', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A' });
  arrow(elecG, -88, -22, 65, -22, { color: '#56D69B', width: 6, head: 16 });
  // Ping-pong ball (electron)
  const pingE = G(elecG);
  E('circle', { r: 11, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, pingE);
  T(pingE, 0, 28, 'e⁻ (1 m_e)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  tr(pingE, 145, -22);
  E('rect', { x: -310, y: 74, width: 620, height: 92, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, elecG);
  T(elecG, 0, 110, 'Like a bowling ball hitting a ping-pong ball!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(elecG, 0, 144, 'Electrons cause negligible deflection — only a heavy nucleus backscatters α.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Why Gold Foil & Vacuum ('foil1')
  const foilC = ibphyCompare(d.fg,
    { title: 'WHY GOLD FOIL?', body: '• Ultra-malleable: hammered only a **few hundred atoms thick**\n• Minimizes **multiple scattering** so each α hits at most one nucleus', col: IBPHY.gold },
    { title: 'WHY VACUUM?', body: '• α-particles strongly ionize air molecules\n• Evacuated chamber prevents **energy loss** before hitting the foil or **ZnS** screen', col: IBPHY.sky },
    { w: 700 });

  // 5. Classical Spiral-In Crisis ('stab1')
  const stabG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.violet, 'stroke-width': 4 }, stabG);
  T(stabG, 0, -165, 'CLASSICAL CRISIS — WHY DON\'T ATOMS COLLAPSE?', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Spiral path into nucleus on left
  const scx = -165, scy = -8;
  let spD = '';
  for (let i = 0; i <= 80; i++) {
    const f = i / 80, ang = f * TAU * 2.6, rr = lerp(108, 16, f);
    spD += (i ? 'L' : 'M') + (scx + Math.cos(ang) * rr).toFixed(1) + ',' + (scy + Math.sin(ang) * rr).toFixed(1);
  }
  E('path', { d: spD, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, stabG);
  E('circle', { cx: scx, cy: scy, r: 16, fill: ball('#EF4444', '#991B1B'), stroke: '#FFFFFF', 'stroke-width': 2 }, stabG);
  T(stabG, scx, scy + 5, '+', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const spElec = E('circle', { r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, stabG);
  T(stabG, scx, 128, 'Classical collapse in ~10⁻¹¹ s!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right explanation card
  E('rect', { x: 0, y: -120, width: 322, height: 256, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, stabG);
  T(stabG, 161, -82, 'Classical Prediction:', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(stabG, 161, -48, 'Orbiting e⁻ accelerates', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(stabG, 161, -20, '→ radiates EM waves', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(stabG, 161, 8, '→ spirals in (~10⁻¹¹ s)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('line', { x1: 24, y1: 30, x2: 298, y2: 30, stroke: '#64748B', 'stroke-width': 2 }, stabG);
  T(stabG, 161, 64, 'Quantum Resolution:', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stabG, 161, 98, 'Bound electrons occupy', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(stabG, 161, 122, 'DISCRETE energy levels!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('obs1') - 0.05, { set: 'stage', cast: { vector: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('obs2') - 0.05, { set: 'stage', cast: { quanta: { x: 205, y: 470, s: 0.96, mood: 'shock' } } })
    .shot(at('elec1') - 0.05, { conf: 'ethan', cast: { ethan: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('foil1') - 0.05, { set: 'room', cast: { prof_lin: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('stab1') - 0.05, { conf: 'flux', cast: { flux: { x: 245, y: 440, s: 1.0, mood: 'shock' } } });

  d.pop(plumG, at('plum1') + 0.05, end('plum1') + 0.25, 780, 385);
  d.pop(ruthG, at('obs1') + 0.05, end('obs2') + 0.25, 780, 385);
  d.pop(elecG, at('elec1') + 0.05, end('elec1') + 0.25, 785, 380);
  d.pop(foilC, at('foil1') + 0.05, end('foil1') + 0.25, 780, 385);
  d.pop(stabG, at('stab1') + 0.05, end('stab1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    // ZnS flash twinkle in plum1
    if (t >= at('plum1') && t <= end('plum1') + 0.3) {
      op(flashDot, 0.3 + 0.7 * wave(t, 0.55));
    }
    // Live alpha scattering animation in obs1 + obs2
    if (t >= at('obs1') && t <= end('obs2') + 0.3) {
      const f1 = ((t - at('obs1')) * 0.55) % 1;
      const f2 = ((t - at('obs1')) * 0.55 + 0.45) % 1;
      attr(aTop, 'cx', lerp(-318, 30, f1)); attr(aTop, 'cy', -88);
      attr(aBot, 'cx', lerp(-318, 30, f2)); attr(aBot, 'cy', 62);
      // Moderate deflected alpha along quadratic curve (-318,-48) -> (-125,-48) -> (18,-132)
      const fm = ((t - at('obs1')) * 0.5 + 0.2) % 1;
      const omt = 1 - fm;
      attr(aMod, 'cx', omt * omt * (-318) + 2 * omt * fm * (-125) + fm * fm * 18);
      attr(aMod, 'cy', omt * omt * (-48) + 2 * omt * fm * (-48) + fm * fm * (-132));
      // Backscatter highlight during obs2
      const onBack = t >= at('obs2') - 0.05;
      op(box3, onBack ? 1 : 0.35);
      const fb = ((t - at('obs1')) * 0.45) % 1;
      let bx, by;
      if (fb < 0.5) {
        const u = fb / 0.5;
        bx = lerp(-318, -132, easeOut(u));
        by = -18;
      } else {
        const u = (fb - 0.5) / 0.5;
        bx = lerp(-132, -285, easeIn(u));
        by = lerp(-10, 12, u);
      }
      attr(aBack, 'cx', bx); attr(aBack, 'cy', by);
      op(backRing, onBack ? 0.35 + 0.65 * wave(t, 0.6) : 0);
      op(backPath, onBack ? 1 : 0.45);
    }
    // Ping-pong electron bounce in elec1
    if (t >= at('elec1') && t <= end('elec1') + 0.3) {
      const f = clamp((t - at('elec1') - 0.5) / 1.4);
      tr(pingE, lerp(145, 255, easeOut(f)), lerp(-22, -62, easeOut(f)));
    }
    // Classical spiral-in in stab1
    if (t >= at('stab1')) {
      const f = ((t - at('stab1')) * 0.38) % 1;
      const ang = f * TAU * 2.6, rr = lerp(108, 16, f);
      attr(spElec, 'cx', scx + Math.cos(ang) * rr);
      attr(spElec, 'cy', scy + Math.sin(ang) * rr);
    }
  };
});
