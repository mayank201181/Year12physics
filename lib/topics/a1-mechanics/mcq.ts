import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: FOUNDATIONS & CORE CONCEPTS (answerIndex spread: 4, 4, 4, 3)
  // ===========================================================================
  {
    id: "a1-mechanics-m1",
    title: "Paper 1A · Set 1 — Foundations & Core Concepts",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "SUVAT (average velocity)",
        question:
          "A cyclist accelerates uniformly from {{4.0}} m s⁻¹ to {{12.0}} m s⁻¹ in {{4.0}} s along a straight road. What distance does the cyclist travel during this interval?",
        options: ["32 m", "16 m", "24 m", "48 m"],
        answerIndex: 0,
        hints: [
          "List the known SUVAT quantities: u = 4.0 m s⁻¹, v = 12.0 m s⁻¹, t = 4.0 s, and you want s.",
          "Acceleration is neither given nor needed, so use s = ((u + v)/2)t.",
        ],
        explanation:
          "With constant acceleration, average velocity is {{(4.0 + 12.0)/2 = 8.0}} m s⁻¹, so {{s = 8.0 * 4.0 = 32}} m. Multiplying {{4.0 * 4.0 = 16}} m ignores the acceleration, and {{12.0 * 4.0 = 48}} m assumes the cyclist travelled at top speed the whole time.",
      },
      {
        id: "a1-mechanics-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "kinematics-projectiles",
        strategy: "Free-fall kinematics",
        question:
          "A stone is thrown vertically upwards in a vacuum near Earth's surface. At the very highest point of its flight, what are the magnitudes of its velocity and acceleration?",
        options: [
          "Velocity 0 m s⁻¹ and acceleration 0 m s⁻²",
          "Velocity 9.81 m s⁻¹ and acceleration 0 m s⁻²",
          "Velocity 0 m s⁻¹ and acceleration 9.81 m s⁻²",
          "Velocity 9.81 m s⁻¹ and acceleration 9.81 m s⁻²",
        ],
        answerIndex: 2,
        hints: [
          "At the turning point, vertical motion momentarily stops before reversing downwards.",
          "Does Earth's gravity switch off at the top of the throw?",
        ],
        explanation:
          "At the highest point the stone momentarily stops rising, so {{v = 0}}, yet weight {{mg}} still acts vertically downwards, giving constant downward acceleration {{g = 9.81}} m s⁻². Setting acceleration to zero at the peak would mean the stone could never start falling back down.",
      },
      {
        id: "a1-mechanics-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Independent 2D projectile components",
        question:
          "A ball is launched horizontally at {{15.0}} m s⁻¹ from a balcony {{19.62}} m above level ground (take {{g = 9.81}} m s⁻² and neglect air resistance). How far horizontally from the base of the balcony does the ball land?",
        options: ["15.0 m", "30.0 m", "45.0 m", "60.0 m"],
        answerIndex: 1,
        hints: [
          "Find the time of fall first using vertical motion with u_y = 0.",
          "Use s_y = ½gt² to find t, then compute horizontal range x = u_x t.",
        ],
        explanation:
          "Vertically: {{19.62 = (1/2)(9.81)t^2 = 4.905 t^2}}, so {{t^2 = 4.00}} and {{t = 2.00}} s. Horizontally, velocity stays constant at {{15.0}} m s⁻¹, giving {{x = 15.0 * 2.00 = 30.0}} m. Forgetting the factor of {{1/2}} gives {{t = 1.41}} s, while squaring {{t}} gives 60.0 m.",
      },
      {
        id: "a1-mechanics-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "kinematics-projectiles",
        strategy: "Qualitative fluid drag",
        question:
          "Compared with an ideal trajectory in a vacuum, how does air resistance alter the path of a ball launched obliquely from level ground?",
        options: [
          "Higher maximum height, longer horizontal range and steeper ascent",
          "Same maximum height, shorter horizontal range and symmetric curve",
          "Lower maximum height, longer horizontal range and gentler descent",
          "Lower maximum height, shorter horizontal range and steeper descent",
        ],
        answerIndex: 3,
        hints: [
          "Air drag always opposes the instantaneous velocity, removing mechanical energy throughout flight.",
          "Because horizontal speed continuously decreases, compare the steepness of the falling branch with the rising branch.",
        ],
        explanation:
          "Drag opposes upward motion (lowering peak height) and continuously reduces horizontal velocity (shortening range and making the final descent steeper than the launch ascent, breaking symmetry).",
      },
      {
        id: "a1-mechanics-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "forces-newton-friction",
        strategy: "Newton's 3rd Law pair test",
        question:
          "A wooden crate sits motionless on a rough horizontal floor. Which force is the Newton's third-law reaction pair to Earth's downward gravitational pull on the crate?",
        options: [
          "The upward gravitational pull of the crate on the Earth",
          "The upward normal contact force of the floor on the crate",
          "The downward normal contact force of the crate on the floor",
          "The horizontal static friction force of the floor on the crate",
        ],
        answerIndex: 0,
        hints: [
          "A Newton's third-law pair must be the SAME type of force acting on TWO DIFFERENT objects.",
          "Swap the roles of 'Earth' and 'crate' in the phrase 'gravitational pull of Earth on the crate'.",
        ],
        explanation:
          "Swapping the interacting bodies gives the upward gravitational pull of the crate on Earth — same force type (gravitational), equal magnitude, opposite direction, on different bodies. The floor's upward normal force acts on the same crate and is an electromagnetic contact force, not a third-law pair to gravity.",
      },
      {
        id: "a1-mechanics-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "forces-newton-friction",
        strategy: "Self-adjusting static friction",
        question:
          "A {{6.0}} kg block rests on a rough horizontal table where {{μ_s = 0.40}} and {{μ_d = 0.25}} ({{g = 9.81}} m s⁻²). A horizontal pull of {{18.0}} N is applied to the block. What is the magnitude of the friction force acting on the block?",
        options: ["14.7 N", "23.5 N", "18.0 N", "5.54 N"],
        answerIndex: 2,
        hints: [
          "First calculate the maximum possible static friction F_s,max = μ_s F_N.",
          "Compare the applied pull (18.0 N) with F_s,max to decide whether the block moves.",
        ],
        explanation:
          "Maximum static friction is {{F_(s,max) = 0.40 * 6.0 * 9.81 = 23.5}} N. Since the applied pull ({{18.0}} N) is less than {{23.5}} N, the block stays at rest in equilibrium, so static friction self-adjusts to match the pull at exactly {{18.0}} N (not 23.5 N, and not dynamic friction 14.7 N).",
      },
      {
        id: "a1-mechanics-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Archimedes' principle",
        question:
          "A small solid sphere of volume {{4.0 * 10^(-4)}} m³ is completely submerged in water of density {{1000}} kg m⁻³ ({{g = 9.81}} m s⁻²). What is the magnitude of the upward buoyancy force acting on the sphere?",
        options: ["0.392 N", "3.92 N", "39.2 N", "0.400 N"],
        answerIndex: 1,
        hints: [
          "Use the IB Data Booklet buoyancy formula F_b = ρ V g.",
          "Be careful with powers of ten: 1000 × 4.0 × 10⁻⁴ = 0.40 kg of displaced water.",
        ],
        explanation:
          "Buoyancy equals the weight of displaced fluid: {{F_b = ρ V g = 1000 * 4.0 * 10^(-4) * 9.81 = 3.924}} N ≈ 3.92 N. Leaving out {{g}} gives 0.400 kg (a mass, not a force), and slipping a power of ten yields 0.392 N or 39.2 N.",
      },
      {
        id: "a1-mechanics-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Inclined-plane force resolution",
        question:
          "A {{2.0}} kg block slides down a frictionless ramp inclined at {{30°}} to the horizontal ({{g = 9.81}} m s⁻²). What is the magnitude of the normal reaction force exerted by the ramp on the block?",
        options: ["9.81 N", "19.6 N", "11.3 N", "17.0 N"],
        answerIndex: 3,
        hints: [
          "There is no acceleration perpendicular to the ramp surface, so F_N balances the perpendicular component of weight.",
          "Resolve mg perpendicular to the slope: F_N = mg cos 30°.",
        ],
        explanation:
          "Perpendicular to the slope, {{F_N = m g cos 30° = 2.0 * 9.81 * 0.8660 = 16.99}} N ≈ 17.0 N. Using {{mg sin 30° = 9.81}} N finds the parallel downhill component instead of the normal force, and {{19.6}} N is the full vertical weight.",
      },
      {
        id: "a1-mechanics-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Vector sign in rebound impulse",
        question:
          "A {{0.50}} kg ball travelling horizontally at {{8.0}} m s⁻¹ strikes a rigid vertical wall perpendicularly and rebounds straight back at {{6.0}} m s⁻¹. What is the magnitude of the impulse exerted on the ball by the wall?",
        options: ["7.0 N s", "1.0 N s", "4.0 N s", "14 N s"],
        answerIndex: 0,
        hints: [
          "Velocity reverses direction on rebound — choose a positive direction so u and v have opposite signs.",
          "Compute J = Δp = m(v − u).",
        ],
        explanation:
          "Taking the rebound direction as positive gives {{u = -8.0}} m s⁻¹ and {{v = +6.0}} m s⁻¹, so {{J = 0.50 * (6.0 - (-8.0)) = 0.50 * 14.0 = 7.0}} N s. Subtracting speeds ({{0.50 * (8.0 - 6.0) = 1.0}} N s) forgets the vector direction reversal.",
      },
      {
        id: "a1-mechanics-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "1D conservation of linear momentum",
        question:
          "A {{3.0}} kg trolley moving right at {{4.0}} m s⁻¹ collides with and sticks to a stationary {{1.0}} kg trolley on a frictionless horizontal track. What is their common speed immediately after impact?",
        options: ["1.0 m s⁻¹", "2.0 m s⁻¹", "3.0 m s⁻¹", "4.0 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "With no external horizontal force, total linear momentum is conserved.",
          "Set m_1 u_1 = (m_1 + m_2) v and solve for v.",
        ],
        explanation:
          "Total initial momentum is {{3.0 * 4.0 + 1.0 * 0 = 12.0}} kg m s⁻¹. After sticking together, the combined mass is {{4.0}} kg, so {{v = 12.0 / 4.0 = 3.0}} m s⁻¹. Dividing by 6 or forgetting the 3.0 kg mass produces the wrong speeds.",
      },
      {
        id: "a1-mechanics-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Centripetal force",
        question:
          "A stone of mass {{0.40}} kg is whirled in a horizontal circle of radius {{0.80}} m at a constant speed of {{4.0}} m s⁻¹. What is the magnitude of the resultant centripetal force acting on the stone?",
        options: ["2.0 N", "8.0 N", "16 N", "4.0 N"],
        answerIndex: 1,
        hints: [
          "Recall the centripetal force formula linking mass m, speed v and radius r.",
          "Substitute into F_c = mv²/r and make sure you square v.",
        ],
        explanation:
          "{{F_c = (m v^2)/r = (0.40 * 4.0^2)/0.80 = 6.4 / 0.80 = 8.0}} N. Forgetting to square {{v}} gives {{2.0}} N, while multiplying by {{r}} instead of dividing gives incorrect units and value.",
      },
      {
        id: "a1-mechanics-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "momentum-circular",
        strategy: "Uniform circular motion vectors",
        question:
          "A satellite moves around Earth in a uniform circular orbit at constant speed. Which statement about the satellite's motion is correct?",
        options: [
          "Its velocity is constant and its net acceleration is zero",
          "Its momentum is constant and centripetal force does work",
          "Its speed is constant and its net force acts tangentially",
          "Its speed is constant and its acceleration points inward",
        ],
        answerIndex: 3,
        hints: [
          "Velocity and momentum are vectors — do they stay constant when direction continuously turns?",
          "Centripetal force and acceleration point radially toward the centre of the circle, perpendicular to velocity.",
        ],
        explanation:
          "Because the direction of motion turns continuously, velocity and momentum change continuously even though speed is constant. The resultant gravitational force and centripetal acceleration always point radially inwards, doing zero work.",
      },
      {
        id: "a1-mechanics-m1-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Work done at an angle",
        question:
          "A constant tension of {{50}} N pulls a suitcase {{10}} m across a horizontal floor along a strap angled at {{60°}} above the horizontal. How much mechanical work is done by the {{50}} N force?",
        options: ["250 J", "433 J", "500 J", "125 J"],
        answerIndex: 0,
        hints: [
          "Only the component of force parallel to displacement does mechanical work.",
          "Apply W = F s cos θ with θ = 60° (cos 60° = 0.50).",
        ],
        explanation:
          "{{W = F s cos 60° = 50 * 10 * 0.50 = 250}} J. Ignoring the angle gives {{500}} J, and mistakenly using {{sin 60°}} gives {{433}} J.",
      },
      {
        id: "a1-mechanics-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Elastic potential energy",
        question:
          "A Hookean spring of spring constant {{200}} N m⁻¹ is stretched by {{0.15}} m within its elastic limit. How much elastic potential energy is stored in the spring?",
        options: ["15.0 J", "4.50 J", "2.25 J", "30.0 J"],
        answerIndex: 2,
        hints: [
          "Elastic potential energy is the area under the triangular F–x graph: E_H = ½kΔx².",
          "Square Δx = 0.15 m first (0.0225 m²), then multiply by ½ × 200.",
        ],
        explanation:
          "{{E_H = (1/2) k Δx^2 = (1/2)(200)(0.15)^2 = 100 * 0.0225 = 2.25}} J. Omitting the {{1/2}} gives {{4.50}} J, while forgetting to square {{0.15}} gives {{15.0}} J.",
      },
      {
        id: "a1-mechanics-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Efficiency ratio",
        question:
          "An electric hoist motor draws {{800}} W of electrical power while raising a load at a useful mechanical output power of {{520}} W. What is the efficiency of the motor?",
        options: ["35%", "65%", "52%", "72%"],
        answerIndex: 1,
        hints: [
          "Efficiency is the ratio of useful output power to total input power.",
          "Compute η = (520 / 800) × 100%.",
        ],
        explanation:
          "{{η = (P_useful / P_total) * 100% = (520 / 800) * 100% = 65%}}. The remaining {{35%}} ({{280}} W) is the wasted fraction dissipated mainly as thermal energy.",
      },
      {
        id: "a1-mechanics-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Distance vs displacement on curved paths",
        question:
          "A runner completes exactly one half-lap around a circular athletics track of radius {{50.0}} m, moving from one end of a diameter to the opposite end. What are the total distance travelled and the magnitude of the runner's displacement?",
        options: [
          "Distance 100 m and displacement 100 m",
          "Distance 157 m and displacement 0 m",
          "Distance 314 m and displacement 100 m",
          "Distance 157 m and displacement 100 m",
        ],
        answerIndex: 3,
        hints: [
          "Distance is the curved arc length travelled along the semicircle: π r.",
          "Displacement is the straight-line vector connecting start to finish (one diameter = 2r).",
        ],
        explanation:
          "One half-lap covers a semicircular arc of length {{pi r = pi * 50.0 = 157}} m (distance), while the straight-line chord from start to finish is the diameter {{2 r = 100}} m (displacement). Giving displacement as {{0}} m applies to a full lap, whereas {{314}} m is the full circumference.",
      },
      {
        id: "a1-mechanics-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "forces-newton-friction",
        strategy: "Newton's 3rd Law in asymmetric collisions",
        question:
          "A fully loaded {{12 000}} kg lorry collides head-on with a {{1200}} kg compact car on a level road. During the instant of impact, how does the magnitude of the contact force exerted by the lorry on the car compare with that exerted by the car on the lorry?",
        options: [
          "They have the exact same magnitude throughout the collision",
          "The lorry exerts a force ten times greater because of its mass",
          "The car exerts a smaller force because it decelerates more",
          "The lorry exerts a larger force only while moving faster",
        ],
        answerIndex: 0,
        hints: [
          "Think about Newton's third law of motion for two interacting bodies.",
          "Do equal forces produce equal accelerations when masses differ by a factor of 10?",
        ],
        explanation:
          "By Newton's third law, the contact forces between lorry and car form an action–reaction pair and are ALWAYS equal in magnitude and opposite in direction at every instant, regardless of mass or speed. A common misconception confuses force with acceleration: the lighter car suffers ten times greater acceleration ({{a = F/m}}), not ten times greater force.",
      },
      {
        id: "a1-mechanics-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "momentum-circular",
        strategy: "Rebound vs sticking impulse",
        question:
          "A rubber ball and a soft clay ball of identical mass {{m}} are thrown horizontally at the same speed {{v}} straight toward a rigid brick wall. The rubber ball rebounds elastically at speed {{v}}, whereas the clay ball sticks to the wall. How do the magnitudes of the impulses exerted by the wall on the two balls compare?",
        options: [
          "Both balls receive the same impulse of magnitude mv",
          "The clay ball receives twice the impulse of the rubber ball",
          "The rubber ball receives twice the impulse of the clay ball",
          "The rubber ball receives zero impulse because speed is unchanged",
        ],
        answerIndex: 2,
        hints: [
          "Impulse is the vector change in momentum: J = m(v_final − v_initial).",
          "Compute |Δp| for stopping from +v to 0 versus reversing from +v to −v.",
        ],
        explanation:
          "Stopping the clay ball changes momentum by {{|0 - mv| = mv}}, whereas reversing the rubber ball from {{+v}} to {{-v}} changes momentum by {{|-mv - mv| = 2mv}} — twice as large. Claiming zero impulse for the rubber ball confuses scalar speed with vector velocity.",
      },
      {
        id: "a1-mechanics-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "work-energy-power",
        strategy: "Work done by a perpendicular normal reaction",
        question:
          "A {{4.0}} kg crate slides {{5.0}} m down a smooth ramp inclined at {{30°}} to the horizontal ({{g = 9.81}} m s⁻²). How much mechanical work is done on the crate by the normal reaction force from the ramp?",
        options: ["196 J", "170 J", "98.1 J", "0 J"],
        answerIndex: 3,
        hints: [
          "Identify the angle θ between the normal reaction force and the displacement down the ramp.",
          "Apply W = F s cos θ.",
        ],
        explanation:
          "The normal reaction force acts strictly perpendicular ({{θ = 90°}}) to the ramp surface along which the crate moves, so {{W = F_N s cos 90° = 0}} J. Multiplying {{F_N = mg cos 30°}} by {{5.0}} m mistakenly gives {{170}} J, while {{98.1}} J is the work done by gravity.",
      },
      {
        id: "a1-mechanics-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Sankey diagram power balance",
        question:
          "A Sankey diagram for an industrial water pump shows an electrical input arrow of {{1200}} W splitting into a straight useful mechanical output arrow, a curved thermal-loss arrow of {{420}} W, and a curved sound-loss arrow of {{60}} W. What is the efficiency of the pump?",
        options: ["40%", "60%", "65%", "35%"],
        answerIndex: 1,
        hints: [
          "Conservation of energy requires total input power to equal useful output plus all wasted powers.",
          "Find P_useful first, then compute η = (P_useful / P_total) × 100%.",
        ],
        explanation:
          "Total wasted power is {{420 + 60 = 480}} W, leaving useful mechanical output {{P_useful = 1200 - 480 = 720}} W. Efficiency is {{(720 / 1200) * 100% = 60%}}. Taking {{480 / 1200 = 40%}} gives the wasted percentage, while ignoring the {{60}} W sound branch yields the trap value {{65%}}.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: MULTI-STEP IB APPLICATIONS (answerIndex spread: 4, 4, 3, 4)
  // ===========================================================================
  {
    id: "a1-mechanics-m2",
    title: "Paper 1A · Set 2 — Multi-Step IB Applications",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Two-stage motion / v–t area",
        question:
          "A car starts from rest, accelerates uniformly at {{2.5}} m s⁻² for {{6.0}} s, and then continues at constant velocity for a further {{4.0}} s. What total displacement does the car cover in the {{10.0}} s?",
        options: ["90 m", "105 m", "125 m", "150 m"],
        answerIndex: 1,
        hints: [
          "Split the journey into the acceleration stage (0–6 s) and the constant-velocity stage (6–10 s).",
          "Find the speed reached at t = 6.0 s first (v = at), then sum the triangle area and rectangle area on a v–t graph.",
        ],
        explanation:
          "After {{6.0}} s, {{v = 2.5 * 6.0 = 15.0}} m s⁻¹ and {{s_1 = (1/2)(2.5)(6.0)^2 = 45}} m. Over the next {{4.0}} s at steady speed, {{s_2 = 15.0 * 4.0 = 60}} m. Total displacement is {{45 + 60 = 105}} m. Applying {{(1/2)at^2}} to all 10 s wrongly yields 125 m.",
      },
      {
        id: "a1-mechanics-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Projectile velocity at peak",
        question:
          "A ball is projected from level ground at {{20.0}} m s⁻¹ at an angle of {{30°}} above the horizontal ({{g = 9.81}} m s⁻², negligible air resistance). What is the speed of the ball at the highest point of its flight?",
        options: ["0 m s⁻¹", "10.0 m s⁻¹", "20.0 m s⁻¹", "17.3 m s⁻¹"],
        answerIndex: 3,
        hints: [
          "At the peak, v_y = 0, but is horizontal velocity zero?",
          "Calculate the constant horizontal velocity component u cos 30°.",
        ],
        explanation:
          "At maximum height {{v_y = 0}}, leaving only the unchanged horizontal velocity {{v_x = 20.0 cos 30° = 17.3}} m s⁻¹. Writing {{0}} m s⁻¹ confuses vertical velocity with total speed, while {{10.0}} m s⁻¹ is the initial vertical component {{20.0 sin 30°}}.",
      },
      {
        id: "a1-mechanics-m2-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "kinematics-projectiles",
        strategy: "Proportional scaling in free fall",
        question:
          "Sphere X is dropped from rest from a height {{H}} and takes time {{T}} to hit the floor (negligible air resistance). From what height must Sphere Y be dropped from rest to take time {{2T}}?",
        options: ["4H", "2H", "8H", "1.41H"],
        answerIndex: 0,
        hints: [
          "Write the SUVAT relation between drop height h and fall time t when u = 0.",
          "Since h = ½gt², h is proportional to t² — what happens when t doubles?",
        ],
        explanation:
          "From {{H = (1/2)g T^2}}, replacing {{T}} with {{2T}} gives {{h_Y = (1/2)g (2T)^2 = 4((1/2)g T^2) = 4H}}. Linearly guessing {{2H}} forgets that speed also grows with time during fall.",
      },
      {
        id: "a1-mechanics-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "FBD in an accelerating lift",
        question:
          "A {{70}} kg passenger stands on bathroom scales inside a lift accelerating vertically downwards at {{1.81}} m s⁻² ({{g = 9.81}} m s⁻²). What normal force does the scale register?",
        options: ["687 N", "813 N", "560 N", "127 N"],
        answerIndex: 2,
        hints: [
          "The scale reads the upward normal reaction F_N, not the true weight mg.",
          "Taking downwards as positive: mg − F_N = ma.",
        ],
        explanation:
          "Since the passenger accelerates downwards, weight exceeds normal force: {{mg - F_N = ma}} ⇒ {{F_N = mg - ma = 70 * (9.81 - 1.81) = 70 * 8.00 = 560}} N. Adding {{ma}} gives {{813}} N (which corresponds to upward acceleration), while {{687}} N is the stationary weight.",
      },
      {
        id: "a1-mechanics-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "forces-newton-friction",
        strategy: "Critical angle of repose",
        question:
          "A wooden block rests on an adjustable inclined plane. As the ramp angle {{θ}} is slowly increased from zero, the block just begins to slide when {{θ = 26.6°}} ({{tan 26.6° = 0.50}}). What is the coefficient of static friction {{μ_s}}?",
        options: ["0.45", "0.89", "0.25", "0.50"],
        answerIndex: 3,
        hints: [
          "At the instant slipping begins, static friction reaches its maximum value F_f = μ_s F_N.",
          "Balance forces along and perpendicular to the slope: mg sin θ = μ_s (mg cos θ).",
        ],
        explanation:
          "Setting {{m g sin θ = μ_s m g cos θ}} cancels {{mg}} and gives {{μ_s = sin θ / cos θ = tan θ = tan 26.6° = 0.50}}. Choosing {{0.45}} uses {{sin 26.6°}} and forgets that normal force also shrinks by {{cos θ}}.",
      },
      {
        id: "a1-mechanics-m2-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Connected-body dynamics",
        question:
          "A {{4.0}} kg block on a frictionless horizontal bench is attached by a light inextensible string over a frictionless pulley to a {{1.0}} kg hanging mass ({{g = 9.81}} m s⁻²). What is the tension in the string once the system is released?",
        options: ["7.85 N", "9.81 N", "1.96 N", "19.6 N"],
        answerIndex: 0,
        hints: [
          "Find the common acceleration first by treating both masses as a single 5.0 kg system.",
          "Then isolate the 4.0 kg block on the smooth bench: its only horizontal force is T = m_1 a.",
        ],
        explanation:
          "Whole-system acceleration is {{a = (1.0 * 9.81)/(4.0 + 1.0) = 1.962}} m s⁻². Isolating the {{4.0}} kg block gives {{T = 4.0 * 1.962 = 7.85}} N. Tension must be strictly less than the hanging weight {{9.81}} N so the hanging mass can accelerate downwards.",
      },
      {
        id: "a1-mechanics-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "forces-newton-friction",
        strategy: "Hooke's law for parallel springs",
        question:
          "Two identical Hookean springs of spring constant {{k}} are hung side-by-side in parallel to support a single mass {{m}}. Compared with one spring alone supporting mass {{m}}, what is the equilibrium extension of the parallel pair?",
        options: [
          "Twice the original extension",
          "Half the original extension",
          "Four times the original extension",
          "Equal to the original extension",
        ],
        answerIndex: 1,
        hints: [
          "In parallel, the two identical springs share the downward weight mg equally.",
          "Apply F = kx to one spring carrying load mg/2.",
        ],
        explanation:
          "Each spring supports {{mg/2}}, so its extension is {{x_parallel = (mg/2)/k = (1/2)(mg/k)}} — half the original extension (effective spring constant doubles to {{2k}}). Putting springs in *series* instead doubles the extension.",
      },
      {
        id: "a1-mechanics-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Impulse from F–t graph area",
        question:
          "A horizontal force acts on a stationary {{2.0}} kg puck on frictionless ice for {{0.40}} s. On an {{F}}–{{t}} graph, the force forms a triangle rising linearly from {{0}} N to a peak of {{30}} N and returning to {{0}} N. What is the puck's final speed?",
        options: ["6.0 m s⁻¹", "12 m s⁻¹", "3.0 m s⁻¹", "1.5 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "Impulse equals the area under the F–t graph (area of a triangle = ½ × base × height).",
          "Equate impulse J to momentum change m v − 0 and divide by m = 2.0 kg.",
        ],
        explanation:
          "Area of the triangle gives impulse {{J = (1/2) * 0.40 * 30 = 6.0}} N s. Since the puck starts from rest, {{v = J / m = 6.0 / 2.0 = 3.0}} m s⁻¹. Treating the force as constant at 30 N doubles the answer to {{6.0}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Recoil momentum conservation",
        question:
          "A stationary space probe of total mass {{5.0}} kg ejects a {{1.0}} kg instrument capsule backwards at {{20}} m s⁻¹, leaving a {{4.0}} kg main body. What is the recoil speed of the {{4.0}} kg main body?",
        options: ["4.0 m s⁻¹", "20 m s⁻¹", "2.5 m s⁻¹", "5.0 m s⁻¹"],
        answerIndex: 3,
        hints: [
          "Initial total momentum is zero, so the two parts separate with equal and opposite momenta.",
          "Be careful to use the remaining mass (4.0 kg), not the original 5.0 kg total mass.",
        ],
        explanation:
          "Momentum conservation gives {{0 = 4.0 v - 1.0 * 20}}, so {{v = 20 / 4.0 = 5.0}} m s⁻¹. Dividing by the total pre-separation mass {{5.0}} kg wrongly produces {{4.0}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Angular speed conversion",
        question:
          "A laboratory turntable rotates steadily at {{30}} revolutions per minute (rpm). What is its angular speed {{ω}}?",
        options: ["3.14 rad s⁻¹", "6.28 rad s⁻¹", "1.57 rad s⁻¹", "188 rad s⁻¹"],
        answerIndex: 0,
        hints: [
          "Convert revolutions per minute to frequency f in revolutions per second (Hz) by dividing by 60.",
          "Multiply frequency by 2π using ω = 2πf.",
        ],
        explanation:
          "Frequency is {{f = 30 / 60 = 0.50}} Hz, so {{ω = 2 pi f = 2 pi (0.50) = pi ≈ 3.14}} rad s⁻¹. Forgetting to divide by 60 yields {{188}} rad s⁻¹.",
      },
      {
        id: "a1-mechanics-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Critical speed at top of vertical circle",
        question:
          "A {{0.50}} kg mass attached to a light string of length {{0.90}} m is swung in a vertical circle ({{g = 9.81}} m s⁻²). What is the minimum speed at the highest point for the string to just remain taut?",
        options: ["4.20 m s⁻¹", "2.97 m s⁻¹", "8.83 m s⁻¹", "2.10 m s⁻¹"],
        answerIndex: 1,
        hints: [
          "At the top of the circle, both tension T and weight mg point downwards toward the centre: T + mg = mv²/r.",
          "The string just stays taut when T = 0, leaving mg = mv²/r.",
        ],
        explanation:
          "Setting {{T = 0}} at the top gives {{mg = (m v^2)/r}} ⇒ {{v_min = sqrt(g r) = sqrt(9.81 * 0.90) = sqrt(8.829) = 2.97}} m s⁻¹. Notice {{8.83}} forgets to take the square root, and mass cancels out.",
      },
      {
        id: "a1-mechanics-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "work-energy-power",
        strategy: "Kinetic energy in terms of momentum",
        question:
          "An initially stationary nucleus decays into two fragments X and Y of masses {{m}} and {{3m}} respectively. What is the ratio {{E_k(X) : E_k(Y)}} of their kinetic energies?",
        options: ["1 : 9", "1 : 3", "9 : 1", "3 : 1"],
        answerIndex: 3,
        hints: [
          "Since initial momentum is zero, fragments X and Y fly apart with equal momentum magnitudes p.",
          "Express kinetic energy via E_k = p²/(2m) so you can compare at fixed p.",
        ],
        explanation:
          "With equal momentum magnitude {{p}}, {{E_k = p^2/(2m)}} is inversely proportional to mass: {{E_k(X)/E_k(Y) = (1/m)/(1/(3m)) = 3/1}}, so the lighter fragment X receives 3 times more kinetic energy (ratio 3 : 1).",
      },
      {
        id: "a1-mechanics-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Work–energy with friction",
        question:
          "A {{2.0}} kg block slides from rest down a rough {{5.0}} m long ramp of vertical height {{2.0}} m ({{g = 9.81}} m s⁻²) and reaches the bottom at {{4.0}} m s⁻¹. How much mechanical energy is dissipated against friction?",
        options: ["23.2 J", "39.2 J", "16.0 J", "82.1 J"],
        answerIndex: 0,
        hints: [
          "Calculate initial gravitational PE using vertical height h = 2.0 m (NOT ramp length 5.0 m!).",
          "Subtract final kinetic energy ½mv² from initial gravitational PE.",
        ],
        explanation:
          "Initial {{E_p = m g h = 2.0 * 9.81 * 2.0 = 39.24}} J and final {{E_k = (1/2)(2.0)(4.0)^2 = 16.0}} J. By energy conservation, work done against friction is {{39.24 - 16.0 = 23.2}} J. Mistakenly using ramp length 5.0 m as height yields {{82.1}} J.",
      },
      {
        id: "a1-mechanics-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Power at constant velocity",
        question:
          "A cyclist rides along a flat road at a steady speed of {{10.0}} m s⁻¹ while delivering {{240}} W of useful mechanical power to the rear wheel. What is the total resistive force opposing the cyclist?",
        options: ["2400 N", "24.0 N", "12.0 N", "48.0 N"],
        answerIndex: 1,
        hints: [
          "At steady speed on a flat road, driving force equals resistive force.",
          "Rearrange P = F v to solve for F.",
        ],
        explanation:
          "Since acceleration is zero, {{F_resist = F_drive = P / v = 240 / 10.0 = 24.0}} N. Multiplying instead of dividing gives {{2400}} N.",
      },
      {
        id: "a1-mechanics-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Fractional KE loss in inelastic collision",
        question:
          "A {{1.0}} kg glider moving at {{6.0}} m s⁻¹ collides head-on with a stationary {{2.0}} kg glider on a frictionless air track and sticks to it. What percentage of the initial kinetic energy is converted to thermal energy and sound?",
        options: ["33.3%", "50.0%", "66.7%", "75.0%"],
        answerIndex: 2,
        hints: [
          "Use momentum conservation first to find the combined velocity after impact.",
          "Compare E_k,initial and E_k,final, then compute ((E_i − E_f)/E_i) × 100%.",
        ],
        explanation:
          "Combined velocity is {{v = (1.0 * 6.0)/(1.0 + 2.0) = 2.0}} m s⁻¹. Initial {{E_k = (1/2)(1.0)(6.0)^2 = 18.0}} J and final {{E_k = (1/2)(3.0)(2.0)^2 = 6.0}} J, so {{12.0}} J is dissipated: {{(12.0 / 18.0) * 100% = 66.7%}}. Writing 33.3% gives the fraction *retained* rather than lost.",
      },
      {
        id: "a1-mechanics-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Thinking distance plus uniform braking distance",
        question:
          "A car travels along a straight highway at {{20.0}} m s⁻¹ when a hazard appears ahead. The driver has a reaction time of {{0.60}} s before applying the brakes, which then produce a constant deceleration of {{5.0}} m s⁻². What is the car's total stopping distance?",
        options: ["40.0 m", "46.0 m", "52.0 m", "92.0 m"],
        answerIndex: 2,
        hints: [
          "During the 0.60 s reaction time, the car continues at constant speed 20.0 m s⁻¹.",
          "Add thinking distance (u t_react) to braking distance (u² / (2|a|)).",
        ],
        explanation:
          "Thinking distance is {{20.0 * 0.60 = 12.0}} m. Braking distance is {{u^2 / (2|a|) = 20.0^2 / (2 * 5.0) = 40.0}} m. Total stopping distance is {{12.0 + 40.0 = 52.0}} m. Omitting the reaction phase gives {{40.0}} m, while forgetting the factor of 2 in {{v^2 = u^2 + 2as}} gives {{92.0}} m.",
      },
      {
        id: "a1-mechanics-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Atwood machine system acceleration",
        question:
          "A {{4.0}} kg mass and a {{6.0}} kg mass hang vertically on opposite sides of a light, frictionless pulley connected by a light inextensible string ({{g = 9.81}} m s⁻²). What is the magnitude of the acceleration of the masses after release?",
        options: ["1.96 m s⁻²", "3.27 m s⁻²", "4.91 m s⁻²", "9.81 m s⁻²"],
        answerIndex: 0,
        hints: [
          "Treat both masses as a single connected system of total mass 10.0 kg.",
          "Net driving force equals the difference in weights: (m_2 − m_1)g.",
        ],
        explanation:
          "Net force on the two-mass system is {{(6.0 - 4.0) * 9.81 = 19.62}} N, accelerating total mass {{6.0 + 4.0 = 10.0}} kg, so {{a = 19.62 / 10.0 = 1.96}} m s⁻². Dividing by only the {{6.0}} kg mass wrongly gives {{3.27}} m s⁻², while dividing by {{4.0}} kg gives {{4.91}} m s⁻².",
      },
      {
        id: "a1-mechanics-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Floating equilibrium with Archimedes' principle",
        question:
          "A uniform wooden block of density {{650}} kg m⁻³ floats motionless in fresh water of density {{1000}} kg m⁻³. What percentage of the block's total volume lies submerged below the water surface?",
        options: ["35%", "50%", "75%", "65%"],
        answerIndex: 3,
        hints: [
          "For a floating object in equilibrium, upward buoyancy F_b equals total weight mg.",
          "Write ρ_water V_sub g = ρ_wood V_total g and solve for the ratio V_sub / V_total.",
        ],
        explanation:
          "Equating buoyancy to weight gives {{ρ_water V_sub g = ρ_wood V_total g}}, so {{V_sub / V_total = ρ_wood / ρ_water = 650 / 1000 = 0.65 = 65%}}. Choosing {{35%}} gives the fraction floating *above* the waterline rather than submerged.",
      },
      {
        id: "a1-mechanics-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Vertical circular crest contact limit",
        question:
          "A car drives over the highest crest of a circular humpback bridge of radius {{40.0}} m ({{g = 9.81}} m s⁻²). What is the maximum speed at which the car can pass the crest without its tyres losing contact with the road?",
        options: ["14.0 m s⁻¹", "28.0 m s⁻¹", "19.8 m s⁻¹", "39.6 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "At the crest, weight points downwards (toward the circle centre) while normal force F_N points upwards (away from the centre).",
          "Write mg − F_N = mv²/r and set F_N = 0 for the threshold of losing contact.",
        ],
        explanation:
          "At the threshold of leaving the road, {{F_N = 0}}, so weight alone supplies centripetal force: {{m g = (m v^2)/r}} ⇒ {{v_max = sqrt(g r) = sqrt(9.81 * 40.0) = sqrt(392.4) = 19.8}} m s⁻¹. Including an extra factor of 2 inside the square root wrongly gives {{28.0}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Work–energy theorem during deceleration",
        question:
          "A {{1200}} kg car decelerates uniformly along a flat road from {{20.0}} m s⁻¹ to {{10.0}} m s⁻¹ over a straight distance of {{50.0}} m. What is the magnitude of the average resultant braking force acting on the car?",
        options: ["1200 N", "3600 N", "4800 N", "7200 N"],
        answerIndex: 1,
        hints: [
          "Compute the initial and final kinetic energies separately — do not square (20.0 − 10.0)!",
          "Equate magnitude of net work F_net s to |ΔE_k| = ½m(u² − v²).",
        ],
        explanation:
          "Initial kinetic energy is {{(1/2)(1200)(20.0)^2 = 240 000}} J and final kinetic energy is {{(1/2)(1200)(10.0)^2 = 60 000}} J, so {{|ΔE_k| = 180 000}} J. Dividing by {{50.0}} m gives {{F = 180 000 / 50.0 = 3600}} N. Computing {{(1/2)m(u - v)^2 / s}} commits a classic algebra error and yields {{1200}} N.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: EXAM-STYLE SYNTHESIS & GRAPHS (answerIndex spread: 3, 4, 4, 4)
  // ===========================================================================
  {
    id: "a1-mechanics-m3",
    title: "Paper 1A · Set 3 — Exam-Style Synthesis & Graphs",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "kinematics-projectiles",
        strategy: "Signed area under a v–t graph",
        diagram: `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Velocity-time graph showing a straight line from +6.0 m/s at t=0 passing through 0 at t=3.0 s to -4.0 m/s at t=5.0 s">
  <rect x="0" y="0" width="360" height="190" fill="#ffffff"/>
  <line x1="52" y1="115" x2="335" y2="115" stroke="#334155" stroke-width="1.8"/>
  <line x1="52" y1="18" x2="52" y2="176" stroke="#334155" stroke-width="1.8"/>
  <polygon points="52,115 52,31 202,115" fill="#dbeafe" fill-opacity="0.75"/>
  <polygon points="202,115 302,115 302,171" fill="#fee2e2" fill-opacity="0.75"/>
  <line x1="52" y1="31" x2="302" y2="171" stroke="#2563eb" stroke-width="2.6"/>
  <circle cx="52" cy="31" r="3.5" fill="#1d4ed8"/>
  <circle cx="202" cy="115" r="3.5" fill="#1d4ed8"/>
  <circle cx="302" cy="171" r="3.5" fill="#1d4ed8"/>
  <text x="44" y="35" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">+6.0</text>
  <text x="44" y="119" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">0</text>
  <text x="44" y="174" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">−4.0</text>
  <text x="202" y="106" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">3.0</text>
  <text x="302" y="106" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">5.0</text>
  <text x="336" y="130" font-size="11" font-weight="700" text-anchor="end" fill="#334155">t / s</text>
  <text x="60" y="20" font-size="11" font-weight="700" fill="#334155">v / m s⁻¹</text>
</svg>`,
        question:
          "The velocity–time graph shows an object starting at {{+6.0}} m s⁻¹ at {{t = 0}}, crossing zero at {{t = 3.0}} s, and reaching {{-4.0}} m s⁻¹ at {{t = 5.0}} s with constant acceleration. What is the object's **net displacement** from {{t = 0}} to {{t = 5.0}} s?",
        options: ["13.0 m", "9.0 m", "5.0 m", "1.0 m"],
        answerIndex: 2,
        hints: [
          "Displacement is the SIGNED area between the v–t line and the time axis.",
          "Area above the axis (0 to 3.0 s) is positive; area below the axis (3.0 to 5.0 s) is negative.",
        ],
        explanation:
          "Positive triangle area = {{(1/2)(3.0)(6.0) = +9.0}} m; negative triangle area = {{(1/2)(2.0)(-4.0) = -4.0}} m. Net displacement = {{9.0 - 4.0 = +5.0}} m. Adding magnitudes gives {{13.0}} m, which is total *distance* travelled, not displacement.",
      },
      {
        id: "a1-mechanics-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "kinematics-projectiles",
        strategy: "Complementary launch angles",
        question:
          "Two projectiles P and Q are launched from level ground with identical initial speed {{u}} at angles {{30°}} and {{60°}} above the horizontal respectively (negligible air resistance). How do their horizontal ranges and flight times compare?",
        options: [
          "P has a larger range and a shorter flight time than Q",
          "P and Q have equal ranges, while Q has a longer flight time",
          "P and Q have equal ranges and identical total flight times",
          "Q has a larger range and a shorter flight time than P",
        ],
        answerIndex: 1,
        hints: [
          "Total flight time depends only on initial vertical speed: T = 2u sin θ / g.",
          "Horizontal range on level ground is R = (u cos θ)(2u sin θ / g) = u² sin(2θ) / g; compare sin 60° and sin 120°.",
        ],
        explanation:
          "Complementary angles ({{30° + 60° = 90°}}) give identical {{sin(2θ)}} values ({{sin 60° = sin 120° = 0.866}}), so ranges are equal. However, {{T = 2u sin θ / g}} is larger for Q since {{sin 60° > sin 30°}}.",
      },
      {
        id: "a1-mechanics-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "kinematics-projectiles",
        strategy: "Terminal velocity acceleration profile",
        question:
          "A small steel ball is released from rest inside a tall cylinder of viscous oil. Which statement accurately describes the magnitude of its acceleration as a function of time until terminal velocity is reached?",
        options: [
          "Starts at zero and rises linearly to a constant positive value",
          "Starts at a constant value and remains horizontal throughout",
          "Starts at a maximum and drops linearly straight down to zero",
          "Starts at a maximum and curves smoothly asymptotically to zero",
        ],
        answerIndex: 3,
        hints: [
          "At t = 0, speed is zero so viscous drag is zero — net force is at its maximum.",
          "As acceleration drops, speed grows more slowly, so drag also grows more slowly.",
        ],
        explanation:
          "Initially {{v = 0}} gives zero drag and maximum net downward force, hence maximum acceleration. As speed rises, upward drag grows proportionally to {{v}}, reducing acceleration at a progressively slower rate so {{a(t)}} curves asymptotically toward zero.",
      },
      {
        id: "a1-mechanics-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "forces-newton-friction",
        strategy: "Scaling with Stokes' law",
        question:
          "A small sphere of radius {{r}} falls at terminal speed {{v_T}} through a viscous fluid in laminar flow (assume buoyancy is negligible compared with weight). What is the terminal speed of a sphere of the same material with radius {{2r}} in the same fluid?",
        options: ["4 v_T", "2 v_T", "8 v_T", "0.5 v_T"],
        answerIndex: 0,
        hints: [
          "At terminal velocity, weight equals Stokes' drag: mg = 6πηrv_T.",
          "How does mass m = (4/3)πr³ρ scale with radius r compared with the r in 6πηrv_T?",
        ],
        explanation:
          "Equating weight to Stokes' drag gives {{(4/3) pi r^3 ρ g = 6 pi η r v_T}}, so {{v_T}} is proportional to {{r^2}}. Doubling the radius multiplies terminal speed by {{2^2 = 4}}, giving {{4 v_T}}.",
      },
      {
        id: "a1-mechanics-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Angled pulling force reduces normal reaction",
        question:
          "A {{10.0}} kg sled is pulled across a rough horizontal snowfield ({{μ_d = 0.20}}, {{g = 9.81}} m s⁻²) by a rope under tension {{50.0}} N angled at {{36.9°}} above horizontal ({{sin 36.9° = 0.60}}, {{cos 36.9° = 0.80}}). What is the horizontal acceleration of the sled?",
        options: ["2.04 m s⁻²", "3.04 m s⁻²", "2.64 m s⁻²", "4.00 m s⁻²"],
        answerIndex: 2,
        hints: [
          "The upward component of tension reduces the normal reaction force: F_N + T sin 36.9° = mg.",
          "Use the reduced F_N to compute F_f = μ_d F_N, then find a = (T cos 36.9° − F_f)/m.",
        ],
        explanation:
          "Vertically: {{F_N = mg - T sin 36.9° = 98.1 - 30.0 = 68.1}} N, so dynamic friction is {{F_f = 0.20 * 68.1 = 13.62}} N. Horizontally: {{F_net = 50.0(0.80) - 13.62 = 26.38}} N, giving {{a = 26.38 / 10.0 = 2.64}} m s⁻². Forgetting to reduce {{F_N}} yields the trap value {{2.04}} m s⁻².",
      },
      {
        id: "a1-mechanics-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Static equilibrium with angled cables",
        question:
          "A {{1.5}} kg ceiling lamp hangs motionless from two identical symmetric cables, each making an angle of {{30°}} with the horizontal ceiling ({{g = 9.81}} m s⁻²). What is the tension in each cable?",
        options: ["7.36 N", "8.49 N", "29.4 N", "14.7 N"],
        answerIndex: 3,
        hints: [
          "The vertical components of both cables together must balance the lamp's weight mg.",
          "Since each cable is 30° from the horizontal, its vertical component is T sin 30°.",
        ],
        explanation:
          "Vertical equilibrium gives {{2T sin 30° = m g}}. Because {{2 sin 30° = 2(0.50) = 1}}, the tension in each cable equals the entire weight: {{T = 1.5 * 9.81 = 14.7}} N. Dividing weight by 2 gives {{7.36}} N, ignoring the angle.",
      },
      {
        id: "a1-mechanics-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Momentum rate for continuous fluid stream",
        question:
          "A horizontal hose delivers {{2.5}} kg of water per second at {{12}} m s⁻¹ perpendicularly onto a flat vertical wall. After striking the wall, the water falls straight down with zero horizontal rebound velocity. What average horizontal force does the jet exert on the wall?",
        options: ["15 N", "30 N", "60 N", "180 N"],
        answerIndex: 1,
        hints: [
          "Use Newton's second law in rate-of-change-of-momentum form: F = Δp/Δt = (Δm/Δt) Δv.",
          "Because the water stops horizontally without rebounding, Δv = 12 m s⁻¹.",
        ],
        explanation:
          "Each second, {{2.5}} kg of water loses {{12}} m s⁻¹ of horizontal velocity, so {{F = (Δm/Δt) Δv = 2.5 * 12 = 30}} N. Doubling to {{60}} N applies only if the water rebounded elastically at {{12}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Tension at the bottom of a vertical circle",
        question:
          "A {{0.80}} kg pendulum bob on a light string of length {{0.50}} m passes through the lowest point of its circular swing at {{4.0}} m s⁻¹ ({{g = 9.81}} m s⁻²). What is the tension in the string at that instant?",
        options: ["33.4 N", "25.6 N", "17.8 N", "7.85 N"],
        answerIndex: 0,
        hints: [
          "At the bottom of the arc, tension acts upwards (inward) while weight acts downwards (outward).",
          "Set the inward resultant force equal to mv²/r: T − mg = mv²/r.",
        ],
        explanation:
          "At the lowest point, {{T - mg = (m v^2)/r}}, so {{T = 0.80(9.81) + 0.80(4.0^2)/0.50 = 7.85 + 25.6 = 33.4}} N. Writing {{25.6}} N forgets to support the bob's weight, while {{17.8}} N subtracts weight (which applies at the top, not the bottom).",
      },
      {
        id: "a1-mechanics-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "momentum-circular",
        strategy: "2D perpendicular momentum conservation",
        question:
          "On a frictionless air table, Puck A slides due east and collides glancingly with stationary Puck B. Afterwards, Puck A moves {{30°}} north of east and Puck B moves {{60°}} south of east. Which statement MUST be true?",
        options: [
          "Puck A and Puck B must have equal speeds after impact",
          "Total kinetic energy must remain strictly unchanged",
          "The north momentum of A equals the south momentum of B",
          "The east momentum of A equals the east momentum of B",
        ],
        answerIndex: 2,
        hints: [
          "Check the total momentum along the north–south axis BEFORE the collision.",
          "Because initial north–south momentum is zero, the final perpendicular momentum components must cancel.",
        ],
        explanation:
          "Initial momentum is purely eastwards ({{p_(y,initial) = 0}}), so by 2D momentum conservation the northward momentum component of A must exactly match the southward momentum component of B. Kinetic energy is not necessarily conserved unless the collision is stated to be elastic.",
      },
      {
        id: "a1-mechanics-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "momentum-circular",
        strategy: "Conical pendulum force resolution",
        question:
          "A conical pendulum bob of mass {{m}} moves in a horizontal circle of radius {{r}} with its string making a constant angle {{θ}} to the vertical. Which expression gives the bob's speed {{v}}?",
        options: [
          "{{sqrt(g r sin θ)}}",
          "{{sqrt(g r cos θ)}}",
          "{{sqrt(g r / tan θ)}}",
          "{{sqrt(g r tan θ)}}",
        ],
        answerIndex: 3,
        hints: [
          "Resolve string tension T vertically (T cos θ = mg) and horizontally toward the circle centre (T sin θ = mv²/r).",
          "Divide the horizontal equation by the vertical equation to eliminate T and m.",
        ],
        explanation:
          "Dividing {{T sin θ = (m v^2)/r}} by {{T cos θ = mg}} eliminates both {{T}} and {{m}}, yielding {{tan θ = v^2/(g r)}} and hence {{v = sqrt(g r tan θ)}}. Check the limit {{θ -> 0°}}: {{v -> 0}}, which fails for {{1/tan θ}} and {{cos θ}}.",
      },
      {
        id: "a1-mechanics-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Work–energy theorem from F–x area",
        diagram: `<svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Force-displacement graph showing force rising linearly from 0 N at x=0 to 20 N at x=4.0 m and remaining constant at 20 N up to x=8.0 m">
  <rect x="0" y="0" width="360" height="175" fill="#ffffff"/>
  <line x1="52" y1="142" x2="335" y2="142" stroke="#334155" stroke-width="1.8"/>
  <line x1="52" y1="18" x2="52" y2="142" stroke="#334155" stroke-width="1.8"/>
  <polygon points="52,142 182,42 312,42 312,142" fill="#dcfce7" fill-opacity="0.8"/>
  <polyline points="52,142 182,42 312,42" fill="none" stroke="#15803d" stroke-width="2.6"/>
  <line x1="182" y1="42" x2="182" y2="142" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="44" y="46" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">20</text>
  <text x="44" y="146" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">0</text>
  <text x="182" y="158" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">4.0</text>
  <text x="312" y="158" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">8.0</text>
  <text x="336" y="170" font-size="11" font-weight="700" text-anchor="end" fill="#334155">x / m</text>
  <text x="60" y="24" font-size="11" font-weight="700" fill="#334155">F / N</text>
</svg>`,
        question:
          "The force–displacement graph shows the net horizontal force acting on a {{4.0}} kg block initially at rest on a frictionless floor. What is the speed of the block at {{x = 8.0}} m?",
        options: ["6.32 m s⁻¹", "7.75 m s⁻¹", "8.94 m s⁻¹", "10.9 m s⁻¹"],
        answerIndex: 1,
        hints: [
          "Work done equals the total area under the F–x graph (triangle + rectangle).",
          "Set total work equal to ½mv² and solve for v.",
        ],
        explanation:
          "Area under the graph is {{W = (1/2)(4.0)(20) + (4.0)(20) = 40 + 80 = 120}} J. By the work–energy theorem, {{(1/2)(4.0)v^2 = 120}} ⇒ {{v^2 = 60}} ⇒ {{v = 7.75}} m s⁻¹. Taking the whole area as a rectangle ({{160}} J) wrongly gives {{8.94}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Conservation of mechanical energy",
        question:
          "A {{1.5}} kg ball is thrown downwards from a rooftop {{12.0}} m above a street at {{8.0}} m s⁻¹ ({{g = 9.81}} m s⁻², negligible air resistance). What is its speed just before striking the street?",
        options: ["15.3 m s⁻¹", "23.3 m s⁻¹", "17.3 m s⁻¹", "13.1 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "Equate initial kinetic + gravitational PE to final kinetic energy (mass cancels!).",
          "Compute v = √(u² + 2gh) — remember NOT to simply add u and √(2gh).",
        ],
        explanation:
          "By energy conservation, {{(1/2)m v^2 = (1/2)m u^2 + m g h}}, giving {{v = sqrt(8.0^2 + 2 * 9.81 * 12.0) = sqrt(64 + 235.44) = sqrt(299.44) = 17.3}} m s⁻¹. Dropping from rest gives {{15.3}} m s⁻¹, and linearly adding {{8.0 + 15.3}} gives the trap value {{23.3}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Combined GPE and KE power output",
        question:
          "A pump lifts {{30}} kg of water every minute through a vertical height of {{12}} m and ejects it horizontally from a pipe at {{6.0}} m s⁻¹ ({{g = 9.81}} m s⁻²). What is the minimum useful power output of the pump?",
        options: ["58.9 W", "76.9 W", "4070 W", "67.9 W"],
        answerIndex: 3,
        hints: [
          "Convert the mass flow rate to kg s⁻¹ first (30 kg / 60 s = 0.50 kg s⁻¹).",
          "Sum BOTH the rate of GPE gain ((Δm/Δt)gh) AND the rate of KE gain (½(Δm/Δt)v²).",
        ],
        explanation:
          "Mass flow rate is {{0.50}} kg s⁻¹. Rate of GPE gain = {{0.50 * 9.81 * 12 = 58.86}} W; rate of KE gain = {{(1/2)(0.50)(6.0)^2 = 9.00}} W. Total useful power = {{58.86 + 9.00 = 67.9}} W. Omitting kinetic energy yields {{58.9}} W, and forgetting to convert minutes to seconds gives {{4070}} W.",
      },
      {
        id: "a1-mechanics-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "work-energy-power",
        strategy: "Cubic power–speed scaling with quadratic drag",
        question:
          "A car driving along a level highway faces aerodynamic drag proportional to speed squared ({{F_d = c v^2}}). With useful engine power {{P}}, its top speed is {{v_max}}. What is its new top speed if useful engine power is increased to {{8P}}?",
        options: ["2 v_max", "4 v_max", "8 v_max", "2.83 v_max"],
        answerIndex: 0,
        hints: [
          "At top speed, driving force equals drag force: F_drive = c v_max².",
          "Substitute into P = F_drive v_max to see how P scales with v_max.",
        ],
        explanation:
          "At terminal top speed, {{P = F_d v_max = (c v_max^2) v_max = c v_max^3}}, so {{v_max}} scales as the cube root of power ({{P^(1/3)}}). Multiplying power by 8 multiplies top speed by {{cbrt(8) = 2}}.",
      },
      {
        id: "a1-mechanics-m3-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "work-energy-power",
        strategy: "Elastic head-on equal-mass collision",
        question:
          "A billiard ball of mass {{m}} moving at speed {{u}} collides head-on and **elastically** with an identical stationary billiard ball of mass {{m}}. What happens immediately after the collision?",
        options: [
          "Both balls stick together and move forward at half speed",
          "The first ball stops and the second moves forward at u",
          "The first ball rebounds at u and the second remains still",
          "Both balls separate symmetrically at equal speeds of u/2",
        ],
        answerIndex: 1,
        hints: [
          "Both total momentum (mu) and total kinetic energy (½mu²) must be conserved simultaneously.",
          "Test each proposed outcome against BOTH p_after = mu AND E_k,after = ½mu².",
        ],
        explanation:
          "In a 1D elastic collision of equal masses, the balls exchange velocities: {{v_1 = 0}} and {{v_2 = u}}, which uniquely satisfies both {{p = m u}} and {{E_k = (1/2)m u^2}}. Sticking together at {{u/2}} conserves momentum but loses half the kinetic energy.",
      },
      {
        id: "a1-mechanics-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "kinematics-projectiles",
        strategy: "Signed area under an a–t graph",
        diagram: `<svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Acceleration-time graph showing +3.0 m/s^2 from t=0 to t=4.0 s and -2.0 m/s^2 from t=4.0 s to t=7.0 s">
  <rect x="0" y="0" width="360" height="185" fill="#ffffff"/>
  <line x1="52" y1="110" x2="335" y2="110" stroke="#334155" stroke-width="1.8"/>
  <line x1="52" y1="18" x2="52" y2="170" stroke="#334155" stroke-width="1.8"/>
  <rect x="52" y="38" width="144" height="72" fill="#dbeafe" fill-opacity="0.8"/>
  <rect x="196" y="110" width="108" height="48" fill="#fee2e2" fill-opacity="0.8"/>
  <polyline points="52,38 196,38 196,158 304,158" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="44" y="42" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">+3.0</text>
  <text x="44" y="114" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">0</text>
  <text x="44" y="162" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">−2.0</text>
  <text x="201" y="102" font-size="11" font-weight="700" fill="#1e293b">4.0</text>
  <text x="304" y="102" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">7.0</text>
  <text x="336" y="126" font-size="11" font-weight="700" text-anchor="end" fill="#334155">t / s</text>
  <text x="60" y="22" font-size="11" font-weight="700" fill="#334155">a / m s⁻²</text>
</svg>`,
        question:
          "An object moving along a straight line has an initial velocity of {{+2.0}} m s⁻¹ at {{t = 0}}. Its acceleration–time graph shows {{+3.0}} m s⁻² from {{t = 0}} to {{4.0}} s and {{-2.0}} m s⁻² from {{t = 4.0}} s to {{7.0}} s. What is the object's velocity at {{t = 7.0}} s?",
        options: ["+8.0 m s⁻¹", "+6.0 m s⁻¹", "+20.0 m s⁻¹", "−4.0 m s⁻¹"],
        answerIndex: 0,
        hints: [
          "The signed area under an a–t graph equals the CHANGE in velocity Δv, not the final velocity directly.",
          "Add Δv from both rectangles to the initial velocity u = +2.0 m s⁻¹.",
        ],
        explanation:
          "Signed area gives {{Δv = (3.0)(4.0) + (-2.0)(3.0) = +12.0 - 6.0 = +6.0}} m s⁻¹. Adding the initial velocity gives {{v = u + Δv = 2.0 + 6.0 = +8.0}} m s⁻¹. Reporting {{+6.0}} m s⁻¹ forgets the initial velocity, while summing unsigned areas yields {{+20.0}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Horizontal normal force supporting vertical weight",
        question:
          "A {{2.0}} kg textbook is pressed horizontally against a rough vertical wall where the coefficient of static friction is {{μ_s = 0.40}} ({{g = 9.81}} m s⁻²). What minimum horizontal pushing force is needed to stop the textbook from sliding downwards?",
        options: ["7.85 N", "19.6 N", "24.5 N", "49.1 N"],
        answerIndex: 3,
        hints: [
          "The normal reaction F_N from the wall equals the horizontal pushing force F (NOT mg!).",
          "For vertical equilibrium at the slip threshold, upward static friction μ_s F_N must balance weight mg.",
        ],
        explanation:
          "Horizontally, {{F_N = F}}. Vertically, maximum static friction must balance weight: {{μ_s F = m g}} ⇒ {{F = (2.0 * 9.81) / 0.40 = 49.05}} N ≈ 49.1 N. Multiplying weight by {{0.40}} gives the classic trap {{7.85}} N (confusing {{F_N}} with {{mg}}).",
      },
      {
        id: "a1-mechanics-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Continuous mass-transfer momentum rate",
        question:
          "Dry sand falls vertically onto a horizontal conveyor belt at a steady rate of {{4.0}} kg s⁻¹. The belt moves horizontally at a constant velocity of {{3.5}} m s⁻¹. What extra horizontal driving force must the belt motor supply to accelerate the arriving sand to belt speed?",
        options: ["7.0 N", "14.0 N", "28.0 N", "39.2 N"],
        answerIndex: 1,
        hints: [
          "Apply Newton's second law in momentum-rate form: F = Δp/Δt = (Δm/Δt) Δv.",
          "Each kilogram of sand starts with zero horizontal velocity and accelerates to 3.5 m s⁻¹.",
        ],
        explanation:
          "The belt imparts horizontal momentum at rate {{F = (Δm/Δt) v = 4.0 * 3.5 = 14.0}} N. Including an unnecessary factor of {{1/2}} (confusing momentum with kinetic energy) yields {{7.0}} N, while multiplying mass rate by {{g}} yields {{39.2}} N.",
      },
      {
        id: "a1-mechanics-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Work to extend an already stretched spring",
        question:
          "A Hookean spring of spring constant {{400}} N m⁻¹ is already stretched by {{0.10}} m from its natural length. How much additional mechanical work is required to stretch it further to a total extension of {{0.30}} m?",
        options: ["16.0 J", "8.00 J", "18.0 J", "32.0 J"],
        answerIndex: 0,
        hints: [
          "Work done equals the CHANGE in elastic potential energy: W = E_H(final) − E_H(initial).",
          "Compute ½k(0.30² − 0.10²) — do NOT compute ½k(0.30 − 0.10)²!",
        ],
        explanation:
          "Additional work equals {{ΔE_H = (1/2)k(x_2^2 - x_1^2) = (1/2)(400)(0.09 - 0.01) = 200 * 0.08 = 16.0}} J. Computing {{(1/2)k(Δx)^2 = 8.00}} J ignores that the spring tension is already {{40}} N at {{0.10}} m, while {{18.0}} J is the total work from zero extension.",
      },
      {
        id: "a1-mechanics-m3-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "work-energy-power",
        strategy: "Momentum comparison at equal kinetic energy",
        question:
          "Two trolleys X and Y of masses {{m}} and {{4m}} respectively move along a track with **identical kinetic energies**. What is the ratio of their linear momentum magnitudes, {{p_X : p_Y}}?",
        options: ["1 : 4", "2 : 1", "1 : 2", "4 : 1"],
        answerIndex: 2,
        hints: [
          "Rearrange E_k = p²/(2m) to express momentum magnitude p in terms of m and E_k.",
          "Since p = √(2 m E_k), compare p for mass m versus mass 4m at constant E_k.",
        ],
        explanation:
          "From {{E_k = p^2/(2m)}}, {{p = sqrt(2 m E_k)}} is proportional to {{sqrt(m)}} at fixed kinetic energy. Thus {{p_X / p_Y = sqrt(m) / sqrt(4m) = 1 / 2}} (ratio 1 : 2). Choosing {{1 : 4}} forgets the square root, while {{2 : 1}} reverses which mass has greater momentum.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MCQ PAPER 4 (answerIndex spread: 5, 5, 5, 5)
  // ===========================================================================
  {
    id: "a1-mechanics-m4",
    title: "MCQ Paper 4",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "kinematics-projectiles",
        strategy: "Validity condition for SUVAT equations",
        question:
          "In which of the following physical situations are the uniform-acceleration (SUVAT) equations **invalid**?",
        options: [
          "A steel sphere falling freely inside an evacuated glass tube",
          "A skydiver falling through air as drag grows toward weight",
          "A wooden block sliding down a smooth inclined plane",
          "A car braking along a flat road under constant net force",
        ],
        answerIndex: 1,
        hints: [
          "SUVAT equations require acceleration to remain strictly constant throughout the motion.",
          "Check which scenario has a net force that changes with speed.",
        ],
        explanation:
          "As a skydiver speeds up through air, upward fluid drag increases with speed, so net force {{mg - F_d}} and acceleration decrease continuously — making SUVAT invalid. Free fall in vacuum, sliding on a smooth slope, and constant-force braking all have uniform acceleration.",
      },
      {
        id: "a1-mechanics-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "kinematics-projectiles",
        strategy: "Interpreting curvature on an s–t graph",
        question:
          "On a displacement–time ({{s}}–{{t}}) graph, the curve rises steeply at {{t = 0}} and bends smoothly downwards so its positive gradient steadily approaches zero without becoming negative. What motion does this represent?",
        options: [
          "Moving in the positive direction at constant speed",
          "Moving in the negative direction while speeding up",
          "Moving in the positive direction while speeding up",
          "Moving in the positive direction while slowing down",
        ],
        answerIndex: 3,
        hints: [
          "The gradient of an s–t graph gives instantaneous velocity v.",
          "A positive gradient that becomes less steep means v > 0 while |v| is decreasing.",
        ],
        explanation:
          "Because the gradient of an {{s}}–{{t}} graph equals instantaneous velocity, a positive gradient means motion in the positive direction, and a decreasing gradient toward zero means the object is slowing down (negative acceleration). Confusing gradient with displacement itself wrongly suggests speeding up or moving backwards.",
      },
      {
        id: "a1-mechanics-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "kinematics-projectiles",
        strategy: "Horizontal inertia of a released projectile",
        question:
          "A rescue drone flies horizontally at a constant velocity of {{18.0}} m s⁻¹ at an altitude of {{44.1}} m and releases a medical parcel (neglect air resistance). If the drone maintains its exact velocity, where is the drone at the instant the parcel strikes the flat ground below?",
        options: [
          "Directly vertically above the parcel",
          "54.0 m horizontally ahead of the parcel",
          "54.0 m horizontally behind the parcel",
          "18.0 m horizontally ahead of the parcel",
        ],
        answerIndex: 0,
        hints: [
          "What is the parcel's horizontal velocity at the instant of release?",
          "With no air resistance, compare the horizontal acceleration of the parcel and the drone.",
        ],
        explanation:
          "At release, the parcel shares the drone's horizontal velocity ({{18.0}} m s⁻¹). With zero air resistance, no horizontal force acts on the parcel ({{a_x = 0}}), so it covers the exact same horizontal distance ({{54.0}} m in {{3.00}} s) as the drone and lands directly beneath it. Claiming the drone pulls ahead assumes the parcel immediately loses its horizontal velocity upon release.",
      },
      {
        id: "a1-mechanics-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Distance fallen during a specific 1-second interval",
        question:
          "A metal bolt is dropped from rest off a tall tower (take {{g = 9.81}} m s⁻² and neglect air resistance). What vertical distance does the bolt fall during the **third second** of its motion (between {{t = 2.00}} s and {{t = 3.00}} s)?",
        options: ["19.6 m", "44.1 m", "24.5 m", "4.91 m"],
        answerIndex: 2,
        hints: [
          "Calculate total displacement at t = 3.00 s and subtract total displacement at t = 2.00 s.",
          "Alternatively, find the velocities at 2.00 s and 3.00 s and multiply their average by 1.00 s.",
        ],
        explanation:
          "Total drop after {{3.00}} s is {{(1/2)(9.81)(3.00)^2 = 44.15}} m, and after {{2.00}} s is {{(1/2)(9.81)(2.00)^2 = 19.62}} m. The distance fallen during the third second is {{44.15 - 19.62 = 24.5}} m. Selecting {{44.1}} m gives the cumulative drop over all 3 s, while {{4.91}} m is only the first second's fall.",
      },
      {
        id: "a1-mechanics-m4-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "kinematics-projectiles",
        strategy: "Projectile range scaling with gravitational field strength",
        question:
          "An astronaut launches a golf ball from level ground on Earth with speed {{u}} at angle {{θ}} above horizontal, achieving horizontal range {{R}} (neglect drag). If the ball is launched identically on the Moon, where free-fall acceleration is {{g/6}}, what is its new horizontal range?",
        options: ["R / 6", "6R", "36R", "2.45R"],
        answerIndex: 1,
        hints: [
          "Find how total flight time T = 2u sin θ / g changes when g is divided by 6.",
          "Horizontal speed u cos θ is unchanged, so R = (u cos θ) T scales directly with T.",
        ],
        explanation:
          "Total flight time {{T = (2 u sin θ)/g}} is inversely proportional to {{g}}, so reducing {{g}} by a factor of 6 makes the ball stay airborne {{6}} times longer. Because horizontal speed {{u cos θ}} is unchanged, the range becomes {{6R}}. Guessing {{36R}} wrongly squares the factor of 6, while {{R/6}} inverts the proportionality.",
      },
      {
        id: "a1-mechanics-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Apparent weight during upward deceleration",
        question:
          "A {{60.0}} kg student stands on weighing scales inside a lift that is **moving upwards** while **decelerating** uniformly at {{2.00}} m s⁻² ({{g = 9.81}} m s⁻²). What normal reaction force does the scale read?",
        options: ["469 N", "709 N", "589 N", "120 N"],
        answerIndex: 0,
        hints: [
          "An object moving upwards while slowing down has a DOWNWARD acceleration vector.",
          "With downward acceleration, weight exceeds normal force: mg − F_N = ma.",
        ],
        explanation:
          "Decelerating while moving upwards means the acceleration points **downwards**, so net force points downwards: {{mg - F_N = ma}} ⇒ {{F_N = 60.0(9.81 - 2.00) = 468.6}} N ≈ 469 N. Adding {{ma}} to obtain {{709}} N is a classic trap caused by confusing upward velocity with upward acceleration.",
      },
      {
        id: "a1-mechanics-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Internal contact force between pushed blocks",
        question:
          "Block P ({{3.0}} kg) and Block Q ({{2.0}} kg) rest in contact side-by-side on a frictionless horizontal bench. A horizontal force of {{20.0}} N pushes Block P toward Block Q. What is the magnitude of the contact force exerted by Block P on Block Q?",
        options: ["20.0 N", "12.0 N", "4.00 N", "8.00 N"],
        answerIndex: 3,
        hints: [
          "Find the common acceleration of both blocks together: a = F / (m_P + m_Q).",
          "Isolate Block Q on its own FBD: the contact force from P is the ONLY horizontal force acting on Q.",
        ],
        explanation:
          "Whole-system acceleration is {{a = 20.0 / (3.0 + 2.0) = 4.00}} m s⁻². Isolating the {{2.0}} kg Block Q gives {{F_PQ = m_Q a = 2.0 * 4.00 = 8.00}} N. Answering {{20.0}} N wrongly assumes the full pushing force transmits unreduced through Block P, while {{12.0}} N is the net force on Block P itself.",
      },
      {
        id: "a1-mechanics-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "forces-newton-friction",
        strategy: "Hooke's law for springs in series",
        question:
          "Two identical light Hookean springs, each of spring constant {{k}}, are joined end-to-end in **series** and hung vertically from a ceiling to support a mass {{m}}. What is the total equilibrium extension of the series pair?",
        options: ["{{mg / (2k)}}", "{{mg / k}}", "{{2mg / k}}", "{{4mg / k}}"],
        answerIndex: 2,
        hints: [
          "In a light series chain, what tension force acts through EACH individual spring?",
          "Find the extension of one spring under full weight mg, then add both extensions.",
        ],
        explanation:
          "Because the springs are light, the full weight {{mg}} acts as tension in BOTH springs. Each extends by {{mg/k}}, so total extension is {{mg/k + mg/k = 2mg/k}} (effective spring constant halves to {{k/2}}). Selecting {{mg/(2k)}} confuses series with parallel springs.",
      },
      {
        id: "a1-mechanics-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Buoyancy-driven upward acceleration",
        question:
          "A solid cork sphere of density {{250}} kg m⁻³ is held completely submerged at the bottom of a swimming pool of water (density {{1000}} kg m⁻³, {{g = 9.81}} m s⁻²). Neglecting initial viscous drag, what is the sphere's initial upward acceleration immediately upon release?",
        options: ["29.4 m s⁻²", "39.2 m s⁻²", "9.81 m s⁻²", "7.36 m s⁻²"],
        answerIndex: 0,
        hints: [
          "Write both upward buoyancy F_b = ρ_water V g and downward weight mg = ρ_cork V g.",
          "Apply Newton's second law a = (F_b − mg) / m and cancel volume V.",
        ],
        explanation:
          "Using {{m = ρ_cork V}}, net upward force is {{(ρ_water - ρ_cork) V g}}, so {{a = ((1000 - 250) / 250) * 9.81 = 3.00 * 9.81 = 29.4}} m s⁻². Dividing by {{ρ_water}} instead of {{ρ_cork}} wrongly gives {{7.36}} m s⁻², while forgetting to subtract weight yields {{39.2}} m s⁻².",
      },
      {
        id: "a1-mechanics-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Downward-angled push increases normal force and friction",
        question:
          "A {{10.0}} kg crate slides across a rough horizontal floor ({{μ_d = 0.30}}, {{g = 9.81}} m s⁻²) while pushed by a rigid pole angled at {{30°}} **below** the horizontal with a force of {{80.0}} N. What is the magnitude of the dynamic friction force acting on the crate?",
        options: ["29.4 N", "41.4 N", "17.4 N", "50.2 N"],
        answerIndex: 1,
        hints: [
          "Because the pole pushes DOWNWARDS as well as forwards, normal reaction F_N is LARGER than mg.",
          "Find F_N = mg + F sin 30°, then multiply by μ_d = 0.30.",
        ],
        explanation:
          "Vertical equilibrium gives {{F_N = m g + F sin 30° = 98.1 + 80.0(0.50) = 138.1}} N, so dynamic friction is {{F_f = 0.30 * 138.1 = 41.4}} N. Assuming {{F_N = mg}} gives the trap value {{29.4}} N, while subtracting {{F sin 30°}} (as for an upward pull) yields {{17.4}} N.",
      },
      {
        id: "a1-mechanics-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "momentum-circular",
        strategy: "Rigid rotation at different radii",
        question:
          "Two paint spots P and Q lie on a vinyl record spinning at a constant rate, with Q positioned at twice the distance from the centre as P ({{r_Q = 2 r_P}}). How do the angular speed {{ω}} and centripetal acceleration {{a_c}} of Q compare with those of P?",
        options: [
          "Q has twice the angular speed and twice the centripetal acceleration",
          "Q has the same angular speed and four times the centripetal acceleration",
          "Q has half the angular speed and the same centripetal acceleration",
          "Q has the same angular speed and twice the centripetal acceleration",
        ],
        answerIndex: 3,
        hints: [
          "All points on a rigid rotating disc complete one revolution in the same period T.",
          "Use a_c = ω² r to compare centripetal acceleration when ω is identical and r doubles.",
        ],
        explanation:
          "Every point on the rigid record shares the exact same period {{T}} and angular speed {{ω = 2pi/T}}. Since {{a_c = ω^2 r}}, doubling the radius at fixed {{ω}} doubles centripetal acceleration. Using {{v^2/r}} without noting that {{v = ω r}} also doubles leads to the trap of halving or quadrupling {{a_c}}.",
      },
      {
        id: "a1-mechanics-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Same-direction inelastic rear-end collision",
        question:
          "A {{1200}} kg saloon car moving due east at {{15.0}} m s⁻¹ overtakes and collides with an {{800}} kg hatchback moving due east at {{5.0}} m s⁻¹ on icy frictionless road, locking bumpers together. What is their common velocity immediately after impact?",
        options: ["10.0 m s⁻¹ east", "7.0 m s⁻¹ east", "11.0 m s⁻¹ east", "14.0 m s⁻¹ east"],
        answerIndex: 2,
        hints: [
          "Both vehicles travel in the same positive direction, so add their initial momenta.",
          "Divide total initial momentum by total combined mass (1200 + 800 = 2000 kg).",
        ],
        explanation:
          "Total momentum before impact is {{1200(15.0) + 800(5.0) = 18 000 + 4000 = 22 000}} kg m s⁻¹. Dividing by {{2000}} kg gives {{v = 11.0}} m s⁻¹ east. Simply averaging the speeds ({{(15 + 5)/2 = 10.0}} m s⁻¹) ignores the unequal masses, while subtracting momenta wrongly gives {{7.0}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Centripetal acceleration from orbital period",
        question:
          "A blood sample in a laboratory centrifuge moves in a horizontal circle of radius {{0.120}} m with a period of rotation of {{0.0400}} s. What is the magnitude of its centripetal acceleration?",
        options: ["118 m s⁻²", "474 m s⁻²", "740 m s⁻²", "2960 m s⁻²"],
        answerIndex: 3,
        hints: [
          "Use the IB Data Booklet expression a = (4 π² r) / T².",
          "Make sure you square BOTH π and the period T = 0.0400 s.",
        ],
        explanation:
          "Substituting into {{a = (4 pi^2 r)/T^2}} gives {{a = (4 * pi^2 * 0.120) / (0.0400)^2 = 4.737 / 0.00160 = 2961}} m s⁻² ≈ 2960 m s⁻². Forgetting to square {{T}} yields {{118}} m s⁻², while dropping the factor of {{4}} gives {{740}} m s⁻².",
      },
      {
        id: "a1-mechanics-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Oblique elastic reflection impulse",
        question:
          "A {{0.20}} kg steel ball travelling at {{10.0}} m s⁻¹ strikes a smooth vertical wall at an angle of {{36.9°}} to the normal ({{cos 36.9° = 0.800}}, {{sin 36.9° = 0.600}}) and reflects elastically at the same speed and angle to the normal. What is the magnitude of the impulse exerted on the ball by the wall?",
        options: ["3.20 N s", "2.40 N s", "4.00 N s", "1.60 N s"],
        answerIndex: 0,
        hints: [
          "Resolve velocity parallel and perpendicular to the smooth wall.",
          "The parallel component is unchanged; only the normal component reverses from −v cos θ to +v cos θ.",
        ],
        explanation:
          "The velocity component parallel to the smooth wall does not change, while the normal component reverses from {{-8.00}} m s⁻¹ to {{+8.00}} m s⁻¹. Thus {{J = 2 m v cos 36.9° = 2(0.20)(10.0)(0.800) = 3.20}} N s. Using {{sin 36.9°}} gives {{2.40}} N s, and ignoring the angle altogether gives {{4.00}} N s.",
      },
      {
        id: "a1-mechanics-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Maximum angular speed before slipping on a turntable",
        question:
          "A small coin rests on a flat horizontal turntable at distance {{0.25}} m from the axis of rotation. The coefficient of static friction between the coin and the surface is {{μ_s = 0.40}} ({{g = 9.81}} m s⁻²). What is the maximum angular speed {{ω_max}} of the turntable before the coin starts to slip?",
        options: ["1.98 rad s⁻¹", "3.96 rad s⁻¹", "15.7 rad s⁻¹", "0.99 rad s⁻¹"],
        answerIndex: 1,
        hints: [
          "Static friction supplies the inward centripetal force: F_s,max = μ_s mg = m ω² r.",
          "Cancel mass m and solve ω_max = √(μ_s g / r).",
        ],
        explanation:
          "At the threshold of slipping, {{μ_s m g = m ω_max^2 r}} ⇒ {{ω_max = sqrt((0.40 * 9.81)/0.25) = sqrt(15.70) = 3.96}} rad s⁻¹. Leaving out the square root gives the trap {{15.7}}, while computing linear speed {{v = ω r}} gives {{0.99}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "work-energy-power",
        strategy: "Path independence of gravitational energy conservation",
        question:
          "Three identical ice cubes are released from rest from the top of three frictionless slides of identical vertical height {{5.0}} m: Slide 1 is a steep straight slope, Slide 2 is a gentle straight slope, and Slide 3 is a curved chute. How do their speeds at the bottom compare?",
        options: [
          "Slide 1 produces the greatest speed because it is steepest",
          "Slide 2 produces the greatest speed because acceleration lasts longer",
          "All three ice cubes reach the bottom with identical speeds",
          "Slide 3 produces the greatest speed because it curves downwards first",
        ],
        answerIndex: 2,
        hints: [
          "Does the normal reaction force do any work on a frictionless slide of any shape?",
          "Apply conservation of mechanical energy: mgh = ½mv².",
        ],
        explanation:
          "On any frictionless track, the normal force acts perpendicular to displacement and does zero work, so conservation of mechanical energy gives {{v = sqrt(2gh)}} depending solely on vertical drop {{h}}. While travel *times* differ across the three slides, the final speeds are identical.",
      },
      {
        id: "a1-mechanics-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "work-energy-power",
        strategy: "Elastic potential energy at equal stretching force",
        question:
          "Spring X (spring constant {{k}}) and Spring Y (spring constant {{2k}}) are each stretched within their elastic limits by the **same tensile force** {{F}}. What is the ratio of elastic potential energy stored, {{E_X : E_Y}}?",
        options: ["2 : 1", "1 : 2", "1 : 4", "4 : 1"],
        answerIndex: 0,
        hints: [
          "Express extension x = F/k for each spring under the common force F.",
          "Substitute x = F/k into E_H = ½kx² to write E_H in terms of F and k.",
        ],
        explanation:
          "Substituting {{x = F/k}} into {{E_H = (1/2)k x^2}} gives {{E_H = F^2/(2k)}}, which is **inversely** proportional to {{k}} at fixed force {{F}}. The softer spring X stretches twice as far and therefore stores twice as much energy (ratio {{2 : 1}}). Choosing {{1 : 2}} wrongly assumes equal extension rather than equal force.",
      },
      {
        id: "a1-mechanics-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Cascaded multi-stage efficiency",
        question:
          "A thermal power station operates at {{40%}} efficiency, its high-voltage transmission grid operates at {{90%}} efficiency, and an electric crane motor supplied by the grid operates at {{75%}} efficiency. What is the overall efficiency from fuel energy to mechanical lifting work?",
        options: ["68%", "36%", "45%", "27%"],
        answerIndex: 3,
        hints: [
          "Express each stage's efficiency as a decimal (0.40, 0.90, 0.75).",
          "Multiply the efficiencies of consecutive stages in series: η_total = η_1 × η_2 × η_3.",
        ],
        explanation:
          "For consecutive energy transfers in series, overall efficiency is the product: {{η_total = 0.40 * 0.90 * 0.75 = 0.27 = 27%}}. Taking the arithmetic mean ({{(40 + 90 + 75)/3 = 68%}}) is a classic mistake that vastly overestimates real multi-stage efficiency.",
      },
      {
        id: "a1-mechanics-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Fluid kinetic power and turbine efficiency",
        question:
          "Air flows steadily through the swept area of a wind turbine at a mass flow rate of {{400}} kg s⁻¹ and a speed of {{10.0}} m s⁻¹. If the turbine converts {{35%}} of the wind's incident kinetic power into electrical output, what is its electrical power output?",
        options: ["20.0 kW", "7.00 kW", "14.0 kW", "0.70 kW"],
        answerIndex: 1,
        hints: [
          "Calculate the incident kinetic power of the air stream using P_wind = ½ (Δm/Δt) v².",
          "Multiply P_wind by the efficiency η = 0.35.",
        ],
        explanation:
          "Incident wind kinetic power is {{P_wind = (1/2)(400)(10.0)^2 = 20 000}} W = 20.0 kW. Multiplying by {{0.35}} gives electrical output {{P_out = 7.00}} kW. Omitting the {{1/2}} gives {{14.0}} kW, forgetting efficiency gives {{20.0}} kW, and forgetting to square {{v}} gives {{0.70}} kW.",
      },
      {
        id: "a1-mechanics-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Elastic-to-gravitational energy transfer",
        question:
          "A vertical spring launcher of spring constant {{500}} N m⁻¹ is compressed by {{0.12}} m and fires a {{0.060}} kg foam dart straight upwards ({{g = 9.81}} m s⁻², negligible air resistance). What maximum height above the release point does the dart reach?",
        options: ["3.06 m", "12.2 m", "6.12 m", "51.0 m"],
        answerIndex: 2,
        hints: [
          "Equate initial stored elastic PE (½kx²) to gravitational PE gained at the peak (mgh).",
          "Solve h = k x² / (2 m g), making sure you square x = 0.12 m.",
        ],
        explanation:
          "Stored elastic energy is {{E_H = (1/2)(500)(0.12)^2 = 3.60}} J. Setting {{m g h = 3.60}} J yields {{h = 3.60 / (0.060 * 9.81) = 6.12}} m. Forgetting the {{1/2}} in {{E_H}} doubles the height to {{12.2}} m, while forgetting to square {{0.12}} yields {{51.0}} m.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: MCQ PAPER 5 (answerIndex spread: 5, 5, 5, 5)
  // ===========================================================================
  {
    id: "a1-mechanics-m5",
    title: "MCQ Paper 5",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "2D perpendicular vector displacement",
        question:
          "A delivery van drives due north at {{20.0}} m s⁻¹ for {{30.0}} s, then turns and drives due east at {{20.0}} m s⁻¹ for {{40.0}} s. What is the magnitude of the van's resultant displacement from its starting point?",
        options: ["1400 m", "200 m", "1000 m", "700 m"],
        answerIndex: 2,
        hints: [
          "Calculate the northward leg and eastward leg separately using distance = speed × time.",
          "Because north and east are perpendicular, combine them with Pythagoras' theorem.",
        ],
        explanation:
          "The van travels {{600}} m north and {{800}} m east. Combining perpendicular vectors via Pythagoras gives {{s = sqrt(600^2 + 800^2) = 1000}} m. Simply adding {{600 + 800 = 1400}} m gives total scalar distance rather than displacement.",
      },
      {
        id: "a1-mechanics-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Two-body overtaking kinematics",
        question:
          "Car A passes a green traffic light at a constant speed of {{15.0}} m s⁻¹. At that exact instant ({{t = 0}}), Car B starts from rest at the light and accelerates uniformly at {{3.00}} m s⁻² along the same straight lane. After how much time does Car B overtake Car A?",
        options: ["10.0 s", "5.00 s", "7.50 s", "15.0 s"],
        answerIndex: 0,
        hints: [
          "Write expressions for both displacements from the light: s_A = 15.0 t and s_B = ½(3.00) t².",
          "Set s_A = s_B and solve for t > 0.",
        ],
        explanation:
          "Equating displacements {{15.0 t = (1/2)(3.00) t^2 = 1.50 t^2}} gives {{t = 15.0 / 1.50 = 10.0}} s. A very common mistake is finding when Car B matches Car A's *speed* ({{15.0 / 3.00 = 5.00}} s), at which instant Car B is still far behind!",
      },
      {
        id: "a1-mechanics-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Instantaneous projectile velocity vector",
        question:
          "A cannonball is launched from level ground at {{20.0}} m s⁻¹ at {{53.1°}} above the horizontal ({{sin 53.1° = 0.800}}, {{cos 53.1° = 0.600}}, {{g = 9.81}} m s⁻², negligible air drag). What is the ball's speed {{1.00}} s after launch?",
        options: ["6.19 m s⁻¹", "10.2 m s⁻¹", "18.2 m s⁻¹", "13.5 m s⁻¹"],
        answerIndex: 3,
        hints: [
          "Find v_x (constant at u cos 53.1°) and v_y = u sin 53.1° − g t at t = 1.00 s.",
          "Combine the perpendicular components using v = √(v_x² + v_y²).",
        ],
        explanation:
          "At {{t = 1.00}} s, {{v_x = 20.0(0.600) = 12.0}} m s⁻¹ and {{v_y = 20.0(0.800) - 9.81(1.00) = 6.19}} m s⁻¹. Resultant speed is {{v = sqrt(12.0^2 + 6.19^2) = sqrt(182.3) = 13.5}} m s⁻¹. Simply subtracting {{9.81}} from {{20.0}} gives the trap {{10.2}} m s⁻¹, ignoring vector directions.",
      },
      {
        id: "a1-mechanics-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Signed vertical displacement in free fall",
        question:
          "A stone is thrown vertically upwards from a high bridge at {{12.0}} m s⁻¹ ({{g = 9.81}} m s⁻², negligible air resistance). Taking upwards as positive, what is the stone's vertical displacement relative to the release point {{3.00}} s later?",
        options: ["+8.15 m", "−8.15 m", "−44.1 m", "+80.1 m"],
        answerIndex: 1,
        hints: [
          "Keep strict signs with upwards positive: u = +12.0 m s⁻¹, a = −9.81 m s⁻², t = 3.00 s.",
          "Substitute directly into s = u t + ½ a t².",
        ],
        explanation:
          "{{s = (12.0)(3.00) + (1/2)(-9.81)(3.00)^2 = 36.0 - 44.15 = -8.15}} m (meaning {{8.15}} m below the release point). Using {{a = +9.81}} m s⁻² yields the sign trap {{+80.1}} m, while forgetting {{u t}} yields {{-44.1}} m.",
      },
      {
        id: "a1-mechanics-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Oblique downward launch velocity component",
        question:
          "A pebble is thrown from a tall cliff at {{16.0}} m s⁻¹ at an angle of {{30°}} **below** the horizontal ({{g = 9.81}} m s⁻², negligible air resistance). What is the magnitude of its vertical velocity component {{2.00}} s after release?",
        options: ["11.6 m s⁻¹", "19.6 m s⁻¹", "27.6 m s⁻¹", "33.5 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "Since launch is 30° BELOW horizontal, initial vertical velocity points downwards: u_y = 16.0 sin 30° downwards.",
          "With downwards positive, both u_y and g are positive: v_y = u_y + g t.",
        ],
        explanation:
          "Taking downwards as positive, {{u_y = 16.0 sin 30° = +8.00}} m s⁻¹ and {{a_y = +9.81}} m s⁻², so {{v_y = 8.00 + 9.81(2.00) = 27.6}} m s⁻¹. Treating {{u_y}} as upwards wrongly gives {{11.6}} m s⁻¹, forgetting {{u_y}} gives {{19.6}} m s⁻¹, and using {{cos 30°}} gives {{33.5}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "forces-newton-friction",
        strategy: "Free-body diagram after release",
        question:
          "A cricketer tosses a heavy ball straight upwards into the air (neglect air resistance). After the ball leaves the hand and while it is still rising toward its peak, which forces should appear on its free-body diagram?",
        options: [
          "An upward throwing force greater than the downward weight",
          "An upward throwing force balanced by the downward weight",
          "Downward weight and an upward velocity arrow",
          "Only the downward gravitational weight of the ball",
        ],
        answerIndex: 3,
        hints: [
          "A free-body diagram shows only external forces currently acting ON the object.",
          "Once the ball loses contact with the hand, can the hand still push it? Should velocity ever be drawn as a force?",
        ],
        explanation:
          "Once the ball leaves the hand, contact ceases so there is NO upward throwing force; with negligible air drag, downward weight {{mg}} is the sole external force acting. Drawing an upward 'force of motion' or a velocity arrow on an FBD is a classic Aristotelian misconception.",
      },
      {
        id: "a1-mechanics-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Coupling tension in a multi-carriage train",
        question:
          "A locomotive pulls two coupled carriages along a level track with a uniform acceleration of {{0.80}} m s⁻² (resistive forces on the carriages are negligible). The front carriage has mass {{20 000}} kg and the rear carriage has mass {{15 000}} kg. What is the tension in the coupling between the front and rear carriages?",
        options: ["28.0 kN", "12.0 kN", "16.0 kN", "4.00 kN"],
        answerIndex: 1,
        hints: [
          "Isolate ONLY the rear 15 000 kg carriage on a free-body diagram.",
          "The coupling tension is the only horizontal force accelerating the rear carriage.",
        ],
        explanation:
          "Isolating the rear carriage gives {{T = m_rear a = 15 000 * 0.80 = 12 000}} N = 12.0 kN. Multiplying by the combined mass ({{35 000}} kg) gives {{28.0}} kN, which is the tension between the locomotive and the *front* carriage instead.",
      },
      {
        id: "a1-mechanics-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Accelerometer pendulum in an accelerating frame",
        question:
          "A small pendulum bob hangs from the ceiling inside a train accelerating horizontally along a straight track at {{2.45}} m s⁻² ({{g = 9.81}} m s⁻²). The string hangs steadily at a constant angle {{θ}} to the vertical. What is the value of {{tan θ}}?",
        options: ["0.250", "4.00", "0.243", "0.970"],
        answerIndex: 0,
        hints: [
          "Resolve string tension vertically (T cos θ = mg) and horizontally (T sin θ = ma).",
          "Divide the horizontal equation by the vertical equation to eliminate T and m.",
        ],
        explanation:
          "Dividing {{T sin θ = ma}} by {{T cos θ = mg}} gives {{tan θ = a / g = 2.45 / 9.81 = 0.250}} (corresponding to {{θ = 14.0°}}). Inverting the ratio gives {{g / a = 4.00}}, a common trigonometry reversal.",
      },
      {
        id: "a1-mechanics-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "forces-newton-friction",
        strategy: "Three-force equilibrium at terminal velocity in fluid",
        question:
          "A tiny glass bead of weight {{1.20}} mN falls at constant terminal velocity through a column of viscous oil. If the upward buoyancy force exerted by the oil on the bead is {{0.15}} mN, what is the magnitude of the Stokes viscous drag force acting on the bead?",
        options: ["1.35 mN", "1.20 mN", "1.05 mN", "0.15 mN"],
        answerIndex: 2,
        hints: [
          "At constant terminal velocity, net vertical force is zero.",
          "Both buoyancy F_b and viscous drag F_d point upwards, balancing downward weight mg.",
        ],
        explanation:
          "Vertical equilibrium in a fluid gives {{F_b + F_d = mg}}, so {{F_d = 1.20 - 0.15 = 1.05}} mN. Setting {{F_d = 1.20}} mN forgets buoyancy, while adding {{1.20 + 0.15 = 1.35}} mN reverses the direction of upthrust.",
      },
      {
        id: "a1-mechanics-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Constant-speed uphill pulling tension with friction",
        question:
          "A rope parallel to a rough ramp inclined at {{30°}} to the horizontal pulls a {{12.0}} kg crate **up** the ramp at a **constant speed** ({{μ_d = 0.25}}, {{g = 9.81}} m s⁻²). What is the tension in the rope?",
        options: ["84.3 N", "58.9 N", "33.4 N", "118 N"],
        answerIndex: 0,
        hints: [
          "Because the crate moves UP the ramp, BOTH mg sin 30° and dynamic friction μ_d mg cos 30° point DOWN the ramp.",
          "At constant speed, net force along the slope is zero: T = mg sin 30° + μ_d mg cos 30°.",
        ],
        explanation:
          "Downhill weight component is {{12.0(9.81) sin 30° = 58.86}} N and downhill friction is {{0.25(12.0)(9.81) cos 30° = 25.49}} N. At steady speed, {{T = 58.86 + 25.49 = 84.3}} N. Subtracting friction wrongly gives {{33.4}} N (which applies to sliding *down*), while ignoring friction gives {{58.9}} N.",
      },
      {
        id: "a1-mechanics-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "momentum-circular",
        strategy: "Rocket propulsion in vacuum via momentum conservation",
        question:
          "A spacecraft fires its main rocket thruster while coasting in the vacuum of deep space far from any planets. Why does the spacecraft accelerate forward?",
        options: [
          "The hot exhaust gas pushes backward against residual space dust",
          "The spacecraft pushes exhaust gas back and gas pushes it forward",
          "Burning fuel reduces spacecraft mass so inertia pushes it forward",
          "The thruster generates an external gravitational pull ahead of it",
        ],
        answerIndex: 1,
        hints: [
          "Does a rocket need surrounding air to push against?",
          "Apply Newton's third law (and linear momentum conservation) to the spacecraft–exhaust system.",
        ],
        explanation:
          "By Newton's third law and momentum conservation, the rocket exerts a backward force to accelerate exhaust gas rearward, and the exhaust simultaneously exerts an equal forward thrust on the rocket — requiring no external medium to push against. Thinking rockets push against surrounding air is a widespread misconception.",
      },
      {
        id: "a1-mechanics-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "momentum-circular",
        strategy: "Proportional scaling on flat circular curves",
        question:
          "On a dry flat circular bend of radius {{r}} with static friction coefficient {{μ_s}}, a car's maximum non-skidding speed is {{v}}. What is the car's maximum non-skidding speed on a wet flat bend of radius {{2r}} where the static friction coefficient is halved to {{μ_s / 2}}?",
        options: ["2v", "0.5v", "1.41v", "v"],
        answerIndex: 3,
        hints: [
          "Write the maximum flat-curve speed formula v_max = √(μ_s g r).",
          "Replace r with 2r and μ_s with μ_s / 2 inside the square root.",
        ],
        explanation:
          "From {{μ_s m g = (m v^2)/r}}, {{v_max = sqrt(μ_s g r)}}. Substituting {{(μ_s / 2)(2r) = μ_s r}} leaves the product inside the square root completely unchanged, so the maximum speed remains exactly {{v}}. Focusing only on the doubled radius or only on the halved friction gives the distractor factors.",
      },
      {
        id: "a1-mechanics-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Normal reaction at the bottom of a circular valley",
        question:
          "A {{600}} kg roller-coaster car passes through the lowest point of a vertical circular dip of radius {{25.0}} m at a speed of {{15.0}} m s⁻¹ ({{g = 9.81}} m s⁻²). What upward normal reaction force does the track exert on the car?",
        options: ["11.3 kN", "5.40 kN", "5.89 kN", "0.49 kN"],
        answerIndex: 0,
        hints: [
          "At the bottom of a dip, the centre of curvature lies ABOVE the car, so net force points upwards.",
          "Write F_N − mg = mv²/r and solve for F_N = mg + mv²/r.",
        ],
        explanation:
          "Weight is {{mg = 600 * 9.81 = 5886}} N and required centripetal force is {{(600 * 15.0^2)/25.0 = 5400}} N. At the bottom, {{F_N = mg + mv^2/r = 5886 + 5400 = 11 286}} N ≈ 11.3 kN. Writing {{5.40}} kN forgets weight, and subtracting gives the top-of-crest trap {{0.49}} kN.",
      },
      {
        id: "a1-mechanics-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "1D momentum conservation with opposite velocities",
        question:
          "A {{60.0}} kg ice skater gliding due east at {{2.00}} m s⁻¹ on frictionless ice catches a {{4.00}} kg medicine ball thrown due west at {{10.0}} m s⁻¹. What is the skater's velocity immediately after catching the ball?",
        options: ["2.50 m s⁻¹ east", "1.33 m s⁻¹ east", "1.25 m s⁻¹ east", "0.63 m s⁻¹ east"],
        answerIndex: 2,
        hints: [
          "Assign signs carefully: east is positive (+2.00 m s⁻¹) and west is negative (−10.0 m s⁻¹).",
          "Divide net initial momentum by the combined mass (60.0 + 4.00 = 64.0 kg).",
        ],
        explanation:
          "Total initial momentum is {{(60.0)(+2.00) + (4.00)(-10.0) = 120 - 40 = +80.0}} kg m s⁻¹. Dividing by combined mass {{64.0}} kg gives {{v = 80.0 / 64.0 = +1.25}} m s⁻¹ east. Adding instead of subtracting the ball's opposite momentum gives {{2.50}} m s⁻¹, and dividing by {{60.0}} kg alone gives {{1.33}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "2D three-fragment explosion momentum balance",
        question:
          "A stationary {{6.0}} kg firework shell explodes in mid-air into three identical {{2.0}} kg fragments. Fragment 1 shoots due east at {{6.0}} m s⁻¹ and Fragment 2 shoots due north at {{8.0}} m s⁻¹. What is the speed of Fragment 3 immediately after the explosion?",
        options: ["14.0 m s⁻¹", "7.0 m s⁻¹", "20.0 m s⁻¹", "10.0 m s⁻¹"],
        answerIndex: 3,
        hints: [
          "Initial total momentum is zero, so the momentum of Fragment 3 must cancel the vector sum of Fragments 1 and 2.",
          "Find p_3x = −p_1x and p_3y = −p_2y, then use Pythagoras and divide by m_3 = 2.0 kg.",
        ],
        explanation:
          "Momenta of Fragments 1 and 2 are {{12.0}} kg m s⁻¹ east and {{16.0}} kg m s⁻¹ north. To keep total momentum zero, Fragment 3 must have momentum magnitude {{sqrt(12.0^2 + 16.0^2) = 20.0}} kg m s⁻¹ (south-west), giving speed {{v_3 = 20.0 / 2.0 = 10.0}} m s⁻¹. Adding scalar speeds gives {{14.0}} m s⁻¹, and forgetting to divide momentum by mass gives {{20.0}}.",
      },
      {
        id: "a1-mechanics-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "work-energy-power",
        strategy: "Energy–height graphs in free fall",
        question:
          "A stone is thrown vertically upwards from ground level (neglect air resistance). Which description correctly matches graphs of gravitational potential energy {{E_p}}, kinetic energy {{E_k}}, and total mechanical energy {{E_tot}} plotted against height {{h}} above the ground?",
        options: [
          "E_p is a curved parabola, E_k is a curved parabola, E_tot rises",
          "E_p rises linearly, E_k falls linearly, E_tot is horizontal",
          "E_p rises linearly, E_k falls quadratically, E_tot is horizontal",
          "E_p falls linearly, E_k rises linearly, E_tot falls linearly",
        ],
        answerIndex: 1,
        hints: [
          "How does E_p = mgh depend on height h — linearly or quadratically?",
          "Because E_k + E_p = E_tot = constant, write E_k = E_tot − mgh as a function of h.",
        ],
        explanation:
          "Plotted against height {{h}} (not time!), {{E_p = mgh}} is a straight line rising from zero with gradient {{mg}}, {{E_tot}} is a constant horizontal line, and {{E_k = E_tot - mgh}} is a straight line falling with gradient {{-mg}}. Confusing energy-versus-height with energy-versus-time leads to the parabola distractor.",
      },
      {
        id: "a1-mechanics-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Fractional mechanical energy lost on bounce",
        question:
          "A rubber ball is dropped from rest from a height of {{2.00}} m onto a concrete floor and rebounds to a maximum vertical height of {{1.28}} m (neglect air resistance). What percentage of the ball's mechanical energy is dissipated during the bounce?",
        options: ["64%", "20%", "56%", "36%"],
        answerIndex: 3,
        hints: [
          "At both the initial drop height and maximum rebound height, kinetic energy is zero, so E_mech = mgh.",
          "Compute ((h_initial − h_rebound) / h_initial) × 100%.",
        ],
        explanation:
          "Since {{E_p = mgh}} is directly proportional to height, the fractional energy lost equals {{(2.00 - 1.28) / 2.00 = 0.72 / 2.00 = 0.36 = 36%}}. Reporting {{64%}} gives the percentage of mechanical energy *retained*, while {{20%}} is the fractional drop in speed ({{1 - sqrt(0.64)}}).",
      },
      {
        id: "a1-mechanics-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Hydroelectric gravitational power and efficiency",
        question:
          "Water flows into a hydroelectric turbine at {{250}} kg s⁻¹ after dropping through a vertical height of {{40.0}} m ({{g = 9.81}} m s⁻²). If the generator produces {{78.5}} kW of useful electrical power, what is the overall efficiency of the plant?",
        options: ["64.0%", "80.0%", "98.1%", "20.0%"],
        answerIndex: 1,
        hints: [
          "First find the gravitational input power P_in = (Δm/Δt) g h in kilowatts.",
          "Divide useful electrical power output (78.5 kW) by P_in.",
        ],
        explanation:
          "Gravitational input power is {{P_in = 250 * 9.81 * 40.0 = 98 100}} W = 98.1 kW. Efficiency is {{(78.5 / 98.1) * 100% = 80.0%}}. Selecting {{20.0%}} gives the percentage wasted, while {{98.1%}} mistakes input power in kW for efficiency.",
      },
      {
        id: "a1-mechanics-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "work-energy-power",
        strategy: "Testing collision classification via p and E_k",
        question:
          "On a frictionless track, a {{2.0}} kg trolley moving right at {{6.0}} m s⁻¹ collides head-on with a stationary {{2.0}} kg trolley. Immediately afterwards, both trolleys move right at {{2.0}} m s⁻¹ and {{4.0}} m s⁻¹ respectively. Which classification accurately describes this collision?",
        options: [
          "Inelastic: momentum is conserved, but 16 J of kinetic energy is lost",
          "Elastic: both momentum and kinetic energy are strictly conserved",
          "Completely inelastic: the maximum possible kinetic energy is lost",
          "Impossible: total linear momentum increases during the interaction",
        ],
        answerIndex: 0,
        hints: [
          "Check total momentum before vs after, and total kinetic energy ½mv² before vs after.",
          "Remember that completely inelastic means the two bodies stick together at identical velocity.",
        ],
        explanation:
          "Momentum is conserved ({{2.0 * 6.0 = 12.0}} kg m s⁻¹ before; {{2.0 * 2.0 + 2.0 * 4.0 = 12.0}} kg m s⁻¹ after). Initial {{E_k = (1/2)(2.0)(6.0)^2 = 36.0}} J, while final {{E_k = (1/2)(2.0)(2.0)^2 + (1/2)(2.0)(4.0)^2 = 4.0 + 16.0 = 20.0}} J, so {{16.0}} J is lost — an inelastic (but not completely inelastic, since they do not stick) collision.",
      },
      {
        id: "a1-mechanics-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Signed work from F–x graph with non-zero initial speed",
        diagram: `<svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Force-displacement graph showing +15 N from x=0 to x=4.0 m and -10 N from x=4.0 m to x=7.0 m">
  <rect x="0" y="0" width="360" height="185" fill="#ffffff"/>
  <line x1="52" y1="110" x2="335" y2="110" stroke="#334155" stroke-width="1.8"/>
  <line x1="52" y1="18" x2="52" y2="170" stroke="#334155" stroke-width="1.8"/>
  <rect x="52" y="38" width="144" height="72" fill="#dcfce7" fill-opacity="0.85"/>
  <rect x="196" y="110" width="108" height="48" fill="#fee2e2" fill-opacity="0.85"/>
  <polyline points="52,38 196,38 196,158 304,158" fill="none" stroke="#15803d" stroke-width="2.6"/>
  <text x="44" y="42" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">+15</text>
  <text x="44" y="114" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">0</text>
  <text x="44" y="162" font-size="11" font-weight="700" text-anchor="end" fill="#1e293b">−10</text>
  <text x="201" y="102" font-size="11" font-weight="700" fill="#1e293b">4.0</text>
  <text x="304" y="102" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">7.0</text>
  <text x="336" y="126" font-size="11" font-weight="700" text-anchor="end" fill="#334155">x / m</text>
  <text x="60" y="22" font-size="11" font-weight="700" fill="#334155">F / N</text>
</svg>`,
        question:
          "A {{2.0}} kg block moving at {{4.0}} m s⁻¹ on a frictionless surface experiences the net horizontal force shown: {{+15}} N from {{x = 0}} to {{4.0}} m, then {{-10}} N from {{x = 4.0}} m to {{7.0}} m. What is the block's speed at {{x = 7.0}} m?",
        options: ["5.48 m s⁻¹", "8.72 m s⁻¹", "6.78 m s⁻¹", "10.3 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "Find net work done using SIGNED area under the F–x graph: W_net = (+15)(4.0) + (−10)(3.0).",
          "Add W_net to the initial kinetic energy ½mu² = 16.0 J, then solve ½mv² = E_k,final.",
        ],
        explanation:
          "Net work is {{W_net = (15)(4.0) - (10)(3.0) = 60 - 30 = +30.0}} J. Initial kinetic energy is {{(1/2)(2.0)(4.0)^2 = 16.0}} J, so final kinetic energy is {{16.0 + 30.0 = 46.0}} J, giving {{v = sqrt(2 * 46.0 / 2.0) = sqrt(46.0) = 6.78}} m s⁻¹. Omitting initial KE gives {{5.48}} m s⁻¹, and adding unsigned areas gives {{10.3}} m s⁻¹.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: MCQ PAPER 6 (answerIndex spread: 5, 5, 5, 5)
  // ===========================================================================
  {
    id: "a1-mechanics-m6",
    title: "MCQ Paper 6",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Average speed vs average velocity over a round trip",
        question:
          "An athlete sprints {{100}} m due north in {{12.5}} s and immediately jogs {{100}} m due south back to the exact starting line in {{27.5}} s. Over the entire {{40.0}} s round trip, what are the athlete's average speed and magnitude of average velocity?",
        options: [
          "Average speed 5.0 m s⁻¹ and average velocity 5.0 m s⁻¹",
          "Average speed 5.8 m s⁻¹ and average velocity 0 m s⁻¹",
          "Average speed 0 m s⁻¹ and average velocity 5.0 m s⁻¹",
          "Average speed 5.0 m s⁻¹ and average velocity 0 m s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Average speed = total distance / total time; average velocity = net displacement / total time.",
          "What is the net displacement when an athlete returns to the exact starting line?",
        ],
        explanation:
          "Total distance is {{200}} m in {{40.0}} s, giving average speed {{200 / 40.0 = 5.0}} m s⁻¹. Because the athlete returns to the starting line, net displacement is {{0}} m, so average velocity is {{0}} m s⁻¹. Averaging the two leg speeds ({{(8.0 + 3.64)/2 = 5.8}} m s⁻¹) wrongly ignores the unequal time intervals.",
      },
      {
        id: "a1-mechanics-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "kinematics-projectiles",
        strategy: "Velocity–time graph of an elastic bounce",
        question:
          "A rubber ball is dropped from rest onto a hard horizontal floor and bounces elastically back up to its release height (neglect air resistance, taking upwards as positive). Which feature correctly describes its velocity–time ({{v}}–{{t}}) graph across the bounce?",
        options: [
          "Two lines with opposite slopes meeting smoothly at a v = 0 point",
          "Two parallel lines of slope −g separated by a jump from −v to +v",
          "Two curved parabolas touching the time axis at the impact instant",
          "A horizontal line during fall followed by a positive straight slope",
        ],
        answerIndex: 1,
        hints: [
          "What is the ball's acceleration both while falling AND while rising after leaving the floor?",
          "With upwards positive, how does velocity change during the brief contact with the floor?",
        ],
        explanation:
          "Both before and after floor contact, free-fall acceleration is constantly {{-g}}, so both airborne segments are parallel straight lines of negative slope {{-g}}. At impact, velocity reverses rapidly from {{-v}} to {{+v}}. Two lines of opposite slope would be the speed–time graph (an upside-down V with its peak at the impact), not the velocity–time graph.",
      },
      {
        id: "a1-mechanics-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Head-on relative closing speed",
        question:
          "Two express trains on parallel straight tracks are initially {{600}} m apart and travel steadily toward one another: Train A moves east at {{25.0}} m s⁻¹ and Train B moves west at {{15.0}} m s⁻¹. How far from Train A's initial position do the fronts of the two trains meet?",
        options: ["300 m", "225 m", "375 m", "450 m"],
        answerIndex: 2,
        hints: [
          "The gap closes at the sum of their speeds: v_rel = 25.0 + 15.0 = 40.0 m s⁻¹.",
          "Find meeting time t = 600 / v_rel, then compute Train A's distance x_A = 25.0 t.",
        ],
        explanation:
          "Relative closing speed is {{25.0 + 15.0 = 40.0}} m s⁻¹, so the trains meet after {{t = 600 / 40.0 = 15.0}} s. In that time, Train A travels {{25.0 * 15.0 = 375}} m. Selecting {{225}} m gives Train B's distance instead, and {{300}} m assumes equal speeds.",
      },
      {
        id: "a1-mechanics-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "kinematics-projectiles",
        strategy: "Air resistance effects on landing speed and angle",
        question:
          "A football is kicked from level ground at speed {{u}} and angle {{θ}} above the horizontal in real air (where air resistance is significant). Compared with its launch values, how do its landing speed and landing angle to the horizontal compare when it strikes the ground?",
        options: [
          "Smaller landing speed and steeper landing angle than at launch",
          "Smaller landing speed and shallower landing angle than at launch",
          "Equal landing speed and steeper landing angle than at launch",
          "Equal landing speed and identical landing angle to launch",
        ],
        answerIndex: 0,
        hints: [
          "Does air drag do negative work throughout the flight, reducing total mechanical energy?",
          "Recall how decaying horizontal speed makes the downward branch steeper than the rising branch.",
        ],
        explanation:
          "Air resistance continuously does negative work, dissipating mechanical energy so landing speed is strictly less than launch speed {{u}}. Because horizontal speed decays throughout flight, the descending trajectory bends downwards more steeply than the launch angle {{θ}}. Equal speed and symmetric angle occur only in a vacuum.",
      },
      {
        id: "a1-mechanics-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "kinematics-projectiles",
        strategy: "Linking maximum height and horizontal range",
        question:
          "A projectile fired from level ground (negligible air resistance) reaches a maximum vertical height of {{20.0}} m and lands at a horizontal range of {{80.0}} m. What was its launch angle {{θ}} above the horizontal?",
        options: ["14.0°", "26.6°", "63.4°", "45.0°"],
        answerIndex: 3,
        hints: [
          "Write H = u_y²/(2g) and R = u_x (2u_y / g), then divide H by R to cancel g and u.",
          "Simplify H / R in terms of tan θ = u_y / u_x.",
        ],
        explanation:
          "Dividing {{H = u_y^2 / (2g)}} by {{R = (2 u_x u_y) / g}} gives {{H / R = u_y / (4 u_x) = (tan θ)/4}}, so {{tan θ = 4H / R = (4 * 20.0)/80.0 = 1.00}} and {{θ = 45.0°}}. Taking {{arctan(H/R) = arctan(0.25)}} wrongly ignores the factor of 4 and yields {{14.0°}}.",
      },
      {
        id: "a1-mechanics-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Maximum non-skid braking deceleration",
        question:
          "A passenger car brakes hard along a flat horizontal road using anti-lock brakes (ABS) so its tyres remain just at the threshold of static grip without skidding ({{μ_s = 0.80}}, {{μ_d = 0.60}}, {{g = 9.81}} m s⁻²). What is the magnitude of the car's maximum possible deceleration?",
        options: ["5.89 m s⁻²", "9.81 m s⁻²", "7.85 m s⁻²", "12.3 m s⁻²"],
        answerIndex: 2,
        hints: [
          "On a flat road, F_N = mg, so maximum static braking friction is F_s,max = μ_s mg.",
          "Apply Newton's second law a = F_s,max / m (notice mass cancels!).",
        ],
        explanation:
          "Maximum static braking force is {{μ_s m g}}, giving deceleration {{a = μ_s g = 0.80 * 9.81 = 7.85}} m s⁻² (independent of car mass). Using {{μ_d = 0.60}} gives {{5.89}} m s⁻², which is the smaller deceleration if the wheels lock up and skid.",
      },
      {
        id: "a1-mechanics-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Apparent weight during upward acceleration",
        question:
          "A {{50.0}} kg parcel rests on a digital force sensor inside a cargo lift that accelerates vertically **upwards** at {{2.19}} m s⁻² ({{g = 9.81}} m s⁻²). What normal force does the sensor display?",
        options: ["600 N", "491 N", "381 N", "110 N"],
        answerIndex: 0,
        hints: [
          "For upward acceleration, upward normal reaction F_N must exceed downward weight mg.",
          "Write F_N − mg = ma and solve for F_N = m(g + a).",
        ],
        explanation:
          "Newton's second law upwards gives {{F_N - mg = ma}} ⇒ {{F_N = 50.0(9.81 + 2.19) = 50.0 * 12.0 = 600}} N. Subtracting {{ma}} gives {{381}} N (downward acceleration), while {{110}} N is only the net force {{ma}}.",
      },
      {
        id: "a1-mechanics-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Hooke's law using total length vs extension",
        question:
          "A helical steel spring has an unstretched natural length of {{0.20}} m. When a tensile force of {{18.0}} N is applied within its elastic limit, its **total length** increases to {{0.32}} m. What is the spring constant {{k}}?",
        options: ["56.3 N m⁻¹", "150 N m⁻¹", "90.0 N m⁻¹", "34.6 N m⁻¹"],
        answerIndex: 1,
        hints: [
          "Hooke's law F = kx uses EXTENSION x = L − L_0, NOT total length L!",
          "Calculate extension x = 0.32 − 0.20 = 0.12 m, then compute k = F / x.",
        ],
        explanation:
          "The spring extension is {{x = 0.32 - 0.20 = 0.12}} m, so {{k = F / x = 18.0 / 0.12 = 150}} N m⁻¹. Dividing {{18.0}} N by the total length {{0.32}} m gives the classic lab trap {{56.3}} N m⁻¹, and dividing by {{0.20}} m gives {{90.0}} N m⁻¹.",
      },
      {
        id: "a1-mechanics-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Asymmetric three-force static equilibrium",
        question:
          "A {{4.0}} kg stage spotlight hangs motionless from two light cables attached to a knot: Cable 1 runs strictly horizontally to a side wall, while Cable 2 runs upwards at {{53.1°}} above the horizontal to a ceiling beam ({{sin 53.1° = 0.800}}, {{cos 53.1° = 0.600}}, {{g = 9.81}} m s⁻²). What is the tension in Cable 2?",
        options: ["39.2 N", "31.4 N", "65.4 N", "49.1 N"],
        answerIndex: 3,
        hints: [
          "Does the horizontal Cable 1 provide ANY vertical force component?",
          "Balance vertical forces on the knot: T_2 sin 53.1° = mg.",
        ],
        explanation:
          "Because Cable 1 is purely horizontal, Cable 2 alone supports the full weight vertically: {{T_2 sin 53.1° = m g}} ⇒ {{T_2 = (4.0 * 9.81) / 0.800 = 49.05}} N ≈ 49.1 N. Multiplying by {{0.800}} instead of dividing gives {{31.4}} N, while dividing by {{cos 53.1°}} gives {{65.4}} N.",
      },
      {
        id: "a1-mechanics-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "forces-newton-friction",
        strategy: "Stokes' law terminal speed including fluid buoyancy",
        question:
          "Two solid spheres X and Y of **identical radius** fall at terminal speed in laminar flow through a liquid of density {{1000}} kg m⁻³. Sphere X (density {{3000}} kg m⁻³) has terminal speed {{v_T}}. What is the terminal speed of Sphere Y (density {{5000}} kg m⁻³) in the same liquid?",
        options: ["2.00 v_T", "1.67 v_T", "4.00 v_T", "1.33 v_T"],
        answerIndex: 0,
        hints: [
          "Include buoyancy in vertical equilibrium: 6 π η r v_T = mg − F_b = (ρ_sphere − ρ_fluid) V g.",
          "With identical radius r and fluid, v_T is proportional to the density DIFFERENCE (ρ_sphere − ρ_fluid).",
        ],
        explanation:
          "At terminal velocity, {{6 pi η r v_T = (ρ_sphere - ρ_fluid) V g}}, so {{v_T}} scales with {{(ρ_sphere - ρ_fluid)}}. Thus {{v_Y / v_X = (5000 - 1000) / (3000 - 1000) = 4000 / 2000 = 2.00}}, giving {{2.00 v_T}}. Ignoring buoyancy yields the trap ratio {{5000 / 3000 = 1.67 v_T}}.",
      },
      {
        id: "a1-mechanics-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "momentum-circular",
        strategy: "Maximum tension position in a vertical circle",
        question:
          "A heavy bob attached to a light string is swung in a vertical circle at constant speed. At which position around the circle is the string most likely to snap, and why?",
        options: [
          "At the top, because gravity adds to tension to pull the string",
          "At the horizontal sides, because gravity acts perpendicular to tension",
          "At the bottom, because tension must support the weight and supply the centripetal force",
          "Equally likely everywhere, because speed and centripetal force are constant",
        ],
        answerIndex: 2,
        hints: [
          "Write the radial Newton's second law equation at the top (T + mg = mv²/r) and at the bottom (T − mg = mv²/r).",
          "Solve for tension T at both positions and compare them.",
        ],
        explanation:
          "At the bottom of the circle, weight acts outwards (downwards) away from the centre, so tension must BOTH support weight AND provide centripetal force: {{T_bottom = mg + (m v^2)/r}}. At the top, gravity assists inward motion ({{T_top = (m v^2)/r - mg}}), making tension smallest there.",
      },
      {
        id: "a1-mechanics-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Rocket thrust from exhaust momentum flux",
        question:
          "A rocket engine burns propellant at a steady rate of {{15.0}} kg s⁻¹ and ejects exhaust gases backwards at {{2400}} m s⁻¹ relative to the rocket. What magnitude of thrust force does the engine produce?",
        options: ["160 N", "36.0 kN", "18.0 kN", "72.0 kN"],
        answerIndex: 1,
        hints: [
          "Apply Newton's second law in momentum-rate form: F = Δp/Δt = v_exhaust (Δm/Δt).",
          "Convert the result from newtons to kilonewtons.",
        ],
        explanation:
          "Each second, {{15.0}} kg of exhaust gains {{2400}} m s⁻¹ of velocity relative to the rocket, so thrust is {{F = (Δm/Δt) v = 15.0 * 2400 = 36 000}} N = 36.0 kN. Inserting an extra factor of {{1/2}} gives {{18.0}} kN, while dividing instead of multiplying yields {{160}} N.",
      },
      {
        id: "a1-mechanics-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Banked aircraft turning radius",
        question:
          "An aircraft flying horizontally at a constant speed of {{90.0}} m s⁻¹ banks its wings at {{36.9°}} to the horizontal ({{tan 36.9° = 0.750}}, {{g = 9.81}} m s⁻²) so that the horizontal component of aerodynamic lift turns it in a level circle. What is the radius of its circular turn?",
        options: ["619 m", "826 m", "1100 m", "1470 m"],
        answerIndex: 2,
        hints: [
          "Resolve lift L vertically (L cos θ = mg) and horizontally toward the turn centre (L sin θ = mv²/r).",
          "Divide the two equations to obtain tan θ = v²/(g r) and solve for r.",
        ],
        explanation:
          "Dividing {{L sin θ = (m v^2)/r}} by {{L cos θ = mg}} gives {{tan θ = v^2 / (g r)}}, hence {{r = v^2 / (g tan 36.9°) = 90.0^2 / (9.81 * 0.750) = 8100 / 7.358 = 1101}} m ≈ 1100 m. Multiplying by {{tan 36.9°}} instead of dividing gives the trap value {{619}} m.",
      },
      {
        id: "a1-mechanics-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Peak impact force from triangular F–t pulse",
        question:
          "A {{0.15}} kg baseball travelling horizontally at {{30.0}} m s⁻¹ is hit straight back along its original line at {{50.0}} m s⁻¹. The force–time graph during the {{4.00}} ms impact is modelled as a symmetric triangle rising from {{0}} to {{F_max}} and returning to {{0}}. What is {{F_max}}?",
        options: ["1.50 kN", "3.00 kN", "0.75 kN", "6.00 kN"],
        answerIndex: 3,
        hints: [
          "Remember the direction reversal: Δv = 50.0 − (−30.0) = 80.0 m s⁻¹.",
          "Set triangular F–t area (½ F_max Δt) equal to impulse m Δv, with Δt = 4.00 × 10⁻³ s.",
        ],
        explanation:
          "Impulse magnitude is {{J = 0.15 * (50.0 + 30.0) = 12.0}} N s. For a triangle of base {{0.00400}} s, {{(1/2) F_max (0.00400) = 12.0}} ⇒ {{F_max = 6000}} N = 6.00 kN. Choosing {{3.00}} kN gives the *average* force rather than peak force, while forgetting the sign flip gives {{1.50}} kN.",
      },
      {
        id: "a1-mechanics-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Vertical-wall rotor ride minimum angular speed",
        question:
          "In a cylindrical amusement-park rotor ride of radius {{4.00}} m, riders stand against the rough vertical inner wall ({{μ_s = 0.50}}, {{g = 9.81}} m s⁻²) and the floor drops away once spinning fast enough. What is the minimum angular speed {{ω_min}} so a rider does not slide down the wall?",
        options: ["2.21 rad s⁻¹", "1.11 rad s⁻¹", "4.91 rad s⁻¹", "8.86 rad s⁻¹"],
        answerIndex: 0,
        hints: [
          "The horizontal normal force from the wall provides the centripetal force: F_N = m ω² r.",
          "Upward static friction μ_s F_N must balance downward weight mg: μ_s m ω² r = mg.",
        ],
        explanation:
          "Horizontal centripetal force is supplied by wall normal force {{F_N = m ω^2 r}}. Setting maximum upward static friction equal to weight gives {{μ_s (m ω_min^2 r) = mg}} ⇒ {{ω_min = sqrt(g / (μ_s r)) = sqrt(9.81 / (0.50 * 4.00)) = sqrt(4.905) = 2.21}} rad s⁻¹. Omitting the square root yields {{4.91}}, while computing linear speed {{ω r}} yields {{8.86}} m s⁻¹.",
      },
      {
        id: "a1-mechanics-m6-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Negative work done by opposing friction",
        question:
          "A wooden crate slides {{6.0}} m in a straight line across a rough warehouse floor while a steady dynamic friction force of {{15.0}} N opposes its motion. What is the mechanical work done **by the friction force** on the crate?",
        options: ["+90.0 J", "−90.0 J", "0 J", "−2.50 J"],
        answerIndex: 1,
        hints: [
          "What is the angle θ between the friction force vector and the displacement vector?",
          "Evaluate W = F s cos 180°.",
        ],
        explanation:
          "Dynamic friction acts directly opposite to displacement ({{θ = 180°}}, {{cos 180° = -1}}), so {{W = 15.0 * 6.0 * (-1) = -90.0}} J. The negative sign signifies that friction removes {{90.0}} J of mechanical energy from the crate, transferring it to thermal energy.",
      },
      {
        id: "a1-mechanics-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Escalator useful output vs electrical input power",
        question:
          "A shopping-centre escalator carries {{20}} passengers (average mass {{65.0}} kg each) per minute up a vertical rise of {{8.00}} m at constant speed ({{g = 9.81}} m s⁻²). If the drive motor operates at {{70%}} efficiency, what is the required electrical input power?",
        options: ["2.43 kW", "1.70 kW", "1.19 kW", "146 kW"],
        answerIndex: 0,
        hints: [
          "Calculate useful mechanical output power P_out = (N m g h) / 60 s first.",
          "Divide P_out by 0.70 (do not multiply!) to find electrical input power P_in.",
        ],
        explanation:
          "Useful mechanical output power is {{P_out = (20 * 65.0 * 9.81 * 8.00) / 60 = 1700}} W = 1.70 kW. Electrical input power must be larger: {{P_in = 1.70 / 0.70 = 2.43}} kW. Multiplying by {{0.70}} gives the trap {{1.19}} kW, while forgetting to divide by {{60}} s gives {{146}} kW.",
      },
      {
        id: "a1-mechanics-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "Kinetic energy dissipated in head-on coalescence",
        question:
          "On a frictionless horizontal track, a {{4.0}} kg trolley moving right at {{5.0}} m s⁻¹ collides head-on with a {{1.0}} kg trolley moving left at {{5.0}} m s⁻¹, and the two trolleys stick together. How much total kinetic energy is dissipated during the collision?",
        options: ["22.5 J", "62.5 J", "40.0 J", "15.0 J"],
        answerIndex: 2,
        hints: [
          "Use signed momentum conservation to find the common velocity after coalescence.",
          "Subtract final total kinetic energy from the sum of BOTH initial kinetic energies (KE is a positive scalar!).",
        ],
        explanation:
          "Initial momentum is {{4.0(5.0) + 1.0(-5.0) = +15.0}} kg m s⁻¹, so combined velocity is {{15.0 / 5.0 = +3.0}} m s⁻¹. Initial KE is {{(1/2)(4.0)(25) + (1/2)(1.0)(25) = 50.0 + 12.5 = 62.5}} J and final KE is {{(1/2)(5.0)(9.0) = 22.5}} J, so {{62.5 - 22.5 = 40.0}} J is dissipated. Selecting {{22.5}} J reports the remaining KE instead of the loss.",
      },
      {
        id: "a1-mechanics-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "work-energy-power",
        strategy: "Acceleration under constant mechanical power",
        question:
          "An electric racing car moves along a straight, level test track with negligible resistive forces while its motor delivers a **constant** useful mechanical power {{P}}. As the car's speed {{v}} increases, how does its forward acceleration {{a}} behave?",
        options: [
          "Acceleration remains constant because power output is constant",
          "Acceleration increases linearly in direct proportion to speed v",
          "Acceleration decreases inversely with the square of speed v",
          "Acceleration decreases inversely with speed v as speed rises",
        ],
        answerIndex: 3,
        hints: [
          "Combine P = F v with Newton's second law F = m a.",
          "Solve for acceleration a in terms of constant P, constant m, and changing speed v.",
        ],
        explanation:
          "With zero drag, {{P = F v = m a v}}, so {{a = P / (m v)}}. Because {{P}} and {{m}} are constant, acceleration is inversely proportional to speed {{v}} and steadily decreases as the car accelerates. Assuming constant power implies constant force and constant acceleration is a classic misconception.",
      },
      {
        id: "a1-mechanics-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "work-energy-power",
        strategy: "Energy conservation combined with vertical circle tension",
        question:
          "A stone of mass {{m}} tied to a light string of length {{r}} swings freely in a vertical circle (negligible air drag), passing through the highest point at the exact minimum speed {{v_top = sqrt(g r)}} so tension there is zero. What is the tension in the string as the stone passes through the lowest point?",
        options: ["{{5mg}}", "{{6mg}}", "{{4mg}}", "{{2mg}}"],
        answerIndex: 1,
        hints: [
          "Use conservation of energy across vertical drop Δh = 2r to find v_bottom²: ½mv_bottom² = ½m(gr) + mg(2r).",
          "Substitute v_bottom² into the bottom-of-circle tension equation T_bottom = mg + mv_bottom²/r.",
        ],
        explanation:
          "Dropping through diameter {{2r}} increases speed squared by {{4gr}}, giving {{v_bottom^2 = g r + 4 g r = 5 g r}}. At the lowest point, {{T_bottom = m g + (m v_bottom^2)/r = m g + 5 m g = 6 m g}}. Forgetting to add weight {{mg}} gives the common trap {{5mg}}, while using drop {{r}} instead of {{2r}} gives {{4mg}}.",
      },
    ],
  },
];
