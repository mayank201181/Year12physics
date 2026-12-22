import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 (10 written questions across all 4 A.1–A.3 sections)
  // ===========================================================================
  {
    id: "a1-mechanics-p3",
    title: "Written Set 3",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "kinematics-projectiles",
        strategy: "Scalar vs vector kinematics on a closed loop",
        marks: 3,
        question:
          "Distinguish between distance and displacement, and between average speed and average velocity, illustrating your answer with an athlete who runs one complete {{400}} m oval track lap in {{50.0}} s.",
        hints: [
          "Classify each pair clearly as scalar (magnitude only) versus vector (magnitude and specified direction).",
          "Compute both average speed (total path / time) and average velocity (net change in position / time) for the full 400 m lap.",
        ],
        modelAnswer:
          "Distance is a scalar equal to total path length travelled, whereas displacement is a vector giving straight-line change in position in a specified direction. Similarly, average speed is the scalar rate of total path length divided by time, whereas average velocity is the vector rate of net change in position divided by time. After finishing one full oval circuit in 50.0 s, the runner covers a total path of 400 m so average speed is 8.00 m s⁻¹, yet finishes back at the start with zero net displacement so average velocity is 0 m s⁻¹.",
        markScheme: [
          {
            point: "Distinguishes distance (scalar, total path length) from displacement (vector, straight-line change in position with direction).",
            keywords: ["total path length", "straight-line change in position", "scalar", "vector"],
          },
          {
            point: "Distinguishes average speed (distance / time) from average velocity (displacement / time).",
            keywords: ["average speed is", "average velocity is", "divided by time"],
          },
          {
            point: "Applies correctly to the 400 m lap: average speed = 400 / 50.0 = 8.00 m s⁻¹ while net displacement = 0 and average velocity = 0 m s⁻¹.",
            keywords: ["8.00", "zero net displacement", "0 m s"],
          },
        ],
        commonError:
          "Stating that average velocity equals 8.00 m s⁻¹ for a full closed lap — students forget that returning to the starting line makes net displacement zero.",
      },
      {
        id: "a1-mechanics-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Three-stage kinematics and average speed",
        marks: 4,
        question:
          "A metro train departs from rest at Station X, accelerates uniformly at {{1.20}} m s⁻² for {{20.0}} s, cruises at steady velocity for {{45.0}} s, and finally brakes uniformly to rest at Station Y in {{15.0}} s. Calculate (a) the cruising speed, (b) the magnitude of the braking deceleration, (c) the total distance between the two stations, and (d) the overall average speed across the entire journey.",
        hints: [
          "Find cruising speed from stage 1 using v = u + at with u = 0.",
          "Sketch a trapezoidal velocity–time graph to compute the area of all three stages cleanly.",
          "Divide the full station-to-station separation by the total trip time (20.0 + 45.0 + 15.0 = 80.0 s).",
        ],
        modelAnswer:
          "(a) Starting from zero velocity, cruising speed is v = 0 + (1.20)(20.0) = 24.0 m s⁻¹. (b) Braking to rest over 15.0 s gives deceleration magnitude |a| = (24.0 − 0) / 15.0 = 1.60 m s⁻². (c) Summing the three areas under the velocity–time graph: acceleration leg s_1 = ½(24.0)(20.0) = 240 m, steady cruise s_2 = (24.0)(45.0) = 1080 m, and braking leg s_3 = ½(24.0)(15.0) = 180 m, giving total track length 240 + 1080 + 180 = 1500 m. (d) Total elapsed time is 80.0 s, so overall average speed is 1500 / 80.0 = 18.8 m s⁻¹ (exact 18.75 m s⁻¹).",
        markScheme: [
          {
            point: "Calculates cruising speed v = 1.20 × 20.0 = 24.0 m s⁻¹.",
            keywords: ["24.0", "24 m s"],
          },
          {
            point: "Calculates braking deceleration magnitude |a| = 24.0 / 15.0 = 1.60 m s⁻².",
            keywords: ["1.60", "1.6 m s"],
          },
          {
            point: "Sums displacements of all three stages (240 m + 1080 m + 180 m) to find total distance = 1500 m.",
            keywords: ["1500", "1080", "240"],
          },
          {
            point: "Divides total distance by total time (80.0 s) to find average speed = 18.8 m s⁻¹ (or 18.75 m s⁻¹).",
            keywords: ["18.8", "18.75", "80.0"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid SUVAT or motion-graph calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds cruising speed and deceleration correctly, but miscalculates stage areas or omits one leg." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate three-stage displacement summation (1500 m) and overall average speed (18.8 m s⁻¹) with clear units." },
        ],
        commonError:
          "Computing average speed by simply halving the cruising speed (12.0 m s⁻¹) — (u + v)/2 applies ONLY during a single constant-acceleration interval, never across a multi-stage journey with cruising.",
      },
      {
        id: "a1-mechanics-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "kinematics-projectiles",
        strategy: "Graphical derivation of SUVAT equations",
        marks: 4,
        question:
          "Using the properties of a straight-line velocity–time graph from initial velocity {{u}} to final velocity {{v}} over time {{t}}, derive both {{s = ut + (1/2)at^2}} and {{v^2 = u^2 + 2as}}, and state the essential physical condition required for these equations to hold.",
        hints: [
          "Relate the straight-line gradient to acceleration: a = (v − u)/t, giving v − u = at.",
          "Split the area under the graph into a base rectangle (u × t) plus a top triangle (½ × t × (v − u)).",
          "Eliminate t = (v − u)/a from the trapezium area s = ((u + v)/2) t to obtain the time-independent equation.",
        ],
        modelAnswer:
          "These equations hold strictly only when acceleration is constant along a straight line, which makes the velocity–time plot a single straight segment of gradient a = (v − u)/t, so v − u = at. Displacement equals the area enclosed beneath this line, formed by a lower rectangle of area ut plus an upper right-angled triangle of base t and height (v − u) = at, giving s = ut + ½ t (at) = ut + ½at². Equivalently, expressing that same trapezium area as s = ((u + v)/2) t and substituting t = (v − u)/a produces s = ((u + v)(v − u)) / (2a) = (v² − u²) / (2a), which rearranges to v² = u² + 2as.",
        markScheme: [
          {
            point: "States the essential validity condition: strictly constant (uniform) acceleration in a straight line.",
            keywords: ["acceleration is constant", "uniform acceleration", "straight segment"],
          },
          {
            point: "Uses graph gradient a = (v − u)/t (hence v − u = at) and identifies displacement as area beneath the v–t line.",
            keywords: ["gradient", "area enclosed", "v - u = at"],
          },
          {
            point: "Splits area into rectangle (ut) + triangle (½ t (at)) to derive s = ut + ½at².",
            keywords: ["rectangle", "triangle", "ut + ½at", "½ t (at)"],
          },
          {
            point: "Substitutes t = (v − u)/a into trapezium area s = ((u + v)/2)t and rearranges to v² = u² + 2as.",
            keywords: ["trapezium", "(v - u)/a", "v² - u²", "v² = u² + 2as"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Quotes equations without derivation or confuses gradient and area." },
          { band: "1–2", marks: [1, 2], descriptor: "Derives one equation partially or forgets to justify why v − u = at from the graph gradient." },
          { band: "3–4", marks: [3, 4], descriptor: "Rigorous graphical proof of both equations from area and gradient, explicitly stating constant acceleration." },
        ],
        commonError:
          "Circularly quoting s = ut + ½at² before proving it, or omitting the constant-acceleration condition that guarantees the velocity–time graph is a straight line.",
      },
      {
        id: "a1-mechanics-p3-q04",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "forces-newton-friction",
        strategy: "Hooke's law for series vs parallel springs",
        marks: 3,
        question:
          "Two identical light Hookean springs, each of spring constant {{k}}, are used to suspend a vertical load {{W}} within their elastic limits. Explain why connecting the two springs end-to-end in **series** yields four times the total extension of connecting them side-by-side in **parallel**.",
        hints: [
          "Determine the tension carried by EACH spring when connected in series versus when connected in parallel.",
          "Apply Hooke's law x = F/k to find total extension in each configuration, then divide the two expressions.",
        ],
        modelAnswer:
          "When hung end-to-end in series, both light springs transmit the entire hanging weight W, so each stretches by W/k and their combined elongation is x_series = W/k + W/k = 2W/k (equivalent spring constant k/2). When hung side-by-side in parallel, the load splits equally so each spring supports W/2 and stretches by x_parallel = W/(2k) (equivalent spring constant 2k). Dividing these two elongations gives (2W/k) / (W/(2k)) = 4, proving the series pair stretches four times further.",
        markScheme: [
          {
            point: "In series, each spring carries full load W and extends by W/k, giving total extension 2W/k (or effective constant k/2).",
            keywords: ["entire hanging weight", "2w/k", "k/2"],
          },
          {
            point: "In parallel, load is shared equally (W/2 each), so each extends by W/(2k) (or effective constant 2k).",
            keywords: ["shared equally", "w/2", "w/(2k)", "2k"],
          },
          {
            point: "Takes ratio (2W/k) / (W/(2k)) = 4 to justify the factor of four.",
            keywords: ["ratio", "= 4", "four times further"],
          },
        ],
        commonError:
          "Assuming series springs halve the load per spring just like parallel springs, or forgetting to add the extensions of both series springs, which leads to a factor of 2 instead of 4.",
      },
      {
        id: "a1-mechanics-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Connected-body dynamics on a rough incline",
        marks: 4,
        question:
          "A {{3.0}} kg block sits on a rough ramp inclined at {{30.0°}} to the horizontal ({{μ_d = 0.20}}, {{g = 9.81}} m s⁻²). A light inextensible string runs parallel up the slope from the block, over a smooth pulley at the top edge, to a hanging {{4.0}} kg mass. When released, the {{4.0}} kg mass descends and pulls the {{3.0}} kg block up the ramp. Calculate (a) the dynamic friction acting on the block, (b) the common acceleration of the blocks, and (c) the tension in the string.",
        hints: [
          "Find normal reaction F_N = m_1 g cos 30.0° first, then F_f = μ_d F_N pointing DOWN the slope.",
          "Notice BOTH m_1 g sin 30.0° and F_f oppose the upward motion along the ramp.",
          "Apply F_net = (m_1 + m_2) a to the whole 7.0 kg system, then isolate the hanging 4.0 kg mass for tension T.",
        ],
        modelAnswer:
          "(a) Perpendicular to the ramp, normal reaction is F_N = (3.0)(9.81) cos 30.0° = 25.49 N, so dynamic friction opposing upward sliding is F_f = 0.20 × 25.49 = 5.10 N down the slope. (b) Downhill weight component is (3.0)(9.81) sin 30.0° = 14.72 N, while the hanging weight is (4.0)(9.81) = 39.24 N. Treating both blocks as a single 7.0 kg system gives net driving force 39.24 − 14.72 − 5.10 = 19.43 N, so a = 19.43 / 7.0 = 2.78 m s⁻². (c) Isolating the descending 4.0 kg mass gives m_2 g − T = m_2 a, hence T = 4.0(9.81 − 2.775) = 28.1 N.",
        markScheme: [
          {
            point: "Calculates normal reaction F_N = 3.0 × 9.81 × cos 30.0° = 25.5 N and dynamic friction F_f = 5.10 N down the ramp.",
            keywords: ["25.49", "25.5", "5.10"],
          },
          {
            point: "Resolves downhill weight component (14.7 N) and hanging weight (39.2 N) with both friction and mg sin 30° opposing motion.",
            keywords: ["14.72", "14.7", "39.24", "19.43"],
          },
          {
            point: "Divides net system force by total mass (7.0 kg) to find common acceleration a = 2.78 m s⁻².",
            keywords: ["7.0 kg", "2.78", "2.775"],
          },
          {
            point: "Isolates one body (e.g. T = m_2(g − a)) to calculate string tension T = 28.1 N.",
            keywords: ["28.1", "28.14", "m_2 g - t"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Wrong force directions or omits weight component along the slope." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly finds F_f or mg sin 30°, but uses single mass instead of 7.0 kg or reverses friction sign." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete coupled-body solution finding F_f = 5.10 N, a = 2.78 m s⁻², and T = 28.1 N." },
        ],
        commonError:
          "Using F_N = mg instead of mg cos 30° for friction, or setting string tension equal to the hanging weight 39.2 N (ignoring that the hanging mass is accelerating downwards).",
      },
      {
        id: "a1-mechanics-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "forces-newton-friction",
        strategy: "Archimedes' principle and hull density comparison",
        marks: 3,
        question:
          "A cargo vessel built from solid steel floats stably in the ocean even though steel has nearly eight times the density of water. Using Archimedes' principle and equilibrium of forces, explain how the ship floats and why its hull rides slightly higher in dense seawater than in a freshwater river.",
        hints: [
          "Consider the ship's hollow interior: how does the AVERAGE density of the whole hull compare with water?",
          "State Archimedes' formula F_b = ρ_fluid V_sub g and set it equal to the ship's constant weight mg.",
          "Look at what happens to required submerged volume V_sub when fluid density ρ_fluid increases.",
        ],
        modelAnswer:
          "Because the steel hull encloses a huge volume of air, the ship's average density is well below water's density; it sinks only until the displaced water weight equals the vessel's total weight, achieving vertical equilibrium (F_b = ρ_fluid V_sub g = mg). Rearranging for the submerged volume gives V_sub = m / ρ_fluid. Since salty seawater has a higher density ρ_fluid than freshwater, a smaller displaced volume V_sub suffices to supply the same upward buoyancy matching mg, so the hull sits slightly higher in the ocean.",
        markScheme: [
          {
            point: "Explains that the hollow, air-filled hull makes the average density less than water's (or: lets the ship displace a large enough volume of water).",
            keywords: ["encloses", "average density", "below water"],
          },
          {
            point: "Applies Archimedes' principle and equilibrium: floating occurs when buoyancy F_b = ρ_fluid V_sub g equals ship weight mg.",
            keywords: ["displaced water weight", "f_b = ρ_fluid", "vertical equilibrium"],
          },
          {
            point: "Deduces V_sub = m / ρ_fluid: denser seawater needs smaller displaced volume for equal upthrust, so the ship rides higher.",
            keywords: ["smaller displaced volume", "v_sub = m / ρ_fluid", "sits slightly higher"],
          },
        ],
        commonError:
          "Claiming that seawater exerts a *larger* buoyancy force on the floating ship than freshwater — in equilibrium, buoyancy equals the ship's constant weight mg in BOTH waters; only the submerged volume decreases.",
      },
      {
        id: "a1-mechanics-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "momentum-circular",
        strategy: "Proving linear momentum conservation from Newton's laws",
        marks: 4,
        question:
          "Using Newton's second and third laws of motion, prove that total linear momentum is conserved during a brief head-on impact between two isolated bodies A and B, and state the exact physical condition under which this conservation law does not apply.",
        hints: [
          "Write Newton's third law relating the contact force F_AB (A on B) and F_BA (B on A).",
          "Use Newton's second law in momentum form (F = Δp / Δt) for both bodies over the identical contact duration Δt.",
          "Sum Δp_A + Δp_B = 0, then state what happens if an unbalanced external force acts on the pair.",
        ],
        modelAnswer:
          "By Newton's third law, at every instant of contact the force exerted by A on B is equal in magnitude and opposite in direction to that exerted by B on A: F_AB = −F_BA. Because the two bodies stay in contact for the exact same time interval Δt, their impulses are equal and opposite: F_AB Δt = −F_BA Δt. Applying Newton's second law (F Δt = Δp) to each body separately yields Δp_B = −Δp_A, so Δ(p_A + p_B) = 0, meaning total linear momentum remains invariant. This proof breaks down whenever a non-zero net external force (such as friction or unbalanced gravity along the collision axis) acts on the two-body system.",
        markScheme: [
          {
            point: "Applies Newton's third law: internal contact forces are equal and opposite (F_AB = −F_BA).",
            keywords: ["f_ab = -f_ba", "newton's third law", "equal in magnitude and opposite"],
          },
          {
            point: "Notes both forces act for the identical contact duration Δt, giving equal and opposite impulses (F_AB Δt = −F_BA Δt).",
            keywords: ["same time interval", "impulses are equal and opposite", "f_ab δt"],
          },
          {
            point: "Uses Newton's second law (F Δt = Δp) to show Δp_B = −Δp_A, hence Δ(p_A + p_B) = 0 (total momentum constant).",
            keywords: ["δp_b = -δp_a", "remains invariant", "newton's second law"],
          },
          {
            point: "States conservation fails if a non-zero net external force acts on the system.",
            keywords: ["net external force", "breaks down"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Only quotes m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 without linking to Newton's laws." },
          { band: "1–2", marks: [1, 2], descriptor: "Mentions equal and opposite forces or F = Δp/Δt, but omits identical Δt or external force condition." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete vector proof linking 3rd law, common Δt, 2nd law impulse relation, and zero net external force requirement." },
        ],
        commonError:
          "Writing F = ma without connecting impulses over the shared contact time Δt, or forgetting to state that zero net external force (an isolated system) is required.",
      },
      {
        id: "a1-mechanics-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Momentum conservation and KE loss in vertical loading",
        marks: 4,
        question:
          "An open {{4000}} kg railway wagon coasts without friction along a level track at {{6.00}} m s⁻¹ beneath a stationary hopper, which drops {{2000}} kg of dry gravel straight downwards into the wagon. (a) Explain why horizontal linear momentum of the wagon-plus-gravel system is conserved during loading. (b) Calculate the final horizontal speed of the loaded wagon. (c) Calculate the kinetic energy lost during loading and identify where this energy goes.",
        hints: [
          "Check whether any net external HORIZONTAL force acts on the combined wagon-and-gravel system.",
          "The falling gravel has zero initial horizontal velocity; conserve horizontal momentum across total mass 6000 kg.",
          "Compute ½ m_i u² − ½ (m_i + m_g) v² for the mechanical energy dissipated.",
        ],
        modelAnswer:
          "(a) With frictionless rails, the external forces on the wagon-plus-gravel system (gravity and normal rail reaction) act strictly vertically, so net external horizontal force is zero and total horizontal momentum is conserved. (b) The falling gravel brings zero horizontal momentum, so (4000)(6.00) + 0 = (4000 + 2000) v, giving 24 000 = 6000 v and final speed v = 4.00 m s⁻¹. (c) Initial horizontal kinetic energy is ½(4000)(6.00)² = 72 000 J and final kinetic energy is ½(6000)(4.00)² = 48 000 J, so 24 000 J (24.0 kJ) is dissipated as thermal energy and sound via friction as the gravel slides into rest relative to the wagon floor.",
        markScheme: [
          {
            point: "Explains net external horizontal force is zero (gravity and rail reaction act vertically), conserving horizontal momentum.",
            keywords: ["strictly vertically", "net external horizontal force is zero", "horizontal momentum is conserved"],
          },
          {
            point: "Sets (4000)(6.00) = 6000 v to calculate final speed v = 4.00 m s⁻¹.",
            keywords: ["4.00", "24 000 = 6000"],
          },
          {
            point: "Calculates initial KE (72 000 J), final KE (48 000 J), and kinetic energy lost = 24 000 J (24.0 kJ).",
            keywords: ["72 000", "48 000", "24 000", "24.0 kj"],
          },
          {
            point: "Identifies that the lost kinetic energy becomes thermal energy (sound, and friction as the cause, are not required).",
            keywords: ["heat","thermal"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Assumes speed stays 6.00 m s⁻¹ or equates initial and final kinetic energy." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly finds v = 4.00 m s⁻¹ but omits external-force justification or KE loss." },
          { band: "3–4", marks: [3, 4], descriptor: "Clear explanation of horizontal momentum conservation, exact v = 4.00 m s⁻¹, 24.0 kJ loss, and thermal/sound sink." },
        ],
        commonError:
          "Trying to conserve kinetic energy instead of momentum (getting √24 = 4.90 m s⁻¹) — loading stationary mass onto a moving body is a completely inelastic process that necessarily dissipates kinetic energy.",
      },
      {
        id: "a1-mechanics-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "work-energy-power",
        strategy: "Power–force–velocity analysis from cruise to new top speed",
        marks: 5,
        question:
          "A {{1500}} kg hybrid car cruises along a flat motorway at a steady {{25.0}} m s⁻¹ against a total resistive force of {{640}} N. (a) Calculate the useful mechanical power output of the engine at this steady speed. (b) The driver increases useful engine power instantaneously to {{46.0}} kW; calculate the car's immediate forward acceleration. (c) Explain why, if useful power remains fixed at {{46.0}} kW, the car's acceleration gradually drops to zero at a new higher terminal speed.",
        hints: [
          "At steady cruise, driving force balances resistive force (640 N), so apply P = F v.",
          "At the instant power rises to 46.0 kW, speed is still 25.0 m s⁻¹ — find the new driving force F_drive = P / v.",
          "Subtract the 640 N resistance to get F_net, divide by 1500 kg, and then examine how BOTH F_drive = P/v and air drag change as v rises.",
        ],
        modelAnswer:
          "(a) At steady velocity, driving force equals resistance (640 N), so useful power is P = F v = 640 × 25.0 = 16 000 W = 16.0 kW. (b) At the instant power jumps to 46 000 W while v is still 25.0 m s⁻¹, driving force becomes F_drive = 46 000 / 25.0 = 1840 N. Subtracting drag leaves net force F_net = 1840 − 640 = 1200 N, producing initial acceleration a = 1200 / 1500 = 0.800 m s⁻². (c) As the car speeds up under fixed power, available driving force F_drive = P / v steadily decreases while aerodynamic drag simultaneously increases with speed. Consequently net force (F_drive − F_drag) and acceleration fall until drag matches driving force, reaching a constant higher top speed.",
        markScheme: [
          {
            point: "Calculates steady-cruise useful power P = 640 × 25.0 = 16.0 kW (16 000 W).",
            keywords: ["16.0 kw", "16 000"],
          },
          {
            point: "Finds new instantaneous driving force F_drive = 46 000 / 25.0 = 1840 N.",
            keywords: ["1840"],
          },
          {
            point: "Subtracts 640 N drag to get F_net = 1200 N and calculates a = 1200 / 1500 = 0.800 m s⁻².",
            keywords: ["1200", "0.800", "0.8 m s"],
          },
          {
            point: "Explains that as speed rises at fixed power, F_drive = P/v decreases (drag also rises with speed, but this is not required).",
            keywords: ["p / v", "p/v", "steadily decreases", "drag simultaneously increases"],
          },
          {
            point: "Concludes net force drops to zero when drag equals driving force, reducing acceleration to zero at the new top speed.",
            keywords: ["drag matches driving force", "constant higher top speed", "net force"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect power formula or fails to connect power to driving force." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds cruise power (16.0 kW) but forgets to subtract drag when finding acceleration." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct quantitative values (16.0 kW, 0.800 m s⁻²) and notes rising drag, but omits F_drive = P/v falling." },
          { band: "5", marks: [5, 5], descriptor: "Exact calculations plus complete explanation (F_drive = P/v falls until it equals the drag, so net force and acceleration become zero)." },
        ],
        commonError:
          "Forgetting to subtract the 640 N resistive force from 1840 N before applying a = F_net / m (which wrongly gives 1.23 m s⁻²), or only mentioning rising air drag without noting that F_drive = P/v also decreases.",
      },
      {
        id: "a1-mechanics-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "work-energy-power",
        strategy: "Multi-stage elastic, friction and gravitational energy budget",
        marks: 6,
        question:
          "A {{0.40}} kg wooden block is pressed against a horizontal Hookean spring ({{k = 640}} N m⁻¹), compressing it by {{0.25}} m, and released from rest. The block slides across a {{1.50}} m rough horizontal tabletop ({{μ_d = 0.30}}, {{g = 9.81}} m s⁻²) and then glides smoothly up a frictionless curved ramp. Calculate (a) the initial elastic potential energy stored, (b) the thermal energy dissipated across the rough tabletop, (c) the block's speed entering the ramp, and (d) the maximum vertical height reached on the ramp. (e) Evaluate whether curving the smooth ramp more steeply alters this maximum vertical height.",
        hints: [
          "Compute E_H = ½ k x² first — check your squaring of 0.25 m.",
          "Work done against horizontal friction is W_f = μ_d m g d over d = 1.50 m.",
          "Subtract W_f from E_H to obtain kinetic energy at the foot of the ramp, then equate that to mgh.",
          "Consider whether the ramp's normal reaction does any work along a smooth curve.",
        ],
        modelAnswer:
          "(a) Stored elastic energy is E_H = ½(640)(0.25)² = 20.0 J. (b) Dynamic friction across the level bench is F_f = μ_d mg = 0.30 × 0.40 × 9.81 = 1.177 N, dissipating W_f = 1.177 × 1.50 = 1.77 J (exact 1.766 J) as thermal energy. (c) Remaining kinetic energy reaching the ramp foot is E_k = 20.0 − 1.766 = 18.23 J, giving speed v = √(2 × 18.23 / 0.40) = 9.55 m s⁻¹. (d) On the frictionless ramp, all remaining kinetic energy converts to gravitational potential energy mgh = 18.23 J, yielding vertical height h = 18.23 / (0.40 × 9.81) = 4.65 m. (e) Curving the smooth ramp more steeply does NOT change this maximum vertical height, because the normal force is everywhere perpendicular to the path (zero work) and gravitational potential energy depends strictly on vertical elevation, not path shape.",
        markScheme: [
          {
            point: "Calculates initial elastic potential energy E_H = ½(640)(0.25)² = 20.0 J.",
            keywords: ["20.0 j", "20 j"],
          },
          {
            point: "Calculates friction force F_f = 1.18 N and work dissipated W_f = 1.177 × 1.50 = 1.77 J.",
            keywords: ["1.177", "1.77 j", "1.766"],
          },
          {
            point: "Subtracts friction loss to obtain E_k = 18.2 J at ramp foot and computes speed v = 9.55 m s⁻¹.",
            keywords: ["18.23", "9.55"],
          },
          {
            point: "Equates remaining mechanical energy (18.23 J) to mgh and finds maximum vertical height h = 4.65 m.",
            keywords: ["4.65", "4.647"],
          },
          {
            point: "Judges correctly that steepening or curving the smooth ramp does NOT alter the maximum vertical height.",
            keywords: ["does not change", "unchanged", "not alter"],
          },
          {
            point: "Justifies it by EITHER gravitational PE depending only on vertical height (energy conservation) OR the normal reaction doing no work because it is perpendicular to the path.",
            keywords: ["perpendicular","no work","zero work","depends only on","only depends on","energy is conserved","conservation of energy","vertical elevation"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Omits elastic formula or confuses force kx with elastic energy." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds E_H = 20.0 J and W_f = 1.77 J, with errors in speed or height." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately calculates v = 9.55 m s⁻¹ and h = 4.65 m, with incomplete path-independence justification." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete quantitative energy accounting (20.0 J, 1.77 J, 9.55 m s⁻¹, 4.65 m) plus a valid reason for part (e): height depends only on energy, or the normal reaction does no work." },
        ],
        commonError:
          "Using the full 20.0 J to calculate height (forgetting to subtract the 1.77 J lost on the rough section), or claiming a steeper curved ramp reduces height because the block slows down faster.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 (10 written questions across all 4 A.1–A.3 sections)
  // ===========================================================================
  {
    id: "a1-mechanics-p4",
    title: "Written Set 4",
    level: "SL",
    questions: [
      {
        id: "a1-mechanics-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "kinematics-projectiles",
        strategy: "Force and acceleration reversal upon parachute deployment",
        marks: 3,
        question:
          "A parachutist descending steadily at a terminal velocity of {{55}} m s⁻¹ pulls the ripcord to deploy the main canopy. Describe and explain the direction of the resultant force, the direction of acceleration, and how speed evolves until a new lower terminal velocity is reached.",
        hints: [
          "Opening the canopy drastically increases surface area and therefore upward air drag at 55 m s⁻¹.",
          "Compare the sudden upward drag force with the unchanged downward weight mg.",
          "Trace what happens to drag as the downward speed slows down toward the new equilibrium.",
        ],
        modelAnswer:
          "The instant the canopy opens, its huge surface area makes upward air drag dramatically exceed downward weight, creating a large upward resultant force. By Newton's second law, acceleration therefore points upwards while velocity still points downwards, causing the parachutist to decelerate rapidly (never moving upwards). As downward speed falls, upward drag decreases until it again balances weight, returning net force and acceleration to zero at a much slower steady descent speed.",
        markScheme: [
          {
            point: "Opening the canopy greatly increases upward drag so drag exceeds weight, giving an upward resultant force.",
            keywords: ["dramatically exceed", "upward resultant force", "drag exceeds weight"],
          },
          {
            point: "Upward acceleration opposes downward velocity, so downward speed decreases rapidly (without rising upwards).",
            keywords: ["acceleration therefore points upwards", "decelerate rapidly", "never moving upwards"],
          },
          {
            point: "As speed drops, drag decreases until drag once again balances weight (zero net force) at a lower constant terminal speed.",
            keywords: ["balances weight", "slower steady descent", "acceleration to zero"],
          },
        ],
        commonError:
          "Claiming the parachutist shoots upwards when the canopy opens — upward acceleration merely slows a downward velocity; the illusion of rising on video comes only from the camera operator continuing to fall faster.",
      },
      {
        id: "a1-mechanics-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "kinematics-projectiles",
        strategy: "Reverse horizontal-projectile launch & impact vector analysis",
        marks: 4,
        question:
          "A spring-loaded launcher fires a steel marble horizontally toward a vertical sensor board placed {{4.50}} m away. The marble strikes the board {{1.25}} m vertically below the horizontal firing line ({{g = 9.81}} m s⁻², negligible air resistance). Calculate (a) the marble's flight time, (b) its horizontal launch speed, (c) its resultant impact speed, and (d) the angle of its impact velocity below the horizontal.",
        hints: [
          "Use vertical free fall with u_y = 0 (y = ½ g t²) first to find flight time t.",
          "Divide horizontal distance 4.50 m by t to obtain constant horizontal velocity u_x.",
          "Compute final vertical velocity v_y = g t, then combine u_x and v_y with Pythagoras and arctan(v_y / u_x).",
        ],
        modelAnswer:
          "(a) Vertically from rest: 1.25 = ½(9.81) t², giving t² = 2.50 / 9.81 = 0.2548 and flight time t = 0.505 s. (b) Horizontally with zero acceleration: u_x = 4.50 / 0.5048 = 8.91 m s⁻¹. (c) Vertical impact component is v_y = 9.81 × 0.5048 = 4.95 m s⁻¹ downwards, so resultant impact speed is v = √(8.914² + 4.952²) = √103.98 = 10.2 m s⁻¹. (d) Angle below horizontal is θ = arctan(4.952 / 8.914) = 29.1°.",
        markScheme: [
          {
            point: "Uses s_y = ½gt² to calculate flight time t = √(2.50 / 9.81) = 0.505 s.",
            keywords: ["0.505", "0.5048"],
          },
          {
            point: "Calculates horizontal launch speed u_x = 4.50 / 0.505 = 8.91 m s⁻¹.",
            keywords: ["8.91", "8.914"],
          },
          {
            point: "Finds vertical velocity v_y = 4.95 m s⁻¹ and combines via Pythagoras to obtain impact speed v = 10.2 m s⁻¹.",
            keywords: ["4.95", "10.2"],
          },
          {
            point: "Calculates impact angle below horizontal θ = arctan(v_y / u_x) = 29.1°.",
            keywords: ["29.1", "29.0", "arctan"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Mixes horizontal distance into vertical free-fall equation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds flight time and horizontal speed, but omits vector combination for final speed/angle." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate determination of t = 0.505 s, u_x = 8.91 m s⁻¹, v = 10.2 m s⁻¹, and θ = 29.1°." },
        ],
        commonError:
          "Computing impact angle as arctan(1.25 / 4.50) = 15.5° — that gives the straight chord angle from launch to target, NOT the steeper tangent velocity angle arctan(v_y / v_x) = 29.1°.",
      },
      {
        id: "a1-mechanics-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "forces-newton-friction",
        strategy: "Determining fluid viscosity from Stokes' law and buoyancy",
        marks: 4,
        question:
          "A solid glass bead of radius {{2.00 * 10^(-3)}} m and density {{2500}} kg m⁻³ falls at a steady terminal speed of {{0.0450}} m s⁻¹ in laminar flow through a tall cylinder of glycerine of density {{1260}} kg m⁻³ ({{g = 9.81}} m s⁻²). Using volume {{V = (4/3) pi r^3}}, Archimedes' principle, and Stokes' law, calculate the dynamic viscosity {{η}} of the glycerine.",
        hints: [
          "Write the terminal-velocity vertical force balance: F_b + F_d = mg.",
          "Express weight mg = ρ_glass V g and buoyancy F_b = ρ_glycerine V g so F_d = (ρ_glass − ρ_glycerine) V g.",
          "Set 6 π η r v_T equal to F_d and solve for η in Pa s.",
        ],
        modelAnswer:
          "The bead's volume is V = (4/3)π(2.00 × 10⁻³)³ = 3.351 × 10⁻⁸ m³. At constant terminal speed, upward buoyancy plus Stokes viscous drag balance downward weight: F_b + F_d = mg, so F_d = (ρ_glass − ρ_fluid) V g = (2500 − 1260)(3.351 × 10⁻⁸)(9.81) = 4.076 × 10⁻⁴ N. Applying Stokes' law F_d = 6 π η r v_T gives η = (4.076 × 10⁻⁴) / (6 π × 2.00 × 10⁻³ × 0.0450) = (4.076 × 10⁻⁴) / (1.696 × 10⁻³) = 0.240 Pa s.",
        markScheme: [
          {
            point: "Calculates sphere volume V = (4/3)π(2.00 × 10⁻³)³ = 3.35 × 10⁻⁸ m³ (or cancels V symbolically into 2r²(ρ_s − ρ_f)g / (9v_T)).",
            keywords: ["3.35", "3.351", "2r²", "9v_t"],
          },
          {
            point: "Applies vertical equilibrium including buoyancy: F_d = mg − F_b = (ρ_glass − ρ_fluid) V g.",
            keywords: ["f_b + f_d = mg", "2500 - 1260", "1240"],
          },
          {
            point: "Calculates viscous drag force F_d = 4.08 × 10⁻⁴ N (or correctly substitutes all SI terms into Stokes' law).",
            keywords: ["4.076", "4.08", "6 π η r"],
          },
          {
            point: "Solves accurately for dynamic viscosity η = 0.240 Pa s (accept 0.24 Pa s).",
            keywords: ["0.240", "0.24 pa"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Wrong volume formula or omits Stokes' law." },
          { band: "1–2", marks: [1, 2], descriptor: "Omits buoyancy force (getting 0.484 Pa s) or makes a power-of-ten error with radius." },
          { band: "3–4", marks: [3, 4], descriptor: "Includes buoyancy properly via (ρ_s − ρ_f), applies F_d = 6πηrv_T, and obtains η = 0.240 Pa s." },
        ],
        commonError:
          "Neglecting upward buoyancy from the dense glycerine (using 2500 instead of 2500 − 1260 = 1240 kg m⁻³), which more than doubles the calculated viscosity to 0.484 Pa s.",
      },
      {
        id: "a1-mechanics-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "forces-newton-friction",
        strategy: "Comparing normal reaction under upward pull vs downward push",
        marks: 4,
        question:
          "A gardener moves a heavy lawn roller across rough grass using a handle inclined at {{35°}} to the horizontal. With the exact same applied force magnitude {{F}}, explain using vertical force balance and friction laws why **pulling** the handle upwards at {{35°}} is significantly easier than **pushing** it downwards at {{35°}}.",
        hints: [
          "Compare the horizontal forward component F cos 35° in both cases — is it any different?",
          "Write the vertical equilibrium equation for normal reaction F_N when pulling upwards versus pushing downwards.",
          "Link the change in F_N directly to dynamic friction F_f = μ_d F_N and net horizontal force.",
        ],
        modelAnswer:
          "For identical force magnitude F at 35°, the forward horizontal component F cos 35° is identical whether pulling or pushing. However, when pulling upwards, the vertical component F sin 35° lifts slightly against gravity, lowering the normal reaction to F_N = mg − F sin 35°. When pushing downwards, the vertical component presses into the ground, raising normal reaction to F_N = mg + F sin 35°. Because dynamic friction obeys F_f = μ_d F_N, pulling generates strictly less opposing friction and thus a larger forward net force than pushing.",
        markScheme: [
          {
            point: "Notes horizontal forward force component F cos 35° is identical in both pulling and pushing.",
            keywords: ["f cos 35", "identical"],
          },
          {
            point: "When pulling upwards, vertical component reduces normal force to F_N = mg − F sin 35°.",
            keywords: ["mg - f sin 35", "lowering the normal reaction", "lifts slightly"],
          },
          {
            point: "When pushing downwards, vertical component increases normal force to F_N = mg + F sin 35°.",
            keywords: ["mg + f sin 35", "raising normal reaction", "presses into"],
          },
          {
            point: "Links F_f = μ_d F_N directly to lower resistive friction (and larger forward net force) when pulling.",
            keywords: ["f_f = μ_d f_n", "less opposing friction", "larger forward net force"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Claims horizontal pull is larger or relies only on human anatomy without force resolution." },
          { band: "1–2", marks: [1, 2], descriptor: "States pushing increases ground pressure/friction without writing vertical force balance or F_f = μ_d F_N." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete vector resolution contrasting F_N = mg − F sin 35° vs mg + F sin 35° and linking to μ_d F_N." },
        ],
        commonError:
          "Stating that pulling gives a larger horizontal force component than pushing — both have the exact same horizontal component F cos 35°; the entire difference arises from how the vertical component alters F_N and hence friction.",
      },
      {
        id: "a1-mechanics-p4-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "momentum-circular",
        strategy: "Mass independence of flat-curve maximum cornering speed",
        marks: 3,
        question:
          "A fully loaded delivery truck and a lightweight sports car fitted with identical rubber tyres round the same flat circular bend. Explain why both vehicles share the exact same theoretical maximum cornering speed before skidding, and explain how rain lowering {{μ_s}} alters this safe speed limit.",
        hints: [
          "Identify which real force provides the inward centripetal force on a flat horizontal curve.",
          "Equate maximum static friction μ_s mg to mv_max² / r and inspect the role of mass m.",
          "Examine how v_max = √(μ_s g r) responds when μ_s decreases on wet tarmac.",
        ],
        modelAnswer:
          "On a flat bend, sideways static friction supplies the required inward centripetal force; at the skidding threshold, μ_s mg = m v_max² / r. Mass m appears on both sides and cancels completely, yielding v_max = √(μ_s g r), which depends only on tyre–road grip, gravity, and bend radius — never on vehicle mass. When rain wets the asphalt, μ_s drops, cutting the available inward friction and lowering the safe speed limit in proportion to √μ_s.",
        markScheme: [
          {
            point: "Identifies sideways static friction as the centripetal force and writes μ_s mg = m v_max² / r at the slip threshold.",
            keywords: ["sideways static friction", "μ_s mg = m v_max"],
          },
          {
            point: "Shows mass m cancels out, giving v_max = √(μ_s g r) independent of vehicle mass.",
            keywords: ["cancels completely", "√(μ_s g r)", "never on vehicle mass"],
          },
          {
            point: "Explains rain reduces μ_s, decreasing available centripetal friction and lowering v_max (proportional to √μ_s).",
            keywords: ["μ_s drops", "lowering the safe speed", "√μ_s"],
          },
        ],
        commonError:
          "Claiming the heavier truck has a higher maximum cornering speed because its friction force μ_s mg is larger — students forget that its required centripetal force mv²/r is ALSO proportionally larger by the exact same factor m.",
      },
      {
        id: "a1-mechanics-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "momentum-circular",
        strategy: "Upright vertical circular motion on a Ferris wheel",
        marks: 4,
        question:
          "A {{65.0}} kg passenger sits upright on a horizontal seat inside a Ferris wheel cabin moving in a vertical circle of radius {{20.0}} m at a steady period of {{40.0}} s ({{g = 9.81}} m s⁻²). Calculate (a) the passenger's linear speed, (b) the magnitude of the resultant centripetal force, (c) the upward normal force exerted by the seat at the highest point, and (d) the upward normal force exerted by the seat at the lowest point.",
        hints: [
          "Find linear speed via v = 2πR / T, then centripetal force F_c = m v² / R.",
          "Because the rider stays UPRIGHT on top of the seat at the top, F_N points UPWARDS while weight mg points DOWNWARDS (toward the centre): mg − F_N = F_c.",
          "At the bottom, the centre lies ABOVE the rider, so F_N − mg = F_c.",
        ],
        modelAnswer:
          "(a) Circumferential speed is v = 2πR / T = 2π(20.0) / 40.0 = π = 3.14 m s⁻¹. (b) Centripetal force magnitude is F_c = m v² / R = 65.0(3.142)² / 20.0 = 32.1 N. Passenger weight is mg = 65.0 × 9.81 = 637.7 N. (c) At the summit, weight points toward the centre while seat reaction acts upwards away from it, so mg − F_N = F_c, giving F_N = 637.7 − 32.1 = 606 N (passenger feels slightly lighter). (d) At the bottom, seat reaction points toward the centre while weight opposes it, so F_N − mg = F_c, giving F_N = 637.7 + 32.1 = 670 N (passenger feels slightly heavier).",
        markScheme: [
          {
            point: "Calculates linear speed v = 2π(20.0)/40.0 = 3.14 m s⁻¹.",
            keywords: ["3.14", "3.142"],
          },
          {
            point: "Calculates resultant centripetal force F_c = mv²/R = 32.1 N.",
            keywords: ["32.1", "32.08"],
          },
          {
            point: "Applies mg − F_N = F_c at the highest point to calculate upward normal force F_N = 606 N (605.6 N).",
            keywords: ["606", "605.6", "mg - f_n"],
          },
          {
            point: "Applies F_N − mg = F_c at the lowest point to calculate upward normal force F_N = 670 N (669.7 N).",
            keywords: ["670", "669.7", "f_n - mg"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Confuses period T with angular speed ω or omits weight mg." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds v and F_c accurately, but reverses sign at top or bottom." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly determines v = 3.14 m s⁻¹, F_c = 32.1 N, F_N(top) = 606 N, and F_N(bottom) = 670 N." },
        ],
        commonError:
          "Using the upside-down roller-coaster loop equation F_N + mg = mv²/r at the top of a Ferris wheel — an upright Ferris wheel passenger sits ON TOP of the seat, so F_N acts upwards and mg − F_N = mv²/r.",
      },
      {
        id: "a1-mechanics-p4-q07",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "momentum-circular",
        strategy: "Variable-mass vertical rocket launch dynamics",
        marks: 5,
        question:
          "A {{2.40}} kg model rocket stands vertically on a launch pad ({{g = 9.81}} m s⁻²). Upon ignition, its motor ejects hot exhaust gas straight downwards at {{450}} m s⁻¹ relative to the rocket at a constant burn rate of {{0.080}} kg s⁻¹. (a) Calculate the upward thrust produced by the engine. (b) Calculate the rocket's initial upward acceleration immediately at lift-off. (c) Explain why the rocket's upward acceleration increases as it climbs even if engine thrust stays constant. (d) Explain why this propulsion mechanism still works in the vacuum of space.",
        hints: [
          "Apply Newton's second law as rate of change of momentum: F_thrust = v_exhaust (Δm/Δt).",
          "At lift-off, net upward force is F_thrust − mg; divide by launch mass 2.40 kg.",
          "Inspect a = (F_thrust − mg)/m = (F_thrust / m) − g as propellant mass burns away.",
        ],
        modelAnswer:
          "(a) By Newton's second law in momentum-rate form, upward thrust equals F_thrust = (Δm/Δt) v_exhaust = 0.080 × 450 = 36.0 N. (b) Launch weight is mg = 2.40 × 9.81 = 23.54 N, so net upward force is F_net = 36.0 − 23.54 = 12.46 N, yielding initial upward acceleration a = 12.46 / 2.40 = 5.19 m s⁻². (c) As fuel burns and leaves the nozzle, total remaining mass m and weight mg continuously shrink; from a = (F_thrust − mg)/m = F_thrust/m − g, both the numerator rises and the denominator falls, so upward acceleration grows steadily. (d) Propulsion relies strictly on Newton's third law and momentum conservation between the craft and its own expelled gas, requiring no surrounding atmosphere to push against.",
        markScheme: [
          {
            point: "Applies F = (Δm/Δt) v to calculate upward thrust = 0.080 × 450 = 36.0 N.",
            keywords: ["36.0 n", "36 n"],
          },
          {
            point: "Calculates initial weight (23.5 N) and net upward force F_net = 36.0 − 23.54 = 12.46 N.",
            keywords: ["23.54", "12.46", "12.5"],
          },
          {
            point: "Divides net force by 2.40 kg to obtain initial upward acceleration a = 5.19 m s⁻².",
            keywords: ["5.19"],
          },
          {
            point: "Explains burning propellant decreases total mass m (and weight mg), raising a = (F_thrust − mg)/m during ascent.",
            keywords: ["remaining mass", "continuously shrink", "f_thrust/m"],
          },
          {
            point: "Explains vacuum operation via Newton's third law / momentum conservation with expelled exhaust (no air needed).",
            keywords: ["newton's third law", "no surrounding atmosphere", "expelled gas"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Uses ½mv² for thrust or claims exhaust pushes off the launch pad." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds 36.0 N thrust, but forgets to subtract weight mg when finding initial acceleration." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct 36.0 N and 5.19 m s⁻², with one of the two qualitative explanations complete." },
          { band: "5", marks: [5, 5], descriptor: "Accurate thrust and lift-off acceleration plus complete explanations of decreasing mass raising acceleration and vacuum propulsion." },
        ],
        commonError:
          "Dividing total thrust 36.0 N directly by 2.40 kg (obtaining 15.0 m s⁻²) while forgetting to subtract the downward weight 23.5 N before finding lift-off acceleration.",
      },
      {
        id: "a1-mechanics-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "work-energy-power",
        strategy: "1D momentum conservation followed by elasticity test",
        marks: 4,
        question:
          "On a frictionless linear air track, a {{1.20}} kg glider moving right at {{5.00}} m s⁻¹ collides head-on with a {{0.80}} kg glider moving left at {{2.50}} m s⁻¹. Immediately after the collision, the {{1.20}} kg glider continues moving right at {{1.00}} m s⁻¹. (a) Calculate the velocity (magnitude and direction) of the {{0.80}} kg glider after impact. (b) Perform kinetic energy calculations to determine whether the collision is elastic or inelastic.",
        hints: [
          "Take right as positive: u_1 = +5.00 m s⁻¹, u_2 = −2.50 m s⁻¹, v_1 = +1.00 m s⁻¹.",
          "Conserve total linear momentum to solve for v_2, keeping careful track of signs.",
          "Calculate total kinetic energy BEFORE impact and total kinetic energy AFTER impact separately (remember KE is always positive!).",
        ],
        modelAnswer:
          "(a) Taking right as positive, total initial momentum is p_i = (1.20)(+5.00) + (0.80)(−2.50) = 6.00 − 2.00 = +4.00 kg m s⁻¹. Conserving momentum gives 4.00 = (1.20)(+1.00) + 0.80 v_2, so 0.80 v_2 = 2.80 and v_2 = +3.50 m s⁻¹ (to the right). (b) Total initial kinetic energy is E_ki = ½(1.20)(5.00)² + ½(0.80)(2.50)² = 15.0 + 2.50 = 17.5 J. Total final kinetic energy is E_kf = ½(1.20)(1.00)² + ½(0.80)(3.50)² = 0.60 + 4.90 = 5.50 J. Since E_kf < E_ki (12.0 J is dissipated as heat and sound), the collision is inelastic.",
        markScheme: [
          {
            point: "Computes signed initial momentum p_i = 6.00 − 2.00 = +4.00 kg m s⁻¹.",
            keywords: ["6.00 - 2.00", "4.00 kg m"],
          },
          {
            point: "Solves momentum conservation for v_2 = +3.50 m s⁻¹ to the right.",
            keywords: ["3.50", "to the right"],
          },
          {
            point: "Calculates total initial KE (17.5 J) and total final KE (5.50 J) with both terms positive.",
            keywords: ["17.5", "5.50"],
          },
          {
            point: "Compares E_kf < E_ki (12.0 J lost) and concludes the collision is inelastic.",
            keywords: ["inelastic", "12.0 j"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Sign errors in both momentum and kinetic energy." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly finds v_2 = 3.50 m s⁻¹ OR sets up KE correctly, but misses the other part." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact signed velocity (+3.50 m s⁻¹ right), exact KE comparison (17.5 J vs 5.50 J), and correct inelastic classification." },
        ],
        commonError:
          "Assigning a negative sign to the 0.80 kg glider's initial kinetic energy because it moves left — kinetic energy ½mv² is a strictly positive scalar regardless of velocity direction.",
      },
      {
        id: "a1-mechanics-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "work-energy-power",
        strategy: "Kinetic energy partitioning in recoil via E_k = p²/(2m)",
        marks: 5,
        question:
          "A stationary radioactive nucleus of mass {{M}} undergoes decay, ejecting an alpha particle of mass {{m}} and leaving a recoiling daughter nucleus of mass {{M - m}}. A total kinetic energy {{Q}} is shared between the two products. Using conservation of linear momentum and {{E_k = p^2 / (2m)}}, derive expressions for the kinetic energy of the alpha particle {{E_α}} and the daughter nucleus {{E_d}} in terms of {{M}}, {{m}}, and {{Q}}, and explain physically why the alpha particle carries nearly all of the released energy.",
        hints: [
          "Since initial momentum is zero, what is the relation between the momentum magnitudes p_α and p_d?",
          "Express the ratio E_α / E_d using E_k = p² / (2 mass) with equal p.",
          "Combine E_α / E_d = (M − m) / m with E_α + E_d = Q to isolate E_α and E_d.",
        ],
        modelAnswer:
          "Because the parent nucleus starts at rest with zero momentum, momentum conservation demands that both products fly apart in opposite directions with identical momentum magnitude p (p_α = p_d = p). Substituting into E_k = p²/(2 mass) gives E_α = p²/(2m) and E_d = p²/(2(M − m)), so their energy ratio is E_α / E_d = (M − m) / m. Substituting E_d = (m / (M − m)) E_α into total kinetic energy Q = E_α + E_d yields Q = E_α (1 + m/(M − m)) = E_α (M / (M − m)). Rearranging gives E_α = ((M − m)/M) Q and therefore E_d = (m/M) Q. Because an alpha particle is far lighter than a heavy daughter nucleus (m << M), (M − m)/M is very close to 1, so the lighter fragment attains much higher speed and carries nearly all of Q.",
        markScheme: [
          {
            point: "Applies momentum conservation from rest to establish equal and opposite momenta (p_α = p_d = p).",
            keywords: ["identical momentum magnitude", "p_α = p_d", "equal and opposite"],
          },
          {
            point: "Uses E_k = p²/(2m) for both fragments to obtain ratio E_α / E_d = (M − m) / m.",
            keywords: ["(m - m) / m", "p²/(2m)", "p²/(2(m - m))"],
          },
          {
            point: "Combines with E_α + E_d = Q to derive E_α = ((M − m)/M) Q.",
            keywords: ["((m - m)/m) q", "m / (m - m)"],
          },
          {
            point: "Derives daughter recoil energy E_d = (m/M) Q.",
            keywords: ["(m/m) q", "e_d = (m/m)"],
          },
          {
            point: "Explains that since m << M and the momenta are equal, the much lighter alpha particle takes nearly all of Q (by E_k ∝ 1/mass or by its much higher speed).",
            keywords: ["lighter","inversely proportional","1/m","1/mass","m << m","much higher speed"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Assumes energy splits equally (Q/2 each) or in direct proportion to mass." },
          { band: "1–2", marks: [1, 2], descriptor: "States equal momentum magnitudes and E_k = p²/(2m), but fails to solve algebraically in terms of Q." },
          { band: "3–4", marks: [3, 4], descriptor: "Derives both fractions ((M−m)/M)Q and (m/M)Q correctly with minor omission in physical reasoning." },
          { band: "5", marks: [5, 5], descriptor: "Clean step-by-step algebraic derivation of E_α and E_d plus crisp physical explanation of the m << M limit." },
        ],
        commonError:
          "Assuming the heavier daughter nucleus receives the larger share of kinetic energy because of its larger mass — at equal momentum, E_k = p²/(2m) is INVERSELY proportional to mass, so the lighter fragment takes almost all the kinetic energy.",
      },
      {
        id: "a1-mechanics-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "momentum-circular",
        strategy: "Synthesis of energy conservation and vertical-circle tension",
        marks: 6,
        question:
          "A {{0.30}} kg brass bob hangs from a light {{0.80}} m string. The bob is pulled aside until the string is perfectly horizontal ({{90°}} from the vertical) and released from rest ({{g = 9.81}} m s⁻², negligible air drag). (a) Using energy conservation, calculate the bob's speed at the lowest point of its swing. (b) Derive an expression showing that, for any mass {{m}} and string length {{L}} released horizontally, the string tension at the bottom is always {{3mg}}, and evaluate this tension numerically. (c) Explain why writing {{T = m v^2 / L}} at the lowest point is physically wrong.",
        hints: [
          "When released from horizontal (90°), the vertical drop down to the bottom equals the full string length L = 0.80 m.",
          "Equate mgL = ½mv² to get v² = 2gL, and notice string tension does zero work during the arc.",
          "At the lowest point, write radial Newton's second law T − mg = mv²/L and substitute v² = 2gL.",
        ],
        modelAnswer:
          "(a) String tension acts perpendicularly to the circular arc and does zero work, so mechanical energy is conserved across the vertical drop h = L = 0.80 m: mgL = ½mv², giving v = √(2gL) = √(2 × 9.81 × 0.80) = √15.70 = 3.96 m s⁻¹. (b) At the bottom of the arc, upward tension opposes downward weight while resultant inward force supplies centripetal acceleration: T − mg = mv² / L. Substituting v² = 2gL yields T = mg + m(2gL)/L = mg + 2mg = 3mg, independent of L. Numerically, T = 3 × 0.30 × 9.81 = 8.83 N. (c) Writing T = mv²/L mistakes the *resultant* centripetal force for tension alone; because weight mg pulls radially outwards at the bottom, tension must BOTH balance weight AND provide mv²/L, so T = mg + mv²/L.",
        markScheme: [
          {
            point: "Uses energy conservation with vertical drop h = L: mgL = ½mv² (a note that tension does no work is not required).",
            keywords: ["mgl","mgh","2.35","energy is conserved","conservation of energy","v² = 2gl"],
          },
          {
            point: "Calculates bottom speed v = √(2 × 9.81 × 0.80) = 3.96 m s⁻¹.",
            keywords: ["3.96", "15.70"],
          },
          {
            point: "Writes bottom-of-arc Newton's second law correctly: T − mg = mv² / L.",
            keywords: ["t - mg = mv²", "t = mg +"],
          },
          {
            point: "Substitutes v² = 2gL to prove algebraically T = mg + 2mg = 3mg (independent of L).",
            keywords: ["mg + 2mg", "3mg", "independent of l"],
          },
          {
            point: "Evaluates bottom tension numerically: T = 3(0.30)(9.81) = 8.83 N.",
            keywords: ["8.83", "8.829"],
          },
          {
            point: "Explains mv²/L is the net inward force, not tension alone — tension must balance outward weight mg plus supply mv²/L.",
            keywords: ["net inward force", "mistakes the resultant", "balance weight"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Uses SUVAT along the curved arc or assumes T = mg at the bottom." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates v = 3.96 m s⁻¹ accurately, but sets T = mv²/L = 5.89 N." },
          { band: "3–4", marks: [3, 4], descriptor: "Proves T = 3mg and finds 8.83 N, with incomplete explanation of why tension exceeds mv²/L." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete derivation of v = 3.96 m s⁻¹, algebraic proof of T = 3mg = 8.83 N, and crisp FBD critique of T = mv²/L." },
        ],
        commonError:
          "Setting string tension equal to mv²/L alone (yielding 2mg = 5.89 N instead of 3mg = 8.83 N), forgetting that tension at the lowest point must also support the bob's downward weight mg.",
      },
    ],
  },
];
