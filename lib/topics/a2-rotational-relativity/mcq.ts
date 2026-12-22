import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1: Rigid Body Mechanics (A.4)
  // =========================================================================
  {
    id: "a2-rotational-relativity-m1",
    title: "Paper 1A · Rigid Body Mechanics (A.4)",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-m1-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Lever-arm torque τ = Fr sin θ",
        question:
          "A force of {{25 N}} is applied at a distance of {{0.40 m}} from a pivot at an angle of {{30°}} to the lever arm. What is the magnitude of the torque about the pivot?",
        options: ["5.0 N m", "8.7 N m", "10 N m", "20 N m"],
        answerIndex: 0,
        hints: [
          "Torque uses only the component of force perpendicular to the lever arm.",
          "Substitute into {{τ = F r sin θ}} with {{θ = 30°}}.",
        ],
        explanation:
          "Using {{τ = F r sin θ = 25 * 0.40 * sin(30°) = 10 * 0.50 = 5.0 N m}}. Using {{cos(30°)}} gives {{8.7 N m}} (the radial component that produces no rotation), while omitting {{sin(30°)}} gives {{10 N m}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "torque-rotational-kinematics",
        strategy: "Definition of a couple",
        question: "Which pair of forces constitutes a pure couple acting on a rigid body?",
        options: [
          "Two equal, opposite forces acting along the exact same line of action",
          "Two equal, opposite, parallel forces acting along different lines of action",
          "Two equal, parallel forces acting in the same direction at opposite ends",
          "Two unequal, opposite forces acting perpendicular to the same pivot axis",
        ],
        answerIndex: 1,
        hints: [
          "A couple must produce zero net translational force ({{ΣF = 0}}) yet a non-zero net torque.",
          "Think of both hands turning a steering wheel in opposite tangential directions.",
        ],
        explanation:
          "A pure couple consists of two forces equal in magnitude, opposite in direction ({{ΣF = 0}}), and separated by a non-zero perpendicular distance {{d}} so their torques add to {{Fd}}. Collinear opposite forces produce zero torque, while same-direction forces give non-zero net force.",
      },
      {
        id: "a2-rotational-relativity-m1-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Couple torque τ = Fd",
        question:
          "A steering wheel of diameter {{0.40 m}} is turned by a couple of two tangential {{15 N}} forces applied at opposite ends of a diameter. What is the magnitude of the net torque about any axis perpendicular to the wheel?",
        options: ["0 N m", "3.0 N m", "6.0 N m", "12 N m"],
        answerIndex: 2,
        hints: [
          "What is the perpendicular separation {{d}} between the two parallel lines of action?",
          "Apply {{τ = F d}}, or sum the two individual torques {{F r + F r}} about the centre.",
        ],
        explanation:
          "The perpendicular separation between the two opposite tangential forces is the full diameter {{d = 0.40 m}}, so {{τ = F d = 15 * 0.40 = 6.0 N m}}. Using the radius {{0.20 m}} gives {{3.0 N m}}, which counts only one of the two forces.",
      },
      {
        id: "a2-rotational-relativity-m1-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Unit conversion to rad s⁻¹ + rotational SUVAT",
        question:
          "A motor shaft accelerates uniformly from {{120 rev min^(-1)}} to {{480 rev min^(-1)}} in {{3.0 s}}. What is its angular acceleration?",
        options: ["{{2π rad s^(-2)}}", "{{6π rad s^(-2)}}", "{{8π rad s^(-2)}}", "{{4π rad s^(-2)}}"],
        answerIndex: 3,
        hints: [
          "Convert both angular speeds from rev min⁻¹ into rad s⁻¹ using {{ω = (2π * rpm)/60}}.",
          "Compute {{α = (ω_f - ω_i) / t}}.",
        ],
        explanation:
          "Converting to rad s⁻¹ gives {{ω_i = 120 * 2π/60 = 4π rad s^(-1)}} and {{ω_f = 480 * 2π/60 = 16π rad s^(-1)}}. Therefore {{α = (16π - 4π) / 3.0 = 4π rad s^(-2)}}. Forgetting the factor of {{2}} in {{2π}} gives {{2π rad s^(-2)}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Rotational SUVAT",
        question:
          "A flywheel initially at rest accelerates uniformly at {{4.0 rad s^(-2)}}. Through what angular displacement does it turn during the first {{5.0 s}}?",
        options: ["50 rad", "20 rad", "25 rad", "100 rad"],
        answerIndex: 0,
        hints: [
          "Identify the knowns: {{ω_i = 0}}, {{α = 4.0 rad s^(-2)}}, {{t = 5.0 s}}.",
          "Use {{Δθ = ω_i t + (1/2)αt^2}}.",
        ],
        explanation:
          "With {{ω_i = 0}}, {{Δθ = (1/2)αt^2 = 0.5 * 4.0 * 5.0^2 = 50 rad}}. Computing {{αt = 20}} gives the final angular velocity (in rad s⁻¹), while omitting the factor of {{1/2}} gives {{100 rad}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "torque-rotational-kinematics",
        strategy: "Rotational equilibrium Στ = 0",
        question:
          "A uniform metre rule of mass {{0.20 kg}} is pivoted at the {{25 cm}} mark. A hanging mass {{m}} is suspended from the {{5 cm}} mark so that the rule balances horizontally. What is the value of {{m}}?",
        options: ["0.16 kg", "0.25 kg", "0.40 kg", "0.50 kg"],
        answerIndex: 1,
        hints: [
          "Where does the weight of a uniform metre rule act?",
          "Measure each lever arm from the pivot at {{25 cm}}: the rule's centre of mass is at {{50 cm}} ({{25 cm}} to the right), while {{m}} is at {{5 cm}} ({{20 cm}} to the left).",
        ],
        explanation:
          "Taking moments about the {{25 cm}} pivot: {{m g (20 cm) = (0.20 kg) g (25 cm)}}, so {{m = 0.20 * 25 / 20 = 0.25 kg}}. Swapping the two lever arms yields the tempting distractor {{0.16 kg}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Discrete moment of inertia I = Σ m r²",
        question:
          "Three point masses, each of mass {{2.0 kg}}, are fixed to a light rod at distances {{0.50 m}}, {{1.0 m}}, and {{2.0 m}} from a perpendicular rotation axis. What is the total moment of inertia about this axis?",
        options: ["5.25 kg m²", "7.0 kg m²", "10.5 kg m²", "24.5 kg m²"],
        answerIndex: 2,
        hints: [
          "Remember that each distance {{r_i}} must be **squared** before summing.",
          "Evaluate {{I = m(r_1^2 + r_2^2 + r_3^2)}}.",
        ],
        explanation:
          "{{I = Σ m_i r_i^2 = 2.0(0.50^2 + 1.0^2 + 2.0^2) = 2.0(0.25 + 1.0 + 4.0) = 10.5 kg m^2}}. Forgetting to square the radii gives {{7.0 kg m^2}}, and summing the radii before squaring gives {{24.5 kg m^2}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Newton's second law for rotation τ = Iα",
        question:
          "A uniform solid disc ({{I = (1/2)mR^2}}) of mass {{4.0 kg}} and radius {{0.50 m}} rotates freely on a central axle. A constant tangential force of {{6.0 N}} is applied to its rim. What is its angular acceleration?",
        options: ["1.5 rad s⁻²", "3.0 rad s⁻²", "12 rad s⁻²", "6.0 rad s⁻²"],
        answerIndex: 3,
        hints: [
          "Calculate the moment of inertia {{I = (1/2)mR^2}} and the applied torque {{τ = F R}}.",
          "Apply {{α = τ / I}}.",
        ],
        explanation:
          "{{I = 0.5 * 4.0 * 0.50^2 = 0.50 kg m^2}} and {{τ = F R = 6.0 * 0.50 = 3.0 N m}}, so {{α = τ / I = 3.0 / 0.50 = 6.0 rad s^(-2)}}. Using {{I = mR^2}} halves the answer to {{3.0 rad s^(-2)}}, while dividing {{F}} directly by {{I}} gives {{12 rad s^(-2)}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Angular impulse ΔL = τΔt",
        question:
          "A constant net torque of {{8.0 N m}} acts for {{2.5 s}} on a flywheel initially at rest with moment of inertia {{4.0 kg m^2}}. What is the flywheel's final angular velocity?",
        options: ["5.0 rad s⁻¹", "2.0 rad s⁻¹", "10 rad s⁻¹", "20 rad s⁻¹"],
        answerIndex: 0,
        hints: [
          "Relate torque and time to angular momentum change: {{ΔL = τ Δt = I ω_f}}.",
          "Equivalently, find {{α = τ / I}} first and then {{ω_f = α t}}.",
        ],
        explanation:
          "Angular impulse is {{ΔL = τ Δt = 8.0 * 2.5 = 20 N m s}}. Since {{L = Iω}}, {{ω_f = 20 / 4.0 = 5.0 rad s^(-1)}}. Stopping at {{τ/I}} gives the angular acceleration {{2.0 rad s^(-2)}}, while forgetting to divide by {{I}} gives {{20}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Conservation of L and E_k = L²/(2I)",
        question:
          "An isolated spinning ice skater halves her moment of inertia by pulling her arms tightly inward. Assuming negligible external torque, how do her angular momentum {{L}} and rotational kinetic energy {{E_k}} change?",
        options: [
          "{{L}} doubles and {{E_k}} stays unchanged",
          "{{L}} stays unchanged and {{E_k}} doubles",
          "{{L}} stays unchanged and {{E_k}} quadruples",
          "{{L}} halves and {{E_k}} stays unchanged",
        ],
        answerIndex: 1,
        hints: [
          "When net external torque is zero, what happens to total angular momentum {{L}}?",
          "Express rotational kinetic energy in terms of {{L}} and {{I}}: {{E_k = L^2 / (2I)}}.",
        ],
        explanation:
          "Because {{Στ_(ext) = 0}}, angular momentum {{L = Iω}} stays **unchanged** (so {{ω}} doubles when {{I}} halves). From {{E_k = L^2 / (2I)}}, halving {{I}} at constant {{L}} **doubles** {{E_k}}—supplied by internal muscular work. Thinking {{E_k}} scales as {{ω^2}} without noticing {{I}} halved leads to the quadrupling distractor.",
      },
      {
        id: "a2-rotational-relativity-m1-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Inelastic rotational collision",
        question:
          "Two identical uniform discs, each of moment of inertia {{I}}, share a frictionless vertical axle. The lower disc spins at {{ω}} while the upper disc is initially at rest. The upper disc drops onto the lower disc until both rotate together. What fraction of the initial rotational kinetic energy is dissipated?",
        options: [
          "Zero (total kinetic energy is conserved)",
          "One-quarter of the initial kinetic energy",
          "One-half of the initial kinetic energy",
          "Three-quarters of the initial kinetic energy",
        ],
        answerIndex: 2,
        hints: [
          "Conserve angular momentum to find the common final angular velocity {{ω_f}}.",
          "Compare {{E_(kf) = (1/2)(2I)ω_f^2}} with {{E_(ki) = (1/2)Iω^2}}.",
        ],
        explanation:
          "Conservation of angular momentum gives {{Iω = (2I)ω_f}} ⇒ {{ω_f = ω/2}}. Initial kinetic energy is {{E_(ki) = (1/2)Iω^2}}, and final kinetic energy is {{E_(kf) = (1/2)(2I)(ω/2)^2 = (1/4)Iω^2 = (1/2)E_(ki)}}. Thus exactly **one-half** is dissipated as heat by internal friction.",
      },
      {
        id: "a2-rotational-relativity-m1-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Rolling race shape factor c = I/(mR²)",
        question:
          "A solid sphere ({{I = (2/5)mR^2}}), a solid cylinder ({{I = (1/2)mR^2}}), a thin hollow sphere ({{I = (2/3)mR^2}}), and a thin hoop ({{I = mR^2}}) roll without slipping from rest down the same incline. Which object reaches the bottom with the greatest translational speed?",
        options: [
          "The thin hoop, because its mass sits furthest from the axis",
          "The hollow sphere, because its cavity balances torque and mass",
          "The solid cylinder, because it has the widest line of contact",
          "The solid sphere, because it has the smallest {{I/(mR^2)}} ratio",
        ],
        answerIndex: 3,
        hints: [
          "Use energy conservation {{mgh = (1/2)mv^2 (1 + I/(mR^2))}}.",
          "Which body locks the **smallest** fraction of {{mgh}} into rotational kinetic energy?",
        ],
        explanation:
          "Since {{v = sqrt(2gh / (1 + c))}} where {{c = I/(mR^2)}}, the smallest {{c}} produces the greatest speed {{v}}. Because {{2/5 < 1/2 < 2/3 < 1}}, the **solid sphere** allocates the highest fraction ({{5/7 ≈ 71.4%}}) to translational kinetic energy and wins.",
      },
      {
        id: "a2-rotational-relativity-m1-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Energy partition in rolling without slipping",
        question:
          "A uniform solid cylinder ({{I = (1/2)mR^2}}) rolls without slipping across a horizontal floor. What is the ratio of its rotational kinetic energy to its **total** kinetic energy?",
        options: ["{{1/3}}", "{{1/2}}", "{{2/3}}", "{{1/4}}"],
        answerIndex: 0,
        hints: [
          "Express {{E_(k,rot) = (1/2)Iω^2}} in terms of {{mv^2}} using {{ω = v/R}}.",
          "Divide {{E_(k,rot)}} by the **sum** {{E_(k,trans) + E_(k,rot)}}, not by {{E_(k,trans)}} alone.",
        ],
        explanation:
          "{{E_(k,trans) = (1/2)mv^2}} and {{E_(k,rot) = (1/2)((1/2)mR^2)(v/R)^2 = (1/4)mv^2}}. Total kinetic energy is {{(3/4)mv^2}}, so {{E_(k,rot) / E_(k,total) = (1/4) / (3/4) = 1/3}}. The distractor {{1/2}} is the ratio of rotational to translational KE, while {{2/3}} is translational to total KE.",
      },
      {
        id: "a2-rotational-relativity-m1-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Coupled translational and rotational Newton's 2nd law",
        question:
          "A uniform solid cylinder ({{I = (1/2)mR^2}}) rolls without slipping down a plane inclined at angle {{θ}} to the horizontal. What is the linear acceleration {{a}} of its centre of mass down the plane?",
        options: ["{{(1/2) g sin θ}}", "{{(2/3) g sin θ}}", "{{(3/4) g sin θ}}", "{{g sin θ}}"],
        answerIndex: 1,
        hints: [
          "Write Newton's 2nd law down the slope: {{mg sin θ - f_s = ma}}.",
          "Write the rotational law about the centre of mass: {{f_s R = Iα = (1/2)mR^2 (a/R)}}, then eliminate {{f_s}}.",
        ],
        explanation:
          "From {{f_s R = (1/2)mR^2 (a/R)}} we get {{f_s = (1/2)ma}}. Substituting into {{mg sin θ - f_s = ma}} gives {{mg sin θ = (3/2)ma}}, hence {{a = (2/3) g sin θ}}. A frictionless sliding block would accelerate at {{g sin θ}}, while a thin hoop accelerates at {{(1/2) g sin θ}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Rotational power P = τω",
        question:
          "An electric motor applies a constant torque of {{20 N m}} to a drive shaft spinning at a steady angular speed of {{15 rad s^(-1)}}. What mechanical power is delivered to the shaft?",
        options: ["150 W", "600 W", "300 W", "1880 W"],
        answerIndex: 2,
        hints: [
          "Rotational work is {{W = τ Δθ}}; divide by time {{Δt}} to get rotational power.",
          "Evaluate {{P = τ ω}} directly since {{ω}} is already in rad s⁻¹.",
        ],
        explanation:
          "Rotational mechanical power is {{P = ΔW / Δt = τ(Δθ/Δt) = τω = 20 * 15 = 300 W}}. Multiplying by {{2π}} (mistakenly treating rad s⁻¹ as rev s⁻¹) gives {{1885 W ≈ 1880 W}}, while inserting a factor of {{1/2}} gives {{150 W}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Arc length s = rθ and conversion to revolutions",
        question:
          "A bicycle wheel of diameter {{0.70 m}} rolls without slipping along a straight road for {{22.0 m}}. To 2 significant figures, how many revolutions does the wheel complete?",
        options: ["5.0", "31", "63", "10"],
        answerIndex: 3,
        hints: [
          "Find the wheel's radius {{r = d / 2}} and use {{Δθ = s / r}} in radians.",
          "Divide the angular displacement in radians by {{2π}} (or divide {{22.0 m}} by circumference {{πd}}).",
        ],
        explanation:
          "The circumference is {{πd = π * 0.70 ≈ 2.20 m}}, so the wheel completes {{N = 22.0 / 2.20 = 10}} revolutions (equivalently {{Δθ = 22.0 / 0.35 = 62.9 rad}}, divided by {{2π}} gives {{10}}). Stopping at {{63}} leaves the answer in radians rather than revolutions, while using {{2πd}} halves the result to {{5.0}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Axis dependence of moment of inertia and τ = Iα",
        question:
          "A uniform thin rod of mass {{M}} and length {{L}} has moment of inertia {{(1/12)ML^2}} about a perpendicular axis through its centre and {{(1/3)ML^2}} about a perpendicular axis through one end. If the same net torque {{τ}} is applied about each axis from rest, how does the angular acceleration about the centre compare with that about the end?",
        options: [
          "Four times larger about the centre than about the end",
          "Four times smaller about the centre than about the end",
          "Two times larger about the centre than about the end",
          "Identical about both axes because mass and length are unchanged",
        ],
        answerIndex: 0,
        hints: [
          "Use Newton's second law for rotation {{α = τ / I}} at constant torque {{τ}}.",
          "Compare the ratio {{I_(end) / I_(centre) = (1/3) / (1/12)}}.",
        ],
        explanation:
          "Since {{α = τ / I}}, angular acceleration is inversely proportional to moment of inertia. Because {{I_(end) / I_(centre) = (1/3) / (1/12) = 4}}, the angular acceleration about the centre is **four times larger** than about the end. Assuming {{I}} depends only on total mass and length ignores how distance from the chosen axis enters {{I = Σ m_i r_i^2}}.",
      },
      {
        id: "a2-rotational-relativity-m1-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "torque-rotational-kinematics",
        strategy: "Torque vs mechanical work and SI units",
        question:
          "Although torque and mechanical work share the same SI base units (kg m² s⁻²), which statement correctly distinguishes them?",
        options: [
          "Torque is a scalar measured in joules, whereas work is a vector turning effect measured in N m.",
          "Torque and work represent the exact same physical quantity whenever rotation occurs.",
          "Torque is a turning effect given by {{F r sin θ}} (unit N m), whereas work is energy transfer given by {{τ Δθ}} (unit J).",
          "Torque depends on the angle turned through, whereas work depends only on the perpendicular lever arm.",
        ],
        answerIndex: 2,
        hints: [
          "Recall whether work requires an angular displacement {{Δθ}}, whereas torque acts even on a stationary object.",
          "Check which unit (N m vs J) is strictly reserved for energy transfer.",
        ],
        explanation:
          "Torque is a directional turning effect {{τ = F r sin θ}} expressed in **N m**, whereas rotational work {{W = τ Δθ}} is a scalar transfer of energy expressed in **J**. Treating {{10 N m}} of torque as {{10 J}} of energy confuses a cross-product moment with a dot-product energy transfer.",
      },
      {
        id: "a2-rotational-relativity-m1-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Ratio of translational to rotational kinetic energy",
        question:
          "A thin hollow spherical shell ({{I = (2/3)mR^2}}) rolls without slipping across a horizontal floor. What is the ratio of its **translational** kinetic energy to its **rotational** kinetic energy?",
        options: ["{{2/5}}", "{{3/5}}", "{{2/3}}", "{{3/2}}"],
        answerIndex: 3,
        hints: [
          "Write {{E_(k,trans) = (1/2)mv^2}} and substitute {{I = (2/3)mR^2}} and {{ω = v/R}} into {{E_(k,rot) = (1/2)Iω^2}}.",
          "Form the ratio {{E_(k,trans) / E_(k,rot)}}—not the fraction of total kinetic energy.",
        ],
        explanation:
          "{{E_(k,trans) = (1/2)mv^2}} and {{E_(k,rot) = (1/2)((2/3)mR^2)(v/R)^2 = (1/3)mv^2}}, so {{E_(k,trans) / E_(k,rot) = (1/2) / (1/3) = 3/2}}. Inverting the ratio gives {{2/3}}, while {{3/5}} and {{2/5}} are the translational and rotational fractions of the **total** kinetic energy.",
      },
      {
        id: "a2-rotational-relativity-m1-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Signed conservation of angular momentum",
        question:
          "Two coaxial discs on a frictionless vertical spindle rotate in **opposite** directions. Disc X has moment of inertia {{3.0 kg m^2}} spinning anticlockwise at {{8.0 rad s^(-1)}}, while Disc Y has moment of inertia {{2.0 kg m^2}} spinning clockwise at {{7.0 rad s^(-1)}}. When they lock together into a single unit, what is their final angular velocity?",
        options: [
          "{{7.6 rad s^(-1)}} anticlockwise",
          "{{2.0 rad s^(-1)}} anticlockwise",
          "{{2.0 rad s^(-1)}} clockwise",
          "{{0.50 rad s^(-1)}} anticlockwise",
        ],
        answerIndex: 1,
        hints: [
          "Assign opposite signs to anticlockwise (+) and clockwise (−) angular momenta before summing.",
          "Divide the net signed angular momentum {{L_(net)}} by the combined moment of inertia {{I_X + I_Y}}.",
        ],
        explanation:
          "Taking anticlockwise as positive: {{L_(net) = (3.0)(+8.0) + (2.0)(-7.0) = 24 - 14 = +10 kg m^2 s^(-1)}}. With {{I_(total) = 3.0 + 2.0 = 5.0 kg m^2}}, {{ω_f = +10 / 5.0 = +2.0 rad s^(-1)}} (anticlockwise). Adding the two angular momenta with the same sign wrongly gives {{7.6 rad s^(-1)}}.",
      },
    ],
  },

  // =========================================================================
  // PAPER M2: Special Relativity & Spacetime (A.5)
  // =========================================================================
  {
    id: "a2-rotational-relativity-m2",
    title: "Paper 1A · Special Relativity & Spacetime (A.5)",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-m2-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "State",
        guideRef: "galilean-special-relativity",
        strategy: "Einstein's two postulates",
        question:
          "Which statement accurately expresses both of Einstein's postulates of special relativity?",
        options: [
          "The laws of physics are identical in all inertial frames, and the vacuum speed of light is the same for all inertial observers.",
          "The laws of physics hold identically at rest, and the vacuum speed of light depends only on the velocity of the light source.",
          "Time intervals are identical in all inertial frames, and light travels at speed c only relative to a stationary reference medium.",
          "The laws of physics are identical in all accelerating frames, and the speed of light increases when moving toward the source.",
        ],
        answerIndex: 0,
        hints: [
          "Special relativity applies specifically to **inertial** (non-accelerating) reference frames.",
          "Does the speed of light depend on source motion or observer motion?",
        ],
        explanation:
          "Einstein's two postulates state that (1) physical laws take the same form in all **inertial** reference frames, and (2) the speed of light in vacuum, {{c}}, is invariant for all inertial observers regardless of source or observer velocity. The postulates are about inertial frames, not accelerating ones.",
      },
      {
        id: "a2-rotational-relativity-m2-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Lorentz factor γ = 1/√(1 − v²/c²)",
        question:
          "A spacecraft moves past Earth at {{0.80c}}. What is its Lorentz factor {{γ}} (to 3 significant figures)?",
        options: ["0.60", "1.67", "1.25", "2.78"],
        answerIndex: 1,
        hints: [
          "Square {{v/c = 0.80}} first, then subtract from {{1}}.",
          "Take the square root and then the reciprocal: {{γ = 1 / sqrt(1 - 0.80^2)}}.",
        ],
        explanation:
          "{{γ = 1 / sqrt(1 - 0.64) = 1 / sqrt(0.36) = 1 / 0.60 = 5/3 ≈ 1.67}}. Forgetting the square root yields {{2.78}}, forgetting to invert gives {{0.60}}, and {{1.25}} corresponds to {{v = 0.60c}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Identify proper time Δt₀ vs dilated time Δt",
        question:
          "A beacon mounted on a spaceship flashes twice, {{4.0 s}} apart according to a clock on the ship. The ship passes a space station at {{0.60c}} ({{γ = 1.25}}). What time interval between the flashes is measured by observers on the space station?",
        options: ["3.2 s", "4.0 s", "5.0 s", "6.25 s"],
        answerIndex: 2,
        hints: [
          "Which observer sees both flashes happen at the **same spatial position**?",
          "The ship clock measures proper time {{Δt_0 = 4.0 s}}; multiply by {{γ}} for the station frame.",
        ],
        explanation:
          "Both flashes occur at the same point on the ship, so {{Δt_0 = 4.0 s}} is the proper time. Station observers measure a dilated interval {{Δt = γ Δt_0 = 1.25 * 4.0 = 5.0 s}}. Dividing by {{γ}} incorrectly yields {{3.2 s}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Length contraction acts only parallel to velocity",
        question:
          "A cube has proper side length {{1.00 m}} in its rest frame. It moves past a laboratory at {{0.80c}} ({{γ = 5/3}}) in a direction parallel to one of its edges. What is the volume of the cube measured in the laboratory frame?",
        options: ["0.22 m³", "0.36 m³", "1.00 m³", "0.60 m³"],
        answerIndex: 3,
        hints: [
          "Does length contraction change dimensions **perpendicular** to the direction of motion?",
          "Contract ONLY the edge parallel to the velocity: {{L = L_0 / γ}}.",
        ],
        explanation:
          "Only the side parallel to the velocity contracts: {{L = 1.00 / (5/3) = 0.60 m}}. The two transverse sides remain {{1.00 m}} each, so the measured volume is {{0.60 * 1.00 * 1.00 = 0.60 m^3}}. Contracting all three sides erroneously gives {{0.60^3 = 0.22 m^3}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "galilean-special-relativity",
        strategy: "Muon decay in Earth frame vs muon rest frame",
        question:
          "Muons created {{10 km}} above sea level travel downward at {{0.995c}} ({{γ ≈ 10}}) and reach Earth's surface in large numbers despite a proper mean lifetime of {{2.2 μs}}. How does an observer in the **muon's rest frame** explain their survival?",
        options: [
          "The muon's lifetime remains 2.2 μs, while the 10 km atmosphere contracts to about 1.0 km.",
          "The muon's lifetime dilates to about 22 μs, while the atmosphere remains 10 km thick.",
          "The muon's lifetime dilates to about 22 μs, and the atmosphere contracts to about 1.0 km.",
          "The muon's lifetime shortens to 0.22 μs, while the atmosphere expands to about 100 km.",
        ],
        answerIndex: 0,
        hints: [
          "In its **own rest frame**, is the muon's internal clock moving or at rest?",
          "What is moving in the muon's rest frame—the muon, or Earth's atmosphere?",
        ],
        explanation:
          "In the muon's rest frame, the muon is at rest so its mean lifetime is simply its proper lifetime {{2.2 μs}}, while the {{10 km}} atmosphere rushes past at {{0.995c}} and length-contracts to {{10 / 10 = 1.0 km}}. Applying both effects in the same frame double-counts relativity.",
      },
      {
        id: "a2-rotational-relativity-m2-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Proper distance vs proper travel time",
        question:
          "Two stars are mutually at rest at a proper separation of {{12.0 ly}}. A spacecraft travels directly from one star to the other at {{0.80c}} ({{γ = 5/3}}). How much time elapses on the spacecraft's onboard clock during the trip?",
        options: ["7.2 years", "9.0 years", "15.0 years", "25.0 years"],
        answerIndex: 1,
        hints: [
          "First find the journey duration measured in the stars' frame: {{Δt = L_0 / v}}.",
          "The spacecraft's clock is present at both departure and arrival, so it measures the **proper time** {{Δt_0 = Δt / γ}}.",
        ],
        explanation:
          "In the stars' rest frame, {{Δt = 12.0 ly / 0.80c = 15.0 years}}. The onboard clock measures proper time {{Δt_0 = Δt / γ = 15.0 / (5/3) = 9.0 years}}. Equivalently, in the ship frame the distance contracts to {{7.2 ly}}, taking {{7.2 / 0.80 = 9.0 years}}. Multiplying {{15.0}} by {{γ}} wrongly gives {{25.0 years}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Inverse relativistic velocity addition",
        question:
          "A rocket flies past a space station at {{0.60c}} and fires a probe forward at {{0.60c}} relative to the rocket. What is the speed of the probe relative to the space station?",
        options: ["0.60c", "0.75c", "0.88c", "1.20c"],
        answerIndex: 2,
        hints: [
          "Use the inverse velocity addition formula {{u = (u' + v) / (1 + u'v/c^2)}} because the probe's speed is given in the rocket's frame and you want it in the station's frame.",
          "Substitute {{u' = 0.60c}} and {{v = 0.60c}}.",
        ],
        explanation:
          "{{u = (0.60c + 0.60c) / (1 + 0.60 * 0.60) = 1.20c / 1.36 ≈ 0.882c ≈ 0.88c}}. Galilean addition wrongly yields {{1.20c}}, violating Einstein's cosmic speed limit.",
      },
      {
        id: "a2-rotational-relativity-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Head-on relativistic velocity addition",
        question:
          "In a laboratory frame {{S}}, particle P moves to the right at {{+0.80c}} and particle Q moves to the left at {{-0.80c}}. What is the speed of particle Q measured in the rest frame of particle P?",
        options: ["0.80c", "0.90c", "1.60c", "0.98c"],
        answerIndex: 3,
        hints: [
          "Let frame {{S'}} be particle P's rest frame ({{v = +0.80c}}), and set {{u = -0.80c}} for particle Q.",
          "Substitute carefully with signs into {{u' = (u - v) / (1 - uv/c^2)}}.",
        ],
        explanation:
          "With {{v = +0.80c}} and {{u = -0.80c}}: {{u' = (-0.80c - 0.80c) / (1 - (-0.80)(0.80)) = -1.60c / 1.64 ≈ -0.976c}}, so the speed is {{0.98c}}. Note that {{1.60c}} is merely the lab observer's closing rate, not the speed measured by particle P.",
      },
      {
        id: "a2-rotational-relativity-m2-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Lorentz time transformation & relativity of simultaneity",
        question:
          "Frame {{S'}} moves at {{v = 0.60c}} ({{γ = 1.25}}) along {{+x}} relative to frame {{S}}. Two firecrackers explode simultaneously in {{S}} ({{Δt = 0}}) at {{x_1 = 0}} and {{x_2 = +1000 m}}. Taking {{c = 3.00 * 10^8 m s^(-1)}}, what is the time interval {{Δt' = t'_2 - t'_1}} measured in {{S'}}?",
        options: ["−2.5 μs", "+2.5 μs", "−2.0 μs", "0 μs"],
        answerIndex: 0,
        hints: [
          "Use the Lorentz transformation for time intervals: {{Δt' = γ(Δt - vΔx/c^2)}}.",
          "Notice {{Δt = 0}}, {{Δx = +1000 m}}, and {{v/c^2 = 0.60 / c}}—keep track of the minus sign!",
        ],
        explanation:
          "With {{Δt = 0}}, {{Δt' = -γ v Δx / c^2 = -1.25 * 0.60 * 1000 / (3.00 * 10^8) = -2.50 * 10^(-6) s = -2.5 μs}}. The negative sign means firecracker 2 (further in {{+x}}) explodes **earlier** than firecracker 1 in {{S'}}. Omitting {{γ}} gives {{-2.0 μs}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Invariant spacetime interval",
        question:
          "Two events in inertial frame {{S}} have separations {{Δx = 600 m}} and {{cΔt = 1000 m}}. What is the value of the invariant spacetime interval {{(Δs)^2}} measured in any other inertial frame {{S'}}?",
        options: [
          "{{1.60 * 10^5 m^2}}",
          "{{6.40 * 10^5 m^2}}",
          "{{1.36 * 10^6 m^2}}",
          "{{4.00 * 10^5 m^2}}",
        ],
        answerIndex: 1,
        hints: [
          "The spacetime interval {{(Δs)^2 = (cΔt)^2 - (Δx)^2}} is identical in **every** inertial frame.",
          "Square each term **before** subtracting.",
        ],
        explanation:
          "{{(Δs)^2 = (cΔt)^2 - (Δx)^2 = 1000^2 - 600^2 = 1.00 * 10^6 - 3.60 * 10^5 = 6.40 * 10^5 m^2}}, which is invariant across all inertial frames. Adding the squares gives {{1.36 * 10^6 m^2}}, and subtracting before squaring gives {{1.60 * 10^5 m^2}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Minkowski axis tilt angle tan θ = v/c",
        question:
          "On a Minkowski spacetime diagram with horizontal axis {{x}} and vertical axis {{ct}}, what angle does the {{ct'}}-axis of a frame moving at {{v = 0.50c}} make with the vertical {{ct}}-axis?",
        options: ["30.0°", "45.0°", "26.6°", "63.4°"],
        answerIndex: 2,
        hints: [
          "The {{ct'}}-axis is the worldline {{x = vt = (v/c)(ct)}}.",
          "Use {{tan θ = v / c}}, not {{sin θ = v / c}}.",
        ],
        explanation:
          "The angle between the {{ct'}}-axis and the {{ct}}-axis satisfies {{tan θ = v/c = 0.50}}, giving {{θ = tan^(-1)(0.50) = 26.6°}}. Using {{sin^(-1)(0.50)}} yields the common distractor {{30.0°}}, while {{63.4°}} is the angle from the horizontal {{x}}-axis.",
      },
      {
        id: "a2-rotational-relativity-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Reading simultaneity on a Minkowski diagram",
        question:
          "On a Minkowski diagram for frame {{S}}, frame {{S'}} moves in the {{+x}} direction at speed {{v}}. Event P (at {{x = 1}}) and Event Q (at {{x = 3}}) lie on the same horizontal line (same {{ct}} in {{S}}). Which statement about P and Q in frame {{S'}} is correct?",
        options: [
          "Events P and Q are still simultaneous in frame {{S'}}.",
          "Event P occurs earlier than event Q in frame {{S'}}.",
          "Event P and event Q can be linked by a light ray.",
          "Event Q occurs earlier than event P in frame {{S'}}.",
        ],
        answerIndex: 3,
        hints: [
          "Draw lines parallel to the tilted {{x'}}-axis through P and through Q.",
          "Which line intersects the {{ct'}}-axis at a **smaller** (lower) value of {{ct'}}?",
        ],
        explanation:
          "Lines of simultaneity in {{S'}} are parallel to the {{x'}}-axis, which slopes upward at gradient {{+v/c}}. Tracing back parallel to {{x'}} from Q (larger {{x}}) hits the {{ct'}}-axis **lower** than from P, so {{t'_Q < t'_P}}: event Q occurs **earlier** than event P in {{S'}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Classification of spacetime intervals",
        question:
          "Two events in inertial frame {{S}} have separations {{Δx = 500 m}} and {{cΔt = 300 m}}. Which conclusion about these two events is physically valid?",
        options: [
          "They are spacelike separated; no causal signal can link them and a frame exists where they are simultaneous.",
          "They are timelike separated; a massive particle can travel between them and measure their proper time.",
          "They are lightlike separated; a photon emitted at the first event arrives exactly at the second event.",
          "They are spacelike separated; their time ordering is strictly identical in every inertial reference frame.",
        ],
        answerIndex: 0,
        hints: [
          "Compute the sign of {{(Δs)^2 = (cΔt)^2 - (Δx)^2}}.",
          "Can light travel {{500 m}} in the time it takes light to travel {{300 m}}?",
        ],
        explanation:
          "{{(Δs)^2 = 300^2 - 500^2 = -1.60 * 10^5 m^2 < 0}}, so the events are **spacelike** separated. Because {{|Δx| > c|Δt|}}, no signal at or below {{c}} can connect them causally, a frame moving at {{v = c(cΔt/Δx) = 0.60c}} sees them as simultaneous, and faster frames reverse their time order.",
      },
      {
        id: "a2-rotational-relativity-m2-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Inverting the Lorentz factor",
        question:
          "At what speed {{v}} relative to an observer is a moving rod measured to have exactly half its proper length?",
        options: ["0.500c", "0.866c", "0.707c", "0.750c"],
        answerIndex: 1,
        hints: [
          "Set {{L = L_0 / γ = (1/2)L_0}}, which tells you the required value of {{γ}}.",
          "Solve {{1 / sqrt(1 - v^2/c^2) = 2}} for {{v/c}}.",
        ],
        explanation:
          "For {{L = L_0 / 2}}, we need {{γ = 2}}, so {{1 - v^2/c^2 = 1/4}} ⇒ {{v^2/c^2 = 3/4}} ⇒ {{v = (sqrt(3)/2)c ≈ 0.866c}}. Forgetting the final square root gives {{0.750c}}, while assuming linearity gives {{0.500c}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Consistency of velocity addition with Postulate 2",
        question:
          "A spaceship moves away from Earth at {{0.80c}} and fires a laser pulse straight ahead. What speed do Earth observers measure for the laser pulse, and how does relativistic velocity addition confirm it?",
        options: [
          "1.80c, because Galilean addition adds the spaceship speed directly to c.",
          "0.98c, because the relativistic denominator compresses speeds close to c.",
          "0.80c, because the light beam is dragged along at the spaceship's speed.",
          "1.00c, because {{(c + 0.80c) / (1 + 0.80)}} simplifies identically to c.",
        ],
        answerIndex: 3,
        hints: [
          "Einstein's second postulate immediately fixes the vacuum speed of light in every inertial frame.",
          "Substitute {{u' = c}} and {{v = 0.80c}} into {{u = (u' + v)/(1 + u'v/c^2)}}.",
        ],
        explanation:
          "Substituting {{u' = c}} and {{v = 0.80c}} gives {{u = (c + 0.80c) / (1 + (c)(0.80c)/c^2) = 1.80c / 1.80 = 1.00c}}, confirming that relativistic velocity addition preserves the invariant speed of light {{c}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "galilean-special-relativity",
        strategy: "Galilean velocity addition vs Maxwell's equations",
        question:
          "Frame {{S'}} moves at {{+0.40c}} along the {{+x}}-axis relative to frame {{S}}. A light pulse travels at {{+c}} along {{+x}} in frame {{S}}. What speed does classical Galilean velocity addition predict in frame {{S'}}, and why does this cause a crisis?",
        options: [
          "{{1.40c}}, which exceeds the maximum speed allowed by Newton's second law",
          "{{1.00c}}, which contradicts the null result of the Michelson–Morley experiment",
          "{{0.60c}}, which contradicts the invariant speed of light from Maxwell's equations",
          "{{0.40c}}, which violates the Galilean invariance of linear acceleration",
        ],
        answerIndex: 2,
        hints: [
          "Apply the classical Galilean formula {{u' = u - v}} with {{u = c}} and {{v = 0.40c}}.",
          "Compare that classical prediction with what Maxwell's equations predict for light in vacuum.",
        ],
        explanation:
          "Galilean velocity addition gives {{u' = c - 0.40c = 0.60c ≠ c}}, clashing directly with Maxwell's equations and the Michelson–Morley null result, which show light travels at {{c}} in every inertial frame. Adding instead of subtracting wrongly produces {{1.40c}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "galilean-special-relativity",
        strategy: "Directional length contraction on a circular hoop",
        question:
          "A flat circular metal hoop of proper diameter {{2.00 m}} travels past a laboratory at {{0.60c}} ({{γ = 1.25}}) with its velocity lying in the plane of the hoop. What shape and dimensions do laboratory observers measure for the hoop?",
        options: [
          "An ellipse measuring {{1.60 m}} parallel to motion and {{2.00 m}} perpendicular to motion",
          "A smaller circle of uniform diameter {{1.60 m}} in every direction",
          "An ellipse measuring {{2.00 m}} parallel to motion and {{1.60 m}} perpendicular to motion",
          "An ellipse measuring {{2.50 m}} parallel to motion and {{2.00 m}} perpendicular to motion",
        ],
        answerIndex: 0,
        hints: [
          "Length contraction {{L = L_0 / γ}} acts ONLY along the direction of relative velocity.",
          "Keep the diameter perpendicular to the velocity unchanged at {{2.00 m}}.",
        ],
        explanation:
          "Only the diameter parallel to the velocity contracts: {{L = 2.00 / 1.25 = 1.60 m}}, while the perpendicular diameter remains {{2.00 m}}, making the hoop appear as an ellipse. Contracting all directions uniformly into a {{1.60 m}} circle ignores that transverse dimensions are unaffected.",
      },
      {
        id: "a2-rotational-relativity-m2-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Reading tilted coordinates on a Minkowski diagram",
        question:
          "On a Minkowski spacetime diagram displaying the orthogonal axes {{(x, ct)}} of frame {{S}} and the tilted axes {{(x', ct')}} of frame {{S'}}, how do you correctly read the coordinates {{x'}} and {{ct'}} of an event E?",
        options: [
          "Drop a vertical line to the {{x'}}-axis to read {{x'}}, and a horizontal line to the {{ct'}}-axis to read {{ct'}}.",
          "Drop a line perpendicular to the {{x'}}-axis to read {{x'}}, and perpendicular to the {{ct'}}-axis to read {{ct'}}.",
          "Draw a line parallel to the {{x'}}-axis to read {{x'}}, and parallel to the {{ct'}}-axis to read {{ct'}}.",
          "Draw a line parallel to the {{ct'}}-axis to read {{x'}}, and parallel to the {{x'}}-axis to read {{ct'}}.",
        ],
        answerIndex: 3,
        hints: [
          "Lines of constant {{x'}} run parallel to the {{x' = 0}} line, which is the {{ct'}}-axis.",
          "Lines of constant {{ct'}} (simultaneity in {{S'}}) run parallel to the {{t' = 0}} line, which is the {{x'}}-axis.",
        ],
        explanation:
          "Because lines of constant {{x'}} are parallel to the {{ct'}}-axis and lines of constant {{ct'}} are parallel to the {{x'}}-axis, you read {{x'}} by tracing parallel to {{ct'}} onto the {{x'}}-axis and read {{ct'}} by tracing parallel to {{x'}} onto the {{ct'}}-axis. Dropping vertical or horizontal lines erroneously mixes frame {{S}} coordinates into {{S'}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Lorentz time transformation ct' = γ(ct − (v/c)x)",
        question:
          "Frame {{S'}} moves at {{v = 0.80c}} ({{γ = 5/3}}) along the {{+x}}-axis relative to frame {{S}}, with origins coinciding at {{t = t' = 0}}. An event occurs at {{x = 300 m}} and {{ct = 420 m}} in frame {{S}}. What is its time coordinate {{ct'}} in frame {{S'}}?",
        options: ["180 m", "300 m", "700 m", "1100 m"],
        answerIndex: 1,
        hints: [
          "Use the symmetric form of the Lorentz time transformation: {{ct' = γ(ct - (v/c)x)}}.",
          "Substitute {{γ = 5/3}}, {{v/c = 0.80}}, {{ct = 420 m}}, and {{x = 300 m}}.",
        ],
        explanation:
          "{{ct' = γ(ct - (v/c)x) = (5/3)(420 - 0.80 * 300) = (5/3)(420 - 240) = (5/3)(180) = 300 m}}. Omitting {{γ}} gives {{180 m}}, ignoring the {{-(v/c)x}} term gives {{700 m}}, and reversing the sign to plus gives {{1100 m}}.",
      },
      {
        id: "a2-rotational-relativity-m2-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Inverse relativistic velocity addition with opposing signs",
        question:
          "A spacecraft travels away from a space station along {{+x}} at {{0.80c}} and launches a supply pod **backward** (toward the station) at {{0.50c}} relative to the spacecraft. What is the velocity of the pod measured by the space station?",
        options: ["+0.30c", "+0.21c", "+0.50c", "−0.50c"],
        answerIndex: 2,
        hints: [
          "Assign signs carefully: spacecraft velocity {{v = +0.80c}} and pod velocity in ship frame {{u' = -0.50c}}.",
          "Apply the inverse transformation {{u = (u' + v) / (1 + u'v/c^2)}}.",
        ],
        explanation:
          "With {{v = +0.80c}} and {{u' = -0.50c}}, {{u = (-0.50c + 0.80c) / (1 + (-0.50)(0.80)) = +0.30c / 0.60 = +0.50c}} (still moving away from the station). Classical subtraction wrongly gives {{+0.30c}}, while omitting the minus sign in the denominator yields {{+0.21c}}.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3: Mixed HL Synthesis (A.4 & A.5)
  // =========================================================================
  {
    id: "a2-rotational-relativity-m3",
    title: "Paper 1A · Mixed HL Synthesis (A.4 & A.5)",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-m3-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Strategic pivot selection in equilibrium",
        question:
          "A uniform plank of weight {{200 N}} and length {{4.0 m}} rests horizontally on two supports: support A at the left end ({{0 m}}) and support B at {{3.0 m}} from the left end. What is the upward normal force exerted by support B?",
        options: ["133 N", "67 N", "100 N", "150 N"],
        answerIndex: 0,
        hints: [
          "Choose support A as the pivot so its unknown normal force has zero lever arm.",
          "Balance the clockwise torque of the weight (at {{2.0 m}}) with the anticlockwise torque of support B (at {{3.0 m}}).",
        ],
        explanation:
          "Taking moments about support A: {{N_B * 3.0 = 200 * 2.0 = 400 N m}} ⇒ {{N_B = 133.3 N ≈ 133 N}}. Support A carries the remaining {{67 N}}, while {{100 N}} assumes the supports share the weight equally despite asymmetric placement.",
      },
      {
        id: "a2-rotational-relativity-m3-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Area under torque–time graph = ΔL",
        question:
          "A flywheel of moment of inertia {{2.0 kg m^2}} starts from rest. The net torque acting on it increases linearly from {{0 N m}} at {{t = 0}} to {{12 N m}} at {{t = 4.0 s}}. What is the flywheel's angular velocity at {{t = 4.0 s}}?",
        options: ["6.0 rad s⁻¹", "12 rad s⁻¹", "24 rad s⁻¹", "48 rad s⁻¹"],
        answerIndex: 1,
        hints: [
          "Angular impulse {{ΔL}} equals the **area** under the torque–time graph.",
          "Find the triangular area {{(1/2) * base * height}}, then divide by {{I}}.",
        ],
        explanation:
          "The area under the triangular {{τ}}-{{t}} graph is {{ΔL = (1/2)(4.0)(12) = 24 N m s}}. Since {{ΔL = Iω}}, {{ω = 24 / 2.0 = 12 rad s^(-1)}}. Treating the torque as constant at {{12 N m}} doubles the answer to {{24 rad s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Energy conservation for a rolling hoop",
        question:
          "A thin hollow hoop ({{I = mR^2}}) rolls without slipping from rest down an incline of vertical height {{5.0 m}}. Taking {{g = 9.8 m s^(-2)}}, what is its linear speed at the bottom?",
        options: ["5.0 m s⁻¹", "8.1 m s⁻¹", "7.0 m s⁻¹", "9.9 m s⁻¹"],
        answerIndex: 2,
        hints: [
          "Write total energy conservation: {{mgh = (1/2)mv^2 + (1/2)Iω^2}} with {{ω = v/R}}.",
          "For a hoop ({{I = mR^2}}), both kinetic energy terms equal {{(1/2)mv^2}}.",
        ],
        explanation:
          "Substituting {{I = mR^2}} and {{ω = v/R}} gives {{mgh = (1/2)mv^2 + (1/2)mv^2 = mv^2}}, so {{v = sqrt(gh) = sqrt(9.8 * 5.0) = sqrt(49) = 7.0 m s^(-1)}}. Ignoring rotation yields {{sqrt(2gh) = 9.9 m s^(-1)}}, while using a solid cylinder's inertia yields {{8.1 m s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Orthogonal tangential and centripetal acceleration",
        question:
          "A disc of radius {{0.25 m}} rotates with instantaneous angular velocity {{4.0 rad s^(-1)}} and angular acceleration {{8.0 rad s^(-2)}}. What is the magnitude of the **total** linear acceleration of a point on its rim?",
        options: ["2.0 m s⁻²", "4.0 m s⁻²", "6.0 m s⁻²", "4.5 m s⁻²"],
        answerIndex: 3,
        hints: [
          "Compute both components: tangential {{a_t = rα}} and centripetal {{a_c = rω^2}}.",
          "Because {{a_t}} and {{a_c}} are perpendicular, combine them with Pythagoras' theorem.",
        ],
        explanation:
          "{{a_t = rα = 0.25 * 8.0 = 2.0 m s^(-2)}} and {{a_c = rω^2 = 0.25 * 4.0^2 = 4.0 m s^(-2)}}. Since these vectors are perpendicular, {{a = sqrt(2.0^2 + 4.0^2) = sqrt(20) ≈ 4.5 m s^(-2)}}. Adding them directly wrongly gives {{6.0 m s^(-2)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "galilean-special-relativity",
        strategy: "Galilean invariance",
        question:
          "Under a Galilean transformation between two inertial frames moving at constant relative velocity {{v}}, which quantity measured for a moving particle is **invariant** (identical in both frames)?",
        options: [
          "The acceleration of the particle",
          "The velocity of the particle",
          "The kinetic energy of the particle",
          "The linear momentum of the particle",
        ],
        answerIndex: 0,
        hints: [
          "Differentiate the Galilean velocity transformation {{u' = u - v}} with respect to time.",
          "Does shifting {{u}} by a constant {{v}} change {{p = mv}} or {{E_k = (1/2)mv^2}}?",
        ],
        explanation:
          "Because {{v}} is constant between inertial frames and {{t' = t}}, differentiating {{u' = u - v}} gives {{a' = a}}: **acceleration** (and hence net force {{F = ma}}) is Galilean-invariant. Velocity, momentum, and kinetic energy all depend on the observer's frame.",
      },
      {
        id: "a2-rotational-relativity-m3-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Time dilation of radioactive half-life",
        question:
          "A beam of {{1600}} unstable particles with proper half-life {{1.5 μs}} travels through a laboratory at a speed where {{γ = 4.0}}. How many particles remain undecayed after {{12.0 μs}} as measured by laboratory clocks?",
        options: ["6", "400", "800", "100"],
        answerIndex: 1,
        hints: [
          "First find the dilated half-life measured in the laboratory frame: {{T_(1/2) = γ T_(1/2,0)}}.",
          "Count how many **dilated** half-lives fit into {{12.0 μs}}.",
        ],
        explanation:
          "The dilated half-life in the lab is {{T_(1/2) = 4.0 * 1.5 = 6.0 μs}}. Therefore {{12.0 μs}} equals exactly {{2}} dilated half-lives, leaving {{1600 * (1/2)^2 = 400}} particles. Forgetting time dilation gives {{8}} half-lives (only {{6}} particles).",
      },
      {
        id: "a2-rotational-relativity-m3-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Velocity from worldline gradient on a Minkowski diagram",
        question:
          "On a Minkowski spacetime diagram (horizontal axis {{x}}, vertical axis {{ct}}), a particle's straight worldline passes through {{(0, 0)}} and {{(x = 3.0 m, ct = 5.0 m)}}. What is the particle's velocity?",
        options: ["0.36c", "0.80c", "0.60c", "1.67c"],
        answerIndex: 2,
        hints: [
          "Remember that {{ct}} is on the **vertical** axis, so gradient {{Δ(ct)/Δx = c/v}}, not {{v/c}}!",
          "Calculate {{v/c = Δx / (cΔt)}}.",
        ],
        explanation:
          "Since {{x = vt = (v/c)(ct)}}, {{v/c = Δx / (cΔt) = 3.0 / 5.0 = 0.60}}, so {{v = 0.60c}}. Taking the ordinary slope {{Δy/Δx = 5.0/3.0}} yields the unphysical speed {{1.67c}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Lorentz coordinate transformation for x'",
        question:
          "Frame {{S'}} moves at {{v = 0.80c}} ({{γ = 5/3}}) in the {{+x}} direction relative to frame {{S}}, with origins coinciding at {{t = t' = 0}}. An event occurs at {{x = 180 m}} and {{ct = 150 m}} in {{S}}. What is its spatial coordinate {{x'}} in {{S'}}?",
        options: ["36 m", "60 m", "500 m", "100 m"],
        answerIndex: 3,
        hints: [
          "Rewrite {{x' = γ(x - vt)}} cleanly as {{x' = γ(x - (v/c)(ct))}}.",
          "Substitute {{γ = 5/3}}, {{v/c = 0.80}}, {{x = 180 m}}, and {{ct = 150 m}}.",
        ],
        explanation:
          "{{x' = γ(x - (v/c)(ct)) = (5/3)(180 - 0.80 * 150) = (5/3)(180 - 120) = (5/3)(60) = 100 m}}. Omitting {{γ}} gives the Galilean value {{60 m}}, dividing by {{γ}} gives {{36 m}}, and using a plus sign instead of minus gives {{500 m}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Unwinding cylinder τ = Iα and a = Rα",
        question:
          "A light string is wound around a uniform solid cylinder ({{I = (1/2)mR^2}}) of mass {{2.0 kg}} and radius {{0.20 m}} mounted on a fixed frictionless central axle. The string is pulled with a constant tension of {{10 N}} without slipping. What is the linear acceleration of the string?",
        options: ["10 m s⁻²", "5.0 m s⁻²", "2.5 m s⁻²", "50 m s⁻²"],
        answerIndex: 0,
        hints: [
          "The string tension provides torque {{τ = T R = I α}}.",
          "Use {{a = R α}} (or eliminate {{R}} directly from {{T R = (1/2)mR^2 (a/R)}}).",
        ],
        explanation:
          "From {{τ = Iα}}, {{T R = (1/2)mR^2 (a/R)}}, so {{a = 2T / m = 2(10) / 2.0 = 10 m s^(-2)}} (explicitly {{I = 0.04 kg m^2}}, {{τ = 2.0 N m}}, {{α = 50 rad s^(-2)}}, {{a = Rα = 10 m s^(-2)}}). Stopping at {{α}} gives {{50}}, while using {{I = mR^2}} gives {{5.0 m s^(-2)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Scaling of I, ω, and E_k during stellar collapse",
        question:
          "A spinning star collapses radially to one-third of its original radius with no mass loss and zero external torque. By what factor does its rotational kinetic energy change?",
        options: [
          "Increases by a factor of 3",
          "Increases by a factor of 9",
          "Increases by a factor of 27",
          "Increases by a factor of 81",
        ],
        answerIndex: 1,
        hints: [
          "Since {{I ∝ mR^2}}, how does {{I}} scale when {{R}} becomes {{R/3}}?",
          "With angular momentum {{L}} constant, use {{E_k = L^2 / (2I)}}.",
        ],
        explanation:
          "Reducing {{R}} by a factor of {{3}} reduces {{I ∝ R^2}} by a factor of {{3^2 = 9}}. Because {{L}} is conserved, {{E_k = L^2 / (2I)}} increases by a factor of **9** (drawn from gravitational potential energy). Confusing {{E_k ∝ ω^2}} at fixed {{I}} gives the distractor {{81}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Inverse Lorentz transformation from proper time",
        question:
          "A spaceship passes Earth at {{v = 0.80c}} ({{γ = 5/3}}). Two lights flash at the **same spot** inside the spaceship, {{3.0 μs}} apart on the ship's clock. Taking {{c = 3.00 * 10^8 m s^(-1)}}, what is the spatial distance {{Δx}} between these two flashes in Earth's frame?",
        options: ["432 m", "720 m", "1200 m", "1500 m"],
        answerIndex: 2,
        hints: [
          "In the ship's frame {{S'}}, {{Δx' = 0}} and {{Δt' = 3.0 μs}}.",
          "Apply the inverse Lorentz transformation {{Δx = γ(Δx' + v Δt')}}, or find Earth's dilated time {{Δt = γ Δt'}} and compute {{v Δt}}.",
        ],
        explanation:
          "Using {{Δx = γ(0 + v Δt') = (5/3)(0.80 * 3.00 * 10^8 * 3.0 * 10^(-6)) = (5/3)(720 m) = 1200 m}}. Omitting {{γ}} gives {{720 m}}, while multiplying {{c}} instead of {{v}} by {{Δt = 5.0 μs}} gives {{1500 m}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Time-independent rotational SUVAT",
        question:
          "A turbine rotor decelerates uniformly from {{30 rad s^(-1)}} to {{10 rad s^(-1)}} while rotating through {{40 rad}}. What is its angular acceleration?",
        options: ["−0.50 rad s⁻²", "−20 rad s⁻²", "+10 rad s⁻²", "−10 rad s⁻²"],
        answerIndex: 3,
        hints: [
          "Since time {{t}} is unknown, pick the time-independent equation {{ω_f^2 = ω_i^2 + 2αΔθ}}.",
          "Check the sign: the rotor is **slowing down**, so {{α}} must be negative.",
        ],
        explanation:
          "From {{ω_f^2 = ω_i^2 + 2αΔθ}}: {{10^2 = 30^2 + 2α(40)}} ⇒ {{100 - 900 = 80α}} ⇒ {{α = -800 / 80 = -10 rad s^(-2)}}. Omitting the factor of {{2}} gives {{-20 rad s^(-2)}}, while dividing {{Δω}} by {{Δθ}} gives {{-0.50 rad s^(-2)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Twin paradox round-trip proper time",
        question:
          "Two identical clocks A and B are synchronised on Earth. Clock B flies at {{0.60c}} ({{γ = 1.25}}) to a beacon at Earth proper distance {{3.0 ly}} and immediately returns to Earth at {{0.60c}}. Upon return, how does the elapsed time on clock B compare with clock A?",
        options: [
          "0 years difference (the symmetry cancels out)",
          "2.0 years less than clock A",
          "1.0 year less than clock A",
          "2.5 years less than clock A",
        ],
        answerIndex: 1,
        hints: [
          "Find the total round-trip time measured by Earth clock A: {{Δt_A = (2 * 3.0 ly) / 0.60c}}.",
          "Clock B switches inertial frames at the turnaround and records proper time {{Δt_B = Δt_A / γ}} along each leg.",
        ],
        explanation:
          "Earth's total round-trip time is {{Δt_A = 6.0 / 0.60 = 10.0 years}}. Along both inertial legs, clock B records proper time {{Δt_B = 10.0 / 1.25 = 8.0 years}}. Thus clock B reads **2.0 years less** than clock A ({{1.0 year}} is only half the trip, and turnaround breaks symmetry).",
      },
      {
        id: "a2-rotational-relativity-m3-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Identify",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Length contraction geometry on a Minkowski diagram",
        question:
          "On a Minkowski diagram for Earth's frame {{S}}, a spaceship {{S'}} moves at velocity {{+v}}. A metre rule lies at rest along Earth's {{x}}-axis between {{x = 0}} and {{x = L_0}}. Which segment on the diagram represents the length of this rule as measured by observers in {{S'}}?",
        options: [
          "The segment cut along the horizontal {{x}}-axis between the rule's two vertical worldlines.",
          "The segment cut along the tilted {{ct'}}-axis between the rule's two vertical worldlines.",
          "The segment cut along the tilted {{x'}}-axis between the rule's two vertical worldlines.",
          "The segment cut along the 45° light-cone line between the rule's two vertical worldlines.",
        ],
        answerIndex: 2,
        hints: [
          "To measure the length of a moving object, an observer must record the positions of both ends **simultaneously** in their own frame.",
          "Which line on the Minkowski diagram represents {{t' = 0}} (simultaneity in {{S'}})?",
        ],
        explanation:
          "Observers in {{S'}} measure the rule's length by locating its two ends simultaneously in {{S'}}—that is, along the {{x'}}-axis ({{t' = 0}}), where the two vertical worldlines ({{x = 0}} and {{x = L_0}}) intersect the tilted {{x'}}-axis. The horizontal {{x}}-axis gives the proper length {{L_0}} in {{S}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Rolling uphill using total kinetic energy",
        question:
          "A uniform solid sphere ({{I = (2/5)mR^2}}) rolls without slipping up a ramp with an initial centre-of-mass speed of {{5.0 m s^(-1)}}. Taking {{g = 10 m s^(-2)}}, what maximum vertical height {{h}} does its centre of mass reach?",
        options: ["0.50 m", "1.25 m", "2.50 m", "1.75 m"],
        answerIndex: 3,
        hints: [
          "BOTH translational and rotational kinetic energy convert into gravitational potential energy {{mgh}}.",
          "Write {{(1/2)mv^2 + (1/2)((2/5)mR^2)(v/R)^2 = mgh}} and solve for {{h}}.",
        ],
        explanation:
          "Total initial kinetic energy is {{(1/2)mv^2 (1 + 2/5) = (7/10)mv^2}}. Equating to {{mgh}} gives {{h = 0.7 v^2 / g = 0.7 * 25 / 10 = 1.75 m}}. Omitting rotational kinetic energy underestimates the height at {{1.25 m}}, while using a hoop ({{c = 1}}) overestimates it at {{2.50 m}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Equal tangential speed v = rω for meshing gears",
        question:
          "Two meshing gears of radii {{r_A = 0.060 m}} and {{r_B = 0.180 m}} rotate without slipping at their teeth. If the smaller gear A spins at {{24 rad s^(-1)}}, what is the angular speed of the larger gear B?",
        options: ["8.0 rad s⁻¹", "72 rad s⁻¹", "24 rad s⁻¹", "2.7 rad s⁻¹"],
        answerIndex: 0,
        hints: [
          "Where the gear teeth mesh without slipping, both rims must share the same **tangential speed** {{v = rω}}.",
          "Set {{r_A ω_A = r_B ω_B}} and solve for {{ω_B}}.",
        ],
        explanation:
          "Equal tangential speed gives {{r_A ω_A = r_B ω_B}}, so {{ω_B = (0.060 / 0.180) * 24 = 8.0 rad s^(-1)}}. Inverting the radius ratio gives {{72 rad s^(-1)}}, while assuming meshing gears share the same angular velocity wrongly gives {{24 rad s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Inverting length contraction L = L₀ / γ",
        question:
          "A high-speed train of proper length {{250 m}} passes a station platform of proper length {{200 m}}. At what speed {{v}} must the train travel so that station observers measure the train to have the exact same length as the platform?",
        options: ["0.20c", "0.36c", "0.60c", "0.80c"],
        answerIndex: 2,
        hints: [
          "Find the required Lorentz factor from {{L = L_0 / γ}}: {{γ = 250 / 200}}.",
          "Solve {{1 / sqrt(1 - v^2/c^2) = 1.25}} for {{v/c}}.",
        ],
        explanation:
          "Setting {{200 = 250 / γ}} gives {{γ = 1.25 = 5/4}}, so {{1 - v^2/c^2 = 16/25}} ⇒ {{v^2/c^2 = 9/25}} ⇒ {{v = 0.60c}}. Forgetting the final square root gives {{0.36c}}, while assuming the length ratio {{200/250}} directly equals {{v/c}} yields {{0.80c}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Rolling cylinder vs frictionless sliding block",
        question:
          "A uniform solid cylinder ({{I = (1/2)mR^2}}) and an identical-mass smooth ice block are released from rest at the top of two ramps of equal vertical height {{h}}. The cylinder rolls without slipping while the ice block slides without friction. How does the cylinder's bottom speed {{v_(cyl)}} compare with the ice block's bottom speed {{v_(ice)}}?",
        options: [
          "{{v_(cyl) = (2/3) v_(ice)}}",
          "{{v_(cyl) = sqrt(2/3) v_(ice)}}",
          "{{v_(cyl) = sqrt(1/2) v_(ice)}}",
          "{{v_(cyl) = v_(ice)}}",
        ],
        answerIndex: 1,
        hints: [
          "For the sliding block, {{mgh = (1/2)mv_(ice)^2}}; for the rolling cylinder, {{mgh = (1/2)mv_(cyl)^2 (1 + 1/2)}}.",
          "Take the ratio {{v_(cyl) / v_(ice)}} carefully—remember {{v}} is squared in kinetic energy!",
        ],
        explanation:
          "Equating total kinetic energy to {{mgh}} gives {{v_(ice) = sqrt(2gh)}} and {{v_(cyl) = sqrt(2gh / (3/2)) = sqrt(2/3) v_(ice)}}. Forgetting the square root yields {{(2/3) v_(ice)}}, while using a thin hoop's moment of inertia ({{c = 1}}) yields {{sqrt(1/2) v_(ice)}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Invariance of a lightlike spacetime interval",
        question:
          "Two events A and B are connected by a laser pulse in vacuum, occurring at {{(x_A = 100 m, ct_A = 200 m)}} and {{(x_B = 700 m, ct_B = 800 m)}} in inertial frame {{S}}. In another inertial frame {{S'}} moving at {{0.80c}} along {{+x}}, what is the value of {{(cΔt')^2 - (Δx')^2}}?",
        options: [
          "{{0 m^2}}",
          "{{3.60 * 10^5 m^2}}",
          "{{7.20 * 10^5 m^2}}",
          "{{-3.60 * 10^5 m^2}}",
        ],
        answerIndex: 0,
        hints: [
          "Compute {{Δx = x_B - x_A}} and {{cΔt = ct_B - ct_A}} in frame {{S}}.",
          "Remember that {{(Δs)^2 = (cΔt)^2 - (Δx)^2}} is strictly invariant across all inertial frames.",
        ],
        explanation:
          "In frame {{S}}, {{Δx = 600 m}} and {{cΔt = 600 m}}, giving a lightlike interval {{(Δs)^2 = 600^2 - 600^2 = 0 m^2}}. Because {{(Δs)^2}} is identical in every inertial frame, {{(cΔt')^2 - (Δx')^2 = 0 m^2}} in {{S'}} too. Adding the squares erroneously yields {{7.20 * 10^5 m^2}}.",
      },
      {
        id: "a2-rotational-relativity-m3-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Rotational work-energy theorem ΔE_k = ½I(ω_f² − ω_i²)",
        question:
          "A solid flywheel of moment of inertia {{6.0 kg m^2}} spins at {{10 rad s^(-1)}}. How much net rotational work must a motor do on the flywheel to double its angular speed to {{20 rad s^(-1)}}?",
        options: ["300 J", "600 J", "1200 J", "900 J"],
        answerIndex: 3,
        hints: [
          "By the work–energy theorem, net work equals the **change** in rotational kinetic energy: {{W = E_(kf) - E_(ki)}}.",
          "Evaluate {{(1/2)I(ω_f^2 - ω_i^2)}}—do NOT square the difference {{(ω_f - ω_i)^2}}!",
        ],
        explanation:
          "{{W = (1/2)I(ω_f^2 - ω_i^2) = 0.5 * 6.0 * (20^2 - 10^2) = 3.0 * (400 - 100) = 900 J}}. Computing {{(1/2)I(Δω)^2}} traps students into {{300 J}}, while stopping at the final kinetic energy {{(1/2)Iω_f^2}} gives {{1200 J}}.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4: MCQ Paper 4 — Rigid Body Mechanics (A.4)
  // =========================================================================
  {
    id: "a2-rotational-relativity-m4",
    title: "MCQ Paper 4",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-m4-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Convert degrees to radians in s = rθ",
        question:
          "A wind turbine blade of length {{40 m}} rotates steadily through an angle of {{90°}}. What arc distance does the outer tip of the blade travel?",
        options: ["{{10π m}}", "{{40π m}}", "{{20π m}}", "{{80π m}}"],
        answerIndex: 2,
        hints: [
          "Convert {{90°}} into radians using {{360° = 2π rad}}.",
          "Substitute into {{s = rθ}} with {{r = 40 m}}.",
        ],
        explanation:
          "Since {{90° = π/2 rad}}, the tip travels {{s = rθ = 40 * (π/2) = 20π m}}. Using {{π}} (a half-turn) gives {{40π m}}, while using {{2π}} (a full revolution) gives {{80π m}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Torque with obtuse angle τ = Fr sin θ",
        question:
          "A door of width {{0.80 m}} is pushed at its outer edge with a force of {{30 N}} at an angle of {{150°}} to the position vector directed from the hinges to the handle. What is the magnitude of the torque about the hinges?",
        options: ["12 N m", "21 N m", "24 N m", "6.0 N m"],
        answerIndex: 0,
        hints: [
          "Evaluate {{sin(150°)}}—note that {{sin(180° - α) = sin α}}.",
          "Substitute into {{τ = F r sin θ}}.",
        ],
        explanation:
          "Because {{sin(150°) = sin(30°) = 0.50}}, the torque magnitude is {{τ = 30 * 0.80 * 0.50 = 12 N m}}. Using {{|cos(150°)| = 0.866}} computes the non-turning radial component ({{21 N m}}), while omitting the angle factor gives {{24 N m}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Predict",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Quadratic scaling of I = mr²",
        question:
          "A small clay ball of mass {{m}} is fixed to a light rod at distance {{r}} from a perpendicular rotation axis. If the ball is moved to distance {{2r}} from the same axis with mass unchanged, how does its moment of inertia change?",
        options: [
          "It stays unchanged because the mass {{m}} is unaltered",
          "It increases by a factor of 2",
          "It decreases by a factor of 4",
          "It increases by a factor of 4",
        ],
        answerIndex: 3,
        hints: [
          "Look at the exponent on {{r}} in {{I = m r^2}}.",
          "Replace {{r}} by {{2r}} and square the factor of {{2}}.",
        ],
        explanation:
          "For a point mass, {{I = m r^2}}, so replacing {{r}} with {{2r}} yields {{m(2r)^2 = 4mr^2}}, increasing moment of inertia by a factor of **4**. Assuming {{I}} scales linearly with distance gives the common distractor of a factor of 2.",
      },
      {
        id: "a2-rotational-relativity-m4-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Angular speed ω = 2πf from revolution count",
        question:
          "A laboratory centrifuge completes {{15}} full revolutions in {{0.50 s}}. What is its steady angular speed {{ω}}?",
        options: [
          "{{30π rad s^(-1)}}",
          "{{60π rad s^(-1)}}",
          "{{15π rad s^(-1)}}",
          "{{7.5π rad s^(-1)}}",
        ],
        answerIndex: 1,
        hints: [
          "First compute frequency in revolutions per second: {{f = N / t}}.",
          "Multiply {{f}} by {{2π}} to get {{ω}} in rad s⁻¹.",
        ],
        explanation:
          "The frequency is {{f = 15 / 0.50 = 30 Hz}}, so {{ω = 2πf = 60π rad s^(-1)}}. Forgetting the factor of {{2}} in {{2π}} gives {{30π rad s^(-1)}}, while multiplying {{15}} by {{0.50}} instead of dividing gives {{15π rad s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Rotational SUVAT Δθ = ½(ω_i + ω_f)t",
        question:
          "A grinding wheel decelerates uniformly from {{24 rad s^(-1)}} to {{6.0 rad s^(-1)}} while turning through {{75 rad}}. How long does this deceleration take?",
        options: ["5.0 s", "2.5 s", "8.3 s", "12.5 s"],
        answerIndex: 0,
        hints: [
          "Use {{Δθ = (1/2)(ω_i + ω_f)t}} since {{α}} is not given.",
          "Compute the average angular velocity {{(24 + 6.0)/2 = 15 rad s^(-1)}} first.",
        ],
        explanation:
          "From {{Δθ = (1/2)(ω_i + ω_f)t}}, {{75 = 15 t}} ⇒ {{t = 5.0 s}}. Forgetting the factor of {{1/2}} gives {{2.5 s}}, while subtracting instead of adding the two speeds gives {{75 / 9 = 8.3 s}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Complete static equilibrium Στ = 0 and ΣF_x = 0",
        question:
          "A uniform horizontal sign beam of weight {{100 N}} and length {{2.0 m}} is hinged to a vertical wall at its left end. A light cable attached to its right end pulls upward at {{30°}} above the beam to hold it level. What is the **horizontal** component of the reaction force exerted by the hinge on the beam?",
        options: ["0 N", "50 N", "87 N", "100 N"],
        answerIndex: 2,
        hints: [
          "First take moments about the wall hinge to find the cable tension {{T}}.",
          "Apply horizontal equilibrium {{ΣF_x = 0}}: the hinge horizontal reaction balances {{T cos(30°)}}.",
        ],
        explanation:
          "Moments about the hinge give {{T * 2.0 * sin(30°) = 100 * 1.0}}, so {{T = 100 N}}. By horizontal equilibrium, {{H = T cos(30°) = 100 * 0.866 ≈ 87 N}}. Selecting {{50 N}} gives the vertical component {{T sin(30°)}}, while {{0 N}} wrongly assumes a hinge supplies no horizontal force.",
      },
      {
        id: "a2-rotational-relativity-m4-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "torque-rotational-kinematics",
        strategy: "Translational vs rotational equilibrium",
        question:
          "Which situation describes a rigid body that is in **translational** equilibrium but **not** in rotational equilibrium?",
        options: [
          "A uniform wooden crate resting motionless on a flat floor",
          "A steering wheel acted on by a pure couple of two equal, opposite tangential forces",
          "A bicycle wheel spinning at constant angular velocity on a stationary stand",
          "An apple falling vertically under gravity alone without spinning",
        ],
        answerIndex: 1,
        hints: [
          "Translational equilibrium requires {{ΣF = 0}}, while failure of rotational equilibrium requires {{Στ != 0}}.",
          "Which arrangement produces zero net force yet accelerates rotationally?",
        ],
        explanation:
          "A pure couple exerts two equal, opposite forces ({{ΣF = 0}}, translational equilibrium) along separated parallel lines, producing a non-zero net torque {{τ = Fd}} (not in rotational equilibrium). A wheel spinning at **constant** angular velocity has both {{ΣF = 0}} and {{Στ = 0}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Superposition of moments of inertia",
        question:
          "A uniform thin rod of mass {{3.0 kg}} and length {{2.0 m}} ({{I_(rod) = (1/12)ML^2}} about its centre) has a {{1.0 kg}} point mass fixed at each end. What is the total moment of inertia about a perpendicular axis through the centre of the rod?",
        options: ["1.0 kg m²", "2.0 kg m²", "9.0 kg m²", "3.0 kg m²"],
        answerIndex: 3,
        hints: [
          "Moments of inertia about the **same** axis add directly: {{I_(total) = I_(rod) + I_1 + I_2}}.",
          "Each end mass sits at distance {{r = L/2 = 1.0 m}} from the centre, not {{2.0 m}}.",
        ],
        explanation:
          "{{I_(rod) = (1/12)(3.0)(2.0^2) = 1.0 kg m^2}}, and each end mass contributes {{1.0 * 1.0^2 = 1.0 kg m^2}}, giving {{I_(total) = 1.0 + 1.0 + 1.0 = 3.0 kg m^2}}. Using the full length {{2.0 m}} instead of {{1.0 m}} for each end mass produces the distractor {{9.0 kg m^2}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Stopping time via angular impulse ΔL = τΔt",
        question:
          "A potter's wheel of moment of inertia {{0.60 kg m^2}} rotates at {{10 rad s^(-1)}}. A steady tangential friction force of {{1.5 N}} is applied at its rim of radius {{0.40 m}} to bring it to rest. How long does the wheel take to stop?",
        options: ["4.0 s", "6.0 s", "10 s", "25 s"],
        answerIndex: 2,
        hints: [
          "First find the braking torque {{τ = F r}} and initial angular momentum {{L = Iω}}.",
          "Use {{Δt = L / τ}} (or find {{α = -τ/I}} then {{t = ω_i / |α|}}).",
        ],
        explanation:
          "Initial angular momentum is {{L = 0.60 * 10 = 6.0 N m s}} and braking torque is {{τ = 1.5 * 0.40 = 0.60 N m}}, so {{t = L / τ = 6.0 / 0.60 = 10 s}}. Dividing {{L}} directly by {{F = 1.5 N}} without multiplying by radius {{r}} yields the trap {{4.0 s}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Conservation of angular momentum as mass moves inward",
        question:
          "A turntable of moment of inertia {{180 kg m^2}} and radius {{2.0 m}} spins freely at {{1.2 rad s^(-1)}} with a {{45 kg}} student standing on its outer rim. The student walks straight to the exact centre ({{r = 0}}). Neglecting axle friction, what is the new angular speed of the turntable?",
        options: ["2.4 rad s⁻¹", "0.60 rad s⁻¹", "1.8 rad s⁻¹", "1.2 rad s⁻¹"],
        answerIndex: 0,
        hints: [
          "Include the student's initial point-mass inertia {{m r^2}} in {{I_1}}, whereas at the centre their inertia drops to zero.",
          "Apply {{I_1 ω_1 = I_2 ω_2}}.",
        ],
        explanation:
          "Initially {{I_1 = 180 + 45 * 2.0^2 = 360 kg m^2}}, and finally {{I_2 = 180 kg m^2}}. Conservation of angular momentum gives {{ω_2 = (360 / 180) * 1.2 = 2.4 rad s^(-1)}}. Forgetting to square the radius gives {{I_1 = 270 kg m^2}} and {{1.8 rad s^(-1)}}, while inverting the ratio gives {{0.60 rad s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Mass and radius cancellation in rolling without slipping",
        question:
          "Cylinder A is a uniform solid steel cylinder of mass {{8.0 kg}} and radius {{0.20 m}}. Cylinder B is a uniform solid wooden cylinder of mass {{1.0 kg}} and radius {{0.05 m}}. Both are released from rest together at the top of the same incline and roll without slipping. Ignoring air resistance, which reaches the bottom first?",
        options: [
          "Cylinder A, because its larger mass provides a greater downhill gravitational force",
          "Both arrive together, because downhill acceleration depends only on the shape factor {{I/(mR^2)}}",
          "Cylinder B, because its smaller mass and radius produce a much smaller moment of inertia",
          "Cylinder A, because its larger radius provides a greater lever arm for static friction",
        ],
        answerIndex: 1,
        hints: [
          "Inspect the rolling speed formula {{v = sqrt(2gh / (1 + c))}} where {{c = I/(mR^2)}}.",
          "Do {{m}} or {{R}} survive once you substitute {{I = (1/2)mR^2}}?",
        ],
        explanation:
          "For every uniform solid cylinder, {{c = I/(mR^2) = 1/2}}, so both {{m}} and {{R}} cancel completely in {{v = sqrt(2gh / (1 + c))}} and {{a = (2/3)g sin θ}}: both cylinders tie identically. Thinking heavier or wider cylinders roll faster ignores that rotational inertia scales with {{mR^2}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Linking rotational KE and angular momentum E_k = L²/(2I)",
        question:
          "A spinning flywheel with moment of inertia {{4.0 kg m^2}} stores {{18 J}} of rotational kinetic energy. What is the magnitude of its angular momentum {{L}}?",
        options: ["4.5 kg m² s⁻¹", "6.0 kg m² s⁻¹", "36 kg m² s⁻¹", "12 kg m² s⁻¹"],
        answerIndex: 3,
        hints: [
          "Rearrange {{E_k = L^2 / (2I)}} for {{L}} (or find {{ω}} from {{E_k = (1/2)Iω^2}} first, then {{L = Iω}}).",
          "Evaluate {{L = sqrt(2 I E_k)}}.",
        ],
        explanation:
          "From {{E_k = L^2 / (2I)}}, {{L = sqrt(2 * 4.0 * 18) = sqrt(144) = 12 kg m^2 s^(-1)}} (equivalently {{ω = 3.0 rad s^(-1)}}, so {{L = 4.0 * 3.0 = 12}}). Computing {{E_k / I}} gives {{4.5}}, while omitting {{I}} under the square root gives {{6.0}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Multi-stage signed angular impulse",
        question:
          "A flywheel initially spinning at {{4.0 rad s^(-1)}} with moment of inertia {{5.0 kg m^2}} experiences a constant forward torque of {{+10 N m}} for {{3.0 s}}, followed immediately by a constant braking torque of {{-5.0 N m}} for {{2.0 s}}. What is its angular speed at {{t = 5.0 s}}?",
        options: ["4.0 rad s⁻¹", "12 rad s⁻¹", "10 rad s⁻¹", "8.0 rad s⁻¹"],
        answerIndex: 3,
        hints: [
          "Calculate the net signed angular impulse {{ΔL = τ_1 Δt_1 + τ_2 Δt_2}}.",
          "Add {{Δω = ΔL / I}} to the initial angular speed {{4.0 rad s^(-1)}}.",
        ],
        explanation:
          "Net angular impulse is {{ΔL = (10)(3.0) + (-5.0)(2.0) = 30 - 10 = +20 N m s}}, giving {{Δω = 20 / 5.0 = +4.0 rad s^(-1)}} and {{ω_f = 4.0 + 4.0 = 8.0 rad s^(-1)}}. Forgetting the initial angular velocity gives {{4.0 rad s^(-1)}}, while adding both torques without the minus sign yields {{12 rad s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Direction of static friction during uphill rolling",
        question:
          "A uniform solid ball rolls **up** a rough inclined plane without slipping, slowing down as it rises. In which direction does the static friction force from the incline act on the ball?",
        options: [
          "Down the incline, opposing the upward motion of the centre of mass",
          "Up the incline, supplying the torque needed to decrease the ball's angular speed",
          "Zero, because rolling without slipping needs no friction once moving",
          "Perpendicular to the incline, balancing the normal contact force",
        ],
        answerIndex: 1,
        hints: [
          "As the ball slows down moving uphill, its angular speed {{ω}} must also decrease to maintain {{v = Rω}}.",
          "About the centre of mass, only static friction exerts a torque—which direction at the bottom contact point slows the rolling spin?",
        ],
        explanation:
          "To slow the ball's uphill rotation in step with its linear deceleration, the net torque about the centre of mass must oppose the rolling spin, requiring static friction at the bottom contact point to point **up the incline**. Assuming friction always opposes centre-of-mass velocity wrongly predicts down the incline.",
      },
      {
        id: "a2-rotational-relativity-m4-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Tipping threshold about an overhanging support",
        question:
          "A uniform plank of mass {{15 kg}} and length {{5.0 m}} rests on two trestles: trestle A at the left end ({{x = 0}}) and trestle B at {{x = 3.5 m}}, leaving a {{1.5 m}} overhang. What is the maximum mass {{m}} that can be placed on the extreme right tip ({{x = 5.0 m}}) before the plank begins to tip?",
        options: ["10 kg", "15 kg", "22.5 kg", "35 kg"],
        answerIndex: 0,
        hints: [
          "At the verge of tipping about trestle B, the upward reaction force at trestle A drops to **zero**.",
          "Take moments about trestle B ({{x = 3.5 m}}): the uniform plank's centre of mass sits at {{x = 2.5 m}}, i.e. {{1.0 m}} left of B.",
        ],
        explanation:
          "Balancing torques about trestle B ({{x = 3.5 m}}) with {{N_A = 0}}: {{m g (1.5 m) = (15 kg) g (3.5 - 2.5 m)}} ⇒ {{1.5 m = 15}} ⇒ {{m = 10 kg}}. Swapping the two lever arms gives {{22.5 kg}}, while taking the plank's lever arm as {{3.5 m}} instead of {{1.0 m}} gives {{35 kg}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Rolling energy conservation for a hollow spherical shell",
        question:
          "A hollow spherical shell ({{I = (2/3)mR^2}}) starts from rest at the top of a curved rough track and rolls without slipping to the base, where its centre-of-mass speed is measured as {{6.0 m s^(-1)}}. Taking {{g = 10 m s^(-2)}}, from what vertical height {{h}} above the base was it released?",
        options: ["1.8 m", "2.7 m", "3.0 m", "3.6 m"],
        answerIndex: 2,
        hints: [
          "Equate {{mgh}} to total rolling kinetic energy {{(1/2)mv^2 (1 + c)}} with {{c = 2/3}}.",
          "Solve {{h = (5/6) v^2 / g}}.",
        ],
        explanation:
          "Total kinetic energy is {{(1/2)mv^2 (1 + 2/3) = (5/6)mv^2}}. Setting {{mgh = (5/6)mv^2}} gives {{h = (5/6)(36) / 10 = 3.0 m}}. Omitting rotational energy gives {{1.8 m}}, using a solid cylinder ({{c = 1/2}}) gives {{2.7 m}}, and using a hoop ({{c = 1}}) gives {{3.6 m}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Coupled Atwood machine with a massive pulley",
        question:
          "A uniform solid cylindrical pulley ({{I = (1/2)MR^2}}) of mass {{4.0 kg}} turns on a fixed frictionless horizontal axle. A light cord passing over it without slipping connects a {{5.0 kg}} block on one side and a {{3.0 kg}} block on the other. Taking {{g = 10 m s^(-2)}}, what is the linear acceleration magnitude of the blocks?",
        options: ["2.5 m s⁻²", "2.0 m s⁻²", "1.7 m s⁻²", "4.0 m s⁻²"],
        answerIndex: 1,
        hints: [
          "The two tensions differ because net torque {{(T_1 - T_2)R = Iα = (1/2)MR^2 (a/R)}} accelerates the pulley.",
          "Combine {{m_1 g - T_1 = m_1 a}}, {{T_2 - m_2 g = m_2 a}}, and {{T_1 - T_2 = (1/2)Ma}}.",
        ],
        explanation:
          "Adding the three equations eliminates tensions: {{(m_1 - m_2)g = (m_1 + m_2 + M/2)a}}, giving {{a = (5.0 - 3.0)(10) / (5.0 + 3.0 + 2.0) = 20 / 10 = 2.0 m s^(-2)}}. Ignoring the pulley's rotational inertia gives {{2.5 m s^(-2)}}, while adding full mass {{M}} instead of {{M/2}} gives {{1.7 m s^(-2)}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Equating tangential and centripetal acceleration",
        question:
          "A disc starts from rest at {{t = 0}} and rotates with constant angular acceleration {{α = 0.25 rad s^(-2)}}. At what time {{t}} does the centripetal acceleration of a point on the rim equal the magnitude of its tangential acceleration?",
        options: ["0.50 s", "1.0 s", "4.0 s", "2.0 s"],
        answerIndex: 3,
        hints: [
          "Write {{a_t = rα}} and {{a_c = rω^2}}, where {{ω = αt}} from rest.",
          "Set {{r(αt)^2 = rα}} and solve for {{t}}—notice radius {{r}} cancels!",
        ],
        explanation:
          "Setting {{a_c = a_t}} gives {{r α^2 t^2 = r α}} ⇒ {{t^2 = 1 / α = 1 / 0.25 = 4.0 s^2}} ⇒ {{t = 2.0 s}}. Forgetting the square root gives {{4.0 s}}, while mistakenly setting {{ω = α}} instead of {{ω^2 = α}} gives {{1.0 s}}.",
      },
      {
        id: "a2-rotational-relativity-m4-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Scaling of E_k = L²/(2I) when I increases",
        question:
          "A spinning satellite with angular momentum {{L}} and moment of inertia {{I_0}} deploys two solar panels symmetrically with zero external torque, tripling its moment of inertia to {{3I_0}}. How does its rotational kinetic energy change?",
        options: [
          "It decreases to one-ninth of its initial value",
          "It stays unchanged because angular momentum is conserved",
          "It decreases to one-third of its initial value",
          "It increases to three times its initial value",
        ],
        answerIndex: 2,
        hints: [
          "With zero external torque, angular momentum {{L}} stays constant.",
          "Express kinetic energy as {{E_k = L^2 / (2I)}} and substitute {{I = 3I_0}}.",
        ],
        explanation:
          "Since {{L}} is conserved, {{E_k = L^2 / (2I)}} is inversely proportional to {{I}}. Tripling {{I}} reduces rotational kinetic energy to **one-third** of its initial value. Seeing {{ω}} drop by a factor of {{3}} and squaring that factor without noticing {{I}} tripled wrongly predicts one-ninth.",
      },
      {
        id: "a2-rotational-relativity-m4-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Static friction force on a rolling hoop",
        question:
          "A thin hollow hoop ({{I = mR^2}}) of mass {{4.0 kg}} rolls without slipping down a rough plane inclined at {{30°}} to the horizontal. Taking {{g = 10 m s^(-2)}}, what is the magnitude of the static friction force acting on the hoop?",
        options: ["10 N", "20 N", "17 N", "5.0 N"],
        answerIndex: 0,
        hints: [
          "Write {{mg sin(30°) - f_s = ma}} and {{f_s R = mR^2 (a/R)}}.",
          "Eliminate {{a}} to express {{f_s}} directly as a fraction of {{mg sin(30°)}}.",
        ],
        explanation:
          "For a hoop, {{f_s R = mR^2 (a/R)}} gives {{f_s = ma}}. Substituting into {{mg sin(30°) - f_s = ma}} yields {{2 f_s = mg sin(30°)}}, so {{f_s = 0.5 * 4.0 * 10 * 0.50 = 10 N}}. Computing the full downhill weight component gives {{20 N}}, while using {{cos(30°)}} gives {{17 N}}.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5: MCQ Paper 5 — Special Relativity & Spacetime (A.5)
  // =========================================================================
  {
    id: "a2-rotational-relativity-m5",
    title: "MCQ Paper 5",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-m5-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "galilean-special-relativity",
        strategy: "Definition of an inertial reference frame",
        question: "Which observer is located in an **inertial reference frame**?",
        options: [
          "A passenger sitting in a car rounding a flat circular bend at constant speed",
          "An astronaut drifting inside an unpowered spacecraft far from any gravitational body",
          "A child riding a playground roundabout spinning at constant angular velocity",
          "A pilot strapped inside a rocket accelerating vertically upward at constant {{2g}}",
        ],
        answerIndex: 1,
        hints: [
          "An inertial reference frame is strictly non-accelerating so Newton's first law holds.",
          "Remember that circular motion at constant speed still involves centripetal acceleration!",
        ],
        explanation:
          "An inertial frame has zero acceleration so free objects move at constant velocity—fulfilled by the drifting unpowered spacecraft in deep space. Uniform circular motion (car on a bend, roundabout) has non-zero centripetal acceleration and is therefore non-inertial.",
      },
      {
        id: "a2-rotational-relativity-m5-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Classical Galilean coordinate transformation",
        question:
          "Frame {{S'}} moves at constant velocity {{+15 m s^(-1)}} along the {{+x}}-axis relative to frame {{S}}, with origins coinciding at {{t = t' = 0}}. At {{t = 4.0 s}}, a flash occurs at {{x = 100 m}} in frame {{S}}. Using the Galilean transformation, what are its coordinates {{(x', t')}} in frame {{S'}}?",
        options: [
          "{{x' = 160 m, t' = 4.0 s}}",
          "{{x' = 40 m, t' = 2.7 s}}",
          "{{x' = 85 m, t' = 4.0 s}}",
          "{{x' = 40 m, t' = 4.0 s}}",
        ],
        answerIndex: 3,
        hints: [
          "Classical Galilean transformations assume universal absolute time ({{t' = t}}).",
          "Compute {{x' = x - vt}} with {{x = 100 m}}, {{v = 15 m s^(-1)}}, and {{t = 4.0 s}}.",
        ],
        explanation:
          "Galilean transformations give {{x' = x - vt = 100 - 15 * 4.0 = 40 m}} and {{t' = t = 4.0 s}}. Adding {{vt}} instead of subtracting gives {{160 m}}, while forgetting to multiply {{v}} by {{t}} gives {{85 m}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "galilean-special-relativity",
        strategy: "Proper time requires one single clock at both events",
        question:
          "An unstable pion is created at detector P in a laboratory and travels at {{0.90c}} to detector Q {{15 m}} away, where it decays. Which clock measures the **proper time** between creation and decay?",
        options: [
          "A single clock travelling alongside the pion from detector P to detector Q",
          "The stationary laboratory clock mounted permanently at detector P",
          "The pair of synchronised laboratory clocks placed at detectors P and Q",
          "A single clock moving past the laboratory in the opposite direction at {{0.90c}}",
        ],
        answerIndex: 0,
        hints: [
          "Proper time is measured in the inertial frame where both events happen at the **same spatial position**.",
          "Does the stationary lab see creation and decay happen at the same place?",
        ],
        explanation:
          "Creation at P and decay at Q occur at the exact same spatial position only in the pion's own rest frame, so a single clock moving with the pion measures proper time {{Δt_0}}. Assuming the stationary laboratory always measures proper time is a classic misconception.",
      },
      {
        id: "a2-rotational-relativity-m5-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Finding proper length from contracted length",
        question:
          "A high-speed rail car travels past a trackside observer at a speed where {{γ = 2.50}}. The trackside observer measures the moving car to be {{16.0 m}} long. What is the proper length {{L_0}} of the rail car?",
        options: ["6.40 m", "16.0 m", "40.0 m", "100 m"],
        answerIndex: 2,
        hints: [
          "Proper length {{L_0}} is always the **longest** measured length (measured in the car's rest frame).",
          "Rearrange {{L = L_0 / γ}} for {{L_0}}.",
        ],
        explanation:
          "Since the trackside observer measures the contracted length {{L = 16.0 m}}, the proper length is {{L_0 = γ L = 2.50 * 16.0 = 40.0 m}}. Dividing by {{γ}} instead of multiplying wrongly yields {{6.40 m}}, treating the moving measurement as the rest length.",
      },
      {
        id: "a2-rotational-relativity-m5-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Relativistic mean decay distance in lab frame",
        question:
          "An unstable subatomic particle with proper mean lifetime {{4.0 * 10^(-8) s}} travels through a detector at {{v = 0.80c}} ({{γ = 5/3}}). Taking {{c = 3.00 * 10^8 m s^(-1)}}, what mean distance does it travel in the laboratory frame before decaying?",
        options: ["5.76 m", "9.60 m", "20.0 m", "16.0 m"],
        answerIndex: 3,
        hints: [
          "First find the dilated mean lifetime in the lab frame: {{τ = γ τ_0}}.",
          "Multiply the dilated lifetime by the particle's actual speed {{v = 0.80c}}, not {{c}}.",
        ],
        explanation:
          "In the lab frame, the dilated lifetime is {{τ = (5/3)(4.0 * 10^(-8)) = 6.67 * 10^(-8) s}}, giving mean distance {{d = v τ = (0.80 * 3.00 * 10^8)(6.67 * 10^(-8)) = 16.0 m}}. Omitting time dilation gives {{9.60 m}}, while multiplying by {{c}} instead of {{0.80c}} gives {{20.0 m}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Pass-by duration measured in the ship's rest frame",
        question:
          "A beacon fixed on a space station flashes once when the nose of a passing spacecraft ({{L_0 = 180 m}}, {{v = 0.60c}}, {{γ = 1.25}}) reaches it, and again when the tail passes it. Taking {{c = 3.00 * 10^8 m s^(-1)}}, what time interval between the two flashes is recorded by synchronised clocks aboard the **spacecraft**?",
        options: ["0.80 μs", "1.00 μs", "1.25 μs", "0.64 μs"],
        answerIndex: 1,
        hints: [
          "Work in the spacecraft's own rest frame: what is the spacecraft's length in its own rest frame?",
          "The beacon sweeps from nose to tail across proper length {{L_0 = 180 m}} at speed {{v = 0.60c}}.",
        ],
        explanation:
          "In the spacecraft's rest frame, the ship has its uncontracted proper length {{180 m}} while the beacon travels past at {{0.60c = 1.80 * 10^8 m s^(-1)}}, giving {{Δt_(ship) = 180 / (1.80 * 10^8) = 1.00 μs}} (confirming {{Δt_(ship) = γ Δt_(station) = 1.25 * 0.80 μs}}). Selecting {{0.80 μs}} gives the station's proper time instead, while {{1.25 μs}} double-counts {{γ}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Inverse Lorentz coordinate transformation for x",
        question:
          "Frame {{S'}} moves at {{v = 0.60c}} ({{γ = 1.25}}) along {{+x}} relative to frame {{S}}, with origins coinciding at {{t = t' = 0}}. An event occurs at {{x' = 200 m}} and {{ct' = 400 m}} in frame {{S'}}. What is its spatial coordinate {{x}} in frame {{S}}?",
        options: ["−50 m", "440 m", "550 m", "352 m"],
        answerIndex: 2,
        hints: [
          "Transforming **back** from {{S'}} to {{S}} flips the sign of {{v}}: {{x = γ(x' + (v/c)ct')}}.",
          "Substitute {{γ = 1.25}}, {{x' = 200 m}}, {{v/c = 0.60}}, and {{ct' = 400 m}}.",
        ],
        explanation:
          "Using the inverse Lorentz transformation {{x = γ(x' + (v/c)ct') = 1.25(200 + 0.60 * 400) = 1.25 * 440 = 550 m}}. Using a minus sign instead of plus wrongly yields {{-50 m}}, while omitting {{γ}} gives the Galilean value {{440 m}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Inverse Lorentz time transformation for ct",
        question:
          "A research vessel (frame {{S'}}) cruises past an orbital relay (frame {{S}}) at {{v = 0.80c}} ({{γ = 5/3}}) in the {{+x}} direction, with both origins coinciding at {{t = t' = 0}}. A micrometeorite strikes a hull sensor {{150 m}} behind the ship's origin ({{x' = -150 m}}) when ship clocks read {{ct' = 300 m}}. What time coordinate {{ct}} does the orbital relay assign to this impact?",
        options: ["300 m", "180 m", "500 m", "700 m"],
        answerIndex: 0,
        hints: [
          "Use the inverse Lorentz time transformation: {{ct = γ(ct' + (v/c)x')}}.",
          "Watch the negative sign on {{x' = -150 m}} carefully!",
        ],
        explanation:
          "{{ct = γ(ct' + (v/c)x') = (5/3)(300 + 0.80 * (-150)) = (5/3)(300 - 120) = (5/3)(180) = 300 m}}. Omitting {{γ}} gives {{180 m}}, dropping the {{x'}} term gives {{500 m}}, and flipping the sign on {{v}} yields {{700 m}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Relativistic velocity transformation for same-direction overtaking",
        question:
          "In a laboratory frame {{S}}, proton A moves along {{+x}} at {{+0.50c}} and proton B moves along {{+x}} at {{+0.90c}}. What is the velocity of proton B as measured in the rest frame of proton A?",
        options: ["+0.73c", "+0.40c", "+0.28c", "+0.97c"],
        answerIndex: 0,
        hints: [
          "Let frame {{S'}} be proton A's rest frame ({{v = +0.50c}}) and set {{u = +0.90c}}.",
          "Evaluate {{u' = (u - v) / (1 - uv/c^2)}}.",
        ],
        explanation:
          "{{u' = (0.90c - 0.50c) / (1 - 0.90 * 0.50) = 0.40c / 0.55 = +0.727c ≈ +0.73c}}. Classical Galilean subtraction gives {{+0.40c}}, while using a plus sign in the denominator gives {{+0.28c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Finding spatial separation from simultaneity time delay",
        question:
          "Two beacons along the {{x}}-axis flash simultaneously in Earth's frame {{S}} ({{Δt = 0}}). Observers on a spacecraft moving along {{+x}} at {{v = 0.80c}} ({{γ = 5/3}}) measure a time delay of magnitude {{|Δt'| = 2.0 μs}} between the flashes. Taking {{c = 3.00 * 10^8 m s^(-1)}}, what is the proper distance {{Δx}} between the beacons in Earth's frame?",
        options: ["750 m", "800 m", "360 m", "450 m"],
        answerIndex: 3,
        hints: [
          "With {{Δt = 0}}, the Lorentz time transformation reduces to {{c|Δt'| = γ v Δx / c}}.",
          "First convert {{c|Δt'| = 3.00 * 10^8 * 2.0 * 10^(-6) = 600 m}}, then solve for {{Δx}}.",
        ],
        explanation:
          "Since {{c|Δt'| = 600 m}} and {{γ v / c = (5/3)(0.80) = 4/3}}, we obtain {{Δx = 600 / (4/3) = 450 m}}. Omitting {{γ}} gives {{750 m}}, while multiplying by {{4/3}} instead of dividing gives {{800 m}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Light-cone constraint on massive particle worldlines",
        question:
          "On a Minkowski spacetime diagram with horizontal axis {{x}} and vertical axis {{ct}}, four straight worldlines pass through the origin at angles measured clockwise from the vertical {{ct}}-axis: {{15°}}, {{38°}}, {{45°}}, and {{60°}}. Which worldlines can represent a **massive particle**?",
        options: [
          "Only the {{45°}} worldline",
          "Only the {{60°}} worldline",
          "Both the {{15°}} and {{38°}} worldlines",
          "The {{15°}}, {{38°}}, and {{45°}} worldlines",
        ],
        answerIndex: 2,
        hints: [
          "The angle {{θ}} from the vertical {{ct}}-axis satisfies {{tan θ = v / c}}.",
          "For any massive particle, {{v}} must be strictly less than {{c}} (strictly inside the 45° light cone).",
        ],
        explanation:
          "A massive particle must obey {{v < c}}, so {{tan θ = v/c < 1}} ⇒ {{θ < 45°}}; only the {{15°}} and {{38°}} worldlines lie inside the light cone. Including the {{45°}} line wrongly assigns mass to a light ray ({{v = c}}), while {{60°}} corresponds to superluminal speed {{1.73c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Enclosed angle between scissoring ct' and x' axes",
        question:
          "On a Minkowski spacetime diagram for frame {{S}}, the {{ct'}}-axis and {{x'}}-axis of frame {{S'}} enclose an acute angle of {{30.0°}} between them. What is the speed {{v}} of frame {{S'}} relative to frame {{S}}?",
        options: ["0.500c", "0.577c", "0.268c", "0.866c"],
        answerIndex: 1,
        hints: [
          "Both {{ct'}} and {{x'}} tilt symmetrically inward by the same angle {{θ}} from {{90°}}, so the enclosed angle is {{90° - 2θ}}.",
          "Solve {{90° - 2θ = 30.0°}} for {{θ}}, then evaluate {{v / c = tan θ}}.",
        ],
        explanation:
          "Since {{90° - 2θ = 30.0°}}, each axis tilts inward by {{θ = 30.0°}}, giving {{v/c = tan(30.0°) = 1/sqrt(3) ≈ 0.577}}. Using {{sin(30°)}} yields {{0.500c}}, while mistakenly setting {{2θ = 30°}} gives {{tan(15°) = 0.268c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Finding Δx' using invariance of the spacetime interval",
        question:
          "In inertial frame {{S}}, two events have separations {{Δx = 900 m}} and {{cΔt = 1500 m}}. In another inertial frame {{S'}}, the time separation between the same two events is measured as {{cΔt' = 1300 m}}. What is the magnitude of their spatial separation {{|Δx'|}} in frame {{S'}}?",
        options: ["500 m", "700 m", "1000 m", "1770 m"],
        answerIndex: 0,
        hints: [
          "Compute the invariant interval {{(Δs)^2 = (cΔt)^2 - (Δx)^2}} in frame {{S}}.",
          "Set {{(cΔt')^2 - (Δx')^2 = (Δs)^2}} and solve for {{|Δx'|}}.",
        ],
        explanation:
          "In frame {{S}}, {{(Δs)^2 = 1500^2 - 900^2 = 1.44 * 10^6 m^2 = (1200 m)^2}}. In frame {{S'}}, {{1300^2 - (Δx')^2 = 1200^2}} ⇒ {{(Δx')^2 = 2.50 * 10^5 m^2}} ⇒ {{|Δx'| = 500 m}}. Subtracting linearly without squaring traps students into {{700 m}}, while using a plus sign yields {{1770 m}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "galilean-special-relativity",
        strategy: "Resolving mutual time dilation via clock synchronisation",
        question:
          "Observers A and B move past each other at constant velocity {{0.80c}}. Observer A measures B's clock running slowly, while Observer B measures A's clock running slowly. Why does this mutual symmetry NOT create a logical contradiction?",
        options: [
          "Because only one of the two observers is truly moving relative to absolute rest",
          "Because finite light travel time creates a purely visual optical illusion",
          "Because timing a moving clock requires comparing it against two separated clocks whose synchronisation is frame-dependent",
          "Because time dilation does not physically occur until one observer accelerates and reverses direction",
        ],
        answerIndex: 2,
        hints: [
          "How many clocks does Observer A need in order to time Observer B's single moving clock at two separate locations?",
          "Do observers in relative motion agree on whether two spatially separated clocks are synchronised?",
        ],
        explanation:
          "Timing a single moving clock requires comparing it against two spatially separated clocks in the other frame. Because observers in relative motion disagree on **simultaneity** (clock synchronisation), each genuinely measures the other's single clock ticking slower with complete consistency. Claiming light-delay illusions ignores that relativistic time dilation remains after light travel time is subtracted.",
      },
      {
        id: "a2-rotational-relativity-m5-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Minkowski axes for negative velocity v < 0",
        question:
          "On a Minkowski spacetime diagram for frame {{S}} ({{x}} horizontal, {{ct}} vertical), inertial frame {{S'}} moves in the **{{-x}}** direction at speed {{0.60c}} (so {{v = -0.60c}}). How are the positive {{ct'}}-axis and positive {{x'}}-axis oriented?",
        options: [
          "Positive {{ct'}} tilts clockwise from {{+ct}}, and positive {{x'}} tilts anticlockwise above {{+x}}.",
          "Positive {{ct'}} tilts anticlockwise from {{+ct}}, and positive {{x'}} tilts anticlockwise above {{+x}}.",
          "Positive {{ct'}} tilts clockwise from {{+ct}}, and positive {{x'}} tilts clockwise below {{+x}}.",
          "Positive {{ct'}} tilts anticlockwise from {{+ct}}, and positive {{x'}} tilts clockwise below {{+x}}.",
        ],
        answerIndex: 3,
        hints: [
          "Write the equations of both axes with {{v = -0.60c}}: {{ct'}}-axis is {{x = -0.60(ct)}} and {{x'}}-axis is {{ct = -0.60x}}.",
          "Check where {{ct > 0}} puts {{x}} on the {{ct'}}-axis, and where {{x > 0}} puts {{ct}} on the {{x'}}-axis.",
        ],
        explanation:
          "With {{v = -0.60c}}, the positive {{ct'}}-axis obeys {{x = -0.60(ct) < 0}} (tilting anticlockwise left of {{+ct}}), and the positive {{x'}}-axis obeys {{ct = -0.60x < 0}} (tilting clockwise below {{+x}}), scissoring symmetrically around the {{x = -ct}} light ray. Tilting clockwise and above {{+x}} corresponds to {{v = +0.60c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Extracting proper half-life from laboratory decay distance",
        question:
          "A beam of unstable particles travels through a straight vacuum tube of proper length {{120 m}} at {{v = 0.80c}} ({{γ = 5/3}}). Exactly half of the particles decay while traversing the tube. Taking {{c = 3.00 * 10^8 m s^(-1)}}, what is the **proper half-life** of these particles?",
        options: ["0.50 μs", "0.30 μs", "0.83 μs", "0.24 μs"],
        answerIndex: 1,
        hints: [
          "In the laboratory frame, the transit time {{t = L_0 / v}} equals one **dilated** half-life.",
          "Divide the dilated laboratory half-life by {{γ = 5/3}} (or contract the tube to {{72 m}} in the particle frame).",
        ],
        explanation:
          "Lab transit time is {{Δt = 120 / (0.80 * 3.00 * 10^8) = 0.50 μs}}, which equals one dilated half-life. Dividing by {{γ = 5/3}} gives proper half-life {{T_(1/2,0) = 0.50 / (5/3) = 0.30 μs}}. Stopping at {{0.50 μs}} omits time dilation, while multiplying by {{γ}} wrongly yields {{0.83 μs}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Finding the rest frame connecting two timelike events (Δx' = 0)",
        question:
          "Two events occur in inertial frame {{S}} at {{(x_1 = 200 m, ct_1 = 100 m)}} and {{(x_2 = 650 m, ct_2 = 850 m)}}. What velocity {{v}} must an inertial frame {{S'}} have relative to {{S}} so that both events occur at the **exact same spatial position** in {{S'}}?",
        options: ["−0.60c", "+0.76c", "+0.60c", "+0.80c"],
        answerIndex: 2,
        hints: [
          "First find the coordinate **differences** {{Δx = x_2 - x_1}} and {{cΔt = ct_2 - ct_1}}.",
          "Set {{Δx' = γ(Δx - (v/c)(cΔt)) = 0}} and solve for {{v/c}}.",
        ],
        explanation:
          "{{Δx = 650 - 200 = 450 m}} and {{cΔt = 850 - 100 = 750 m}}. Setting {{Δx' = 0}} gives {{v/c = Δx / (cΔt) = 450 / 750 = +0.60}}, so {{v = +0.60c}}. Dividing {{x_2 / ct_2 = 650 / 850}} without subtracting event 1's coordinates traps students into {{+0.76c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Finding launch speed u' from observed lab speed u",
        question:
          "A spacecraft moves away from Earth along {{+x}} at {{0.40c}}. Its crew launches a probe forward so that Earth observers measure the probe moving away at {{0.80c}}. What speed {{u'}} does the probe have relative to the spacecraft?",
        options: ["0.59c", "0.40c", "0.30c", "0.91c"],
        answerIndex: 0,
        hints: [
          "Transform from Earth's frame {{S}} ({{u = +0.80c}}) into the spacecraft's frame {{S'}} ({{v = +0.40c}}).",
          "Use {{u' = (u - v) / (1 - uv/c^2)}}.",
        ],
        explanation:
          "{{u' = (0.80c - 0.40c) / (1 - 0.80 * 0.40) = 0.40c / 0.68 = 10/17 c ≈ 0.59c}}. Galilean subtraction underestimates the launch speed at {{0.40c}}, while using a plus sign in the denominator gives {{0.30c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Inverting the Lorentz factor for clock rate",
        question:
          "At what speed {{v}} relative to a laboratory does a moving atomic clock tick at exactly one-third the rate of an identical stationary laboratory clock?",
        options: ["0.333c", "0.667c", "0.889c", "0.943c"],
        answerIndex: 3,
        hints: [
          "One-third the tick rate means {{Δt = 3 Δt_0}}, so {{γ = 3}}.",
          "Solve {{1 / sqrt(1 - v^2/c^2) = 3}} for {{v/c}}—remember to take the square root at the end!",
        ],
        explanation:
          "Setting {{γ = 3}} gives {{1 - v^2/c^2 = 1/9}} ⇒ {{v^2/c^2 = 8/9}} ⇒ {{v = (sqrt(8)/3)c ≈ 0.943c}}. Stopping at {{8/9}} without taking the square root produces the classic distractor {{0.889c}}.",
      },
      {
        id: "a2-rotational-relativity-m5-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Mapping a clock tick along the ct'-axis back into frame S",
        question:
          "On a Minkowski spacetime diagram for frame {{S}}, a clock fixed at the origin of frame {{S'}} ({{x' = 0}}) travels at {{v = +0.60c}} ({{γ = 1.25}}). When this moving clock reads {{ct' = 4.0 m}}, what are the coordinates {{(x, ct)}} of that event in frame {{S}}?",
        options: [
          "{{(x = 2.4 m, ct = 4.0 m)}}",
          "{{(x = 3.0 m, ct = 5.0 m)}}",
          "{{(x = 3.2 m, ct = 3.2 m)}}",
          "{{(x = 5.0 m, ct = 3.0 m)}}",
        ],
        answerIndex: 1,
        hints: [
          "Substitute {{x' = 0}} and {{ct' = 4.0 m}} into the inverse Lorentz transformations {{ct = γ(ct' + (v/c)x')}} and {{x = γ(x' + (v/c)ct')}}.",
          "Check your answer using the invariant interval {{(ct)^2 - x^2 = (ct')^2 = 16 m^2}}.",
        ],
        explanation:
          "With {{x' = 0}}, {{ct = γ ct' = 1.25 * 4.0 = 5.0 m}} and {{x = γ(v/c)ct' = 1.25 * 0.60 * 4.0 = 3.0 m}} (checking {{5.0^2 - 3.0^2 = 4.0^2}}). Omitting {{γ}} yields {{(2.4 m, 4.0 m)}}, while swapping {{x}} and {{ct}} places the event outside the light cone.",
      },
    ],
  },

  // =========================================================================
  // PAPER M6: MCQ Paper 6 — Mixed HL Synthesis (A.4 & A.5)
  // =========================================================================
  {
    id: "a2-rotational-relativity-m6",
    title: "MCQ Paper 6",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-m6-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Convert rpm to rad s⁻¹ and apply v = rω",
        question:
          "A turntable rotates steadily at {{60 rev min^(-1)}}. What is the linear speed of a mark on the disc located {{0.15 m}} from the centre?",
        options: ["9.0 m s⁻¹", "0.15 m s⁻¹", "0.47 m s⁻¹", "0.94 m s⁻¹"],
        answerIndex: 3,
        hints: [
          "Convert {{60 rev min^(-1)}} into rad s⁻¹ using {{ω = 2πf}}.",
          "Multiply {{ω}} by the radius {{r = 0.15 m}}.",
        ],
        explanation:
          "{{f = 60 / 60 = 1.0 rev s^(-1)}}, so {{ω = 2π rad s^(-1)}} and {{v = rω = 0.15 * 2π ≈ 0.94 m s^(-1)}}. Multiplying {{60 * 0.15}} without converting from rpm gives {{9.0 m s^(-1)}}, while omitting the {{2}} in {{2π}} gives {{0.47 m s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "galilean-special-relativity",
        strategy: "Range and asymptotic behaviour of the Lorentz factor",
        question:
          "Which statement accurately describes the Lorentz factor {{γ = 1 / sqrt(1 - v^2/c^2)}} for any massive object moving at speed {{0 <= v < c}}?",
        options: [
          "{{γ}} lies strictly between {{0}} and {{1}}, approaching {{0}} as {{v → c}}.",
          "{{γ}} is always greater than or equal to {{1}}, approaching {{∞}} as {{v → c}}.",
          "{{γ}} equals {{1}} for all speeds below {{0.5c}} and rises linearly above {{0.5c}}.",
          "{{γ}} switches sign from positive to negative when the object reverses direction.",
        ],
        answerIndex: 1,
        hints: [
          "Check {{γ}} at {{v = 0}} and as {{v^2/c^2}} gets closer to {{1}}.",
          "Does the sign of {{v}} affect {{v^2}}?",
        ],
        explanation:
          "At {{v = 0}}, {{γ = 1}}; as {{v → c}}, {{sqrt(1 - v^2/c^2) → 0^+}}, so {{γ → ∞}}. Because {{v}} is squared, {{γ}} is always positive and {{>= 1}}. Thinking {{γ < 1}} confuses {{γ}} with its reciprocal {{1/γ = sqrt(1 - v^2/c^2)}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Comparing required torques via τ = Iα",
        question:
          "A thin hoop ({{I = mR^2}}) and a solid uniform disc ({{I = (1/2)mR^2}}) have identical mass {{m}} and radius {{R}} and are each mounted on a frictionless central axle. To give both bodies the **same** angular acceleration {{α}}, what must the ratio {{τ_(hoop) / τ_(disc)}} of their applied net torques be?",
        options: ["{{1/4}}", "{{1/2}}", "{{2}}", "{{4}}"],
        answerIndex: 2,
        hints: [
          "Apply Newton's second law for rotation {{τ = Iα}} to both bodies.",
          "With {{α}} identical, {{τ_(hoop) / τ_(disc) = I_(hoop) / I_(disc)}}.",
        ],
        explanation:
          "At equal angular acceleration {{α}}, {{τ_(hoop) / τ_(disc) = I_(hoop) / I_(disc) = mR^2 / ((1/2)mR^2) = 2}}. Inverting the ratio gives {{1/2}}, which is instead the angular acceleration ratio under equal torques.",
      },
      {
        id: "a2-rotational-relativity-m6-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Timelike condition for causal connection by a massive body",
        question:
          "Four pairs of events have the following spacetime separations {{(Δx, cΔt)}} in inertial frame {{S}}. Which pair can be visited sequentially by a massive spacecraft travelling at speed {{v < c}}?",
        options: [
          "{{Δx = 400 m, cΔt = 500 m}}",
          "{{Δx = 500 m, cΔt = 500 m}}",
          "{{Δx = 600 m, cΔt = 500 m}}",
          "{{Δx = 500 m, cΔt = 0 m}}",
        ],
        answerIndex: 0,
        hints: [
          "A massive spacecraft must travel slower than light, requiring {{|Δx| < c|Δt|}} (timelike separation).",
          "Check the sign of {{(Δs)^2 = (cΔt)^2 - (Δx)^2}} for each option.",
        ],
        explanation:
          "A massive object requires a **timelike** interval {{(Δs)^2 > 0}} ({{|Δx| < c|Δt|}}), satisfied only by {{Δx = 400 m, cΔt = 500 m}} (speed {{0.80c}}). Having {{Δx = cΔt = 500 m}} is lightlike (possible only for a photon), while {{Δx > cΔt}} is spacelike and causally unreachable.",
      },
      {
        id: "a2-rotational-relativity-m6-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Perpendicular separation of an angled couple",
        question:
          "Two equal and opposite vertical forces of magnitude {{40 N}} (one upward, one downward) act at opposite ends of a rigid {{1.0 m}} bar tilted at {{30°}} above the horizontal. What is the magnitude of the torque produced by this couple?",
        options: ["20 N m", "35 N m", "40 N m", "69 N m"],
        answerIndex: 1,
        hints: [
          "For a couple of vertical forces, the perpendicular distance {{d_⊥}} between their lines of action is the **horizontal** projection of the bar.",
          "Compute {{d_⊥ = L cos(30°)}} and multiply by {{F = 40 N}}.",
        ],
        explanation:
          "The horizontal perpendicular separation between the two vertical force lines is {{d_⊥ = 1.0 * cos(30°) = 0.866 m}}, giving {{τ = F d_⊥ = 40 * 0.866 = 34.6 ≈ 35 N m}}. Mechanically plugging {{sin(30°)}} without checking geometry yields {{20 N m}}, while omitting the tilt gives {{40 N m}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Earth travel time to contracted distance in probe frame",
        question:
          "A probe travels from Earth to a nearby exoplanet at constant speed {{0.60c}} ({{γ = 1.25}}). According to clocks on Earth, the journey lasts {{10.0 years}}. What distance between Earth and the exoplanet is measured in the **probe's rest frame**?",
        options: ["6.00 ly", "7.50 ly", "8.00 ly", "4.80 ly"],
        answerIndex: 3,
        hints: [
          "First find the Earth-frame proper distance {{L_0 = v Δt = 0.60c * 10.0 yr}}.",
          "Apply length contraction {{L = L_0 / γ}} for the probe's rest frame.",
        ],
        explanation:
          "Earth's proper distance to the exoplanet is {{L_0 = 0.60 * 10.0 = 6.00 ly}}. In the probe's rest frame, this distance contracts to {{L = L_0 / γ = 6.00 / 1.25 = 4.80 ly}} (matching {{0.60c * 8.00 yr}}). Stopping at {{6.00 ly}} forgets length contraction, while multiplying by {{γ}} gives {{7.50 ly}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Vector sign change in angular impulse ΔL = I(ω_f − ω_i)",
        question:
          "A uniform flywheel of moment of inertia {{2.5 kg m^2}} initially rotates clockwise at {{6.0 rad s^(-1)}}. A brief torque reverses its spin so that it rotates anticlockwise at {{4.0 rad s^(-1)}}. What is the magnitude of the angular impulse delivered to the flywheel?",
        options: ["25 N m s", "5.0 N m s", "10 N m s", "15 N m s"],
        answerIndex: 0,
        hints: [
          "Assign opposite signs to clockwise and anticlockwise angular velocities!",
          "Compute {{ΔL = I(ω_f - ω_i) = 2.5 * (4.0 - (-6.0))}}.",
        ],
        explanation:
          "Taking anticlockwise as positive: {{ΔL = 2.5 * (4.0 - (-6.0)) = 2.5 * 10 = 25 N m s}}. Subtracting magnitudes without reversing the sign yields the classic vector trap {{2.5 * (6.0 - 4.0) = 5.0 N m s}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Asymmetric head-on relativistic velocity addition",
        question:
          "In Earth's frame {{S}}, spacecraft P moves along {{+x}} at {{+0.50c}} and spacecraft Q moves along {{-x}} at {{-0.80c}}. What is the speed of spacecraft Q as measured by observers aboard spacecraft P?",
        options: ["0.30c", "0.50c", "0.93c", "1.30c"],
        answerIndex: 2,
        hints: [
          "Set frame {{S'}} as spacecraft P's rest frame ({{v = +0.50c}}) and {{u = -0.80c}} for Q.",
          "Substitute carefully with signs into {{u' = (u - v) / (1 - uv/c^2)}}.",
        ],
        explanation:
          "{{u' = (-0.80c - 0.50c) / (1 - (-0.80)(0.50)) = -1.30c / 1.40 = -0.929c}}, giving a relative speed of {{0.93c}}. Selecting {{1.30c}} confuses Earth's closing rate with the relative speed measured aboard P, while subtracting magnitudes gives {{0.50c}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Time-independent rotational SUVAT ω_f² = ω_i² + 2αΔθ",
        question:
          "A turbine wheel accelerates uniformly from {{2.0 rad s^(-1)}} to {{10.0 rad s^(-1)}} at a constant angular acceleration of {{4.0 rad s^(-2)}}. What angular displacement does it sweep through during this acceleration?",
        options: ["8.0 rad", "12 rad", "16 rad", "24 rad"],
        answerIndex: 1,
        hints: [
          "Use {{ω_f^2 = ω_i^2 + 2αΔθ}} so you do not need time {{t}}.",
          "Rearrange to {{Δθ = (ω_f^2 - ω_i^2) / (2α)}}.",
        ],
        explanation:
          "{{Δθ = (10.0^2 - 2.0^2) / (2 * 4.0) = (100 - 4) / 8.0 = 12 rad}}. Squaring the difference {{(10.0 - 2.0)^2 / 8.0}} wrongly gives {{8.0 rad}}, while omitting the factor of {{2}} gives {{24 rad}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Transforming two co-located events from S to S'",
        question:
          "On a Minkowski diagram for frame {{S}}, frame {{S'}} moves at {{+v}} along {{+x}}. Event A occurs at {{(x = 0, ct = 2)}} and Event B occurs at {{(x = 0, ct = 6)}} in frame {{S}}. How do the coordinates {{(x', ct')}} of A and B compare in frame {{S'}}?",
        options: [
          "A and B occur at the same position {{x'}} in {{S'}}, with a shorter time separation {{Δt' < Δt}}.",
          "A and B occur at the same position {{x'}} in {{S'}}, with a longer time separation {{Δt' > Δt}}.",
          "A and B occur at different positions {{x'_B < x'_A}} in {{S'}}, with a longer time separation {{Δt' > Δt}}.",
          "A and B occur at different positions {{x'_B > x'_A}} in {{S'}}, and B can occur earlier than A.",
        ],
        answerIndex: 2,
        hints: [
          "Apply {{Δx' = γ(Δx - vΔt)}} and {{Δt' = γ(Δt - vΔx/c^2)}} with {{Δx = 0}} and {{Δt > 0}}.",
          "Check both the sign of {{Δx'}} and whether {{Δt'}} is larger or smaller than {{Δt}}.",
        ],
        explanation:
          "Because {{Δx = 0}} and {{cΔt = +4 > 0}}, Lorentz transformations give {{Δx' = -γ(v/c)(4) < 0}} (so {{x'_B < x'_A}}) and {{cΔt' = +4γ > 4}} (time dilation). Assuming events at the same {{x}} also share the same {{x'}} forgets that the origin of {{S}} moves in the {{-x'}} direction relative to {{S'}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Spin angular momentum L = Iω of a rolling cylinder",
        question:
          "A uniform solid cylinder ({{I = (1/2)mR^2}}) of mass {{6.0 kg}} and radius {{0.20 m}} rolls without slipping along a level floor at a centre-of-mass speed of {{5.0 m s^(-1)}}. What is the magnitude of its spin angular momentum {{L = Iω}} about its central axis?",
        options: ["3.0 kg m² s⁻¹", "6.0 kg m² s⁻¹", "0.60 kg m² s⁻¹", "37.5 kg m² s⁻¹"],
        answerIndex: 0,
        hints: [
          "Compute {{I = (1/2)mR^2}} and convert linear speed to angular speed using {{ω = v / R}}.",
          "Multiply {{L = I ω}}.",
        ],
        explanation:
          "{{I = 0.5 * 6.0 * 0.20^2 = 0.12 kg m^2}} and {{ω = 5.0 / 0.20 = 25 rad s^(-1)}}, so {{L = 0.12 * 25 = 3.0 kg m^2 s^(-1)}}. Multiplying {{I * v}} without dividing by {{R}} yields {{0.60}}, while evaluating {{(1/2)Iω^2}} gives rotational kinetic energy ({{37.5 J}}) instead of angular momentum.",
      },
      {
        id: "a2-rotational-relativity-m6-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Exact Lorentz factor from lab decay range using γ(v/c) = √(γ² − 1)",
        question:
          "An unstable particle with proper mean lifetime {{2.5 * 10^(-8) s}} travels a mean distance of {{18.0 m}} in a laboratory before decaying. Taking {{c = 3.00 * 10^8 m s^(-1)}}, what is the exact Lorentz factor {{γ}} of the particle?",
        options: ["1.40", "2.40", "3.40", "2.60"],
        answerIndex: 3,
        hints: [
          "Write the lab range as {{d = v γ τ_0}} so that {{γ v / c = d / (c τ_0)}}.",
          "Use the exact identity {{(γ v / c)^2 = γ^2 - 1}} to solve for {{γ}} rather than approximating {{v ≈ c}}.",
        ],
        explanation:
          "Since {{c τ_0 = 3.00 * 10^8 * 2.5 * 10^(-8) = 7.5 m}}, we have {{γ v / c = 18.0 / 7.5 = 2.4 = 12/5}}. Using {{γ^2 - 1 = (12/5)^2 = 144/25}} gives {{γ^2 = 169/25}} ⇒ {{γ = 13/5 = 2.60}}. Assuming {{v = c}} directly traps students into the approximate value {{2.40}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Static equilibrium with wire attached inboard of the tip",
        question:
          "A light rigid pole of length {{3.0 m}} is hinged to a vertical wall and sticks out horizontally. A {{60 N}} lamp hangs from its outer tip, and a light guy wire attached {{2.0 m}} from the wall runs upward to the wall at {{30°}} above the pole. What is the tension in the guy wire?",
        options: ["90 N", "104 N", "180 N", "120 N"],
        answerIndex: 2,
        hints: [
          "Take moments about the wall hinge to eliminate unknown hinge reactions.",
          "Notice the lamp's lever arm is {{3.0 m}} while the guy wire's attachment point is only {{2.0 m}} from the hinge!",
        ],
        explanation:
          "Balancing torques about the hinge: {{T * 2.0 * sin(30°) = 60 * 3.0 = 180 N m}}, so {{T * 1.0 = 180 N}} ⇒ {{T = 180 N}}. Omitting {{sin(30°)}} gives {{90 N}}, using {{cos(30°)}} gives {{104 N}}, and placing the wire at {{3.0 m}} wrongly gives {{120 N}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Negative transformed time for a spacelike event",
        question:
          "An observatory (frame {{S}}) records a radio burst from a distant buoy at {{x = 600 m}} and {{ct = 300 m}} after a probe (frame {{S'}}) flies past the observatory toward the buoy at {{v = 0.80c}} ({{γ = 5/3}}), with {{t = t' = 0}} at the flyby. What time coordinate {{ct'}} does the probe's frame assign to the radio burst?",
        options: ["−300 m", "−180 m", "+300 m", "+1300 m"],
        answerIndex: 0,
        hints: [
          "Apply {{ct' = γ(ct - (v/c)x)}} carefully keeping track of the sign.",
          "Since {{x > ct}}, the radio burst is spacelike separated from the flyby event, so {{ct'}} can genuinely be negative!",
        ],
        explanation:
          "{{ct' = (5/3)(300 - 0.80 * 600) = (5/3)(300 - 480) = (5/3)(-180) = -300 m}}, meaning the radio burst occurred **before** the flyby ({{t' = 0}}) in the probe's frame {{S'}}. Omitting {{γ}} gives {{-180 m}}, dropping the negative sign yields {{+300 m}}, and using a plus sign yields {{+1300 m}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Total rolling kinetic energy converted to elastic potential energy",
        question:
          "A uniform solid cylinder ({{I = (1/2)mR^2}}) of mass {{4.0 kg}} rolls without slipping on a level floor at {{3.0 m s^(-1)}} and compresses a horizontal ideal spring of constant {{600 N m^(-1)}} until it momentarily stops without slipping. What is the maximum compression of the spring?",
        options: ["0.24 m", "0.30 m", "0.35 m", "0.21 m"],
        answerIndex: 1,
        hints: [
          "Both translational and rotational kinetic energy convert into elastic potential energy {{(1/2)kx^2}}.",
          "Evaluate {{E_(k,total) = (1/2)mv^2 (1 + 1/2) = (3/4)mv^2}} first, then solve {{(1/2)kx^2 = E_(k,total)}}.",
        ],
        explanation:
          "Total rolling kinetic energy is {{(3/4)(4.0)(3.0^2) = 27 J}}. Equating to {{(1/2)(600)x^2 = 300 x^2}} gives {{x^2 = 0.09 m^2}} ⇒ {{x = 0.30 m}}. Omitting rotational kinetic energy gives {{0.24 m}}, while using a thin hoop ({{c = 1}}) overestimates compression at {{0.35 m}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Chaining two successive relativistic velocity boosts",
        question:
          "Spaceship A leaves Earth along {{+x}} at {{0.50c}}. Spaceship B leaves Spaceship A along {{+x}} at {{0.50c}} relative to A. Finally, B fires a probe forward along {{+x}} at {{0.50c}} relative to B. What is the speed of the probe relative to Earth (to 3 significant figures)?",
        options: ["0.800c", "1.50c", "0.857c", "0.929c"],
        answerIndex: 3,
        hints: [
          "Apply inverse velocity addition {{u = (u' + v)/(1 + u'v/c^2)}} twice in sequence.",
          "First find B's speed relative to Earth ({{0.800c}}), then combine {{0.800c}} with the probe's {{0.50c}}.",
        ],
        explanation:
          "Step 1 gives B's speed relative to Earth: {{(0.50 + 0.50)/(1 + 0.25) = 0.800c}}. Step 2 gives the probe's speed relative to Earth: {{(0.800 + 0.50)/(1 + 0.800 * 0.50) = 1.30 / 1.40 = 0.929c}}. Stopping after one boost gives {{0.800c}}, while Galilean addition gives the impossible {{1.50c}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Angular momentum conservation for clay striking a pivoted rod",
        question:
          "A uniform thin rod of mass {{3.0 kg}} and length {{2.0 m}} ({{I_(end) = (1/3)ML^2}}) hangs vertically at rest from a frictionless horizontal pivot at its upper end. A {{0.50 kg}} lump of clay moving horizontally at {{12 m s^(-1)}} strikes and sticks to the bottom tip of the rod. What is the angular speed of the rod-and-clay system immediately after impact?",
        options: ["2.0 rad s⁻¹", "3.0 rad s⁻¹", "4.0 rad s⁻¹", "0.86 rad s⁻¹"],
        answerIndex: 0,
        hints: [
          "Conserve angular momentum about the upper pivot: {{L_i = m v L}}.",
          "Include BOTH the rod ({{(1/3)ML^2}}) and the stuck clay ({{mL^2}}) in the total final moment of inertia.",
        ],
        explanation:
          "Initial angular momentum about the pivot is {{L_i = 0.50 * 12 * 2.0 = 12 kg m^2 s^(-1)}}. Final inertia is {{I = (1/3)(3.0)(2.0^2) + 0.50(2.0^2) = 4.0 + 2.0 = 6.0 kg m^2}}, so {{ω = 12 / 6.0 = 2.0 rad s^(-1)}}. Omitting the clay's inertia gives {{3.0 rad s^(-1)}}, while using {{I_(centre) = (1/12)ML^2}} gives {{4.0 rad s^(-1)}}.",
      },
      {
        id: "a2-rotational-relativity-m6-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Maximum reachable proper distance within fixed proper travel time",
        question:
          "A spacecraft flies straight from Earth to a distant nebula at a constant speed where {{γ = 10.0}} ({{v ≈ 0.995c}}). If the one-way journey takes {{5.0 years}} on the astronauts' onboard clocks, approximately what is the **proper distance** to the nebula measured in Earth's frame?",
        options: ["0.50 ly", "5.0 ly", "50 ly", "500 ly"],
        answerIndex: 2,
        hints: [
          "The astronauts' {{5.0 years}} is the **proper time** {{Δt_0}}; find Earth's dilated travel time {{Δt = γ Δt_0}}.",
          "Multiply Earth's travel time by {{v ≈ c}} (or multiply the ship's contracted distance {{≈ 5.0 ly}} by {{γ}}).",
        ],
        explanation:
          "In Earth's frame, the trip lasts {{Δt = γ Δt_0 = 10.0 * 5.0 = 50 years}}, covering a proper distance {{L_0 = v Δt ≈ 0.995c * 50 yr ≈ 50 ly}}. Claiming nothing beyond {{5.0 ly}} is reachable in {{5.0}} ship-years ignores time dilation and length contraction.",
      },
      {
        id: "a2-rotational-relativity-m6-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Instantaneous rotational power P = τω during uniform acceleration",
        question:
          "A flywheel of moment of inertia {{4.0 kg m^2}} starts from rest and accelerates uniformly under a constant net torque of {{12 N m}}. What is the **instantaneous** mechanical power delivered to the flywheel at {{t = 5.0 s}}?",
        options: ["90 W", "180 W", "36 W", "450 W"],
        answerIndex: 1,
        hints: [
          "Find {{α = τ / I}}, then compute the angular velocity {{ω = α t}} at {{t = 5.0 s}}.",
          "Use instantaneous rotational power {{P = τ ω}} (distinct from average power {{E_k / t}}).",
        ],
        explanation:
          "{{α = 12 / 4.0 = 3.0 rad s^(-2)}}, so at {{t = 5.0 s}}, {{ω = 15 rad s^(-1)}} and instantaneous power is {{P = τ ω = 12 * 15 = 180 W}}. Computing average power {{ΔE_k / t = 450 / 5.0}} traps students into {{90 W}}, while {{450 W}} confuses total energy (in J) with power.",
      },
      {
        id: "a2-rotational-relativity-m6-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Symmetric scissoring of ct' and x' preserves light cone",
        question:
          "On a Minkowski spacetime diagram ({{x}} horizontal, {{ct}} vertical), why must the {{ct'}}-axis and the {{x'}}-axis of a moving inertial frame {{S'}} scissor symmetrically inward toward the 45° line by the exact same angle {{θ = tan^(-1)(v/c)}}?",
        options: [
          "So that the Euclidean area of every spacetime rectangle stays constant at {{γ^2}}.",
          "So that events simultaneous in frame {{S}} remain strictly simultaneous in frame {{S'}}.",
          "So that the {{ct'}}-axis and {{x'}}-axis remain perpendicular at {{90°}} on paper.",
          "So that the 45° worldline of a light pulse bisects the angle between the axes and satisfies {{x' = ct'}} in {{S'}}.",
        ],
        answerIndex: 3,
        hints: [
          "What must the equation of a light ray from the origin be in BOTH frame {{S}} and frame {{S'}}?",
          "Which geometric symmetry keeps the 45° line midway between the space and time axes?",
        ],
        explanation:
          "Because Einstein's second postulate requires the speed of light to be {{c}} in {{S'}} as well as {{S}}, the 45° worldline {{x = ct}} must also satisfy {{x' = ct'}}—which holds only when {{ct'}} and {{x'}} close symmetrically around 45° by the same angle {{θ}}. Keeping axes at 90° would rotate the light cone or break invariance of {{c}}.",
      },
    ],
  },
];
