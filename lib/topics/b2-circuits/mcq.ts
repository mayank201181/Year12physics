import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: CURRENT, OHM'S LAW & KIRCHHOFF BASICS
  // ===========================================================================
  {
    id: "b2-circuits-m1",
    title: "Paper 1A · Set 1: Current, Ohm's Law & Kirchhoff Basics",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Charge conservation & SI time conversion",
        question:
          "A steady current of 2.5 A flows through a lamp for 4.0 minutes. What is the total electric charge that passes through the lamp?",
        options: ["600 C", "10 C", "96 C", "150 C"],
        answerIndex: 0,
        hints: [
          "Recall that electric current is the rate of charge flow: {{I = Δq / Δt}}.",
          "Convert 4.0 minutes into SI base seconds ({{4.0 * 60 = 240}} s) before multiplying by 2.5 A.",
        ],
        explanation:
          "Convert time to seconds first: {{Δt = 4.0 * 60 = 240}} s. Then {{Δq = I Δt = 2.5 * 240 = 600}} C. Forgetting to convert minutes to seconds gives the tempting trap of 10 C.",
      },
      {
        id: "b2-circuits-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Definition of potential difference",
        question:
          "How much electrical energy is transferred to thermal energy when 4.0 C of charge passes through a resistor with a potential difference of 15 V across it?",
        options: ["3.75 J", "60 J", "19 J", "240 J"],
        answerIndex: 1,
        hints: [
          "Potential difference is energy transferred per unit charge: {{V = W / q}}.",
          "Rearrange to {{W = V q}} and substitute 15 V and 4.0 C.",
        ],
        explanation:
          "Since {{V = W / q}}, the energy transferred is {{W = V q = 15 * 4.0 = 60}} J. Dividing 15 by 4.0 gives 3.75 J, which confuses the equation with {{W = V / q}}.",
      },
      {
        id: "b2-circuits-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "current-pd-ohm",
        strategy: "Drift velocity proportionality",
        question:
          "Two copper wires P and Q are joined end-to-end in series and carry the same steady current. Wire Q has twice the diameter of wire P. What is the ratio {{v_Q / v_P}} of the mean electron drift speeds?",
        options: ["4.0", "2.0", "0.25", "0.50"],
        answerIndex: 2,
        hints: [
          "Both wires are copper (same {{n}} and {{q}}) and in series (same {{I}}). Use {{I = n A v q}}.",
          "How does cross-sectional area {{A = π d^2 / 4}} change when diameter doubles?",
          "Since {{A_Q = 4 A_P}} and {{v ∝ 1 / A}}, find {{v_Q / v_P}}.",
        ],
        explanation:
          "From {{I = n A v q}} with identical {{I}}, {{n}}, and {{q}}, drift speed satisfies {{v ∝ 1/A ∝ 1/d^2}}. Doubling the diameter quadruples the area, so the electrons drift at one quarter the speed: {{v_Q / v_P = 0.25}}. Choosing 0.50 forgets that area depends on diameter squared.",
      },
      {
        id: "b2-circuits-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "current-pd-ohm",
        strategy: "Point-ratio definition of resistance",
        question:
          "At a potential difference of 8.0 V, the current in a filament lamp is 0.50 A, and the tangent to its I–V graph at that point has a gradient of 0.025 A V⁻¹. What is the resistance of the lamp at 8.0 V?",
        options: ["40 Ω", "4.0 Ω", "0.20 Ω", "16 Ω"],
        answerIndex: 3,
        hints: [
          "Does resistance on a non-ohmic I–V curve depend on the local tangent slope or on the coordinates {{(V, I)}}?",
          "Apply the fundamental definition {{R = V / I}} directly at the operating point.",
        ],
        explanation:
          "Resistance at any point on an I–V graph is ALWAYS the coordinate ratio {{R = V / I = 8.0 / 0.50 = 16}} Ω. Taking the reciprocal of the tangent gradient ({{1 / 0.025 = 40}} Ω) is a classic IB trap that gives differential resistance, not the component's actual resistance.",
      },
      {
        id: "b2-circuits-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Resistivity geometric scaling",
        question:
          "Wire X of length {{L}} and diameter {{d}} has a resistance of 12 Ω. Wire Y, made from the same alloy at the same temperature, has length {{3L}} and diameter {{2d}}. What is the resistance of wire Y?",
        options: ["18 Ω", "9.0 Ω", "6.0 Ω", "4.5 Ω"],
        answerIndex: 1,
        hints: [
          "Write {{R = ρ L / A}} with {{A = π d^2 / 4}}, so {{R ∝ L / d^2}}.",
          "Tripling length multiplies {{R}} by 3; doubling diameter divides {{R}} by {{2^2 = 4}}.",
        ],
        explanation:
          "Since {{R ∝ L / d^2}}, scaling length by 3 and diameter by 2 multiplies resistance by {{3 / 2^2 = 3/4}}. Thus {{R_Y = (3/4) * 12 = 9.0}} Ω. Getting 18 Ω comes from dividing by 2 instead of {{2^2}}.",
      },
      {
        id: "b2-circuits-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "current-pd-ohm",
        strategy: "Constant-volume stretching",
        question:
          "A uniform metal wire of resistance 5.0 Ω is drawn uniformly through a die until its length triples, with no change in volume or resistivity. What is its new resistance?",
        options: ["10 Ω", "15 Ω", "45 Ω", "25 Ω"],
        answerIndex: 2,
        hints: [
          "Volume {{A L}} stays constant as the wire is stretched.",
          "If {{L}} triples, the cross-sectional area {{A}} must shrink to {{A / 3}}.",
          "Substitute {{3L}} and {{A / 3}} into {{R = ρ L / A}}.",
        ],
        explanation:
          "Because volume {{A L}} is conserved, tripling the length divides the cross-sectional area by 3. Therefore {{R' = ρ(3L)/(A/3) = 9 ρ L / A = 9 * 5.0 = 45}} Ω. Choosing 15 Ω ignores the simultaneous thinning of the wire.",
      },
      {
        id: "b2-circuits-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Conservation principles behind Kirchhoff's laws",
        question:
          "Which pairing correctly states the conservation laws underlying Kirchhoff's first (junction) law and second (loop) law?",
        options: [
          "Junction: conservation of energy; Loop: conservation of charge",
          "Junction: conservation of momentum; Loop: conservation of energy",
          "Junction: conservation of charge; Loop: conservation of power",
          "Junction: conservation of charge; Loop: conservation of energy",
        ],
        answerIndex: 3,
        hints: [
          "Current is charge per second, so {{ΣI = 0}} at a node prevents charge from accumulating or vanishing.",
          "Potential difference is energy per coulomb, so {{ΣV = 0}} around a loop balances energy gained and lost.",
        ],
        explanation:
          "Kirchhoff's junction rule ({{ΣI = 0}}) expresses conservation of electric charge, while Kirchhoff's loop rule ({{ΣV = 0}}) expresses conservation of energy around any closed path. Swapping the two is a common memory slip.",
      },
      {
        id: "b2-circuits-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Inside-out network reduction",
        question:
          "Three identical 6.0 Ω resistors are wired so that two are in parallel with each other, and this parallel pair is in series with the third resistor. What is the equivalent resistance of the network?",
        options: ["9.0 Ω", "18 Ω", "2.0 Ω", "4.0 Ω"],
        answerIndex: 0,
        hints: [
          "First find the equivalent resistance of two identical 6.0 Ω resistors in parallel.",
          "Add the third 6.0 Ω resistor in series with that parallel result.",
        ],
        explanation:
          "Two 6.0 Ω resistors in parallel give {{R_p = 6.0 / 2 = 3.0}} Ω. Adding the third 6.0 Ω resistor in series gives {{R_(\"tot\") = 3.0 + 6.0 = 9.0}} Ω. By contrast, 2.0 Ω is all three in parallel and 18 Ω is all three in series.",
      },
      {
        id: "b2-circuits-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Inverse-resistance current division",
        question:
          "A 4.0 Ω resistor and a 12.0 Ω resistor are connected in parallel, and a total current of 4.0 A enters the combination. What is the current through the 4.0 Ω resistor?",
        options: ["1.0 A", "2.0 A", "3.0 A", "3.5 A"],
        answerIndex: 2,
        hints: [
          "Both resistors share the same potential difference, so the smaller resistance carries the larger share of current.",
          "Find {{R_p = (4.0 * 12.0)/(4.0 + 12.0) = 3.0}} Ω, then compute {{V = I R_p}} and {{I_4 = V / 4.0}}.",
        ],
        explanation:
          "The equivalent parallel resistance is {{R_p = (4.0 * 12.0)/(4.0 + 12.0) = 3.0}} Ω, so the shared p.d. is {{V = 4.0 * 3.0 = 12}} V. Hence {{I_4 = 12 / 4.0 = 3.0}} A (with 1.0 A flowing in the 12.0 Ω branch; picking 1.0 A confuses the two branches).",
      },
      {
        id: "b2-circuits-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "emf-internal-resistance",
        strategy: "IB definition of EMF vs p.d.",
        question:
          "Which statement accurately defines the electromotive force (EMF) of an electrical cell?",
        options: [
          "The electrostatic force pushing each free electron around an open circuit loop",
          "The electrical energy converted into thermal energy per unit charge across the load",
          "The maximum electrical power delivered to an external resistor during a short circuit",
          "The non-electrical energy converted to electrical energy per unit charge by the cell",
        ],
        answerIndex: 3,
        hints: [
          "Despite the word 'force' in its historical name, EMF is measured in volts (joules per coulomb), not newtons.",
          "Focus on the direction of energy conversion inside the source: chemical (non-electrical) → electrical.",
        ],
        explanation:
          "EMF ({{ε}}) is defined as the total non-electrical energy (such as chemical energy) converted to electrical energy per unit charge passing through the source. Energy transferred *out* of electrical form across the load defines potential difference, not EMF.",
      },
      {
        id: "b2-circuits-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Terminal p.d. equation",
        question:
          "A battery of EMF 6.0 V and internal resistance 0.50 Ω supplies a steady current of 2.4 A to an external circuit. What is the terminal potential difference across the battery?",
        options: ["4.8 V", "7.2 V", "3.6 V", "5.5 V"],
        answerIndex: 0,
        hints: [
          "Calculate the lost volts {{I r}} dropped across the internal resistance.",
          "Subtract lost volts from the EMF using {{V = ε - I r}}.",
        ],
        explanation:
          "The lost volts across the internal resistance are {{I r = 2.4 * 0.50 = 1.2}} V, leaving terminal p.d. {{V = 6.0 - 1.2 = 4.8}} V. Adding 1.2 V to get 7.2 V applies only when a cell is being *charged*, not discharged.",
      },
      {
        id: "b2-circuits-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "emf-internal-resistance",
        strategy: "Interpreting intercepts of a V–I graph",
        question:
          "A linear graph of terminal potential difference {{V}} against current {{I}} for a real cell has a vertical-axis intercept of 1.50 V and a horizontal-axis intercept of 3.0 A. What are the EMF and internal resistance of the cell?",
        options: [
          "EMF = 1.50 V and internal resistance = 2.0 Ω",
          "EMF = 1.50 V and internal resistance = 0.50 Ω",
          "EMF = 3.0 V and internal resistance = 0.50 Ω",
          "EMF = 1.50 V and internal resistance = 4.5 Ω",
        ],
        answerIndex: 1,
        hints: [
          "Compare {{V = ε - I r}} with {{y = c + m x}}.",
          "The y-intercept gives {{ε}} directly, and the magnitude of the slope is {{r = ΔV / ΔI = ε / I_(\"sc\")}}.",
        ],
        explanation:
          "At {{I = 0}}, {{V = ε = 1.50}} V. At {{V = 0}}, {{I_(\"sc\") = ε / r = 3.0}} A, so {{r = 1.50 / 3.0 = 0.50}} Ω. Dividing 3.0 by 1.50 gives the reciprocal trap of 2.0 Ω.",
      },
      {
        id: "b2-circuits-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Potential divider formula",
        question:
          "An ideal 12.0 V supply is connected across two resistors {{R_1 = 3.0}} kΩ and {{R_2 = 9.0}} kΩ in series. What is the unloaded potential difference across {{R_2}}?",
        options: ["9.0 V", "3.0 V", "4.0 V", "8.0 V"],
        answerIndex: 0,
        hints: [
          "Use {{V_2 = V_(\"in\") * R_2 / (R_1 + R_2)}}.",
          "Since {{R_2}} is three quarters of the total 12.0 kΩ resistance, it receives three quarters of 12.0 V.",
        ],
        explanation:
          "{{V_2 = 12.0 * 9.0 / (3.0 + 9.0) = 12.0 * 9.0 / 12.0 = 9.0}} V. Choosing 3.0 V gives the potential difference across {{R_1}} instead of {{R_2}}.",
      },
      {
        id: "b2-circuits-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "potential-dividers-sensors",
        strategy: "Cause-and-effect chain for NTC thermistor",
        question:
          "An NTC thermistor is wired in series with a fixed resistor across an ideal 6.0 V battery. As the temperature of the thermistor increases, what happens to the circuit current and the p.d. across the fixed resistor?",
        options: [
          "Current increases and p.d. across the fixed resistor decreases",
          "Current increases and p.d. across the fixed resistor increases",
          "Current decreases and p.d. across the fixed resistor increases",
          "Current decreases and p.d. across the fixed resistor decreases",
        ],
        answerIndex: 1,
        hints: [
          "Recall how an NTC (negative temperature coefficient) thermistor's resistance responds to rising temperature.",
          "Lower total resistance increases series current {{I}}, and for the fixed resistor {{V_(\"fixed\") = I R_(\"fixed\")}}.",
        ],
        explanation:
          "Warming an NTC thermistor decreases its resistance, lowering total circuit resistance and increasing the current {{I}}. Because {{R_(\"fixed\")}} is constant, {{V_(\"fixed\") = I R_(\"fixed\")}} increases (while {{V_(\"therm\")}} decreases so their sum stays 6.0 V).",
      },
      {
        id: "b2-circuits-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "current-pd-ohm",
        strategy: "Power at constant voltage",
        question:
          "Lamp A (rated 60 W at 240 V) and Lamp B (rated 120 W at 240 V) are connected in parallel across a 240 V supply. Which comparison of Lamp B relative to Lamp A is correct?",
        options: [
          "Lamp B has twice the resistance and carries half the current",
          "Lamp B has twice the resistance and carries twice the current",
          "Lamp B has half the resistance and carries twice the current",
          "Lamp B has half the resistance and carries half the current",
        ],
        answerIndex: 2,
        hints: [
          "In parallel, both lamps receive the same 240 V, so use {{P = V^2 / R}} and {{P = V I}}.",
          "Higher power at the same voltage requires a *smaller* resistance and a *larger* current.",
        ],
        explanation:
          "At 240 V, {{R = V^2 / P}}, so doubling rated power halves resistance ({{R_B = 480}} Ω vs {{R_A = 960}} Ω), and {{I = P / V}} doubles current ({{I_B = 0.50}} A vs {{I_A = 0.25}} A). Assuming higher wattage means higher resistance confuses parallel with series.",
      },
      {
        id: "b2-circuits-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "current-pd-ohm",
        strategy: "Conventional current vs electron drift speed",
        question:
          "When a switch closes in a copper circuit containing a DC battery and a lamp, the lamp lights almost instantaneously even though conduction electrons drift at only about {{10^(-4)}} m s⁻¹. Which statement correctly describes the electron motion and why the lamp lights immediately?",
        options: [
          "Electrons drift from + to − around the external wire while energy travels at the drift speed",
          "Electrons drift from − to + at nearly the speed of light as soon as the switch closes",
          "Positive metal ions drift rapidly from + to − while electrons remain stationary in the lattice",
          "Electrons drift slowly from − to +, while the electric field sets free electrons moving almost at once",
        ],
        answerIndex: 3,
        hints: [
          "Free conduction electrons are negatively charged, so they are repelled from the negative terminal toward the positive terminal.",
          "Think of a hose already full of water: turning the tap sends a pressure wave along the hose immediately, even though individual water molecules move slowly.",
        ],
        explanation:
          "Negatively charged conduction electrons drift slowly from `−` to `+` (opposite to conventional current), while the electric field propagates along the wire at nearly the speed of light so electrons already inside the lamp filament start drifting immediately. Claiming electrons themselves travel at light speed confuses signal propagation with drift velocity.",
      },
      {
        id: "b2-circuits-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Combining charge quantization with V = W / q",
        question:
          "When {{5.0 * 10^18}} electrons pass through an electric motor, 9.6 J of electrical energy is transferred to mechanical and thermal energy. What is the potential difference across the motor? (Use {{e = 1.60 * 10^(-19)}} C.)",
        options: ["12 V", "7.7 V", "6.0 V", "24 V"],
        answerIndex: 0,
        hints: [
          "First calculate the total electric charge using {{q = N e}}.",
          "Apply the definition of potential difference {{V = W / q}} with {{W = 9.6}} J.",
        ],
        explanation:
          "Total charge is {{q = (5.0 * 10^18) * (1.60 * 10^(-19)) = 0.80}} C. Potential difference is {{V = W / q = 9.6 / 0.80 = 12}} V. Multiplying 9.6 J by 0.80 C produces the common rearrangement trap of 7.7 V.",
      },
      {
        id: "b2-circuits-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "current-pd-ohm",
        strategy: "Checking axis orientation on non-ohmic graphs",
        question:
          "A student plots potential difference {{V}} on the vertical axis against current {{I}} on the horizontal axis for a tungsten filament lamp. As current increases from zero, how does the shape of this {{V–I}} graph behave?",
        options: [
          "A curve through the origin whose gradient decreases and flattens as current rises",
          "A curve through the origin whose gradient increases and becomes steeper as current rises",
          "A straight line through the origin with a constant positive gradient at all currents",
          "A horizontal line at zero voltage until a threshold current of 0.70 A is reached",
        ],
        answerIndex: 1,
        hints: [
          "Check which quantity is on the vertical axis here: {{V}} is vertical and {{I}} is horizontal, so {{V / I = R}} grows as the filament heats up.",
          "Because higher current raises temperature and resistance, {{V}} must rise faster than {{I}}.",
        ],
        explanation:
          "Heating increases the tungsten filament's resistance {{R = V / I}}. On a {{V}} (vertical) against {{I}} (horizontal) plot, larger {{V / I}} means the curve passes through the origin and bends upward with an increasing gradient. Expecting a flattening curve is the classic trap of memorising the standard {{I–V}} plot without checking the swapped axes.",
      },
      {
        id: "b2-circuits-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Ideal battery as a constant-voltage source",
        question:
          "A single 12 Ω resistor is connected across an ideal 6.0 V battery (negligible internal resistance). A second 12 Ω resistor is then connected in parallel with the first. What happens to the current in the original 12 Ω resistor and the total current leaving the battery?",
        options: [
          "Original resistor current halves; total battery current stays unchanged",
          "Original resistor current halves; total battery current doubles",
          "Original resistor current doubles; total battery current doubles",
          "Original resistor current stays unchanged; total battery current doubles",
        ],
        answerIndex: 3,
        hints: [
          "An ideal battery maintains a fixed 6.0 V across every branch connected directly to its terminals.",
          "Calculate the current in the first resistor before and after adding the parallel branch using {{I = V / R}}.",
        ],
        explanation:
          "An ideal battery is a constant-voltage source, so the p.d. across the original 12 Ω resistor remains 6.0 V and its current stays at 0.50 A. Adding the second identical branch draws an extra 0.50 A, doubling total battery current to 1.0 A. Thinking the original current halves wrongly treats the battery as a constant-current source.",
      },
      {
        id: "b2-circuits-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Parallel paths around a closed wire loop",
        question:
          "A uniform resistance wire of total resistance 24 Ω is joined end-to-end to form a closed square loop ABCD. What is the equivalent resistance measured between two adjacent corners A and B?",
        options: ["6.0 Ω", "12 Ω", "4.5 Ω", "8.0 Ω"],
        answerIndex: 2,
        hints: [
          "Each of the four equal sides of the square has resistance {{24 / 4 = 6.0}} Ω.",
          "Between A and B, current can flow directly along side AB (6.0 Ω) OR around the other three sides in series (18 Ω) in parallel.",
        ],
        explanation:
          "Side AB has resistance 6.0 Ω, while the remaining three sides ADCB in series have resistance {{3 * 6.0 = 18}} Ω. Because these two paths connect A and B in parallel, {{R_(\"AB\") = (6.0 * 18) / (6.0 + 18) = 108 / 24 = 4.5}} Ω. Choosing 6.0 Ω ignores the parallel path around the rest of the square.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: NETWORKS, INTERNAL RESISTANCE & POWER
  // ===========================================================================
  {
    id: "b2-circuits-m2",
    title: "Paper 1A · Set 2: Networks, Internal Resistance & Power",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Power ratio in series (same current)",
        question:
          "Two resistors with constant resistances {{R_A = 960}} Ω and {{R_B = 480}} Ω are connected in series across a 240 V supply. What is the ratio {{P_A / P_B}} of the powers dissipated in them?",
        options: ["0.25", "0.50", "1.0", "2.0"],
        answerIndex: 3,
        hints: [
          "In series, which electrical quantity is identical for both resistors?",
          "Use {{P = I^2 R}} so that {{I^2}} cancels out in the ratio {{P_A / P_B}}.",
        ],
        explanation:
          "Series resistors carry identical current {{I}}, so {{P = I^2 R}} gives {{P_A / P_B = R_A / R_B = 960 / 480 = 2.0}}. Picking 0.50 mistakenly applies the parallel constant-voltage formula {{P = V^2 / R}}.",
      },
      {
        id: "b2-circuits-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "current-pd-ohm",
        strategy: "Microscopic model of metallic resistance",
        question:
          "Which microscopic statement best explains why the resistance of a tungsten lamp filament increases as its temperature rises?",
        options: [
          "Positive lattice ions vibrate with larger amplitude, increasing electron collision frequency",
          "Free conduction electrons lose electric charge at high temperature, lowering total current",
          "The number density of free conduction electrons drops rapidly as thermal energy increases",
          "Thermal expansion shrinks the wire length dramatically while tripling its cross-sectional area",
        ],
        answerIndex: 0,
        hints: [
          "In a metal, free electron density {{n}} barely changes with temperature.",
          "Think about how hotter lattice ions impede the drift of conduction electrons.",
        ],
        explanation:
          "As temperature rises in a metal, positive lattice ions oscillate with greater amplitude, increasing the rate of scattering collisions with drifting electrons and increasing resistivity. Electron charge is invariant and metallic {{n}} stays virtually constant.",
      },
      {
        id: "b2-circuits-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Quantization of charge in current",
        question:
          "An electron beam produces a steady current of 3.2 mA. How many electrons strike the target every second? (Elementary charge {{e = 1.6 * 10^(-19)}} C.)",
        options: [
          "{{2.0 * 10^19}}",
          "{{2.0 * 10^16}}",
          "{{5.0 * 10^15}}",
          "{{5.1 * 10^(-22)}}",
        ],
        answerIndex: 1,
        hints: [
          "Convert 3.2 mA to amperes: {{3.2 * 10^(-3)}} A = {{3.2 * 10^(-3)}} C s⁻¹.",
          "Divide the charge per second by the charge of one electron, {{1.6 * 10^(-19)}} C.",
        ],
        explanation:
          "Number of electrons per second is {{N / t = I / e = (3.2 * 10^(-3)) / (1.6 * 10^(-19)) = 2.0 * 10^16}}. Getting {{2.0 * 10^19}} forgets the milli prefix ({{10^(-3)}}).",
      },
      {
        id: "b2-circuits-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Three-branch parallel reduction",
        question:
          "A 2.0 Ω resistor is connected in series with a parallel block made of three resistors: 6.0 Ω, 6.0 Ω, and 3.0 Ω. What is the total equivalent resistance?",
        options: ["17 Ω", "2.7 Ω", "3.5 Ω", "5.0 Ω"],
        answerIndex: 2,
        hints: [
          "Compute {{1 / R_p = 1/6.0 + 1/6.0 + 1/3.0}} using a common denominator of 6.",
          "Invert {{1 / R_p}} to obtain {{R_p}}, then add the 2.0 Ω series resistor.",
        ],
        explanation:
          "For the parallel block, {{1 / R_p = 1/6 + 1/6 + 2/6 = 4/6 = 2/3}}, so {{R_p = 1.5}} Ω. Adding the 2.0 Ω series resistor yields {{R_(\"tot\") = 2.0 + 1.5 = 3.5}} Ω. Forgetting to invert {{2/3}} produces the trap value {{2.0 + 0.67 ≈ 2.7}} Ω.",
      },
      {
        id: "b2-circuits-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Kirchhoff's junction rule",
        question:
          "Four wires meet at a circuit junction. Currents of 3.5 A and 1.8 A flow into the junction, while a current of 4.1 A flows out along the third wire. What is the current in the fourth wire?",
        options: [
          "1.2 A flowing into the junction",
          "1.2 A flowing out of the junction",
          "9.4 A flowing out of the junction",
          "2.4 A flowing into the junction",
        ],
        answerIndex: 1,
        hints: [
          "Sum all currents entering the junction and compare with currents leaving.",
          "Total entering is {{3.5 + 1.8 = 5.3}} A, which exceeds 4.1 A leaving.",
        ],
        explanation:
          "By Kirchhoff's junction rule, {{ΣI_(\"in\") = ΣI_(\"out\")}}. Total incoming current is {{3.5 + 1.8 = 5.3}} A, so the fourth wire must carry {{5.3 - 4.1 = 1.2}} A **out** of the junction to conserve charge.",
      },
      {
        id: "b2-circuits-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Non-ideal voltmeter loading",
        question:
          "Two 20 kΩ resistors are connected in series across an ideal 12.0 V cell. A non-ideal voltmeter of resistance 20 kΩ is connected across one of the resistors. What reading does the voltmeter show?",
        options: ["6.0 V", "8.0 V", "3.0 V", "4.0 V"],
        answerIndex: 3,
        hints: [
          "A real voltmeter acts as a resistor wired in parallel with the component it measures.",
          "Combine the 20 kΩ voltmeter in parallel with the 20 kΩ resistor ({{R_p = 10}} kΩ), then apply the potential divider formula.",
        ],
        explanation:
          "The 20 kΩ voltmeter in parallel with the 20 kΩ resistor gives {{R_p = 10}} kΩ, now in series with the other 20 kΩ resistor. Thus the voltmeter reads {{12.0 * 10 / (20 + 10) = 4.0}} V — significantly below the unloaded 6.0 V.",
      },
      {
        id: "b2-circuits-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "External parallel load with real cell",
        question:
          "A battery of EMF 15.0 V and internal resistance 1.0 Ω is connected across two 8.0 Ω resistors wired in parallel. What total current flows through the battery?",
        options: ["3.0 A", "0.88 A", "1.67 A", "3.75 A"],
        answerIndex: 0,
        hints: [
          "Find the equivalent resistance of the external parallel pair first: {{R_(\"ext\") = 8.0 / 2}}.",
          "Add internal resistance {{r = 1.0}} Ω to {{R_(\"ext\")}} before applying {{I = ε / (R_(\"ext\") + r)}}.",
        ],
        explanation:
          "Two 8.0 Ω resistors in parallel have {{R_(\"ext\") = 4.0}} Ω. Including internal resistance gives {{R_(\"tot\") = 4.0 + 1.0 = 5.0}} Ω, so {{I = 15.0 / 5.0 = 3.0}} A. Omitting {{r}} yields the distractor 3.75 A.",
      },
      {
        id: "b2-circuits-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Opposing cells in series",
        question:
          "Cell 1 (EMF 6.0 V, internal resistance 0.8 Ω) and Cell 2 (EMF 2.0 V, internal resistance 0.4 Ω) are connected in series with opposing polarities across a 6.8 Ω external resistor. What is the circuit current?",
        options: ["1.0 A", "0.56 A", "0.50 A", "0.59 A"],
        answerIndex: 2,
        hints: [
          "Opposing cells subtract EMFs: {{ε_(\"net\") = 6.0 - 2.0}}.",
          "Do internal resistances subtract or add when a cell is reversed? Resistance ALWAYS adds!",
        ],
        explanation:
          "Net EMF is {{6.0 - 2.0 = 4.0}} V, while total resistance is {{6.8 + 0.8 + 0.4 = 8.0}} Ω because internal resistances always add regardless of polarity. Hence {{I = 4.0 / 8.0 = 0.50}} A. Subtracting {{r_2}} mistakenly gives 0.56 A.",
      },
      {
        id: "b2-circuits-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Maximum power transfer condition",
        question:
          "A real cell of EMF 8.0 V and internal resistance 2.0 Ω is connected to a variable load resistor {{R}}. What is the maximum possible power that can be dissipated in {{R}}?",
        options: ["32 W", "16 W", "8.0 W", "4.0 W"],
        answerIndex: 2,
        hints: [
          "Maximum power is transferred to the external load when {{R = r}}.",
          "Set {{R = 2.0}} Ω, find {{I = ε / (R + r)}}, and calculate {{P = I^2 R}} (or use {{ε^2 / (4r)}}).",
        ],
        explanation:
          "Maximum load power occurs when {{R = r = 2.0}} Ω, giving {{I = 8.0 / 4.0 = 2.0}} A and {{P_(\"max\") = I^2 R = 2.0^2 * 2.0 = 8.0}} W. Calculating {{ε^2 / r = 32}} W gives the total short-circuit internal heating, not load power.",
      },
      {
        id: "b2-circuits-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Charging a rechargeable cell",
        question:
          "A 12.0 V rechargeable battery with internal resistance 0.25 Ω is charged by a 14.5 V power supply of negligible internal resistance. What charging current flows into the battery?",
        options: ["58 A", "10 A", "48 A", "106 A"],
        answerIndex: 1,
        hints: [
          "During charging, the charger pushes current against the battery's EMF: {{V_(\"charger\") = ε + I r}}.",
          "Solve {{14.5 - 12.0 = I * 0.25}} for {{I}}.",
        ],
        explanation:
          "The net driving voltage pushing current through the 0.25 Ω internal resistance is {{14.5 - 12.0 = 2.5}} V, so {{I = 2.5 / 0.25 = 10}} A. Adding the two voltages instead of subtracting gives the large trap of 106 A.",
      },
      {
        id: "b2-circuits-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Electrical transfer efficiency",
        question:
          "A battery with internal resistance 0.50 Ω powers an external resistor of resistance 4.5 Ω. What percentage of the battery's total chemical power is transferred to the external resistor?",
        options: ["10%", "11%", "89%", "90%"],
        answerIndex: 3,
        hints: [
          "Both {{R}} and {{r}} carry the same current {{I}}, so {{η = I^2 R / (I^2 (R + r))}}.",
          "Evaluate {{R / (R + r)}} and convert to a percentage.",
        ],
        explanation:
          "Efficiency is {{η = R / (R + r) = 4.5 / (4.5 + 0.50) = 4.5 / 5.0 = 0.90 = 90%}}. The remaining 10% is dissipated as thermal energy inside the battery.",
      },
      {
        id: "b2-circuits-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "emf-internal-resistance",
        strategy: "Impact of adding parallel load on a real cell",
        question:
          "Two identical lamps L₁ and L₂ are wired in parallel across a real cell that has significant internal resistance {{r}}. Initially only L₁ is switched ON. When L₂ is switched ON, what happens to the cell's terminal p.d. and the brightness of L₁?",
        options: [
          "Terminal p.d. decreases and L₁ becomes dimmer",
          "Terminal p.d. stays constant and L₁ keeps the same brightness",
          "Terminal p.d. decreases and L₁ becomes brighter",
          "Terminal p.d. increases and L₁ becomes brighter",
        ],
        answerIndex: 0,
        hints: [
          "Switching on a parallel branch reduces the external resistance {{R_(\"ext\")}}, increasing total current {{I}} from the cell.",
          "Use {{V = ε - I r}} to see what happens to the terminal p.d. applied across L₁.",
        ],
        explanation:
          "Adding L₂ in parallel lowers external resistance, so total current {{I}} drawn from the cell increases. Larger lost volts {{I r}} reduce terminal p.d. {{V = ε - I r}}, so L₁ receives less voltage and dims — exactly like car headlights during ignition.",
      },
      {
        id: "b2-circuits-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "potential-dividers-sensors",
        strategy: "Sensor output placement logic",
        question:
          "An LDR is wired in series with a fixed resistor {{R}} across an ideal 10 V supply. To make the output potential difference {{V_(\"out\")}} increase as the room gets darker, where must {{V_(\"out\")}} be connected?",
        options: [
          "Across the fixed resistor R so V_out tracks the rising circuit current",
          "Across both the LDR and the fixed resistor together across the supply",
          "In series between the LDR and the fixed resistor using a low-resistance wire",
          "Across the LDR so V_out rises as the LDR resistance increases in darkness",
        ],
        answerIndex: 3,
        hints: [
          "In darkness, fewer photons strike the LDR, so its resistance increases sharply.",
          "In a series potential divider, the component whose resistance grows takes a larger share of the supply voltage.",
        ],
        explanation:
          "As ambient light falls, the LDR's resistance increases, so its fractional share {{R_(\"LDR\") / (R + R_(\"LDR\"))}} of the 10 V supply increases. Measuring {{V_(\"out\")}} across the LDR therefore makes {{V_(\"out\")}} rise in darkness.",
      },
      {
        id: "b2-circuits-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Uniform potentiometer wire ratio",
        question:
          "A uniform 1.00 m resistance wire of total resistance 20 Ω is connected across an ideal 5.0 V supply. A sliding contact sits 30 cm from the 0 V end. What is the unloaded output p.d. between the slider and the 0 V end?",
        options: ["3.5 V", "2.0 V", "1.5 V", "0.60 V"],
        answerIndex: 2,
        hints: [
          "For a uniform wire, resistance is directly proportional to length ({{R ∝ L}}).",
          "Multiply 5.0 V by the length fraction {{(30 \" cm\") / (100 \" cm\")}}.",
        ],
        explanation:
          "Because the wire is uniform, {{V_(\"out\") = V_(\"in\") * (x / L) = 5.0 * (0.30 / 1.00) = 1.5}} V. Getting 3.5 V measures the p.d. from the slider to the +5.0 V end instead of the 0 V end.",
      },
      {
        id: "b2-circuits-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Short-circuit bypass analysis",
        question:
          "Three identical lamps X, Y, and Z are connected in series across an ideal 12 V battery. A switch S is wired directly in parallel across lamp Y. When switch S is closed, what happens to the three lamps?",
        options: [
          "All three lamps go out because the battery is short-circuited",
          "Lamp Y goes out while lamps X and Z both become brighter",
          "Lamp Y stays lit while lamps X and Z both become dimmer",
          "Lamp Y goes out while lamps X and Z keep the same brightness",
        ],
        answerIndex: 1,
        hints: [
          "Closing S creates a zero-resistance path around Y, forcing {{V_Y = 0}} V.",
          "With only X and Z remaining in series across 12 V, each receives 6 V instead of 4 V.",
        ],
        explanation:
          "The closed switch short-circuits lamp Y (zero p.d. across Y, so Y goes out) and removes Y's resistance from the loop. Total resistance drops from {{3R}} to {{2R}}, so current increases and X and Z each receive 6 V instead of 4 V, becoming brighter.",
      },
      {
        id: "b2-circuits-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Comparing rated lamps wired in series",
        question:
          "Lamp X is rated 12 V, 6.0 W and Lamp Y is rated 12 V, 18 W. Assuming their resistances stay constant at their rated values, they are connected in series across an ideal 12 V supply. What is the ratio {{P_X / P_Y}} of the powers dissipated in Lamp X and Lamp Y?",
        options: ["3.0", "0.33", "1.0", "9.0"],
        answerIndex: 0,
        hints: [
          "Find each lamp's constant resistance from its rating using {{R = V^2 / P}}.",
          "In series both lamps carry the same current {{I}}, so compare powers with {{P = I^2 R}}.",
        ],
        explanation:
          "From {{R = V^2 / P}}, {{R_X = 12^2 / 6.0 = 24}} Ω and {{R_Y = 12^2 / 18 = 8.0}} Ω. In series both carry identical current {{I}}, so {{P_X / P_Y = I^2 R_X / (I^2 R_Y) = 24 / 8.0 = 3.0}} (the lower-rated lamp glows brighter!). Choosing 0.33 mistakenly takes the ratio of rated powers 6.0 / 18 directly.",
      },
      {
        id: "b2-circuits-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Non-ideal ammeter series loading",
        question:
          "An ideal 9.0 V battery is connected in series with a 15 Ω resistor. A non-ideal ammeter of internal resistance 3.0 Ω is inserted in series to measure the current. What current does the ammeter read?",
        options: ["0.60 A", "3.0 A", "0.75 A", "0.50 A"],
        answerIndex: 3,
        hints: [
          "A real ammeter adds its own internal resistance in series with the circuit.",
          "Find the total loop resistance {{15 + 3.0}} Ω before applying {{I = V / R_(\"tot\")}}.",
        ],
        explanation:
          "Because the non-ideal ammeter is wired in series, total resistance increases to {{15 + 3.0 = 18}} Ω, so the measured current is {{I = 9.0 / 18 = 0.50}} A. Selecting 0.60 A ignores the ammeter's 3.0 Ω resistance and computes the unloaded current {{9.0 / 15}}.",
      },
      {
        id: "b2-circuits-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Open-circuit vs loaded terminal p.d.",
        question:
          "An ideal voltmeter connected across a battery reads 9.0 V when an external switch is open. When the switch closes to connect a 10 Ω load resistor across the battery, the voltmeter reading drops to 7.5 V. What is the internal resistance of the battery?",
        options: ["1.5 Ω", "0.50 Ω", "2.0 Ω", "1.7 Ω"],
        answerIndex: 2,
        hints: [
          "On open circuit with an ideal voltmeter, the reading 9.0 V equals the EMF {{ε}}.",
          "Find the load current {{I = V / R = 7.5 / 10}}, then divide the lost volts ({{9.0 - 7.5}} V) by {{I}}.",
        ],
        explanation:
          "Open-circuit p.d. gives {{ε = 9.0}} V. Under load, current is {{I = 7.5 / 10 = 0.75}} A and lost volts are {{I r = 9.0 - 7.5 = 1.5}} V, so {{r = 1.5 / 0.75 = 2.0}} Ω. Selecting 1.7 Ω comes from mistakenly calculating current as {{9.0 / 10 = 0.90}} A using EMF instead of terminal p.d.",
      },
      {
        id: "b2-circuits-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "emf-internal-resistance",
        strategy: "Series-parallel battery pack reduction",
        question:
          "Four identical cells, each of EMF 1.5 V and internal resistance 0.80 Ω, are wired as two parallel branches with two cells in series in each branch (all with matching polarity). What are the equivalent EMF and equivalent internal resistance of this battery pack?",
        options: [
          "EMF = 3.0 V and internal resistance = 0.80 Ω",
          "EMF = 3.0 V and internal resistance = 3.2 Ω",
          "EMF = 6.0 V and internal resistance = 0.80 Ω",
          "EMF = 1.5 V and internal resistance = 0.20 Ω",
        ],
        answerIndex: 0,
        hints: [
          "First combine the two series cells in one branch: both EMF and internal resistance double.",
          "Next place the two identical branches in parallel: EMF stays equal to one branch while internal resistance halves.",
        ],
        explanation:
          "Each two-cell series branch has {{ε = 2 * 1.5 = 3.0}} V and {{r = 2 * 0.80 = 1.6}} Ω. Connecting two identical branches in parallel keeps the EMF at 3.0 V and halves internal resistance to {{1.6 / 2 = 0.80}} Ω. Selecting 3.2 Ω wrongly adds all four internal resistances in series.",
      },
      {
        id: "b2-circuits-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "potential-dividers-sensors",
        strategy: "Short-circuit fault in a series potential divider",
        question:
          "Three identical 100 Ω resistors {{R_1}}, {{R_2}}, and {{R_3}} are connected in series across an ideal 12.0 V supply. An accidental wire short-circuits {{R_2}} directly across its terminals. What does an ideal voltmeter now read across {{R_1}} and across {{R_2}}?",
        options: [
          "4.0 V across R₁ and 0 V across R₂",
          "6.0 V across R₁ and 0 V across R₂",
          "0 V across R₁ and 12.0 V across R₂",
          "12.0 V across R₁ and 0 V across R₂",
        ],
        answerIndex: 1,
        hints: [
          "A zero-resistance bypass across {{R_2}} forces {{V_2 = 0}} V.",
          "With {{R_2}} bypassed, only {{R_1}} and {{R_3}} remain in series to share the 12.0 V supply.",
        ],
        explanation:
          "Short-circuiting {{R_2}} drops its p.d. to 0 V and removes its 100 Ω from the loop. The remaining identical resistors {{R_1}} and {{R_3}} divide 12.0 V equally, raising {{V_1}} from 4.0 V to 6.0 V. Predicting 0 V across {{R_1}} and 12.0 V across {{R_2}} confuses a short circuit with an open circuit.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: DIVIDERS, SENSORS & SYNTHESIS
  // ===========================================================================
  {
    id: "b2-circuits-m3",
    title: "Paper 1A · Set 3: Dividers, Sensors & Synthesis",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Loop rule with forward-biased diode",
        question:
          "A silicon diode with a constant forward voltage drop of 0.70 V is connected in series with a 220 Ω resistor across an ideal 5.1 V supply (forward bias). What is the current through the resistor?",
        options: ["23 mA", "3.2 mA", "20 mA", "26 mA"],
        answerIndex: 2,
        hints: [
          "Use Kirchhoff's loop rule to find the p.d. remaining across the 220 Ω resistor.",
          "Calculate {{I = (5.1 - 0.70) / 220}} and convert A to mA.",
        ],
        explanation:
          "The p.d. across the resistor is {{V_R = 5.1 - 0.70 = 4.4}} V, so {{I = 4.4 / 220 = 0.020}} A = 20 mA. Ignoring the 0.70 V diode threshold gives 23 mA, while adding 0.70 V gives 26 mA.",
      },
      {
        id: "b2-circuits-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Power–energy conversion",
        question:
          "An electric kettle rated at 2.4 kW operates continuously for 5.0 minutes. How much electrical energy does it transfer?",
        options: ["12 kJ", "480 kJ", "144 kJ", "720 kJ"],
        answerIndex: 3,
        hints: [
          "Convert 5.0 minutes into seconds: {{5.0 * 60 = 300}} s.",
          "Multiply power in kW (2.4 kJ s⁻¹) by 300 s.",
        ],
        explanation:
          "Using {{E = P t}}, {{E = 2.4 \" kW\" * 300 \" s\" = 720}} kJ (or 0.72 MJ). Multiplying 2.4 by 5.0 without converting minutes to seconds yields the common trap 12 kJ.",
      },
      {
        id: "b2-circuits-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Rearranging the resistivity formula",
        question:
          "A uniform cylindrical wire of length 4.0 m and cross-sectional area {{2.0 * 10^(-7)}} m² has a resistance of 3.4 Ω. What is the resistivity of the metal?",
        options: [
          "{{1.7 * 10^(-7)}} Ω m",
          "{{6.8 * 10^(-7)}} Ω m",
          "{{2.7 * 10^(-6)}} Ω m",
          "{{8.5 * 10^(-8)}} Ω m",
        ],
        answerIndex: 0,
        hints: [
          "Rearrange {{R = ρ L / A}} to isolate resistivity: {{ρ = R A / L}}.",
          "Substitute {{R = 3.4}} Ω, {{A = 2.0 * 10^(-7)}} m², and {{L = 4.0}} m.",
        ],
        explanation:
          "{{ρ = R A / L = (3.4 * 2.0 * 10^(-7)) / 4.0 = 1.7 * 10^(-7)}} Ω m. Multiplying by 4.0 instead of dividing yields {{2.7 * 10^(-6)}} Ω m.",
      },
      {
        id: "b2-circuits-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Balanced bridge symmetry",
        question:
          "Four resistors form a bridge between terminals A and B: the top branch has 4.0 Ω followed by 8.0 Ω (midpoint X), and the bottom branch has 6.0 Ω followed by 12.0 Ω (midpoint Y). A 5.0 Ω resistor connects X to Y. What is the equivalent resistance between A and B?",
        options: ["5.0 Ω", "7.2 Ω", "12.2 Ω", "30 Ω"],
        answerIndex: 1,
        hints: [
          "Compare the potential divider ratios of the top branch ({{4 : 8}}) and the bottom branch ({{6 : 12}}).",
          "Because {{V_X = V_Y}}, zero current flows through the 5.0 Ω bridge resistor — you can ignore it completely!",
          "Find the parallel combination of the top series branch (12 Ω) and bottom series branch (18 Ω).",
        ],
        explanation:
          "Since {{4.0 / 8.0 = 6.0 / 12.0 = 1/2}}, midpoints X and Y are at the exact same electric potential, so zero current passes through the 5.0 Ω resistor. The network reduces to 12 Ω in parallel with 18 Ω: {{R_(\"AB\") = (12 * 18)/(12 + 18) = 216 / 30 = 7.2}} Ω.",
      },
      {
        id: "b2-circuits-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Identical cells in parallel",
        question:
          "Two identical cells, each of EMF 1.5 V and internal resistance 0.60 Ω, are connected in parallel with matching polarity. What are the equivalent EMF and equivalent internal resistance of the combination?",
        options: [
          "EMF = 1.5 V and internal resistance = 0.30 Ω",
          "EMF = 3.0 V and internal resistance = 0.30 Ω",
          "EMF = 1.5 V and internal resistance = 1.2 Ω",
          "EMF = 3.0 V and internal resistance = 1.2 Ω",
        ],
        answerIndex: 0,
        hints: [
          "In parallel, each coulomb passes through only ONE cell, so EMF does not double.",
          "The two 0.60 Ω internal resistances sit in parallel with each other.",
        ],
        explanation:
          "Identical cells in parallel keep the same EMF (1.5 V) because every charge passes through only one cell, while their internal resistances combine in parallel to give {{0.60 / 2 = 0.30}} Ω. By contrast, connecting them in series gives 3.0 V and 1.2 Ω.",
      },
      {
        id: "b2-circuits-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Branch-current subtraction",
        question:
          "An ideal 12.0 V battery supplies a total current of 2.5 A to two resistors connected in parallel. One resistor has a value of 8.0 Ω. What is the resistance of the second resistor?",
        options: ["4.8 Ω", "6.0 Ω", "12 Ω", "16 Ω"],
        answerIndex: 2,
        hints: [
          "Both resistors have 12.0 V across them, so find the current in the 8.0 Ω branch first.",
          "Subtract that branch current from 2.5 A using Kirchhoff's junction rule, then compute {{R_2 = 12.0 / I_2}}.",
        ],
        explanation:
          "The current through the 8.0 Ω resistor is {{I_1 = 12.0 / 8.0 = 1.5}} A. By KCL, {{I_2 = 2.5 - 1.5 = 1.0}} A, so {{R_2 = 12.0 / 1.0 = 12}} Ω. Computing {{12.0 / 2.5 = 4.8}} Ω finds total parallel resistance instead of {{R_2}}.",
      },
      {
        id: "b2-circuits-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "emf-internal-resistance",
        strategy: "Extrapolating V = ε − Ir from two data points",
        question:
          "A battery's terminal p.d. is 5.4 V when the current is 1.0 A, and 4.2 V when the current is 3.0 A. What is the EMF of the battery?",
        options: ["5.4 V", "4.8 V", "6.6 V", "6.0 V"],
        answerIndex: 3,
        hints: [
          "First find internal resistance from the gradient magnitude: {{r = -(V_2 - V_1)/(I_2 - I_1)}}.",
          "Substitute {{r}} back into {{ε = V + I r}} using either data pair.",
        ],
        explanation:
          "From {{V = ε - I r}}, internal resistance is {{r = (5.4 - 4.2)/(3.0 - 1.0) = 1.2 / 2.0 = 0.60}} Ω. Therefore {{ε = 5.4 + 1.0 * 0.60 = 6.0}} V (verified by {{4.2 + 3.0 * 0.60 = 6.0}} V). Picking 5.4 V mistakes the lowest-current reading for open-circuit EMF.",
      },
      {
        id: "b2-circuits-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Internal vs external power dissipation",
        question:
          "A battery of EMF 10.0 V and internal resistance 2.0 Ω is connected across an external 3.0 Ω resistor. What power is dissipated as heat *inside* the battery?",
        options: ["12 W", "8.0 W", "20 W", "50 W"],
        answerIndex: 1,
        hints: [
          "Find the circuit current first: {{I = ε / (R + r)}}.",
          "Internal power dissipation is {{P_(\"int\") = I^2 r}}, using the internal resistance 2.0 Ω.",
        ],
        explanation:
          "Circuit current is {{I = 10.0 / (3.0 + 2.0) = 2.0}} A. Power dissipated inside the battery is {{P_(\"int\") = I^2 r = 2.0^2 * 2.0 = 8.0}} W. By comparison, 12 W is dissipated in the 3.0 Ω load and 20 W is total chemical power.",
      },
      {
        id: "b2-circuits-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "emf-internal-resistance",
        strategy: "Equal load power at two resistances",
        question:
          "A real cell of internal resistance {{r}} delivers the exact same power to a 2.0 Ω external resistor as it does to an 8.0 Ω external resistor. What is the value of {{r}}?",
        options: ["5.0 Ω", "3.0 Ω", "1.6 Ω", "4.0 Ω"],
        answerIndex: 3,
        hints: [
          "Write {{P = ε^2 R / (R + r)^2}} for {{R_1 = 2.0}} Ω and {{R_2 = 8.0}} Ω and equate them.",
          "Cancel {{ε^2}} and cross-multiply: {{2.0 (8.0 + r)^2 = 8.0 (2.0 + r)^2}} → take square roots or expand.",
        ],
        explanation:
          "Equating {{2 / (2 + r)^2 = 8 / (8 + r)^2}} gives {{(8 + r)^2 = 4(2 + r)^2}}, so {{8 + r = 2(2 + r)}} (since {{r > 0}}), yielding {{r = 4.0}} Ω — the geometric mean {{sqrt(R_1 R_2)}} rather than the arithmetic mean 5.0 Ω.",
      },
      {
        id: "b2-circuits-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "potential-dividers-sensors",
        strategy: "Open-circuit voltmeter fault finding",
        question:
          "Two 10 Ω resistors {{R_1}} and {{R_2}} are wired in series across an ideal 9.0 V battery. Resistor {{R_2}} fails into an open circuit (infinite resistance). What does an ideal voltmeter read across {{R_1}} and across {{R_2}}?",
        options: [
          "0 V across R₁ and 9.0 V across R₂",
          "9.0 V across R₁ and 0 V across R₂",
          "4.5 V across R₁ and 4.5 V across R₂",
          "0 V across R₁ and 0 V across R₂",
        ],
        answerIndex: 0,
        hints: [
          "An open circuit stops current completely ({{I = 0}} everywhere in the series loop).",
          "Apply {{V_1 = I R_1}} for the intact resistor, then Kirchhoff's loop rule {{V_1 + V_2 = 9.0}} V.",
        ],
        explanation:
          "With {{R_2}} open-circuited, current is 0 A everywhere, so the p.d. across intact {{R_1}} is {{V_1 = 0 * 10 = 0}} V. By KVL, the full supply EMF of 9.0 V appears across the open break {{R_2}}.",
      },
      {
        id: "b2-circuits-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Ratio shortcut for potential dividers",
        question:
          "An ideal 15.0 V supply feeds a potential divider with fixed resistor {{R_1}} and sensor {{R_2 = 6.0}} kΩ. What value of {{R_1}} gives an unloaded output p.d. of 5.0 V across {{R_2}}?",
        options: ["3.0 kΩ", "18 kΩ", "12 kΩ", "9.0 kΩ"],
        answerIndex: 2,
        hints: [
          "Find {{V_1 = V_(\"in\") - V_2 = 15.0 - 5.0 = 10.0}} V.",
          "Use the series ratio {{R_1 / R_2 = V_1 / V_2}}.",
        ],
        explanation:
          "Since {{V_2 = 5.0}} V, the p.d. across {{R_1}} must be {{15.0 - 5.0 = 10.0}} V — twice {{V_2}}. Therefore {{R_1 = 2 R_2 = 2 * 6.0 = 12}} kΩ. Selecting 18 kΩ computes total resistance {{R_1 + R_2}} rather than {{R_1}} alone.",
      },
      {
        id: "b2-circuits-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "potential-dividers-sensors",
        strategy: "Geometry of a metallic strain gauge",
        question:
          "A metallic foil strain gauge bonded to a concrete beam is stretched slightly when a truck crosses the bridge. Why does the electrical resistance of the strain gauge increase?",
        options: [
          "Its length decreases while its cross-sectional area increases under tensile stress",
          "Its length increases while its cross-sectional area decreases slightly under tension",
          "Stretching releases additional free electrons that block current flow in the foil",
          "Tensile stress cools the metal lattice and lowers its intrinsic electrical resistivity",
        ],
        answerIndex: 1,
        hints: [
          "Recall the resistivity equation {{R = ρ L / A}} for a uniform metal conductor.",
          "What happens to the length {{L}} and cross-sectional area {{A}} of a wire or foil when stretched?",
        ],
        explanation:
          "Under tensile strain, the metal foil lengthens ({{L}} increases) and narrows slightly ({{A}} decreases), so both geometric changes increase {{R = ρ L / A}}.",
      },
      {
        id: "b2-circuits-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Loaded potential divider voltage drop",
        question:
          "A 12.0 V ideal supply powers a potential divider with {{R_1 = 400}} Ω and {{R_2 = 400}} Ω. A 400 Ω load resistor is then connected in parallel across {{R_2}}. By how much does the p.d. across {{R_2}} drop?",
        options: ["2.0 V", "4.0 V", "3.0 V", "1.5 V"],
        answerIndex: 0,
        hints: [
          "First note the unloaded p.d. across {{R_2}} (6.0 V).",
          "Find the parallel resistance of {{R_2}} and the 400 Ω load ({{200}} Ω), compute the new {{V_(\"out\")}}, and subtract from 6.0 V.",
        ],
        explanation:
          "Unloaded, {{V_(\"out\") = 6.0}} V. Connecting the 400 Ω load across {{R_2}} reduces the bottom section to {{400 ∥ 400 = 200}} Ω, giving {{V_(\"loaded\") = 12.0 * 200 / (400 + 200) = 4.0}} V. The p.d. therefore drops by {{6.0 - 4.0 = 2.0}} V (4.0 V is the final reading, not the drop).",
      },
      {
        id: "b2-circuits-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "potential-dividers-sensors",
        strategy: "Potentiometer vs rheostat experimental design",
        question:
          "Why is a potential divider (potentiometer) preferred over a single series variable resistor when investigating the full I–V characteristic of a filament lamp?",
        options: [
          "A potential divider eliminates the internal resistance of the battery during measurements",
          "A potential divider keeps the filament temperature strictly constant across all voltages",
          "A potential divider uses less energy from the power supply at every single slider setting",
          "A potential divider allows the lamp p.d. to be varied smoothly starting from 0 V",
        ],
        answerIndex: 3,
        hints: [
          "Think about the minimum possible voltage you can place across a lamp with a finite series rheostat.",
          "Can a series variable resistor ever bring the lamp p.d. all the way down to 0 V without opening the switch?",
        ],
        explanation:
          "With a potentiometer, sliding the wiper to the 0 V end applies exactly 0 V across the lamp, allowing continuous readings from {{0 \" V\"}} to {{V_(\"in\")}}. A series variable resistor always leaves a non-zero p.d. across the lamp.",
      },
      {
        id: "b2-circuits-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Kirchhoff's loop rule with two opposing ideal cells",
        question:
          "Two ideal cells (6.0 V and 4.0 V) are wired in a single closed loop with opposing polarities alongside two resistors of 3.0 Ω and 2.0 Ω. What is the potential difference across the 3.0 Ω resistor?",
        options: ["6.0 V", "0.80 V", "1.2 V", "2.0 V"],
        answerIndex: 2,
        hints: [
          "Apply Kirchhoff's loop rule: net EMF around the loop is {{6.0 - 4.0 = 2.0}} V.",
          "Divide the net EMF by total loop resistance ({{3.0 + 2.0 = 5.0}} Ω) to find {{I}}, then compute {{V = I * 3.0}}.",
        ],
        explanation:
          "Net EMF around the loop is {{6.0 - 4.0 = 2.0}} V and total resistance is {{5.0}} Ω, so {{I = 2.0 / 5.0 = 0.40}} A. The p.d. across the 3.0 Ω resistor is {{0.40 * 3.0 = 1.2}} V (while 0.80 V is dropped across the 2.0 Ω resistor).",
      },
      {
        id: "b2-circuits-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Halving length and doubling cross-sectional area",
        question:
          "A uniform resistance wire of resistance 16 Ω is cut into two equal halves, and the two halves are twisted tightly together side-by-side to form a single parallel conductor of half the original length. What is the resistance of this combined conductor?",
        options: ["8.0 Ω", "4.0 Ω", "2.0 Ω", "32 Ω"],
        answerIndex: 1,
        hints: [
          "Cutting the wire into two equal lengths gives two wires each of resistance {{16 / 2 = 8.0}} Ω.",
          "Twisting the two 8.0 Ω halves side-by-side places them in parallel (or equivalently halves {{L}} and doubles {{A}}).",
        ],
        explanation:
          "Each half-length segment has resistance {{16 / 2 = 8.0}} Ω. Placing the two 8.0 Ω segments in parallel halves the resistance again to {{8.0 / 2 = 4.0}} Ω (equivalently {{R' = ρ(L/2)/(2A) = R / 4}}). Selecting 8.0 Ω accounts for the halved length while ignoring the doubled cross-sectional area.",
      },
      {
        id: "b2-circuits-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Voltmeter accidentally connected in series",
        question:
          "A student accidentally connects a 10 MΩ digital voltmeter in series with a 6.0 Ω torch lamp across an ideal 6.0 V battery instead of in parallel. What happens to the lamp and what does the voltmeter read?",
        options: [
          "The lamp does not light and the voltmeter reads approximately 6.0 V",
          "The lamp does not light and the voltmeter reads approximately 0 V",
          "The lamp lights at normal brightness and the voltmeter reads 6.0 V",
          "The lamp burns out immediately and the voltmeter reads 0 V",
        ],
        answerIndex: 0,
        hints: [
          "Find the tiny circuit current when 10 MΩ is placed in series with 6.0 Ω across 6.0 V.",
          "Think of the lamp and voltmeter as a potential divider: which one receives virtually all of the 6.0 V?",
        ],
        explanation:
          "The 10 MΩ voltmeter in series restricts the current to about {{0.60}} μA, so the 6.0 Ω lamp dissipates practically zero power and stays dark, with almost 0 V across it. By Kirchhoff's loop rule, virtually the full 6.0 V drops across the 10 MΩ voltmeter. Expecting a 0 V reading forgets that a voltmeter measures the p.d. across its own huge resistance.",
      },
      {
        id: "b2-circuits-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "emf-internal-resistance",
        strategy: "Linearising ε = I(R + r) as 1/I against R",
        question:
          "In an experiment on a real cell, external resistance {{R}} is varied and {{1 / I}} is plotted on the vertical axis against {{R}} on the horizontal axis. Using {{ε = I(R + r)}}, what do the gradient and vertical-axis intercept of this straight-line graph represent?",
        options: [
          "Gradient equals ε and vertical-axis intercept equals r",
          "Gradient equals −r and vertical-axis intercept equals ε",
          "Gradient equals 1/r and vertical-axis intercept equals ε/r",
          "Gradient equals 1/ε and vertical-axis intercept equals r/ε",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange {{ε = I(R + r)}} so that {{1 / I}} stands alone on the left-hand side.",
          "Split the fraction {{(R + r) / ε}} into {{(1 / ε) R + (r / ε)}} and compare with {{y = m x + c}}.",
        ],
        explanation:
          "Dividing {{ε = I(R + r)}} by {{I ε}} yields {{1 / I = (1 / ε) R + r / ε}}. Matching {{y = m x + c}} shows that the gradient is {{1 / ε}} and the vertical-axis intercept is {{r / ε}}. Picking gradient {{−r}} and intercept {{ε}} confuses this plot with a standard {{V}} against {{I}} graph.",
      },
      {
        id: "b2-circuits-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Minimum voltage limit of a series rheostat",
        question:
          "An ideal 12.0 V battery powers a fixed 10 Ω lamp in series with a variable resistor (rheostat) whose resistance can be adjusted from 0 Ω to 30 Ω. What is the minimum non-zero potential difference that can be applied across the lamp using this series rheostat?",
        options: ["0 V", "3.0 V", "4.0 V", "9.0 V"],
        answerIndex: 1,
        hints: [
          "To minimize the lamp's p.d., set the series rheostat to its maximum value of 30 Ω.",
          "Apply the potential divider formula {{V_(\"lamp\") = 12.0 * 10 / (10 + 30)}}.",
        ],
        explanation:
          "Setting the rheostat to its maximum 30 Ω gives total resistance 40 Ω, so the lamp's minimum p.d. is {{12.0 * 10 / 40 = 3.0}} V. A simple series rheostat cannot reach 0 V without breaking the circuit (that requires a potentiometer), while 9.0 V is the p.d. across the rheostat itself.",
      },
      {
        id: "b2-circuits-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Node potential difference between two dividers",
        question:
          "Two potential dividers are connected in parallel across the same ideal 12.0 V supply (negative terminal at 0 V). Branch 1 has a 4.0 kΩ top resistor and a 2.0 kΩ bottom resistor meeting at node X. Branch 2 has a 2.0 kΩ top resistor and a 4.0 kΩ bottom resistor meeting at node Y. What is the potential difference {{V_Y - V_X}} between nodes Y and X?",
        options: ["0 V", "8.0 V", "4.0 V", "6.0 V"],
        answerIndex: 2,
        hints: [
          "Calculate the potential at node X relative to 0 V using Branch 1's bottom 2.0 kΩ resistor.",
          "Calculate the potential at node Y relative to 0 V using Branch 2's bottom 4.0 kΩ resistor, then subtract {{V_Y - V_X}}.",
        ],
        explanation:
          "Relative to the 0 V rail, {{V_X = 12.0 * 2.0 / (4.0 + 2.0) = 4.0}} V and {{V_Y = 12.0 * 4.0 / (2.0 + 4.0) = 8.0}} V. Therefore {{V_Y - V_X = 8.0 - 4.0 = 4.0}} V. Choosing 0 V mistakenly assumes identical resistor sums mean identical midpoint potentials.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MCQ PAPER 4
  // ===========================================================================
  {
    id: "b2-circuits-m4",
    title: "Paper 1A · Set 4: Mixed Practice",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Charge as area under an I–t graph",
        question:
          "The current through a discharging component decreases linearly from 4.0 A at {{t = 0}} s to 0 A at {{t = 6.0}} s. What total electric charge flows during this 6.0 s interval?",
        options: ["24 C", "6.0 C", "12 C", "1.5 C"],
        answerIndex: 2,
        hints: [
          "Since current is not constant, total charge equals the area under the current–time graph (or average current × time).",
        ],
        explanation:
          "For a linear decrease from 4.0 A to 0 A over 6.0 s, the area of the triangle under the {{I–t}} graph is {{Δq = (1/2) * 4.0 * 6.0 = 12}} C (equivalently mean current 2.0 A × 6.0 s). Multiplying {{4.0 * 6.0 = 24}} C mistakenly treats the current as staying constant at its peak value.",
      },
      {
        id: "b2-circuits-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Drift time from mean drift speed",
        question:
          "A copper wire carries a steady current such that the mean electron drift speed is {{2.0 * 10^(-4)}} m s⁻¹. How long does it take, on average, for a conduction electron to drift 1.2 m along the wire?",
        options: ["100 minutes", "1.7 minutes", "60 minutes", "600 minutes"],
        answerIndex: 0,
        hints: [
          "Use {{t = L / v}} to find the drift time in seconds first.",
          "Convert seconds to minutes by dividing by 60.",
        ],
        explanation:
          "Time in seconds is {{t = 1.2 / (2.0 * 10^(-4)) = 6000}} s. Dividing by 60 gives {{6000 / 60 = 100}} minutes — showing just how slowly individual electrons actually migrate. Selecting 1.7 minutes accidentally divides by 60 twice (3600).",
      },
      {
        id: "b2-circuits-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "current-pd-ohm",
        strategy: "Drift velocity ratio across different metals",
        question:
          "Metal wire X (free electron density {{n}}, cross-sectional area {{A}}) is joined in series to metal wire Y (free electron density {{2n}}, cross-sectional area {{3A}}). Both carry the same steady current. What is the ratio {{v_X / v_Y}} of the mean electron drift speeds?",
        options: ["0.17", "1.5", "0.67", "6.0"],
        answerIndex: 3,
        hints: [
          "Because the wires are in series, they share the same current: {{I = n A v_X e = (2n)(3A) v_Y e}}.",
          "Cancel {{n}}, {{A}}, and {{e}} from both sides to solve for {{v_X / v_Y}}.",
        ],
        explanation:
          "Equating {{n A v_X e = (2n)(3A) v_Y e = 6 n A v_Y e}} yields {{v_X / v_Y = 6.0}}. Wire X has both lower carrier density and smaller area, so its electrons must drift 6 times faster to maintain the same current. Choosing 0.17 computes the inverted ratio {{v_Y / v_X}}.",
      },
      {
        id: "b2-circuits-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "current-pd-ohm",
        strategy: "Non-ohmic I–V curve of a self-heating NTC thermistor",
        question:
          "An NTC thermistor is connected to a variable DC supply and self-heats noticeably as voltage rises. Which shape describes its {{I–V}} graph (current on the vertical axis, voltage on the horizontal axis)?",
        options: [
          "An S-shaped curve through the origin that flattens toward the voltage axis at high voltage",
          "A curve through the origin whose gradient becomes progressively steeper as voltage increases",
          "A straight line through the origin with a constant positive slope at all operating voltages",
          "A horizontal line at zero current for negative voltages and a flat horizontal line above 0.7 V",
        ],
        answerIndex: 1,
        hints: [
          "As voltage increases, Joule heating warms the NTC thermistor — what happens to its resistance {{R = V / I}}?",
          "If {{R = V / I}} decreases as {{V}} rises, then {{I / V}} must increase on an {{I–V}} graph.",
        ],
        explanation:
          "Self-heating warms the NTC semiconductor, freeing more charge carriers and lowering resistance {{R = V / I}}. On an {{I–V}} graph, decreasing {{R}} means {{I / V}} rises so the curve passes through the origin and bends steeply upward. Choosing the flattening S-shaped curve confuses an NTC thermistor with a metallic filament lamp.",
      },
      {
        id: "b2-circuits-m4-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Linking heating power to resistivity geometry",
        question:
          "A heating coil made of nichrome wire (resistivity {{1.1 * 10^(-6)}} Ω m, cross-sectional area {{2.2 * 10^(-7)}} m²) must dissipate 48 W when connected across a 24 V supply. What length of wire is required?",
        options: ["2.4 m", "0.40 m", "1.2 m", "4.8 m"],
        answerIndex: 0,
        hints: [
          "First determine the required resistance of the heating coil using {{R = V^2 / P}}.",
          "Rearrange {{R = ρ L / A}} to {{L = R A / ρ}} and substitute the given values.",
        ],
        explanation:
          "Required resistance is {{R = V^2 / P = 24^2 / 48 = 576 / 48 = 12}} Ω. Then {{L = R A / ρ = (12 * 2.2 * 10^(-7)) / (1.1 * 10^(-6)) = 12 * 0.20 = 2.4}} m. Getting 0.40 m uses the current {{I = 48 / 24 = 2.0}} A in place of resistance {{R}}.",
      },
      {
        id: "b2-circuits-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Series vs parallel resistance of N identical resistors",
        question:
          "Four identical resistors, each of resistance {{R}}, are first connected all in series (equivalent resistance {{R_s}}) and then rewired all in parallel (equivalent resistance {{R_p}}). What is the ratio {{R_s / R_p}}?",
        options: ["4", "8", "16", "0.0625"],
        answerIndex: 2,
        hints: [
          "Write {{R_s = 4 R}} and {{R_p = R / 4}}, then divide {{R_s}} by {{R_p}}.",
        ],
        explanation:
          "Four identical resistors in series give {{R_s = 4 R}}, while in parallel they give {{R_p = R / 4}}. Their ratio is {{R_s / R_p = (4 R) / (R / 4) = 16}} (in general {{N^2}}). Selecting 4 forgets that parallel connection also divides the single-resistor value by 4.",
      },
      {
        id: "b2-circuits-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Total power ratio when rewiring parallel to series",
        question:
          "Two identical heating coils are first wired in parallel across an ideal 24 V supply, dissipating total power {{P_p}}. The same two coils are then rewired in series across the same 24 V supply, dissipating total power {{P_s}}. What is the ratio {{P_p / P_s}}?",
        options: ["2.0", "4.0", "0.25", "1.0"],
        answerIndex: 1,
        hints: [
          "Compare total equivalent resistance in parallel ({{R / 2}}) versus in series ({{2 R}}).",
          "Because the supply voltage 24 V is fixed, use {{P = V^2 / R_(\"tot\")}}.",
        ],
        explanation:
          "Equivalent resistance is {{R / 2}} in parallel and {{2 R}} in series. At constant supply voltage {{V}}, total power {{P = V^2 / R_(\"tot\")}} is inversely proportional to total resistance, so {{P_p / P_s = (2 R) / (R / 2) = 4.0}}. Choosing 0.25 inverts the ratio.",
      },
      {
        id: "b2-circuits-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Power division between parallel branches",
        question:
          "A 6.0 Ω resistor and an 18 Ω resistor are connected in parallel across an ideal 12 V battery. What is the ratio of the power dissipated in the 6.0 Ω resistor to the power dissipated in the 18 Ω resistor ({{P_6 / P_18}})?",
        options: ["0.33", "9.0", "1.0", "3.0"],
        answerIndex: 3,
        hints: [
          "In parallel, both resistors share the exact same 12 V potential difference.",
          "Use {{P = V^2 / R}} so {{V^2}} cancels out in the ratio {{P_6 / P_18}}.",
        ],
        explanation:
          "With identical p.d. across parallel branches, {{P = V^2 / R}} gives {{P_6 / P_18 = 18 / 6.0 = 3.0}} (explicitly, 24 W vs 8.0 W). Choosing 0.33 mistakenly uses the series formula {{P = I^2 R}}, assuming higher resistance always dissipates more power.",
      },
      {
        id: "b2-circuits-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Branch failure in a mixed series–parallel circuit",
        question:
          "Identical lamps P, Q, and R are powered by an ideal battery. Lamp P is in series with a parallel pair consisting of lamps Q and R. If lamp R's filament suddenly breaks (open circuit), what happens to the brightness of lamps P and Q?",
        options: [
          "Lamp P becomes brighter and lamp Q becomes dimmer",
          "Both lamp P and lamp Q become dimmer",
          "Lamp P stays the same brightness and lamp Q becomes brighter",
          "Lamp P becomes dimmer and lamp Q becomes brighter",
        ],
        answerIndex: 3,
        hints: [
          "Compare total circuit resistance before ({{1.5 R}}) and after lamp R opens ({{2.0 R}}).",
          "Higher total resistance lowers the main current through P, which reduces {{V_P}} and leaves a larger voltage share for Q.",
        ],
        explanation:
          "Removing branch R increases total resistance from {{1.5 R}} to {{2.0 R}}, lowering total current so lamp P dims (its voltage drops from {{2/3}} to {{1/2}} of supply voltage). Consequently lamp Q's voltage rises from {{1/3}} to {{1/2}} of supply voltage, so Q becomes brighter. Thinking both dim overlooks that Q now carries the entire remaining current.",
      },
      {
        id: "b2-circuits-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Tracking node potential relative to earth (0 V)",
        question:
          "A single closed loop contains an ideal 10.0 V cell in series with a 3.0 Ω resistor and a 2.0 Ω resistor. Point E, located directly between the negative terminal of the cell and the 2.0 Ω resistor, is earthed (0 V). Conventional current leaves the cell's positive terminal, passes through the 3.0 Ω resistor to node M, then through the 2.0 Ω resistor back to E. What is the electric potential at node M?",
        options: ["+4.0 V", "+6.0 V", "−4.0 V", "+2.0 V"],
        answerIndex: 0,
        hints: [
          "Find the steady loop current {{I = 10.0 / (3.0 + 2.0) = 2.0}} A.",
          "Start at the cell's positive terminal (+10.0 V) and subtract the potential drop across the 3.0 Ω resistor (or work upward from E at 0 V across the 2.0 Ω resistor).",
        ],
        explanation:
          "The loop current is {{I = 10.0 / 5.0 = 2.0}} A. Starting from +10.0 V at the cell's positive terminal and dropping {{2.0 * 3.0 = 6.0}} V across the 3.0 Ω resistor gives {{V_M = 10.0 - 6.0 = +4.0}} V (verified by {{2.0 * 2.0 = 4.0}} V above earth E). Picking +6.0 V reports the voltage drop across the 3.0 Ω resistor instead of node M's potential.",
      },
      {
        id: "b2-circuits-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "emf-internal-resistance",
        strategy: "Primary vs secondary chemical cells",
        question:
          "Which statement accurately distinguishes a primary chemical cell from a secondary (rechargeable) chemical cell?",
        options: [
          "A primary cell has zero internal resistance whereas a secondary cell always has high internal resistance",
          "A primary cell converts electrical energy into chemical energy whereas a secondary cell converts heat to charge",
          "A primary cell uses irreversible chemical reactions whereas a secondary cell uses reversible reactions",
          "A primary cell supplies alternating current whereas a secondary cell supplies steady direct current",
        ],
        answerIndex: 2,
        hints: [
          "Think about what allows a lithium-ion or lead–acid battery to be recharged when external current is forced backwards through it.",
        ],
        explanation:
          "Primary cells (such as zinc–carbon or alkaline cells) rely on irreversible redox reactions and cannot be recharged safely, whereas secondary cells (such as lithium-ion) use reversible chemistry so forcing reverse current restores stored chemical energy. Both types are DC sources and both have finite internal resistance.",
      },
      {
        id: "b2-circuits-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "emf-internal-resistance",
        strategy: "Why an aged battery reads full EMF unloaded",
        question:
          "An old 1.5 V alkaline cell still reads 1.48 V when tested alone with a 10 MΩ digital voltmeter, yet a torch bulb fails to glow when the cell is installed. What best explains this observation?",
        options: [
          "The cell's EMF falls suddenly from 1.48 V to 0 V whenever a metal switch closes",
          "The cell's internal resistance has become very large, causing huge lost volts under load",
          "The digital voltmeter temporarily recharges the cell while measuring its voltage",
          "The bulb's resistance becomes infinite whenever it is connected to a nearly spent cell",
        ],
        answerIndex: 1,
        hints: [
          "Compare the current drawn by a 10 MΩ voltmeter against the current demanded by a low-resistance torch bulb.",
          "Look at the lost volts term {{I r}} in {{V = ε - I r}} when {{r}} has grown very large.",
        ],
        explanation:
          "As a chemical cell ages, its internal resistance {{r}} increases dramatically. On a 10 MΩ voltmeter, current {{I}} is negligible so {{I r ≈ 0}} and the meter still reads close to {{ε}}, whereas a torch bulb demands a much larger current that causes nearly all the EMF to drop internally across {{r}}. Claiming the EMF vanishes ignores the role of internal resistance.",
      },
      {
        id: "b2-circuits-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "High-current terminal voltage sag",
        question:
          "A 12.6 V car battery has internal resistance 0.020 Ω. When the driver turns the ignition key, the starter motor draws a total current of 150 A from the battery. What is the battery's terminal potential difference during cranking?",
        options: ["9.6 V", "3.0 V", "12.3 V", "15.6 V"],
        answerIndex: 0,
        hints: [
          "Calculate the lost volts across the internal resistance using {{I r = 150 * 0.020}}.",
          "Subtract the lost volts from the 12.6 V EMF using {{V = ε - I r}}.",
        ],
        explanation:
          "Lost volts are {{I r = 150 * 0.020 = 3.0}} V, so terminal p.d. drops to {{V = 12.6 - 3.0 = 9.6}} V — explaining why car headlights dim momentarily during ignition. Choosing 3.0 V stops at the lost volts, while 15.6 V mistakenly adds {{I r}} to {{ε}}.",
      },
      {
        id: "b2-circuits-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Energy efficiency during battery charging",
        question:
          "A 10.0 V rechargeable battery with internal resistance 0.50 Ω is charged at a steady current of 4.0 A by an external DC charger. What percentage of the electrical power supplied across the battery terminals is stored as chemical energy?",
        options: ["17%", "80%", "50%", "83%"],
        answerIndex: 3,
        hints: [
          "During charging, terminal p.d. exceeds EMF: {{V = ε + I r = 10.0 + 4.0 * 0.50 = 12.0}} V.",
          "Compare useful chemical power stored ({{ε I}}) with total input power across the terminals ({{V I}}).",
        ],
        explanation:
          "Terminal p.d. during charging is {{V = 10.0 + 4.0 * 0.50 = 12.0}} V. Input power is {{V I = 48}} W while chemical storage power is {{ε I = 40}} W (with 8.0 W wasted as internal heat), giving efficiency {{40 / 48 = 83.3% ≈ 83%}}. Choosing 17% reports the wasted thermal fraction instead of the stored fraction.",
      },
      {
        id: "b2-circuits-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "emf-internal-resistance",
        strategy: "Behaviour of terminal p.d. vs load resistance R",
        question:
          "A real cell of EMF 12.0 V and internal resistance {{r = 3.0}} Ω is connected across a variable load resistor {{R}}. What is the terminal potential difference across the cell when {{R}} is set equal to {{r}}, and what value does terminal p.d. approach as {{R}} becomes very large?",
        options: [
          "12.0 V when R = r, approaching 0 V as R becomes very large",
          "6.0 V when R = r, approaching 0 V as R becomes very large",
          "6.0 V when R = r, approaching 12.0 V as R becomes very large",
          "3.0 V when R = r, approaching 12.0 V as R becomes very large",
        ],
        answerIndex: 2,
        hints: [
          "Express terminal p.d. as a potential divider between {{R}} and {{r}}: {{V = ε R / (R + r)}}.",
          "Evaluate {{V}} first for {{R = r}}, then take the limit as {{R ≫ r}} (open-circuit limit).",
        ],
        explanation:
          "From {{V = ε R / (R + r)}}, setting {{R = r}} splits the EMF equally so {{V = ε / 2 = 6.0}} V. As {{R}} becomes very large, circuit current {{I → 0}}, lost volts {{I r → 0}}, and terminal p.d. approaches the full EMF of 12.0 V. Predicting 0 V at large {{R}} confuses current with terminal voltage.",
      },
      {
        id: "b2-circuits-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "potential-dividers-sensors",
        strategy: "NTC thermistor placement for a cold-triggered alarm",
        question:
          "A frost warning alarm must switch ON when the outdoor temperature drops below 2 °C, which requires its trigger voltage {{V_(\"out\")}} to rise above a preset threshold. Using an NTC thermistor in series with a fixed resistor across a 9.0 V supply, where should {{V_(\"out\")}} be taken?",
        options: [
          "Across the fixed resistor because its resistance increases in cold weather",
          "Across the NTC thermistor because its resistance increases as temperature falls",
          "Across the fixed resistor because circuit current increases as temperature falls",
          "Across both components in series so the trigger always receives the full 9.0 V",
        ],
        answerIndex: 1,
        hints: [
          "As temperature drops, does an NTC thermistor's resistance increase or decrease?",
        ],
        explanation:
          "Cooling an NTC thermistor reduces thermal excitation of free charge carriers, so its resistance increases sharply and it claims a larger share of the 9.0 V supply. Taking {{V_(\"out\")}} across the NTC thermistor makes the trigger voltage rise in freezing conditions, whereas taking it across the fixed resistor would trigger on overheating instead.",
      },
      {
        id: "b2-circuits-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Finding sensor resistance from fixed-resistor p.d.",
        question:
          "An automatic greenhouse shade closes when the p.d. across a fixed 5.0 kΩ resistor rises to 8.0 V. The fixed resistor is wired in series with an LDR across an ideal 12.0 V supply. What is the resistance of the LDR when the shade closes?",
        options: ["10 kΩ", "7.5 kΩ", "3.3 kΩ", "2.5 kΩ"],
        answerIndex: 3,
        hints: [
          "Find the p.d. across the LDR by subtracting 8.0 V from 12.0 V.",
          "Apply the series ratio {{R_(\"LDR\") / R_(\"fixed\") = V_(\"LDR\") / V_(\"fixed\")}}.",
        ],
        explanation:
          "The p.d. across the LDR is {{12.0 - 8.0 = 4.0}} V, which is half the 8.0 V across the 5.0 kΩ fixed resistor. Therefore {{R_(\"LDR\") = (4.0 / 8.0) * 5.0 = 2.5}} kΩ. Selecting 10 kΩ inverts the voltage ratio ({{8.0 / 4.0}}).",
      },
      {
        id: "b2-circuits-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Multi-resistor series voltage tapping",
        question:
          "Three resistors of 2.0 kΩ, 3.0 kΩ, and 5.0 kΩ are wired in series across an ideal 20.0 V supply. What is the unloaded potential difference measured across the 2.0 kΩ and 3.0 kΩ resistors combined?",
        options: ["4.0 V", "6.0 V", "10.0 V", "16.0 V"],
        answerIndex: 2,
        hints: [
          "Find total resistance of the three series resistors ({{2.0 + 3.0 + 5.0 = 10.0}} kΩ).",
          "Combine the resistances of the two tapped resistors ({{2.0 + 3.0 = 5.0}} kΩ) and take their fraction of 20.0 V.",
        ],
        explanation:
          "Total series resistance is 10.0 kΩ and the two tapped resistors together total 5.0 kΩ, which is half the total resistance. Therefore they share {{20.0 * (5.0 / 10.0) = 10.0}} V. Choosing 4.0 V or 6.0 V gives the p.d. across only one of the two resistors.",
      },
      {
        id: "b2-circuits-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "potential-dividers-sensors",
        strategy: "Diagnosing a series circuit from voltmeter readings",
        question:
          "Three identical resistors {{R_1}}, {{R_2}}, and {{R_3}} are wired in series across an ideal 12.0 V battery. A technician measures 0 V across {{R_1}}, 12.0 V across {{R_2}}, and 0 V across {{R_3}} with an ideal voltmeter. Which single fault has occurred?",
        options: [
          "Resistor R₂ has failed into an open circuit",
          "Resistor R₂ has developed a zero-resistance short circuit",
          "Resistors R₁ and R₃ have both failed into open circuits",
          "The 12.0 V battery has completely lost its electromotive force",
        ],
        answerIndex: 0,
        hints: [
          "If {{V = 0}} V across intact resistors {{R_1}} and {{R_3}}, what must the circuit current {{I}} be?",
          "Where does the full supply EMF appear in a series loop containing a single break?",
        ],
        explanation:
          "Zero voltage across intact {{R_1}} and {{R_3}} shows that current is 0 A everywhere, while the full 12.0 V across {{R_2}} confirms that {{R_2}} has failed into an open circuit. A short circuit across {{R_2}} would read 0 V across {{R_2}} and 6.0 V across both {{R_1}} and {{R_3}}.",
      },
      {
        id: "b2-circuits-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Inferring load resistance from divider loading sag",
        question:
          "An ideal 10.0 V supply feeds a potential divider with {{R_1 = 2.0}} kΩ and {{R_2 = 2.0}} kΩ (giving 5.0 V unloaded). A load resistor {{R_L}} is connected in parallel across {{R_2}}, causing the output p.d. to drop to 4.0 V. What is the value of {{R_L}}?",
        options: ["1.3 kΩ", "4.0 kΩ", "2.0 kΩ", "8.0 kΩ"],
        answerIndex: 1,
        hints: [
          "Find the effective resistance {{R_(\"eff\")}} of the bottom parallel block required to give 4.0 V out of 10.0 V (with 6.0 V across {{R_1 = 2.0}} kΩ).",
          "Use {{1 / R_(\"eff\") = 1 / R_2 + 1 / R_L}} to isolate {{R_L}}.",
        ],
        explanation:
          "With 4.0 V across the bottom block and 6.0 V across {{R_1 = 2.0}} kΩ, {{R_(\"eff\") = (4.0 / 6.0) * 2.0 = 4/3}} kΩ. Solving {{1 / (4/3) = 1 / 2.0 + 1 / R_L}} gives {{3/4 - 2/4 = 1/4}} kΩ⁻¹, so {{R_L = 4.0}} kΩ. Choosing 1.3 kΩ stops at the combined parallel resistance {{R_(\"eff\")}} instead of solving for {{R_L}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: MCQ PAPER 5
  // ===========================================================================
  {
    id: "b2-circuits-m5",
    title: "Paper 1A · Set 5: Mixed Practice",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "current-pd-ohm",
        strategy: "Intrinsic resistivity vs geometric resistance",
        question:
          "A uniform copper wire is cut to half its original length while its temperature remains constant. What happens to its electrical resistance {{R}} and the resistivity {{ρ}} of copper?",
        options: [
          "Both resistance R and resistivity ρ are halved",
          "Resistance R is halved while resistivity ρ stays unchanged",
          "Resistance R stays unchanged while resistivity ρ is halved",
          "Resistance R is quartered while resistivity ρ stays unchanged",
        ],
        answerIndex: 1,
        hints: [
          "Recall {{R = ρ L / A}}: which quantity is an intrinsic property of the material itself at constant temperature?",
        ],
        explanation:
          "Resistance {{R = ρ L / A}} is directly proportional to length, so halving {{L}} halves {{R}}. Resistivity {{ρ}} depends only on the material and temperature, so cutting the wire leaves {{ρ}} completely unchanged. Claiming both are halved confuses extrinsic resistance with intrinsic resistivity.",
      },
      {
        id: "b2-circuits-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Drift velocity for doubly charged ions",
        question:
          "An electrolytic cell carries a steady current of 1.6 A through a liquid column of cross-sectional area {{4.0 * 10^(-4)}} m². The current is carried solely by doubly charged copper ions ({{q = 2e = 3.2 * 10^(-19)}} C) with number density {{5.0 * 10^25}} m⁻³. What is the mean drift speed of the ions?",
        options: [
          "{{5.0 * 10^(-4)}} m s⁻¹",
          "{{1.3 * 10^(-4)}} m s⁻¹",
          "{{2.5 * 10^(-3)}} m s⁻¹",
          "{{2.5 * 10^(-4)}} m s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange {{I = n A v q}} to {{v = I / (n A q)}}.",
          "Be sure to use {{q = 3.2 * 10^(-19)}} C (charge {{2e}}) rather than the single elementary charge {{e}}.",
        ],
        explanation:
          "Using {{v = I / (n A q)}}, the denominator is {{(5.0 * 10^25) * (4.0 * 10^(-4)) * (3.2 * 10^(-19)) = 6400}} C m⁻¹, giving {{v = 1.6 / 6400 = 2.5 * 10^(-4)}} m s⁻¹. Obtaining {{5.0 * 10^(-4)}} m s⁻¹ forgets the factor of 2 for doubly charged ions.",
      },
      {
        id: "b2-circuits-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Square cross-section unit conversion in R = ρL/A",
        question:
          "A solid aluminium busbar has a square cross-section of side 4.0 mm and length 5.0 m. If the resistivity of aluminium is {{2.8 * 10^(-8)}} Ω m, what is the resistance of the busbar?",
        options: ["8.8 mΩ", "8.8 μΩ", "35 mΩ", "2.2 mΩ"],
        answerIndex: 0,
        hints: [
          "Convert the side length to metres ({{4.0 * 10^(-3)}} m) BEFORE squaring to find area {{A}}.",
          "Substitute {{A = 1.6 * 10^(-5)}} m² into {{R = ρ L / A}} and express the answer in mΩ.",
        ],
        explanation:
          "Cross-sectional area is {{A = (4.0 * 10^(-3))^2 = 1.6 * 10^(-5)}} m². Therefore {{R = (2.8 * 10^(-8) * 5.0) / (1.6 * 10^(-5)) = 8.75 * 10^(-3)}} Ω ≈ 8.8 mΩ. Getting 8.8 μΩ converts mm² to m² with {{10^(-3)}} instead of {{10^(-6)}}, while 35 mΩ forgets to square the 4.0 mm side.",
      },
      {
        id: "b2-circuits-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "current-pd-ohm",
        strategy: "Non-ohmic cooling effect on lamp power",
        question:
          "A tungsten filament lamp dissipates 60 W when operated at its rated potential difference of 12 V. When the supply voltage is halved to 6.0 V, the filament cools significantly. Which statement about the lamp's new power dissipation is correct?",
        options: [
          "Exactly 15 W because power is always proportional to voltage squared",
          "Less than 15 W because cooling increases the tungsten filament's resistance",
          "Greater than 15 W because cooling lowers the tungsten filament's resistance",
          "Exactly 30 W because halving the voltage simply halves the electrical power",
        ],
        answerIndex: 2,
        hints: [
          "For a constant ohmic resistance, halving {{V}} cuts {{P = V^2 / R}} to one quarter (15 W).",
          "Does a cooler tungsten filament have higher or lower resistance than a white-hot one?",
        ],
        explanation:
          "If resistance remained constant, halving voltage would reduce {{P = V^2 / R}} by a factor of 4 to 15 W. Because the cooler tungsten filament has a smaller lattice vibration amplitude and therefore a *lower* resistance {{R}}, {{V^2 / R}} is strictly greater than 15 W. Choosing exactly 15 W mistakenly treats a filament lamp as ohmic.",
      },
      {
        id: "b2-circuits-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Proportionality ratio for unknown resistivities",
        question:
          "Wire P (length {{L}}, diameter {{d}}) and wire Q (length {{2L}}, diameter {{d / 2}}) are measured to have the exact same electrical resistance {{R}}. What is the ratio of their resistivities {{ρ_P / ρ_Q}}?",
        options: ["0.125", "4.0", "2.0", "8.0"],
        answerIndex: 3,
        hints: [
          "Rearrange {{R = ρ L / A}} with {{A ∝ d^2}} to write {{ρ ∝ R d^2 / L}}.",
          "Since {{R_P = R_Q}}, evaluate {{(d_P / d_Q)^2 * (L_Q / L_P)}}.",
        ],
        explanation:
          "From {{ρ = R A / L ∝ R d^2 / L}} with equal {{R}}, {{ρ_P / ρ_Q = (d / (d/2))^2 * (2L / L) = 2^2 * 2 = 8.0}}. Wire Q is twice as long and has one quarter the area (8 times greater geometric resistance factor), so wire P must be 8 times more resistive to match it. Selecting 0.125 inverts the ratio.",
      },
      {
        id: "b2-circuits-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Ideal ammeter miswired in parallel",
        question:
          "In a circuit containing an ideal 6.0 V battery and two 10 Ω resistors {{R_1}} and {{R_2}} in series, a student mistakenly wires an ideal ammeter in parallel across {{R_2}}. What happens to the current drawn from the battery?",
        options: [
          "Battery current drops to 0 A because the ammeter blocks current in R₂",
          "Battery current doubles from 0.30 A to 0.60 A because the ammeter short-circuits R₂",
          "Battery current stays at 0.30 A because an ideal meter never disturbs a circuit",
          "Battery current halves from 0.30 A to 0.15 A because resistance increases",
        ],
        answerIndex: 1,
        hints: [
          "Remember that an ideal ammeter has zero resistance ({{R_A = 0}}).",
        ],
        explanation:
          "Because an ideal ammeter has zero resistance, connecting it in parallel across {{R_2}} short-circuits {{R_2}}, reducing total loop resistance from 20 Ω to 10 Ω and doubling the battery current from {{6.0 / 20 = 0.30}} A to {{6.0 / 10 = 0.60}} A. Claiming an ideal meter never disturbs a circuit holds only when it is connected properly (ammeter in series, voltmeter in parallel).",
      },
      {
        id: "b2-circuits-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Parallel appliance currents and fuse rating",
        question:
          "A 230 V mains circuit protected by a 13 A fuse simultaneously supplies a 1.84 kW kettle and a 920 W toaster wired in parallel. What total current flows through the fuse, and will the fuse blow?",
        options: [
          "12.0 A, so the 13 A fuse remains intact",
          "12.0 A, so the 13 A fuse melts immediately",
          "16.0 A, so the 13 A fuse melts immediately",
          "4.0 A, so the 13 A fuse remains intact",
        ],
        answerIndex: 0,
        hints: [
          "Both appliances receive 230 V in parallel; calculate each branch current using {{I = P / V}}.",
          "Add the branch currents by Kirchhoff's junction rule and compare with 13 A.",
        ],
        explanation:
          "Kettle current is {{1840 / 230 = 8.0}} A and toaster current is {{920 / 230 = 4.0}} A. By Kirchhoff's first law, total supply current through the fuse is {{8.0 + 4.0 = 12.0}} A, which stays safely below the 13 A fuse rating so the fuse remains intact. Subtracting currents to get 4.0 A violates charge conservation at the parallel junction.",
      },
      {
        id: "b2-circuits-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Equipotential symmetry across a diagonal bridge",
        question:
          "Four 10 Ω resistors are connected end-to-end to form a closed square ABCD (one 10 Ω resistor on each side). A fifth 10 Ω resistor is connected across the diagonal BD. What is the equivalent resistance measured between corners A and C?",
        options: ["5.0 Ω", "15 Ω", "10 Ω", "20 Ω"],
        answerIndex: 2,
        hints: [
          "Compare the upper path ABC and lower path ADC between terminals A and C — both are symmetric pairs of 10 Ω resistors.",
          "What is the potential difference between midpoints B and D, and how much current flows in the diagonal resistor BD?",
        ],
        explanation:
          "By symmetry, corners B and D are at identical electric potential ({{V_B = V_D}}), so zero current flows through the diagonal BD and it can be omitted. The network reduces to branch ABC (20 Ω) in parallel with branch ADC (20 Ω), giving {{R_(\"AC\") = 20 / 2 = 10}} Ω. Picking 20 Ω forgets to combine the two branches in parallel.",
      },
      {
        id: "b2-circuits-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Working backwards from one branch current to EMF",
        question:
          "An ideal battery of unknown EMF {{ε}} feeds a 5.0 Ω series resistor connected to a parallel pair of 6.0 Ω and 12.0 Ω resistors. An ideal ammeter in the 12.0 Ω branch reads 0.50 A. What is the EMF {{ε}} of the battery?",
        options: ["8.5 V", "13.5 V", "6.0 V", "11.5 V"],
        answerIndex: 1,
        hints: [
          "Find the p.d. across the parallel pair first using {{V_p = 0.50 * 12.0 = 6.0}} V.",
          "Use {{V_p}} to find the current in the 6.0 Ω branch, sum both branch currents to get total current, then compute the p.d. across the 5.0 Ω series resistor.",
        ],
        explanation:
          "Parallel p.d. is {{V_p = 0.50 * 12.0 = 6.0}} V, so current through the 6.0 Ω branch is {{6.0 / 6.0 = 1.0}} A. Total current is {{1.0 + 0.50 = 1.5}} A, creating {{1.5 * 5.0 = 7.5}} V across the 5.0 Ω series resistor. Thus {{ε = 6.0 + 7.5 = 13.5}} V. Getting 8.5 V mistakenly sends only 0.50 A through the 5.0 Ω resistor.",
      },
      {
        id: "b2-circuits-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Percentage systematic error from ammeter resistance",
        question:
          "A student measures the current in a simple series loop containing an ideal 10.0 V supply and a 19.0 Ω resistor using a non-ideal ammeter of resistance 1.0 Ω. By what percentage is the measured current smaller than the true current without the ammeter?",
        options: ["1.0%", "5.3%", "10%", "5.0%"],
        answerIndex: 3,
        hints: [
          "Compare the true current {{I_0 = 10.0 / 19.0}} with the measured current {{I_m = 10.0 / (19.0 + 1.0)}}.",
          "Evaluate the percentage drop relative to the TRUE current: {{((I_0 - I_m) / I_0) * 100%}}.",
        ],
        explanation:
          "True current is {{I_0 = 10.0 / 19.0}} A and measured current is {{I_m = 10.0 / 20.0}} A. The fractional reduction is {{(I_0 - I_m) / I_0 = 1 - (19.0 / 20.0) = 1 / 20 = 5.0%}}. Choosing 5.3% divides the difference by the measured current ({{1 / 19}}) instead of the true unloaded current.",
      },
      {
        id: "b2-circuits-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "emf-internal-resistance",
        strategy: "High internal safety resistance in EHT supplies",
        question:
          "A school laboratory extra-high-tension (EHT) power supply provides an open-circuit EMF of 5000 V, yet includes a built-in 5.0 MΩ internal safety resistor in series with its output. What is the maximum short-circuit current the supply can deliver, and why is this resistor included?",
        options: [
          "1.0 A, to maximize power transfer to laboratory spark gaps",
          "10 mA, to increase the terminal voltage above 5000 V under load",
          "1.0 mA, to limit accidental short-circuit current to a safe value",
          "0.10 mA, to prevent the voltmeter from drawing any electric charge",
        ],
        answerIndex: 2,
        hints: [
          "Compute the short-circuit current limit using {{I_(\"sc\") = ε / r = 5000 / (5.0 * 10^6)}}.",
        ],
        explanation:
          "Short-circuit current is {{I_(\"sc\") = 5000 / (5.0 * 10^6) = 1.0 * 10^(-3)}} A = 1.0 mA. Deliberately building in a large internal resistance prevents dangerous shock currents if a user accidentally bridges the terminals. Predicting 1.0 A mishandles the mega prefix ({{10^6}}).",
      },
      {
        id: "b2-circuits-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Internal thermal energy dissipation over time",
        question:
          "A battery of EMF 12.0 V and internal resistance 1.0 Ω drives a steady current through a 5.0 Ω external resistor for 2.0 minutes. How much thermal energy is wasted inside the battery itself during those 2.0 minutes?",
        options: ["480 J", "2400 J", "2880 J", "8.0 J"],
        answerIndex: 0,
        hints: [
          "Calculate the loop current {{I = ε / (R + r)}} and convert 2.0 minutes to seconds (120 s).",
          "Use {{E_(\"int\") = I^2 r t}} with the internal resistance {{r = 1.0}} Ω.",
        ],
        explanation:
          "Current is {{I = 12.0 / (5.0 + 1.0) = 2.0}} A and {{t = 120}} s. Thermal energy dissipated internally is {{E_(\"int\") = I^2 r t = 2.0^2 * 1.0 * 120 = 480}} J. By contrast, 2400 J is external load energy, 2880 J is total chemical energy, and 8.0 J forgets to convert minutes to seconds.",
      },
      {
        id: "b2-circuits-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Series vs parallel cells for a low-resistance load",
        question:
          "Three identical cells, each of EMF 1.5 V and internal resistance 3.0 Ω, are used to power a 0.50 Ω load resistor. Which arrangement (all three in series vs all three in parallel) produces the larger current through the 0.50 Ω load, and what is that larger current?",
        options: [
          "All three in series, giving a load current of 0.47 A",
          "All three in series, giving a load current of 9.0 A",
          "All three in parallel, giving a load current of 0.43 A",
          "All three in parallel, giving a load current of 1.0 A",
        ],
        answerIndex: 3,
        hints: [
          "Compute equivalent EMF and internal resistance for series ({{4.5}} V, {{9.0}} Ω) and parallel ({{1.5}} V, {{1.0}} Ω).",
          "Calculate {{I = ε_(\"tot\") / (R + r_(\"tot\"))}} for both arrangements with {{R = 0.50}} Ω.",
        ],
        explanation:
          "In series, {{I_s = 4.5 / (9.0 + 0.50) = 0.47}} A; in parallel, {{ε_(\"tot\") = 1.5}} V and {{r_(\"tot\") = 3.0 / 3 = 1.0}} Ω, giving {{I_p = 1.5 / (1.0 + 0.50) = 1.0}} A. Whenever {{R < r}}, wiring cells in parallel cuts internal resistance and outperforms series wiring (9.0 A ignores internal resistance completely).",
      },
      {
        id: "b2-circuits-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Extracting ε and r from a linear 1/I vs R plot",
        question:
          "A student varies external resistance {{R}} connected to a cell and plots {{1 / I}} (vertical axis, in A⁻¹) against {{R}} (horizontal axis, in Ω). The best-fit straight line passes through (2.0 Ω, 0.50 A⁻¹) and (8.0 Ω, 1.50 A⁻¹). What are the cell's EMF {{ε}} and internal resistance {{r}}?",
        options: [
          "EMF = 6.0 V and internal resistance = 0.17 Ω",
          "EMF = 6.0 V and internal resistance = 1.0 Ω",
          "EMF = 0.17 V and internal resistance = 1.0 Ω",
          "EMF = 4.0 V and internal resistance = 2.0 Ω",
        ],
        answerIndex: 1,
        hints: [
          "From {{1 / I = (1 / ε) R + r / ε}}, find the gradient {{m = (1.50 - 0.50) / (8.0 - 2.0)}} and invert it to get {{ε}}.",
          "Substitute {{ε}} and either point into {{1 / I = (R + r) / ε}} to solve for {{r}}.",
        ],
        explanation:
          "The gradient is {{(1.50 - 0.50) / (8.0 - 2.0) = 1.0 / 6.0 = 1 / ε}}, so {{ε = 6.0}} V. Substituting (2.0 Ω, 0.50 A⁻¹) into {{0.50 = (2.0 + r) / 6.0}} gives {{3.0 = 2.0 + r}}, so {{r = 1.0}} Ω. Choosing 0.17 Ω mistakes the vertical intercept {{r / ε = 1 / 6}} directly for {{r}}.",
      },
      {
        id: "b2-circuits-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "emf-internal-resistance",
        strategy: "Systematic error from ammeter placement in ε–r lab",
        question:
          "A student measures the EMF {{ε}} and internal resistance {{r}} of a cell by connecting an ammeter (of small non-zero resistance {{R_A}}) in series with the cell, and places an ideal voltmeter across BOTH the cell and the ammeter together. How do the y-intercept and gradient magnitude of the plotted {{V–I}} graph compare with the true values {{ε}} and {{r}}?",
        options: [
          "y-intercept equals the true EMF ε, while gradient magnitude overestimates r by R_A",
          "y-intercept underestimates ε, while gradient magnitude equals the true resistance r",
          "y-intercept overestimates ε, while gradient magnitude underestimates r by R_A",
          "Both y-intercept and gradient magnitude are strictly unaffected by R_A",
        ],
        answerIndex: 0,
        hints: [
          "Write Kirchhoff's loop rule for the voltmeter reading across the series combination of cell ({{ε}}, {{r}}) and ammeter ({{R_A}}).",
          "Compare {{V = ε - I(r + R_A)}} with {{y = c + m x}}.",
        ],
        explanation:
          "Because the ideal voltmeter spans both the cell and the ammeter, it measures {{V = ε - I(r + R_A)}}. At {{I = 0}}, {{V = ε}} (y-intercept is exact), while the gradient magnitude is {{r + R_A}}, overestimating internal resistance by {{R_A}}. Thinking {{ε}} changes forgets that {{I R_A = 0}} at zero current.",
      },
      {
        id: "b2-circuits-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "potential-dividers-sensors",
        strategy: "Metals vs NTC semiconductors under heating",
        question:
          "Both a nichrome wire and an NTC semiconductor thermistor are heated from 20 °C to 80 °C. Which statement correctly explains why their resistances change in opposite directions?",
        options: [
          "Lattice ions stop vibrating in the thermistor whereas they vibrate faster in nichrome",
          "Free carrier density drops sharply in nichrome whereas it remains constant in the thermistor",
          "Heating strongly boosts free carrier density in the thermistor, outweighing extra lattice scattering",
          "Thermal expansion lengthens the nichrome wire tenfold while shrinking the thermistor",
        ],
        answerIndex: 2,
        hints: [
          "Lattice vibrations increase in BOTH materials when heated — what microscopic property increases dramatically only in a semiconductor?",
        ],
        explanation:
          "In nichrome, free electron density {{n}} stays constant so stronger lattice vibrations increase resistance. In an NTC thermistor, lattice vibrations also increase, but thermal energy excites exponentially more free charge carriers into the conduction band, vastly outweighing extra scattering so resistance drops. Claiming lattice ions stop vibrating is a frequent exam fallacy.",
      },
      {
        id: "b2-circuits-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Quantitative voltage shift of a strain gauge divider",
        question:
          "A metallic strain gauge of unstrained resistance 120 Ω is wired in series with a fixed 120 Ω resistor across an ideal 10.0 V supply. Under heavy structural load, the strain gauge stretches so its resistance increases to 125 Ω. By how much does the unloaded output p.d. across the strain gauge increase?",
        options: ["0.10 V", "0.21 V", "0.42 V", "5.10 V"],
        answerIndex: 0,
        hints: [
          "Find the unstrained p.d. across the gauge (5.00 V) and the strained p.d. using {{10.0 * 125 / (120 + 125)}}.",
          "Subtract the initial 5.00 V from the new output voltage.",
        ],
        explanation:
          "Unstrained, {{V_0 = 10.0 * 120 / 240 = 5.00}} V. Strained, {{V_1 = 10.0 * 125 / (120 + 125) = 1250 / 245 = 5.102}} V, an increase of {{5.102 - 5.000 ≈ 0.10}} V. Selecting 5.10 V gives the final voltage rather than the increase, while 0.21 V forgets that total denominator resistance also increases from 240 Ω to 245 Ω.",
      },
      {
        id: "b2-circuits-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "potential-dividers-sensors",
        strategy: "Non-linear response of a loaded potentiometer",
        question:
          "A uniform potentiometer wire of resistance {{R_w}} is connected across an ideal supply {{V_(\"in\")}}, and a load resistor {{R_L = R_w}} is connected between the sliding wiper (at fractional distance {{x / L}} from the 0 V end) and the 0 V end. How does the graph of {{V_(\"out\")}} against {{x / L}} compare with the unloaded straight diagonal from (0, 0) to (1, {{V_(\"in\")}})?",
        options: [
          "It stays a straight line from (0, 0) ending at half of V_in when x/L = 1",
          "It bows above the diagonal everywhere between x/L = 0 and x/L = 1",
          "It runs parallel to the diagonal but shifted uniformly downwards at all settings",
          "It matches at both endpoints (0 and V_in) but bows below the diagonal in between",
        ],
        answerIndex: 3,
        hints: [
          "Check the exact endpoints first: what is {{V_(\"out\")}} when the slider is at {{x = 0}} and when it reaches the top rail {{x = L}}?",
          "For any intermediate position, {{R_L}} sits in parallel with the bottom section of wire — does that raise or lower {{V_(\"out\")}}?",
        ],
        explanation:
          "At {{x / L = 0}} the load is shorted to 0 V ({{V_(\"out\") = 0}}), and at {{x / L = 1}} the load sits directly across the ideal supply ({{V_(\"out\") = V_(\"in\")}}). At every intermediate slider setting, parallel loading reduces the bottom resistance below {{(x / L) R_w}}, pulling the curve downward below the straight diagonal. Assuming the endpoint drops to {{V_(\"in\") / 2}} forgets that at {{x = L}} there is zero top wire resistance left.",
      },
      {
        id: "b2-circuits-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Maximising potential divider sensor voltage swing",
        question:
          "An LDR has a resistance of 1.0 kΩ in bright daylight and 9.0 kΩ in darkness. It is placed in series with a fixed resistor {{R_1}} across an ideal 10.0 V supply, with {{V_(\"out\")}} taken across the LDR. Which value of {{R_1}} gives the LARGEST change in {{V_(\"out\")}} between bright daylight and darkness?",
        options: ["0.10 kΩ", "3.0 kΩ", "20 kΩ", "100 kΩ"],
        answerIndex: 1,
        hints: [
          "Test the swing {{ΔV = V_(\"dark\") - V_(\"bright\")}} using {{V_(\"out\") = 10.0 * R_(\"LDR\") / (R_1 + R_(\"LDR\"))}}.",
          "Maximum sensitivity occurs when {{R_1}} sits near the geometric mean {{sqrt(1.0 * 9.0)}} of the sensor's range rather than at either extreme.",
        ],
        explanation:
          "With {{R_1 = 3.0}} kΩ, {{V_(\"bright\") = 10.0 * 1.0 / 4.0 = 2.5}} V and {{V_(\"dark\") = 10.0 * 9.0 / 12.0 = 7.5}} V, yielding a large 5.0 V swing (the mathematical optimum {{R_1 = sqrt(1.0 * 9.0) = 3.0}} kΩ). Choosing an extreme value like 0.10 kΩ or 100 kΩ leaves {{V_(\"out\")}} pinned near 10 V or 0 V with less than a 1 V swing.",
      },
      {
        id: "b2-circuits-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Standby power dissipation in low-R vs high-R dividers",
        question:
          "A designer needs an unloaded 4.0 V reference from an ideal 12.0 V battery using a potential divider with {{R_1 = 2 R_2}}. Comparing Design A ({{R_1 = 20}} Ω, {{R_2 = 10}} Ω) with Design B ({{R_1 = 20}} kΩ, {{R_2 = 10}} kΩ), how much total power is dissipated in Design A versus Design B?",
        options: [
          "Design A dissipates 4.8 mW; Design B dissipates 4.8 W",
          "Both designs dissipate 4.8 W because both produce 4.0 V",
          "Design A dissipates 4.8 W; Design B dissipates 4.8 mW",
          "Design A dissipates 0.40 W; Design B dissipates 0.40 mW",
        ],
        answerIndex: 2,
        hints: [
          "Total resistance is {{R_1 + R_2}} = 30 Ω for Design A and 30 kΩ for Design B.",
          "Apply {{P = V^2 / R_(\"tot\")}} with {{V = 12.0}} V for each circuit.",
        ],
        explanation:
          "Design A has {{R_(\"tot\") = 30}} Ω so {{P_A = 12.0^2 / 30 = 144 / 30 = 4.8}} W, whereas Design B has {{R_(\"tot\") = 30000}} Ω so {{P_B = 144 / 30000 = 4.8 * 10^(-3)}} W = 4.8 mW (1000 times less wasted heat). Thinking both dissipate identical power overlooks that current drops by 1000× when resistances scale up by 1000×.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: MCQ PAPER 6
  // ===========================================================================
  {
    id: "b2-circuits-m6",
    title: "Paper 1A · Set 6: Mixed Practice",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "current-pd-ohm",
        strategy: "Reverse-biased semiconductor diode behaviour",
        question:
          "A silicon semiconductor diode is connected in reverse bias in series with a 100 Ω resistor across an ideal 6.0 V battery. Which statement best describes the diode's electrical resistance and the resulting circuit current?",
        options: [
          "Very low resistance, allowing a current of approximately 60 mA",
          "Constant 100 Ω resistance, allowing a current of 30 mA",
          "Zero resistance, causing the 6.0 V battery to be short-circuited",
          "Very high resistance, keeping the circuit current virtually zero",
        ],
        answerIndex: 3,
        hints: [
          "Look at the {{V < 0}} region of a semiconductor diode's {{I–V}} characteristic.",
        ],
        explanation:
          "In reverse bias ({{V < 0}}), a semiconductor diode presents an extremely high resistance and blocks charge flow, keeping circuit current virtually zero. Predicting 60 mA confuses reverse bias with forward conduction.",
      },
      {
        id: "b2-circuits-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Comparing point resistance R = V/I at two voltages",
        question:
          "A filament lamp draws 0.25 A at a potential difference of 1.5 V, and 0.60 A at a potential difference of 9.0 V. By what factor does the lamp's resistance increase between 1.5 V and 9.0 V?",
        options: ["6.0", "2.5", "2.4", "3.6"],
        answerIndex: 1,
        hints: [
          "Compute the resistance separately at each operating point using {{R = V / I}}.",
          "Divide {{R_2 = 9.0 / 0.60}} by {{R_1 = 1.5 / 0.25}}.",
        ],
        explanation:
          "At 1.5 V, {{R_1 = 1.5 / 0.25 = 6.0}} Ω; at 9.0 V, {{R_2 = 9.0 / 0.60 = 15}} Ω. Thus resistance increases by a factor of {{15 / 6.0 = 2.5}}. Choosing 3.6 mistakenly uses the incremental slope {{ΔV / ΔI = 7.5 / 0.35 = 21.4}} Ω in place of {{R_2}}, while 6.0 simply divides the two voltages.",
      },
      {
        id: "b2-circuits-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Solving for circular wire diameter from resistivity",
        question:
          "A uniform cylindrical alloy wire of length 8.0 m and resistivity {{1.57 * 10^(-6)}} Ω m has a resistance of 4.0 Ω. What is the diameter of the wire? (Take {{π ≈ 3.14}}.)",
        options: ["1.0 mm", "0.50 mm", "2.0 mm", "4.0 mm"],
        answerIndex: 2,
        hints: [
          "First find the cross-sectional area using {{A = ρ L / R}}.",
          "Use {{A = π r^2}} to find radius {{r}}, then multiply by 2 to obtain the diameter {{d}}.",
        ],
        explanation:
          "Area is {{A = (1.57 * 10^(-6) * 8.0) / 4.0 = 3.14 * 10^(-6)}} m². Since {{A = π r^2}}, {{r^2 = 1.0 * 10^(-6)}} m², giving radius {{r = 1.0 * 10^(-3)}} m = 1.0 mm and diameter {{d = 2 r = 2.0}} mm. Selecting 1.0 mm is the classic slip of reporting the radius instead of the diameter.",
      },
      {
        id: "b2-circuits-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Electrical energy transfer E = V I t",
        question:
          "A 12 V immersion heater carrying a steady current of 5.0 A runs continuously for 10 minutes inside an insulated beaker. How much electrical energy is transferred to thermal energy?",
        options: ["36 kJ", "600 J", "3.6 kJ", "72 kJ"],
        answerIndex: 0,
        hints: [
          "Calculate electrical power {{P = V I = 12 * 5.0 = 60}} W.",
          "Convert 10 minutes into SI seconds ({{10 * 60 = 600}} s) before multiplying by {{P}}.",
        ],
        explanation:
          "Using {{E = V I t}} with {{t = 10 * 60 = 600}} s gives {{E = 12 * 5.0 * 600 = 36000}} J = 36 kJ. Obtaining 600 J omits the minutes-to-seconds conversion ({{60 * 10 = 600}}).",
      },
      {
        id: "b2-circuits-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Effective resistivity of two identical-geometry rods in series",
        question:
          "Two cylindrical rods of identical length {{L}} and identical cross-sectional area {{A}} are joined end-to-end in series. Rod 1 has resistivity {{ρ_1 = 2.0 * 10^(-7)}} Ω m and Rod 2 has resistivity {{ρ_2 = 6.0 * 10^(-7)}} Ω m. What single uniform resistivity {{ρ_(\"eq\")}} over total length {{2L}} and area {{A}} would give the exact same resistance?",
        options: [
          "{{8.0 * 10^(-7)}} Ω m",
          "{{4.0 * 10^(-7)}} Ω m",
          "{{1.5 * 10^(-7)}} Ω m",
          "{{3.0 * 10^(-7)}} Ω m",
        ],
        answerIndex: 1,
        hints: [
          "Write total series resistance as {{R_(\"tot\") = ρ_1L/A + ρ_2L/A}}.",
          "Equate {{R_(\"tot\")}} to {{ρ_(\"eq\") (2L) / A}} and cancel {{L / A}}.",
        ],
        explanation:
          "Equating {{(ρ_1 + ρ_2) L / A = ρ_(\"eq\") (2L) / A}} yields {{ρ_(\"eq\") = (ρ_1 + ρ_2) / 2 = (2.0 + 6.0) * 10^(-7) / 2 = 4.0 * 10^(-7)}} Ω m. Choosing {{8.0 * 10^(-7)}} Ω m forgets that the combined rod has total length {{2L}} rather than {{L}}.",
      },
      {
        id: "b2-circuits-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Choosing a parallel shunt resistor to hit a target resistance",
        question:
          "A technician has a 12 Ω resistor and wants to lower its effective resistance to 4.0 Ω by wiring a second resistor {{R_2}} in parallel with it. What value of {{R_2}} is required?",
        options: ["8.0 Ω", "3.0 Ω", "16 Ω", "6.0 Ω"],
        answerIndex: 3,
        hints: [
          "Substitute {{R_p = 4.0}} Ω and {{R_1 = 12}} Ω into {{1 / R_p = 1 / R_1 + 1 / R_2}} and solve for {{R_2}}.",
        ],
        explanation:
          "From {{1 / R_2 = 1 / 4.0 - 1 / 12 = 3 / 12 - 1 / 12 = 2 / 12 = 1 / 6}}, taking the reciprocal gives {{R_2 = 6.0}} Ω (check: {{(12 * 6) / (12 + 6) = 4.0}} Ω). Choosing 8.0 Ω simply subtracts {{12 - 4}}, while 3.0 Ω erroneously puts 12 Ω and 4.0 Ω in parallel.",
      },
      {
        id: "b2-circuits-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Series current bottleneck with power-rated resistors",
        question:
          "A 100 Ω resistor (maximum safe power rating 1.0 W) and a 200 Ω resistor (maximum safe power rating 0.50 W) are connected in series across a variable ideal DC supply. What is the maximum safe supply voltage that can be applied without exceeding either resistor's power rating?",
        options: ["15 V", "20 V", "30 V", "10 V"],
        answerIndex: 0,
        hints: [
          "Calculate each resistor's maximum safe current separately using {{I_(\"max\") = sqrt(P_(\"max\") / R)}}.",
          "In series both resistors carry the SAME current, so the circuit current cannot exceed the smaller safe current limit; then compute {{V_(\"max\") = I_(\"limit\") (R_1 + R_2)}}.",
        ],
        explanation:
          "Maximum safe currents are {{I_1 = sqrt(1.0 / 100) = 0.10}} A and {{I_2 = sqrt(0.50 / 200) = 0.050}} A. Because series resistors share identical current, the bottleneck is 0.050 A, giving {{V_(\"max\") = 0.050 * (100 + 200) = 15}} V. Adding the two individual max voltages ({{10 + 10 = 20}} V) is a classic trap that drives 0.067 A through the 200 Ω resistor and overloads it at 0.89 W.",
      },
      {
        id: "b2-circuits-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Voltmeter loading across the larger of two unequal resistors",
        question:
          "A 10 kΩ resistor and a 30 kΩ resistor are wired in series across an ideal 20.0 V supply. A non-ideal voltmeter of resistance 30 kΩ is connected across the 30 kΩ resistor. What voltage does the voltmeter display?",
        options: ["15.0 V", "8.0 V", "12.0 V", "10.0 V"],
        answerIndex: 2,
        hints: [
          "Combine the 30 kΩ voltmeter in parallel with the 30 kΩ resistor to get an effective resistance of 15 kΩ.",
          "Apply the potential divider formula with 10 kΩ on top and 15 kΩ on the bottom.",
        ],
        explanation:
          "The 30 kΩ voltmeter in parallel with the 30 kΩ resistor reduces that section to {{30 / 2 = 15}} kΩ. The divider now yields {{V = 20.0 * 15 / (10 + 15) = 300 / 25 = 12.0}} V. Selecting 15.0 V gives the unloaded p.d., while 8.0 V is the p.d. across the 10 kΩ resistor.",
      },
      {
        id: "b2-circuits-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Circulating current between two unequal parallel cells",
        question:
          "Two parallel branches connect nodes A and B. Branch 1 holds an ideal 12.0 V cell (+ toward A) in series with a 4.0 Ω resistor. Branch 2 holds an ideal 6.0 V cell (+ toward A) in series with a 2.0 Ω resistor. No other components are connected. What current circulates around the closed loop, and in which direction through the 6.0 V cell?",
        options: [
          "1.0 A flowing into the positive terminal of the 6.0 V cell",
          "1.0 A flowing out of the positive terminal of the 6.0 V cell",
          "3.0 A flowing into the positive terminal of the 6.0 V cell",
          "3.0 A flowing out of the positive terminal of the 6.0 V cell",
        ],
        answerIndex: 0,
        hints: [
          "Trace around the single closed loop formed by Branch 1 and Branch 2: the two cells oppose each other.",
          "Divide net EMF ({{12.0 - 6.0}}) by total loop resistance ({{4.0 + 2.0}}); the larger EMF dominates the current direction.",
        ],
        explanation:
          "Around the closed loop, net EMF is {{12.0 - 6.0 = 6.0}} V and total loop resistance is {{4.0 + 2.0 = 6.0}} Ω, producing a circulating current of {{6.0 / 6.0 = 1.0}} A driven by the stronger 12.0 V cell **into** the positive terminal of the 6.0 V cell (charging it). Computing 3.0 A mistakenly adds the two EMFs together.",
      },
      {
        id: "b2-circuits-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Collapsing a shorted bridge into series–parallel blocks",
        question:
          "Between terminals A and B, the top branch has a 6.0 Ω resistor (A to X) in series with a 12.0 Ω resistor (X to B), while the bottom branch has a 12.0 Ω resistor (A to Y) in series with a 6.0 Ω resistor (Y to B). A zero-resistance wire directly connects node X to node Y. What is the equivalent resistance between A and B?",
        options: ["9.0 Ω", "8.0 Ω", "4.0 Ω", "18 Ω"],
        answerIndex: 1,
        hints: [
          "Because the zero-resistance wire merges X and Y into a single equipotential node, redraw the network as a left parallel pair in series with a right parallel pair.",
          "Compute {{6.0}} Ω in parallel with {{12.0}} Ω for each half, then add the two halves in series.",
        ],
        explanation:
          "Shorting X to Y merges them into one node, placing the left 6.0 Ω and 12.0 Ω resistors in parallel ({{(6.0 * 12.0) / 18.0 = 4.0}} Ω) in series with the right 12.0 Ω and 6.0 Ω parallel pair (also 4.0 Ω). Total resistance is {{4.0 + 4.0 = 8.0}} Ω. Getting 9.0 Ω ignores the connecting wire X–Y (which would leave 18 Ω in parallel with 18 Ω).",
      },
      {
        id: "b2-circuits-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Linking electrical efficiency η to terminal voltage V/ε",
        question:
          "A battery of EMF 10.0 V delivers power to an external resistor with an electrical efficiency of 80%. What is the terminal potential difference across the battery?",
        options: ["2.0 V", "12.5 V", "5.0 V", "8.0 V"],
        answerIndex: 3,
        hints: [
          "Express electrical efficiency as {{η = P_(\"load\") / P_(\"total\") = (V I) / (ε I) = V / ε}}.",
        ],
        explanation:
          "Since the same current {{I}} passes through the load and the battery, {{η = (V I) / (ε I) = V / ε}}, so {{V = η ε = 0.80 * 10.0 = 8.0}} V. Selecting 2.0 V gives the lost volts dropped inside the battery rather than the terminal potential difference.",
      },
      {
        id: "b2-circuits-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Voltmeter loading on a high-internal-resistance cell",
        question:
          "A laboratory zinc–copper cell has an EMF of 1.10 V and a large internal resistance of 2.0 kΩ. A student measures its open-circuit terminal voltage with a voltmeter of resistance 20 kΩ. What reading does the voltmeter show?",
        options: ["1.10 V", "0.10 V", "1.00 V", "0.55 V"],
        answerIndex: 2,
        hints: [
          "Treat the 20 kΩ voltmeter as the external load resistor {{R}} connected across the cell.",
          "Calculate {{V = ε R / (R + r) = 1.10 * 20 / (20 + 2.0)}}.",
        ],
        explanation:
          "The voltmeter draws a small current through the 2.0 kΩ internal resistance, acting as a potential divider: {{V = 1.10 * 20 / (20 + 2.0) = 22.0 / 22.0 = 1.00}} V. Selecting 1.10 V assumes an ideal infinite-resistance meter, while 0.10 V is the internal lost voltage.",
      },
      {
        id: "b2-circuits-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Geometric-mean pairing for equal load power",
        question:
          "A battery with internal resistance 6.0 Ω delivers a certain power {{P}} to a 4.0 Ω external resistor. To what other external resistance {{R_2}} will the same battery deliver the exact same power {{P}}?",
        options: ["8.0 Ω", "9.0 Ω", "6.0 Ω", "12 Ω"],
        answerIndex: 1,
        hints: [
          "Equate {{ε^2 R_1 / (R_1 + r)^2 = ε^2 R_2 / (R_2 + r)^2}} with {{R_1 = 4.0}} Ω and {{r = 6.0}} Ω.",
          "Remember the symmetric power pairing satisfies the geometric mean {{R_1 R_2 = r^2}}.",
        ],
        explanation:
          "Equal power at two distinct loads {{R_1 ≠ R_2}} requires {{R_1 R_2 = r^2}}, so {{R_2 = r^2 / R_1 = 6.0^2 / 4.0 = 36 / 4.0 = 9.0}} Ω (check: {{4 / (4+6)^2 = 0.04}} and {{9 / (9+6)^2 = 9 / 225 = 0.04}}). Picking 8.0 Ω assumes arithmetic symmetry around 6.0 Ω instead of geometric symmetry.",
      },
      {
        id: "b2-circuits-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Battery operating lifetime including internal resistance",
        question:
          "A 1.5 V cell with internal resistance 0.25 Ω is rated to store 5400 C of usable charge before depletion. If it powers a 2.75 Ω lamp at constant EMF and internal resistance, for how many hours can it run the lamp?",
        options: ["3.0 hours", "2.75 hours", "1.5 hours", "6.0 hours"],
        answerIndex: 0,
        hints: [
          "Find the circuit current including internal resistance: {{I = ε / (R + r)}}.",
          "Compute operating time in seconds from {{t = Δq / I}}, then divide by 3600 to convert to hours.",
        ],
        explanation:
          "Circuit current is {{I = 1.5 / (2.75 + 0.25) = 1.5 / 3.0 = 0.50}} A. Operating time is {{t = 5400 / 0.50 = 10800}} s = {{10800 / 3600 = 3.0}} hours. Selecting 2.75 hours omits internal resistance {{r = 0.25}} Ω when calculating current.",
      },
      {
        id: "b2-circuits-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Ratio of load power at R = 3r to peak load power",
        question:
          "A real cell of EMF {{ε}} and internal resistance {{r}} is connected to an external resistor of resistance {{R = 3r}}. What is the ratio of the power dissipated in this load to the maximum possible load power {{P / P_(\"max\")}}?",
        options: ["0.25", "0.33", "0.50", "0.75"],
        answerIndex: 3,
        hints: [
          "Substitute {{R = 3r}} into {{P = ε^2 R / (R + r)^2}} and simplify in terms of {{ε^2 / r}}.",
          "Divide your expression for {{P}} by the maximum power transfer formula {{P_(\"max\") = ε^2 / (4 r)}}.",
        ],
        explanation:
          "At {{R = 3r}}, {{P = ε^2 (3r) / (4r)^2 = (3 / 16) (ε^2 / r)}}. Comparing with {{P_(\"max\") = (1 / 4)(ε^2 / r) = (4 / 16)(ε^2 / r)}} gives {{P / P_(\"max\") = 3 / 4 = 0.75}} (showing the peak of the {{P–R}} curve is quite broad!). Selecting 0.33 assumes power simply scales inversely with {{R / r}}.",
      },
      {
        id: "b2-circuits-m6-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "potential-dividers-sensors",
        strategy: "Why sensors require potential dividers for electronics",
        question:
          "Why is a thermistor or LDR normally placed in series with a fixed resistor inside a potential divider rather than wired directly alone across a constant-voltage battery when feeding a digital comparator?",
        options: [
          "Connecting a sensor alone across a constant-voltage supply causes its resistance to stay fixed",
          "A fixed resistor converts alternating current from the battery into direct current for the sensor",
          "A comparator detects changes in voltage, and the divider converts resistance changes into a varying p.d.",
          "Adding a fixed resistor in series doubles the battery's EMF available to the comparator input",
        ],
        answerIndex: 2,
        hints: [
          "If a sensor sits alone across an ideal battery, what is the voltage across it even as its resistance changes?",
        ],
        explanation:
          "Wired alone across an ideal constant-voltage supply, a sensor's p.d. stays locked at the supply voltage regardless of how its resistance changes. Pairing it with a fixed resistor in a potential divider converts resistance shifts into a varying output voltage that a comparator or microcontroller can read.",
      },
      {
        id: "b2-circuits-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Voltage swing of an NTC thermistor divider across two temperatures",
        question:
          "An ideal 12.0 V supply powers a potential divider made of a fixed 2.0 kΩ top resistor and a bottom NTC thermistor. At 20 °C the thermistor has resistance 6.0 kΩ; when heated to 80 °C its resistance falls to 0.50 kΩ. By how much does the unloaded output p.d. across the thermistor decrease?",
        options: ["2.4 V", "9.0 V", "6.6 V", "3.6 V"],
        answerIndex: 2,
        hints: [
          "Compute {{V_20 = 12.0 * 6.0 / (2.0 + 6.0)}} and {{V_80 = 12.0 * 0.50 / (2.0 + 0.50)}}.",
          "Subtract {{V_80}} from {{V_20}} to obtain the decrease.",
        ],
        explanation:
          "At 20 °C, {{V_20 = 12.0 * 6.0 / 8.0 = 9.0}} V; at 80 °C, {{V_80 = 12.0 * 0.50 / 2.5 = 2.4}} V. Thus the thermistor's output p.d. decreases by {{9.0 - 2.4 = 6.6}} V. Choosing 2.4 V gives the final voltage rather than the change, while 9.0 V is the starting voltage.",
      },
      {
        id: "b2-circuits-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Potentiometer wire with a series limiting resistor",
        question:
          "A uniform 1.00 m potentiometer wire of total resistance 15 Ω is connected in series with a fixed 5.0 Ω protective resistor across an ideal 8.0 V supply. What is the unloaded potential difference between the 0 V end of the wire and a sliding contact placed 60 cm from that end?",
        options: ["3.6 V", "4.8 V", "2.4 V", "6.0 V"],
        answerIndex: 0,
        hints: [
          "First find the potential difference dropped across the entire 1.00 m wire (15 Ω out of 20 Ω total).",
          "Multiply that wire voltage by the length fraction {{(60 \" cm\") / (100 \" cm\") = 0.60}}.",
        ],
        explanation:
          "Total series resistance is {{15 + 5.0 = 20}} Ω, so the entire 15 Ω wire receives {{8.0 * 15 / 20 = 6.0}} V. At 60 cm from the 0 V end, the unloaded p.d. is {{0.60 * 6.0 = 3.6}} V. Selecting 4.8 V ignores the 5.0 Ω series resistor and takes {{0.60 * 8.0}} V.",
      },
      {
        id: "b2-circuits-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "potential-dividers-sensors",
        strategy: "Tuning the threshold temperature of an NTC divider",
        question:
          "An overheat alarm circuit consists of an NTC thermistor in series with a fixed resistor {{R_1}} across an ideal 12 V supply, with the alarm triggering when the p.d. across {{R_1}} exceeds 6.0 V. If a technician replaces {{R_1}} with a LARGER fixed resistor, how does the trigger temperature change?",
        options: [
          "Trigger temperature rises because the thermistor must reach a lower resistance to match R₁",
          "Trigger temperature stays unchanged because the threshold voltage remains fixed at 6.0 V",
          "Trigger temperature rises because larger R₁ lowers the total current through the divider",
          "Trigger temperature falls because the thermistor matches the larger R₁ at a lower temperature",
        ],
        answerIndex: 3,
        hints: [
          "For {{V_1}} to equal 6.0 V (half of 12 V), what must {{R_(\"therm\")}} equal relative to {{R_1}}?",
          "If the thermistor now triggers at a larger resistance, is the corresponding temperature higher or lower for an NTC thermistor?",
        ],
        explanation:
          "Triggering at 6.0 V (half of 12 V) occurs precisely when {{R_(\"therm\") = R_1}}. Increasing {{R_1}} means triggering occurs at a larger thermistor resistance, which for an NTC thermistor happens at a **lower** temperature. Assuming the trigger temperature rises reverses the negative temperature coefficient of an NTC thermistor.",
      },
      {
        id: "b2-circuits-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "potential-dividers-sensors",
        strategy: "Loaded potential divider driven by a real cell",
        question:
          "A battery of EMF 15.0 V and internal resistance 1.0 Ω powers a potential divider with {{R_1 = 2.0}} Ω and {{R_2 = 6.0}} Ω. A 3.0 Ω load resistor is connected in parallel across {{R_2}}. What is the potential difference across the 3.0 Ω load resistor?",
        options: ["7.5 V", "6.0 V", "10.0 V", "11.3 V"],
        answerIndex: 1,
        hints: [
          "Combine {{R_2 = 6.0}} Ω in parallel with the 3.0 Ω load first: {{R_(\"eff\") = (6.0 * 3.0) / (6.0 + 3.0)}}.",
          "Include internal resistance {{r = 1.0}} Ω in series with {{R_1}} and {{R_(\"eff\")}} to find total current {{I}}, then compute {{V_(\"load\") = I R_(\"eff\")}}.",
        ],
        explanation:
          "The bottom parallel combination has resistance {{R_(\"eff\") = (6.0 * 3.0) / (6.0 + 3.0) = 2.0}} Ω. Total loop resistance including internal resistance is {{1.0 + 2.0 + 2.0 = 5.0}} Ω, so {{I = 15.0 / 5.0 = 3.0}} A and {{V_(\"load\") = 3.0 * 2.0 = 6.0}} V. Selecting 7.5 V omits internal resistance {{r = 1.0}} Ω, while 10.0 V ignores the 3.0 Ω load.",
      },
    ],
  },
];
