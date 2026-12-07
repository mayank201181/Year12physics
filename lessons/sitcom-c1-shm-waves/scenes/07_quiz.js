/* Scene 7: Quick-fire quiz + callback stinger.
   Uses ibphyQuizScene (which cleanly hides outro before sting1) plus bespoke
   Mind the Minus, Read the Axis Club stinger panel where Ethan catches himself on ±x₀/√2! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -348, y: -185, width: 696, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBPHY.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'a = −ω²x  ·  v = fλ  ·  IB PHYSICS LAB P1', { size: 21, weight: 800, anchor: 'middle', fill: IBPHY.gold, ls: 0.8 });
  const pass = T(panel, 0, -24, 'MIND THE MINUS, READ THE AXIS', { size: 37, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  RADIANS LOCKED  ·  COMPRESSIONS AT y = 0!', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"Equal energies at half amplitude — WAIT, ±x₀/√2!" — Ethan', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
