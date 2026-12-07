/* Scene 7: Quick-fire quiz + callback stinger.
   Uses ibphyQuizScene (which cleanly hides outro before sting1) plus bespoke
   Negative Wells, Zero Work Club stinger panel where Ethan catches his V_g minus sign! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'THEME D.1–D.3 FIELDS & MOTION  ·  IB PHYSICS LAB P1', { size: 20, weight: 800, anchor: 'middle', fill: IBPHY.gold, ls: 0.8 });
  const pass = T(panel, 0, -24, 'NEGATIVE WELLS, ZERO WORK!', { size: 39, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  CENTRE-TO-CENTRE LOCKED  ·  ELECTRONS FLIPPED!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"Gravitational potential is +GM/r — WAIT, −GM/r!" — Ethan', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibphyQuizScene(S, {
    accent: IBPHY.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibphyPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
