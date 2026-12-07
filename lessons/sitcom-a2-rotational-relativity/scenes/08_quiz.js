/* Scene 8: Quick-fire quiz + callback stinger.
   Uses ibphyQuizScene (which cleanly hides outro before sting1) plus bespoke Solid Sphere Society
   stinger panel where Ethan jokes about 3.60 yr proper time vs 6.00 yr on Dr Lin's lab clock! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -188, width: 690, height: 376, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'ZERO HOLLOW HOOPS PROMOTED  ·  IB PHYSICS LAB P1', { size: 21, weight: 800, anchor: 'middle', fill: IBPHY.gold, ls: 0.8 });
  const pass = T(panel, 0, -24, 'SOLID SPHERE SOCIETY', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5 [HL]  ·  N m ONLY  ·  NEVER FLIP γ!', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"3.60 yr proper time — wait, 6.00 yr on Dr Lin\'s clock!" — Ethan', { size: 21.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibphyQuizScene(S, {
    accent: IBPHY.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibphyPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.25), 0.35, linear));
    },
  });
  return base;
});
