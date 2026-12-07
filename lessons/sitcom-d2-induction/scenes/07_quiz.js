/* Scene 7: Quick-fire quiz + callback stinger.
   Uses ibphyQuizScene (which cleanly hides outro before sting1) plus bespoke
   Change It or Lose It Club stinger panel where Ethan catches his 10 T static MRI blunder! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'THEME D.4 ELECTROMAGNETIC INDUCTION [HL]  ·  LAB P1', { size: 19, weight: 800, anchor: 'middle', fill: IBPHY.gold, ls: 0.8 });
  const pass = T(panel, 0, -24, 'CHANGE IT OR LOSE IT!', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  NORMAL ANGLES LOCKED  ·  LENZ SIGNS SAVED!', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"Static 10 T MRI induces HUGE voltage — WAIT, ZERO!" — Ethan', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
