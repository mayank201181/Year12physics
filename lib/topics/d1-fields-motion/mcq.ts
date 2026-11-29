import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: Gravitational & Electric Fields Core (15 MCQs)
  // answerIndex spread: 0→4, 1→4, 2→4, 3→3
  // ===========================================================================
  {
    id: "d1-fields-motion-m1",
    title: "Paper 1A · Gravitational & Electric Fields Core",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-m1-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Ratio scaling",
        question:
          "Planet X has twice the mass of Earth and twice the radius of Earth. If Earth's surface gravitational field strength is {{g}}, what is the surface gravitational field strength on Planet X?",
        options: ["{{0.5 g}}", "{{1.0 g}}", "{{2.0 g}}", "{{4.0 g}}"],
        answerIndex: 0,
        hints: [
          "Write the formula for gravitational field strength at a planet's surface: {{g = G M / R^2}}.",
          "Substitute {{M_X = 2 M}} and {{R_X = 2 R}} into the ratio {{g_X / g}}.",
        ],
        explanation:
          "From {{g = G M / R^2}}, substituting {{2 M}} and {{2 R}} gives {{g_X = G(2 M)/(2 R)^2 = (2/4)(G M/R^2) = 0.5 g}}. Choosing {{1.0 g}} forgets to square the factor of 2 in the denominator.",
      },
      {
        id: "d1-fields-motion-m1-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "State",
        guideRef: "electric-magnetic-fields",
        strategy: "Newton's 3rd law",
        question:
          "Two point charges {{+Q}} and {{+4Q}} are separated by a distance {{r}}. The electrostatic force exerted on {{+Q}} by {{+4Q}} has magnitude {{F}}. What is the electrostatic force exerted on {{+4Q}} by {{+Q}}?",
        options: [
          "Magnitude {{4 F}} in the opposite direction",
          "Magnitude {{0.25 F}} in the opposite direction",
          "Magnitude {{F}} in the opposite direction",
          "Magnitude {{F}} in the same direction",
        ],
        answerIndex: 2,
        hints: [
          "Recall Newton's Third Law for any pair of interacting bodies.",
          "Check the symmetry of Coulomb's law {{F = k q_1 q_2 / r^2}} when swapping {{q_1}} and {{q_2}}.",
        ],
        explanation:
          "By Newton's Third Law and Coulomb's law {{F = k(Q)(4Q)/r^2}}, both charges experience repulsive forces of equal magnitude {{F}} in opposite directions. A larger charge does not experience a smaller or larger force than its partner.",
      },
      {
        id: "d1-fields-motion-m1-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Ratio scaling",
        question:
          "A satellite moves in a circular orbit of radius {{r}} around a planet with orbital speed {{v}}. A second satellite orbits the same planet in a circular orbit of radius {{4 r}}. What is the orbital speed of the second satellite?",
        options: ["{{v / 4}}", "{{v / 2}}", "{{2 v}}", "{{4 v}}"],
        answerIndex: 1,
        hints: [
          "Equate gravitational pull {{G M m / r^2}} to centripetal force {{m v^2 / r}}.",
          "How does {{v}} depend on {{r}} once you solve for {{v}}?",
        ],
        explanation:
          "Circular orbital speed is {{v = sqrt(G M / r) ∝ 1/sqrt(r)}}. Quadrupling {{r}} divides the speed by {{sqrt(4) = 2}}, giving {{v / 2}}. Higher orbits are slower, ruling out {{2 v}} and {{4 v}}.",
      },
      {
        id: "d1-fields-motion-m1-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "electric-magnetic-fields",
        strategy: "Uniform field E = V/d",
        question:
          "Two parallel metal plates separated by {{2.0}} cm have a potential difference of {{400}} V between them. What is the magnitude of the electric force on an electron ({{e = 1.60 * 10^(-19)}} C) placed midway between the plates?",
        options: [
          "{{3.2 * 10^(-17)}} N",
          "{{6.4 * 10^(-17)}} N",
          "{{1.6 * 10^(-15)}} N",
          "{{3.2 * 10^(-15)}} N",
        ],
        answerIndex: 3,
        hints: [
          "Convert the plate separation {{2.0}} cm into metres first.",
          "Compute {{E = V / d}}, then multiply by the electron's charge {{e}}.",
        ],
        explanation:
          "Converting {{d = 0.020}} m gives {{E = 400 / 0.020 = 2.0 * 10^4}} V m⁻¹. The electric force is {{F = e E = 1.60 * 10^(-19) * 2.0 * 10^4 = 3.2 * 10^(-15)}} N. Forgetting to convert cm to m produces the {{3.2 * 10^(-17)}} N distractor.",
      },
      {
        id: "d1-fields-motion-m1-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Kepler's Third Law ratio",
        question:
          "Moon P orbits a planet at circular radius {{R}} with orbital period {{T}}. Moon Q orbits the same planet at circular radius {{4 R}}. What is the orbital period of Moon Q?",
        options: ["{{2 T}}", "{{4 T}}", "{{8 T}}", "{{16 T}}"],
        answerIndex: 2,
        hints: [
          "Use Kepler's Third Law: {{T^2 ∝ r^3}} for satellites orbiting the same central mass.",
          "Evaluate {{(T_Q / T)^2 = (4 R / R)^3}} and take the square root.",
        ],
        explanation:
          "By Kepler's Third Law, {{(T_Q / T)^2 = 4^3 = 64}}, so {{T_Q / T = sqrt(64) = 8}} and {{T_Q = 8 T}}. Confusing the exponents ({{T ∝ r^2}}) leads to {{16 T}}.",
      },
      {
        id: "d1-fields-motion-m1-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "electric-magnetic-fields",
        strategy: "Force balance",
        question:
          "A negatively charged oil drop hovers motionless between two horizontal parallel plates separated by {{d}} with constant potential difference {{V}}. If the plate separation is increased to {{2 d}} while {{V}} remains constant, how does the drop move?",
        options: [
          "It accelerates downwards with acceleration {{0.5 g}}",
          "It accelerates upwards with acceleration {{0.5 g}}",
          "It accelerates downwards with acceleration {{g}}",
          "It remains completely motionless in equilibrium",
        ],
        answerIndex: 0,
        hints: [
          "How does doubling {{d}} at constant {{V}} change the electric field {{E = V / d}}?",
          "Compare the new upward electric force {{F_e'}} with the unchanged downward weight {{m g}}.",
        ],
        explanation:
          "Initially {{q E = m g}}. Doubling {{d}} at constant {{V}} halves {{E = V / d}}, so the upward electric force halves to {{0.5 m g}}. The net force is {{m g - 0.5 m g = 0.5 m g}} downwards, giving downward acceleration {{a = 0.5 g}}.",
      },
      {
        id: "d1-fields-motion-m1-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Fleming's left-hand rule (negative charge)",
        question:
          "An electron enters a uniform magnetic field directed perpendicularly **into the page**, travelling horizontally to the **right**. What is the initial direction of the magnetic force on the electron?",
        options: [
          "Upwards in the plane of the page",
          "Downwards in the plane of the page",
          "Out of the page towards the viewer",
          "Into the page away from the viewer",
        ],
        answerIndex: 1,
        hints: [
          "Remember that an electron is negatively charged, so conventional current points opposite to its velocity.",
          "Apply Fleming's left-hand rule with first finger into the page and second finger pointing to the left.",
        ],
        explanation:
          "An electron moving to the right corresponds to conventional current pointing to the **left**. With first finger {{B}} into the page and second finger {{I}} to the left, Fleming's left-hand thumb points **downwards**. Forgetting to reverse the velocity for a negative charge gives upwards.",
      },
      {
        id: "d1-fields-motion-m1-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Centre-to-centre radial scaling",
        question:
          "The gravitational potential at the surface of a spherical planet of radius {{R}} is {{-6.0 * 10^7}} J kg⁻¹. What is the gravitational potential at an altitude of {{2 R}} above the planet's surface?",
        options: [
          "{{-0.67 * 10^7}} J kg⁻¹",
          "{{-1.5 * 10^7}} J kg⁻¹",
          "{{-3.0 * 10^7}} J kg⁻¹",
          "{{-2.0 * 10^7}} J kg⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Find the distance {{r}} from the planet's **centre**: altitude {{2 R}} above radius {{R}} means {{r = 3 R}}.",
          "Use {{V_g = -G M / r ∝ 1 / r}} (not {{1 / r^2}}).",
        ],
        explanation:
          "An altitude of {{2 R}} above the surface is at radial distance {{r = R + 2 R = 3 R}} from the centre. Since {{V_g ∝ 1 / r}}, the potential becomes {{(-6.0 * 10^7) / 3 = -2.0 * 10^7}} J kg⁻¹. Using {{r = 2 R}} gives {{-3.0 * 10^7}} J kg⁻¹, and squaring {{3}} gives {{-0.67 * 10^7}} J kg⁻¹.",
      },
      {
        id: "d1-fields-motion-m1-q09",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "State",
        guideRef: "motion-em-fields",
        strategy: "Work done by perpendicular force",
        question:
          "A proton enters a uniform magnetic field at right angles to the field lines and moves in a circular arc. While inside the magnetic field, what happens to the proton's speed and kinetic energy?",
        options: [
          "Both the proton's speed and kinetic energy remain constant",
          "The proton's speed remains constant while its kinetic energy increases",
          "Both the proton's speed and kinetic energy increase steadily",
          "The proton's speed decreases while its kinetic energy stays constant",
        ],
        answerIndex: 0,
        hints: [
          "What is the angle between the magnetic force {{F}} and the velocity {{v}}?",
          "Compute the work done {{W = F s cos θ}} when {{θ = 90°}}.",
        ],
        explanation:
          "Because the magnetic force is always perpendicular to velocity, it does zero work ({{W = F s cos 90° = 0}}). Consequently, the proton's speed and kinetic energy remain strictly constant; only its direction of motion changes.",
      },
      {
        id: "d1-fields-motion-m1-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Orbital vs escape speed",
        question:
          "A spacecraft is in a stable circular orbit of radius {{r}} around a star, travelling at speed {{v}}. What minimum speed must it reach at radius {{r}} to escape the star's gravitational field completely?",
        options: ["{{v / sqrt(2)}}", "{{2 v}}", "{{sqrt(2) * v}}", "{{4 v}}"],
        answerIndex: 2,
        hints: [
          "Compare circular orbital speed {{v = sqrt(G M / r)}} with escape speed {{v_esc = sqrt(2 G M / r)}}.",
          "Divide {{v_esc}} by {{v}}.",
        ],
        explanation:
          "At any radius {{r}}, circular orbital speed is {{v = sqrt(G M / r)}} while escape speed (where {{E_k + E_p = 0}}) is {{v_esc = sqrt(2 G M / r) = sqrt(2) * v}}. Doubling the kinetic energy requires multiplying speed by {{sqrt(2)}}, not by {{2}}.",
      },
      {
        id: "d1-fields-motion-m1-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Vector superposition of E-fields",
        question:
          "Point charges {{+q}} and {{-q}} are fixed on the x-axis at {{x = -a}} and {{x = +a}} respectively. What is the net electric field at the origin {{x = 0}}?",
        options: [
          "Zero magnitude because the two charges have equal size",
          "Magnitude {{2 k q / a^2}} directed towards the negative charge",
          "Magnitude {{2 k q / a^2}} directed towards the positive charge",
          "Magnitude {{k q / a^2}} directed perpendicular to the x-axis",
        ],
        answerIndex: 1,
        hints: [
          "Place an imaginary positive test charge at the origin {{x = 0}}.",
          "Which way is it pushed by {{+q}} on the left, and which way is it pulled by {{-q}} on the right?",
        ],
        explanation:
          "A positive test charge at the origin is repelled to the right by {{+q}} (field {{k q / a^2}} in {{+x}}) and attracted to the right by {{-q}} (field {{k q / a^2}} also in {{+x}}). Both vectors point towards {{-q}} and add to {{2 k q / a^2}}.",
      },
      {
        id: "d1-fields-motion-m1-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Scalar potential vs vector field",
        question:
          "Point charges {{+q}} and {{-q}} are fixed at {{x = -a}} and {{x = +a}}. Which statement correctly describes the net electric potential {{V_e}} and net electric field magnitude {{E}} at the midpoint {{x = 0}}?",
        options: [
          "{{V_e = 0}} and {{E = 0}}",
          "{{V_e ≠ 0}} and {{E = 0}}",
          "{{V_e ≠ 0}} and {{E ≠ 0}}",
          "{{V_e = 0}} and {{E ≠ 0}}",
        ],
        answerIndex: 3,
        hints: [
          "Electric potential {{V_e = k q / r}} is a scalar — add the two signed values at {{x = 0}}.",
          "Electric field {{E}} is a vector — check whether the two arrows at {{x = 0}} cancel or reinforce.",
        ],
        explanation:
          "The scalar potentials cancel exactly: {{V_e = k q / a + k(-q) / a = 0}}. However, the two electric field vectors both point from {{+q}} towards {{-q}} and reinforce to {{E = 2 k q / a^2 ≠ 0}}.",
      },
      {
        id: "d1-fields-motion-m1-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "motion-em-fields",
        strategy: "Parallel currents & Newton's 3rd law",
        question:
          "Two long straight parallel wires carry steady currents {{I}} and {{3 I}} in **opposite** directions. Which statement correctly describes the magnetic forces acting on the two wires?",
        options: [
          "The wires attract each other with forces of equal magnitude",
          "The wires repel each other, with a larger force on the {{I}} wire",
          "The wires repel each other with forces of equal magnitude",
          "The wires attract each other, with a larger force on the {{3 I}} wire",
        ],
        answerIndex: 2,
        hints: [
          "Do antiparallel (opposite-direction) currents attract or repel?",
          "Apply Newton's Third Law to compare the magnitudes of the two forces.",
        ],
        explanation:
          "Antiparallel currents repel each other, and by Newton's Third Law (and the symmetric formula {{F / L = μ_0 I_1 I_2 / (2 pi r)}}), both wires experience repulsive forces of identical magnitude despite carrying different currents.",
      },
      {
        id: "d1-fields-motion-m1-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Right-hand grip rule",
        question:
          "A long vertical wire carries a steady conventional current straight **upwards**. What is the direction of the magnetic field produced by this wire at a point located directly **east** of the wire?",
        options: ["Due north", "Due south", "Due east", "Due west"],
        answerIndex: 0,
        hints: [
          "Point your right thumb straight upwards along the conventional current.",
          "Viewed from above, your fingers curl anticlockwise around the wire — which compass direction is tangent to an anticlockwise circle on its eastern side?",
        ],
        explanation:
          "By the right-hand grip rule with thumb pointing vertically upwards, magnetic field lines form anticlockwise horizontal circles when viewed from above. On the eastern side of an anticlockwise circle, the tangent points **due north**.",
      },
      {
        id: "d1-fields-motion-m1-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Orbital energy relations",
        question:
          "A satellite of mass {{m}} orbits a planet in a circular orbit with kinetic energy {{E_k}}. What are its gravitational potential energy {{E_p}} and total mechanical energy {{E_T}}?",
        options: [
          "{{E_p = -E_k}} and {{E_T = 0}}",
          "{{E_p = -2 E_k}} and {{E_T = -E_k}}",
          "{{E_p = -2 E_k}} and {{E_T = +E_k}}",
          "{{E_p = -0.5 E_k}} and {{E_T = +0.5 E_k}}",
        ],
        answerIndex: 1,
        hints: [
          "Write {{E_k = +G M m / (2 r)}} and {{E_p = -G M m / r}} for a circular orbit.",
          "Express {{E_p}} and {{E_T = E_k + E_p}} directly as multiples of {{E_k}}.",
        ],
        explanation:
          "For a circular orbit, {{E_k = +G M m / (2 r)}} and {{E_p = -G M m / r = -2 E_k}}. Therefore total energy is {{E_T = E_k + (-2 E_k) = -E_k}}, which is negative because the satellite is gravitationally bound.",
      },
      {
        id: "d1-fields-motion-m1-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Inverse-square altitude vs centre-to-centre distance",
        question:
          "A spherical planet has radius {{R}} and surface gravitational field strength {{g_0}}. At what altitude {{h}} above the planet's surface does the gravitational field strength fall to {{g_0 / 9}}?",
        options: ["{{h = 9 R}}", "{{h = 8 R}}", "{{h = 3 R}}", "{{h = 2 R}}"],
        answerIndex: 3,
        hints: [
          "Set {{g = G M / r^2 = g_0 / 9}} to find the required centre-to-centre distance {{r}}.",
          "Remember that altitude {{h}} is measured above the surface, so {{h = r - R}}.",
        ],
        explanation:
          "Since {{g ∝ 1 / r^2}}, reducing {{g}} by a factor of {{9}} requires {{r = sqrt(9) R = 3 R}} from the planet's centre. Subtracting the planet's radius gives altitude {{h = 3 R - R = 2 R}}. Choosing {{h = 3 R}} forgets to subtract {{R}}, while choosing {{h = 8 R}} or {{9 R}} forgets to take the square root.",
      },
      {
        id: "d1-fields-motion-m1-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "electric-magnetic-fields",
        strategy: "Charge quantization check",
        question:
          "Given the elementary charge {{e = 1.60 * 10^(-19)}} C, which net electric charge could **not** be measured on an isolated oil droplet in a Millikan apparatus?",
        options: [
          "{{2.40 * 10^(-19)}} C",
          "{{3.20 * 10^(-19)}} C",
          "{{4.80 * 10^(-19)}} C",
          "{{8.00 * 10^(-19)}} C",
        ],
        answerIndex: 0,
        hints: [
          "Charge on any isolated body is quantized as {{q = n e}}, where {{n}} must be an integer.",
          "Divide each value by {{1.60 * 10^(-19)}} C to see which quotient is not a whole number.",
        ],
        explanation:
          "Dividing by {{1.60 * 10^(-19)}} C gives {{1.5}}, {{2}}, {{3}}, and {{5}} respectively. Because electric charge can only exist in integer multiples of {{e}}, {{2.40 * 10^(-19)}} C ({{1.5 e}}) is impossible. Students sometimes accept {{2.40 * 10^(-19)}} C by confusing {{e}} with {{0.80 * 10^(-19)}} C.",
      },
      {
        id: "d1-fields-motion-m1-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Angle dependence of magnetic Lorentz force",
        question:
          "A proton is fired into a uniform magnetic field travelling directly **antiparallel** ({{180°}}) to the magnetic field lines. How does the proton move inside the field?",
        options: [
          "It slows uniformly in a straight line until it stops",
          "It curves immediately into a tight circular loop",
          "It continues in a straight line at constant velocity",
          "It accelerates steadily opposite to the field lines",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate the magnetic force magnitude using {{F = q v B sin θ}}.",
          "What is the value of {{sin 180°}}?",
        ],
        explanation:
          "Since {{F = q v B sin 180° = 0}}, the proton experiences zero magnetic force and continues in a straight line at constant velocity (Newton's first law). A common misconception is that moving opposite to magnetic field lines creates a braking or reversing force, confusing magnetic fields with electric fields.",
      },
      {
        id: "d1-fields-motion-m1-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Area under field–distance graph",
        question:
          "A graph of gravitational field strength {{g}} is plotted on the vertical axis against radial distance {{r}} outside a spherical planet. What physical quantity is represented by the area under the curve between {{r_1}} and {{r_2}}?",
        options: [
          "The gravitational force acting on a satellite between {{r_1}} and {{r_2}}",
          "The change in gravitational potential energy of any orbiting body",
          "The circular orbital speed gained between {{r_1}} and {{r_2}}",
          "The magnitude of the change in gravitational potential between {{r_1}} and {{r_2}}",
        ],
        answerIndex: 3,
        hints: [
          "Invert the potential-gradient relation {{g = -ΔV_g / Δr}}.",
          "Check the units of the area: {{(N kg^(-1)) * m = J kg^(-1)}}.",
        ],
        explanation:
          "Since {{g = -ΔV_g / Δr}}, summing {{g Δr}} (the area under the {{g}}–{{r}} graph) yields {{|ΔV_g|}}, the magnitude of the change in gravitational potential (work per unit mass, in J kg⁻¹). Students often pick change in gravitational potential energy, forgetting that potential energy requires multiplying by the mass {{m}}.",
      },
      {
        id: "d1-fields-motion-m1-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "electric-magnetic-fields",
        strategy: "Closed-loop topology of magnetic fields",
        question:
          "Which statement correctly describes the direction and topology of magnetic field lines associated with a permanent bar magnet?",
        options: [
          "They start at the North pole and terminate permanently at the South pole",
          "They run North to South outside the magnet and South to North inside it",
          "They run North to South both outside the magnet and through its interior",
          "They run South to North outside the magnet and terminate at the North pole",
        ],
        answerIndex: 1,
        hints: [
          "Remember that isolated magnetic monopoles have never been observed.",
          "If magnetic field lines form unbroken closed loops, which way must they return inside the steel bar?",
        ],
        explanation:
          "Because magnetic monopoles do not exist, magnetic field lines always form continuous **closed loops**: pointing from North to South outside the magnet and returning from South to North through the magnet's interior. Assuming lines terminate on poles or run N → S everywhere inside is a common false analogy with electric dipoles.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: Motion in EM Fields, Orbits & Potentials (15 MCQs)
  // answerIndex spread: 0→3, 1→4, 2→4, 3→4
  // ===========================================================================
  {
    id: "d1-fields-motion-m2",
    title: "Paper 1A · Motion in EM Fields, Orbits & Potentials",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-m2-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Velocity selector balance",
        question:
          "A crossed-field velocity selector has a uniform electric field of {{2.4 * 10^4}} V m⁻¹ perpendicular to a uniform magnetic field of {{0.080}} T. What speed must ions have to pass straight through undeflected?",
        options: [
          "{{1.9 * 10^3}} m s⁻¹",
          "{{3.0 * 10^5}} m s⁻¹",
          "{{3.3 * 10^(-6)}} m s⁻¹",
          "{{1.9 * 10^5}} m s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "For zero deflection, electric force equals magnetic force: {{q E = q v B}}.",
          "Solve for {{v = E / B}}.",
        ],
        explanation:
          "Setting {{q E = q v B}} gives {{v = E / B = (2.4 * 10^4) / 0.080 = 3.0 * 10^5}} m s⁻¹. Multiplying {{E}} and {{B}} instead of dividing yields the {{1.9 * 10^3}} m s⁻¹ distractor.",
      },
      {
        id: "d1-fields-motion-m2-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Competing forces in crossed fields",
        question:
          "In a velocity selector, the upper plate is positive (so {{E}} points downwards) and the uniform magnetic field {{B}} points into the page. A positive ion enters from the left moving horizontally to the right with speed {{v > E / B}}. How does the ion deflect?",
        options: [
          "It passes straight through because charge cancels out",
          "It curves downwards towards the negative bottom plate",
          "It curves out of the page towards the observer",
          "It curves upwards towards the positive top plate",
        ],
        answerIndex: 3,
        hints: [
          "Find the direction of {{F_e = q E}} and {{F_B = q v B}} on a positive ion moving to the right.",
          "Since {{v > E / B}}, compare {{q v B}} against {{q E}}.",
        ],
        explanation:
          "For a positive ion moving right, {{F_e = q E}} acts downwards while {{F_B = q v B}} acts upwards (Fleming's left-hand rule). Because {{v > E / B}}, {{q v B > q E}}, so the net force is upwards towards the positive top plate.",
      },
      {
        id: "d1-fields-motion-m2-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Cyclotron radius ratio",
        question:
          "A proton (mass {{m}}, charge {{+e}}) and an alpha particle (mass {{4 m}}, charge {{+2 e}}) enter the same uniform magnetic field perpendicular to the field lines with the **same speed** {{v}}. What is the ratio {{r_α / r_p}} of their circular path radii?",
        options: ["{{2}}", "{{4}}", "{{1}}", "{{0.5}}"],
        answerIndex: 0,
        hints: [
          "Use the circular cyclotron radius formula {{r = m v / (q B)}}.",
          "Since {{v}} and {{B}} are identical, {{r ∝ m / q}}.",
        ],
        explanation:
          "From {{r = m v / (q B)}}, with identical {{v}} and {{B}} we have {{r ∝ m / q}}. Thus {{r_α / r_p = (4 m / 2 e) / (m / e) = 4 / 2 = 2}}. Forgetting that the alpha particle has double the charge gives {{4}}.",
      },
      {
        id: "d1-fields-motion-m2-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Mass in terms of uniform density",
        question:
          "Two spherical planets X and Y have the **same uniform density** {{ρ}}, but Planet Y has twice the radius of Planet X ({{R_Y = 2 R_X}}). What is the ratio of their surface gravitational field strengths {{g_Y / g_X}}?",
        options: ["{{0.25}}", "{{0.5}}", "{{2}}", "{{8}}"],
        answerIndex: 2,
        hints: [
          "Express planet mass using density and volume: {{M = (4/3) pi R^3 ρ}}.",
          "Substitute {{M}} into {{g = G M / R^2}} to see how {{g}} depends on {{R}}.",
        ],
        explanation:
          "Substituting {{M = (4/3) pi R^3 ρ}} into {{g = G M / R^2}} gives {{g = (4/3) pi G ρ R ∝ R}}. Doubling the radius at fixed density increases mass by {{8}} and {{R^2}} by {{4}}, so {{g_Y / g_X = 8 / 4 = 2}}.",
      },
      {
        id: "d1-fields-motion-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Potential gradient & contour spacing",
        question:
          "Equipotential surfaces are drawn around an isolated positive point charge for equal potential steps of {{ΔV = 10}} V. As radial distance {{r}} from the charge increases, what happens to the spacing between adjacent equipotential surfaces?",
        options: [
          "The spacing stays constant because {{ΔV}} is identical",
          "The spacing decreases because the field gets weaker",
          "The spacing stays constant along radial directions only",
          "The spacing increases because the field gets weaker",
        ],
        answerIndex: 3,
        hints: [
          "Relate electric field magnitude to potential gradient: {{E = |ΔV / Δr|}}.",
          "If {{ΔV}} is fixed and {{E}} decreases with {{r}}, how must {{Δr}} change?",
        ],
        explanation:
          "From {{|E| = |ΔV / Δr|}}, rearrange to {{Δr = |ΔV| / |E|}}. As distance {{r}} increases, {{E = k Q / r^2}} becomes weaker, so the spacing {{Δr}} between equal-{{ΔV}} equipotentials increases.",
      },
      {
        id: "d1-fields-motion-m2-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "electric-magnetic-fields",
        strategy: "Charge conservation on contact",
        question:
          "Two identical small conducting spheres carry charges {{+6.0}} μC and {{-2.0}} μC and attract each other with force {{F}} at separation {{r}}. The spheres are touched together and returned to separation {{r}}. What is the new electrostatic force between them?",
        options: [
          "{{F / 3}}, attractive",
          "{{F / 3}}, repulsive",
          "{{F / 4}}, repulsive",
          "{{2 F / 3}}, attractive",
        ],
        answerIndex: 1,
        hints: [
          "By conservation of charge, total charge before touching equals total charge after touching.",
          "Identical spheres split the net charge equally — compare the new product {{q_1' q_2'}} with the original {{|q_1 q_2|}}.",
        ],
        explanation:
          "Total charge is {{+6.0 - 2.0 = +4.0}} μC, which splits equally to {{+2.0}} μC on each sphere (so they now **repel**). Original {{|q_1 q_2| = 12}} μC²; new {{q_1' q_2' = 4}} μC², giving {{4/12 = 1/3}} of the original magnitude: {{F / 3}}, repulsive.",
      },
      {
        id: "d1-fields-motion-m2-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Magnetic levitation equilibrium",
        question:
          "A straight horizontal wire of mass {{0.040}} kg and length {{0.50}} m lies perpendicular to a horizontal uniform magnetic field of {{0.20}} T. Taking {{g = 9.81}} m s⁻², what minimum current is required to support the wire against gravity?",
        options: ["{{0.39}} A", "{{1.96}} A", "{{3.92}} A", "{{7.85}} A"],
        answerIndex: 2,
        hints: [
          "For the wire to float horizontally, upward magnetic force {{B I L}} must equal downward weight {{m g}}.",
          "Rearrange for {{I = m g / (B L)}}.",
        ],
        explanation:
          "Equating {{B I L = m g}} gives {{I = (0.040 * 9.81) / (0.20 * 0.50) = 0.3924 / 0.10 = 3.92}} A. Forgetting to divide {{m g}} by {{B L}} gives the {{0.39}} A distractor, while omitting {{L = 0.50}} m gives {{1.96}} A.",
      },
      {
        id: "d1-fields-motion-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Work & potential difference W = qΔV",
        question:
          "A proton (charge {{+e}}) is released from rest on an equipotential surface at {{+500}} V and accelerates to an equipotential surface at {{+200}} V. What are its change in electric potential energy {{ΔE_p}} and its gain in kinetic energy {{ΔE_k}}?",
        options: [
          "{{ΔE_p = -300}} eV and {{ΔE_k = +300}} eV",
          "{{ΔE_p = +300}} eV and {{ΔE_k = -300}} eV",
          "{{ΔE_p = -700}} eV and {{ΔE_k = +700}} eV",
          "{{ΔE_p = -300}} eV and {{ΔE_k = +200}} eV",
        ],
        answerIndex: 0,
        hints: [
          "Compute {{ΔV = V_final - V_initial = 200 - 500}}.",
          "Use {{ΔE_p = q ΔV}} and conservation of energy {{ΔE_k + ΔE_p = 0}}.",
        ],
        explanation:
          "Moving from {{+500}} V to {{+200}} V gives {{ΔV = -300}} V. For a proton of charge {{+e}}, {{ΔE_p = +e(-300" + ' "V"' + ") = -300}} eV, so by energy conservation it gains {{ΔE_k = +300}} eV.",
      },
      {
        id: "d1-fields-motion-m2-q09",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "gravitational-fields-orbits",
        strategy: "Free fall in orbit",
        question:
          "Which statement best explains why astronauts inside an orbiting space station experience apparent weightlessness?",
        options: [
          "Earth's gravitational field drops to zero above the atmosphere",
          "Centrifugal force balances Earth's inward gravitational attraction",
          "The space station's metal hull shields astronauts from gravity",
          "Both the astronauts and the station are in continuous free fall",
        ],
        answerIndex: 3,
        hints: [
          "Calculate whether {{g = G M / r^2}} is anywhere near zero at {{400}} km altitude.",
          "Think about the normal contact force between an astronaut's feet and the cabin floor when both accelerate at {{g}}.",
        ],
        explanation:
          "Gravity at low Earth orbit is still ~89% of surface gravity. Astronauts feel weightless because both they and the station accelerate towards Earth at the exact same rate {{g}} (continuous free fall), so the normal contact force is zero.",
      },
      {
        id: "d1-fields-motion-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Orbital decay energy paradox",
        question:
          "A satellite in low circular Earth orbit gradually loses mechanical energy due to slight atmospheric drag, spiralling slowly into a lower circular orbit. How do its kinetic energy {{E_k}} and gravitational potential energy {{E_p}} change?",
        options: [
          "{{E_k}} decreases and {{E_p}} decreases",
          "{{E_k}} increases and {{E_p}} decreases",
          "{{E_k}} decreases and {{E_p}} increases",
          "{{E_k}} remains constant and {{E_p}} decreases",
        ],
        answerIndex: 1,
        hints: [
          "Recall {{E_T = -G M m / (2 r)}}: losing total energy makes {{E_T}} more negative, so what happens to {{r}}?",
          "Now inspect {{E_k = +G M m / (2 r)}} and {{E_p = -G M m / r}} as {{r}} decreases.",
        ],
        explanation:
          "As drag removes total energy, {{E_T = -G M m / (2 r)}} becomes more negative, meaning the radius {{r}} shrinks. At a smaller {{r}}, {{E_p = -G M m / r}} decreases (becomes more negative), while {{E_k = +G M m / (2 r)}} actually **increases**!",
      },
      {
        id: "d1-fields-motion-m2-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Square-root zero-field shortcut",
        question:
          "Two point charges {{+Q}} and {{+9 Q}} are fixed a distance {{d}} apart. At what distance from {{+Q}} along the line joining them is the net electric field equal to zero?",
        options: ["{{d / 10}}", "{{d / 9}}", "{{d / 4}}", "{{d / 3}}"],
        answerIndex: 2,
        hints: [
          "Between two positive charges, their fields oppose and cancel when {{k Q / x^2 = k(9 Q) / (d - x)^2}}.",
          "Take the square root of both sides rather than expanding the quadratic.",
        ],
        explanation:
          "Equating {{Q / x^2 = 9 Q / (d - x)^2}} and taking the positive square root gives {{1 / x = 3 / (d - x)}}, so {{d - x = 3 x}}, hence {{4 x = d}} and {{x = d / 4}}. Forgetting the square root gives the {{d / 10}} distractor.",
      },
      {
        id: "d1-fields-motion-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "State",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Graph interpretation g = −ΔV/Δr",
        question:
          "A graph is plotted showing gravitational potential {{V_g}} on the vertical axis against radial distance {{r}} on the horizontal axis outside a spherical planet. How can the magnitude of the gravitational field strength {{g}} at radius {{r_0}} be determined from this graph?",
        options: [
          "From the area under the curve between {{R}} and {{r_0}}",
          "From the product {{V_g * r_0}} evaluated directly at {{r_0}}",
          "From the inverse of the vertical intercept on the {{V_g}} axis",
          "From the gradient of the tangent to the curve at {{r_0}}",
        ],
        answerIndex: 3,
        hints: [
          "Recall the differential/gradient link between gravitational field strength and gravitational potential.",
          "Look at {{g = -ΔV_g / Δr}}: what graphical feature is {{ΔV_g / Δr}}?",
        ],
        explanation:
          "Since {{g = -ΔV_g / Δr}}, the magnitude of the gravitational field strength at {{r_0}} equals the **gradient of the tangent** to the {{V_g}}–{{r}} graph at {{r_0}}. Area under a {{g}}–{{r}} graph gives {{ΔV_g}}, not the reverse.",
      },
      {
        id: "d1-fields-motion-m2-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Cyclotron period invariance",
        question:
          "An ion of mass {{m}} and charge {{q}} moves perpendicular to a uniform magnetic field {{B}} in a circle of radius {{r}} and period {{T}}. If the ion's speed is doubled in the same magnetic field, what are its new circular radius and period?",
        options: [
          "Radius {{2 r}} and period {{T}}",
          "Radius {{2 r}} and period {{2 T}}",
          "Radius {{4 r}} and period {{2 T}}",
          "Radius {{2 r}} and period {{0.5 T}}",
        ],
        answerIndex: 0,
        hints: [
          "Inspect the dependence on {{v}} in {{r = m v / (q B)}}.",
          "Substitute {{r}} into {{T = 2 pi r / v}} and see if {{v}} survives.",
        ],
        explanation:
          "Since {{r = m v / (qB)}} is proportional to {{v}}, doubling {{v}} doubles the radius to {{2 r}}. However, {{T = 2 pi r / v = 2 pi m / (qB)}} does not depend on {{v}}, so the orbital period remains {{T}}.",
      },
      {
        id: "d1-fields-motion-m2-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "electric-magnetic-fields",
        strategy: "Greatest common divisor in Millikan data",
        question:
          "In a Millikan oil-drop experiment, four droplets are found to carry charges {{4.8 * 10^(-19)}} C, {{6.4 * 10^(-19)}} C, {{9.6 * 10^(-19)}} C and {{1.12 * 10^(-18)}} C. Which conclusion is best supported by this dataset?",
        options: [
          "The elementary charge must equal {{4.8 * 10^(-19)}} C",
          "Charge is quantized in integer multiples of {{1.6 * 10^(-19)}} C",
          "Charge is continuously distributed above {{4.8 * 10^(-19)}} C",
          "The elementary charge must equal {{3.2 * 10^(-19)}} C",
        ],
        answerIndex: 1,
        hints: [
          "Write all four charges in units of {{10^(-19)}} C: {{4.8, 6.4, 9.6, 11.2}}.",
          "Find the largest common step (greatest common divisor) that divides all four values cleanly.",
        ],
        explanation:
          "In units of {{10^(-19)}} C, the charges are {{4.8 = 3(1.6)}}, {{6.4 = 4(1.6)}}, {{9.6 = 6(1.6)}} and {{11.2 = 7(1.6)}}. Their greatest common factor is {{1.6 * 10^(-19)}} C (note {{3.2 * 10^(-19)}} C does not divide {{4.8}} or {{11.2}}).",
      },
      {
        id: "d1-fields-motion-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Conservation of mechanical energy",
        question:
          "What is the minimum mechanical energy required to launch a satellite of mass {{m}} from rest on the surface of a non-rotating planet (mass {{M}}, radius {{R}}) into a circular orbit of radius {{2 R}}?",
        options: [
          "{{(G M m) / (4 R)}}",
          "{{(G M m) / (2 R)}}",
          "{{(3 G M m) / (4 R)}}",
          "{{(G M m) / R}}",
        ],
        answerIndex: 2,
        hints: [
          "Write the initial total energy at rest on the surface: {{E_i = -G M m / R}}.",
          "Write the final total energy in a circular orbit of radius {{r = 2 R}}: {{E_f = -G M m / (2 r)}}.",
          "Subtract {{ΔE = E_f - E_i}}.",
        ],
        explanation:
          "Initial energy at rest on the surface is {{E_i = -G M m / R}}. Final total energy in circular orbit at {{r = 2 R}} is {{E_f = -G M m / (2 * 2 R) = -G M m / (4 R)}}. Required energy is {{E_f - E_i = -G M m / (4 R) - (-G M m / R) = 3 G M m / (4 R)}}. Choosing {{G M m / (2 R)}} accounts only for the change in potential energy and omits the orbital kinetic energy.",
      },
      {
        id: "d1-fields-motion-m2-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Predict",
        guideRef: "electric-magnetic-fields",
        strategy: "Uniform field between parallel plates",
        question:
          "A tiny sphere carrying charge {{+q}} sits between two large parallel plates separated by {{d}} with constant potential difference {{V}}. As the sphere is moved from distance {{d / 4}} to distance {{3 d / 4}} from the positive plate, how does the magnitude of the electric force on it change?",
        options: [
          "It remains constant throughout the interior region",
          "It decreases to one-ninth of its initial magnitude",
          "It decreases to one-third of its initial magnitude",
          "It triples as it nears the negatively charged plate",
        ],
        answerIndex: 0,
        hints: [
          "Does the parallel-plate formula {{E = V / d}} depend on the charge's position {{x}} between the plates?",
          "Recall what parallel, equally spaced field lines tell you about field strength.",
        ],
        explanation:
          "Between large parallel plates, the electric field {{E = V / d}} is uniform everywhere inside (ignoring slight edge fringing), so {{F = q E = q V / d}} is completely constant regardless of position. Students frequently misapply the inverse-square law {{1 / r^2}} from point charges and pick one-ninth.",
      },
      {
        id: "d1-fields-motion-m2-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Inverse Kepler's Third Law ratio",
        question:
          "Exoplanet X and Exoplanet Y orbit the same star in circular orbits. Exoplanet Y has an orbital period {{27}} times longer than Exoplanet X ({{T_Y = 27 T_X}}). What is the ratio of their orbital radii {{r_Y / r_X}}?",
        options: ["{{3}}", "{{6}}", "{{81}}", "{{9}}"],
        answerIndex: 3,
        hints: [
          "Apply Kepler's Third Law: {{(r_Y / r_X)^3 = (T_Y / T_X)^2}}.",
          "Take the cube root of {{27}} first to get {{3}}, then square the result.",
        ],
        explanation:
          "From Kepler's Third Law, {{(r_Y / r_X)^3 = 27^2 = (3^3)^2 = 3^6}}, so taking the cube root gives {{r_Y / r_X = 3^2 = 9}}. Taking only the cube root without squaring gives the tempting distractor {{3}}, whereas confusing the powers leads to {{81}}.",
      },
      {
        id: "d1-fields-motion-m2-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Velocity selector sign invariance",
        question:
          "Singly charged positive ions travel horizontally to the right at speed {{v = E / B}} and pass undeflected through a crossed-field velocity selector. An **electron** enters the exact same selector moving horizontally to the right at the same speed {{v = E / B}}. How does the electron move?",
        options: [
          "It deflects sharply towards the positively charged plate",
          "It passes straight through the selector completely undeflected",
          "It deflects sharply towards the negatively charged plate",
          "It spirals backwards out of the entrance slit immediately",
        ],
        answerIndex: 1,
        hints: [
          "When you reverse the sign of charge {{q}}, what happens to the direction of the electric force {{F_e = q E}}?",
          "What simultaneously happens to the direction of the magnetic force {{F_B = q v B}}?",
        ],
        explanation:
          "Reversing the sign of {{q}} reverses **both** the electric force {{q E}} and the magnetic force {{q v B}} simultaneously, while their magnitudes remain equal ({{e E = e v B}}) at {{v = E / B}}. Thus the net force is still zero and the electron passes straight through undeflected. Assuming only the electric force flips leads to the deflection distractors.",
      },
      {
        id: "d1-fields-motion-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Gravitational potential well increments",
        question:
          "A probe of mass {{m}} is lifted slowly from rest on the surface of a planet (radius {{R}}) to radius {{2 R}}, requiring minimum work {{W_1}}. It is then lifted slowly from radius {{2 R}} all the way to infinity, requiring minimum work {{W_2}}. What is the ratio {{W_1 / W_2}}?",
        options: ["{{1 : 1}}", "{{1 : 2}}", "{{2 : 1}}", "{{1 : 4}}"],
        answerIndex: 0,
        hints: [
          "Use {{W = m ΔV_g = -G M m (1 / r_f - 1 / r_i)}} for each stage separately.",
          "Compare {{1 / R - 1 / (2 R)}} with {{1 / (2 R) - 0}}.",
        ],
        explanation:
          "For stage 1 ({{R → 2 R}}), {{W_1 = G M m (1 / R - 1 / (2 R)) = G M m / (2 R)}}. For stage 2 ({{2 R → ∞}}), {{W_2 = G M m (1 / (2 R) - 0) = G M m / (2 R)}}. Hence {{W_1 / W_2 = 1 : 1}}! Students often expect lifting to infinity to require far more work than lifting by one radius, overlooking how rapidly {{1 / r^2}} gravity weakens.",
      },
      {
        id: "d1-fields-motion-m2-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "SI base unit derivation",
        question:
          "Using the magnetic force law {{F = B I L}}, which combination of SI base units is equivalent to {{1}} tesla (T)?",
        options: [
          "kg m s⁻² A⁻¹",
          "kg m² s⁻² A⁻¹",
          "kg s⁻² A⁻¹",
          "kg m⁻¹ s⁻² A",
        ],
        answerIndex: 2,
        hints: [
          "Rearrange {{F = B I L}} to express {{B}} in terms of N, A, and m.",
          "Substitute {{1}} N = {{1}} kg m s⁻² and cancel metres cleanly.",
        ],
        explanation:
          "From {{B = F / (I L)}}, the unit is N A⁻¹ m⁻¹ = (kg m s⁻²) A⁻¹ m⁻¹ = kg s⁻² A⁻¹, as the metres cancel completely. Forgetting to divide by length {{L}} leaves the spurious metre in kg m s⁻² A⁻¹.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: Mixed SL & HL Synthesis (15 MCQs)
  // answerIndex spread: 0→4, 1→3, 2→4, 3→4
  // ===========================================================================
  {
    id: "d1-fields-motion-m3",
    title: "Paper 1A · Mixed SL & HL Synthesis",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-m3-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "gravitational-fields-orbits",
        strategy: "Geostationary orbit criteria",
        question:
          "Which condition is **not** required for a satellite to remain in a geostationary orbit above Earth?",
        options: [
          "Orbits directly in the plane of Earth's equator",
          "Has an orbital period equal to 24 hours",
          "Has a specific satellite mass fixed by Earth's radius",
          "Travels west-to-east in Earth's direction of spin",
        ],
        answerIndex: 2,
        hints: [
          "Check Kepler's Third Law {{T^2 = (4 pi^2 / (G M)) r^3}}: does satellite mass {{m}} appear anywhere?",
          "Recall the three geometric/kinematic conditions for remaining fixed above one point on Earth.",
        ],
        explanation:
          "Geostationary satellites must orbit directly over the equator, west-to-east, with period {{24}} h (which fixes orbital radius {{r}}). Satellite mass {{m}} cancels from {{G M m / r^2 = m v^2 / r}}, so satellites of any mass can share the geostationary ring.",
      },
      {
        id: "d1-fields-motion-m3-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "motion-em-fields",
        strategy: "Electrostatic acceleration into B-field",
        question:
          "Protons are accelerated from rest through a potential difference {{V}} and then enter a uniform magnetic field {{B}} perpendicularly, moving in a circular path of radius {{r}}. How does {{r}} depend on the accelerating voltage {{V}}?",
        options: ["{{r ∝ sqrt(V)}}", "{{r ∝ V}}", "{{r ∝ V^2}}", "{{r ∝ 1 / sqrt(V)}}"],
        answerIndex: 0,
        hints: [
          "Use energy conservation {{(1/2) m v^2 = q V}} to relate speed {{v}} to {{V}}.",
          "Substitute {{v}} into the cyclotron radius {{r = m v / (q B)}}.",
        ],
        explanation:
          "From {{(1/2) m v^2 = q V}}, speed scales as {{v = sqrt(2 q V / m)}} (so {{v ∝ sqrt(V)}}). Since {{r = m v / (qB)}} is proportional to {{v}}, the circular radius scales as {{r ∝ sqrt(V)}}.",
      },
      {
        id: "d1-fields-motion-m3-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Proportional scaling",
        question:
          "Two long parallel wires separated by distance {{r}} each carry current {{I}} in the same direction, exerting force per unit length {{f}} on each other. If both currents are doubled to {{2 I}} and the separation is halved to {{r / 2}}, what is the new force per unit length?",
        options: ["{{2 f}}", "{{4 f}}", "{{6 f}}", "{{8 f}}"],
        answerIndex: 3,
        hints: [
          "Write the formula for force per unit length between parallel currents: {{F / L = μ_0 I_1 I_2 / (2 pi r)}}.",
          "Multiply the scaling factors from {{I_1}}, {{I_2}}, and {{1 / r}}.",
        ],
        explanation:
          "Since {{F / L ∝ I_1 I_2 / r}}, doubling both currents gives {{2 * 2 = 4}} in the numerator and halving {{r}} divides by {{1/2}} (multiplying by {{2}}), yielding {{4 * 2 = 8 f}}.",
      },
      {
        id: "d1-fields-motion-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Escape velocity scaling",
        question:
          "Planet A and Planet B have the same radius {{R}}, but Planet B has four times the mass of Planet A ({{M_B = 4 M_A}}). What is the ratio of their surface escape velocities {{v_esc,B / v_esc,A}}?",
        options: ["{{sqrt(2)}}", "{{2}}", "{{4}}", "{{8}}"],
        answerIndex: 1,
        hints: [
          "Recall {{v_esc = sqrt(2 G M / R)}}.",
          "With {{R}} constant, {{v_esc ∝ sqrt(M)}}.",
        ],
        explanation:
          "From {{v_esc = sqrt(2 G M / R)}}, holding {{R}} fixed gives {{v_esc ∝ sqrt(M)}}. Since {{M_B = 4 M_A}}, the escape speed ratio is {{sqrt(4) = 2}}. Forgetting the square root yields {{4}}.",
      },
      {
        id: "d1-fields-motion-m3-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "electric-magnetic-fields",
        strategy: "Projectile analogy in uniform E-field",
        question:
          "An electron enters horizontally midway between two long horizontal parallel plates where a uniform electric field {{E}} points vertically **downwards**. How do the electron's path and speed behave inside the plates?",
        options: [
          "It curves upwards along a parabolic path and speeds up",
          "It curves downwards along a parabolic path and speeds up",
          "It curves upwards along a circular arc at constant speed",
          "It curves downwards along a circular arc at constant speed",
        ],
        answerIndex: 0,
        hints: [
          "Remember that a negative charge experiences an electric force **opposite** to the direction of {{E}}.",
          "A constant unidirectional force acting perpendicular to initial horizontal velocity produces what shape (just like gravity on a projectile)?",
        ],
        explanation:
          "Because the electron is negative and {{E}} points downwards, it experiences a constant **upward** electric force {{e E}}. Like a projectile under uniform gravity, it follows a **parabola** curving upwards, and its speed increases as work is done by the electric field.",
      },
      {
        id: "d1-fields-motion-m3-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Magnetic force on angled conductor",
        question:
          "A straight wire of length {{0.40}} m carries a current of {{5.0}} A at an angle of {{30°}} to a uniform magnetic field of {{0.60}} T. What is the magnitude of the magnetic force on the wire?",
        options: ["{{0.30}} N", "{{1.04}} N", "{{0.60}} N", "{{1.20}} N"],
        answerIndex: 2,
        hints: [
          "Use {{F = B I L sin θ}} where {{θ}} is the angle between the current and the magnetic field.",
          "Remember {{sin 30° = 0.50}} (not {{cos 30° = 0.866}}).",
        ],
        explanation:
          "Substituting into {{F = B I L sin θ}} gives {{F = 0.60 * 5.0 * 0.40 * sin 30° = 1.20 * 0.50 = 0.60}} N. Using {{cos 30°}} yields {{1.04}} N, and omitting {{sin 30°}} yields {{1.20}} N.",
      },
      {
        id: "d1-fields-motion-m3-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Field from negative potential gradient",
        question:
          "In a uniform electric field along the x-axis, the electric potential decreases linearly from {{+60}} V at {{x = 0.020}} m to {{+20}} V at {{x = 0.060}} m. What are the magnitude and direction of the electric field?",
        options: [
          "{{500}} V m⁻¹ in the {{-x}} direction",
          "{{500}} V m⁻¹ in the {{+x}} direction",
          "{{1000}} V m⁻¹ in the {{-x}} direction",
          "{{1000}} V m⁻¹ in the {{+x}} direction",
        ],
        answerIndex: 3,
        hints: [
          "Use {{E = -ΔV_e / Δx}} with {{ΔV_e = 20 - 60}} V and {{Δx = 0.060 - 0.020}} m.",
          "Electric field lines always point from **higher** potential towards **lower** potential.",
        ],
        explanation:
          "{{E = -ΔV_e / Δx = -(20 - 60) / (0.060 - 0.020) = +40 / 0.040 = +1000}} V m⁻¹. The positive sign confirms {{E}} points in the {{+x}} direction (from {{+60}} V downhill to {{+20}} V).",
      },
      {
        id: "d1-fields-motion-m3-q08",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Derive",
        guideRef: "gravitational-fields-orbits",
        strategy: "Binary star orbit geometry",
        question:
          "Two identical stars, each of mass {{M}}, orbit their common centre of mass in the same circular path of radius {{R}} (remaining diametrically opposite each other at all times). What is the orbital speed {{v}} of each star?",
        options: [
          "{{sqrt((G M) / R)}}",
          "{{sqrt((G M) / (2 R))}}",
          "{{sqrt((G M) / (4 R))}}",
          "{{sqrt((2 G M) / R)}}",
        ],
        answerIndex: 2,
        hints: [
          "Carefully distinguish between the **orbital radius** {{R}} and the **separation** {{2 R}} between the two stars!",
          "Equate gravitational attraction {{G M^2 / (2 R)^2}} to centripetal force {{M v^2 / R}}.",
        ],
        explanation:
          "The stars are separated by diameter {{2 R}}, so the gravitational pull is {{G M^2 / (2 R)^2 = G M^2 / (4 R^2)}}. Equating this to centripetal force {{M v^2 / R}} gives {{v^2 = G M / (4 R)}}, hence {{v = sqrt(G M / (4 R))}}. Using {{R}} instead of {{2 R}} in Newton's law gives the tempting {{sqrt(G M / R)}} trap.",
      },
      {
        id: "d1-fields-motion-m3-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Scalar addition vs vector cancellation",
        question:
          "Two identical positive point charges {{+q}} are fixed at {{x = -d}} and {{x = +d}}. Which combination correctly describes the electric field magnitude {{E}} and electric potential {{V_e}} at the origin {{x = 0}}?",
        options: [
          "{{E = 0}} and {{V_e > 0}}",
          "{{E = 0}} and {{V_e = 0}}",
          "{{E ≠ 0}} and {{V_e = 0}}",
          "{{E ≠ 0}} and {{V_e > 0}}",
        ],
        answerIndex: 0,
        hints: [
          "Check the directions of the two electric field arrows at the midpoint between two identical positive charges.",
          "Add the two scalar potentials {{V_e = k q / d + k q / d}}.",
        ],
        explanation:
          "At the midpoint between two identical positive charges, the two electric field vectors are equal and opposite so {{E = 0}}. However, electric potential is a positive scalar from both charges, so {{V_e = 2 k q / d > 0}}.",
      },
      {
        id: "d1-fields-motion-m3-q10",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "motion-em-fields",
        strategy: "Resolving velocity relative to B",
        question:
          "An electron enters a uniform magnetic field at an angle of {{30°}} to the magnetic field lines. What is the shape of its subsequent path inside the uniform field?",
        options: [
          "A straight line at constant velocity parallel to the field",
          "A flat circular loop lying perpendicular to the field lines",
          "A parabolic curve accelerating steadily along the field",
          "A helical path at constant speed spiralling along the field",
        ],
        answerIndex: 3,
        hints: [
          "Resolve velocity into {{v_∥ = v cos 30°}} (along {{B}}) and {{v_⊥ = v sin 30°}} (perpendicular to {{B}}).",
          "Combine constant linear drift along {{B}} with uniform circular motion perpendicular to {{B}}.",
        ],
        explanation:
          "The parallel component {{v cos 30°}} experiences zero magnetic force and drifts steadily along {{B}}, while the perpendicular component {{v sin 30°}} undergoes uniform circular motion. Together they trace a **helix** at constant speed.",
      },
      {
        id: "d1-fields-motion-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Zero work along equipotential",
        question:
          "A point charge of {{+2.0}} μC is moved along a semicircular path of constant radius {{0.10}} m around a fixed point charge of {{+5.0}} μC. How much net work is done on the {{+2.0}} μC charge by the external agent?",
        options: ["{{-0.90}} J", "{{0}} J", "{{+0.90}} J", "{{+1.80}} J"],
        answerIndex: 1,
        hints: [
          "What is true about the electric potential {{V_e = k Q / r}} at every point on a circle of constant radius {{r}}?",
          "Apply {{W = q ΔV_e}}.",
        ],
        explanation:
          "Every point at constant radius {{0.10}} m from the central point charge lies on the same **equipotential surface** ({{ΔV_e = 0}}). Therefore the net work done is {{W = q ΔV_e = 0}} J.",
      },
      {
        id: "d1-fields-motion-m3-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "electric-magnetic-fields",
        strategy: "Permittivity of a medium",
        question:
          "Two point charges in vacuum repel each other with force {{F}}. They are then immersed at the same separation inside an insulating oil whose permittivity is {{ε = 2.5 ε_0}}. What is the new electrostatic force between the charges?",
        options: ["{{0.40 F}}", "{{0.63 F}}", "{{1.58 F}}", "{{2.50 F}}"],
        answerIndex: 0,
        hints: [
          "Inspect Coulomb's law written with permittivity: {{F = q_1 q_2 / (4 pi ε r^2)}}.",
          "How does multiplying {{ε}} by {{2.5}} change {{F}}?",
        ],
        explanation:
          "Because {{F = q_1 q_2 / (4 pi ε r^2) ∝ 1 / ε}}, increasing permittivity by a factor of {{2.5}} reduces the force to {{F / 2.5 = 0.40 F}}. Polarised oil molecules partially screen the electric field.",
      },
      {
        id: "d1-fields-motion-m3-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Energy conservation in elliptical orbits",
        question:
          "A comet moves around the Sun in a highly elliptical orbit. At its closest approach to the Sun (perihelion), compared with its farthest point (aphelion), how do its kinetic energy {{E_k}}, gravitational potential energy {{E_p}}, and total energy {{E_T}} compare?",
        options: [
          "{{E_k}} is minimum, {{E_p}} is maximum, and {{E_T}} is greater",
          "{{E_k}} is maximum, {{E_p}} is maximum, and {{E_T}} is unchanged",
          "{{E_k}} is minimum, {{E_p}} is minimum, and {{E_T}} is unchanged",
          "{{E_k}} is maximum, {{E_p}} is minimum, and {{E_T}} is unchanged",
        ],
        answerIndex: 3,
        hints: [
          "Gravity is a conservative force, so what happens to total mechanical energy {{E_T}} around the orbit?",
          "At perihelion {{r}} is smallest — remember {{E_p = -G M m / r}} is negative!",
        ],
        explanation:
          "With no external forces, total energy {{E_T}} is constant throughout the orbit. At perihelion {{r}} is smallest, so {{E_p = -G M m / r}} is most negative (minimum), and therefore {{E_k = E_T - E_p}} is maximum (consistent with Kepler's 2nd law).",
      },
      {
        id: "d1-fields-motion-m3-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Mass spectrometer diameter scaling",
        question:
          "Singly ionised neon isotopes ²⁰Ne⁺ and ²²Ne⁺ emerge from the same velocity selector and enter a uniform deflection magnetic field, executing semicircles before hitting a flat detector plate. If ²⁰Ne⁺ strikes the detector {{20.0}} cm from the entry slit, how far from the slit does ²²Ne⁺ strike?",
        options: ["{{21.0}} cm", "{{22.0}} cm", "{{24.2}} cm", "{{18.2}} cm"],
        answerIndex: 1,
        hints: [
          "The strike distance from the slit is the semicircle's diameter {{d = 2 r = 2 m v / (qB)}}.",
          "With identical {{v}}, {{q}} and {{B}}, how does {{d}} scale with ion mass {{m}}?",
        ],
        explanation:
          "Because {{v}}, {{q}} and {{B}} are identical for both singly ionised isotopes, detector distance {{d = 2 m v / (qB)}} is directly proportional to {{m}}. Therefore {{d_22 = (22 / 20) * 20.0 = 22.0}} cm.",
      },
      {
        id: "d1-fields-motion-m3-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Neutral point & scalar potential sum",
        question:
          "Two isolated spherical bodies of masses {{M}} and {{4 M}} have centres separated by distance {{3 d}}. At the gravitational neutral point between them where net field strength is zero, what is the distance {{x}} from mass {{M}} and what is the net gravitational potential {{V_g}}?",
        options: [
          "{{x = d}} and {{V_g = 0}}",
          "{{x = 1.5 d}} and {{V_g = -(3 G M) / d}}",
          "{{x = d}} and {{V_g = -(3 G M) / d}}",
          "{{x = d}} and {{V_g = -(5 G M) / d}}",
        ],
        answerIndex: 2,
        hints: [
          "Solve {{G M / x^2 = G(4 M) / (3 d - x)^2}} by taking square roots to find {{x}}.",
          "Add the two negative scalar potentials {{V_g = -G M / x - G(4 M) / (3 d - x)}}.",
        ],
        explanation:
          "From {{1 / x = 2 / (3d - x)}}, we obtain {{3d - x = 2x ⇒ x = d}} (distance {{2d}} from {{4 M}}). Summing the scalar potentials gives {{V_g = -G M / d - G(4 M) / (2d) = -G M / d - 2 G M / d = -3 G M / d}}.",
      },
      {
        id: "d1-fields-motion-m3-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "gravitational-fields-orbits",
        strategy: "Mass cancellation in circular orbits",
        question:
          "Satellite X (mass {{m}}) and Satellite Y (mass {{3 m}}) move in the same circular orbit of radius {{r}} around Earth. How do Satellite Y's orbital speed and centripetal force compare with those of Satellite X?",
        options: [
          "Three times the orbital speed and three times the centripetal force",
          "The same orbital speed and three times the centripetal force",
          "One-third the orbital speed and the same centripetal force",
          "The same orbital speed and the same centripetal force",
        ],
        answerIndex: 1,
        hints: [
          "Check whether satellite mass appears in {{v = sqrt(G M / r)}}.",
          "Now check whether satellite mass appears in the gravitational/centripetal force {{F = G M m / r^2}}.",
        ],
        explanation:
          "Circular orbital speed {{v = sqrt(G M / r)}} is independent of satellite mass, so both satellites travel at the exact same speed. However, the centripetal force equals Earth's gravitational pull {{F = G M m / r^2 ∝ m}}, which is three times larger on Satellite Y. Confusing acceleration {{g}} with force {{m g}} leads to claiming the same centripetal force.",
      },
      {
        id: "d1-fields-motion-m3-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Zero-field point for opposite-sign charges",
        question:
          "Point charges {{+q}} and {{-4 q}} are fixed on the x-axis at {{x = 0}} and {{x = d}} respectively. At what coordinate along the x-axis is the net electric field equal to zero?",
        options: [
          "{{x = d / 3}}",
          "{{x = 2 d}}",
          "{{x = -d / 2}}",
          "{{x = -d}}",
        ],
        answerIndex: 3,
        hints: [
          "Between {{+q}} and {{-4 q}}, both electric field vectors point in the {{+x}} direction — so they can never cancel there!",
          "Look outside on the side of the smaller-magnitude charge ({{x < 0}}) and solve {{q / |x|^2 = 4 q / (|x| + d)^2}}.",
        ],
        explanation:
          "For opposite-sign charges, the fields oppose only outside the segment between them, and can balance only closer to the smaller charge {{+q}} (for {{x < 0}}). Setting {{q / s^2 = 4 q / (s + d)^2}} and taking square roots gives {{(d + s) / s = 2 ⇒ s = d}}, so {{x = -d}}. Solving between the charges wrongly gives {{x = d / 3}}, where the two vectors actually reinforce.",
      },
      {
        id: "d1-fields-motion-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Negative charge moving to higher electric potential",
        question:
          "An electron (charge {{-e}}) is released from rest on an equipotential surface at {{-300}} V and accelerates freely under the electric field to an equipotential surface at {{+100}} V. What is its gain in kinetic energy?",
        options: [
          "{{+400}} eV",
          "{{+200}} eV",
          "{{-400}} eV",
          "{{+100}} eV",
        ],
        answerIndex: 0,
        hints: [
          "Compute {{ΔV_e = V_final - V_initial = (+100) - (-300)}} V carefully.",
          "Use {{ΔE_p = q ΔV_e}} with {{q = -e}}, then apply energy conservation {{ΔE_k = -ΔE_p}}.",
        ],
        explanation:
          "The potential difference is {{ΔV_e = +100 - (-300) = +400}} V. For an electron ({{q = -e}}), potential energy changes by {{ΔE_p = q ΔV_e = -400}} eV, so kinetic energy increases by {{+400}} eV. Subtracting magnitudes ({{300 - 100}}) yields the {{+200}} eV trap, and forgetting that negative charges naturally accelerate towards higher potential yields {{-400}} eV.",
      },
      {
        id: "d1-fields-motion-m3-q19",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Cyclotron radius at equal kinetic energy",
        question:
          "A proton (mass {{m}}, charge {{+e}}) and an alpha particle (mass {{4 m}}, charge {{+2 e}}) enter the same uniform magnetic field perpendicularly with the **same kinetic energy** {{E_k}}. What is the ratio of their circular path radii {{r_α / r_p}}?",
        options: ["{{2.0}}", "{{1.0}}", "{{0.50}}", "{{4.0}}"],
        answerIndex: 1,
        hints: [
          "Express speed in terms of kinetic energy: {{v = sqrt(2 E_k / m)}}.",
          "Substitute {{v}} into {{r = m v / (q B)}} to find how {{r}} depends on {{m}} and {{q}} at fixed {{E_k}}.",
        ],
        explanation:
          "Substituting {{v = sqrt(2 E_k / m)}} into {{r = m v / (qB)}} gives {{r = sqrt(2 m E_k) / (qB) ∝ sqrt(m) / q}}. Thus {{r_α / r_p = (sqrt(4) / 2) / (sqrt(1) / 1) = 2 / 2 = 1.0}}. Picking {{2.0}} confuses equal kinetic energy with equal entry speed.",
      },
      {
        id: "d1-fields-motion-m3-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Mass-to-charge degeneracy in mass spectrometer",
        question:
          "Singly ionised carbon-12 ions (¹²C⁺) and doubly ionised magnesium-24 ions (²⁴Mg²⁺) emerge from the same velocity selector and enter a uniform deflection magnetic field {{B'}} perpendicularly. How do their detector impact distances from the entry slit compare?",
        options: [
          "²⁴Mg²⁺ strikes twice as far from the slit as ¹²C⁺",
          "²⁴Mg²⁺ strikes half as far from the slit as ¹²C⁺",
          "Both ions strike at the exact same distance from the slit",
          "²⁴Mg²⁺ strikes four times as far from the slit as ¹²C⁺",
        ],
        answerIndex: 2,
        hints: [
          "Detector impact distance from the slit is {{d = 2 r = 2 m v / (q B')}}.",
          "Compare the mass-to-charge ratio {{m / q}} for ¹²C⁺ and ²⁴Mg²⁺.",
        ],
        explanation:
          "Both ions leave the velocity selector with the identical speed {{v = E / B}}. In the deflection field, {{d = 2 m v / (q B') ∝ m / q}}. Since {{24 / 2 = 12 / 1}}, both ions share the exact same {{m / q}} ratio and hit the detector at the same position. Focusing solely on mass while ignoring the {{+2 e}} charge yields the twice-as-far distractor.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MCQ Paper 4 (20 MCQs)
  // answerIndex spread: 0→5, 1→5, 2→5, 3→5
  // ===========================================================================
  {
    id: "d1-fields-motion-m4",
    title: "MCQ Paper 4",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-m4-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Universal gravitation scaling",
        question:
          "Two small asteroids attract each other with gravitational force {{F}} when separated by distance {{r}}. If one asteroid's mass is tripled, the other's mass is doubled, and their separation is halved to {{r / 2}}, what is the new gravitational force?",
        options: ["{{6 F}}", "{{12 F}}", "{{24 F}}", "{{1.5 F}}"],
        answerIndex: 2,
        hints: [
          "Write Newton's law of universal gravitation: {{F = G m_1 m_2 / r^2}}.",
          "Multiply the mass scaling factors in the numerator and divide by the square of the separation factor {{(1 / 2)^2}}.",
        ],
        explanation:
          "From {{F ∝ m_1 m_2 / r^2}}, multiplying the masses gives {{3 * 2 = 6}} in the numerator, while halving {{r}} introduces {{(1 / 2)^2 = 1 / 4}} in the denominator. Dividing {{6}} by {{1 / 4}} yields {{24 F}}. Forgetting to square {{1 / 2}} gives the {{12 F}} distractor, while inverting the distance factor yields {{1.5 F}}.",
      },
      {
        id: "d1-fields-motion-m4-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Shell theorem centre-to-centre separation",
        question:
          "Two identical uniform solid lead spheres, each of mass {{M}} and radius {{R}}, are placed so that their outer surfaces touch. What is the magnitude of the gravitational attraction between them?",
        options: [
          "{{(G M^2) / (4 R^2)}}",
          "{{(G M^2) / (2 R^2)}}",
          "{{(G M^2) / R^2}}",
          "{{(2 G M^2) / R^2}}",
        ],
        answerIndex: 0,
        hints: [
          "By Newton's shell theorem, uniform spheres behave externally as point masses located at their centres.",
          "What is the centre-to-centre distance between two touching spheres each of radius {{R}}?",
        ],
        explanation:
          "When two spheres of radius {{R}} touch, their centres are separated by {{r = R + R = 2 R}}. Substituting into Newton's law gives {{F = G M^2 / (2 R)^2 = G M^2 / (4 R^2)}}. Using {{r = R}} gives {{G M^2 / R^2}}, while forgetting to square the factor of {{2}} gives {{G M^2 / (2 R^2)}}.",
      },
      {
        id: "d1-fields-motion-m4-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "gravitational-fields-orbits",
        strategy: "Linearised Kepler's Third Law gradient",
        question:
          "A graph of {{T^2}} (vertical axis) against {{r^3}} (horizontal axis) is plotted for natural satellites orbiting Planet A and separately for satellites orbiting Planet B. The straight line for Planet A has a steeper gradient than that for Planet B. What can be deduced?",
        options: [
          "Planet A has a greater mass than Planet B",
          "Planet A has a larger physical radius than Planet B",
          "Satellites around Planet A move faster at every radius",
          "Planet A has a smaller mass than Planet B",
        ],
        answerIndex: 3,
        hints: [
          "Write Kepler's Third Law in the straight-line form {{T^2 = (4 pi^2 / (G M)) r^3}}.",
          "How does the gradient {{4 pi^2 / (G M)}} depend on central planet mass {{M}}?",
        ],
        explanation:
          "In {{T^2 = (4 pi^2 / (G M)) r^3}}, the gradient equals {{4 pi^2 / (G M)}}, which is **inversely proportional** to the central mass {{M}}. Therefore a steeper gradient corresponds to a smaller planet mass {{M_A < M_B}}. Assuming steeper slope always means greater mass is a classic graph-interpretation trap.",
      },
      {
        id: "d1-fields-motion-m4-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Orbital speed around different stars",
        question:
          "Planet 1 moves in a circular orbit of radius {{r}} around Star X (mass {{M}}) at orbital speed {{v}}. Planet 2 moves in a circular orbit of radius {{2 r}} around Star Y (mass {{2 M}}). What is the orbital speed of Planet 2?",
        options: ["{{v / 2}}", "{{v}}", "{{sqrt(2) * v}}", "{{2 v}}"],
        answerIndex: 1,
        hints: [
          "Write the circular orbital speed formula {{v = sqrt(G M / r)}}.",
          "Substitute both {{2 M}} and {{2 r}} into the fraction inside the square root.",
        ],
        explanation:
          "Circular orbital speed is {{v_2 = sqrt(G (2 M) / (2 r)) = sqrt(G M / r) = v}}. The factor of {{2}} in the star's mass cancels the factor of {{2}} in the orbital radius exactly. Scaling by radius alone wrongly suggests a slower speed, while scaling by mass alone yields {{sqrt(2) * v}}.",
      },
      {
        id: "d1-fields-motion-m4-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "gravitational-fields-orbits",
        strategy: "Kepler's Second Law speed ratio",
        question:
          "A space probe follows an elliptical orbit around a star with closest distance (perihelion) {{0.50}} AU and farthest distance (aphelion) {{2.00}} AU. If its speed at aphelion is {{12}} km s⁻¹, what is its speed at perihelion?",
        options: [
          "{{3.0}} km s⁻¹",
          "{{24}} km s⁻¹",
          "{{48}} km s⁻¹",
          "{{96}} km s⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "By Kepler's Second Law (conservation of angular momentum), the radius–speed product is equal at perihelion and aphelion: {{r_p v_p = r_a v_a}}.",
          "Solve {{v_p = v_a (r_a / r_p)}}.",
        ],
        explanation:
          "At perihelion and aphelion velocity is perpendicular to the radius vector, so Kepler's Second Law (equal areas in equal times, conserving angular momentum) gives {{r_p v_p = r_a v_a}}. Thus {{v_p = 12 * (2.00 / 0.50) = 48}} km s⁻¹. Applying the circular-orbit relation {{v ∝ 1 / sqrt(r)}} gives the tempting {{24}} km s⁻¹ trap.",
      },
      {
        id: "d1-fields-motion-m4-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Compare",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Escape speed invariance",
        question:
          "From the surface of an airless moon, Probe P (mass {{m}}) is launched vertically upwards and Probe Q (mass {{4 m}}) is launched at {{45°}} above the horizontal. How does the minimum escape speed {{v_Q}} of Probe Q compare with {{v_P}} of Probe P?",
        options: [
          "{{v_Q = 2 v_P}} because Probe Q has four times the mass",
          "{{v_Q = sqrt(2) * v_P}} because Probe Q is launched at {{45°}}",
          "{{v_Q = 4 v_P}} because both mass and angle increase demand",
          "{{v_Q = v_P}} because escape speed depends on neither mass nor angle",
        ],
        answerIndex: 3,
        hints: [
          "Check the energy conservation equation {{(1/2) m v_esc^2 - G M m / R = 0}}.",
          "Remember that kinetic energy and gravitational potential energy are both scalar quantities.",
        ],
        explanation:
          "In {{(1/2) m v_esc^2 = G M m / R}}, the projectile mass {{m}} cancels completely, giving {{v_esc = sqrt(2 G M / R)}}. Because energy is a scalar, any launch direction that clears the surface requires the exact same speed {{v_Q = v_P}}. Dividing by {{sin 45°}} wrongly treats escape as a vertical-component problem.",
      },
      {
        id: "d1-fields-motion-m4-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Energy conservation falling from infinity",
        question:
          "A meteoroid starts essentially from rest very far away ({{r -> ∞}}) and falls freely towards an airless spherical planet of radius {{R}} and surface gravitational field strength {{g}}. What is the meteoroid's impact speed at the planet's surface?",
        options: [
          "{{sqrt(2 g R)}}",
          "{{sqrt(g R)}}",
          "{{sqrt((g R) / 2)}}",
          "{{2 sqrt(g R)}}",
        ],
        answerIndex: 0,
        hints: [
          "Total mechanical energy at rest at infinity is {{E_T = 0}}.",
          "Equate {{(1/2) m v^2 - G M m / R = 0}} and substitute {{G M = g R^2}}.",
        ],
        explanation:
          "Falling from rest at infinity is the exact time-reverse of escaping to infinity: {{(1/2) m v^2 - G M m / R = 0 ⇒ v = sqrt(2 G M / R)}}. Substituting {{G M = g R^2}} gives {{v = sqrt(2 g R)}}. Omitting the factor of {{2}} gives the circular orbital speed {{sqrt(g R)}}.",
      },
      {
        id: "d1-fields-motion-m4-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Linking 1/r² field to 1/r potential",
        question:
          "At a certain radial position above a spherical planet, the gravitational field strength is {{1 / 16}} of its surface value {{g_0}}. If the gravitational potential at the planet's surface is {{V_0}}, what is the gravitational potential at that same position?",
        options: [
          "{{V_0 / 16}}",
          "{{V_0 / 4}}",
          "{{V_0 / 8}}",
          "{{V_0 / 2}}",
        ],
        answerIndex: 1,
        hints: [
          "First find the radial ratio {{r / R}} from {{g ∝ 1 / r^2}}.",
          "Then apply {{V_g ∝ 1 / r}} (not {{1 / r^2}}) using that same radius {{r}}.",
        ],
        explanation:
          "Since {{g ∝ 1 / r^2}}, a field strength of {{g_0 / 16}} occurs at radial distance {{r = sqrt(16) R = 4 R}}. Because gravitational potential scales as {{V_g = -G M / r ∝ 1 / r}}, the potential at {{4 R}} is {{V_0 / 4}}. Choosing {{V_0 / 16}} confuses the {{1 / r}} scaling of potential with the {{1 / r^2}} scaling of field strength.",
      },
      {
        id: "d1-fields-motion-m4-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Signed electrostatic potential energy",
        question:
          "A point charge of {{+2.0}} μC is moved from infinity to a distance of {{0.30}} m from a fixed point charge of {{-3.0}} μC in vacuum ({{k = 8.99 * 10^9}} N m² C⁻²). What is the electrostatic potential energy of the pair?",
        options: [
          "{{+0.180}} J",
          "{{-0.600}} J",
          "{{+0.600}} J",
          "{{-0.180}} J",
        ],
        answerIndex: 3,
        hints: [
          "Use {{E_p = k q_1 q_2 / r}} — keep the signs of both charges!",
          "Remember potential energy has {{r}} to the first power in the denominator, not {{r^2}}.",
        ],
        explanation:
          "Substituting signed charges gives {{E_p = (8.99 * 10^9 * 2.0 * 10^(-6) * (-3.0 * 10^(-6))) / 0.30 = -0.05394 / 0.30 = -0.180}} J. The negative sign reflects attraction between unlike charges. Dropping the minus sign gives {{+0.180}} J, while squaring {{0.30}} m gives {{-0.600}} J.",
      },
      {
        id: "d1-fields-motion-m4-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Zero-potential location between unequal unlike charges",
        question:
          "Two tiny charged beads carrying {{+5.0}} nC and {{-3.0}} nC are mounted at opposite ends of a {{0.80}} m insulating rod in vacuum. At what distance from the {{+5.0}} nC bead along the rod is the net electric potential equal to zero?",
        options: [
          "{{0.50}} m",
          "{{0.30}} m",
          "{{0.40}} m",
          "{{0.60}} m",
        ],
        answerIndex: 0,
        hints: [
          "Set the algebraic sum of scalar potentials to zero: {{k (+5.0) / x + k (-3.0) / (0.80 - x) = 0}}.",
          "Notice potential varies as {{1 / r}} (not {{1 / r^2}}), giving the linear equation {{5.0 (0.80 - x) = 3.0 x}}.",
        ],
        explanation:
          "Because electric potential is a signed scalar varying as {{1 / r}}, {{V_e = 0}} when {{5.0 / x = 3.0 / (0.80 - x)}}. Cross-multiplying gives {{4.0 - 5.0 x = 3.0 x ⇒ 8.0 x = 4.0 ⇒ x = 0.50}} m (closer to the smaller-magnitude {{-3.0}} nC bead). Putting the zero point closer to the larger bead yields the {{0.30}} m trap, while choosing the midpoint gives {{0.40}} m.",
      },
      {
        id: "d1-fields-motion-m4-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "electric-magnetic-fields",
        strategy: "Properties of electrostatic field lines",
        question:
          "Which statement correctly describes electrostatic field lines in the region around charged conductors?",
        options: [
          "Field lines form closed loops running from negative to positive charges",
          "Field lines intersect at neutral points where the net field is zero",
          "Field lines never cross and always meet conducting surfaces at {{90°}}",
          "Field lines are farther apart where the electric field is strongest",
        ],
        answerIndex: 2,
        hints: [
          "Think about what crossing field lines would imply for the direction of force on a single test charge.",
          "Recall how electric field lines meet the surface of a conductor in electrostatic equilibrium.",
        ],
        explanation:
          "Electrostatic field lines start on positive charges (or infinity), end on negative charges (or infinity), never cross (a point cannot have two field directions), are denser where the field is stronger, and always meet conducting surfaces at {{90°}}. Confusing them with magnetic field lines leads to the closed-loop distractor.",
      },
      {
        id: "d1-fields-motion-m4-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "electric-magnetic-fields",
        strategy: "Millikan equilibrium disturbance",
        question:
          "An oil droplet carrying {{4}} excess electrons hovers motionless between two horizontal parallel plates held at fixed potential difference {{V}}. A burst of radiation strips {{1}} electron from the droplet (leaving {{3}} excess electrons). What is the droplet's initial acceleration?",
        options: [
          "{{0.25 g}} vertically upwards",
          "{{0.25 g}} vertically downwards",
          "{{0.75 g}} vertically downwards",
          "{{0.75 g}} vertically upwards",
        ],
        answerIndex: 1,
        hints: [
          "Initially {{4 e E = m g}}, so each electron contributes an upward force of {{0.25 m g}}.",
          "Find the net force {{m g - 3 e E}} and divide by {{m}}.",
        ],
        explanation:
          "Originally {{4 e E = m g}}. With {{3}} excess electrons remaining, the upward electric force drops to {{(3 / 4) m g = 0.75 m g}}. The net downward force is {{m g - 0.75 m g = 0.25 m g}}, producing an initial acceleration of {{0.25 g}} downwards. Taking the remaining fraction directly gives the {{0.75 g}} trap.",
      },
      {
        id: "d1-fields-motion-m4-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "electric-magnetic-fields",
        strategy: "Work-energy theorem across parallel plates",
        question:
          "A proton is released from rest at the positive plate of a parallel-plate arrangement (potential difference {{V}}, separation {{d}}) and reaches the negative plate with speed {{v}}. If the plate separation is doubled to {{2 d}} while {{V}} remains unchanged, with what speed does a proton now reach the negative plate?",
        options: [
          "{{v}}",
          "{{v / sqrt(2)}}",
          "{{v / 2}}",
          "{{sqrt(2) * v}}",
        ],
        answerIndex: 0,
        hints: [
          "Use energy conservation {{(1/2) m v^2 = e V}} (or work done {{W = F d = e E d = e V}}).",
          "Does plate separation {{d}} survive in the expression for final kinetic energy?",
        ],
        explanation:
          "Across potential difference {{V}}, the electric field does work {{W = F d = e E d = e(V/d)d = e V}}, so {{(1/2) m v^2 = e V}} is independent of {{d}}. Doubling {{d}} halves the acceleration {{a}}, but the proton accelerates over twice the distance, arriving at the exact same speed {{v}}. Focusing only on the halved field {{E}} leads to {{v / sqrt(2)}} or {{v / 2}}.",
      },
      {
        id: "d1-fields-motion-m4-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Solenoid right-hand grip rule",
        question:
          "Looking straight into one circular end of a long current-carrying solenoid, you observe conventional current flowing **clockwise** around the windings. What magnetic pole is at this end, and which way do the uniform field lines inside the solenoid point?",
        options: [
          "North pole, with internal field lines pointing out towards you",
          "South pole, with internal field lines pointing out towards you",
          "North pole, with internal field lines pointing away from you",
          "South pole, with internal field lines pointing away from you",
        ],
        answerIndex: 3,
        hints: [
          "Curl the fingers of your right hand clockwise (matching the conventional current you see).",
          "Your right thumb points towards the solenoid's **North** pole — does it point towards you or away from you?",
        ],
        explanation:
          "Curling your right-hand fingers clockwise makes your right thumb point **away from you** into the solenoid. Because the thumb points towards the North pole (and along internal field lines), the far end is North and the end facing you is a **South pole**, with internal field lines entering away from you. Reversing the right-hand rule wrongly labels clockwise as North.",
      },
      {
        id: "d1-fields-motion-m4-q15",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Combined dielectric and separation scaling",
        question:
          "Two point charges separated by distance {{r}} in vacuum repel each other with force {{F}}. The charges are then submerged in a liquid dielectric of permittivity {{ε = 4 ε_0}} and moved closer to separation {{r / 2}}. What is the new electrostatic force between them?",
        options: ["{{F / 4}}", "{{4 F}}", "{{F}}", "{{F / 16}}"],
        answerIndex: 2,
        hints: [
          "Write Coulomb's law in a medium: {{F = q_1 q_2 / (4 pi ε r^2)}}.",
          "Combine the factor {{1 / 4}} from {{ε = 4 ε_0}} with the factor {{1 / (1 / 2)^2 = 4}} from halving {{r}}.",
        ],
        explanation:
          "From {{F = q_1 q_2 / (4 pi ε r^2)}}, increasing permittivity to {{4 ε_0}} reduces the force by a factor of {{4}}, while halving separation {{r}} multiplies the force by {{2^2 = 4}}. The two factors cancel exactly, leaving the force unchanged at {{F}}. Applying only one of the two changes gives {{F / 4}} or {{4 F}}.",
      },
      {
        id: "d1-fields-motion-m4-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Fleming's left-hand rule (3D compass frame)",
        question:
          "A uniform magnetic field is directed vertically **upwards**. A proton enters the field moving horizontally due **north**. What is the initial direction of the magnetic force on the proton?",
        options: ["Due west", "Due east", "Vertically downwards", "Due south"],
        answerIndex: 1,
        hints: [
          "For a positively charged proton, conventional current points in the same direction as velocity (due north).",
          "Apply Fleming's left-hand rule: first finger vertically upwards, second finger due north.",
        ],
        explanation:
          "With first finger ({{B}}) pointing vertically upwards and second finger ({{I}}, positive charge velocity) pointing due north, Fleming's left-hand thumb points horizontally **due east**. Using the right hand by mistake reverses the direction to due west.",
      },
      {
        id: "d1-fields-motion-m4-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Slow electron deflection in crossed E and B fields",
        question:
          "Inside a crossed-field filter, a uniform electric field {{E}} points vertically **upwards** (lower plate positive) and a uniform magnetic field {{B}} points perpendicularly **out of the page**. An **electron** enters horizontally to the **right** with speed {{v < E / B}}. How does the electron deflect?",
        options: [
          "It curves upwards towards the negative upper plate",
          "It travels straight through the filter undeflected",
          "It curves out of the page along the magnetic field",
          "It curves downwards towards the positive lower plate",
        ],
        answerIndex: 3,
        hints: [
          "Find the electric force on a negative electron in an upward {{E}}-field (downwards) and the magnetic force using Fleming's left-hand rule with conventional current pointing left (upwards).",
          "Because {{v < E / B}}, compare {{e E}} against {{e v B}}.",
        ],
        explanation:
          "Because the electron is negatively charged, the upward electric field pulls it **downwards** ({{F_e = e E}}), while Fleming's left-hand rule (first finger out of the page, second finger left) pushes it **upwards** ({{F_B = e v B}}). Since {{v < E / B}}, we have {{e E > e v B}}, so the net force bends the electron **downwards** towards the positive lower plate. Forgetting to reverse the electron's sign in either field predicts upward deflection.",
      },
      {
        id: "d1-fields-motion-m4-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Cyclotron period mass-to-charge ratio",
        question:
          "A proton (mass {{m}}, charge {{+e}}) and an alpha particle (mass {{4 m}}, charge {{+2 e}}) execute circular orbits perpendicular to the same uniform magnetic field {{B}}. What is the ratio of their orbital periods {{T_α / T_p}}?",
        options: ["{{2}}", "{{4}}", "{{1}}", "{{0.5}}"],
        answerIndex: 0,
        hints: [
          "Write the cyclotron period formula {{T = 2 pi m / (q B)}}.",
          "With identical {{B}}, {{T ∝ m / q}} — evaluate {{(4 / 2) / (1 / 1)}}.",
        ],
        explanation:
          "Because {{T = 2 pi m / (q B)}} depends solely on {{m / q}} for a given magnetic field {{B}}, the ratio is {{T_α / T_p = (4 m / (2 e)) / (m / e) = 2}}. Forgetting that an alpha particle carries double the proton charge yields the {{4}} distractor, while assuming cyclotron period is universal for all particles yields {{1}}.",
      },
      {
        id: "d1-fields-motion-m4-q19",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Solving for angle in F = BIL sin θ",
        question:
          "A straight conductor of length {{0.50}} m carries a steady current of {{4.0}} A inside a uniform magnetic field of {{0.30}} T and experiences a magnetic force of {{0.30}} N. What acute angle {{θ}} does the conductor make with the magnetic field lines?",
        options: ["{{15°}}", "{{30°}}", "{{45°}}", "{{60°}}"],
        answerIndex: 1,
        hints: [
          "Rearrange {{F = B I L sin θ}} to calculate {{sin θ = F / (B I L)}}.",
          "Find the acute angle whose sine equals {{0.50}}.",
        ],
        explanation:
          "Evaluating {{sin θ = F / (B I L) = 0.30 / (0.30 * 4.0 * 0.50) = 0.30 / 0.60 = 0.50}} gives {{θ = 30°}}. Using {{cos θ = 0.50}} instead of {{sin θ}} produces the common {{60°}} distractor.",
      },
      {
        id: "d1-fields-motion-m4-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Current balance & Newton's 3rd law",
        question:
          "A rigid horizontal wire carrying steady current {{I}} due **east** is held fixed inside a uniform horizontal magnetic field {{B}} pointing due **north** between the poles of a magnet resting on an electronic top-pan balance. What is the direction of the magnetic force on the wire, and how does the balance reading change when current is switched on?",
        options: [
          "Force on wire is upwards, and the balance reading decreases",
          "Force on wire is downwards, and the balance reading increases",
          "Force on wire is upwards, and the balance reading increases",
          "Force on wire is downwards, and the balance reading decreases",
        ],
        answerIndex: 2,
        hints: [
          "Apply Fleming's left-hand rule to the wire: first finger due north, second finger due east.",
          "Apply Newton's Third Law to find the direction of the equal and opposite force exerted by the wire on the magnet.",
        ],
        explanation:
          "By Fleming's left-hand rule (first finger north, second finger east), the magnet pushes the wire vertically **upwards** with force {{B I L}}. By Newton's Third Law, the wire pushes the magnet vertically **downwards** with equal force {{B I L}}, so the electronic balance reading **increases** by {{B I L / g}}. Thinking an upward force on the wire lifts the magnet is the classic trap.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: MCQ Paper 5 (20 MCQs)
  // answerIndex spread: 0→5, 1→5, 2→5, 3→5
  // ===========================================================================
  {
    id: "d1-fields-motion-m5",
    title: "MCQ Paper 5",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-m5-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "gravitational-fields-orbits",
        strategy: "Local uniform-field approximation",
        question:
          "Why is Earth's gravitational field accurately modelled as uniform ({{g ≈ 9.81}} N kg⁻¹) for a ball thrown inside a classroom?",
        options: [
          "Because air pressure inside the room equalises gravity at all heights",
          "Because height changes are tiny compared to Earth's radius ({{h << R_E}})",
          "Because gravity ceases to follow an inverse-square law below the clouds",
          "Because Earth's surface is flat enough to eliminate radial forces entirely",
        ],
        answerIndex: 1,
        hints: [
          "Compare a few metres of classroom height {{h}} against Earth's radius {{R_E = 6.37 * 10^6}} m.",
          "Inspect how radial field lines look over a tiny patch of a huge sphere.",
        ],
        explanation:
          "Since classroom heights satisfy {{h << R_E}}, the radial distance {{r = R_E + h}} changes negligibly, so the inward radial field lines are almost parallel and equally spaced and {{g = G M / r^2}} stays effectively constant. Atmospheric pressure plays no role in gravitational field strength.",
      },
      {
        id: "d1-fields-motion-m5-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Surface g in terms of density and radius",
        question:
          "Exoplanet K has three times Earth's average density ({{ρ_K = 3 ρ_E}}) and half of Earth's radius ({{R_K = 0.5 R_E}}). If Earth's surface gravitational field strength is {{g}}, what is the surface gravitational field strength on Exoplanet K?",
        options: ["{{0.75 g}}", "{{6.0 g}}", "{{3.0 g}}", "{{1.5 g}}"],
        answerIndex: 3,
        hints: [
          "Substitute spherical mass {{M = (4 / 3) pi R^3 ρ}} into {{g = G M / R^2}}.",
          "Simplify to see how {{g}} scales with {{ρ}} and {{R}}.",
        ],
        explanation:
          "Substituting {{M = (4 / 3) pi R^3 ρ}} into {{g = G M / R^2}} yields {{g = (4 / 3) pi G ρ R ∝ ρ R}}. Multiplying density by {{3}} and radius by {{0.5}} gives {{g_K = 3 * 0.5 g = 1.5 g}}. Dividing by {{R^2}} without accounting for volume {{R^3}} produces the {{6.0 g}} or {{12 g}} traps.",
      },
      {
        id: "d1-fields-motion-m5-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "gravitational-fields-orbits",
        strategy: "Expressing orbital speed via surface g",
        question:
          "A planet has radius {{R}} and surface gravitational field strength {{g_0}}. A satellite orbits the planet in a circular orbit at an altitude {{h = R}} above the surface. Which expression gives its circular orbital speed?",
        options: [
          "{{sqrt((g_0 R) / 2)}}",
          "{{sqrt(g_0 R)}}",
          "{{sqrt(2 g_0 R)}}",
          "{{sqrt((g_0 R) / 4)}}",
        ],
        answerIndex: 0,
        hints: [
          "Note that altitude {{h = R}} means centre-to-centre orbital radius {{r = R + R = 2 R}}.",
          "Use {{G M = g_0 R^2}} inside the circular orbital speed formula {{v = sqrt(G M / r)}}.",
        ],
        explanation:
          "At altitude {{h = R}}, centre-to-centre distance is {{r = 2 R}}. Substituting {{G M = g_0 R^2}} into {{v = sqrt(G M / r)}} gives {{v = sqrt(g_0 R^2 / (2 R)) = sqrt(g_0 R / 2)}}. Forgetting to add the planet's radius ({{r = R}}) gives {{sqrt(g_0 R)}}, while confusing orbital speed with escape speed gives {{sqrt(2 g_0 R)}}.",
      },
      {
        id: "d1-fields-motion-m5-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-fields-orbits",
        strategy: "Central mass from orbital speed and radius",
        question:
          "A planet orbits a star in a circular orbit of radius {{1.5 * 10^11}} m at a constant speed of {{3.0 * 10^4}} m s⁻¹. Using {{G = 6.67 * 10^(-11)}} N m² kg⁻², what is the mass of the star?",
        options: [
          "{{6.7 * 10^25}} kg",
          "{{4.5 * 10^30}} kg",
          "{{2.0 * 10^30}} kg",
          "{{9.0 * 10^29}} kg",
        ],
        answerIndex: 2,
        hints: [
          "Rearrange {{v = sqrt(G M / r)}} to solve for the star's mass {{M}}.",
          "Compute {{M = v^2 r / G}}, remembering to square {{v = 3.0 * 10^4}} m s⁻¹.",
        ],
        explanation:
          "Squaring {{v = sqrt(G M / r)}} gives {{M = v^2 r / G = ((3.0 * 10^4)^2 * 1.5 * 10^11) / (6.67 * 10^(-11)) = (1.35 * 10^20) / (6.67 * 10^(-11)) = 2.02 * 10^30}} kg ≈ {{2.0 * 10^30}} kg. Forgetting to square {{v}} yields the {{6.7 * 10^25}} kg distractor.",
      },
      {
        id: "d1-fields-motion-m5-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "2D vector superposition of g-fields",
        question:
          "Two identical point masses {{M}} are located in the xy-plane at coordinates {{(d, 0)}} and {{(0, d)}}. What is the magnitude of the resultant gravitational field strength at the origin {{(0, 0)}}?",
        options: [
          "{{(2 G M) / d^2}}",
          "{{(sqrt(2) G M) / d^2}}",
          "{{(G M) / d^2}}",
          "{{0}}",
        ],
        answerIndex: 1,
        hints: [
          "Draw the two gravitational field vectors at the origin: one points along {{+x}} and the other along {{+y}}.",
          "Combine two perpendicular vectors of equal magnitude {{G M / d^2}} using Pythagoras' theorem.",
        ],
        explanation:
          "Each mass produces a field of magnitude {{g_1 = G M / d^2}} directed towards itself: one along {{+x}} and one along {{+y}}. Because these vectors are perpendicular, Pythagoras gives {{g_net = sqrt(g_1^2 + g_1^2) = sqrt(2) G M / d^2}}. Adding magnitudes linearly as scalars yields the {{2 G M / d^2}} trap.",
      },
      {
        id: "d1-fields-motion-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Deduce",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Binding energy of a circular orbit",
        question:
          "A satellite moves in a stable circular orbit around a planet with kinetic energy {{E_k}}. What minimum additional energy must its thrusters supply for the satellite to escape completely to infinity?",
        options: [
          "{{+E_k}}",
          "{{+2 E_k}}",
          "{{+0.5 E_k}}",
          "{{+4 E_k}}",
        ],
        answerIndex: 0,
        hints: [
          "Recall the total mechanical energy of a circular orbit in terms of {{E_k}}: {{E_T = -E_k}}.",
          "Escape to infinity requires raising total energy from {{E_T}} up to {{0}}.",
        ],
        explanation:
          "In a circular orbit, {{E_k = +G M m / (2 r)}} and {{E_T = -G M m / (2 r) = -E_k}}. Reaching infinity with zero residual speed requires {{E_T = 0}}, so the minimum energy to supply is {{ΔE = 0 - (-E_k) = +E_k}}. Choosing {{+2 E_k}} forgets that the satellite already possesses kinetic energy {{E_k}} towards escaping its potential well {{E_p = -2 E_k}}.",
      },
      {
        id: "d1-fields-motion-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Radial scaling of escape speed",
        question:
          "The escape velocity from the surface of Earth (radius {{R_E}}) is {{11.2}} km s⁻¹. What is the escape velocity from a point at an altitude equal to Earth's radius ({{h = R_E}}) above the surface?",
        options: [
          "{{5.60}} km s⁻¹",
          "{{15.8}} km s⁻¹",
          "{{2.80}} km s⁻¹",
          "{{7.92}} km s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "At altitude {{h = R_E}}, the distance from Earth's centre is {{r = 2 R_E}}.",
          "Use {{v_esc = sqrt(2 G M / r) ∝ 1 / sqrt(r)}}.",
        ],
        explanation:
          "At altitude {{R_E}}, centre-to-centre distance doubles to {{r = 2 R_E}}. Since {{v_esc ∝ 1 / sqrt(r)}}, the escape speed becomes {{11.2 / sqrt(2) = 7.92}} km s⁻¹. Simply halving {{11.2}} km s⁻¹ without taking the square root yields the {{5.60}} km s⁻¹ distractor.",
      },
      {
        id: "d1-fields-motion-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Force on negative charge from equipotentials",
        question:
          "Three parallel vertical equipotential planes lie at {{x = 0}} ({{+120}} V), {{x = 0.040}} m ({{+80}} V), and {{x = 0.080}} m ({{+40}} V). What are the magnitude and direction of the electric force on a point charge of {{-2.0}} μC placed at {{x = 0.040}} m?",
        options: [
          "{{2.0 * 10^(-3)}} N in the {{+x}} direction",
          "{{4.0 * 10^(-3)}} N in the {{-x}} direction",
          "{{2.0 * 10^(-3)}} N in the {{-x}} direction",
          "{{1.0 * 10^(-3)}} N in the {{+x}} direction",
        ],
        answerIndex: 2,
        hints: [
          "Compute the uniform electric field using {{E = -ΔV_e / Δx}} (points downhill from high to low potential).",
          "Multiply by the **negative** charge {{q = -2.0 * 10^(-6)}} C: a negative charge is pulled **opposite** to {{E}}.",
        ],
        explanation:
          "The potential gradient gives {{E = -(40 - 120) / 0.080 = +1000}} V m⁻¹ in the {{+x}} direction. For a negative charge {{q = -2.0 * 10^(-6)}} C, the electric force is {{F = q E = -2.0 * 10^(-3)}} N — magnitude {{2.0 * 10^(-3)}} N in the **{{-x}}** direction (towards higher potential). Forgetting the negative charge sign gives the {{+x}} distractor.",
      },
      {
        id: "d1-fields-motion-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Free fall from finite altitude via potential",
        question:
          "A probe is released from rest at a distance {{2 R}} from the centre of an airless planet of mass {{M}} and radius {{R}}. What is the probe's speed just before it strikes the planet's surface?",
        options: [
          "{{sqrt((G M) / R)}}",
          "{{sqrt((2 G M) / R)}}",
          "{{sqrt((G M) / (2 R))}}",
          "{{sqrt((3 G M) / (2 R))}}",
        ],
        answerIndex: 0,
        hints: [
          "Apply conservation of mechanical energy between {{r_1 = 2 R}} (at rest) and {{r_2 = R}}.",
          "Equate {{(1/2) m v^2 = (-G M m / (2 R)) - (-G M m / R)}}.",
        ],
        explanation:
          "By energy conservation, {{(1/2) m v^2 = G M m (1 / R - 1 / (2 R)) = G M m / (2 R)}}. Multiplying by {{2}} and cancelling {{m}} yields {{v^2 = G M / R ⇒ v = sqrt(G M / R)}}. Assuming the probe falls from infinity gives the larger {{sqrt(2 G M / R)}} trap, while dropping the factor of {{1/2}} in kinetic energy gives {{sqrt(G M / (2 R))}}.",
      },
      {
        id: "d1-fields-motion-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Pairwise potential energy of a 3-charge system",
        question:
          "Three identical point charges, each {{+q}}, are fixed at the three vertices of an equilateral triangle of side length {{a}} in vacuum. What is the total electrostatic potential energy of this three-charge system?",
        options: [
          "{{+(k q^2) / a}}",
          "{{+(3 k q^2) / a}}",
          "{{+(6 k q^2) / a}}",
          "{{+(2 k q^2) / a}}",
        ],
        answerIndex: 1,
        hints: [
          "Bring the three charges in from infinity one by one and sum the work done at each step.",
          "Count how many distinct pairs of charges exist among three charges.",
        ],
        explanation:
          "Bringing the first charge costs {{0}}; the second costs {{+k q^2 / a}}; the third feels repulsion from both existing charges and costs {{+2 k q^2 / a}}. Summing all three distinct pairs gives {{E_p = +3 k q^2 / a}}. Double-counting each pair yields the {{+6 k q^2 / a}} trap, while counting only one pair gives {{+k q^2 / a}}.",
      },
      {
        id: "d1-fields-motion-m5-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Deduce",
        guideRef: "electric-magnetic-fields",
        strategy: "Millikan plate polarity for positive droplet",
        question:
          "A tiny oil droplet carrying a **positive** net electric charge hovers motionless between two horizontal parallel metal plates. Which combination correctly describes the plate polarities and electric field direction?",
        options: [
          "Upper plate positive; electric field points vertically downwards",
          "Upper plate positive; electric field points vertically upwards",
          "Lower plate positive; electric field points vertically downwards",
          "Lower plate positive; electric field points vertically upwards",
        ],
        answerIndex: 3,
        hints: [
          "To balance downward weight {{m g}}, which way must the electric force on the positive droplet act?",
          "Recall that electric field lines point from the positive plate towards the negative plate, in the direction of force on a positive charge.",
        ],
        explanation:
          "To balance downward gravity, the electric force on the positive droplet must act **upwards**. Since a positive charge experiences force in the direction of {{E}}, the electric field must point vertically **upwards** — meaning the **lower plate** is positive and the upper plate is negative. Putting the upper plate positive holds a negatively charged droplet, not a positive one.",
      },
      {
        id: "d1-fields-motion-m5-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "electric-magnetic-fields",
        strategy: "Comparing two inverse-square laws",
        question:
          "Two protons in vacuum are separated by distance {{r}}. The ratio of the electrostatic repulsive force to the gravitational attractive force between them is {{F_e / F_g}}. If their separation is tripled to {{3 r}}, how does this ratio {{F_e / F_g}} change?",
        options: [
          "It decreases by a factor of {{9}}",
          "It increases by a factor of {{9}}",
          "It remains completely unchanged",
          "It decreases by a factor of {{3}}",
        ],
        answerIndex: 2,
        hints: [
          "Write both Coulomb's law {{F_e = k e^2 / r^2}} and Newton's law {{F_g = G m_p^2 / r^2}}.",
          "Divide {{F_e}} by {{F_g}} and see whether {{r}} cancels.",
        ],
        explanation:
          "Because both forces follow an inverse-square law, {{F_e / F_g = (k e^2 / r^2) / (G m_p^2 / r^2) = k e^2 / (G m_p^2)}}, in which {{r^2}} cancels completely. Tripling {{r}} reduces both forces by a factor of {{9}}, leaving their ratio strictly unchanged (≈ {{1.24 * 10^36}}). Forgetting that gravity also weakens by {{1 / 9}} leads to picking a factor of {{9}}.",
      },
      {
        id: "d1-fields-motion-m5-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "electric-magnetic-fields",
        strategy: "Proton vs electron across same parallel plates",
        question:
          "A proton (at the positive plate) and an electron (at the negative plate) are released simultaneously from rest inside the same uniform parallel-plate electric field (potential difference {{V}}). How do the magnitudes of their accelerations and their final kinetic energies on reaching the opposite plates compare?",
        options: [
          "Same acceleration magnitude, and same final kinetic energy",
          "Electron has larger acceleration magnitude, and same final kinetic energy",
          "Electron has larger acceleration magnitude, and larger final kinetic energy",
          "Proton has larger acceleration magnitude, and same final kinetic energy",
        ],
        answerIndex: 1,
        hints: [
          "Both particles carry the same magnitude of charge {{e}}, so compare {{F = e E}} and {{a = F / m}}.",
          "Compare final kinetic energy using {{E_k = q V}}.",
        ],
        explanation:
          "Both carry charge magnitude {{e}}, so both experience the same electric force {{F = e E}} and gain the identical kinetic energy {{E_k = e V}} across the full gap. Because {{a = e E / m}} and {{m_e << m_p}}, the electron's acceleration is far larger (~{{1836}} times greater). Confusing higher final speed with higher kinetic energy leads to claiming the electron has larger kinetic energy.",
      },
      {
        id: "d1-fields-motion-m5-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Right-hand grip rule around horizontal cable",
        question:
          "A long straight horizontal power cable runs south-to-north and carries a strong steady conventional current directed due **north**. Neglecting Earth's magnetic field, in which direction does the cable's magnetic field point directly **below** the cable?",
        options: ["Due west", "Due east", "Due north", "Vertically downwards"],
        answerIndex: 0,
        hints: [
          "Point your right thumb horizontally due north along the conventional current.",
          "Watch how your curled right-hand fingers sweep across the top of the cable and then back underneath it.",
        ],
        explanation:
          "Pointing your right thumb due north curls your fingers to the **east** above the cable and to the **west** directly underneath it. Thus a compass placed directly below the cable points **due west**. Confusing the field direction above the cable with the direction below yields due east.",
      },
      {
        id: "d1-fields-motion-m5-q15",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Vector superposition of B-fields from two wires",
        question:
          "Two long straight parallel wires pass perpendicularly through the page at {{x = -d}} and {{x = +d}}, each carrying an equal steady current {{I}} directed **into the page**. What is the net magnetic flux density at the exact midpoint {{x = 0}}?",
        options: [
          "{{(μ_0 I) / (pi d)}} directed vertically upwards",
          "{{(μ_0 I) / (pi d)}} directed vertically downwards",
          "{{(μ_0 I) / (2 pi d)}} directed horizontally right",
          "{{0}} because the two magnetic field vectors cancel",
        ],
        answerIndex: 3,
        hints: [
          "Apply the right-hand grip rule to each wire separately (thumb into the page → clockwise circles).",
          "Compare the vertical direction of the tangent at {{x = 0}} produced by the left wire versus the right wire.",
        ],
        explanation:
          "For current into the page, field lines circle clockwise around each wire. At the midpoint {{x = 0}}, the left wire produces a field pointing **downwards**, while the right wire produces an equal-magnitude field pointing **upwards**. The two vectors cancel completely, giving {{B_net = 0}}. Adding the magnitudes without checking directions yields {{μ_0 I / (pi d)}} (which occurs only if the currents are opposite).",
      },
      {
        id: "d1-fields-motion-m5-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "motion-em-fields",
        strategy: "Electric vs magnetic roles in a cyclotron",
        question:
          "Inside a cyclotron particle accelerator, what are the distinct roles of the uniform magnetic field inside the dees and the alternating electric field across the narrow gap between the dees?",
        options: [
          "Both the magnetic field and electric field accelerate the ions to higher speed",
          "The magnetic field speeds up the ions while the electric field curves their path",
          "The magnetic field curves the ions at constant speed while the electric field speeds them up",
          "The electric field curves the ions into circles while the magnetic field holds them still",
        ],
        answerIndex: 2,
        hints: [
          "Recall whether a static magnetic field can do work on a moving charged particle.",
          "Which field exerts a force parallel to velocity across the gap between the two dees?",
        ],
        explanation:
          "Because the magnetic force is always perpendicular to velocity, it does **zero work** and only bends the ions along semicircular paths inside the dees at constant speed. Each time ions cross the gap, the oscillating **electric field** accelerates them and increases their kinetic energy. Claiming that strong magnets speed up particles is a classic misconception.",
      },
      {
        id: "d1-fields-motion-m5-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "motion-em-fields",
        strategy: "Semicircle transit time invariance",
        question:
          "A proton enters a uniform magnetic field {{B}} perpendicularly at speed {{v}}, completes a semicircular arc, and exits back across the boundary after time {{t}}. If a second proton enters the same magnetic field perpendicularly at speed {{2 v}}, how long does it spend inside the magnetic field?",
        options: ["{{t}}", "{{t / 2}}", "{{2 t}}", "{{t / 4}}"],
        answerIndex: 0,
        hints: [
          "Write the time for half a revolution: {{t = (pi r) / v}}.",
          "Substitute {{r = m v / (q B)}} and see what happens to {{v}}.",
        ],
        explanation:
          "The half-period is {{t = pi r / v = pi (m v / (q B)) / v = pi m / (q B)}}, which is completely independent of speed {{v}}. Doubling the proton's speed doubles the semicircular radius and path length {{pi r}}, so the transit time remains exactly {{t}}. Assuming a fixed arc length wrongly leads to {{t / 2}}.",
      },
      {
        id: "d1-fields-motion-m5-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "motion-em-fields",
        strategy: "Cyclotron radius at equal momentum",
        question:
          "A proton (charge {{+e}}), an alpha particle (charge {{+2 e}}), and a singly ionised carbon-12 ion ¹²C⁺ (charge {{+e}}) enter the same uniform magnetic field perpendicularly with the **same magnitude of linear momentum** {{p}}. How do their circular path radii compare?",
        options: [
          "{{r_C > r_α > r_p}}",
          "{{r_p = r_α = r_C}}",
          "{{r_α = 2 r_p = 2 r_C}}",
          "{{r_p = r_C = 2 r_α}}",
        ],
        answerIndex: 3,
        hints: [
          "Rewrite the cyclotron radius {{r = m v / (q B)}} in terms of linear momentum {{p = m v}}.",
          "With identical {{p}} and {{B}}, radius depends only on {{1 / q}}.",
        ],
        explanation:
          "Substituting {{p = m v}} gives {{r = p / (qB) ∝ 1 / q}}, independent of particle mass! Because the proton and ¹²C⁺ both have charge {{+e}} while the alpha particle has charge {{+2 e}}, we obtain {{r_p = r_C = 2 r_α}}. Ranking radii by mass ({{r_C > r_α > r_p}}) applies only when particles share the same speed, not the same momentum.",
      },
      {
        id: "d1-fields-motion-m5-q19",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Magnetic field of a long straight wire",
        question:
          "A long straight cable carries a steady current of {{25}} A. Using {{μ_0 = 4 pi * 10^(-7)}} T m A⁻¹, what is the magnitude of the magnetic flux density at a perpendicular distance of {{0.050}} m from the cable?",
        options: [
          "{{6.3 * 10^(-4)}} T",
          "{{1.0 * 10^(-4)}} T",
          "{{2.0 * 10^(-3)}} T",
          "{{5.0 * 10^(-6)}} T",
        ],
        answerIndex: 1,
        hints: [
          "Use the field of a long straight current-carrying wire: {{B = μ_0 I / (2 pi r)}}.",
          "Simplify {{μ_0 / (2 pi) = 2.00 * 10^(-7)}} T m A⁻¹ first to avoid rounding errors.",
        ],
        explanation:
          "Substituting into {{B = μ_0 I / (2 pi r)}} gives {{B = (2.00 * 10^(-7) * 25) / 0.050 = (5.0 * 10^(-6)) / 0.050 = 1.0 * 10^(-4)}} T. Forgetting the {{2 pi}} factor gives {{6.3 * 10^(-4)}} T, while mistakenly squaring {{r = 0.050}} m gives {{2.0 * 10^(-3)}} T.",
      },
      {
        id: "d1-fields-motion-m5-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Derive",
        guideRef: "motion-em-fields",
        strategy: "Helical radius and pitch components",
        question:
          "A proton (mass {{m}}, charge {{q}}) enters a uniform magnetic field {{B}} at speed {{v}} directed at an acute angle {{θ}} to the magnetic field lines. Which pair of expressions gives the radius {{r}} of its helical path and its pitch {{p}} (axial advance per full turn)?",
        options: [
          "{{r = (m v cos θ) / (q B)}} and {{p = (2 pi m v sin θ) / (q B)}}",
          "{{r = (m v) / (q B)}} and {{p = (2 pi m v cos θ) / (q B)}}",
          "{{r = (m v sin θ) / (q B)}} and {{p = (2 pi m v cos θ) / (q B)}}",
          "{{r = (m v sin θ) / (q B)}} and {{p = (2 pi m v sin θ) / (q B)}}",
        ],
        answerIndex: 2,
        hints: [
          "Circular motion perpendicular to {{B}} is driven by the perpendicular velocity component {{v_⊥ = v sin θ}}.",
          "Axial drift along {{B}} proceeds at constant speed {{v_∥ = v cos θ}} for one cyclotron period {{T = 2 pi m / (q B)}}.",
        ],
        explanation:
          "The perpendicular component {{v_⊥ = v sin θ}} sets the circular radius {{r = m v_⊥ / (qB) = (m v sin θ) / (qB)}}. Meanwhile, the parallel component {{v_∥ = v cos θ}} drifts steadily along {{B}} for one cyclotron period {{T = 2 pi m / (qB)}}, yielding pitch {{p = v_∥ T = (2 pi m v cos θ) / (qB)}}. Swapping {{sin θ}} and {{cos θ}} is the most frequent trigonometry trap.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: MCQ Paper 6 (20 MCQs)
  // answerIndex spread: 0→5, 1→5, 2→5, 3→5
  // ===========================================================================
  {
    id: "d1-fields-motion-m6",
    title: "MCQ Paper 6",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-m6-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "gravitational-fields-orbits",
        strategy: "Orbital plane through Earth's centre",
        question:
          "Why is it physically impossible for a geostationary satellite to remain permanently fixed directly above a city at latitude {{50°}} N?",
        options: [
          "Because Earth's gravitational field strength drops to zero near the poles",
          "Because atmospheric drag is far stronger above {{50°}} N than over the equator",
          "Because a satellite above {{50°}} N cannot achieve an orbital period of {{24}} hours",
          "Because gravity points towards Earth's centre, so every orbital plane must contain Earth's centre",
        ],
        answerIndex: 3,
        hints: [
          "Towards what exact point inside Earth does the gravitational centripetal force always pull?",
          "Must the centre of a circular satellite orbit coincide with the centre of Earth?",
        ],
        explanation:
          "Earth's gravitational pull acts radially towards Earth's **centre**, so the centre of any circular orbit must coincide with Earth's centre. An orbit reaching {{50°}} N must therefore tilt across the equator to {{50°}} S and cannot stay fixed over {{50°}} N. Claiming a {{24}}-hour period is impossible misses the fact that inclined geosynchronous orbits do exist, just not stationary ones.",
      },
      {
        id: "d1-fields-motion-m6-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Mass invariance vs inverse-square weight",
        question:
          "A weather instrument of mass {{120}} kg has a weight of {{1200}} N on the surface of a spherical planet of radius {{R}}. What are the instrument's mass and weight when held stationary at an altitude {{h = R}} above the planet's surface?",
        options: [
          "Mass {{30}} kg and weight {{300}} N",
          "Mass {{120}} kg and weight {{300}} N",
          "Mass {{120}} kg and weight {{600}} N",
          "Mass {{60}} kg and weight {{600}} N",
        ],
        answerIndex: 1,
        hints: [
          "Mass is an intrinsic property of matter — does changing altitude alter the instrument's mass?",
          "At altitude {{h = R}}, centre-to-centre distance doubles to {{r = 2 R}}; apply {{W = m g ∝ 1 / r^2}}.",
        ],
        explanation:
          "Mass is invariant and stays strictly {{120}} kg everywhere. At altitude {{h = R}}, the centre-to-centre distance doubles to {{r = 2 R}}, so the inverse-square gravitational pull drops by {{2^2 = 4}}, giving weight {{1200 / 4 = 300}} N. Confusing mass with weight leads to shrinking mass to {{30}} kg, while forgetting to square the factor of {{2}} gives {{600}} N.",
      },
      {
        id: "d1-fields-motion-m6-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "gravitational-fields-orbits",
        strategy: "Gravitational field from orbital period",
        question:
          "A satellite moves in a circular orbit of radius {{r}} around a planet with orbital period {{T}}. Which expression gives the magnitude of the planet's gravitational field strength {{g}} at the satellite's location?",
        options: [
          "{{(2 pi r) / T^2}}",
          "{{(4 pi^2 r^2) / T^2}}",
          "{{(4 pi^2 r) / T^2}}",
          "{{(4 pi^2 r^3) / T^2}}",
        ],
        answerIndex: 2,
        hints: [
          "In a circular orbit, gravitational field strength {{g}} equals the centripetal acceleration {{v^2 / r}}.",
          "Substitute {{v = 2 pi r / T}} into {{g = v^2 / r}}.",
        ],
        explanation:
          "Because gravity provides the centripetal force, {{m g = m v^2 / r ⇒ g = v^2 / r}}. Substituting {{v = 2 pi r / T}} gives {{g = (4 pi^2 r^2 / T^2) / r = (4 pi^2 r) / T^2}}. Leaving {{r^2}} uncancelled gives {{(4 pi^2 r^2) / T^2}} (which is {{v^2}}), while multiplying by {{r^2}} gives {{G M = (4 pi^2 r^3) / T^2}}.",
      },
      {
        id: "d1-fields-motion-m6-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "gravitational-fields-orbits",
        strategy: "Universal gravitation numerical substitution",
        question:
          "Earth (mass {{5.97 * 10^24}} kg) and the Moon (mass {{7.35 * 10^22}} kg) have centres separated by {{3.84 * 10^8}} m. Using {{G = 6.67 * 10^(-11)}} N m² kg⁻², what is the magnitude of the gravitational force between Earth and the Moon?",
        options: [
          "{{1.98 * 10^20}} N",
          "{{7.62 * 10^28}} N",
          "{{3.97 * 10^20}} N",
          "{{5.17 * 10^11}} N",
        ],
        answerIndex: 0,
        hints: [
          "Substitute all values in SI units into {{F = G m_1 m_2 / r^2}}.",
          "Check carefully that you square {{r = 3.84 * 10^8}} m in the denominator.",
        ],
        explanation:
          "Calculating {{F = (6.67 * 10^(-11) * 5.97 * 10^24 * 7.35 * 10^22) / (3.84 * 10^8)^2 = (2.927 * 10^37) / (1.475 * 10^17) = 1.98 * 10^20}} N. Forgetting to square the Earth–Moon separation produces the {{7.62 * 10^28}} N trap.",
      },
      {
        id: "d1-fields-motion-m6-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "gravitational-fields-orbits",
        strategy: "Binary star period scaling",
        question:
          "Two identical stars, each of mass {{M}}, orbit their common centre of mass in circular paths of radius {{R}} (separation {{2 R}}) with orbital period {{T}}. If their orbital radii were increased to {{4 R}} (separation {{8 R}}) with the same masses, what would their new orbital period be?",
        options: ["{{2 T}}", "{{4 T}}", "{{16 T}}", "{{8 T}}"],
        answerIndex: 3,
        hints: [
          "Recall from {{G M^2 / (2 R)^2 = M (4 pi^2 R) / T^2}} how {{T^2}} relates to {{R^3}}.",
          "Evaluate {{(T' / T)^2 = 4^3 = 64}} and take the square root.",
        ],
        explanation:
          "Equating {{G M^2 / (4 R^2) = M (4 pi^2 R) / T^2}} yields {{T^2 = (16 pi^2 / (G M)) R^3}}, so {{T^2 ∝ R^3}} holds for identical binary stars just as in Kepler's Third Law. Quadrupling {{R}} scales {{T}} by {{4^(3/2) = 8}}, giving {{8 T}}. Confusing {{T ∝ R^2}} yields the {{16 T}} distractor.",
      },
      {
        id: "d1-fields-motion-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "SI base units of gravitational potential",
        question:
          "Gravitational potential {{V_g}} is measured in J kg⁻¹. Which combination of SI base units is equivalent to {{1}} J kg⁻¹?",
        options: [
          "m s⁻²",
          "kg m² s⁻²",
          "m² s⁻²",
          "m² s⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Write the SI base units of the joule ({{1}} J = {{1}} N m = {{1}} kg m² s⁻²).",
          "Divide by kg — notice this matches the units of {{v_esc^2}} in {{v_esc = sqrt(-2 V_g)}}!",
        ],
        explanation:
          "Since {{1}} J = {{1}} kg m² s⁻², dividing by kg gives J kg⁻¹ = m² s⁻² (dimensionally identical to speed squared, matching {{v_esc^2 = -2 V_g}}). Confusing gravitational potential {{V_g}} with gravitational field strength {{g}} leads to the m s⁻² distractor.",
      },
      {
        id: "d1-fields-motion-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Escape speed at constant planetary density",
        question:
          "Two spherical planets A and B have the **same uniform density** {{ρ}}, but Planet B has three times the radius of Planet A ({{R_B = 3 R_A}}). What is the ratio of their surface escape speeds {{v_esc,B / v_esc,A}}?",
        options: ["{{sqrt(3)}}", "{{3}}", "{{9}}", "{{3 sqrt(3)}}"],
        answerIndex: 1,
        hints: [
          "Substitute {{M = (4 / 3) pi R^3 ρ}} into {{v_esc = sqrt(2 G M / R)}}.",
          "Simplify {{sqrt(R^3 / R)}} to find how {{v_esc}} depends on {{R}} at constant density.",
        ],
        explanation:
          "With {{M = (4 / 3) pi R^3 ρ}}, escape velocity becomes {{v_esc = sqrt((8 / 3) pi G ρ R^2) = R sqrt((8 / 3) pi G ρ) ∝ R}}. Therefore tripling the radius at fixed density triples the escape velocity: {{v_esc,B / v_esc,A = 3}}. Forgetting that mass increases as {{R^3}} yields {{sqrt(3)}} or {{1 / sqrt(3)}}.",
      },
      {
        id: "d1-fields-motion-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Comparing orbital energy curves vs radius",
        question:
          "For a satellite of mass {{m}} in a circular orbit of radius {{r}} around a planet, graphs of kinetic energy {{E_k}}, potential energy {{E_p}}, and total energy {{E_T}} are plotted against {{r}}. Which description of these three curves is correct?",
        options: [
          "{{E_k}} is positive, {{E_T}} mirrors {{E_k}} below zero, and {{E_p}} lies twice as deep as {{E_T}}",
          "{{E_k}} is positive, {{E_p}} mirrors {{E_k}} below zero, and {{E_T}} lies along the zero axis",
          "{{E_k}} and {{E_T}} are both positive above zero, while only {{E_p}} lies below zero",
          "{{E_p}} and {{E_T}} coincide below zero, while {{E_k}} increases linearly with radius {{r}}",
        ],
        answerIndex: 0,
        hints: [
          "Recall {{E_k = +G M m / (2 r)}}, {{E_T = -G M m / (2 r)}}, and {{E_p = -G M m / r}}.",
          "Compare the sign and vertical magnitude of each curve at any radius {{r}}.",
        ],
        explanation:
          "In a circular orbit, {{E_k = +G M m / (2 r) > 0}}, while {{E_T = -G M m / (2 r) = -E_k}} is its exact reflection across the horizontal {{r}}-axis, and {{E_p = -G M m / r = 2 E_T}} lies twice as far below zero; all three approach zero asymptotically as {{r -> ∞}}. Claiming {{E_T = 0}} confuses a bound circular orbit with an escape trajectory.",
      },
      {
        id: "d1-fields-motion-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Electrostatic energy conversion to infinity",
        question:
          "A proton is released from rest at distance {{r_0}} from a fixed positive point charge {{+Q}} and is repelled all the way to infinity, reaching final kinetic energy {{E_k}}. If the proton is instead released from rest at distance {{2 r_0}} from {{+Q}}, what final kinetic energy does it reach at infinity?",
        options: [
          "{{E_k / 4}}",
          "{{2 E_k}}",
          "{{E_k / 2}}",
          "{{E_k / sqrt(2)}}",
        ],
        answerIndex: 2,
        hints: [
          "At infinity {{E_p = 0}}, so final kinetic energy equals the initial electrostatic potential energy {{E_p,i = k Q e / r_start}}.",
          "Check the power of {{r_start}} in {{E_p = k Q e / r_start}}.",
        ],
        explanation:
          "By conservation of energy, {{E_k,final = k Q e / r_start ∝ 1 / r_start}}. Doubling the starting distance to {{2 r_0}} halves the initial potential energy and therefore halves the final kinetic energy at infinity to {{E_k / 2}}. Confusing potential energy ({{1 / r}}) with Coulomb force ({{1 / r^2}}) leads to the {{E_k / 4}} trap.",
      },
      {
        id: "d1-fields-motion-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Radial point-charge link E = V / r",
        question:
          "At a radial distance of {{0.50}} m from an isolated positive point charge in vacuum, the electric potential is {{+400}} V. What is the magnitude of the electric field strength at that same point?",
        options: [
          "{{200}} V m⁻¹",
          "{{400}} V m⁻¹",
          "{{1600}} V m⁻¹",
          "{{800}} V m⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Compare {{V_e = k Q / r}} and {{E = k Q / r^2}} for an isolated point charge.",
          "Divide the formula for {{E}} by the formula for {{V_e}} to eliminate {{k Q}} cleanly.",
        ],
        explanation:
          "For an isolated point charge, {{E = k Q / r^2 = (k Q / r) / r = V_e / r}}. Substituting {{V_e = 400}} V and {{r = 0.50}} m yields {{E = 400 / 0.50 = 800}} V m⁻¹. Dividing by {{r^2}} ({{400 / 0.25 = 1600}}) double-counts the factor of {{r}}, while multiplying gives {{200}} V m⁻¹.",
      },
      {
        id: "d1-fields-motion-m6-q11",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Deduce",
        guideRef: "electric-magnetic-fields",
        strategy: "Field-line count and polarity",
        question:
          "In an accurate electrostatic field-line diagram, {{12}} field lines emerge radially outwards from a small sphere carrying charge {{+Q}}, and exactly {{4}} of those lines terminate on a nearby second sphere (with no other lines entering or leaving the second sphere). What is the charge on the second sphere?",
        options: [
          "{{+Q / 3}}",
          "{{-Q / 3}}",
          "{{-3 Q}}",
          "{{-Q / 4}}",
        ],
        answerIndex: 1,
        hints: [
          "Field lines start on positive charges and terminate on negative charges — so what must the sign of the second sphere be?",
          "The number of field lines leaving or entering a charge is directly proportional to the magnitude of that charge.",
        ],
        explanation:
          "Because field lines terminate on the second sphere, its charge must be **negative**. Since the total number of lines is directly proportional to charge magnitude, {{4 / 12 = 1 / 3}} of the lines implies charge {{-Q / 3}}. Dropping the minus sign gives {{+Q / 3}}, while dividing by {{4}} instead of taking the ratio {{4 / 12}} produces the {{-Q / 4}} trap.",
      },
      {
        id: "d1-fields-motion-m6-q12",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "2D electric field superposition at origin",
        question:
          "Two identical positive point charges {{+q}} are fixed in the xy-plane at {{(a, 0)}} and {{(0, a)}}. What are the magnitude and direction of the net electric field at the origin {{(0, 0)}}?",
        options: [
          "{{(sqrt(2) k q) / a^2}} directed at {{45°}} below the {{-x}} axis",
          "{{(sqrt(2) k q) / a^2}} directed at {{45°}} above the {{+x}} axis",
          "{{(2 k q) / a^2}} directed at {{45°}} below the {{-x}} axis",
          "{{0}} because the two identical charges cancel at the origin",
        ],
        answerIndex: 0,
        hints: [
          "Remember electric field arrows point **away** from positive charges.",
          "At {{(0, 0)}}, the charge at {{(a, 0)}} pushes a positive test charge along {{-x}}, and the charge at {{(0, a)}} pushes along {{-y}}.",
        ],
        explanation:
          "Electric field lines radiate away from positive charges, so at the origin the two fields of equal magnitude {{k q / a^2}} point along {{-x}} and {{-y}}. Adding these perpendicular vectors gives magnitude {{sqrt(2) k q / a^2}} pointing symmetrically into the third quadrant ({{45°}} below the {{-x}} axis). Confusing electric repulsion with gravitational attraction flips the arrow into the first quadrant.",
      },
      {
        id: "d1-fields-motion-m6-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Scaling uniform parallel-plate field",
        question:
          "An electron placed between two large parallel plates experiences an electric force of magnitude {{F}}. If the potential difference across the plates is halved ({{V / 2}}) and the plate separation is reduced to one-quarter ({{d / 4}}), what is the new magnitude of the electric force on the electron?",
        options: ["{{F / 8}}", "{{F / 2}}", "{{8 F}}", "{{2 F}}"],
        answerIndex: 3,
        hints: [
          "Write the electric force between parallel plates: {{F = e E = e V / d}}.",
          "Evaluate the scaling ratio {{(1 / 2) / (1 / 4)}}.",
        ],
        explanation:
          "From {{F = e V / d}}, halving {{V}} multiplies {{F}} by {{1 / 2}}, while reducing {{d}} to {{d / 4}} multiplies {{F}} by {{4}}. Combining both gives {{F' = (1 / 2) * 4 F = 2 F}}. Multiplying {{1 / 2}} by {{1 / 4}} instead of dividing yields the {{F / 8}} distractor.",
      },
      {
        id: "d1-fields-motion-m6-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "electric-magnetic-fields",
        strategy: "Right-hand grip rule for circular coil",
        question:
          "A flat circular loop of wire lies flat in the plane of this page and carries a steady **anticlockwise** conventional current. What is the direction of the magnetic field at the exact centre of the circular loop?",
        options: [
          "Perpendicularly into the page away from the viewer",
          "Perpendicularly out of the page towards the viewer",
          "Radially outwards in the plane of the page from the centre",
          "Tangent to the loop in the anticlockwise direction",
        ],
        answerIndex: 1,
        hints: [
          "Curl the fingers of your right hand in the anticlockwise direction of the current around the loop.",
          "Look at which way your right thumb points at the centre of the loop.",
        ],
        explanation:
          "By the right-hand grip rule, curling the fingers of your right hand anticlockwise in the plane of the page makes your right thumb point **perpendicularly out of the page** towards you. Checking any single segment of the wire with thumb along current also shows fingers emerging out of the page inside the loop. Using the left hand reverses the answer to into the page.",
      },
      {
        id: "d1-fields-motion-m6-q15",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "electric-magnetic-fields",
        strategy: "Perpendicular bisector of an electric dipole",
        question:
          "Two point charges {{+Q}} and {{-Q}} are fixed on the y-axis at {{(0, +a)}} and {{(0, -a)}} respectively. What is the direction of the net electric field at point P located on the x-axis at {{(a, 0)}}?",
        options: [
          "Vertically downwards (in the {{-y}} direction)",
          "Vertically upwards (in the {{+y}} direction)",
          "Horizontally to the right (in the {{+x}} direction)",
          "Zero net field because P is equidistant from both charges",
        ],
        answerIndex: 0,
        hints: [
          "Draw the arrow at {{(a, 0)}} pointing away from {{+Q}} at {{(0, +a)}} (down-and-right), and the arrow pointing towards {{-Q}} at {{(0, -a)}} (down-and-left).",
          "Notice which components cancel by symmetry and which components reinforce.",
        ],
        explanation:
          "Point P is equidistant ({{sqrt(2) a}}) from both charges, so both field vectors have equal magnitude {{k Q / (2 a^2)}}. The field from {{+Q}} points down-and-right while the field from {{-Q}} points down-and-left: their horizontal components cancel identically, leaving a net field pointing **vertically downwards** (in the {{-y}} direction). Claiming zero net field confuses scalar electric potential ({{V_e = 0}}) with the vector electric field.",
      },
      {
        id: "d1-fields-motion-m6-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Tuning a crossed-field velocity selector",
        question:
          "A beam of ions travels undeflected through a velocity selector with parallel plates (fixed separation {{d}}, potential difference {{V}}) crossed with a uniform magnetic field {{B}}. If {{B}} is tripled to {{3 B}}, how must {{V}} be changed so that ions of the **exact same speed** continue to pass undeflected?",
        options: [
          "Divided by {{3}} (to {{V / 3}})",
          "Multiplied by {{9}} (to {{9 V}})",
          "Multiplied by {{3}} (to {{3 V}})",
          "Kept unchanged at {{V}}",
        ],
        answerIndex: 2,
        hints: [
          "Combine {{v = E / B}} with the parallel-plate relation {{E = V / d}}.",
          "Keep {{v}} and {{d}} constant in {{v = V / (d B)}} when {{B}} triples.",
        ],
        explanation:
          "Since {{v = E / B = V / (d B)}}, keeping {{v}} and {{d}} fixed requires {{V ∝ B}}. Therefore tripling {{B}} requires **tripling {{V}}** to {{3 V}} so that the electric force {{q V / d}} matches the tripled magnetic force {{3 q v B}}. Inverting the ratio gives the {{V / 3}} distractor.",
      },
      {
        id: "d1-fields-motion-m6-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Fleming's left-hand rule for into-page electron",
        question:
          "A uniform magnetic field points horizontally to the **right** in the plane of the page. An electron enters the region moving perpendicularly **into the page**. What is the initial direction of the magnetic force on the electron?",
        options: [
          "Downwards in the plane of the page",
          "Upwards in the plane of the page",
          "Horizontally to the left in the plane of the page",
          "Perpendicularly out of the page towards the viewer",
        ],
        answerIndex: 1,
        hints: [
          "Because the electron is negatively charged, reverse its velocity: conventional current points **out of the page**.",
          "Apply Fleming's left-hand rule: first finger to the right, second finger out of the page towards you.",
        ],
        explanation:
          "An electron travelling into the page is equivalent to conventional current pointing **out of the page**. Applying Fleming's left-hand rule with first finger ({{B}}) to the right and second finger ({{I}}) out of the page makes the thumb point **upwards in the plane of the page**. Forgetting to reverse the electron's velocity yields downwards.",
      },
      {
        id: "d1-fields-motion-m6-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Describe",
        guideRef: "motion-em-fields",
        strategy: "Magnetic forces on a rectangular current coil",
        question:
          "A flat rectangular coil ABCD carrying a steady current lies in the plane of a uniform magnetic field {{B}} directed from left to right, with sides AB and CD parallel to {{B}} and sides BC and DA perpendicular to {{B}}. Which statement correctly describes the magnetic forces on the four sides?",
        options: [
          "All four sides experience equal outward forces stretching the coil in its plane",
          "Sides AB and CD experience opposite forces out of the page while BC and DA feel zero force",
          "All four sides experience zero net magnetic force because the coil is a closed loop",
          "Sides AB and CD feel zero force while BC and DA feel equal opposite forces perpendicular to the page",
        ],
        answerIndex: 3,
        hints: [
          "Evaluate {{F = B I L sin θ}} for sides parallel to {{B}} ({{θ = 0°}} or {{180°}}) versus sides perpendicular to {{B}} ({{θ = 90°}}).",
          "Check the opposite current directions along BC and DA using Fleming's left-hand rule.",
        ],
        explanation:
          "Along sides AB and CD, the current is parallel or antiparallel to {{B}} ({{sin 0° = sin 180° = 0}}), so both experience **zero** magnetic force. Sides BC and DA carry equal currents in opposite directions perpendicular to {{B}}, so they experience equal-magnitude opposite forces perpendicular to the plane of the coil (one into the page, one out of the page), creating a turning couple. Assuming zero total force means zero force on every side misses the rotational torque.",
      },
      {
        id: "d1-fields-motion-m6-q19",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "motion-em-fields",
        strategy: "Charge moving parallel to a current wire",
        question:
          "A long straight horizontal wire carries a steady conventional current to the **right**. Directly **above** the wire, a proton moves horizontally to the **right**, parallel to the wire. What is the direction of the magnetic force exerted on the proton by the wire's magnetic field?",
        options: [
          "Vertically upwards away from the wire",
          "Perpendicularly into the page away from the viewer",
          "Vertically downwards towards the wire",
          "Horizontally to the left opposing the proton's motion",
        ],
        answerIndex: 2,
        hints: [
          "Use the right-hand grip rule on the wire to find the direction of {{B}} directly above the wire (out of the page).",
          "Apply Fleming's left-hand rule to the proton (or note that a proton moving right is a parallel current in the same direction!).",
        ],
        explanation:
          "By the right-hand grip rule (thumb right), the wire's magnetic field above the wire points **out of the page**. Applying Fleming's left-hand rule to the proton (first finger out of the page, second finger to the right) gives a thumb pointing **vertically downwards towards the wire** — matching the rule that parallel currents in the same direction attract. Confusing parallel-current attraction with like-charge electrostatic repulsion yields upwards.",
      },
      {
        id: "d1-fields-motion-m6-q20",
        kind: "mcq",
        level: "SL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Net magnetic force on middle of three parallel wires",
        question:
          "Three long straight parallel wires lie in the same plane: Wire 1 at {{x = 0}} carries {{2.0}} A **into** the page, Wire 2 at {{x = 0.10}} m carries {{3.0}} A **into** the page, and Wire 3 at {{x = 0.20}} m carries {{4.0}} A **out of** the page ({{μ_0 = 4 pi * 10^(-7)}} T m A⁻¹). What are the magnitude and direction of the net magnetic force per unit length on Wire 2?",
        options: [
          "{{3.6 * 10^(-5)}} N m⁻¹ towards Wire 1",
          "{{1.2 * 10^(-5)}} N m⁻¹ towards Wire 1",
          "{{3.6 * 10^(-5)}} N m⁻¹ towards Wire 3",
          "{{1.2 * 10^(-5)}} N m⁻¹ towards Wire 3",
        ],
        answerIndex: 0,
        hints: [
          "Check each interaction on Wire 2 separately: parallel currents attract, antiparallel currents repel!",
          "Find which direction Wire 1 pulls Wire 2 and which direction Wire 3 pushes Wire 2 before combining {{f = μ_0 I_1 I_2 / (2 pi r)}}.",
        ],
        explanation:
          "Wire 1 and Wire 2 carry currents in the same direction, so Wire 1 **attracts** Wire 2 to the left (towards Wire 1) with {{f_12 = (2.00 * 10^(-7) * 2.0 * 3.0) / 0.10 = 1.2 * 10^(-5)}} N m⁻¹. Wire 3 and Wire 2 carry opposite currents, so Wire 3 **repels** Wire 2 also to the left (towards Wire 1) with {{f_32 = (2.00 * 10^(-7) * 4.0 * 3.0) / 0.10 = 2.4 * 10^(-5)}} N m⁻¹. Both forces reinforce to give {{3.6 * 10^(-5)}} N m⁻¹ towards Wire 1. Subtracting the two magnitudes yields the {{1.2 * 10^(-5)}} N m⁻¹ trap.",
      },
    ],
  },
];
