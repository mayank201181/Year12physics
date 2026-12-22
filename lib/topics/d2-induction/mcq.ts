import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: MAGNETIC FLUX, FARADAY'S LAW & LENZ'S LAW
  // ===========================================================================
  {
    id: "d2-induction-m1",
    title: "Paper 1A · Magnetic Flux, Faraday & Lenz",
    level: "HL",
    questions: [
      {
        id: "d2-induction-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "magnetic-flux-linkage",
        question: "Which combination of SI units is equivalent to the weber (Wb), the unit of magnetic flux?",
        options: ["{{V s}}", "{{V s^(-1)}}", "{{T m^(-2)}}", "{{N A^(-1) m^(-1)}}"],
        answerIndex: 0,
        hints: [
          "Recall Faraday's law relating EMF (in volts) to the rate of change of magnetic flux (in Wb per second).",
          "Rearranging {{ε = ΔΦ / Δt}} gives {{ΔΦ = ε Δt}}.",
        ],
        explanation:
          "From Faraday's law {{ε = -N(ΔΦ/Δt)}}, magnetic flux has units of EMF × time = **V s** (also equivalent to {{T m^2}} from {{Φ = BA}}). By contrast, {{N A^(-1) m^(-1)}} is the tesla (magnetic flux density), not the weber.",
      },
      {
        id: "d2-induction-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A square coil of side {{10 cm}} has {{50}} turns and lies with its plane perpendicular to a uniform magnetic field of {{0.40 T}}. What is the magnetic flux linkage through the coil?",
        options: ["0.0040 Wb", "0.20 Wb", "2.0 Wb", "20 Wb"],
        answerIndex: 1,
        hints: [
          "Convert the side length to metres first before computing the area {{A}}.",
          "Plane perpendicular to {{B}} means the normal is parallel to {{B}} ({{theta = 0°}}), so {{NΦ = NBA}}.",
        ],
        explanation:
          "Area {{A = (0.10 m)^2 = 0.010 m^2}}. Since the plane is perpendicular to {{B}}, {{theta = 0°}} and {{NΦ = N B A = 50 * 0.40 * 0.010 = 0.20 Wb}}. Forgetting {{N}} gives {{0.0040 Wb}}, and forgetting to convert {{cm^2}} to {{m^2}} gives an answer off by powers of 10.",
      },
      {
        id: "d2-induction-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A rectangular coil of {{100}} turns and area {{0.020 m^2}} is placed in a uniform magnetic field of {{0.50 T}}. The **plane of the coil** makes an angle of {{30°}} with the magnetic field lines. What is the magnetic flux linkage?",
        options: ["0.0050 Wb", "0.87 Wb", "0.50 Wb", "1.0 Wb"],
        answerIndex: 2,
        hints: [
          "Be careful: {{theta}} in {{NΦ = NBA cos theta}} is the angle between {{B}} and the **normal** to the coil, not its plane.",
          "If the plane makes {{30°}} with {{B}}, then {{theta = 90° - 30° = 60°}}.",
        ],
        explanation:
          "The normal makes {{theta = 90° - 30° = 60°}} with {{B}}, so {{NΦ = 100 * 0.50 * 0.020 * cos 60° = 1.0 * 0.50 = 0.50 Wb}}. Using {{cos 30°}} instead of {{cos 60°}} is the classic angle trap that produces {{0.87 Wb}}.",
      },
      {
        id: "d2-induction-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "magnetic-flux-linkage",
        question:
          "A 200-turn coil of area {{5.0 * 10^(-3) m^2}} initially lies with its plane perpendicular to a uniform magnetic field of {{0.30 T}}. The coil is then rotated through {{180°}}. What is the magnitude of the change in magnetic flux linkage?",
        options: ["0 Wb", "0.15 Wb", "0.30 Wb", "0.60 Wb"],
        answerIndex: 3,
        hints: [
          "Flux is a signed quantity relative to the coil's normal vector.",
          "Rotating by {{180°}} flips the flux linkage from {{+NBA}} to {{-NBA}}, so {{|Δ(NΦ)| = 2NBA}}.",
        ],
        explanation:
          "Initially {{NΦ_1 = +200 * 0.30 * 5.0 * 10^(-3) = +0.30 Wb}}. After rotating {{180°}}, {{NΦ_2 = -0.30 Wb}}. Thus {{|Δ(NΦ)| = |-0.30 - 0.30| = 0.60 Wb}}. Assuming zero change ignores the reversal of the coil's face normal.",
      },
      {
        id: "d2-induction-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "faraday-lenz-laws",
        question:
          "A stationary closed copper coil sits inside an intense, completely uniform and steady {{5.0 T}} magnetic field for {{10 s}}. What is the induced EMF in the coil during this interval?",
        options: [
          "0 V, because magnetic flux is not changing",
          "0.50 V, because flux equals field over time",
          "5.0 V, because EMF equals magnetic field",
          "50 V, because EMF scales with field and time",
        ],
        answerIndex: 0,
        hints: [
          "Check Faraday's law: {{ε = -N(ΔΦ/Δt)}}.",
          "Does the magnetic flux {{Φ = BA cos theta}} change while the coil is stationary and {{B}} is steady?",
        ],
        explanation:
          "Induced EMF depends solely on the **rate of change** of flux linkage ({{ΔΦ/Δt}}). Because {{B}}, {{A}}, and {{theta}} are all constant, {{ΔΦ = 0}} and therefore {{ε = 0 V}} regardless of how strong the static field is.",
      },
      {
        id: "d2-induction-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "The magnetic flux through a single turn of a 400-turn coil increases uniformly from {{1.5 mWb}} to {{6.5 mWb}} in {{0.25 s}}. What is the magnitude of the induced EMF?",
        options: ["0.020 V", "8.0 V", "10.4 V", "12.8 V"],
        answerIndex: 1,
        hints: [
          "First find the change in flux {{ΔΦ = Φ_2 - Φ_1}} in webers ({{1 mWb = 10^(-3) Wb}}).",
          "Apply {{|ε| = N (ΔΦ / Δt)}}.",
        ],
        explanation:
          "{{ΔΦ = (6.5 - 1.5) * 10^(-3) = 5.0 * 10^(-3) Wb}}. By Faraday's law, {{|ε| = 400 * 5.0 * 10^(-3) / 0.25 = 2.0 / 0.25 = 8.0 V}}. Forgetting to multiply by {{N = 400}} yields the distractor {{0.020 V}}.",
      },
      {
        id: "d2-induction-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "A 250-turn coil of area {{4.0 * 10^(-3) m^2}} lies perpendicular to a magnetic field whose flux density reverses uniformly from {{+0.40 T}} to {{-0.40 T}} in {{0.050 s}}. What is the magnitude of the induced EMF?",
        options: ["0 V", "8.0 V", "16 V", "32 V"],
        answerIndex: 2,
        hints: [
          "When a field reverses from {{+0.40 T}} to {{-0.40 T}}, what is the magnitude of {{ΔB}}?",
          "Use {{|ΔB| = 0.80 T}} inside {{|ε| = N A |ΔB| / Δt}}.",
        ],
        explanation:
          "The total change in flux density is {{|ΔB| = |-0.40 - 0.40| = 0.80 T}}. Therefore {{|ε| = 250 * 4.0 * 10^(-3) * 0.80 / 0.050 = 0.80 / 0.050 = 16 V}}. Taking {{ΔB = 0.40 T}} halves the answer to {{8.0 V}}.",
      },
      {
        id: "d2-induction-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "faraday-lenz-laws",
        question: "Lenz's law is a direct consequence of which fundamental principle of physics?",
        options: [
          "Conservation of electric charge in closed loops",
          "Conservation of linear momentum in collisions",
          "Quantization of angular momentum in atoms",
          "Conservation of energy during flux changes",
        ],
        answerIndex: 3,
        hints: [
          "Ask what would happen if an induced current *aided* the motion of an approaching magnet instead of opposing it.",
          "If a magnet accelerated spontaneously while lighting a bulb, energy would appear out of nothing.",
        ],
        explanation:
          "If an induced current aided the flux change, a tiny nudge would produce runaway kinetic and electrical energy for free. Opposing the change ensures external mechanical work must be done to supply the electrical energy — expressing **conservation of energy**.",
      },
      {
        id: "d2-induction-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "The North pole of a bar magnet is pushed straight downwards towards the top face of a horizontal closed wire coil. Viewed from **above**, what magnetic pole is induced on the top face and in which direction does the induced current flow?",
        options: [
          "North pole; anticlockwise current",
          "North pole; clockwise current",
          "South pole; anticlockwise current",
          "South pole; clockwise current",
        ],
        answerIndex: 0,
        hints: [
          "By Lenz's law, the top face must **repel** the approaching North pole.",
          "Point your right thumb upwards (out of a North face); which way do your fingers curl when viewed from above?",
        ],
        explanation:
          "To oppose the approaching North pole, the top face of the coil becomes an induced **North pole** (repelling the magnet). By the right-hand grip rule with thumb pointing up out of the top face, fingers curl **anticlockwise** when viewed from above.",
      },
      {
        id: "d2-induction-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "The South pole of a bar magnet is pulled rapidly **upwards away** from the top face of a horizontal closed wire coil. Viewed from **above**, what magnetic pole is induced on the top face and in which direction does the induced current flow?",
        options: [
          "South pole; clockwise current",
          "North pole; anticlockwise current",
          "South pole; anticlockwise current",
          "North pole; clockwise current",
        ],
        answerIndex: 1,
        hints: [
          "Lenz's law opposes the magnet **leaving** — so should the coil attract or repel the receding South pole?",
          "An induced North pole attracts a receding South pole; now apply the right-hand grip rule from above.",
        ],
        explanation:
          "To oppose the departure of the South pole, the top face of the coil must **attract** it, becoming an induced **North pole**. Equally, upward flux entering the South pole is decreasing, so the coil induces an upward field — thumb up gives **anticlockwise** current from above.",
      },
      {
        id: "d2-induction-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "faraday-lenz-laws",
        question:
          "A bar magnet is dropped from rest vertically through a stationary solenoid connected to a voltage sensor. Compared with the entry EMF pulse, how does the **exit** EMF pulse compare?",
        options: [
          "Same polarity, taller peak, shorter duration, larger area",
          "Opposite polarity, equal peak, equal duration, equal area",
          "Opposite polarity, taller peak, shorter duration, equal area",
          "Opposite polarity, taller peak, longer duration, larger area",
        ],
        answerIndex: 2,
        hints: [
          "Flux increases on entry and decreases on exit, so how do the polarities compare? Does gravity accelerate the magnet as it falls?",
          "Recall that the area under an {{ε}}–{{t}} pulse equals the total change in flux linkage {{|Δ(NΦ)|}}.",
        ],
        explanation:
          "Because the magnet accelerates under gravity, it leaves faster than it entered, producing an **opposite polarity** pulse with a **taller peak** and **shorter duration**. Since total flux linkage enters from {{0}} to {{NΦ_max}} and exits back to {{0}}, both pulses enclose **equal area**.",
      },
      {
        id: "d2-induction-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "The induced EMF across a 200-turn coil forms a triangular pulse rising linearly from {{0 V}} to {{6.0 V}} and returning linearly to {{0 V}} over a total duration of {{0.040 s}}. What is the magnitude of the total change in magnetic flux through **one turn**?",
        options: ["0.12 Wb", "1.2 mWb", "24 Wb", "0.60 mWb"],
        answerIndex: 3,
        hints: [
          "The area under an {{ε}}–{{t}} graph equals the total change in flux **linkage** {{N |ΔΦ|}}.",
          "Compute the triangle area {{1/2 * base * height}}, then divide by {{N = 200}} to get flux change per turn.",
        ],
        explanation:
          "Area of triangle = {{1/2 * 0.040 * 6.0 = 0.12 Wb = N |ΔΦ|}}. Dividing by {{N = 200}} turns gives {{|ΔΦ| = 0.12 / 200 = 6.0 * 10^(-4) Wb = 0.60 mWb}}. Forgetting to divide by {{N}} gives {{0.12 Wb}}.",
      },
      {
        id: "d2-induction-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "faraday-lenz-laws",
        question:
          "A uniform magnetic field perpendicular to a closed coil of fixed resistance {{R}} changes linearly from {{B_1}} to {{B_2}}. If the exact same change from {{B_1}} to {{B_2}} is repeated in **half the time**, how do the induced EMF and the total charge flowing around the coil change?",
        options: [
          "EMF doubles; total charge unchanged",
          "EMF doubles; total charge doubles",
          "EMF halves; total charge unchanged",
          "EMF unchanged; total charge halves",
        ],
        answerIndex: 0,
        hints: [
          "From {{|ε| = N ΔΦ / Δt}}, halving {{Δt}} doubles both {{|ε|}} and the current {{I}}.",
          "Total charge is {{Q = I Δt}}: substitute {{I = N ΔΦ / (R Δt)}} and see what cancels!",
        ],
        explanation:
          "Halving {{Δt}} **doubles** the induced EMF and current. However, total induced charge {{Q = I Δt = (N ΔΦ / (R Δt)) * Δt = N ΔΦ / R}} depends ONLY on total flux change and resistance — so {{Q}} is completely **unchanged**!",
      },
      {
        id: "d2-induction-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "Identical strong magnets are dropped down two vertical copper pipes: Pipe X is solid, while Pipe Y has a narrow vertical slit cut along its entire length. What is observed?",
        options: [
          "Both magnets fall slowly at the same terminal speed",
          "The magnet falls more slowly in Pipe X than in Pipe Y",
          "The magnet falls more slowly in Pipe Y than in Pipe X",
          "Both magnets hover motionless halfway down each pipe",
        ],
        answerIndex: 1,
        hints: [
          "In which plane do the braking eddy currents circulate around the falling magnet?",
          "A vertical slit cuts straight across horizontal circular current loops in the copper wall.",
        ],
        explanation:
          "In Pipe X, large eddy currents circulate right round the tube wall, so the magnetic braking is strong and the magnet falls slowly. In Pipe Y the slit breaks those loops. Only smaller loops can flow inside the wall, so the braking is weaker and the magnet falls **faster than in Pipe X** (but still more slowly than in free fall).",
      },
      {
        id: "d2-induction-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "magnetic-flux-linkage",
        question:
          "A circular coil of {{N}} turns and radius {{r}} is unwound and rewound using the exact same length of wire into a circular coil of radius {{r/2}} (which therefore has {{2N}} turns). Both coils sit perpendicular to the same uniform magnetic field {{B}}. What is the ratio {{(\"new flux linkage\") / (\"original flux linkage\")}}?",
        options: ["0.25", "2.0", "0.50", "1.0"],
        answerIndex: 2,
        hints: [
          "Express area in terms of radius: {{A = pi r^2}}. What happens to {{A}} when {{r}} is halved?",
          "Multiply the factor by which {{N}} changes ({{2}}) by the factor by which {{A}} changes ({{1/4}}).",
        ],
        explanation:
          "Original flux linkage is {{N B (pi r^2)}}. Halving the radius reduces area to {{A' = pi (r/2)^2 = A/4}}, while doubling the number of turns gives {{N' = 2N}}. Thus {{N' B A' = (2N) B (A/4) = 0.50 N B A}}, giving a ratio of **0.50**.",
      },
      {
        id: "d2-induction-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A circular coil of {{80}} turns and diameter {{20 cm}} is placed in a uniform magnetic field so that the **normal** to the coil makes an angle of {{60°}} with the field lines. If the total magnetic flux linkage is {{0.314 Wb}}, what is the magnetic flux density {{B}}?",
        options: ["0.125 T", "0.0625 T", "0.144 T", "0.250 T"],
        answerIndex: 3,
        hints: [
          "Convert diameter {{20 cm}} into radius {{r = 0.10 m}} before finding area {{A = pi r^2}}.",
          "Rearrange {{NΦ = N B A cos theta}} for {{B}} using {{theta = 60°}}.",
        ],
        explanation:
          "The radius is {{r = 0.10 m}}, so {{A = pi (0.10)^2 = 0.0314 m^2}}. From {{NΦ = N B A cos 60°}}, {{B = 0.314 / (80 * 0.0314 * 0.50) = 0.250 T}}. Forgetting the {{cos 60° = 0.50}} factor halves the result to {{0.125 T}}, and mistakenly using diameter {{0.20 m}} as the radius quadruples the area to yield {{0.0625 T}}.",
      },
      {
        id: "d2-induction-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "faraday-lenz-laws",
        question:
          "The magnetic flux linkage {{NΦ}} through a coil increases linearly from {{0.20 Wb}} to {{0.80 Wb}} between {{t = 0}} and {{t = 0.30 s}}, remains constant until {{t = 0.50 s}}, and then falls linearly to {{0 Wb}} at {{t = 0.70 s}}. During which interval is the magnitude of the induced EMF greatest, and what is that magnitude?",
        options: [
          "0.00 s to 0.30 s; 2.0 V",
          "0.50 s to 0.70 s; 4.0 V",
          "0.30 s to 0.50 s; 4.0 V",
          "0.50 s to 0.70 s; 1.1 V",
        ],
        answerIndex: 1,
        hints: [
          "Induced EMF equals the magnitude of the **gradient** {{|Δ(NΦ) / Δt|}} on a flux-linkage versus time graph.",
          "Compute {{|Δ(NΦ) / Δt|}} separately for each of the three intervals.",
        ],
        explanation:
          "From {{0}} to {{0.30 s}}, {{|ε| = (0.80 - 0.20)/0.30 = 2.0 V}}; from {{0.30 s}} to {{0.50 s}}, flux is constant so {{ε = 0 V}}; from {{0.50 s}} to {{0.70 s}}, {{|ε| = 0.80 / 0.20 = 4.0 V}}. Choosing {{0.30 s}} to {{0.50 s}} is the common trap of equating maximum flux with maximum EMF, while {{1.1 V}} mistakenly divides by total elapsed time {{0.70 s}}.",
      },
      {
        id: "d2-induction-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "A bar magnet is dropped vertically along the axis of a stationary copper coil whose two ends are left **unconnected** (an open circuit). Which statement accurately describes what happens as the magnet enters the coil?",
        options: [
          "An EMF is induced across the coil ends, but zero current flows and no magnetic braking occurs",
          "Zero EMF is induced across the coil ends, so zero current flows and no magnetic braking occurs",
          "An EMF is induced across the coil ends, driving large loops of current that brake the magnet",
          "Zero EMF is induced while entering, because Faraday's law applies only to complete circuits",
        ],
        answerIndex: 0,
        hints: [
          "Does Faraday's law {{ε = -N(ΔΦ/Δt)}} require a closed loop to induce an EMF across the terminals?",
          "Without a closed conducting path, what are the induced current {{I}} and magnetic braking force?",
        ],
        explanation:
          "Changing flux linkage **always induces an EMF** across the coil terminals by Faraday's law, even in an open circuit. However, because the circuit is broken, **zero induced current** flows, so there is no opposing magnetic field and **no magnetic braking**. Stating that zero EMF is induced in an open coil is a frequent IB exam mistake.",
      },
      {
        id: "d2-induction-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "faraday-lenz-laws",
        question:
          "A long straight horizontal wire carries a current to the right that is **increasing** at a steady rate. A small closed rectangular wire loop lies in the same plane directly **below** the straight wire. What are the direction of the induced current in the loop and the net magnetic force on the loop?",
        options: [
          "Clockwise current; net force upward toward the wire",
          "Clockwise current; net force downward away from the wire",
          "Anticlockwise current; net force upward toward the wire",
          "Anticlockwise current; net force downward away from the wire",
        ],
        answerIndex: 3,
        hints: [
          "Use the right-hand grip rule on the straight wire to determine whether its magnetic field below the wire points into or out of the page.",
          "Because that flux is increasing, Lenz's law drives an opposing field AND pushes the loop toward a weaker-field region.",
        ],
        explanation:
          "By the right-hand grip rule, a rightward current creates magnetic flux **into the page** below the wire. As current increases, inward flux grows, so Lenz's law induces an outward field via an **anticlockwise** current. The closer top edge carries leftward current (opposite to the straight wire) and is repelled more strongly than the distant bottom edge is attracted, giving a net force **downward away from the wire** (reducing flux). Choosing clockwise current confuses opposing the *increase* with matching the existing field.",
      },
      {
        id: "d2-induction-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "magnetic-flux-linkage",
        question:
          "Two single-turn flat loops are formed from identical lengths of insulated copper wire: one is shaped into a **circle** and the other into a **square**. Both lie with their planes perpendicular to the same uniform magnetic field {{B}}. What is the ratio {{(\"magnetic flux through circle\") / (\"magnetic flux through square\")}}?",
        options: ["{{pi / 4}}", "{{1}}", "{{4 / pi}}", "{{4 pi}}"],
        answerIndex: 2,
        hints: [
          "Express the radius {{r}} of the circle and side {{s}} of the square in terms of the common perimeter {{P}}.",
          "Compare {{A_circle = pi (P / (2 pi))^2}} with {{A_square = (P / 4)^2}}.",
        ],
        explanation:
          "For wire length {{P}}, the circle has radius {{r = P / (2 pi)}} and area {{A_c = P^2 / (4 pi)}}, whereas the square has side {{s = P / 4}} and area {{A_s = P^2 / 16}}. Since {{Φ = B A}}, the flux ratio equals {{A_c / A_s = (1 / (4 pi)) / (1 / 16) = 4 / pi ≈ 1.27}}. Assuming a ratio of {{1}} falls for the misconception that equal perimeters enclose equal areas.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: MOTIONAL EMF, SLIDING RODS & MOVING LOOPS
  // ===========================================================================
  {
    id: "d2-induction-m2",
    title: "Paper 1A · Motional EMF & Moving Loops",
    level: "HL",
    questions: [
      {
        id: "d2-induction-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A straight conducting rod of length {{0.50 m}} moves at {{6.0 m s^(-1)}} perpendicular to a uniform magnetic field of {{0.40 T}}. What is the motional EMF induced across its ends?",
        options: ["0.12 V", "0.30 V", "4.8 V", "1.2 V"],
        answerIndex: 3,
        hints: [
          "Use the motional EMF formula for a straight conductor cutting field lines perpendicularly.",
          "Substitute into {{ε = B v L}}.",
        ],
        explanation:
          "Using {{ε = B v L = 0.40 * 6.0 * 0.50 = 1.2 V}}. Dividing instead of multiplying by length {{0.50 m}} produces the tempting error {{4.8 V}}.",
      },
      {
        id: "d2-induction-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "An aircraft of wingspan {{40 m}} flies horizontally due north at {{200 m s^(-1)}} in a region where Earth's magnetic field has a vertical component of {{4.5 * 10^(-5) T}} and a horizontal component of {{2.0 * 10^(-5) T}}. What is the induced EMF between its wingtips?",
        options: ["0.36 V", "0.16 V", "0.39 V", "0.52 V"],
        answerIndex: 0,
        hints: [
          "As the wings sweep out a horizontal plane, which component of Earth's magnetic field passes perpendicularly through that swept area?",
          "Only the **vertical** component {{B_V = 4.5 * 10^(-5) T}} is cut by horizontal wings flying north.",
        ],
        explanation:
          "The horizontal wings sweep out a horizontal area, cutting only the **vertical** component of Earth's field: {{ε = B_V v L = 4.5 * 10^(-5) * 200 * 40 = 0.36 V}}. Using the horizontal component gives {{0.16 V}}, and using the total field magnitude gives {{0.39 V}}.",
      },
      {
        id: "d2-induction-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "motional-emf",
        question:
          "In the microscopic derivation of {{ε = BvL}} for an isolated metal rod moving across a magnetic field, charge accumulation at the rod's ends stops when the magnetic force {{qvB}} on conduction electrons balances which force?",
        options: [
          "The gravitational weight of the electron",
          "The internal electrostatic force qE",
          "The viscous drag from the metal lattice",
          "The centripetal force along the rod",
        ],
        answerIndex: 1,
        hints: [
          "Separating negative electrons to one end and positive ions at the other creates a field inside the rod.",
          "Equilibrium occurs when {{qE = qvB}}, yielding {{E = vB}} and {{ε = EL = BvL}}.",
        ],
        explanation:
          "Charge separation builds up an internal uniform electric field {{E}} along the rod. Accumulation stops when the opposing **electrostatic force {{qE}}** equals the magnetic Lorentz force {{qvB}}, giving {{E = vB}} and potential difference {{ε = EL = BvL}}.",
      },
      {
        id: "d2-induction-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "motional-emf",
        question:
          "A vertical metal rod moves horizontally to the **right** through a uniform magnetic field directed **into the page**. Which end of the rod becomes positively charged, and where do conduction electrons accumulate?",
        options: [
          "Bottom end positive; electrons accumulate at top",
          "Top end positive; electrons accumulate at top",
          "Top end positive; electrons accumulate at bottom",
          "Bottom end positive; electrons accumulate at bottom",
        ],
        answerIndex: 2,
        hints: [
          "Find the direction of {{v × B}} for a positive charge moving right in a field into the page (right-hand rule).",
          "Remember electrons carry **negative** charge, so their magnetic force is opposite to {{v × B}}!",
        ],
        explanation:
          "For {{v}} right and {{B}} into the page, {{v × B}} points **upwards**. Negative electrons therefore experience a **downward** magnetic force and accumulate at the **bottom end**, leaving the **top end positively charged**.",
      },
      {
        id: "d2-induction-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A conducting rod of length {{0.60 m}} slides at {{4.0 m s^(-1)}} along smooth horizontal rails connected across a {{3.0 Ω}} resistor in a perpendicular uniform magnetic field of {{0.50 T}}. Assuming negligible rod and rail resistance, what is the induced current?",
        options: ["0.12 A", "1.2 A", "3.6 A", "0.40 A"],
        answerIndex: 3,
        hints: [
          "First find the motional EMF {{ε = B v L}}.",
          "Then apply Ohm's law {{I = ε / R}}.",
        ],
        explanation:
          "Motional EMF {{ε = B v L = 0.50 * 4.0 * 0.60 = 1.2 V}}. Dividing by total circuit resistance {{R = 3.0 Ω}} gives {{I = 1.2 / 3.0 = 0.40 A}}. Multiplying {{ε}} by {{R}} instead of dividing yields {{3.6 A}}.",
      },
      {
        id: "d2-induction-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "motional-emf",
        question:
          "A conducting rod of length {{L}} slides at speed {{v}} along rails forming a closed loop of total resistance {{R}} in a uniform perpendicular magnetic field {{B}}. What is the magnitude of the magnetic braking force opposing its motion?",
        options: [
          "{{(B^2 L^2 v) / R}}",
          "{{(B L v) / R}}",
          "{{(B^2 L^2 v^2) / R}}",
          "{{(B L v^2) / R}}",
        ],
        answerIndex: 0,
        hints: [
          "Combine the motor force {{F_B = B I L}} with the induced current {{I = B v L / R}}.",
          "Watch out not to confuse braking **force** ({{∝ v}}) with **power** ({{∝ v^2}})!",
        ],
        explanation:
          "Substituting {{I = BvL / R}} into {{F_B = B I L}} gives {{F_B = B^2 L^2 v / R}}. Note that {{B L v / R}} is the current, while {{B^2 L^2 v^2 / R}} is the mechanical/electrical power.",
      },
      {
        id: "d2-induction-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "motional-emf",
        question:
          "A conducting rod is pulled at constant speed {{v}} along smooth conducting rails across a uniform perpendicular field {{B}} with load resistor {{R}}. If {{B}} is **doubled** while {{v}}, {{L}}, and {{R}} stay fixed, how does the mechanical power required to maintain speed {{v}} change?",
        options: [
          "Increases by a factor of 2",
          "Increases by a factor of 4",
          "Increases by a factor of 8",
          "Remains unchanged",
        ],
        answerIndex: 1,
        hints: [
          "Write power in terms of {{B}}: {{P = ε^2 / R = (B v L)^2 / R}}.",
          "Because {{B}} is squared, doubling {{B}} changes {{P}} by {{2^2}}.",
        ],
        explanation:
          "Since {{P = F_B v = B^2 L^2 v^2 / R}}, power scales with {{B^2}}. Doubling {{B}} doubles the EMF (and current) AND doubles the field acting on that current, so braking force and mechanical power both **increase by a factor of 4**.",
      },
      {
        id: "d2-induction-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "motional-emf",
        question:
          "A closed rectangular wire loop moves at constant velocity from left to right across a wide region of uniform magnetic field {{B}} (much wider than the loop). When does an induced current flow in the loop?",
        options: [
          "Only while the entire loop is inside the field",
          "Continuously with constant direction across all stages",
          "While entering and exiting, in opposite directions",
          "While entering and exiting, in the same direction",
        ],
        answerIndex: 2,
        hints: [
          "When is the magnetic flux through the loop actually changing?",
          "While entering, flux increases; while fully inside, flux is constant; while exiting, flux decreases.",
        ],
        explanation:
          "Current flows **only while flux changes** — during entry (flux increasing) and exit (flux decreasing) — and in **opposite directions** by Lenz's law. While completely inside the uniform field, {{ΔΦ = 0}} so net EMF and current are zero.",
      },
      {
        id: "d2-induction-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A straight conductor of length {{0.50 m}} moves at {{8.0 m s^(-1)}} through a uniform magnetic field of {{0.25 T}}. The conductor is perpendicular to both {{v}} and {{B}}, while the velocity vector makes an angle of {{30°}} with the magnetic field lines. What is the induced EMF?",
        options: ["0 V", "0.87 V", "1.0 V", "0.50 V"],
        answerIndex: 3,
        hints: [
          "Only the velocity component **perpendicular** to {{B}} cuts magnetic field lines.",
          "Compute {{ε = B v L sin 30°}}.",
        ],
        explanation:
          "The perpendicular velocity component is {{v_⊥ = v sin 30° = 4.0 m s^(-1)}}. Thus {{ε = B L v sin 30° = 0.25 * 0.50 * 8.0 * 0.50 = 0.50 V}}. Using {{cos 30°}} gives {{0.87 V}}, and ignoring the angle gives {{1.0 V}}.",
      },
      {
        id: "d2-induction-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "motional-emf",
        question:
          "A metal rod slides at constant velocity {{v}} along smooth horizontal U-rails in a perpendicular magnetic field {{B}}. If the resistor {{R}} is suddenly removed (leaving an open circuit), what happens to the induced EMF across the rod and the magnetic braking force?",
        options: [
          "EMF stays BvL; braking force drops to zero",
          "EMF drops to zero; braking force drops to zero",
          "EMF stays BvL; braking force stays unchanged",
          "EMF doubles; braking force drops to zero",
        ],
        answerIndex: 0,
        hints: [
          "Does charge separation inside a moving conductor require a closed circuit?",
          "Without a closed path, {{I = 0}} — what does that do to {{F_B = B I L}}?",
        ],
        explanation:
          "The magnetic Lorentz force still separates electrons in the moving rod, so the **induced EMF remains {{BvL}}**. However, in an open circuit **current is zero** ({{I = 0}}), so the magnetic braking force {{F_B = BIL}} immediately drops to **zero**.",
      },
      {
        id: "d2-induction-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A rod slides on frictionless rails connected across a {{2.0 Ω}} resistor in a perpendicular magnetic field. A constant external pulling force of {{0.50 N}} keeps the rod moving at {{4.0 m s^(-1)}}. What is the induced EMF?",
        options: ["1.0 V", "2.0 V", "4.0 V", "8.0 V"],
        answerIndex: 1,
        hints: [
          "Use mechanical-to-electrical power conservation: {{P_mech = F v = ε^2 / R}}.",
          "Find {{P = 0.50 * 4.0 = 2.0 W}}, then solve {{ε = sqrt(P R)}}.",
        ],
        explanation:
          "Mechanical power input is {{P = F v = 0.50 * 4.0 = 2.0 W}}. By conservation of energy, {{P = ε^2 / R ⇒ ε = sqrt(2.0 * 2.0) = 2.0 V}}. Forgetting the square root gives the distractor {{4.0 V}}.",
      },
      {
        id: "d2-induction-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "motional-emf",
        question:
          "A conducting rod of mass {{m}} slides without friction down vertical conducting rails (joined at the top by resistor {{R}}) inside a horizontal magnetic field {{B}} perpendicular to the rails. If the resistance {{R}} is **doubled**, what happens to the rod's terminal velocity {{v_T}}?",
        options: ["Halves", "Decreases by a factor of 4", "Doubles", "Remains unchanged"],
        answerIndex: 2,
        hints: [
          "At terminal velocity, upward magnetic braking force equals downward weight: {{B^2 L^2 v_T / R = m g}}.",
          "Rearrange for {{v_T}} and check how {{v_T}} depends on {{R}}.",
        ],
        explanation:
          "Setting {{B^2 L^2 v_T / R = m g}} gives {{v_T = m g R / (B^2 L^2)}}. Doubling {{R}} halves the induced current at any given speed, so the rod must fall **twice as fast** before braking equals weight — {{v_T}} **doubles**.",
      },
      {
        id: "d2-induction-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "motional-emf",
        question:
          "A square wire loop of side {{L}} and total resistance {{R}} is pushed at constant speed {{v}} perpendicularly into a uniform magnetic field {{B}}. What total thermal energy is dissipated in the loop during the interval from first touching the field boundary to being completely inside?",
        options: [
          "{{(B^2 L^2 v) / R}}",
          "{{(B^2 L^2 v^2) / R}}",
          "{{(B L^3 v) / R}}",
          "{{(B^2 L^3 v) / R}}",
        ],
        answerIndex: 3,
        hints: [
          "Find the power dissipated while the leading edge crosses the field ({{P = ε^2 / R}}).",
          "Multiply power by the time required to move distance {{L}} at speed {{v}}: {{Δt = L / v}}.",
        ],
        explanation:
          "While entering, {{ε = BvL}}, so electrical power is {{P = B^2 L^2 v^2 / R}}. Entry takes time {{Δt = L / v}}. Total thermal energy dissipated is {{E = P Δt = (B^2 L^2 v^2 / R)(L / v) = B^2 L^3 v / R}} (equivalently work {{F_B L}}).",
      },
      {
        id: "d2-induction-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A straight conducting rod of length {{L = 0.40 m}} rotates in a flat plane about one fixed end at constant angular speed {{ω = 10 rad s^(-1)}}, perpendicular to a uniform magnetic field {{B = 0.50 T}}. What is the magnitude of the induced EMF between its pivot and outer tip?",
        options: ["0.40 V", "0.80 V", "0.20 V", "1.6 V"],
        answerIndex: 0,
        hints: [
          "Different parts of the rod move at different speeds — from {{0}} at the pivot to {{ωL}} at the tip — so use average speed {{v_avg = 1/2 ω L}}, OR use area swept per second!",
          "In one revolution ({{T = 2π/ω}}), the rod sweeps area {{π L^2}}, giving {{ε = B (π L^2) / (2π/ω) = 1/2 B ω L^2}}.",
        ],
        explanation:
          "Since speed varies linearly from {{0}} to {{ωL}}, the average speed is {{v_avg = 1/2 ωL}}, giving {{ε = B v_avg L = 1/2 B ω L^2 = 0.5 * 0.50 * 10 * (0.40)^2 = 0.40 V}}. Using tip speed {{ωL}} without the factor of {{1/2}} gives {{0.80 V}}.",
      },
      {
        id: "d2-induction-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "motional-emf",
        question:
          "A conducting rod on frictionless horizontal rails (connected across resistor {{R}} in a uniform vertical magnetic field {{B}}) is launched at initial speed {{v_0}} and then released with no external force. How does its velocity evolve?",
        options: [
          "Decelerates uniformly until stopping in finite distance",
          "Decelerates with decreasing magnitude as speed drops",
          "Continues at constant speed v₀ since rails are smooth",
          "Accelerates initially then settles to terminal speed",
        ],
        answerIndex: 1,
        hints: [
          "Express acceleration using {{a = F_B / m = -(B^2 L^2 / (mR)) v}}.",
          "As speed {{v}} drops, what happens to the braking force {{F_B ∝ v}} and the magnitude of deceleration?",
        ],
        explanation:
          "Because magnetic braking force is proportional to speed ({{F_B = B^2 L^2 v / R}}), the deceleration {{|a| = (B^2 L^2 / (mR)) v}} is greatest at launch and **decreases exponentially** as the rod slows down, converting its initial kinetic energy into heat in {{R}}.",
      },
      {
        id: "d2-induction-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "motional-emf",
        question:
          "An airliner cruising horizontally through Earth's vertical magnetic field develops a motional EMF of {{0.40 V}} between its wingtips. If an engineer connects an insulated return wire inside the wings between the wingtips through a low-voltage LED, what current flows through the LED?",
        options: [
          "A steady DC current driven by the 0.40 V EMF across the wingtips",
          "An alternating current caused by Earth's dipping magnetic field",
          "Zero current, because the return wire induces an equal opposing EMF",
          "Double the current, because the wing and wire EMFs add in series",
        ],
        answerIndex: 2,
        hints: [
          "Consider the closed loop formed by the metal wings and the insulated return wire travelling together through the same uniform vertical field.",
          "Does the total magnetic flux enclosed by that moving loop change with time?",
        ],
        explanation:
          "The return wire moves at the exact same speed {{v}} through the exact same magnetic field {{B}}, so it develops an identical {{0.40 V}} EMF opposing the wingtip EMF around the loop (equivalently, enclosed flux is constant so {{ΔΦ = 0}}). Net EMF and current are therefore **zero**. Expecting steady DC current forgets that the return path also cuts field lines.",
      },
      {
        id: "d2-induction-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A conducting rod of length {{0.50 m}} and internal resistance {{1.0 Ω}} slides at {{6.0 m s^(-1)}} along resistanceless horizontal rails connected across a {{3.0 Ω}} external resistor in a uniform perpendicular {{0.80 T}} magnetic field. What is the potential difference across the {{3.0 Ω}} resistor?",
        options: ["1.8 V", "2.4 V", "0.60 V", "0.80 V"],
        answerIndex: 0,
        hints: [
          "First find the induced EMF {{ε = B v L}} and the total circuit resistance {{R_total = R + r}}.",
          "Compute current {{I = ε / R_total}}, then multiply by the external resistance {{3.0 Ω}}.",
        ],
        explanation:
          "Motional EMF is {{ε = 0.80 * 6.0 * 0.50 = 2.4 V}}. With total resistance {{3.0 + 1.0 = 4.0 Ω}}, current is {{I = 2.4 / 4.0 = 0.60 A}}, giving terminal potential difference {{V = I R = 0.60 * 3.0 = 1.8 V}} across the load. Choosing {{2.4 V}} ignores the {{0.60 V}} potential drop across the rod's internal resistance.",
      },
      {
        id: "d2-induction-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "motional-emf",
        question:
          "A conducting rod slides at constant speed {{v}} along frictionless parallel rails joined by a resistor {{R}} in a uniform perpendicular magnetic field {{B}}. If the rail separation {{L}} is **doubled** and the resistance {{R}} is also **doubled** (keeping {{B}} and {{v}} fixed), how does the magnetic braking force {{F_B}} change?",
        options: ["Remains unchanged", "Halves", "Quadruples", "Doubles"],
        answerIndex: 3,
        hints: [
          "Write the full expression for magnetic braking force: {{F_B = (B^2 L^2 v) / R}}.",
          "Notice that {{L}} is squared while {{R}} appears to the first power.",
        ],
        explanation:
          "From {{F_B = B^2 L^2 v / R}}, doubling {{L}} multiplies the numerator by {{2^2 = 4}}, while doubling {{R}} multiplies the denominator by {{2}}. The net factor is {{4 / 2 = 2}}, so the braking force **doubles**. Thinking the two doublings cancel overlooks that {{F_B}} scales with {{L^2}} (both EMF and the motor force {{BIL}} depend on {{L}}).",
      },
      {
        id: "d2-induction-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "motional-emf",
        question:
          "A metal rod slides without friction down vertical conducting rails joined at the top by a resistor {{R}} inside a uniform horizontal magnetic field {{B}} perpendicular to the rails. It eventually reaches a terminal velocity {{v_T}}. What is the rod's downward acceleration at the instant when its downward speed equals {{0.40 v_T}}?",
        options: ["{{0.16g}}", "{{0.40g}}", "{{0.60g}}", "{{0.84g}}"],
        answerIndex: 2,
        hints: [
          "At terminal velocity {{v_T}}, the upward magnetic braking force balances weight: {{F_B(v_T) = m g}}.",
          "Because {{F_B = (B^2 L^2 / R) v}} is directly proportional to {{v}}, find {{F_B}} at {{0.40 v_T}} and apply {{m a = m g - F_B}}.",
        ],
        explanation:
          "Since {{F_B ∝ v}} and {{F_B(v_T) = m g}}, at speed {{0.40 v_T}} the upward braking force is {{0.40 m g}}. Net downward force is {{m g - 0.40 m g = 0.60 m g}}, yielding acceleration {{a = 0.60g}}. Getting {{0.84g}} erroneously squares the speed ({{1 - 0.40^2}}), confusing braking force ({{∝ v}}) with electrical power ({{∝ v^2}}).",
      },
      {
        id: "d2-induction-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "motional-emf",
        question:
          "A rigid triangular wire loop moves at constant speed {{v}} perpendicularly into a uniform magnetic field {{B}}, entering **vertex-first** so that the active width of the loop crossing the boundary increases linearly with penetration distance. How does the magnitude of the induced EMF vary with time {{t}} while the loop is entering the field?",
        options: [
          "Remains constant throughout entry",
          "Increases linearly from zero with time",
          "Increases quadratically with time",
          "Decreases linearly toward zero with time",
        ],
        answerIndex: 1,
        hints: [
          "At constant speed {{v}}, penetration depth is {{x = v t}}, so the active cutting width is {{y ∝ t}}.",
          "Apply either {{ε = B v y(t)}} or differentiate the penetrated triangular area {{A(t) ∝ t^2}}.",
        ],
        explanation:
          "Because penetration depth grows as {{x = v t}}, the active cutting length increases linearly as {{y ∝ t}}, so {{ε = B v y(t) ∝ t}} **increases linearly from zero with time** (equivalently, enclosed flux grows as {{Φ ∝ t^2}}, whose derivative {{dΦ/dt}} is linear in {{t}}). Choosing quadratic growth confuses magnetic flux with its time derivative.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: AC GENERATORS & MIXED D.4 HL
  // ===========================================================================
  {
    id: "d2-induction-m3",
    title: "Paper 1A · AC Generators & Mixed D.4 HL",
    level: "HL",
    questions: [
      {
        id: "d2-induction-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A rectangular generator coil of {{50}} turns and area {{0.040 m^2}} rotates at constant angular speed {{ω = 20 rad s^(-1)}} in a uniform magnetic field of {{0.30 T}}. What is the peak induced EMF?",
        options: ["0.60 V", "12 V", "24 V", "75 V"],
        answerIndex: 1,
        hints: [
          "Peak induced EMF of a rotating coil is {{ε_0 = N B A ω}}.",
          "Note that {{ω}} is already given in {{rad s^(-1)}}, so do NOT multiply by {{2π}}!",
        ],
        explanation:
          "{{ε_0 = N B A ω = 50 * 0.30 * 0.040 * 20 = 12 V}}. Multiplying by {{2π}} by mistake (treating {{ω}} as frequency {{f}}) produces the distractor {{75 V}}.",
      },
      {
        id: "d2-induction-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "State",
        guideRef: "ac-generators-sinusoidal",
        question:
          "For a coil rotating at constant angular speed in a uniform magnetic field, what is the phase difference between the magnetic flux linkage {{NΦ(t)}} and the induced EMF {{ε(t)}}?",
        options: ["0 rad (in phase)", "{{pi / 4}} rad (45°)", "{{pi / 2}} rad (90°)", "{{pi}} rad (180°)"],
        answerIndex: 2,
        hints: [
          "Compare {{NΦ(t) = NBA cos(ωt)}} and {{ε(t) = NBAω sin(ωt)}}.",
          "Sine and cosine waves are shifted by one quarter of a full cycle.",
        ],
        explanation:
          "Because {{ε(t) = -d(NΦ)/dt}}, a cosine flux linkage produces a sine induced EMF — shifted by a quarter cycle, i.e. **{{π/2}} rad ({{90°}})**.",
      },
      {
        id: "d2-induction-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ac-generators-sinusoidal",
        question:
          "At the exact instant when a rotating AC generator coil produces its **maximum** induced EMF, what are the orientation of the coil plane and the magnetic flux through the coil?",
        options: [
          "Plane perpendicular to B; flux is maximum",
          "Plane perpendicular to B; flux is zero",
          "Plane parallel to B; flux is maximum",
          "Plane parallel to B; flux is zero",
        ],
        answerIndex: 3,
        hints: [
          "Induced EMF is proportional to the **rate of change** (gradient) of flux linkage, not its value.",
          "Where is a cosine graph steepest? Right where it crosses zero!",
        ],
        explanation:
          "When the coil **plane is parallel to {{B}}** ({{theta = 90°}}), the magnetic flux through the coil is **zero**, yet the sides of the coil cut field lines perpendicularly at full speed — giving the steepest {{dΦ/dt}} and **maximum induced EMF**.",
      },
      {
        id: "d2-induction-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator outputs a sinusoidal EMF with peak {{10 V}} and period {{0.040 s}}. If the angular speed of the coil is **doubled**, what are the new peak EMF and new period?",
        options: [
          "Peak EMF 20 V; period 0.020 s",
          "Peak EMF 10 V; period 0.020 s",
          "Peak EMF 20 V; period 0.040 s",
          "Peak EMF 40 V; period 0.020 s",
        ],
        answerIndex: 0,
        hints: [
          "Check both {{ε_0 = NBAω}} and {{T = 2π / ω}} when {{ω}} doubles.",
          "Doubling the spin rate cuts the time for each full turn in half AND doubles the rate of flux change.",
        ],
        explanation:
          "Because {{ε_0 = NBAω ∝ ω}} and {{T = 2π/ω ∝ 1/ω}}, doubling the rotation speed **doubles peak EMF to {{20 V}}** AND **halves the period to {{0.020 s}}**. Keeping peak EMF fixed at {{10 V}} is the most common IB exam error.",
      },
      {
        id: "d2-induction-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A 100-turn generator coil of cross-sectional area {{0.025 m^2}} spins at frequency {{50 Hz}} inside a uniform magnetic field of {{0.20 T}}. What is the peak induced EMF?",
        options: ["25 V", "157 V", "78.5 V", "314 V"],
        answerIndex: 1,
        hints: [
          "First convert frequency {{f = 50 Hz}} to angular speed {{ω = 2πf}}.",
          "Substitute into {{ε_0 = 2π f N B A}}.",
        ],
        explanation:
          "{{ω = 2π(50) = 100π rad s^(-1)}}. Peak EMF {{ε_0 = NBAω = 100 * 0.20 * 0.025 * 100π = 50π ≈ 157 V}}. Forgetting the {{2π}} factor yields {{25 V}}.",
      },
      {
        id: "d2-induction-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "ac-generators-sinusoidal",
        question:
          "The magnetic flux linkage of a rotating coil varies with time according to {{NΦ(t) = 0.080 cos(100 pi t)}} (in Wb, with {{t}} in seconds). What is the peak induced EMF?",
        options: ["4.0 V", "8.0 V", "25.1 V", "50.3 V"],
        answerIndex: 2,
        hints: [
          "Read off {{NΦ_0 = 0.080 Wb}} and {{ω = 100π rad s^(-1)}} directly from {{NΦ(t) = NΦ_0 cos(ωt)}}.",
          "Differentiating gives {{ε_0 = NΦ_0 ω}}.",
        ],
        explanation:
          "Since {{NΦ_0 = 0.080 Wb}} and {{ω = 100π rad s^(-1)}}, the peak induced EMF is {{ε_0 = NΦ_0 ω = 0.080 * 100π = 8.0π ≈ 25.1 V}}. Dropping {{π}} gives {{8.0 V}}.",
      },
      {
        id: "d2-induction-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "ac-generators-sinusoidal",
        question:
          "Replacing the two slip rings of a simple AC generator with a **split-ring commutator** changes the output voltage across an external resistor to which waveform?",
        options: [
          "A perfectly steady, flat constant DC voltage",
          "A sinusoidal AC wave with twice the frequency",
          "A half-wave pulse with alternating zero gaps",
          "A pulsating unidirectional (full-wave) DC voltage",
        ],
        answerIndex: 3,
        hints: [
          "A split-ring commutator reverses the coil's connection to the external circuit every half-turn at {{ε = 0}}.",
          "What does flipping every negative half-cycle of {{ε_0 sin(ωt)}} upward produce?",
        ],
        explanation:
          "A split-ring commutator swaps external contacts twice per cycle (whenever {{ε = 0}}), flipping the negative half-cycles positive to yield a **pulsating unidirectional (full-wave) DC voltage**, {{|ε_0 sin(ωt)|}} — not a flat constant voltage.",
      },
      {
        id: "d2-induction-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator of negligible internal resistance spins at constant angular speed {{ω}} while connected to a load resistor {{R}}. If {{R}} is **halved**, what happens to the peak EMF {{ε_0}} and the average external torque required to maintain constant {{ω}}?",
        options: [
          "Peak EMF unchanged; required torque doubles",
          "Peak EMF doubles; required torque doubles",
          "Peak EMF halves; required torque halves",
          "Peak EMF unchanged; required torque halves",
        ],
        answerIndex: 0,
        hints: [
          "Does {{ε_0 = NBAω}} depend on the load resistance {{R}}?",
          "Halving {{R}} doubles the induced current and electrical power output — so what happens to Lenz's opposing magnetic torque?",
        ],
        explanation:
          "Peak EMF {{ε_0 = NBAω}} is independent of {{R}}, so it stays **unchanged**. Halving {{R}} doubles the induced current and electrical power {{P = ε^2 / R}}, so by energy conservation ({{P = τω}}) the driving **torque doubles**.",
      },
      {
        id: "d2-induction-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator outputs a peak EMF of {{18 V}} at frequency {{25 Hz}}. If the magnetic field strength {{B}} is **halved** while the rotation frequency is **tripled** to {{75 Hz}}, what is the new peak EMF?",
        options: ["9.0 V", "27 V", "54 V", "108 V"],
        answerIndex: 1,
        hints: [
          "Use the proportionality {{ε_0 = 2π f N B A ∝ B f}}.",
          "Multiply {{18 V}} by {{(1/2) * 3}}.",
        ],
        explanation:
          "Since {{ε_0 ∝ B f}}, halving {{B}} and tripling {{f}} scales the peak EMF by {{0.5 * 3 = 1.5}}: {{ε_0' = 1.5 * 18 = 27 V}}.",
      },
      {
        id: "d2-induction-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator has period {{T = 20 ms}} and starts at {{t = 0}} with {{ε(0) = 0}} (rising positively). What is the earliest time {{t > 0}} at which the induced EMF equals **half** its peak value ({{+0.50 ε_0}})?",
        options: ["2.5 ms", "5.0 ms", "1.67 ms", "3.33 ms"],
        answerIndex: 2,
        hints: [
          "Set {{sin(ωt) = 0.50}} — a sine wave is NOT linear, so half-peak is NOT halfway to {{T/4}}!",
          "{{sin(30°) = 0.50}}, and {{30°}} is {{1/12}} of a full {{360°}} cycle.",
        ],
        explanation:
          "Solving {{sin(2πt / T) = 0.50}} gives {{2πt / T = π/6 ⇒ t = T/12 = 20 ms / 12 = 1.67 ms}}. Assuming linear growth up to {{T/4 = 5.0 ms}} gives the common trap {{2.5 ms}}.",
      },
      {
        id: "d2-induction-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ac-generators-sinusoidal",
        question:
          "At a certain instant during the rotation of an AC generator coil, the instantaneous magnetic flux linkage is {{0.60}} of its maximum value ({{0.60 NΦ_0}}). What is the magnitude of the instantaneous induced EMF as a fraction of the peak EMF {{ε_0}}?",
        options: ["0.36 ε₀", "0.40 ε₀", "0.60 ε₀", "0.80 ε₀"],
        answerIndex: 3,
        hints: [
          "Write {{NΦ / NΦ_0 = cos(ωt) = 0.60}} and {{|ε| / ε_0 = |sin(ωt)|}}.",
          "Apply the Pythagorean identity {{sin^2(ωt) + cos^2(ωt) = 1}}.",
        ],
        explanation:
          "Since {{cos(ωt) = 0.60}}, {{|sin(ωt)| = sqrt(1 - 0.60^2) = sqrt(0.64) = 0.80}}. Hence {{|ε| = 0.80 ε_0}}. Subtracting {{1 - 0.60 = 0.40}} is a common linear-thinking misconception.",
      },
      {
        id: "d2-induction-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "faraday-lenz-laws",
        question:
          "A small flat wire loop lies concentrically inside a larger wire loop in the same plane. The large outer loop carries a **clockwise** current that is steadily **decreasing** towards zero. What is the direction of the induced current in the small inner loop?",
        options: [
          "Clockwise, to oppose decreasing inward flux",
          "Anticlockwise, to oppose decreasing inward flux",
          "Anticlockwise, to oppose the inward flux itself",
          "Zero, because the two loops do not touch",
        ],
        answerIndex: 0,
        hints: [
          "Use the right-hand grip rule on the outer clockwise loop: does its magnetic field point into or out of the page inside the loop?",
          "Because that inward flux is **decreasing**, Lenz's law induces a field in the **same** direction (into the page) to prop it up.",
        ],
        explanation:
          "A clockwise outer current creates magnetic flux **into the page**. As the current decreases, this inward flux weakens. By Lenz's law, the inner loop opposes the decrease by generating its own inward magnetic field, requiring a **clockwise** induced current.",
      },
      {
        id: "d2-induction-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A 100-turn flat coil of area {{0.050 m^2}} sits in a uniform {{0.80 T}} magnetic field. Its normal is rotated from {{theta = 0°}} to {{theta = 60°}} in {{0.025 s}}. What is the magnitude of the **average** induced EMF during this rotation?",
        options: ["40 V", "80 V", "160 V", "139 V"],
        answerIndex: 1,
        hints: [
          "Find {{Φ_1 = BA cos 0°}} and {{Φ_2 = BA cos 60°}}, then take their difference {{|ΔΦ|}}.",
          "Apply {{|ε_avg| = N |ΔΦ| / Δt}}.",
        ],
        explanation:
          "{{BA = 0.80 * 0.050 = 0.040 Wb}}. Since {{cos 0° = 1}} and {{cos 60° = 0.50}}, {{|ΔΦ| = 0.040(1 - 0.50) = 0.020 Wb}}. Thus {{|ε_avg| = 100 * 0.020 / 0.025 = 80 V}}.",
      },
      {
        id: "d2-induction-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "motional-emf",
        question:
          "Two identical conducting rods slide on identical smooth horizontal U-rails in identical perpendicular fields {{B}}, connected to resistors {{R_1 = R}} and {{R_2 = 2R}}. Both rods are pulled by the **same constant external force** {{F}} and settle to constant speeds {{v_1}} and {{v_2}}. What is the ratio {{v_2 / v_1}}?",
        options: ["0.25", "0.50", "2.0", "4.0"],
        answerIndex: 2,
        hints: [
          "At constant speed, pulling force equals magnetic braking force: {{F = B^2 L^2 v / R}}.",
          "Rearrange for {{v}} when {{F}}, {{B}}, and {{L}} are all constant.",
        ],
        explanation:
          "Solving {{F = B^2 L^2 v / R}} gives {{v = F R / (B^2 L^2) ∝ R}}. Because {{R_2 = 2 R_1}}, the second rod must travel **twice as fast** to generate the same braking force {{F}}, so {{v_2 / v_1 = 2.0}}.",
      },
      {
        id: "d2-induction-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator of negligible internal resistance is connected across a fixed resistor {{R}}. If the rotational frequency {{f}} of the generator is **doubled**, by what factor does the **average electrical power** dissipated in the resistor change?",
        options: [
          "Remains unchanged",
          "Increases by a factor of 2",
          "Increases by a factor of 8",
          "Increases by a factor of 4",
        ],
        answerIndex: 3,
        hints: [
          "How does peak EMF {{ε_0 = 2πfNBA}} change when {{f}} doubles?",
          "Recall electrical power {{P ∝ ε_0^2 / R}} (specifically {{P_avg = ε_0^2 / (2R)}}).",
        ],
        explanation:
          "Doubling {{f}} doubles peak EMF {{ε_0}}. Because electrical power dissipated in a fixed resistor scales with the **square** of voltage ({{P_avg = ε_0^2 / (2R) ∝ f^2}}), the average power **increases by a factor of 4**.",
      },
      {
        id: "d2-induction-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "ac-generators-sinusoidal",
        question:
          "The induced EMF of a rotating AC generator coil is described by {{ε(t) = 24 sin(40 pi t)}}, where {{ε}} is in volts and {{t}} is in seconds. What are the output frequency {{f}} and period {{T}}?",
        options: [
          "20 Hz and 0.050 s",
          "40 Hz and 0.025 s",
          "126 Hz and 0.0079 s",
          "24 Hz and 0.042 s",
        ],
        answerIndex: 0,
        hints: [
          "Compare {{ε(t) = 24 sin(40 pi t)}} with {{ε(t) = ε_0 sin(2 pi f t)}} to match {{2 pi f = 40 pi}}.",
          "Once you find {{f}}, compute period {{T = 1 / f}}.",
        ],
        explanation:
          "Equating angular speed {{ω = 2 pi f = 40 pi rad s^(-1)}} gives {{f = 20 Hz}} and {{T = 1 / 20 = 0.050 s}}. Choosing {{40 Hz}} drops the factor of {{2}} in {{2 pi f}}, while {{126 Hz}} confuses angular speed {{ω = 40 pi ≈ 126 rad s^(-1)}} with frequency {{f}}.",
      },
      {
        id: "d2-induction-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A rectangular generator coil of area {{0.020 m^2}} rotates at {{300}} revolutions per minute inside a uniform magnetic field of {{0.50 T}}. How many turns {{N}} are required to generate a peak EMF of {{31.4 V}}?",
        options: ["10", "200", "100", "628"],
        answerIndex: 2,
        hints: [
          "Convert {{300}} revolutions per minute into frequency {{f}} in Hz (revolutions per second), then find {{ω = 2 pi f}}.",
          "Rearrange {{ε_0 = N B A ω}} to solve for {{N}}.",
        ],
        explanation:
          "The frequency is {{f = 300 / 60 = 5.0 Hz}}, giving {{ω = 2 pi (5.0) = 10 pi ≈ 31.4 rad s^(-1)}}. Rearranging {{ε_0 = N B A ω}} gives {{N = 31.4 / (0.50 * 0.020 * 31.4) = 100}} turns. Omitting the {{2 pi}} conversion factor produces the common distractor {{628}}, and failing to convert rpm to {{rad s^(-1)}} yields {{10}}.",
      },
      {
        id: "d2-induction-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A generator coil of {{N}} turns and area {{A}} rotates at constant angular speed {{ω}} in a uniform magnetic field {{B}}. At {{t = 0}}, the **plane of the coil is parallel to {{B}}** and flux linkage starts increasing positively. Which pair of equations correctly describes {{NΦ(t)}} and {{|ε(t)|}}?",
        options: [
          "{{NΦ(t) = N B A sin(ωt)}} and {{|ε(t)| = N B A ω |cos(ωt)|}}",
          "{{NΦ(t) = N B A cos(ωt)}} and {{|ε(t)| = N B A ω |sin(ωt)|}}",
          "{{NΦ(t) = N B A sin(ωt)}} and {{|ε(t)| = N B A ω |sin(ωt)|}}",
          "{{NΦ(t) = N B A cos(ωt)}} and {{|ε(t)| = N B A ω |cos(ωt)|}}",
        ],
        answerIndex: 0,
        hints: [
          "When the coil plane is parallel to {{B}} at {{t = 0}}, is the initial magnetic flux linkage zero or maximum?",
          "Differentiate {{NΦ(t)}} using Faraday's law {{ε(t) = -d(NΦ)/dt}}.",
        ],
        explanation:
          "With the coil plane parallel to {{B}} at {{t = 0}}, flux linkage starts at **zero** and grows positively: {{NΦ(t) = NBA sin(ωt)}}. Differentiating gives {{ε(t) = -NBAω cos(ωt)}}, so {{|ε(t)| = NBAω |cos(ωt)|}} starts at its maximum value when flux crosses zero. Using cosine for flux assumes the plane starts perpendicular to {{B}}.",
      },
      {
        id: "d2-induction-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An ideal AC generator rotates at constant angular speed {{ω = 50 rad s^(-1)}}, producing a peak EMF of {{40 V}} across a {{16 Ω}} resistive load. Given that the mean value of {{sin^2(ωt)}} over one cycle is {{1/2}}, what is the **average driving torque** required to maintain constant angular speed?",
        options: ["2.0 N m", "0.50 N m", "0.80 N m", "1.0 N m"],
        answerIndex: 3,
        hints: [
          "Find the average electrical power dissipated in the resistor: {{P_avg = ε_0^2 / (2 R)}}.",
          "By conservation of energy, average mechanical input power {{P_avg = τ_avg ω}} equals average electrical output power.",
        ],
        explanation:
          "Peak power is {{P_max = 40^2 / 16 = 100 W}}, so average electrical power is {{P_avg = 1/2 * 100 = 50 W}}. Equating rotational mechanical power {{P_avg = τ_avg ω}} gives {{τ_avg = 50 / 50 = 1.0 N m}}. Forgetting the cycle-average factor of {{1/2}} gives the peak torque {{2.0 N m}} instead of the average torque.",
      },
      {
        id: "d2-induction-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "faraday-lenz-laws",
        question:
          "An AC generator coil of {{N}} turns and area {{A}} rotates at constant angular speed {{ω}} in a uniform magnetic field {{B}}, generating peak instantaneous EMF {{ε_0 = N B A ω}}. What is the ratio of the magnitude of the **average** induced EMF during one quarter-revolution (from maximum flux to zero flux) to the peak EMF {{ε_0}}?",
        options: ["{{1 / 2}}", "{{2 / pi}}", "{{1 / pi}}", "{{pi / 2}}"],
        answerIndex: 1,
        hints: [
          "Find the time for one quarter-revolution: {{Δt = T / 4 = pi / (2 ω)}}.",
          "Compute {{|ε_avg| = |Δ(NΦ)| / Δt = NΦ_0 / (pi / (2 ω))}} and divide by {{ε_0 = NΦ_0 ω}}.",
        ],
        explanation:
          "In a quarter-turn ({{Δt = pi / (2 ω)}}), flux linkage changes by {{N B A}}, so {{|ε_avg| = N B A / (pi / (2 ω)) = (2 / pi) N B A ω = (2 / pi) ε_0}}, giving ratio **{{2 / pi ≈ 0.637}}**. Answering {{1 / 2}} is the linear-waveform trap that forgets a sine arch stays near its peak longer than a straight triangle.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MCQ PAPER 4 — FULL-TOPIC D.4 HL MIX
  // ===========================================================================
  {
    id: "d2-induction-m4",
    title: "MCQ Paper 4",
    level: "HL",
    questions: [
      {
        id: "d2-induction-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "magnetic-flux-linkage",
        question:
          "A flat rectangular wire loop sits inside a uniform magnetic field of {{0.80 T}}. For which orientation is the magnetic flux through the loop strictly **zero**?",
        options: [
          "Plane perpendicular to the field; normal parallel to the field",
          "Plane at 45° to the field; normal at 45° to the field",
          "Plane parallel to the field; normal perpendicular to the field",
          "Plane flipped by 180°; normal antiparallel to the field",
        ],
        answerIndex: 2,
        hints: [
          "In {{Φ = B A cos theta}}, {{theta}} is the angle between {{B}} and the **normal** to the loop.",
          "Find the angle {{theta}} for which {{cos theta = 0}}.",
        ],
        explanation:
          "Magnetic flux {{Φ = B A cos theta}} vanishes when {{theta = 90°}}, meaning the **normal is perpendicular** to {{B}} and the **plane of the loop is parallel** to {{B}} so field lines skim past without threading through. Flipping by {{180°}} gives {{Φ = -B A}}, not zero.",
      },
      {
        id: "d2-induction-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A flat 300-turn coil has a cross-sectional area of {{40 cm^2}} and sits with its plane perpendicular to a uniform magnetic field of {{0.25 T}}. What is the magnetic flux linkage through the coil?",
        options: ["0.30 Wb", "30 Wb", "0.0010 Wb", "3.0 Wb"],
        answerIndex: 0,
        hints: [
          "Convert area from {{cm^2}} to {{m^2}} using {{1 cm^2 = 10^(-4) m^2}}.",
          "With plane perpendicular to {{B}} ({{theta = 0°}}), compute {{NΦ = N B A}}.",
        ],
        explanation:
          "Converting area gives {{A = 40 * 10^(-4) = 4.0 * 10^(-3) m^2}}, so {{NΦ = 300 * 0.25 * 4.0 * 10^(-3) = 0.30 Wb}}. Dividing {{cm^2}} by {{100}} instead of {{10,000}} is a classic exam slip that yields {{30 Wb}}, while omitting {{N = 300}} yields {{0.0010 Wb}}.",
      },
      {
        id: "d2-induction-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "faraday-lenz-laws",
        question:
          "A circular copper ring lies completely inside a large, uniform, steady magnetic field {{B}} directed perpendicularly into its plane. Which single action will **NOT** induce an EMF around the ring?",
        options: [
          "Rotating the ring steadily about one of its diameters",
          "Squashing the ring into a narrow oval of smaller area",
          "Gradually weakening the uniform magnetic field strength B",
          "Spinning the ring in its own plane about its central axis",
        ],
        answerIndex: 3,
        hints: [
          "Check which of the three quantities in {{Φ = B A cos theta}} changes during each action.",
          "If {{B}}, {{A}}, and {{theta}} all remain constant, what is {{ΔΦ / Δt}}?",
        ],
        explanation:
          "Spinning the circular ring in its own plane about its central axis leaves {{B}}, enclosed area {{A}}, and normal angle {{theta = 0°}} completely unchanged, so {{ΔΦ / Δt = 0}} and **no EMF is induced around the ring**. By contrast, rotating about a diameter changes {{theta}}, squashing changes {{A}}, and weakening the field changes {{B}}.",
      },
      {
        id: "d2-induction-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A straight copper rod of length {{0.25 m}} moves perpendicularly across a uniform magnetic field of {{0.80 T}}. At what speed must it travel to induce a motional EMF of {{1.5 V}} across its ends?",
        options: [
          "{{0.30 m s^(-1)}}",
          "{{7.5 m s^(-1)}}",
          "{{3.0 m s^(-1)}}",
          "{{0.47 m s^(-1)}}",
        ],
        answerIndex: 1,
        hints: [
          "Use the motional EMF relation {{ε = B v L}}.",
          "Rearrange for speed: {{v = ε / (B L)}}.",
        ],
        explanation:
          "Rearranging {{ε = B v L}} gives {{v = 1.5 / (0.80 * 0.25) = 1.5 / 0.20 = 7.5 m s^(-1)}}. Multiplying {{ε * B * L}} instead of dividing gives the trap {{0.30 m s^(-1)}}, while wrongly rearranging to {{v = ε L / B}} gives {{0.47 m s^(-1)}}.",
      },
      {
        id: "d2-induction-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "The number of turns {{N}} on an AC generator coil is **doubled**, while coil area {{A}}, magnetic field {{B}}, and rotation frequency {{f}} are all kept constant. How do the peak flux linkage, peak induced EMF, and output frequency change?",
        options: [
          "Peak flux doubles; peak EMF doubles; frequency doubles",
          "Peak flux unchanged; peak EMF doubles; frequency unchanged",
          "Peak flux doubles; peak EMF quadruples; frequency unchanged",
          "Peak flux doubles; peak EMF doubles; frequency unchanged",
        ],
        answerIndex: 3,
        hints: [
          "Inspect how {{N}} appears in {{NΦ_0 = N B A}} and {{ε_0 = 2 pi f N B A}}.",
          "Does changing the number of wire turns alter how many rotations per second the shaft makes?",
        ],
        explanation:
          "Doubling {{N}} at fixed {{f}} doubles both peak flux linkage {{NΦ_0 = N B A}} and peak EMF {{ε_0 = 2 pi f N B A}}, while **output frequency {{f}} remains unchanged** because the rotation rate is fixed. Claiming frequency also doubles confuses changing {{N}} with doubling the spin rate {{f}}.",
      },
      {
        id: "d2-induction-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A single flat loop of area {{0.040 m^2}} sits in a uniform magnetic field of {{0.50 T}}, enclosing a magnetic flux of {{0.010 Wb}}. What angle does the **plane of the loop** make with the magnetic field lines?",
        options: ["30°", "60°", "45°", "0°"],
        answerIndex: 0,
        hints: [
          "Solve {{Φ = B A cos theta}} first to find the angle {{theta}} between {{B}} and the **normal** to the loop.",
          "Convert the normal angle {{theta}} into the angle between {{B}} and the **plane** of the loop: {{α = 90° - theta}}.",
        ],
        explanation:
          "From {{cos theta = Φ / (BA) = 0.010 / (0.50 * 0.040) = 0.50}}, the angle to the normal is {{theta = 60°}}. Therefore, the angle between the **plane** of the loop and the magnetic field is {{90° - 60° = 30°}}. Selecting {{60°}} is the classic normal-versus-plane angle trap.",
      },
      {
        id: "d2-induction-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "A flexible 20-turn circular coil of initial area {{0.050 m^2}} lies perpendicular to a steady uniform magnetic field of {{0.60 T}}. The coil is pulled tightly so its area shrinks uniformly to {{0.010 m^2}} in {{0.080 s}}. What is the magnitude of the induced EMF?",
        options: ["0.30 V", "7.5 V", "6.0 V", "1.5 V"],
        answerIndex: 2,
        hints: [
          "Since {{B}} and {{theta = 0°}} are steady, compute the change in area {{|ΔA| = A_1 - A_2}}.",
          "Apply Faraday's law {{|ε| = N B |ΔA| / Δt}}.",
        ],
        explanation:
          "The area shrinks by {{|ΔA| = 0.050 - 0.010 = 0.040 m^2}}, so {{|ε| = N B |ΔA| / Δt = 20 * 0.60 * 0.040 / 0.080 = 6.0 V}}. Using initial area {{0.050 m^2}} instead of {{ΔA}} gives {{7.5 V}}, while forgetting to multiply by {{N = 20}} turns yields {{0.30 V}}.",
      },
      {
        id: "d2-induction-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "Two coaxial coils sit end-to-end facing each other. Coil 1 is connected to a battery and switch. When the switch is closed, current rises rapidly in Coil 1, creating a **North pole** on the face pointing toward Coil 2. While current in Coil 1 is increasing, what magnetic pole is induced on the near face of closed Coil 2, and what force acts between the coils?",
        options: [
          "South pole; the two coils attract each other",
          "North pole; the two coils repel each other",
          "North pole; the two coils attract each other",
          "South pole; the two coils repel each other",
        ],
        answerIndex: 1,
        hints: [
          "As Coil 1's North pole strengthens, magnetic flux pointing from Coil 1 into Coil 2 is **increasing**.",
          "By Lenz's law, Coil 2 must oppose that increase — just like an approaching North pole of a bar magnet.",
        ],
        explanation:
          "Increasing flux from Coil 1's North pole is equivalent to pushing a North pole toward Coil 2. By Lenz's law, Coil 2 opposes this flux increase by inducing a **North pole** on its near face, causing the two facing North poles to **repel each other**. Inducing a South pole would aid the flux increase and violate conservation of energy.",
      },
      {
        id: "d2-induction-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "A 100-turn flat coil of area {{2.0 * 10^(-3) m^2}} is pulled completely out of a uniform perpendicular magnetic field into a field-free region. The induced EMF forms a symmetric trapezium: rising linearly from {{0}} to {{4.0 V}} in {{0.020 s}}, staying steady at {{4.0 V}} for {{0.030 s}}, and falling linearly back to {{0}} in {{0.020 s}}. What is the flux density {{B}} of the field?",
        options: ["1.0 T", "1.4 T", "0.60 T", "2.0 T"],
        answerIndex: 0,
        hints: [
          "The area enclosed under the {{ε}}–{{t}} trapezium equals the total change in flux linkage {{N B A}}.",
          "Use trapezium area {{1/2 * (t_1 + t_2) * ε_max}} with top width {{0.030 s}}, base {{0.070 s}}, and height {{4.0 V}}.",
        ],
        explanation:
          "The trapezium has parallel sides {{0.030 s}} and {{0.070 s}} and height {{4.0 V}}, giving area {{|Δ(NΦ)| = 1/2 * (0.030 + 0.070) * 4.0 = 0.20 Wb}}. Setting {{N B A = 0.20 Wb}} gives {{B = 0.20 / (100 * 2.0 * 10^(-3)) = 1.0 T}}. Treating the pulse as a full rectangle {{0.070 * 4.0}} gives {{1.4 T}}, and omitting the {{1/2}} in trapezium area gives {{2.0 T}}.",
      },
      {
        id: "d2-induction-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "motional-emf",
        question:
          "A vertical metal rod slides to the **left** along smooth horizontal U-shaped rails whose left ends are joined by a resistor (so the closed loop lies to the **left** of the rod and is shrinking). A uniform magnetic field points **out of the page**. What are the direction of the induced current around the loop and the direction of the magnetic braking force on the rod?",
        options: [
          "Clockwise; magnetic force to the left",
          "Anticlockwise; magnetic force to the left",
          "Clockwise; magnetic force to the right",
          "Anticlockwise; magnetic force to the right",
        ],
        answerIndex: 3,
        hints: [
          "As the loop shrinks, magnetic flux **out of the page** is **decreasing** — which way must the induced current circulate to reinforce outward flux?",
          "By Lenz's law, does the magnetic braking force assist or oppose the rod's leftward velocity?",
        ],
        explanation:
          "Because the shrinking loop loses outward flux, Lenz's law induces a magnetic field **out of the page** to oppose the decrease, requiring an **anticlockwise** current (thumb out of page). That upward current in the rod experiences a motor force {{I L × B}} directed **to the right**, opposing the leftward motion. Choosing clockwise current wrongly assumes the induced field always points opposite to {{B}} rather than opposing its *decrease*.",
      },
      {
        id: "d2-induction-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "An isolated copper rod of length {{0.80 m}} moves at {{15 m s^(-1)}} perpendicular to a uniform magnetic field of {{0.40 T}}. Once charge separation reaches steady state, what is the magnitude of the uniform electric field {{E}} inside the rod?",
        options: [
          "{{4.8 V m^(-1)}}",
          "{{6.0 V m^(-1)}}",
          "{{7.5 V m^(-1)}}",
          "{{3.0 V m^(-1)}}",
        ],
        answerIndex: 1,
        hints: [
          "In steady state inside an isolated moving rod, electrostatic force balances magnetic Lorentz force: {{e E = e v B}}.",
          "Notice whether the internal electric field {{E}} depends on the length {{L}} of the rod.",
        ],
        explanation:
          "Equating electric and magnetic forces on conduction electrons ({{e E = e v B}}) yields {{E = v B = 15 * 0.40 = 6.0 V m^(-1)}}, independent of rod length. Multiplying by {{0.80 m}} computes the motional EMF ({{4.8 V}}) rather than electric field strength, and dividing by {{0.80 m}} yields {{7.5 V m^(-1)}}.",
      },
      {
        id: "d2-induction-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "In a prototype electromagnetic safety brake, a horizontal metal crossbar of mass {{0.040 kg}} and span {{0.50 m}} drops freely between two smooth vertical guide rails linked at the top by a {{0.50 Ω}} braking resistor. Taking {{g = 9.8 m s^(-2)}}, what uniform horizontal magnetic field {{B}} perpendicular to the plane of the rails caps the steady descent speed at {{4.9 m s^(-1)}}?",
        options: ["0.16 T", "0.80 T", "0.40 T", "0.20 T"],
        answerIndex: 2,
        hints: [
          "At steady terminal descent speed, upward magnetic braking force balances weight: {{(B^2 L^2 v_T) / R = m g}}.",
          "Solve for {{B^2}} first, then remember to take the square root!",
        ],
        explanation:
          "Equating {{B^2 L^2 v_T / R = m g}} gives {{B^2 = (m g R) / (L^2 v_T) = (0.040 * 9.8 * 0.50) / (0.25 * 4.9) = 0.196 / 1.225 = 0.16 T^2}}, so {{B = sqrt(0.16) = 0.40 T}}. Forgetting to take the square root produces the tempting trap {{0.16 T}}.",
      },
      {
        id: "d2-induction-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A 150-turn AC generator coil rotates at {{25 Hz}} inside a uniform magnetic field of {{0.40 T}}, producing a peak EMF of {{94.2 V}}. What is the cross-sectional area {{A}} of the coil?",
        options: [
          "{{0.010 m^2}}",
          "{{0.063 m^2}}",
          "{{0.020 m^2}}",
          "{{0.0050 m^2}}",
        ],
        answerIndex: 0,
        hints: [
          "Convert frequency {{f = 25 Hz}} to angular speed {{ω = 2 pi f}}.",
          "Rearrange {{ε_0 = N B A ω}} for {{A}}.",
        ],
        explanation:
          "Angular speed is {{ω = 2 pi (25) = 50 pi ≈ 157.1 rad s^(-1)}}. Solving {{ε_0 = N B A ω}} gives {{A = 94.2 / (150 * 0.40 * 157.1) = 0.010 m^2}}. Forgetting the factor of {{2 pi}} when substituting {{f = 25 Hz}} directly yields the distractor {{0.063 m^2}}.",
      },
      {
        id: "d2-induction-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A bicycle AC dynamo produces a sinusoidal output of peak EMF {{8.0 V}} and frequency {{40 Hz}} when pedalling briskly. If the cyclist slows down so the coil rotates at **half** the original angular speed, what are the new peak EMF, new frequency, and peak magnetic flux linkage?",
        options: [
          "8.0 V, 20 Hz, and peak flux linkage unchanged",
          "4.0 V, 20 Hz, and peak flux linkage halved",
          "4.0 V, 20 Hz, and peak flux linkage unchanged",
          "2.0 V, 20 Hz, and peak flux linkage halved",
        ],
        answerIndex: 2,
        hints: [
          "Check which formulas contain {{f}} (or {{ω}}): {{NΦ_0 = N B A}} versus {{ε_0 = 2 pi f N B A}}.",
          "Does spinning slower change the maximum number of field lines passing through the coil when it faces perpendicular to {{B}}?",
        ],
        explanation:
          "Halving rotation speed halves both frequency (to **20 Hz**) and peak EMF (to **4.0 V**, since {{ε_0 ∝ f}}). However, peak magnetic flux linkage {{NΦ_0 = N B A}} depends purely on coil geometry and field strength, so it remains **unchanged**. Claiming peak flux linkage also halves confuses flux linkage with its time rate of change.",
      },
      {
        id: "d2-induction-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A rotating AC generator coil produces a peak EMF of {{60 V}}. At the instant when the **normal** to the coil makes an angle of {{30°}} with the magnetic field lines, what is the magnitude of the instantaneous rate of change of magnetic flux linkage {{|d(NΦ)/dt|}}?",
        options: [
          "{{52 Wb s^(-1)}}",
          "{{60 Wb s^(-1)}}",
          "{{15 Wb s^(-1)}}",
          "{{30 Wb s^(-1)}}",
        ],
        answerIndex: 3,
        hints: [
          "By Faraday's law, {{|d(NΦ)/dt| = |ε(t)|}} (and {{1 V = 1 Wb s^(-1)}}).",
          "For normal angle {{theta = ωt}}, recall {{|ε| = ε_0 |sin theta|}}, NOT {{cos theta}}.",
        ],
        explanation:
          "By Faraday's law, {{|d(NΦ)/dt| = |ε| = ε_0 |sin theta|}}. At {{theta = 30°}}, {{|d(NΦ)/dt| = 60 * sin 30° = 30 Wb s^(-1)}}. Using {{cos 30°}} yields the common trap {{52 Wb s^(-1)}}, which confuses flux's cosine dependence with induced EMF's sine dependence.",
      },
      {
        id: "d2-induction-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A circular coil of {{100}} turns and radius {{10 cm}} sits coaxially around a long solenoid of radius {{5.0 cm}} that produces a uniform interior magnetic field of {{0.40 T}} (and negligible field outside the solenoid). What is the magnetic flux linkage through the outer 100-turn coil?",
        options: ["1.26 Wb", "0.314 Wb", "0.628 Wb", "0.00314 Wb"],
        answerIndex: 1,
        hints: [
          "Where inside the outer {{10 cm}} coil is the magnetic field actually non-zero?",
          "Use the cross-sectional area of the **solenoid** ({{r = 0.050 m}}) when computing {{NΦ = N B A}}.",
        ],
        explanation:
          "Because magnetic field lines exist only inside the solenoid of radius {{0.050 m}}, the effective area threaded by flux is {{A = pi (0.050)^2 = 7.854 * 10^(-3) m^2}}. Thus {{NΦ = 100 * 0.40 * 7.854 * 10^(-3) = 0.314 Wb}}. Blindly substituting the outer coil radius {{0.10 m}} quadruples the area and yields the classic trap {{1.26 Wb}}.",
      },
      {
        id: "d2-induction-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "Two identical cylindrical neodymium magnets are dropped simultaneously down two identical vertical copper tubes: Tube P is at room temperature ({{20°C}}), whereas Tube Q is cooled in liquid nitrogen ({{-196°C}}), which strongly decreases copper's electrical resistance. What is observed?",
        options: [
          "Both magnets emerge together because magnetic flux is identical",
          "The magnet in cooled Tube Q falls faster and emerges first",
          "The magnet in cooled Tube Q falls slower and emerges later",
          "The magnet in cooled Tube Q stops completely and hovers inside",
        ],
        answerIndex: 2,
        hints: [
          "How does lowering the electrical resistance {{R}} of the copper wall affect the magnitude of induced eddy currents {{I = ε / R}}?",
          "Stronger eddy currents create a larger upward Lenz braking force ({{F_B ∝ 1 / R}}), reducing terminal speed.",
        ],
        explanation:
          "Cooling copper lowers its resistance {{R}}, so a given falling speed induces **much larger eddy currents** ({{I = ε / R}}) and a stronger upward Lenz braking force ({{F_B ∝ v / R}}). Consequently, the magnet in Tube Q settles to a much smaller terminal velocity ({{v_T ∝ R}}) and **emerges later**. It cannot hover at rest because braking vanishes if {{v = 0}}.",
      },
      {
        id: "d2-induction-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "motional-emf",
        question:
          "A conducting rod is pulled at constant speed {{v}} along frictionless horizontal rails connected across a single resistor {{R}} in a uniform perpendicular magnetic field {{B}}, requiring mechanical power {{P}}. If a second identical resistor {{R}} is connected in **parallel** with the first while maintaining the same speed {{v}}, what new mechanical power is required?",
        options: ["{{P / 4}}", "{{P / 2}}", "{{P}}", "{{2 P}}"],
        answerIndex: 3,
        hints: [
          "Find the new equivalent resistance {{R_eq}} of two identical resistors {{R}} connected in parallel.",
          "Substitute {{R_eq}} into the power balance {{P = (B^2 L^2 v^2) / R_eq}}.",
        ],
        explanation:
          "Connecting a second identical resistor in parallel halves the circuit resistance to {{R_eq = R / 2}}. Because {{P = B^2 L^2 v^2 / R_eq ∝ 1 / R_eq}}, halving resistance doubles the induced current, doubles the magnetic braking force, and **doubles** the required mechanical power to **{{2 P}}**. Choosing {{P / 2}} either treats the resistors as in series or assumes power is proportional to {{R}}.",
      },
      {
        id: "d2-induction-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator outputs a sinusoidal EMF with frequency {{50 Hz}}. Starting from an instant of maximum positive EMF ({{+ε_0}}), what is the shortest time until the induced EMF reaches {{-0.50 ε_0}}?",
        options: ["6.67 ms", "7.50 ms", "3.33 ms", "10.0 ms"],
        answerIndex: 0,
        hints: [
          "Find period {{T = 1 / 50 = 20 ms}}. Starting from peak {{+ε_0}}, model the wave as {{ε(t) = ε_0 cos(ωt)}}.",
          "Solve {{cos(ωt) = -0.50}} to find what fraction of a full {{360°}} cycle has elapsed.",
        ],
        explanation:
          "With {{T = 20 ms}} and {{ε(t) = ε_0 cos(2 pi t / T)}}, setting {{cos(2 pi t / T) = -0.50}} gives phase angle {{120° = 1/3}} of a cycle, so {{t = T / 3 = 20 / 3 ≈ 6.67 ms}}. Choosing {{7.50 ms}} assumes a straight-line decrease from {{+ε_0}} to {{-ε_0}} over half a period ({{1.5 / 2 * 10 ms}}).",
      },
      {
        id: "d2-induction-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A simple rotating coil of peak EMF {{ε_0}} spins at frequency {{f = 25 Hz}} and is fitted with a **split-ring commutator** so its output is {{ε_DC(t) = |ε_0 sin(2 pi f t)|}}. How many positive voltage peaks occur per second, and how does the time-averaged EMF over one full rotation compare with that of an identical slip-ring AC generator?",
        options: [
          "25 peaks per second; average EMF is zero for both generators",
          "50 peaks per second; average EMF is positive rather than zero",
          "50 peaks per second; average EMF is zero for both generators",
          "25 peaks per second; average EMF is positive rather than zero",
        ],
        answerIndex: 1,
        hints: [
          "In one full rotation, a coil produces two half-cycles — a split-ring commutator flips the negative half-cycle upward.",
          "Compare the mean value of a symmetric sine wave over a full cycle against the mean value of {{|sin(ωt)|}}.",
        ],
        explanation:
          "Each rotation produces two positive lobes when rectified by a split-ring commutator, yielding {{2 f = 50}} positive peaks per second. Because all lobes have the same sign, the commutator's time-averaged EMF is **positive** (specifically {{2 ε_0 / pi}}), whereas a slip-ring AC generator has equal positive and negative lobes averaging to **zero**. Choosing {{25}} peaks per second forgets that both half-cycles become positive peaks.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: MCQ PAPER 5 — CALCULATIONS, GRAPHS & EXPERIMENTAL D.4 HL
  // ===========================================================================
  {
    id: "d2-induction-m5",
    title: "MCQ Paper 5",
    level: "HL",
    questions: [
      {
        id: "d2-induction-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "magnetic-flux-linkage",
        question:
          "Expressed in terms of SI fundamental base units, which combination is equivalent to one weber (1 Wb)?",
        options: [
          "{{kg m^2 s^(-3) A^(-1)}}",
          "{{kg m^2 s^(-2) A^(-1)}}",
          "{{kg s^(-2) A^(-1)}}",
          "{{kg m^2 s^(-2) A^(-2)}}",
        ],
        answerIndex: 1,
        hints: [
          "Start from {{1 Wb = 1 V s}} with {{1 V = 1 J C^(-1)}}, or combine {{Φ = B A}} with {{F = B I L}}.",
          "Substitute {{1 J = kg m^2 s^(-2)}} and {{1 C = A s}}.",
        ],
        explanation:
          "From {{1 Wb = 1 V s = (J C^(-1)) s = (kg m^2 s^(-2)) (A^(-1) s^(-1)) s = kg m^2 s^(-2) A^(-1)}} (equivalently {{1 T m^2 = (kg s^(-2) A^(-1)) m^2}}). By contrast, {{kg m^2 s^(-3) A^(-1)}} is the volt and {{kg s^(-2) A^(-1)}} is the tesla.",
      },
      {
        id: "d2-induction-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "The magnetic flux through each turn of a 300-turn coil decreases uniformly by {{4.0 mWb}}. If the magnitude of the induced EMF is {{15 V}}, how long did this flux change take?",
        options: ["0.27 ms", "12.5 s", "0.020 s", "0.080 s"],
        answerIndex: 3,
        hints: [
          "Convert {{4.0 mWb}} to {{4.0 * 10^(-3) Wb}}.",
          "Rearrange Faraday's law {{|ε| = N |ΔΦ| / Δt}} for {{Δt}}.",
        ],
        explanation:
          "Rearranging {{|ε| = N |ΔΦ| / Δt}} gives {{Δt = (300 * 4.0 * 10^(-3)) / 15 = 1.2 / 15 = 0.080 s}}. Omitting the turn count {{N = 300}} yields the distractor {{0.27 ms}}, while inverting the ratio gives {{12.5 s}}.",
      },
      {
        id: "d2-induction-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "motional-emf",
        question:
          "A straight copper rod moves at high speed {{v}} through a strong uniform magnetic field {{B}}. Under which condition is the motional EMF induced across the rod strictly **zero**?",
        options: [
          "The velocity vector v is parallel to the magnetic field B",
          "The velocity vector v is perpendicular to both B and the rod",
          "The ends of the rod are unconnected to any external circuit",
          "The rod travels at constant velocity with zero acceleration",
        ],
        answerIndex: 0,
        hints: [
          "Check the general motional EMF expression {{ε = B v L sin φ}} for a rod moving at angle {{φ}} to {{B}}.",
          "For what angle {{φ}} does the moving rod cut zero magnetic field lines?",
        ],
        explanation:
          "In {{ε = B v L sin φ}}, when velocity {{v}} is **parallel to {{B}}** ({{φ = 0°}} or {{180°}}), {{sin φ = 0}} and the magnetic Lorentz force {{q v × B = 0}}, so no field lines are cut and **EMF is strictly zero**. Leaving the rod unconnected still induces an EMF across its ends, and constant velocity induces a steady EMF.",
      },
      {
        id: "d2-induction-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ac-generators-sinusoidal",
        question:
          "At an instant when the induced EMF of a rotating AC generator coil passes through **zero**, what are the orientation of the coil plane and the magnitude of the magnetic flux linkage?",
        options: [
          "Plane parallel to B; flux linkage is zero",
          "Plane parallel to B; flux linkage is maximum",
          "Plane perpendicular to B; flux linkage is maximum",
          "Plane perpendicular to B; flux linkage is zero",
        ],
        answerIndex: 2,
        hints: [
          "Recall that flux linkage and induced EMF are {{90°}} out of phase.",
          "Where on the {{NΦ(t) = N B A cos(ωt)}} curve is the slope {{d(NΦ)/dt}} momentarily zero?",
        ],
        explanation:
          "When the coil **plane is perpendicular to {{B}}** ({{theta = 0°}} or {{180°}}), magnetic flux linkage is at a **maximum** ({{±N B A}}). Because this is a turning point of the cosine curve, the rate of change {{d(NΦ)/dt}} is zero and induced EMF passes through **zero**. Selecting zero flux assumes EMF and flux are in phase.",
      },
      {
        id: "d2-induction-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A 100-turn flat coil of area {{0.020 m^2}} initially has its normal aligned with a uniform magnetic field of {{0.40 T}} ({{theta = 0°}}). The coil is rotated until its normal makes an angle of {{120°}} with the field. What is the magnitude of the change in magnetic flux linkage?",
        options: ["1.20 Wb", "0.40 Wb", "0.80 Wb", "1.60 Wb"],
        answerIndex: 0,
        hints: [
          "Compute {{NΦ_1 = N B A cos 0°}} and {{NΦ_2 = N B A cos 120°}}, paying strict attention to the sign of {{cos 120°}}.",
          "Since {{cos 120° = -0.50}}, take {{|NΦ_2 - NΦ_1|}}.",
        ],
        explanation:
          "With {{N B A = 100 * 0.40 * 0.020 = 0.80 Wb}}, initial flux linkage is {{+0.80 Wb}} and final flux linkage is {{0.80 cos 120° = -0.40 Wb}}. The magnitude of the change is {{|-0.40 - 0.80| = 1.20 Wb}}. Treating {{cos 120°}} as {{+0.50}} instead of {{-0.50}} produces the classic sign trap {{0.40 Wb}}.",
      },
      {
        id: "d2-induction-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "A bar magnet is dropped vertically from rest from height {{h}} above a stationary coil connected to a voltage sensor, producing an entry EMF pulse of peak {{V_1}} and enclosed area {{A_1}}. The same magnet is now dropped from height {{4h}} above the coil (neglecting air resistance). How do the new entry pulse's peak and enclosed area compare?",
        options: [
          "Peak increases and enclosed area doubles",
          "Peak stays equal and enclosed area stays equal",
          "Peak increases and enclosed area stays equal",
          "Peak doubles and enclosed area halves",
        ],
        answerIndex: 2,
        hints: [
          "Dropping from {{4h}} doubles the speed at entry ({{v = sqrt(2 g h)}}), increasing {{|dΦ/dt|}}.",
          "What physical quantity does the area enclosed under an {{ε}}–{{t}} pulse equal?",
        ],
        explanation:
          "Dropping from {{4h}} doubles entry speed, so flux changes twice as rapidly and the **peak EMF increases** (while duration halves). However, the enclosed area under the {{ε}}–{{t}} pulse equals total flux-linkage change {{NΦ_max}}, which depends only on the magnet and coil — so the **enclosed area stays equal**. Thinking area also doubles ignores that the pulse becomes half as wide.",
      },
      {
        id: "d2-induction-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "A 50-turn square coil of side {{0.20 m}} and total resistance {{2.0 Ω}} lies perpendicular to a uniform magnetic field whose flux density decreases linearly at a steady rate of {{2.0 T s^(-1)}}. At what rate is thermal energy dissipated in the coil?",
        options: ["2.0 W", "4.0 W", "16 W", "8.0 W"],
        answerIndex: 3,
        hints: [
          "Find coil area {{A = (0.20)^2}}, then compute induced EMF {{|ε| = N A |ΔB / Δt|}}.",
          "Calculate electrical heating power using {{P = ε^2 / R}}.",
        ],
        explanation:
          "Area {{A = 0.040 m^2}}, giving induced EMF {{|ε| = 50 * 0.040 * 2.0 = 4.0 V}}. The rate of thermal dissipation is {{P = ε^2 / R = 4.0^2 / 2.0 = 8.0 W}}. Stopping at {{4.0}} gives the EMF rather than power, and {{2.0}} is the induced current in amperes.",
      },
      {
        id: "d2-induction-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "A lightweight closed aluminium ring hangs freely from an insulating thread. The South pole of a strong bar magnet is thrust rapidly toward the centre of the ring and then held completely stationary inside it. How does the ring respond during these two stages?",
        options: [
          "Attracted toward the magnet, then held motionless inside",
          "Repelled away from the magnet, then feels zero magnetic force",
          "Repelled away from the magnet, then stays pushed away steadily",
          "Unaffected throughout because aluminium is non-ferromagnetic",
        ],
        answerIndex: 1,
        hints: [
          "Aluminium is a good electrical conductor even though it is not ferromagnetic — so what does a moving magnet induce in the closed ring?",
          "Once the magnet is held stationary, is the magnetic flux through the ring still changing?",
        ],
        explanation:
          "Although aluminium is non-ferromagnetic, it is an electrical conductor. Pushing the South pole rapidly toward the ring induces a current creating a South pole on the near face, so the ring is **repelled away** (Lenz's law). Once the magnet stops moving, {{ΔΦ/Δt = 0}}, induced current ceases, and the ring **feels zero magnetic force**. Claiming the ring is unaffected confuses ferromagnetism with electromagnetic induction.",
      },
      {
        id: "d2-induction-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "An aircraft of wingspan {{50 m}} flies horizontally at {{180 m s^(-1)}} where Earth's total magnetic field has magnitude {{6.0 * 10^(-5) T}} dipping downward at {{30°}} below the horizontal. What is the induced EMF between its wingtips?",
        options: ["0.54 V", "0.47 V", "0.27 V", "0.14 V"],
        answerIndex: 2,
        hints: [
          "Horizontal wings sweeping horizontally cut only the **vertical** component of Earth's field: {{B_V = B sin(dip)}}.",
          "Compute {{B_V = 6.0 * 10^(-5) sin 30°}}, then substitute into {{ε = B_V v L}}.",
        ],
        explanation:
          "The vertical component of Earth's magnetic field is {{B_V = 6.0 * 10^(-5) * sin 30° = 3.0 * 10^(-5) T}}. Thus {{ε = B_V v L = 3.0 * 10^(-5) * 180 * 50 = 0.27 V}}. Using the full field magnitude produces {{0.54 V}}, while using the horizontal component {{B cos 30°}} produces {{0.47 V}}.",
      },
      {
        id: "d2-induction-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A metal rod of length {{0.40 m}} is pulled at constant speed {{5.0 m s^(-1)}} along smooth horizontal rails across a uniform perpendicular {{0.60 T}} magnetic field by a steady force of {{0.12 N}}. What is the total electrical resistance {{R}} of the closed circuit?",
        options: ["2.4 Ω", "10 Ω", "0.42 Ω", "4.8 Ω"],
        answerIndex: 0,
        hints: [
          "At constant speed, the pulling force balances magnetic braking: {{F = (B^2 L^2 v) / R}}.",
          "Rearrange for {{R = (B^2 L^2 v) / F}}, remembering to square both {{B}} and {{L}}.",
        ],
        explanation:
          "Rearranging {{F = B^2 L^2 v / R}} gives {{R = (0.60^2 * 0.40^2 * 5.0) / 0.12 = 0.288 / 0.12 = 2.4 Ω}}. Forgetting to square {{B}} and {{L}} gives the classic trap {{0.60 * 0.40 * 5.0 / 0.12 = 10 Ω}}.",
      },
      {
        id: "d2-induction-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A single conducting wheel spoke of length {{0.50 m}} rotates in a flat plane perpendicular to a uniform {{0.80 T}} magnetic field. If a steady potential difference of {{1.2 V}} is measured between the central hub and the outer rim, what is the spoke's angular speed {{ω}}?",
        options: [
          "{{3.0 rad s^(-1)}}",
          "{{6.0 rad s^(-1)}}",
          "{{24 rad s^(-1)}}",
          "{{12 rad s^(-1)}}",
        ],
        answerIndex: 3,
        hints: [
          "For a rod pivoted at one end, speed increases linearly from {{0}} to {{ω L}}, giving {{ε = 1/2 B ω L^2}}.",
          "Rearrange for {{ω = (2 ε) / (B L^2)}}.",
        ],
        explanation:
          "From {{ε = 1/2 B ω L^2}}, solving for angular speed gives {{ω = (2 * 1.2) / (0.80 * 0.50^2) = 2.4 / 0.20 = 12 rad s^(-1)}}. Using the tip speed {{ω L}} instead of average speed {{1/2 ω L}} omits the factor of {{2}} and produces {{6.0 rad s^(-1)}}.",
      },
      {
        id: "d2-induction-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "ac-generators-sinusoidal",
        question:
          "The induced EMF of an AC generator starting from maximum positive flux linkage at {{t = 0}} is {{ε(t) = 62.8 sin(20 pi t)}} (in volts, with {{t}} in seconds). What is the magnetic flux linkage through the coil at {{t = 0}}?",
        options: ["0 Wb", "1.00 Wb", "3.14 Wb", "0.50 Wb"],
        answerIndex: 1,
        hints: [
          "Read {{ε_0 = 62.8 V}} and {{ω = 20 pi rad s^(-1)}} from {{ε(t) = ε_0 sin(ωt)}}.",
          "Use {{ε_0 = NΦ_0 ω}} to find maximum flux linkage {{NΦ_0}}, which occurs at {{t = 0}}.",
        ],
        explanation:
          "Since {{ω = 20 pi ≈ 62.83 rad s^(-1)}} and {{ε_0 = NΦ_0 ω}}, the maximum flux linkage at {{t = 0}} is {{NΦ_0 = 62.8 / (20 pi) = 1.00 Wb}}. Answering {{0 Wb}} confuses zero EMF at {{t = 0}} with zero flux, while {{3.14 Wb}} divides by {{20}} instead of {{20 pi}}.",
      },
      {
        id: "d2-induction-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator coil starting perpendicular to {{B}} at {{t = 0}} produces {{ε(t) = ε_0 sin(ωt)}}. If the direction of the uniform magnetic field {{B}} is **reversed** while the coil starts in the same position and spins in the same sense at the same speed, how does the {{ε}}–{{t}} graph change?",
        options: [
          "Same amplitude and period, shifted by 90° (π/2 rad)",
          "Half the amplitude and unchanged period, inverted",
          "Unchanged graph because AC reverses every half-cycle",
          "Same amplitude and period, inverted (shifted by 180°)",
        ],
        answerIndex: 3,
        hints: [
          "Replace {{B}} with {{-B}} in {{NΦ(t) = N B A cos(ωt)}} and differentiate with respect to {{t}}.",
          "Compare {{-ε_0 sin(ωt)}} with {{+ε_0 sin(ωt)}}.",
        ],
        explanation:
          "Reversing {{B}} negates the flux linkage to {{NΦ(t) = -N B A cos(ωt)}}, yielding {{ε(t) = -ε_0 sin(ωt)}}. The waveform therefore has the **same amplitude and period**, but is **inverted** (a {{180°}} or {{pi}} rad phase shift). Assuming the graph stays unchanged overlooks that the starting polarity reverses.",
      },
      {
        id: "d2-induction-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A 50-turn coil of area {{0.040 m^2}} rotates at {{ω = 25 rad s^(-1)}} in a uniform {{0.60 T}} magnetic field and is connected to a {{10 Ω}} resistor (coil resistance negligible). What is the **peak** electrical power dissipated in the resistor?",
        options: ["90 W", "45 W", "3.0 W", "180 W"],
        answerIndex: 0,
        hints: [
          "First find the peak induced EMF {{ε_0 = N B A ω}}.",
          "Compute **peak** power using {{P_max = ε_0^2 / R}} (do NOT halve unless average power is requested!).",
        ],
        explanation:
          "Peak EMF is {{ε_0 = 50 * 0.60 * 0.040 * 25 = 30 V}}. Peak instantaneous electrical power is {{P_max = ε_0^2 / R = 30^2 / 10 = 90 W}}. Choosing {{45 W}} gives the cycle-averaged power rather than the peak power requested, while {{3.0 W}} confuses peak current ({{3.0 A}}) with power.",
      },
      {
        id: "d2-induction-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A flat 40-turn square coil of side {{0.25 m}} lies flat in the **horizontal** {{x}}–{{y}} plane. A uniform magnetic field in the region has horizontal component {{B_x = 0.60 T}} and vertical component {{B_z = 0.40 T}}. What is the magnetic flux linkage through the coil?",
        options: ["1.50 Wb", "1.00 Wb", "1.80 Wb", "2.50 Wb"],
        answerIndex: 1,
        hints: [
          "Which direction does the normal to a flat horizontal coil point?",
          "Only the field component parallel to the normal ({{B_z}}) pierces the coil; the horizontal component {{B_x}} skims along its plane.",
        ],
        explanation:
          "The normal to the horizontal {{x}}–{{y}} coil points vertically, so only {{B_z = 0.40 T}} threads the coil while {{B_x}} contributes zero flux. With {{A = (0.25)^2 = 0.0625 m^2}}, {{NΦ = 40 * 0.40 * 0.0625 = 1.00 Wb}}. Using the resultant field magnitude {{sqrt(0.60^2 + 0.40^2) = 0.721 T}} gives the common trap {{1.80 Wb}}.",
      },
      {
        id: "d2-induction-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "A 200-turn coil of area {{5.0 * 10^(-3) m^2}} lies perpendicular to a uniform magnetic field varying with time as {{B(t) = 0.10 + 1.5 t^2}} (where {{B}} is in tesla and {{t}} is in seconds). At what time {{t}} does the magnitude of the induced EMF equal {{6.0 V}}?",
        options: ["4.0 s", "1.0 s", "2.0 s", "0.50 s"],
        answerIndex: 2,
        hints: [
          "Differentiate {{B(t)}} with respect to time to find {{dB / dt}}.",
          "Set {{|ε(t)| = N A |dB / dt| = 6.0 V}} and solve for {{t}}.",
        ],
        explanation:
          "Differentiating gives {{dB / dt = 3.0 t}}. With {{N A = 200 * 5.0 * 10^(-3) = 1.0 m^2}}, {{|ε(t)| = 1.0 * 3.0 t = 3.0 t}}. Setting {{3.0 t = 6.0}} yields {{t = 2.0 s}}. Forgetting the power-rule factor of {{2}} in {{d(t^2)/dt = 2t}} leads directly to {{4.0 s}}.",
      },
      {
        id: "d2-induction-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "motional-emf",
        question:
          "Two square loops of identical side length {{L}} are made from identical copper wire: Loop X has {{1}} turn (resistance {{R}}), while Loop Y has {{2}} tightly stacked turns (total resistance {{2 R}}). Both loops are pulled out of the same uniform perpendicular magnetic field {{B}} at the same constant speed {{v}}. What is the ratio of required pulling forces {{F_Y / F_X}}?",
        options: ["2.0", "1.0", "4.0", "0.50"],
        answerIndex: 0,
        hints: [
          "Compare the induced EMF ({{ε = N B v L}}) and induced current ({{I = ε / R_total}}) in Loop Y versus Loop X.",
          "Remember that the magnetic braking force acts on **all {{N}} strands** of the trailing side: {{F = N B I L}} (or check {{P = ε^2 / R_total}}).",
        ],
        explanation:
          "In Loop Y, doubling turns doubles both EMF ({{2 B v L}}) and resistance ({{2 R}}), so current {{I = B v L / R}} is unchanged. However, the magnetic field acts on **both** turns along the trailing edge: {{F_Y = 2 B I L = 2 F_X}} (equivalently {{P_Y = (2 ε)^2 / (2 R) = 2 P_X}}), giving {{F_Y / F_X = 2.0}}. Answering {{1.0}} forgets the factor of {{N}} in {{F = N B I L}}, while {{4.0}} forgets that resistance also doubles.",
      },
      {
        id: "d2-induction-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A conducting rod of mass {{0.050 kg}} and length {{0.50 m}} is launched at {{4.0 m s^(-1)}} along frictionless horizontal rails joined by a resistor {{R}} inside a uniform vertical {{0.80 T}} magnetic field, and coasts to rest with no external force. Using impulse ({{m Δv = B L Q}}), what total electric charge {{Q}} flows through the resistor before the rod stops?",
        options: ["0.20 C", "0.50 C", "0.40 C", "1.0 C"],
        answerIndex: 1,
        hints: [
          "The braking impulse over the entire stopping time is {{F_avg Δt = B (I_avg Δt) L = B L Q}}.",
          "Equate {{B L Q}} to the magnitude of the momentum change {{m v_0}} and solve for {{Q}}.",
        ],
        explanation:
          "Since the magnetic braking force is {{F_B = B I L}}, the total impulse stopping the rod is {{m v_0 = B L Q}}. Rearranging gives {{Q = (m v_0) / (B L) = (0.050 * 4.0) / (0.80 * 0.50) = 0.20 / 0.40 = 0.50 C}} — remarkably independent of {{R}}! Stopping at momentum {{m v_0 = 0.20}} without dividing by {{B L}} gives the trap {{0.20 C}}.",
      },
      {
        id: "d2-induction-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An ideal AC generator connected across a fixed load resistor {{R}} has its magnetic field strength {{B}} **doubled** while its rotational frequency {{f}} is **halved**. How do its peak flux linkage, peak induced EMF, and average electrical power dissipated in {{R}} change?",
        options: [
          "Peak flux unchanged; peak EMF unchanged; average power unchanged",
          "Peak flux doubles; peak EMF doubles; average power quadruples",
          "Peak flux doubles; peak EMF unchanged; average power halves",
          "Peak flux doubles; peak EMF unchanged; average power unchanged",
        ],
        answerIndex: 3,
        hints: [
          "Evaluate {{NΦ_0 = N B A}} and {{ε_0 = 2 pi f N B A}} when {{B → 2 B}} and {{f → f / 2}}.",
          "Check {{P_avg = ε_0^2 / (2 R)}} — does average power in a pure resistor depend directly on frequency once {{ε_0}} is known?",
        ],
        explanation:
          "Doubling {{B}} **doubles peak flux linkage** {{NΦ_0 = N B A}}. In {{ε_0 = 2 pi f N B A}}, the factors {{2}} and {{1/2}} cancel, leaving **peak EMF unchanged**. Since {{P_avg = ε_0^2 / (2 R)}} depends only on {{ε_0}} and {{R}}, **average power is also unchanged**. Assuming average power halves mistakenly assumes power scales with frequency even at constant voltage.",
      },
      {
        id: "d2-induction-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A wind-turbine AC generator has peak magnetic flux linkage {{0.40 Wb}} and peak induced EMF {{50 V}}. At a moment when an instantaneous voltmeter connected across the open terminals reads {{30 V}}, what is the magnitude of the magnetic flux linkage threading the spinning armature?",
        options: ["0.16 Wb", "0.24 Wb", "0.32 Wb", "0.26 Wb"],
        answerIndex: 2,
        hints: [
          "Find {{|sin(ωt)| = |ε| / ε_0 = 30 / 50 = 0.60}} and use {{sin^2(ωt) + cos^2(ωt) = 1}}.",
          "Multiply {{|cos(ωt)|}} by the peak flux linkage {{0.40 Wb}}.",
        ],
        explanation:
          "From {{|sin(ωt)| = 30 / 50 = 0.60}}, {{|cos(ωt)| = sqrt(1 - 0.60^2) = 0.80}}, so instantaneous flux linkage is {{0.80 * 0.40 = 0.32 Wb}}. Getting {{0.16 Wb}} uses a false linear complement ({{0.40 * (1 - 0.60)}}), while {{0.24 Wb}} assumes flux and EMF are in phase ({{0.40 * 0.60}}).",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: MCQ PAPER 6 — EXAM SYNTHESIS, NUANCES & HL SCALING
  // ===========================================================================
  {
    id: "d2-induction-m6",
    title: "MCQ Paper 6",
    level: "HL",
    questions: [
      {
        id: "d2-induction-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "magnetic-flux-linkage",
        question:
          "Which row correctly classifies magnetic flux density {{B}} and magnetic flux {{Φ}}, along with their respective SI units?",
        options: [
          "B: scalar (Wb); Φ: vector (T)",
          "B: vector (Wb); Φ: vector (T)",
          "B: scalar (T); Φ: scalar (Wb)",
          "B: vector (T); Φ: scalar (Wb)",
        ],
        answerIndex: 3,
        hints: [
          "Magnetic flux density {{B}} has both magnitude and direction; magnetic flux {{Φ = B A cos theta}} is a dot product (signed scalar).",
          "Match tesla (T) to flux density and weber (Wb) to flux.",
        ],
        explanation:
          "Magnetic flux density {{B}} is a **vector** measured in **teslas (T)**, whereas magnetic flux {{Φ = B A cos theta}} is a signed **scalar** measured in **webers (Wb)**. Classifying {{Φ}} as a vector is a common mistake because flux carries a positive or negative sign relative to the surface normal.",
      },
      {
        id: "d2-induction-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "faraday-lenz-laws",
        question:
          "Which statement is the most physically accurate formulation of Lenz's law?",
        options: [
          "An induced current always creates a magnetic field opposite to the external magnetic field",
          "An induced current always creates a magnetic field opposing the change in magnetic flux",
          "An induced EMF always prevents any magnetic field lines from passing through a coil",
          "An induced current always increases the strength of the magnetic field inside a coil",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens when an existing magnetic field through a loop **decreases** — does the induced field oppose the field itself or reinforce it?",
          "IB markschemes strictly require one key word describing what the induced current opposes.",
        ],
        explanation:
          "Lenz's law states that the induced current creates a magnetic field **opposing the change in magnetic flux** producing it. Saying it opposes the *external magnetic field* is a classic mark-losing error: when flux is decreasing, the induced field points in the *same* direction as the external field to oppose the decrease.",
      },
      {
        id: "d2-induction-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "motional-emf",
        question:
          "In the Faraday's-law derivation of motional EMF {{ε = B v L}} for a rod of length {{L}} sliding at speed {{v}} along conducting U-shaped rails, what does the product {{L v Δt}} represent?",
        options: [
          "The magnetic flux density swept out per unit time",
          "The distance moved by free electrons along the rod",
          "The change in area of the closed conducting loop in time Δt",
          "The total electric charge flowing around the loop in time Δt",
        ],
        answerIndex: 2,
        hints: [
          "In time {{Δt}}, the rod advances by distance {{Δx = v Δt}}.",
          "Multiply rod length {{L}} by displacement {{Δx}} to find the geometric quantity swept out.",
        ],
        explanation:
          "In time {{Δt}}, the rod advances by {{Δx = v Δt}}, sweeping out rectangular area {{ΔA = L Δx = L v Δt}} — the **change in area of the closed loop**. Multiplying by perpendicular field {{B}} gives {{ΔΦ = B L v Δt}}, so {{|ε| = ΔΦ / Δt = B v L}}. Confusing {{L v Δt}} with charge or electron drift mixes up geometry with circuit variables.",
      },
      {
        id: "d2-induction-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "ac-generators-sinusoidal",
        question:
          "What is the primary function of the two slip rings and stationary carbon brushes in a rotating-coil AC generator?",
        options: [
          "Maintain continuous electrical contact without twisting the external leads",
          "Reverse the external circuit connections every half-turn to produce DC",
          "Double the magnetic flux density inside the spinning armature coil",
          "Eliminate Lenz's opposing magnetic torque when a load is connected",
        ],
        answerIndex: 0,
        hints: [
          "Ask what would happen to fixed wires attached directly to a coil spinning at {{50}} revolutions per second.",
          "Contrast two continuous slip rings against a split-ring commutator.",
        ],
        explanation:
          "Two separate slip rings sliding against fixed carbon brushes **maintain continuous electrical contact** with each coil end **without twisting the external leads**, delivering alternating sinusoidal output. Reversing external connections every half-turn is the function of a *split-ring commutator* in a DC dynamo, not slip rings.",
      },
      {
        id: "d2-induction-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        question:
          "A 150-turn rectangular coil of area {{0.020 m^2}} sits in a uniform magnetic field with the **normal** to the coil fixed at {{60°}} to the field lines. If the magnetic flux density increases from {{0.20 T}} to {{0.70 T}}, what is the increase in magnetic flux linkage?",
        options: ["1.50 Wb", "1.30 Wb", "0.75 Wb", "1.05 Wb"],
        answerIndex: 2,
        hints: [
          "Compute the change in flux density {{ΔB = 0.70 - 0.20 = 0.50 T}}.",
          "Substitute into {{Δ(NΦ) = N A ΔB cos 60°}}.",
        ],
        explanation:
          "With {{ΔB = 0.50 T}} and normal angle {{theta = 60°}}, {{Δ(NΦ) = 150 * 0.50 * 0.020 * cos 60° = 0.75 Wb}}. Omitting {{cos 60°}} doubles the answer to {{1.50 Wb}}, using {{sin 60°}} yields {{1.30 Wb}}, and using final {{B = 0.70 T}} instead of {{ΔB}} yields {{1.05 Wb}}.",
      },
      {
        id: "d2-induction-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "faraday-lenz-laws",
        question:
          "When a short bar magnet falls vertically through a **very long** vertical solenoid, the induced EMF–time graph shows a flat zero-EMF region between the entry and exit pulses. Why does the induced EMF drop to zero during this middle interval?",
        options: [
          "Air resistance briefly balances weight so the magnet stops moving",
          "The magnetic field of the magnet vanishes inside the solenoid walls",
          "Lenz's law cancels Faraday's law once the magnet passes the centre",
          "All field lines from the magnet stay enclosed so flux linkage is constant",
        ],
        answerIndex: 3,
        hints: [
          "While the entire short magnet travels well inside a much longer solenoid, does the number of its field lines threading the solenoid turns change?",
          "Recall Faraday's law: {{ε = 0}} whenever {{Δ(NΦ) / Δt = 0}}.",
        ],
        explanation:
          "While completely inside a much longer solenoid, all field lines emerging from the magnet remain enclosed by the surrounding turns, so total magnetic flux linkage is **momentarily constant** ({{Δ(NΦ)/Δt = 0}}) and induced EMF drops to **zero**. Claiming the magnet's field vanishes or the magnet stops moving misunderstands why {{ΔΦ = 0}}.",
      },
      {
        id: "d2-induction-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        question:
          "A flat 500-turn search coil of area {{1.0 * 10^(-3) m^2}} and total circuit resistance {{2.5 Ω}} lies perpendicular to a uniform magnetic field of {{0.50 T}}. The coil is rapidly flipped through {{180°}}. What total electric charge {{Q}} flows around the closed circuit?",
        options: ["0.20 C", "0.10 C", "0 C", "1.25 C"],
        answerIndex: 0,
        hints: [
          "Remember that flipping through {{180°}} reverses flux linkage from {{+N B A}} to {{-N B A}}, so {{|Δ(NΦ)| = 2 N B A}}.",
          "Use {{Q = |Δ(NΦ)| / R}}.",
        ],
        explanation:
          "Flipping through {{180°}} produces flux-linkage change {{|Δ(NΦ)| = 2 N B A = 2 * 500 * 0.50 * 1.0 * 10^(-3) = 0.50 Wb}}. Total induced charge is {{Q = |Δ(NΦ)| / R = 0.50 / 2.5 = 0.20 C}}. Omitting the factor of {{2}} gives {{0.10 C}}, and thinking a {{180°}} flip gives zero flux change yields {{0 C}}.",
      },
      {
        id: "d2-induction-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "faraday-lenz-laws",
        question:
          "A bar magnet is dropped North-pole-first through a vertical solenoid, producing a positive entry pulse followed by a taller, narrower negative exit pulse. If the magnet is turned upside down and dropped **South-pole-first** from the same height, what trace is recorded?",
        options: [
          "A positive entry pulse followed by a smaller, wider negative exit pulse",
          "A negative entry pulse followed by a taller, narrower positive exit pulse",
          "A negative entry pulse followed by a taller, narrower negative exit pulse",
          "An identical trace, because both poles have equal magnetic field strength",
        ],
        answerIndex: 1,
        hints: [
          "Turning the magnet upside down reverses the direction of magnetic flux threading the coil on both entry and exit.",
          "Does gravity still accelerate the magnet so that exit speed exceeds entry speed?",
        ],
        explanation:
          "Dropping South-pole-first reverses the sign of the magnetic flux through the solenoid, inverting both pulses to give a **negative entry pulse** followed by a **positive exit pulse**. Because gravity still accelerates the magnet downward, the exit pulse remains **taller and narrower** (with equal enclosed area). Expecting an identical trace ignores flux polarity.",
      },
      {
        id: "d2-induction-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "Two identical straight conducting rods of length {{0.50 m}} slide along the same pair of parallel horizontal rails in a uniform vertical magnetic field of {{0.40 T}}. Rod 1 moves left at {{3.0 m s^(-1)}} while Rod 2 moves right at {{5.0 m s^(-1)}}, expanding the closed loop between them. What is the net induced EMF around the loop?",
        options: ["0.40 V", "0.80 V", "1.0 V", "1.6 V"],
        answerIndex: 3,
        hints: [
          "At what rate is the enclosed area between the two rods increasing as they separate in opposite directions?",
          "Apply {{|ε| = B (dA / dt) = B L (v_1 + v_2)}} (or add the two reinforcing motional EMFs).",
        ],
        explanation:
          "Because the rods move apart in opposite directions, the enclosed loop expands at rate {{dA / dt = L (v_1 + v_2) = 0.50 * (3.0 + 5.0) = 4.0 m^2 s^(-1)}}, inducing {{ε_net = B (dA / dt) = 0.40 * 4.0 = 1.6 V}} (equivalently {{0.60 V + 1.00 V}} reinforcing around the loop). Subtracting the speeds gives {{0.40 V}}, which would apply only if both rods moved in the same direction.",
      },
      {
        id: "d2-induction-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A conducting rod of length {{0.50 m}} is pulled at a steady speed of {{4.0 m s^(-1)}} through a distance of {{2.5 m}} along frictionless horizontal rails connected across a {{2.0 Ω}} resistor in a uniform perpendicular {{0.60 T}} magnetic field. How much thermal energy is dissipated in the resistor during this displacement?",
        options: ["0.18 J", "0.72 J", "0.45 J", "1.80 J"],
        answerIndex: 2,
        hints: [
          "Either compute braking force {{F_B = B^2 L^2 v / R}} and work {{W = F_B d}}, or compute power {{P = (B v L)^2 / R}} and multiply by time {{Δt = d / v}}.",
          "Be careful not to multiply power {{P}} by distance {{2.5 m}} instead of time {{Δt = 0.625 s}}!",
        ],
        explanation:
          "Motional EMF is {{ε = 0.60 * 4.0 * 0.50 = 1.2 V}}, giving power {{P = 1.2^2 / 2.0 = 0.72 W}}. The displacement takes {{Δt = 2.5 / 4.0 = 0.625 s}}, so thermal energy is {{E = P Δt = 0.72 * 0.625 = 0.45 J}} (matching work {{F_B d = 0.18 * 2.5 = 0.45 J}}). Multiplying {{P}} by distance {{2.5 m}} gives the error {{1.80 J}}, and stopping at {{0.72}} gives power rather than energy.",
      },
      {
        id: "d2-induction-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "motional-emf",
        question:
          "A metal rod moves at constant velocity {{v}} perpendicular to a uniform magnetic field {{B}}. In the laboratory frame, charge separation along the rod is caused by the magnetic force {{q v B}}. How is the exact same charge separation explained in the **rest frame of the rod**?",
        options: [
          "The moving magnetic field transforms partly into an electric field E' = vB acting on electrons",
          "Conduction electrons still feel a magnetic force qvB because the moving field carries momentum",
          "Zero charge separation occurs in the rod's rest frame because conduction electron speed is zero",
          "Length contraction shortens the rod, raising its electrical resistance until a voltage appears",
        ],
        answerIndex: 0,
        hints: [
          "In the rest frame of the rod, conduction electrons have zero drift velocity ({{v' = 0}}), so a pure magnetic force {{q v' B}} would be zero.",
          "Recall from special relativity (Theme A.5) how electric and magnetic fields transform between inertial frames.",
        ],
        explanation:
          "In the rod's rest frame, electrons are stationary, yet the same potential difference {{ε = B v L}} must be measured. Special relativity resolves this because a moving magnetic field **transforms partly into an electric field {{E' = v B}}** that drives the electrons to the same end. Claiming zero charge separation would violate frame-independence of physical observables.",
      },
      {
        id: "d2-induction-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A 100-turn rectangular coil measuring {{0.10 m * 0.20 m}} rotates with period {{0.050 s}} inside a uniform magnetic field {{B}}, generating a peak EMF of {{31.4 V}}. What is the magnetic flux density {{B}}?",
        options: ["0.785 T", "0.250 T", "0.0625 T", "0.125 T"],
        answerIndex: 3,
        hints: [
          "Find coil area {{A = 0.10 * 0.20}} and angular speed {{ω = 2 pi / T}}.",
          "Rearrange {{ε_0 = N B A ω}} for {{B}}.",
        ],
        explanation:
          "Area {{A = 0.020 m^2}} and angular speed {{ω = 2 pi / 0.050 = 40 pi ≈ 125.7 rad s^(-1)}}. Solving {{ε_0 = N B A ω}} gives {{B = 31.4 / (100 * 0.020 * 125.7) = 0.125 T}}. Using frequency {{f = 20 Hz}} directly without {{2 pi}} gives the common trap {{0.785 T}}.",
      },
      {
        id: "d2-induction-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator driven at constant angular speed {{ω}} is initially connected across a {{10 Ω}} resistor. The {{10 Ω}} resistor is replaced by a {{30 Ω}} resistor while {{ω}} is held constant. How do the induced current and the driving torque required from the turbine change?",
        options: [
          "Current triples and required driving torque triples",
          "Current drops to one-third and required driving torque drops to one-third",
          "Current drops to one-third while required driving torque stays unchanged",
          "Current stays unchanged while required driving torque drops to one-third",
        ],
        answerIndex: 1,
        hints: [
          "Peak EMF {{ε_0 = N B A ω}} stays constant at fixed {{ω}} — so how does {{I = ε / R}} respond when {{R}} triples?",
          "Check electrical power {{P = ε^2 / R}} and equate it to rotational mechanical power {{P = τ ω}}.",
        ],
        explanation:
          "Because {{ω}} is constant, induced EMF is unchanged; tripling {{R}} reduces induced current ({{I = ε / R}}) and electrical power ({{P = ε^2 / R}}) to **one-third**. By Lenz's law and {{P = τ ω}}, the opposing magnetic braking torque and required **driving torque also drop to one-third** (the generator becomes easier to turn). Thinking torque stays unchanged ignores that less current weakens the opposing magnetic force.",
      },
      {
        id: "d2-induction-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "An AC generator produces an induced EMF described by {{ε(t) = 60 sin(100 pi t)}}, where {{ε}} is in volts and {{t}} is in seconds. What is the instantaneous induced EMF (including sign) at {{t = 0.015 s}}?",
        options: ["+60 V", "0 V", "-60 V", "+30 V"],
        answerIndex: 2,
        hints: [
          "Evaluate the phase angle {{ωt = 100 pi * 0.015}} in radians (or compare {{0.015 s}} to period {{T = 0.020 s}}).",
          "Recall {{sin(3 pi / 2) = sin(270°) = -1}}.",
        ],
        explanation:
          "At {{t = 0.015 s}}, the phase angle is {{ωt = 100 pi * 0.015 = 1.5 pi = 3 pi / 2 rad}} ({{3/4}} of the {{0.020 s}} period). Since {{sin(3 pi / 2) = -1}}, the instantaneous EMF is **{{-60 V}}**. Answering {{+60 V}} forgets that the second half of the cycle has reversed polarity.",
      },
      {
        id: "d2-induction-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "magnetic-flux-linkage",
        question:
          "A flat coil initially perpendicular to a uniform magnetic field ({{theta = 0°}}) has flux linkage {{NΦ_0}}. First it is rotated by {{60°}} (to {{theta = 60°}}), and then rotated a **further {{60°}}** in the same sense (to {{theta = 120°}}). What is the ratio {{(\"flux-linkage change in second 60° turn\") / (\"flux-linkage change in first 60° turn\")}}?",
        options: ["2.0", "1.0", "0.50", "0"],
        answerIndex: 0,
        hints: [
          "Evaluate {{cos 0° = 1}}, {{cos 60° = +0.50}}, and {{cos 120° = -0.50}}.",
          "Compute {{|Δ(NΦ)_1|}} from {{0°}} to {{60°}} and {{|Δ(NΦ)_2|}} from {{60°}} to {{120°}} separately.",
        ],
        explanation:
          "During the first {{60°}}, flux linkage changes from {{+1.00 NΦ_0}} to {{+0.50 NΦ_0}}, giving {{|Δ(NΦ)_1| = 0.50 NΦ_0}}. During the second {{60°}}, it crosses zero from {{+0.50 NΦ_0}} to {{-0.50 NΦ_0}}, giving {{|Δ(NΦ)_2| = 1.00 NΦ_0}}. Thus the ratio is {{1.00 / 0.50 = 2.0}} — reflecting why the cosine curve is steepest near {{90°}}. Choosing {{1.0}} mistakenly treats flux as varying linearly with angle.",
      },
      {
        id: "d2-induction-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "faraday-lenz-laws",
        question:
          "Two geometrically identical closed rings — Ring C (copper, resistance {{R}}) and Ring N (nichrome, resistance {{4 R}}) — sit perpendicular to the same uniform magnetic field that decreases linearly from {{B_0}} to zero in time {{Δt}}. Compared with copper Ring C, how do the induced EMF {{ε}} and total thermal energy {{E}} dissipated in nichrome Ring N compare?",
        options: [
          "Same EMF; 4 times as much thermal energy",
          "Same EMF; one-quarter as much thermal energy",
          "One-quarter the EMF; one-quarter as much thermal energy",
          "Same EMF; same thermal energy",
        ],
        answerIndex: 1,
        hints: [
          "Does Faraday's law {{|ε| = A B_0 / Δt}} depend on the metal's electrical resistance?",
          "Express total thermal energy in terms of constant EMF and resistance: {{E = (ε^2 Δt) / R}}.",
        ],
        explanation:
          "Both rings enclose the same area and experience the same {{ΔB / Δt}}, so they develop the **same induced EMF {{ε}}**. Because {{E = ε^2 Δt / R}}, quadrupling resistance to {{4 R}} reduces current to one-quarter and dissipates **one-quarter as much thermal energy**. Choosing {{4}} times as much thermal energy misapplies {{I^2 R t}} as if current {{I}} were constant.",
      },
      {
        id: "d2-induction-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "motional-emf",
        question:
          "A conducting rod of mass {{m}} slides without friction down vertical conducting rails joined at the top by a resistor {{R}} inside a uniform horizontal perpendicular field {{B}}, reaching terminal velocity {{v_T}} and dissipating thermal power {{P_T}}. If the field strength {{B}} is **doubled** (keeping {{m}}, {{L}}, and {{R}} unchanged), how does the new terminal thermal power compare with {{P_T}}?",
        options: ["{{4 P_T}}", "{{2 P_T}}", "{{P_T}}", "{{P_T / 4}}"],
        answerIndex: 3,
        hints: [
          "At terminal velocity, thermal power equals the rate of gravitational potential energy loss: {{P_T = m g v_T}}.",
          "First determine how {{v_T = (m g R) / (B^2 L^2)}} changes when {{B}} is doubled!",
        ],
        explanation:
          "At terminal speed, {{v_T = m g R / (B^2 L^2) ∝ 1 / B^2}}, so doubling {{B}} cuts {{v_T}} to one-quarter. By energy conservation, thermal power equals gravitational power {{P_T = m g v_T = m^2 g^2 R / (B^2 L^2)}}, which therefore drops to **{{P_T / 4}}**. Choosing {{4 P_T}} blindly applies {{P = B^2 L^2 v^2 / R}} while forgetting that {{v_T}} is not held constant.",
      },
      {
        id: "d2-induction-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        question:
          "A horizontal metal rod of length {{0.60 m}} slides horizontally eastward at {{5.0 m s^(-1)}} along smooth horizontal rails connected across a {{1.5 Ω}} resistor. A uniform magnetic field of {{0.80 T}} lies in the vertical east–west plane, inclined at {{30°}} above the horizontal. What is the induced current in the resistor?",
        options: ["0.80 A", "1.6 A", "1.4 A", "0.40 A"],
        answerIndex: 0,
        hints: [
          "Resolve the {{0.80 T}} magnetic field into a horizontal eastward component (parallel to velocity) and a vertical component (perpendicular to the horizontal rails).",
          "Only the vertical component {{B_V = B sin 30°}} induces a motional EMF across the sliding rod.",
        ],
        explanation:
          "The eastward horizontal component of {{B}} is parallel to velocity {{v}} and induces zero EMF; only the vertical component {{B_V = 0.80 sin 30° = 0.40 T}} cuts perpendicular to the swept horizontal rail area. Thus {{ε = B_V v L = 0.40 * 5.0 * 0.60 = 1.2 V}} and {{I = 1.2 / 1.5 = 0.80 A}}. Ignoring the {{30°}} inclination gives {{1.6 A}}, and using {{cos 30°}} gives {{1.4 A}}.",
      },
      {
        id: "d2-induction-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "ac-generators-sinusoidal",
        question:
          "A rectangular AC generator coil of negligible internal resistance spins at constant frequency {{f}} in a uniform field {{B}}, supplying average power {{P}} to a fixed external resistor {{R}}. If both the length and width of the coil are **doubled** (keeping {{N}}, {{B}}, {{f}}, and {{R}} unchanged), what is the new average power dissipated in {{R}}?",
        options: ["{{2 P}}", "{{4 P}}", "{{16 P}}", "{{8 P}}"],
        answerIndex: 2,
        hints: [
          "By what factor does the coil area {{A}} change when both length and width are doubled?",
          "Remember that {{ε_0 ∝ A}}, while average electrical power scales with voltage squared: {{P_avg = ε_0^2 / (2 R)}}.",
        ],
        explanation:
          "Doubling both length and width multiplies coil area {{A}} by {{4}}, which quadruples peak EMF {{ε_0 = 2 pi f N B A}}. Because average electrical power {{P_avg = ε_0^2 / (2 R)}} scales with {{ε_0^2 ∝ A^2}}, the average power increases by {{4^2 = 16}} to **{{16 P}}**. Selecting {{4 P}} forgets to square the EMF scaling factor.",
      },
      {
        id: "d2-induction-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        question:
          "The magnetic flux linkage of an ideal rotating generator coil is {{NΦ(t) = 0.40 cos(50 t)}} (in Wb, with {{t}} in seconds). The coil is connected across an {{8.0 Ω}} resistive heater. Given that the cycle-average of {{sin^2(ωt)}} is {{1/2}}, what is the **average** heating power dissipated in the resistor?",
        options: ["50 W", "25 W", "12.5 W", "20 W"],
        answerIndex: 1,
        hints: [
          "Differentiate {{NΦ(t)}} to find peak EMF {{ε_0 = NΦ_0 ω}}.",
          "Compute peak power {{P_max = ε_0^2 / R}}, then take half for the cycle-average power {{P_avg = ε_0^2 / (2 R)}}.",
        ],
        explanation:
          "From {{NΦ_0 = 0.40 Wb}} and {{ω = 50 rad s^(-1)}}, peak EMF is {{ε_0 = 0.40 * 50 = 20 V}}. Peak power is {{P_max = 20^2 / 8.0 = 50 W}}, so average heating power is {{P_avg = 1/2 * 50 = 25 W}}. Selecting {{50 W}} gives peak rather than average power, while {{20 W}} stops at peak EMF.",
      },
    ],
  },
];
