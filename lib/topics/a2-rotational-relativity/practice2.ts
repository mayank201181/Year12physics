import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Rigid Body Mechanics (A.4 HL)
  // =========================================================================
  {
    id: "a2-rotational-relativity-p3",
    title: "Written Paper 3",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-p3-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "torque-rotational-kinematics",
        strategy: "Vector turning effect (N m) vs scalar energy transfer (J)",
        marks: 2,
        question:
          "Distinguish between torque ({{τ = F r sin θ}}) and rotational mechanical work ({{W = τ Δθ}}), explaining why torque is written in N m rather than joules despite sharing identical SI base units.",
        hints: [
          "Compare whether each quantity is a directional turning effect or a scalar energy transfer.",
          "Think about whether a stationary wrench under a force transfers energy even while exerting a torque.",
        ],
        modelAnswer:
          "Torque measures the directional turning effectiveness of a force about an axis (a cross-product moment depending on perpendicular lever arm), which can act even without rotation and is therefore always reported in N m. Rotational work measures scalar energy transferred when a torque acts through an angular displacement (W = τ Δθ), so joules are reserved strictly for energy transfer.",
        markScheme: [
          {
            point: "Identifies torque as a directional turning effect (cross-product moment) acting about an axis, expressed strictly in N m.",
            keywords: ["turning effectiveness", "cross-product", "reported in n m"],
          },
          {
            point: "Identifies rotational work as a scalar energy transfer through an angular displacement, reserving joules exclusively for energy.",
            keywords: ["scalar energy", "energy transfer", "reserved strictly for energy"],
          },
        ],
        commonError:
          "Writing joules (J) as the unit of torque merely because 1 N m = 1 kg m² s⁻² = 1 J, ignoring that torque is a turning moment rather than energy.",
      },
      {
        id: "a2-rotational-relativity-p3-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "torque-rotational-kinematics",
        strategy: "Orthogonal tangential and centripetal acceleration components",
        marks: 3,
        question:
          "A compact disc speeds up uniformly from rest on a motor spindle. Explain why a dust speck near the outer rim experiences two perpendicular linear accelerations simultaneously, stating the formula and physical role of each component.",
        hints: [
          "Separate what changes the **magnitude** (speed) of the speck's velocity from what changes its **direction**.",
          "The tangent to a circle meets the radius at 90°. What does that tell you about the directions of the two accelerations?",
        ],
        modelAnswer:
          "Because the disc has non-zero angular acceleration α, the speck experiences a tangential acceleration a_t = rα directed along the rim tangent that increases its linear speed. Simultaneously, moving along a circular path at angular speed ω requires a radially inward centripetal acceleration a_c = v²/r = ω²r that continually turns the velocity vector inward. The tangent is at right angles to the radius, so these two vectors are orthogonal (their total is √(a_t² + a_c²), not their direct sum).",
        markScheme: [
          {
            point: "States tangential acceleration a_t = rα directed tangentially, responsible for changing linear speed.",
            keywords: ["tangential acceleration", "rα", "linear speed"],
          },
          {
            point: "States centripetal acceleration a_c = v²/r = ω²r directed radially inward, responsible for changing direction.",
            keywords: ["centripetal acceleration", "radially inward", "velocity vector"],
          },
          {
            point: "Explains why both act at once and at right angles: the speck speeds up while it is also turning, and the tangent is perpendicular to the radius (accept: the two components are orthogonal, so they combine by Pythagoras).",
            keywords: ["orthogonal", "direct sum"],
          },
        ],
        commonError:
          "Adding tangential and centripetal accelerations arithmetically (a_t + a_c) or omitting centripetal acceleration whenever angular acceleration α is present.",
      },
      {
        id: "a2-rotational-relativity-p3-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "torque-rotational-kinematics",
        strategy: "Static equilibrium of an overhanging plank and tipping threshold",
        marks: 4,
        question:
          "A uniform horizontal bridge plank of mass {{60.0 kg}} and length {{6.00 m}} rests on two piers: Pier A at the left end ({{x = 0}}) and Pier B at {{x = 4.50 m}}. A {{40.0 kg}} technician stands at the right overhang end ({{x = 6.00 m}}). Taking {{g = 9.81 m s^(-2)}}, determine the upward normal forces {{N_A}} and {{N_B}} exerted by both piers, and state what happens physically if a heavier load causes {{N_A}} to reach zero.",
        hints: [
          "Take moments about Pier A ({{x = 0}}) so {{N_A}} drops out; the uniform plank's weight acts at its midpoint ({{x = 3.00 m}}).",
          "Use vertical equilibrium {{N_A + N_B = W_(plank) + W_(tech)}} to find {{N_A}}, and consider what {{N_A = 0}} signifies physically.",
        ],
        modelAnswer:
          "The plank weight is 60.0 × 9.81 = 588.6 N acting at its geometric centre x = 3.00 m, and the technician's weight is 40.0 × 9.81 = 392.4 N at x = 6.00 m. Taking torques about Pier A (x = 0) gives N_B(4.50) = 588.6(3.00) + 392.4(6.00) = 1765.8 + 2354.4 = 4120.2 N m, so N_B = 915.6 N ≈ 916 N. Vertical equilibrium requires N_A + N_B = 588.6 + 392.4 = 981.0 N, yielding N_A = 981.0 − 915.6 = 65.4 N. When N_A reaches zero, the plank is at its tipping threshold and begins to lift off Pier A, rotating clockwise about Pier B.",
        markScheme: [
          {
            point: "Sets up rotational equilibrium about Pier A (or B) using lever arm 3.00 m for the uniform plank and 6.00 m for the technician.",
            keywords: ["geometric centre", "1765.8", "4120.2"],
          },
          {
            point: "Calculates N_B = 916 N (915.6 N).",
            keywords: ["916 n", "915.6"],
          },
          {
            point: "Applies vertical translational equilibrium (total weight 981.0 N) to obtain N_A = 65.4 N.",
            keywords: ["65.4 n", "981.0"],
          },
          {
            point: "States that N_A = 0 marks the tipping point where the plank lifts off Pier A and rotates clockwise about Pier B.",
            keywords: ["tipping threshold", "lift off", "clockwise about pier b"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid equilibrium setup." },
          { band: "1–2", marks: [1, 2], descriptor: "Sets up either translational or rotational equilibrium with a lever-arm or arithmetic slip." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates both pier reactions (916 N and 65.4 N) and correctly interprets N_A = 0 as the tipping threshold." },
        ],
        commonError:
          "Placing the plank's centre of mass halfway between the two piers (2.25 m) instead of at the plank's true midpoint (3.00 m), or assuming both piers share the weight equally.",
      },
      {
        id: "a2-rotational-relativity-p3-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Unit conversion to rad s⁻¹ and multi-stage rotational SUVAT",
        marks: 4,
        question:
          "An industrial lathe chuck starts from rest and accelerates uniformly to {{900 rev min^(-1)}} in {{6.00 s}}, maintains that steady speed for {{4.00 s}}, and then brakes uniformly to rest in {{4.00 s}}. Calculate (a) its angular acceleration during spin-up in rad s⁻², (b) its angular acceleration during braking in rad s⁻², and (c) the total number of revolutions completed over the {{14.0 s}} cycle.",
        hints: [
          "Convert {{900 rev min^(-1)}} into both rev s⁻¹ (divide by {{60}}) and rad s⁻¹ (multiply by {{2π/60}}).",
          "Find angular displacement in each of the three phases using {{Δθ = (1/2)(ω_i + ω_f)t}} (or trapezoidal area), then divide total radians by {{2π}}.",
        ],
        modelAnswer:
          "First convert the steady speed: f = 900 / 60 = 15.0 rev s⁻¹, giving ω = 2πf = 30π ≈ 94.2 rad s⁻¹. (a) During spin-up, α_1 = (30π − 0) / 6.00 = 5π ≈ +15.7 rad s⁻². (b) During braking, α_2 = (0 − 30π) / 4.00 = −7.5π ≈ −23.6 rad s⁻². (c) Summing the three displacements gives Δθ = ½(30π)(6.00) + (30π)(4.00) + ½(30π)(4.00) = 90π + 120π + 60π = 270π rad (≈ 848 rad). Dividing by 2π yields exactly 135 revolutions (45 + 60 + 30).",
        markScheme: [
          {
            point: "Converts 900 rev min⁻¹ into 30π rad s⁻¹ (94.2 rad s⁻¹) or 15.0 rev s⁻¹.",
            keywords: ["30π", "94.2", "15.0 rev"],
          },
          {
            point: "Calculates spin-up angular acceleration α_1 = 5π ≈ 15.7 rad s⁻².",
            keywords: ["15.7", "5π"],
          },
          {
            point: "Calculates braking angular acceleration α_2 = −7.5π ≈ −23.6 rad s⁻² (with negative sign).",
            keywords: ["-23.6", "-7.5π"],
          },
          {
            point: "Computes total angular displacement 270π rad and converts to 135 revolutions.",
            keywords: ["270π", "135 revolutions"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid conversions or kinematic calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Converts rpm correctly or computes accelerations without completing the multi-phase revolution total." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately determines both signed angular accelerations (15.7 and −23.6 rad s⁻²) and total revolutions (135)." },
        ],
        commonError:
          "Plugging 900 rev min⁻¹ straight into rotational SUVAT without converting to rad s⁻¹, omitting the minus sign on braking acceleration, or quoting 848 rad instead of dividing by 2π for revolutions.",
      },
      {
        id: "a2-rotational-relativity-p3-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Experimental distinction using mass distribution and I = Σmr²",
        marks: 4,
        question:
          "Two painted metal cylinders have identical total mass {{M}} and identical outer radius {{R}}, but Cylinder P is solid aluminium while Cylinder Q is a thin-walled hollow steel shell. Without scratching or weighing them separately, explain how you could distinguish them experimentally using rotational motion, justifying your prediction quantitatively.",
        hints: [
          "Design a rolling race down an incline (or apply equal torques on low-friction axles).",
          "Compare {{I = (1/2)MR^2}} for the solid cylinder with {{I = MR^2}} for the thin hollow shell using {{I = Σ m_i r_i^2}}.",
        ],
        modelAnswer:
          "Release both cylinders simultaneously from rest at the top of the same rough ramp so they roll without slipping down vertical height h. From I = Σm_i r_i², hollow shell Q concentrates its mass at the maximum outer radius R, giving a larger moment of inertia I_Q = MR² (shape factor c = 1) than solid cylinder P, whose mass is distributed evenly down to the axis with I_P = ½MR² (shape factor c = ½). Conservation of energy mgh = ½Mv²(1 + c) gives bottom speeds v_P = √(4gh/3) versus v_Q = √(gh) (and downhill accelerations (2/3)g sin θ versus (1/2)g sin θ). Therefore solid cylinder P commits a smaller share of energy to spin, accelerates faster, and reliably wins the race to the bottom.",
        markScheme: [
          {
            point: "Proposes a valid rotational test such as racing both from rest down an identical rough incline without slipping.",
            keywords: ["rough ramp", "same rough", "simultaneously from rest"],
          },
          {
            point: "Uses I = Σm_i r_i² to contrast mass distribution: hollow Q has I_Q = MR² whereas solid P has I_P = ½MR².",
            keywords: ["outer radius", "mr²", "½mr²", "1/2"],
          },
          {
            point: "Quantifies the rolling speeds √(4gh/3) vs √(gh) or accelerations (2/3)g sin θ vs (1/2)g sin θ (or α_P = 2α_Q under equal torque).",
            keywords: ["4gh/3", "2/3", "smaller share"],
          },
          {
            point: "Concludes solid cylinder P accelerates faster and wins the race to identify the two cylinders.",
            keywords: ["wins the race", "accelerates faster"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No viable rotational method proposed." },
          { band: "1–2", marks: [1, 2], descriptor: "Proposes a rolling test and identifies which cylinder wins, but lacks quantitative moment-of-inertia comparison." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly links mass distribution (I_P = ½MR² vs I_Q = MR²) to quantitative speed or acceleration expressions and identifies Cylinder P as the winner." },
        ],
        commonError:
          "Predicting a tie because both cylinders have identical total mass M and outer radius R, forgetting that radial mass distribution determines the shape factor c = I/(MR²).",
      },
      {
        id: "a2-rotational-relativity-p3-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Conservation of angular momentum and non-conservation of KE",
        marks: 4,
        question:
          "A carousel platform (uniform solid disc, {{I = (1/2)MR^2}}) of mass {{160 kg}} and radius {{2.50 m}} rotates freely at {{1.80 rad s^(-1)}} with zero axle friction. A {{40.0 kg}} rider initially standing at the centre walks radially outward to the outer rim ({{r = 2.50 m}}). Calculate (a) the new angular velocity of the carousel, and (b) the change in rotational kinetic energy of the system, identifying where the energy difference goes.",
        hints: [
          "Compute {{I_1}} with the rider at {{r = 0}} and {{I_2}} with the rider treated as a point mass {{mR^2}} at the rim.",
          "Apply {{I_1 ω_1 = I_2 ω_2}}, then compare {{E_(k,2) = (1/2)I_2 ω_2^2}} with {{E_(k,1) = (1/2)I_1 ω_1^2}}.",
        ],
        modelAnswer:
          "Initially the rider sits on the axis (r = 0), so I_1 = I_disc = ½(160)(2.50)² = 500 kg m². At the outer rim, the rider adds point-mass inertia I_rider = 40.0(2.50)² = 250 kg m², giving I_2 = 500 + 250 = 750 kg m². (a) With zero external torque, angular momentum is conserved: 500(1.80) = 750 ω_2, giving ω_2 = 900 / 750 = 1.20 rad s⁻¹. (b) Initial rotational kinetic energy is E_k1 = ½(500)(1.80)² = 810 J, and final energy is E_k2 = ½(750)(1.20)² = 540 J, so ΔE_k = 540 − 810 = −270 J. The missing 270 J is dissipated as internal thermal energy through negative work done by the rider's muscles and shoe friction controlling the outward walk.",
        markScheme: [
          {
            point: "Calculates I_1 = 500 kg m² and I_2 = 750 kg m² (adding point-mass term mR² = 250 kg m²).",
            keywords: ["500 kg", "250 kg", "750 kg"],
          },
          {
            point: "Conserves angular momentum I_1 ω_1 = I_2 ω_2 to obtain ω_2 = 1.20 rad s⁻¹.",
            keywords: ["1.20 rad", "900 / 750"],
          },
          {
            point: "Computes E_k1 = 810 J, E_k2 = 540 J, and change ΔE_k = −270 J.",
            keywords: ["810 j", "540 j", "-270 j"],
          },
          {
            point: "Explains the 270 J decrease becomes internal thermal energy via negative work by the rider's muscles and friction.",
            keywords: ["thermal energy", "negative work", "muscles"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid rotational momentum or energy calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes I_1 and ω_2 correctly, or includes a factor-of-½ error on the rider's inertia." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately finds ω_2 = 1.20 rad s⁻¹, ΔE_k = −270 J, and identifies muscle/frictional dissipation as the energy sink." },
        ],
        commonError:
          "Treating the rider as a uniform disc (½mR² = 125 kg m²) instead of a point mass (mR² = 250 kg m²), or assuming rotational kinetic energy must stay unchanged because L is conserved.",
      },
      {
        id: "a2-rotational-relativity-p3-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Area under torque–time graph and rotational work–energy theorem",
        marks: 4,
        question:
          "A heavy flywheel of moment of inertia {{5.00 kg m^2}} initially spins at {{4.00 rad s^(-1)}}. A motor applies a net torque that rises linearly from {{0 N m}} at {{t = 0}} to {{20.0 N m}} at {{t = 3.00 s}}, stays constant at {{20.0 N m}} until {{t = 7.00 s}}, and drops linearly back to {{0 N m}} at {{t = 9.00 s}}. Calculate (a) the total angular impulse delivered to the flywheel, (b) its final angular speed at {{t = 9.00 s}}, and (c) the total mechanical work done by the motor.",
        hints: [
          "Angular impulse {{ΔL}} equals the total trapezoidal area under the torque–time graph.",
          "Add {{Δω = ΔL / I}} to the initial {{4.00 rad s^(-1)}}, then evaluate {{W = ΔE_k = (1/2)I(ω_f^2 - ω_i^2)}}.",
        ],
        modelAnswer:
          "(a) Angular impulse equals the area under the torque–time graph, which splits into a 3.00 s rising triangle (½ × 3.00 × 20.0 = 30.0 N m s), a 4.00 s constant plateau (4.00 × 20.0 = 80.0 N m s), and a 2.00 s falling triangle (½ × 2.00 × 20.0 = 20.0 N m s), giving total ΔL = 30.0 + 80.0 + 20.0 = 130 N m s. (b) Since ΔL = I(ω_f − ω_i), Δω = 130 / 5.00 = 26.0 rad s⁻¹, so ω_f = 4.00 + 26.0 = 30.0 rad s⁻¹. (c) By the rotational work–energy theorem, W = ½I(ω_f² − ω_i²) = ½(5.00)(30.0² − 4.00²) = 2.50(900 − 16) = 2210 J.",
        markScheme: [
          {
            point: "Identifies angular impulse as area under the torque–time graph with ramp (30.0), plateau (80.0), and decay (20.0) segments.",
            keywords: ["30.0", "80.0", "20.0", "area under"],
          },
          {
            point: "Sums segments to find total angular impulse ΔL = 130 N m s.",
            keywords: ["130 n m s", "130 kg"],
          },
          {
            point: "Adds Δω = 26.0 rad s⁻¹ to initial speed 4.00 rad s⁻¹ to obtain ω_f = 30.0 rad s⁻¹.",
            keywords: ["26.0", "30.0 rad"],
          },
          {
            point: "Applies W = ½I(ω_f² − ω_i²) to obtain mechanical work W = 2210 J.",
            keywords: ["2210 j", "900 - 16"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid impulse or energy calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds the impulse area correctly but forgets initial ω_i or miscalculates work." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates ΔL = 130 N m s, ω_f = 30.0 rad s⁻¹, and W = 2210 J." },
        ],
        commonError:
          "Forgetting to add the initial angular velocity (4.00 rad s⁻¹) when solving for ω_f, or evaluating work as ½I(Δω)² = 1690 J instead of ½I(ω_f² − ω_i²).",
      },
      {
        id: "a2-rotational-relativity-p3-q08",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Derive",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Coupled rolling dynamics and maximum no-slip incline angle",
        marks: 5,
        question:
          "A uniform thin hollow spherical shell ({{I = (2/3)mR^2}}) rolls without slipping down a rough plane inclined at angle {{θ}} to the horizontal. (a) Derive expressions for its centre-of-mass acceleration {{a}} and the static friction force {{f_s}} in terms of {{m}}, {{g}}, and {{θ}}. (b) Determine the maximum incline angle {{θ_(max)}} for rolling without slipping if the coefficient of static friction is {{μ_s = 0.40}}.",
        hints: [
          "Couple Newton's 2nd law down the plane ({{mg sin θ - f_s = ma}}) with rotation about the centre ({{f_s R = Iα}}) via {{a = Rα}}.",
          "Impose the static friction limit {{f_s <= μ_s mg cos θ}} to solve for {{tan θ_(max)}}.",
        ],
        modelAnswer:
          "(a) Along the slope, Newton's second law gives mg sin θ − f_s = ma. About the shell's centre of mass, static friction provides the sole torque: f_s R = Iα = (2/3)mR²(a/R), which simplifies directly to f_s = (2/3)ma. Substituting into the translational equation yields mg sin θ = (5/3)ma, hence a = (3/5)g sin θ. Substituting back gives f_s = (2/3)m(3/5)g sin θ = (2/5)mg sin θ. (b) Since the normal force is N = mg cos θ, preventing slipping requires f_s ≤ μ_s mg cos θ, giving (2/5)mg sin θ ≤ μ_s mg cos θ, or tan θ ≤ (5/2)μ_s. For μ_s = 0.40, tan θ_max = 2.5 × 0.40 = 1.00, so θ_max = 45.0°.",
        markScheme: [
          {
            point: "Writes translational equation mg sin θ − f_s = ma down the incline.",
            keywords: ["mg sin", "- f_s = ma"],
          },
          {
            point: "Applies f_s R = (2/3)mR²(a/R) with no-slip link a = Rα to obtain f_s = (2/3)ma.",
            keywords: ["sole torque", "(2/3)ma"],
          },
          {
            point: "Derives centre-of-mass acceleration a = (3/5)g sin θ.",
            keywords: ["(3/5)g", "(5/3)ma"],
          },
          {
            point: "Substitutes back to derive f_s = (2/5)mg sin θ.",
            keywords: ["(2/5)mg"],
          },
          {
            point: "Applies f_s ≤ μ_s mg cos θ to get tan θ_max = (5/2)μ_s = 1.00 and θ_max = 45.0°.",
            keywords: ["mg cos", "1.00", "45.0°"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid dynamic equations." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes translational or rotational equation alone without solving the coupled system." },
          { band: "3–4", marks: [3, 4], descriptor: "Derives a = (3/5)g sin θ and f_s = (2/5)mg sin θ accurately, with an incomplete angle threshold." },
          { band: "5", marks: [5, 5], descriptor: "Rigorous derivation of a, f_s, and the exact threshold θ_max = 45.0°." },
        ],
        commonError:
          "Taking maximum static friction as μ_s mg instead of μ_s mg cos θ on an inclined plane, or forgetting to divide α by R when substituting into Iα.",
      },
      {
        id: "a2-rotational-relativity-p3-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "torque-rotational-kinematics",
        strategy: "Full 2D static equilibrium including vector hinge reaction",
        marks: 5,
        question:
          "A uniform boom of mass {{24.0 kg}} and length {{5.00 m}} projects horizontally from a vertical wall at hinge P. A {{16.0 kg}} crate hangs from its outer tip. A light steel cable runs from a wall anchor {{3.00 m}} vertically above P to a bracket mounted {{4.00 m}} along the boom from P. Taking {{g = 9.81 m s^(-2)}}, calculate (a) the tension {{T}} in the cable, and (b) the magnitude and direction of the total reaction force exerted by hinge P on the boom.",
        hints: [
          "Notice the 3–4–5 right triangle formed by the wall, boom bracket, and cable: {{sin φ = 3/5 = 0.60}} and {{cos φ = 4/5 = 0.80}}.",
          "Take moments about P to find {{T}}, then use {{ΣF_x = 0}} and {{ΣF_y = 0}} to find horizontal {{H}} and vertical {{V}} hinge components.",
        ],
        modelAnswer:
          "From the 3.00 m–4.00 m–5.00 m right triangle, the cable angle φ above horizontal satisfies sin φ = 0.60 and cos φ = 0.80. Boom weight is 24.0 × 9.81 = 235.44 N at 2.50 m, and crate weight is 16.0 × 9.81 = 156.96 N at 5.00 m. (a) Balancing torques about hinge P: T(4.00)(0.60) = 235.44(2.50) + 156.96(5.00) = 588.6 + 784.8 = 1373.4 N m, so 2.40 T = 1373.4 ⇒ T = 572.25 N ≈ 572 N. (b) Horizontal equilibrium gives H = T cos φ = 572.25(0.80) = 457.8 N (away from the wall). Vertical equilibrium gives V = (235.44 + 156.96) − T sin φ = 392.40 − 343.35 = +49.05 N (upward). Combining orthogonally: R = √(457.8² + 49.05²) = 460.4 N ≈ 460 N at angle tan⁻¹(49.05 / 457.8) = 6.1° above horizontal, directed away from the wall.",
        markScheme: [
          {
            point: "Identifies cable geometry (sin φ = 0.60, cos φ = 0.80) and sets up torque equilibrium about P (2.40 T = 1373.4 N m).",
            keywords: ["0.60", "0.80", "1373.4"],
          },
          {
            point: "Calculates cable tension T = 572 N (572.25 N).",
            keywords: ["572 n", "572.25"],
          },
          {
            point: "Calculates horizontal hinge component H = T cos φ = 458 N (457.8 N) directed away from the wall.",
            keywords: ["457.8", "458"],
          },
          {
            point: "Calculates vertical hinge component V = 49.1 N (49.05 N) upward.",
            keywords: ["49.05", "49.1", "343.35"],
          },
          {
            point: "Combines H and V via Pythagoras and inverse tangent to give 460 N at 6.1° above horizontal.",
            keywords: ["460 n", "460.4", "6.1°"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid equilibrium calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds the cable tension T with minor errors, without resolving hinge reactions." },
          { band: "3–4", marks: [3, 4], descriptor: "Calculates T, H, and V accurately, but omits vector combination or direction angle." },
          { band: "5", marks: [5, 5], descriptor: "Complete, accurate 2D equilibrium solution giving T = 572 N and hinge reaction 460 N at 6.1° above horizontal." },
        ],
        commonError:
          "Assuming the hinge reaction acts purely vertically or along the cable line, or using lever arm 5.00 m instead of 4.00 m for the cable bracket.",
      },
      {
        id: "a2-rotational-relativity-p3-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "moment-inertia-angular-momentum",
        strategy: "Coupled falling mass and hollow drum via dynamics and energy",
        marks: 6,
        question:
          "A light inextensible cord is wrapped without slipping around a thin hollow cylindrical drum ({{I = MR^2}}) of mass {{6.00 kg}} and radius {{0.25 m}} mounted on a fixed frictionless horizontal axle. A {{4.00 kg}} block hangs vertically from the free end of the cord and is released from rest {{2.50 m}} above the floor. Taking {{g = 9.81 m s^(-2)}}, (a) derive and calculate the downward acceleration {{a}} of the block and the tension {{T}} in the cord, (b) calculate the block's speed just before hitting the floor, and (c) verify this impact speed independently using conservation of energy, stating the percentage of gravitational potential energy transferred to drum rotation.",
        hints: [
          "Write {{mg - T = ma}} for the falling block and {{T R = MR^2 (a/R)}} for the hollow drum to eliminate {{T}}.",
          "For part (c), equate {{mgh}} to {{(1/2)mv^2 + (1/2)Iω^2}} using {{ω = v/R}}.",
        ],
        modelAnswer:
          "(a) For the falling block, mg − T = ma. For the hollow drum (I = MR²), cord tension creates torque TR = Iα = MR²(a/R), giving T = Ma. Eliminating T yields mg = (m + M)a, so a = mg / (m + M) = (4.00 × 9.81) / (4.00 + 6.00) = 39.24 / 10.0 = 3.92 m s⁻². The cord tension is T = Ma = 6.00 × 3.924 = 23.5 N. (b) From rest over h = 2.50 m, kinematics gives v = √(2ah) = √(2 × 3.924 × 2.50) = √19.62 = 4.43 m s⁻¹. (c) Independently by energy conservation, mgh = ½mv² + ½Iω² = ½mv² + ½MR²(v/R)² = ½(m + M)v². With mgh = 4.00 × 9.81 × 2.50 = 98.1 J, v = √(2 × 98.1 / 10.0) = 4.43 m s⁻¹, matching part (b). The drum's rotational kinetic energy share is M / (m + M) = 6.00 / 10.0 = 60% (58.9 J out of 98.1 J).",
        markScheme: [
          {
            point: "Sets up coupled equations mg − T = ma and TR = MR²(a/R) ⇒ T = Ma.",
            keywords: ["t = ma", "mg - t = ma"],
          },
          {
            point: "Derives a = mg/(m + M) and calculates a = 3.92 m s⁻².",
            keywords: ["3.92 m", "39.24 / 10.0"],
          },
          {
            point: "Calculates cord tension T = 23.5 N.",
            keywords: ["23.5 n", "23.54"],
          },
          {
            point: "Uses v² = 2ah to obtain impact speed v = 4.43 m s⁻¹.",
            keywords: ["4.43 m", "19.62"],
          },
          {
            point: "Independently writes mgh = ½mv² + ½MR²(v/R)² (98.1 J) to confirm v = 4.43 m s⁻¹.",
            keywords: ["98.1 j", "matching part"],
          },
          {
            point: "Calculates the rotational energy fraction as 60% (58.9 J).",
            keywords: ["60%", "58.9 j"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid dynamics or energy equations." },
          { band: "1–2", marks: [1, 2], descriptor: "Sets up block or drum equation alone, or erroneously sets T = mg." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly derives a, T, and v via dynamics, with incomplete energy verification or percentage share." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete analysis matching dynamics (a = 3.92 m s⁻², T = 23.5 N, v = 4.43 m s⁻¹) with independent energy conservation and 60% rotational share." },
        ],
        commonError:
          "Setting cord tension equal to block weight (T = mg = 39.2 N), which implies zero acceleration, or substituting I = ½MR² for a thin hollow cylindrical drum instead of MR².",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Special Relativity & Spacetime (A.5 HL)
  // =========================================================================
  {
    id: "a2-rotational-relativity-p4",
    title: "Written Paper 4",
    level: "HL",
    questions: [
      {
        id: "a2-rotational-relativity-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Define",
        guideRef: "galilean-special-relativity",
        strategy: "Operational definitions and extrema of proper time and proper length",
        marks: 2,
        question:
          "Define **proper time interval** ({{Δt_0}}) and **proper length** ({{L_0}}) in special relativity, stating for each whether it is the shortest or longest measurement obtained across all inertial reference frames.",
        hints: [
          "Think about how many clocks measure {{Δt_0}}, and whether the object is moving or stationary when measuring {{L_0}}.",
          "Check {{Δt = γ Δt_0}} and {{L = L_0 / γ}} with {{γ >= 1}} to verify shortest vs longest.",
        ],
        modelAnswer:
          "The proper time interval Δt₀ between two events is the duration recorded in the inertial frame where both events happen at the exact same spatial position (using a single clock present at both), and since Δt = γΔt₀ with γ ≥ 1, it is always the shortest possible time interval. The proper length L₀ of an object is measured in the inertial frame where the object is stationary (its rest frame), and since L = L₀/γ, it is always the longest possible measured length.",
        markScheme: [
          {
            point: "Defines proper time Δt₀ as measured by a single clock where both events occur at the same location, and identifies it as the shortest interval.",
            keywords: ["single clock", "same spatial position", "shortest"],
          },
          {
            point: "Defines proper length L₀ as measured in the object's rest frame (stationary), and identifies it as the longest length.",
            keywords: ["rest frame", "stationary", "longest"],
          },
        ],
        commonError:
          "Defining proper time or length as whichever measurement an observer on Earth takes, or mistakenly claiming proper length is the shortest length.",
      },
      {
        id: "a2-rotational-relativity-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "galilean-special-relativity",
        strategy: "Directional length contraction on 3D volume",
        marks: 3,
        question:
          "A rectangular spacecraft cabin of proper length {{12.0 m}}, width {{4.0 m}}, and height {{3.0 m}} flies lengthwise past an orbital station at {{0.80c}} ({{γ = 5/3}}). Calculate the cabin's dimensions and volume measured by station observers, and explain why two of its three dimensions do not contract.",
        hints: [
          "Apply {{L = L_0 / γ}} solely along the direction parallel to velocity.",
          "Consider what happens to coordinates perpendicular to the relative velocity vector.",
        ],
        modelAnswer:
          "Only the lengthwise edge lying parallel to the velocity vector contracts: L = L₀ / γ = 12.0 / (5/3) = 7.20 m. The transverse width (4.0 m) and height (3.0 m) remain strictly unchanged because relativistic length contraction acts exclusively parallel to the direction of relative motion (perpendicular coordinates are invariant between inertial frames). Consequently, station observers measure the cabin volume as V = 7.20 × 4.0 × 3.0 = 86.4 m³ (reduced by a single factor of γ from 144 m³).",
        markScheme: [
          {
            point: "Calculates the contracted lengthwise dimension L = 12.0 / (5/3) = 7.20 m.",
            keywords: ["7.20 m"],
          },
          {
            point: "States width (4.0 m) and height (3.0 m) stay unchanged because length contraction acts exclusively parallel to motion.",
            keywords: ["exclusively parallel", "transverse", "strictly unchanged"],
          },
          {
            point: "Calculates the station-frame volume as 86.4 m³.",
            keywords: ["86.4 m"],
          },
        ],
        commonError:
          "Contracting all three dimensions by γ to give V = V₀/γ³ = 31.1 m³, instead of contracting only the dimension parallel to velocity (V₀/γ).",
      },
      {
        id: "a2-rotational-relativity-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "galilean-special-relativity",
        strategy: "Consistency of time dilation and length contraction on a stellar voyage",
        marks: 4,
        question:
          "An astronaut flies at constant speed {{v = 0.60c}} ({{γ = 1.25}}) from Earth to an outpost situated at a proper distance of {{9.00 ly}} from Earth. (a) Calculate the journey duration measured by Earth clocks. (b) Calculate the duration recorded on the astronaut's wristwatch, justifying why it is the proper time. (c) Calculate the Earth-to-outpost distance measured in the spacecraft's frame and verify it agrees with part (b).",
        hints: [
          "In Earth's frame, both endpoints are stationary {{9.00 ly}} apart, so {{Δt = L_0 / v}}.",
          "The astronaut's wristwatch is present at both departure and arrival, so it measures {{Δt_0 = Δt / γ}}; contract {{L_0}} by {{γ}} for part (c).",
        ],
        modelAnswer:
          "(a) In Earth's frame, the ship covers proper distance 9.00 ly at 0.60c, taking Δt = 9.00 / 0.60 = 15.0 years. (b) The astronaut's wristwatch is a single clock present at both Earth departure and outpost arrival (same spatial coordinate in the ship frame), so it measures proper time Δt₀ = Δt / γ = 15.0 / 1.25 = 12.0 years. (c) In the spacecraft's rest frame, the 9.00 ly separation rushes past at 0.60c and contracts to L = L₀ / γ = 9.00 / 1.25 = 7.20 ly. Dividing this contracted distance by speed gives 7.20 / 0.60 = 12.0 years, confirming complete consistency between both frames.",
        markScheme: [
          {
            point: "Calculates Earth-frame duration Δt = 9.00 / 0.60 = 15.0 years.",
            keywords: ["15.0 years", "15 years"],
          },
          {
            point: "Justifies wristwatch as a single clock at both departure and arrival, obtaining proper time Δt₀ = 12.0 years.",
            keywords: ["single clock", "12.0 years"],
          },
          {
            point: "Calculates contracted distance in the spacecraft frame: L = 9.00 / 1.25 = 7.20 ly.",
            keywords: ["7.20 ly"],
          },
          {
            point: "Verifies 7.20 ly / 0.60c = 12.0 years, confirming agreement with part (b).",
            keywords: ["7.20 / 0.60", "consistency"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid relativistic calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds Earth travel time correctly but multiplies by γ instead of dividing for the ship clock." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates 15.0 yr, 12.0 yr (with proper-time justification), and 7.20 ly with cross-verification." },
        ],
        commonError:
          "Treating Earth's 15.0 years as proper time and multiplying by γ to obtain 18.75 years for the astronaut, forgetting that Earth needs two separated clocks whereas the ship uses one.",
      },
      {
        id: "a2-rotational-relativity-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "galilean-special-relativity",
        strategy: "Relativistic vs Newtonian radioactive survival in a beamline",
        marks: 4,
        question:
          "A beam of {{3200}} unstable particles with proper half-life {{1.20 * 10^(-8) s}} travels down a {{14.4 m}} laboratory decay tunnel at {{v = 0.80c}} ({{γ = 5/3}}). Taking {{c = 3.00 * 10^8 m s^(-1)}}, calculate how many particles survive to the end of the tunnel, and compare this with the classical Newtonian prediction that ignores time dilation.",
        hints: [
          "Find the laboratory transit time using {{t = L_0 / v}} with {{v = 0.80 * 3.00 * 10^8 = 2.40 * 10^8 m s^(-1)}}.",
          "Compare the number of **dilated** half-lives ({{T_(1/2) = γ T_(1/2,0)}}) against the number of un-dilated classical half-lives.",
        ],
        modelAnswer:
          "At v = 0.80 × 3.00 × 10⁸ = 2.40 × 10⁸ m s⁻¹, the laboratory transit time is t = 14.4 / (2.40 × 10⁸) = 6.00 × 10⁻⁸ s. Because the particles move relative to the laboratory, their half-life dilates to T_1/2 = γ T_1/2,0 = (5/3)(1.20 × 10⁻⁸) = 2.00 × 10⁻⁸ s. Thus exactly 6.00 / 2.00 = 3 dilated half-lives elapse (confirmed in the particles' own frame where the tunnel contracts to 8.64 m, taking 3.60 × 10⁻⁸ s = 3 proper half-lives), leaving N = 3200 × (½)³ = 400 surviving particles. Classically without time dilation, 6.00 / 1.20 = 5 half-lives would pass, leaving only 3200 × (½)⁵ = 100 particles—so special relativity predicts four times as many survivors.",
        markScheme: [
          {
            point: "Calculates laboratory transit time t = 14.4 / (2.40 × 10⁸) = 6.00 × 10⁻⁸ s.",
            keywords: ["2.40", "6.00"],
          },
          {
            point: "Calculates dilated half-life T_1/2 = 2.00 × 10⁻⁸ s (or contracted tunnel 8.64 m giving 3.60 × 10⁻⁸ s).",
            keywords: ["2.00", "8.64 m", "3.60"],
          },
          {
            point: "Determines 3 relativistic half-lives and calculates 400 surviving particles.",
            keywords: ["3 dilated", "400"],
          },
          {
            point: "Calculates classical prediction of 5 half-lives leaving 100 particles (four times fewer).",
            keywords: ["5 half-lives", "100 particles", "four times"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid transit-time or decay calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds transit time or classical count correctly without accurate relativistic half-life scaling." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately contrasts relativistic survival (400 particles, 3 half-lives) against classical survival (100 particles, 5 half-lives)." },
        ],
        commonError:
          "Using speed c instead of v = 0.80c to find transit time, or applying both dilated half-life AND contracted tunnel length simultaneously in the same frame (double-counting γ).",
      },
      {
        id: "a2-rotational-relativity-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Closing speed vs relativistic relative velocity",
        marks: 4,
        question:
          "In a space station's inertial frame {{S}}, patrol vessel A moves along {{+x}} at {{+0.60c}} while asteroid probe B approaches along {{-x}} at {{-0.75c}}. (a) Calculate the closing speed between A and B measured by station observers. (b) Using relativistic velocity addition, calculate the speed of probe B measured aboard vessel A. (c) Explain why the result in (a) does not violate Einstein's second postulate.",
        hints: [
          "In a single third-party frame {{S}}, the gap shrinks at rate {{|u_A - u_B|}}.",
          "For vessel A's rest frame ({{v = +0.60c}}, {{u = -0.75c}}), substitute signed values into {{u' = (u - v) / (1 - uv/c^2)}}.",
        ],
        modelAnswer:
          "(a) In the station's frame S, the geometric distance separating A and B shrinks at a closing rate of 0.60c + 0.75c = 1.35c. (b) Transforming into vessel A's rest frame (v = +0.60c) with u = −0.75c gives u' = (−0.75c − 0.60c) / (1 − (−0.75)(0.60)) = −1.35c / (1 + 0.45) = −1.35c / 1.45 = −0.931c, so vessel A measures probe B approaching at 0.931c. (c) The 1.35c figure does not break Einstein's postulate because it is merely the rate at which a third-party gap closes—no single object, signal, or piece of energy travels faster than c in any inertial frame.",
        markScheme: [
          {
            point: "Calculates station-frame closing rate as 1.35c.",
            keywords: ["1.35c"],
          },
          {
            point: "Substitutes signed values v = +0.60c and u = −0.75c into u' = (u − v)/(1 − uv/c²).",
            keywords: ["1 + 0.45", "1.45"],
          },
          {
            point: "Evaluates u' = −0.931c (speed 0.931c).",
            keywords: ["0.931c"],
          },
          {
            point: "Explains 1.35c is a third-party gap-closing rate rather than the speed of any physical object or signal exceeding c.",
            keywords: ["third-party", "no single object", "faster than c"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid calculation or relativistic explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes closing speed or writes velocity addition with a sign error." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates 1.35c and 0.931c and clearly distinguishes third-party closing rate from physical object velocity." },
        ],
        commonError:
          "Dropping the minus sign on u = −0.75c in the denominator (writing 1 − 0.45 = 0.55 instead of 1 + 0.45 = 1.45), which produces an impossible speed exceeding c.",
      },
      {
        id: "a2-rotational-relativity-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Lorentz coordinate transformation and interval invariance check",
        marks: 4,
        question:
          "Frame {{S'}} moves at {{v = 0.80c}} ({{γ = 5/3}}) along {{+x}} relative to frame {{S}}, with origins coinciding at {{t = t' = 0}}. Event E occurs at {{x = 450 m}} and {{ct = 600 m}} in frame {{S}}. (a) Use the Lorentz transformations to calculate the coordinates {{(x', ct')}} of Event E in frame {{S'}}. (b) Compute the spacetime interval {{(Δs)^2}} between the origin and Event E in BOTH frames to verify invariance.",
        hints: [
          "Write both Lorentz equations symmetrically using {{ct}}: {{x' = γ(x - (v/c)ct)}} and {{ct' = γ(ct - (v/c)x)}}.",
          "Check {{(Δs)^2 = (ct)^2 - x^2}} in {{S}} and {{(ct')^2 - (x')^2}} in {{S'}}.",
        ],
        modelAnswer:
          "(a) Substituting γ = 5/3 and v/c = 0.80 into the Lorentz transformations gives x' = (5/3)(450 − 0.80 × 600) = (5/3)(450 − 480) = (5/3)(−30) = −50 m, and ct' = (5/3)(600 − 0.80 × 450) = (5/3)(600 − 360) = (5/3)(240) = 400 m. (b) In frame S, (Δs)² = 600² − 450² = 360 000 − 202 500 = 157 500 m² (1.575 × 10⁵ m²). In frame S', (Δs')² = 400² − (−50)² = 160 000 − 2500 = 157 500 m² (1.575 × 10⁵ m²). Both frames yield the identical value, confirming Lorentz invariance.",
        markScheme: [
          {
            point: "Applies x' = γ(x − (v/c)ct) correctly to obtain x' = −50 m.",
            keywords: ["-50 m", "-30"],
          },
          {
            point: "Applies ct' = γ(ct − (v/c)x) correctly to obtain ct' = 400 m.",
            keywords: ["400 m", "240"],
          },
          {
            point: "Computes (Δs)² = 600² − 450² = 157 500 m² (1.575 × 10⁵ m²) in frame S.",
            keywords: ["360 000", "202 500", "157 500"],
          },
          {
            point: "Computes (Δs')² = 400² − (−50)² = 157 500 m² in frame S', confirming invariance.",
            keywords: ["160 000", "2500", "identical value"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Lorentz transformations." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes one coordinate accurately or omits γ." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately finds x' = −50 m, ct' = 400 m, and verifies (Δs)² = 1.575 × 10⁵ m² in both frames." },
        ],
        commonError:
          "Dropping the minus sign on x' = −50 m, forgetting to multiply by γ = 5/3, or adding (ct)² + x² instead of subtracting when verifying the spacetime interval.",
      },
      {
        id: "a2-rotational-relativity-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Algebraic invariance of c and Galilean low-speed limit",
        marks: 4,
        question:
          "Starting from the relativistic velocity transformation {{u' = (u - v) / (1 - uv/c^2)}}, (a) prove algebraically that a light ray travelling at either {{u = +c}} or {{u = -c}} in frame {{S}} is measured to have speed {{c}} in frame {{S'}}, and (b) show how the equation reduces to Galilean velocity addition when {{|u|, |v| ≪ c}}.",
        hints: [
          "Substitute {{u = +c}} and factor {{c}} out of the denominator {{1 - v/c = (c - v)/c}}.",
          "Repeat for {{u = -c}}, then examine the magnitude of {{uv / c^2}} at everyday speeds.",
        ],
        modelAnswer:
          "(a) Setting u = +c yields u' = (c − v) / (1 − cv/c²) = (c − v) / (1 − v/c) = c(c − v) / (c − v) = +c, since c − v ≠ 0 for any frame with |v| < c. Setting u = −c yields u' = (−c − v) / (1 − (−c)v/c²) = −(c + v) / (1 + v/c) = −c(c + v) / (c + v) = −c, so light travelling in either direction has invariant speed c in S'. (b) In the everyday regime where |u| ≪ c and |v| ≪ c, the dimensionless ratio uv/c² becomes vanishingly close to zero, so the denominator 1 − uv/c² approaches 1, smoothly recovering the classical Galilean formula u' = u − v.",
        markScheme: [
          {
            point: "Substitutes u = +c and cancels (c − v) cleanly to prove u' = +c.",
            keywords: ["c(c - v)", "1 - v/c"],
          },
          {
            point: "Substitutes u = −c and cancels (c + v) cleanly to prove u' = −c (speed c).",
            keywords: ["-c(c + v)", "1 + v/c"],
          },
          {
            point: "States that for speeds far below c, the correction term uv/c² is negligible compared with 1.",
            keywords: ["uv/c²", "vanishingly close"],
          },
          {
            point: "Shows the denominator approaches 1, recovering the classical Galilean formula u' = u − v.",
            keywords: ["approaches 1", "u' = u - v"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No algebraic proof attempted." },
          { band: "1–2", marks: [1, 2], descriptor: "Verifies only u = +c or asserts constancy of c without algebraic cancellation." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete algebraic proof for both +c and −c plus clear derivation of the Galilean limit." },
        ],
        commonError:
          "Stating 'light always travels at c by Einstein's postulate' instead of carrying out the algebraic cancellation of (c − v) and (c + v), or neglecting the −c direction.",
      },
      {
        id: "a2-rotational-relativity-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Spacelike interval, simultaneous frame, and order reversal",
        marks: 5,
        question:
          "Two explosions occur in Earth's inertial frame {{S}} at {{(x_1 = 0, ct_1 = 0)}} and {{(x_2 = 1300 m, ct_2 = 500 m)}}. (a) Classify the spacetime interval between these events numerically. (b) Determine the velocity {{v}} (as a multiple of {{c}}) of the inertial frame {{S'}} in which both explosions are simultaneous. (c) Determine the spatial separation {{Δx'}} in that frame {{S'}}, and explain why frames moving faster than {{v}} reverse the time order without breaking causality.",
        hints: [
          "Evaluate {{(Δs)^2 = (cΔt)^2 - (Δx)^2}}, then set {{cΔt' = γ(cΔt - (v/c)Δx) = 0}} to solve for {{v/c}}.",
          "In the simultaneous frame {{S'}} ({{cΔt' = 0}}), interval invariance gives {{-(Δx')^2 = (Δs)^2}} immediately!",
        ],
        modelAnswer:
          "(a) Computing (Δs)² = (cΔt)² − (Δx)² = 500² − 1300² = 250 000 − 1 690 000 = −1.44 × 10⁶ m² < 0; because (Δs)² is negative (|Δx| > c|Δt|), the interval is spacelike. (b) For simultaneity in S', set cΔt' = γ(cΔt − (v/c)Δx) = 0, giving v/c = cΔt / Δx = 500 / 1300 = 5/13 ≈ +0.385, so v = +0.385c. (c) In frame S' where cΔt' = 0, invariance requires 0 − (Δx')² = −1.44 × 10⁶ m², yielding proper spatial separation Δx' = 1200 m. For any frame moving faster than +0.385c, (v/c)Δx exceeds cΔt so Δt' turns negative—explosion 2 precedes explosion 1. Causality stays intact because spacelike events lie outside each other's light cones, making any causal signal at or below c impossible.",
        markScheme: [
          {
            point: "Calculates (Δs)² = −1.44 × 10⁶ m² < 0 and classifies the separation as spacelike.",
            keywords: ["-1.44", "spacelike"],
          },
          {
            point: "Sets Δt' = 0 in the Lorentz time transformation to derive v = (500/1300)c = +0.385c.",
            keywords: ["5/13", "0.385c"],
          },
          {
            point: "Uses spacetime interval invariance (or Lorentz Δx') to obtain Δx' = 1200 m.",
            keywords: ["1200 m"],
          },
          {
            point: "Shows speeds exceeding +0.385c make (v/c)Δx > cΔt, rendering Δt' negative so explosion 2 precedes explosion 1.",
            keywords: ["turns negative", "precedes explosion 1"],
          },
          {
            point: "Explains causality is preserved because spacelike events lie outside each other's light cones (no signal ≤ c can connect them).",
            keywords: ["light cones", "causality stays intact"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid spacetime interval or Lorentz calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies spacelike interval or velocity v, with arithmetic or formula errors." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly finds −1.44 × 10⁶ m², +0.385c, and 1200 m, with partial causality discussion." },
          { band: "5", marks: [5, 5], descriptor: "Complete analysis covering spacelike classification, +0.385c, 1200 m, order reversal, and light-cone causality." },
        ],
        commonError:
          "Inverting the ratio to v/c = Δx / (cΔt) = 2.6c (exceeding the speed of light!), or multiplying 1300 m by γ to get 1408 m instead of using interval invariance for the minimum separation 1200 m.",
      },
      {
        id: "a2-rotational-relativity-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "galilean-special-relativity",
        strategy: "Comparing proper ship time with Lorentz-transformed signal arrival",
        marks: 5,
        question:
          "Two synchronised space beacons P and Q are mutually at rest {{12.0 ly}} apart in frame {{S}}. A courier ship leaves P at {{t = 0}} travelling toward Q at {{0.80c}} ({{γ = 5/3}}) and simultaneously transmits a radio message toward Q. (a) Calculate when the radio message and the courier ship reach Q in frame {{S}}. (b) Calculate the ship's elapsed clock time between leaving P and reaching Q. (c) Using the Lorentz time transformation, calculate the time coordinate {{t'}} in the ship's frame when the radio message reaches Q, and explain physically why it is much smaller than the ship's arrival time.",
        hints: [
          "The event 'radio message reaches Q' occurs at {{x = 12.0 ly}} and {{ct = 12.0 ly}} in frame {{S}}.",
          "Substitute into {{ct' = γ(ct - (v/c)x)}}—you can cross-check in the ship's frame where Q starts {{7.20 ly}} away and closes on the radio pulse at {{1.80c}}!",
        ],
        modelAnswer:
          "(a) In frame S, the radio signal travels at c and reaches Q at t_sig = 12.0 / 1.00 = 12.0 years, whereas the ship travels at 0.80c and arrives at t_ship = 12.0 / 0.80 = 15.0 years. (b) The ship's onboard clock is present at both P and Q, so it records proper time Δt₀ = 15.0 / (5/3) = 9.00 years. (c) In frame S, signal reception at Q has coordinates x = 12.0 ly and ct = 12.0 ly. Transforming to the ship's frame S' gives ct' = (5/3)(12.0 − 0.80 × 12.0) = (5/3)(2.40) = 4.00 ly, so t' = 4.00 years. Physically, in the ship's frame beacon Q begins only 7.20 ly away and approaches at 0.80c while the radio wave races outward at invariant speed c, closing their gap at 1.80c to meet in 7.20 / 1.80 = 4.00 years—5.00 years before the ship itself arrives.",
        markScheme: [
          {
            point: "Calculates frame-S arrival times: radio signal 12.0 years and courier ship 15.0 years.",
            keywords: ["12.0 years", "15.0 years"],
          },
          {
            point: "Calculates courier ship's proper travel time Δt₀ = 15.0 / (5/3) = 9.00 years.",
            keywords: ["9.00 years", "proper time"],
          },
          {
            point: "Identifies signal-reception event as (x = 12.0 ly, ct = 12.0 ly) and applies ct' = γ(ct − (v/c)x).",
            keywords: ["2.40", "12.0 - 0.80"],
          },
          {
            point: "Evaluates t' = 4.00 years (or derives 7.20 / 1.80 = 4.00 years in ship frame).",
            keywords: ["4.00 years", "4.00 ly"],
          },
          {
            point: "Explains physically that Q approaches across contracted distance 7.20 ly toward the outgoing light wave at closing rate 1.80c, so light arrives 5.00 years ahead.",
            keywords: ["7.20 ly", "1.80c", "5.00 years"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid time calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds frame-S times (12.0 yr and 15.0 yr) and ship proper time (9.00 yr), without correctly transforming signal arrival." },
          { band: "3–4", marks: [3, 4], descriptor: "Obtains t' = 4.00 years via Lorentz transformation, with brief physical explanation." },
          { band: "5", marks: [5, 5], descriptor: "Complete, rigorous solution calculating 12.0 yr, 15.0 yr, 9.00 yr, and 4.00 yr with independent ship-frame verification." },
        ],
        commonError:
          "Applying simple time dilation t' = 12.0 / γ = 7.20 years to the radio signal arrival, forgetting that emission at P and reception at Q occur at different positions so the full Lorentz −vx/c² term is essential.",
      },
      {
        id: "a2-rotational-relativity-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "lorentz-spacetime-diagrams",
        strategy: "Minkowski worldline intersection, proper time, and Lorentz check",
        marks: 6,
        question:
          "A space station (frame {{S}}) sits at {{x = 0}}. At {{t = t' = 0}}, a spacecraft (frame {{S'}}) passes the station moving at {{v = +0.60c}} ({{γ = 1.25}}). When the station's clock reads {{ct = 500 m}}, the station emits a laser pulse along {{+x}} toward the receding spacecraft. (a) Describe the Minkowski spacetime diagram of this scenario, stating the angles of the {{ct'}}-axis, {{x'}}-axis, and laser worldline. (b) Calculate the coordinates {{(x, ct)}} in frame {{S}} where the laser pulse reaches the spacecraft. (c) Calculate the time {{ct'}} recorded on the spacecraft's clock at reception, verifying your answer using BOTH time dilation and the Lorentz transformation.",
        hints: [
          "The spacecraft worldline is {{x = 0.60 ct}}, while the 45° laser pulse starting at {{(0, 500 m)}} follows {{x = ct - 500}}.",
          "Solve the two worldline equations simultaneously for {{(x, ct)}}, then find {{ct'}} by both {{ct / γ}} and {{γ(ct - (v/c)x)}}.",
        ],
        modelAnswer:
          "(a) On frame S's diagram (x horizontal, ct vertical), the spacecraft's ct'-axis tilts clockwise from +ct by θ = tan⁻¹(0.60) = 31.0°, and its x'-axis tilts anticlockwise above +x by the same angle 31.0°. The laser pulse begins at (x = 0, ct = 500 m) and climbs upward to the right at 45° along the line x = ct − 500. (b) Intersecting the spacecraft worldline x = 0.60 ct with the laser worldline x = ct − 500 gives 0.60 ct = ct − 500 ⇒ 0.40 ct = 500 ⇒ ct = 1250 m, and x = 0.60 × 1250 = 750 m. (c) Method 1 (Time dilation): Both origin (0, 0) and reception (750 m, 1250 m) occur on the spacecraft's own worldline (x' = 0), so the spacecraft records proper time ct' = ct / γ = 1250 / 1.25 = 1000 m. Method 2 (Lorentz transformation): ct' = γ(ct − (v/c)x) = 1.25(1250 − 0.60 × 750) = 1.25(1250 − 450) = 1.25 × 800 = 1000 m, confirming exact agreement.",
        markScheme: [
          {
            point: "States both ct'-axis and x'-axis tilt symmetrically inward by θ = tan⁻¹(0.60) = 31.0°.",
            keywords: ["31.0°", "tan⁻¹(0.60)", "31°"],
          },
          {
            point: "Describes the laser worldline starting at (0, 500 m) at 45° with equation x = ct − 500.",
            keywords: ["45°", "ct - 500"],
          },
          {
            point: "Solves the intersection of x = 0.60 ct and x = ct − 500 to find ct = 1250 m.",
            keywords: ["1250 m", "0.40 ct"],
          },
          {
            point: "Calculates the reception position x = 750 m.",
            keywords: ["750 m"],
          },
          {
            point: "Uses time dilation along the ship's worldline (x' = 0) to get ct' = 1250 / 1.25 = 1000 m.",
            keywords: ["1250 / 1.25", "1000 m"],
          },
          {
            point: "Verifies ct' = 1.25(1250 − 0.60 × 750) = 1000 m independently via the Lorentz transformation.",
            keywords: ["1250 - 450", "800"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Minkowski geometry or worldline solution." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies axis tilt 31.0° or 45° laser line without solving the intersection." },
          { band: "3–4", marks: [3, 4], descriptor: "Finds intersection (750 m, 1250 m) accurately and calculates ct' = 1000 m by one method." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete Minkowski analysis: 31.0° axes, 45° laser ray, intersection (750 m, 1250 m), and dual verification of ct' = 1000 m." },
        ],
        commonError:
          "Computing ct' = 500 × γ = 625 m without accounting for the chase distance while the spacecraft moves away, or drawing the laser pulse horizontally instead of at 45°.",
      },
    ],
  },
];
