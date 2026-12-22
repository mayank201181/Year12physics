import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: CORE LAWS, DERIVATIONS & ANALYTICAL CALCULATIONS
  // ===========================================================================
  {
    id: "d2-induction-p3",
    title: "Written Set 3",
    level: "HL",
    questions: [
      {
        id: "d2-induction-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "magnetic-flux-linkage",
        strategy: "Resolve B into normal and parallel components relative to the loop plane",
        marks: 2,
        question:
          "A flat rectangular frame sits in a uniform magnetic field of flux density {{B}} with the **plane** of the frame inclined at {{25°}} to the field lines. State the angle {{theta}} that must be substituted into {{Φ = B A cos theta}} and explain physically why only one component of {{B}} contributes to magnetic flux.",
        hints: [
          "Recall that {{theta}} is always measured between {{B}} and the **normal** perpendicular to the frame.",
          "Split the magnetic field vector into a component perpendicular to the frame and a component lying along the frame.",
        ],
        modelAnswer:
          "Because θ is measured between B and the normal to the surface, the required angle is θ = 90° − 25° = 65° (so cos 65° = sin 25°). Physically, only the perpendicular component B_⊥ = B cos 65° pierces through the enclosed area to link the loop, whereas the parallel component B sin 65° skims harmlessly along the surface without crossing it.",
        markScheme: [
          {
            point: "Identifies θ = 90° − 25° = 65° as the angle between B and the normal to the frame.",
            keywords: ["65°", "normal to the surface", "cos 65"],
          },
          {
            point: "Explains that only the perpendicular component pierces/crosses the surface while the parallel component skims along it.",
            keywords: ["perpendicular component", "pierces", "skims", "without crossing"],
          },
        ],
        commonError:
          "Substituting 25° directly into Φ = BA cos θ instead of taking its complement 65° to the surface normal.",
      },
      {
        id: "d2-induction-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "faraday-lenz-laws",
        strategy: "Separate induced EMF from induced current and Lenz braking force",
        marks: 2,
        question:
          "A strong bar magnet is pushed rapidly toward two identical copper coils: Coil X has its ends joined together, while Coil Y has a narrow air gap leaving its ends unconnected. Distinguish between the electrical and mechanical effects produced in Coil X and Coil Y.",
        hints: [
          "Check Faraday's law for both coils first — does changing magnetic flux induce an EMF even across an air gap?",
          "Now compare induced current and magnetic braking force in the closed coil versus the open coil.",
        ],
        modelAnswer:
          "Both Coil X and Coil Y have the same induced EMF (ε = −N ΔΦ/Δt) because the rate of change of flux linkage is identical in each. However, only closed Coil X allows an induced current (I = ε/R) to circulate, creating an opposing magnetic field that exerts a repulsive braking force on the magnet; open Coil Y carries zero current and exerts no opposing magnetic force.",
        markScheme: [
          {
            point: "States that both coils develop the same induced EMF because flux linkage changes at the same rate in both.",
            keywords: ["same induced emf", "identical", "rate of change of flux linkage"],
          },
          {
            point: "Contrasts closed Coil X (carries induced current and exerts opposing braking force) against open Coil Y (zero current and no braking force).",
            keywords: ["zero current", "braking force", "opposing magnetic"],
          },
        ],
        commonError:
          "Claiming zero EMF is induced in open Coil Y, confusing the absence of induced current with the absence of induced EMF.",
      },
      {
        id: "d2-induction-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        strategy: "Convert cm² to m², find normal angles, and apply Faraday's law",
        marks: 3,
        question:
          "A 400-turn flat coil of area {{25 cm^2}} sits in a uniform magnetic field of {{0.60 T}} with its **plane** making an angle of {{30°}} to the field lines. Over a duration of {{0.060 s}}, the coil is rotated until its plane lies **perpendicular** to the field lines. Calculate (a) the initial magnetic flux linkage, (b) the final magnetic flux linkage, and (c) the magnitude of the average induced EMF.",
        hints: [
          "Convert {{25 cm^2}} to {{m^2}} using {{1 cm^2 = 10^(-4) m^2}}, and find the initial normal angle {{theta_1 = 90° - 30°}}.",
          "When the plane is perpendicular to {{B}}, the normal angle is {{theta_2 = 0°}}.",
          "Apply {{|ε_avg| = |NΦ_2 - NΦ_1| / Δt}}.",
        ],
        modelAnswer:
          "(a) Converting area gives A = 25 × 10⁻⁴ = 2.5 × 10⁻³ m². Since the plane initially makes 30° with B, the normal angle is θ₁ = 90° − 30° = 60°, so NΦ₁ = 400 × 0.60 × 2.5 × 10⁻³ × cos 60° = 0.30 Wb. (b) When the plane is perpendicular to B, θ₂ = 0° (cos 0° = 1), giving final flux linkage NΦ₂ = 400 × 0.60 × 2.5 × 10⁻³ = 0.60 Wb. (c) By Faraday's law, the average induced EMF magnitude is |ε_avg| = (0.60 − 0.30) / 0.060 = 5.0 V.",
        markScheme: [
          {
            point: "Converts 25 cm² = 2.5 × 10⁻³ m², uses θ₁ = 60°, and calculates initial flux linkage NΦ₁ = 0.30 Wb.",
            keywords: ["0.30 wb", "2.5 × 10⁻³", "2.5 * 10^(-3)", "cos 60"],
          },
          {
            point: "Uses θ₂ = 0° to calculate final magnetic flux linkage NΦ₂ = 0.60 Wb.",
            keywords: ["0.60 wb", "cos 0° = 1"],
          },
          {
            point: "Applies |ε_avg| = |Δ(NΦ)| / Δt = (0.60 − 0.30) / 0.060 = 5.0 V.",
            keywords: ["5.0 v", "= 5.0"],
          },
        ],
        commonError:
          "Dividing 25 cm² by 100 instead of 10,000, or substituting cos 30° instead of cos 60° for the initial plane tilt.",
      },
      {
        id: "d2-induction-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        strategy: "Piecewise Faraday gradient analysis plus induced current and charge",
        marks: 4,
        question:
          "A closed 200-turn coil of area {{5.0 * 10^(-3) m^2}} and total resistance {{4.0 Ω}} lies perpendicular to a uniform magnetic field whose flux density varies as follows: it rises linearly from {{0}} to {{0.80 T}} between {{t = 0}} and {{t = 0.20 s}}, stays steady at {{0.80 T}} until {{t = 0.50 s}}, and drops linearly back to {{0}} at {{t = 0.60 s}}. Calculate (a) the magnitude of the induced EMF during each of the three intervals, (b) the induced current during the final drop, and (c) the total electric charge circulated during the final drop.",
        hints: [
          "Compute {{N A = 200 * 5.0 * 10^(-3) = 1.0 m^2}} first so every interval uses {{|ε| = N A |ΔB / Δt|}}.",
          "Remember that {{Δt}} for the final drop is {{0.60 - 0.50 = 0.10 s}}, not {{0.60 s}}.",
          "Find current via {{I = ε / R}}, then charge via {{Q = I Δt}} (or {{Q = N A ΔB / R}}).",
        ],
        modelAnswer:
          "(a) With NA = 200 × 5.0 × 10⁻³ = 1.0 m²: from 0 to 0.20 s, |ε₁| = 1.0 × (0.80 / 0.20) = 4.0 V; from 0.20 s to 0.50 s, B is steady so ε₂ = 0 V; from 0.50 s to 0.60 s (Δt = 0.10 s), |ε₃| = 1.0 × (0.80 / 0.10) = 8.0 V, with opposite polarity to the first stage. (b) During the final drop, induced current is I₃ = 8.0 / 4.0 = 2.0 A. (c) The total charge circulated during the drop is Q = I₃ Δt = 2.0 × 0.10 = 0.20 C (equivalently NΔΦ/R = 0.80 / 4.0 = 0.20 C).",
        markScheme: [
          {
            point: "Calculates |ε₁| = 4.0 V during 0–0.20 s and correctly states ε₂ = 0 V during the steady plateau.",
            keywords: ["4.0 v", "ε₂ = 0", "0 v"],
          },
          {
            point: "Calculates |ε₃| = 8.0 V during 0.50–0.60 s (using Δt = 0.10 s).",
            keywords: ["8.0 v","8 v","= 8.0"],
          },
          {
            point: "Calculates induced current I₃ = 8.0 / 4.0 = 2.0 A.",
            keywords: ["2.0 a"],
          },
          {
            point: "Calculates total transferred charge Q = 2.0 × 0.10 = 0.20 C.",
            keywords: ["0.20 c"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid application of Faraday's law or circuit equations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes one or two stage EMFs accurately but errs on interval duration Δt, current, or total charge.",
            indicators: ["Commonly divides by 0.60 s instead of 0.10 s or omits the zero-EMF plateau."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate piecewise EMF magnitudes (4.0 V, 0 V, 8.0 V), current (2.0 A), and total charge (0.20 C).",
            indicators: ["Cleanly distinguishes elapsed time t from interval duration Δt across all stages."],
          },
        ],
        commonError:
          "Dividing by the clock reading 0.60 s instead of the interval duration Δt = 0.10 s during the final drop, or forgetting that steady B gives 0 V.",
      },
      {
        id: "d2-induction-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "faraday-lenz-laws",
        strategy: "Link eddy currents, velocity-dependent Lenz drag, and gravitational balance",
        marks: 3,
        question:
          "A strong cylindrical magnet released inside a long vertical copper tube quickly settles to a slow, steady downward speed much smaller than in free fall. Explain why eddy currents brake the magnet, why it settles to a constant speed, and why magnetic braking can never bring the falling magnet to a permanent halt in mid-air.",
        hints: [
          "Explain how the moving magnet's changing flux generates horizontal eddy currents and an upward opposing force.",
          "Connect the velocity dependence of braking force ({{F_B ∝ v}}) to both equilibrium ({{F_B = m g}}) and what would occur if {{v = 0}}.",
        ],
        modelAnswer:
          "As the magnet moves downward, changing magnetic flux through the surrounding copper wall induces horizontal circulating eddy currents (Faraday's law). By Lenz's law, the magnetic field of these currents exerts an upward opposing braking force on the magnet. Because induced EMF, eddy current, and magnetic braking force all grow in proportion to downward speed (F_B ∝ v), the upward drag rises until it exactly balances weight (F_B = mg), yielding zero resultant force and constant terminal velocity. The magnet can never hover motionless in mid-air because if v reached zero, flux would stop changing, eddy currents and upward magnetic braking would vanish, and gravity would immediately pull it downward again.",
        markScheme: [
          {
            point: "Changing magnetic flux induces circulating eddy currents in the copper wall (Faraday's law) creating an upward opposing force (Lenz's law).",
            keywords: ["circulating eddy currents", "upward opposing", "lenz"],
          },
          {
            point: "Braking force increases with speed (F_B ∝ v) until it balances weight (F_B = mg), giving zero net force and terminal velocity.",
            keywords: ["balances weight", "f_b = mg", "terminal velocity", "zero resultant force"],
          },
          {
            point: "If v = 0, flux stops changing so eddy currents and braking force disappear, and gravity pulls the magnet down again.",
            keywords: ["stop changing", "vanish", "pull it downward", "v reached zero"],
          },
        ],
        commonError:
          "Stating that strong enough eddy currents could freeze the magnet motionless in mid-air, overlooking that braking force drops to zero when v = 0.",
      },
      {
        id: "d2-induction-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "motional-emf",
        strategy: "Swept-area Faraday derivation followed by motor-force power balance",
        marks: 4,
        question:
          "A straight conducting rod of length {{L}} slides at constant speed {{v}} along frictionless horizontal U-shaped rails connected across a resistor {{R}}, inside a uniform vertical magnetic field {{B}}. (a) Derive {{ε = B v L}} from Faraday's law using the swept-area method. (b) Hence derive the opposing magnetic braking force {{F_B}} and prove that the mechanical power needed to pull the rod at constant speed equals the electrical power dissipated in {{R}}.",
        hints: [
          "In time {{Δt}}, find distance moved {{Δx = v Δt}}, swept area {{ΔA = L Δx}}, and flux change {{ΔΦ = B ΔA}}.",
          "Combine {{I = ε / R}} with the motor force {{F_B = B I L}}.",
          "Compare {{P_mech = F_app v}} directly against {{P_elec = ε^2 / R}} (or {{I^2 R}}).",
        ],
        modelAnswer:
          "(a) In time interval Δt, the rod advances by Δx = vΔt, increasing the enclosed loop area by ΔA = LΔx = LvΔt. Since B is uniform and perpendicular to the plane, the change in flux is ΔΦ = BΔA = BLvΔt. Applying Faraday's law for one turn (N = 1) gives |ε| = ΔΦ/Δt = (BLvΔt)/Δt = BvL. (b) The induced current is I = ε/R = BvL/R. By Lenz's law, this current experiences an opposing motor force F_B = BIL = B(BvL/R)L = B²L²v/R. To maintain constant velocity, the external agent must pull with F_app = F_B, supplying mechanical power P_mech = F_app v = B²L²v²/R. Meanwhile, electrical heating power in the resistor is P_elec = ε²/R = (BvL)²/R = B²L²v²/R, proving exact equality P_mech = P_elec.",
        markScheme: [
          {
            point: "Expresses swept area ΔA = LvΔt, flux change ΔΦ = BLvΔt, and applies Faraday's law |ε| = ΔΦ/Δt = BvL.",
            keywords: ["δa = lvδt", "δφ = blvδt", "δx = vδt"],
          },
          {
            point: "Finds I = BvL/R and substitutes into F_B = BIL to obtain F_B = B²L²v/R.",
            keywords: ["b²l²v/r", "bil", "bvl/r"],
          },
          {
            point: "Sets applied force equal to F_B at constant velocity to get P_mech = F_app v = B²L²v²/R.",
            keywords: ["p_mech", "f_app v", "b²l²v²/r"],
          },
          {
            point: "Shows electrical power P_elec = ε²/R = (BvL)²/R = B²L²v²/R (or I²R), matching P_mech identically.",
            keywords: ["p_elec", "ε²/r", "exact equality"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid derivation steps shown.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Completes either the swept-area derivation of ε = BvL or the braking force F_B, without verifying mechanical-to-electrical power equality.",
            indicators: ["Often states P_mech = P_elec without showing both algebraic expressions equal B²L²v²/R."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Rigorous, complete algebraic chain from ΔA = LvΔt through ε = BvL and F_B = B²L²v/R to explicit verification that P_mech = P_elec.",
            indicators: ["Explicitly links F_app = F_B via constant velocity before computing F_app v."],
          },
        ],
        commonError:
          "Stating ε = BvL without defining Δx = vΔt and ΔA = LvΔt, or confusing F_B (proportional to v) with power P (proportional to v²).",
      },
      {
        id: "d2-induction-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "motional-emf",
        strategy: "Treat a resistive sliding rod as a real EMF source with internal resistance r",
        marks: 3,
        question:
          "A conducting rod of length {{0.60 m}} and internal resistance {{1.0 Ω}} slides at {{5.0 m s^(-1)}} along resistanceless horizontal rails joined across an external {{2.0 Ω}} load resistor in a uniform vertical {{0.50 T}} magnetic field. Calculate (a) the induced current in the circuit, (b) the terminal potential difference across the {{2.0 Ω}} load resistor, and (c) the fraction of total mechanical input power dissipated as thermal energy inside the rod itself.",
        hints: [
          "Compute {{ε = B v L}} first, then divide by the **sum** of internal and external resistance {{R_total = r + R}}.",
          "Terminal p.d. across the load is {{V = I R}} (less than {{ε}} because of internal drop {{I r}}).",
          "Compare {{P_rod = I^2 r}} with total power {{P_total = I^2 (r + R)}}.",
        ],
        modelAnswer:
          "(a) The motional EMF is ε = BvL = 0.50 × 5.0 × 0.60 = 1.5 V. With total resistance R_total = 1.0 + 2.0 = 3.0 Ω, the induced current is I = 1.5 / 3.0 = 0.50 A. (b) The terminal potential difference across the external load is V = IR = 0.50 × 2.0 = 1.0 V. (c) Thermal power dissipated inside the rod is P_rod = I²r = (0.50)² × 1.0 = 0.25 W out of total power P_total = I²(r + R) = 0.75 W, so the fraction dissipated inside the rod is 0.25 / 0.75 = 1/3 (33.3%, equal to r/(r + R)).",
        markScheme: [
          {
            point: "Finds ε = 1.5 V and divides by total resistance 3.0 Ω to obtain current I = 0.50 A.",
            keywords: ["1.5 v", "3.0 ω", "0.50 a"],
          },
          {
            point: "Calculates terminal potential difference across the 2.0 Ω load: V = IR = 1.0 V.",
            keywords: ["1.0 v", "v = ir"],
          },
          {
            point: "Finds power in rod 0.25 W vs total 0.75 W, giving fraction 1/3 (or 33.3% / 0.33).",
            keywords: ["0.25 w", "1/3", "33.3%", "0.33"],
          },
        ],
        commonError:
          "Ignoring the rod's internal resistance r = 1.0 Ω when computing current, or reporting the full EMF 1.5 V as the terminal voltage across the 2.0 Ω resistor.",
      },
      {
        id: "d2-induction-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        strategy: "Halve peak-to-peak oscilloscope voltage and invert ε₀ = NBAω",
        marks: 4,
        question:
          "An oscilloscope connected to a 120-turn AC generator coil of cross-sectional area {{0.015 m^2}} displays a sinusoidal waveform with a **peak-to-peak** EMF of {{36.0 V}}, completing {{2}} full cycles every {{0.040 s}}. Calculate (a) the output frequency {{f}} and angular speed {{ω}}, (b) the maximum magnetic flux linkage {{NΦ_0}}, (c) the uniform magnetic flux density {{B}}, and (d) the new peak-to-peak EMF if rotation frequency is reduced to {{30 Hz}}.",
        hints: [
          "Two full cycles in {{0.040 s}} means one period is {{T = 0.020 s}} — convert {{T}} to {{f}} and {{ω = 2 pi f}}.",
          "Remember that **peak amplitude {{ε_0}}** is **half** of the peak-to-peak reading!",
          "Use {{NΦ_0 = ε_0 / ω}}, then {{B = NΦ_0 / (N A)}}, and scale proportionally for part (d).",
        ],
        modelAnswer:
          "(a) With 2 cycles in 0.040 s, period T = 0.020 s, so frequency f = 1/0.020 = 50 Hz and angular speed ω = 2π(50) = 100π ≈ 314 rad s⁻¹. (b) Halving the peak-to-peak voltage gives peak EMF ε₀ = 36.0 / 2 = 18.0 V. Thus maximum flux linkage is NΦ₀ = ε₀ / ω = 18.0 / (100π) = 0.0573 Wb (57.3 mWb). (c) Since NΦ₀ = NBA, B = 0.05730 / (120 × 0.015) = 0.05730 / 1.80 = 0.0318 T (31.8 mT). (d) Because EMF scales directly with frequency, reducing f from 50 Hz to 30 Hz scales the peak-to-peak EMF to 36.0 × (30 / 50) = 21.6 V (peak 10.8 V).",
        markScheme: [
          {
            point: "Finds T = 0.020 s, f = 50 Hz, and ω = 100π ≈ 314 rad s⁻¹.",
            keywords: ["50 hz", "314", "100π"],
          },
          {
            point: "Halves peak-to-peak voltage to get ε₀ = 18.0 V and computes NΦ₀ = 0.0573 Wb (57.3 mWb).",
            keywords: ["18.0 v", "0.0573", "57.3 mwb"],
          },
          {
            point: "Divides NΦ₀ by NA = 1.80 m² to find B = 0.0318 T (31.8 mT).",
            keywords: ["0.0318", "31.8 mt"],
          },
          {
            point: "Scales proportionally to 30 Hz to obtain new peak-to-peak EMF = 21.6 V (peak 10.8 V).",
            keywords: ["21.6 v", "10.8 v"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid waveform extraction or generator calculation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds f and ω correctly or scales to 30 Hz, but mistakes peak-to-peak for amplitude or omits 2π.",
            indicators: ["Classic factor-of-2 error using ε₀ = 36.0 V instead of 18.0 V."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate end-to-end calculation of f, ω, NΦ₀, B, and scaled peak-to-peak EMF with correct units and precision.",
            indicators: ["Cleanly halves 36.0 V to 18.0 V and divides by 100π rather than 50."],
          },
        ],
        commonError:
          "Using the peak-to-peak reading 36.0 V directly as the amplitude ε₀ (doubling NΦ₀ and B), or treating 0.040 s as one period instead of two.",
      },
      {
        id: "d2-induction-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "motional-emf",
        strategy: "Track flux change, induced current polarity, and net force across all entry/interior/exit stages",
        marks: 4,
        question:
          "A closed square copper loop falls vertically from rest in a field-free region and passes completely through a tall horizontal slab of uniform magnetic field (taller than the loop) directed perpendicular to the loop's plane. Describe and explain how the loop's downward acceleration and its induced current (size and direction) behave while (a) entering the top boundary, (b) travelling completely inside the slab, and (c) leaving the bottom boundary.",
        hints: [
          "Determine when enclosed magnetic flux is increasing, constant, and decreasing.",
          "Remember that Lenz's law opposes motion at **both** boundaries, and compare exit speed with entry speed after free fall inside the slab.",
        ],
        modelAnswer:
          "(a) While entering the top boundary, enclosed flux increases, inducing a current in one direction (I = BLv/R for side L and resistance R, so it grows as the loop speeds up), whose interaction with the field exerts an upward Lenz braking force on the bottom edge; this opposes weight so downward acceleration drops below g (and decreases as speed builds). (b) Once wholly inside the uniform slab, enclosed flux is constant (ΔΦ/Δt = 0) and equal motional EMFs on top and bottom edges cancel, so induced current and braking force drop to zero and the loop accelerates freely downward at g. (c) While leaving the bottom boundary, enclosed flux decreases, so induced current reverses direction to oppose the decrease, again producing an upward Lenz braking force on the top edge. Because the loop accelerated freely at g while inside, it can reach the bottom boundary faster than at entry, causing a larger exit current and a braking force that can even exceed mg (the resultant force is then upward, so the loop slows down).",
        markScheme: [
          {
            point: "Entering: flux increases, inducing current and an upward Lenz braking force that reduces downward acceleration below g.",
            keywords: ["below g", "flux increases", "upward lenz"],
          },
          {
            point: "Wholly inside: flux is constant (ΔΦ/Δt = 0) / opposite-edge EMFs cancel, so current is zero and acceleration returns to free-fall g.",
            keywords: ["cancel", "accelerates freely", "drop to zero"],
          },
          {
            point: "Leaving: flux decreases, inducing current in the opposite/reversed direction and again exerting an upward braking force.",
            keywords: ["reverses direction", "flux decreases", "upward lenz braking"],
          },
          {
            point: "Recognises free fall inside increases speed at exit, producing a larger exit current/braking force that can exceed mg (decelerating the loop).",
            keywords: ["exceed mg", "decelerating", "larger exit current"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant physics of moving loops in uniform magnetic fields.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies zero current inside or braking at entry without clearly explaining reversal of current on exit or acceleration returning to g.",
            indicators: ["Often wrongly claims magnetic braking continues while the loop is wholly inside."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete stage-by-stage synthesis covering opposing braking (< g) on entry, zero current and free fall (g) inside, reversed current and stronger upward braking on exit.",
            indicators: ["Explicitly justifies how exit braking can exceed weight mg after free-fall acceleration inside."],
          },
        ],
        commonError:
          "Claiming the loop experiences magnetic braking throughout its entire passage inside the slab, or thinking the braking force flips downward when the current reverses on exit.",
      },
      {
        id: "d2-induction-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "ac-generators-sinusoidal",
        strategy: "Couple sinusoidal EMF, cycle-averaged resistive power, and rotational torque P = τω",
        marks: 5,
        question:
          "A hydroelectric turbine spins an ideal 100-turn AC generator coil of area {{0.025 m^2}} at {{50 Hz}} inside a uniform magnetic field of {{0.40 T}}, connected across a {{50 Ω}} resistive load. Given that the mean value of {{sin^2(ωt)}} over a full cycle is {{1/2}}: (a) calculate the peak induced EMF and peak current; (b) calculate the average electrical power dissipated in the load; (c) determine the average opposing magnetic torque exerted on the turbine shaft; and (d) explain quantitatively how halving the load resistance to {{25 Ω}} at constant {{50 Hz}} affects peak EMF, power output, and the driving torque required from the water.",
        hints: [
          "Find {{ω = 2 pi f = 100 pi rad s^(-1)}} and {{ε_0 = N B A ω}}.",
          "Remember {{P_avg = ε_0^2 / (2 R)}}, and link rotational power to torque via {{P_avg = τ_avg ω}}.",
          "In part (d), check whether {{ε_0}} depends on {{R}}, then trace how {{I}}, {{P_avg}}, and {{τ_avg}} scale when {{R}} halves.",
        ],
        modelAnswer:
          "(a) Angular speed is ω = 2π(50) = 100π ≈ 314 rad s⁻¹, giving peak EMF ε₀ = NBAω = 100 × 0.40 × 0.025 × 100π = 100π ≈ 314 V. Peak current is I₀ = ε₀ / R = 100π / 50 = 2π ≈ 6.28 A. (b) Using the ½ cycle average of sin²(ωt), average electrical power is P_avg = ε₀² / (2R) = (100π)² / 100 = 100π² ≈ 987 W. (c) By conservation of energy, P_avg = τ_avg ω, so average opposing magnetic torque is τ_avg = P_avg / ω = 100π² / (100π) = π ≈ 3.14 N m. (d) Halving load resistance to 25 Ω at constant 50 Hz leaves peak EMF unchanged at 314 V (independent of R), but doubles induced current to 12.6 A and doubles average electrical power to 1974 W (1.97 kW). By Lenz's law, the doubled current doubles the opposing magnetic braking torque to 6.28 N m, so the water flow must supply twice the driving torque to keep rotation steady at 50 Hz.",
        markScheme: [
          {
            point: "Calculates ω = 100π rad s⁻¹ and peak EMF ε₀ = 100π ≈ 314 V.",
            keywords: ["314 v", "100π"],
          },
          {
            point: "Calculates peak current I₀ = ε₀ / R = 2π ≈ 6.28 A.",
            keywords: ["6.28 a", "2π"],
          },
          {
            point: "Calculates average power P_avg = ε₀² / (2R) = 100π² ≈ 987 W.",
            keywords: ["987 w", "100π²"],
          },
          {
            point: "Determines average opposing torque τ_avg = P_avg / ω = π ≈ 3.14 N m.",
            keywords: ["3.14 n m", "p_avg / ω"],
          },
          {
            point: "Explains that halving R leaves ε₀ unchanged (314 V) while doubling current, power (~1.97 kW), and Lenz opposing/driving torque (~6.28 N m).",
            keywords: ["unchanged", "1.97 kw", "1974", "6.28 n m", "twice the driving torque"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid generator power or torque analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Calculates peak EMF and/or peak current correctly, with major errors in cycle-averaged power, torque, or resistance scaling.",
            indicators: ["Commonly omits the 1/2 factor in P_avg or divides P by f instead of ω."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correctly evaluates ε₀, I₀, P_avg, and τ_avg, with minor omission or qualitative treatment of the 25 Ω load change.",
            indicators: ["Accurate quantitative mechanics–electricity coupling via P = τω."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete, exact multi-step audit from ω and ε₀ through P_avg and τ_avg to quantitative Lenz-torque doubling when R is halved.",
            indicators: ["Explicitly states ε₀ remains 314 V while both P_avg and τ_avg double."],
          },
        ],
        commonError:
          "Forgetting the factor of 1/2 in average sinusoidal power (getting 1974 W instead of 987 W), or dividing power by frequency 50 Hz instead of angular speed ω = 100π rad s⁻¹ when finding torque.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: EXPERIMENTAL ANALYSIS, APPLICATIONS & EXTENDED SYNTHESIS
  // ===========================================================================
  {
    id: "d2-induction-p4",
    title: "Written Set 4",
    level: "HL",
    questions: [
      {
        id: "d2-induction-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "magnetic-flux-linkage",
        strategy: "Identify the effective cross-sectional area where B is actually non-zero",
        marks: 2,
        question:
          "A long narrow solenoid of cross-sectional area {{12 cm^2}} produces a uniform interior magnetic field of {{0.35 T}} and negligible field outside. A flat 500-turn pick-up coil of larger area {{30 cm^2}} encircles the solenoid coaxially with its plane perpendicular to the solenoid axis. Calculate the magnetic flux linkage through the pick-up coil and explain why the {{30 cm^2}} area is not used.",
        hints: [
          "Where inside the pick-up coil do magnetic field lines actually pass through?",
          "Convert the effective area from {{cm^2}} to {{m^2}} using {{10^(-4)}} before evaluating {{NΦ = N B A_eff}}.",
        ],
        modelAnswer:
          "Because the magnetic field is confined entirely inside the solenoid core and is negligible in the outer ring between 12 cm² and 30 cm², only the 12 cm² cross-section (1.2 × 10⁻³ m²) carries magnetic flux. Therefore, the flux linkage through the pick-up coil is NΦ = 500 × 0.35 × 1.2 × 10⁻³ = 0.21 Wb.",
        markScheme: [
          {
            point: "Explains that field lines are confined to the solenoid interior, so only the 12 cm² (1.2 × 10⁻³ m²) area carries flux.",
            keywords: ["confined", "1.2 × 10⁻³", "1.2 * 10^(-3)", "interior"],
          },
          {
            point: "Calculates NΦ = 500 × 0.35 × 1.2 × 10⁻³ = 0.21 Wb.",
            keywords: ["0.21 wb"],
          },
        ],
        commonError:
          "Substituting the outer pick-up coil's 30 cm² area into NBA (giving 0.525 Wb), overlooking that B = 0 outside the solenoid core.",
      },
      {
        id: "d2-induction-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Outline",
        guideRef: "ac-generators-sinusoidal",
        strategy: "Separate frequency-dependent from geometry/field-dependent factors in ε₀ = 2πfNBA",
        marks: 2,
        question:
          "An engineer wants to double the peak EMF of a rotating-coil AC generator from {{12 V}} to {{24 V}}. Outline one modification that doubles the peak EMF while **doubling** the output frequency, and a second modification that doubles the peak EMF while keeping the output frequency **unchanged**.",
        hints: [
          "Examine each variable in {{ε_0 = 2 pi f N B A}}.",
          "Which single variable alters both {{ε_0}} and the period {{T = 1 / f}}, and which variables alter only {{NΦ_0 = N B A}}?",
        ],
        modelAnswer:
          "First, doubling the rotational spin rate (frequency f or angular speed ω) doubles the peak EMF from 12 V to 24 V because the same flux change occurs in half the time, while simultaneously doubling output frequency (halving period). Second, doubling the turn count N, magnetic field strength B, or coil area A while maintaining the original spin rate doubles peak flux linkage NBA and hence doubles peak EMF to 24 V without changing output frequency.",
        markScheme: [
          {
            point: "Doubling spin rate (f or ω) doubles peak EMF (faster rate of flux change) AND doubles output frequency.",
            keywords: ["spin rate", "half the time", "angular speed"],
          },
          {
            point: "Doubling N, B, or coil area A at fixed spin rate doubles peak flux linkage NBA and peak EMF while keeping frequency constant.",
            keywords: ["turn count", "peak flux linkage", "nba", "coil area"],
          },
        ],
        commonError:
          "Suggesting doubling rotation speed as a way to raise peak EMF while keeping mains frequency unchanged, forgetting that f and ε₀ scale together.",
      },
      {
        id: "d2-induction-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "faraday-lenz-laws",
        strategy: "Compare closed conducting eddy loops in a solid plate versus interrupted paths in a slotted plate",
        marks: 3,
        question:
          "Two identical flat copper plates swing as pendulums between the poles of a strong horseshoe magnet: Plate A is solid, whereas Plate B has several narrow vertical slots cut from its bottom edge almost to the top. Compare and explain their damping behaviour.",
        hints: [
          "Trace what Faraday's law and Lenz's law produce as solid Plate A enters and exits the magnet gap.",
          "Consider how the vertical slots modify the conducting pathways available to circulating eddy currents.",
        ],
        modelAnswer:
          "Solid Plate A comes to rest very quickly (heavy magnetic damping), whereas slotted Plate B swings freely for much longer (weak damping). As solid Plate A enters and leaves the magnet's field, changing magnetic flux induces large low-resistance circulating eddy currents (Faraday's law). By Lenz's law, these currents experience strong opposing magnetic forces that rapidly brake the motion, converting mechanical energy into thermal energy (I²R heating). In Plate B, the slots interrupt the large conducting loops and force currents into tiny high-resistance paths, severely reducing eddy currents and braking force.",
        markScheme: [
          {
            point: "Identifies that solid Plate A is heavily damped (stops quickly) while slotted Plate B swings much longer.",
            keywords: ["heavily damped", "heavy magnetic damping", "swings freely", "much longer"],
          },
          {
            point: "Explains that changing flux in Plate A induces large eddy currents (Faraday's law), which feel strong opposing forces (Lenz's law), so the swing dies away quickly.",
            keywords: ["eddy currents","opposing magnetic forces","oppose","lenz"],
          },
          {
            point: "Explains that the slots break/interrupt large closed current paths, increasing resistance and greatly reducing eddy currents and braking.",
            keywords: ["interrupt", "high-resistance", "severely reducing"],
          },
        ],
        commonError:
          "Attributing the weaker damping of Plate B solely to its slightly smaller mass rather than the interruption of circulating eddy-current loops.",
      },
      {
        id: "d2-induction-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "faraday-lenz-laws",
        strategy: "Equate area under an ε–t triangle to 2NBA for a 180° search-coil flip",
        marks: 3,
        question:
          "A flat 250-turn square search coil of side {{4.0 cm}} initially lies perpendicular to an unknown uniform magnetic field {{B}}. When rapidly flipped through {{180°}}, the voltage sensor records a triangular induced EMF pulse peaking at {{12.0 V}} over a total duration of {{0.080 s}}. Calculate the magnetic flux density {{B}}.",
        hints: [
          "The area under the triangular {{ε}}–{{t}} pulse equals the magnitude of total flux-linkage change {{|Δ(NΦ)|}}.",
          "Remember that flipping through {{180°}} reverses the sign of flux linkage, so {{|Δ(NΦ)| = 2 N B A}} — and convert {{4.0 cm}} to metres!",
        ],
        modelAnswer:
          "The area under the triangular EMF–time pulse equals the total change in magnetic flux linkage: |Δ(NΦ)| = ½ × 0.080 × 12.0 = 0.48 Wb. Flipping the coil through 180° reverses flux from +NBA to −NBA, so |Δ(NΦ)| = 2NBA. Converting side length gives area A = (0.040 m)² = 1.6 × 10⁻³ m². Solving for flux density gives B = 0.48 / (2 × 250 × 1.6 × 10⁻³) = 0.48 / 0.80 = 0.60 T.",
        markScheme: [
          {
            point: "Computes triangular ε–t area |Δ(NΦ)| = ½ × 0.080 × 12.0 = 0.48 Wb.",
            keywords: ["0.48 wb", "0.48"],
          },
          {
            point: "Uses 2NBA for a 180° flip and converts area A = (0.040)² = 1.6 × 10⁻³ m².",
            keywords: ["2nba", "1.6 × 10⁻³", "1.6 * 10^(-3)"],
          },
          {
            point: "Solves B = 0.48 / 0.80 = 0.60 T.",
            keywords: ["0.60 t"],
          },
        ],
        commonError:
          "Forgetting the factor of 2 for a 180° flip (giving 1.20 T instead of 0.60 T) or omitting the 1/2 factor in the triangle area.",
      },
      {
        id: "d2-induction-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "motional-emf",
        strategy: "Swept circular area per period for a pivoted rotating blade",
        marks: 3,
        question:
          "A straight metal helicopter rotor blade of length {{L}} rotates in a horizontal plane at constant angular speed {{ω}} (frequency {{f}}) perpendicular to the vertical component {{B_V}} of Earth's magnetic field. (a) Derive {{ε = 1/2 B_V ω L^2}} for the induced EMF between the central hub and blade tip. (b) Calculate this EMF in millivolts for {{L = 6.0 m}}, {{f = 5.0 Hz}}, and {{B_V = 5.0 * 10^(-5) T}}.",
        hints: [
          "In one complete period {{T = 2 pi / ω}}, the blade sweeps a full circle of area {{pi L^2}} (or use average speed {{v_avg = 1/2 ω L}} along the blade).",
          "Convert {{f = 5.0 Hz}} into {{ω = 2 pi f}} and express your final voltage in millivolts ({{1 V = 1000 mV}}).",
        ],
        modelAnswer:
          "(a) In one full revolution of period T = 2π/ω, the blade sweeps out a circular area ΔA = πL², cutting magnetic flux ΔΦ = B_V πL². Applying Faraday's law gives ε = ΔΦ/T = (B_V πL²) / (2π/ω) = ½ B_V ω L² (equivalently, speed rises linearly from 0 at the hub to ωL at the tip, giving average speed v_avg = ½ωL and ε = B_V v_avg L = ½ B_V ω L²). (b) With ω = 2π(5.0) = 10π ≈ 31.4 rad s⁻¹, ε = 0.5 × 5.0 × 10⁻⁵ × 10π × (6.0)² = 9.0 × 10⁻³ π ≈ 0.0283 V = 28.3 mV.",
        markScheme: [
          {
            point: "Shows area swept in one period T = 2π/ω is πL² (or average speed v_avg = ½ωL), deriving ε = ½ B_V ω L².",
            keywords: ["πl²", "pi l^2", "v_avg", "½ b_v ω l²", "0.5"],
          },
          {
            point: "Evaluates ω = 2π(5.0) = 10π ≈ 31.4 rad s⁻¹ (or substitutes ε = B_V π L² f).",
            keywords: ["10π", "31.4"],
          },
          {
            point: "Calculates ε = 0.0283 V = 28.3 mV.",
            keywords: ["28.3 mv", "0.0283"],
          },
        ],
        commonError:
          "Using tip speed v = ωL across the whole blade (giving double the true EMF, 56.5 mV) instead of the average speed ½ωL.",
      },
      {
        id: "d2-induction-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "motional-emf",
        strategy: "Determine polarity via Lorentz force q(v × B), then apply zero net loop flux change",
        marks: 3,
        question:
          "A metallic aircraft flies horizontally due **north** in the Northern Hemisphere where the vertical component of Earth's magnetic field points straight **downward**. (a) Deduce which wingtip (east or west) becomes positively charged and which becomes negatively charged. (b) Explain why connecting a cabin lamp between the two wingtips via an insulated wire inside the aircraft cannot light the lamp.",
        hints: [
          "Evaluate the direction of {{v × B}} for {{v}} due north and {{B}} straight downward; remember electrons carry negative charge!",
          "Consider what happens to free electrons inside the return wire travelling northward at the exact same speed as the wings.",
        ],
        modelAnswer:
          "(a) For velocity v due north and vertical magnetic field B pointing downward, the right-hand rule gives v × B pointing due west. Positive charge experiences a westward Lorentz force while negative conduction electrons experience an opposite eastward force, accumulating at the east (right) wingtip and leaving the west (left) wingtip positively charged. (b) Any return wire inside the wings travels northward at the exact same speed through the same downward field, inducing an identical opposing EMF between its ends. Equivalently, the closed wing–wire–lamp loop encloses constant magnetic flux (ΔΦ/Δt = 0), so net EMF and current are strictly zero.",
        markScheme: [
          {
            point: "Uses Lorentz force / right-hand rule (v × B points west; negative electrons forced east) to deduce west wingtip positive and east wingtip negative.",
            keywords: ["west", "east", "positively charged", "electrons"],
          },
          {
            point: "Explains EITHER that the return wire moves at the same velocity through the same field, so it has an equal, opposing EMF, OR that the loop of wing and wire keeps the same area in the same field, so the flux through it does not change.",
            keywords: ["return wire","equal opposing","identical opposing","equal and opposite","constant magnetic flux","flux is constant","flux does not change","no change in flux"],
          },
          {
            point: "Concludes that the net EMF round the loop is therefore zero, so no current flows and the lamp cannot light.",
            keywords: ["strictly zero","zero net emf","net emf is zero","no net emf","emfs cancel","no current","zero current"],
          },
        ],
        commonError:
          "Forgetting that conduction electrons are negatively charged (reversing east and west polarity), or assuming the static wingtip voltage can drive a continuous DC current around an onboard closed loop.",
      },
      {
        id: "d2-induction-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "ac-generators-sinusoidal",
        strategy: "Solve cos(ωt) for exact timing and pair with sin(ωt) via 90° quadrature",
        marks: 4,
        question:
          "A 200-turn AC generator coil of area {{0.010 m^2}} rotates at {{25 Hz}} inside a uniform {{0.50 T}} magnetic field, starting at {{t = 0}} with its plane perpendicular to {{B}}. Calculate (a) the peak magnetic flux linkage {{NΦ_0}}, (b) the peak induced EMF {{ε_0}}, (c) the earliest time {{t > 0}} when instantaneous flux linkage drops to {{0.50 Wb}}, and (d) the magnitude of the instantaneous induced EMF at that exact instant.",
        hints: [
          "Compute {{NΦ_0 = N B A}}, {{ω = 2 pi f}}, and {{ε_0 = NΦ_0 ω}}.",
          "Set {{NΦ(t) = NΦ_0 cos(ωt) = 0.50 Wb}} to solve for {{ωt = pi / 3 rad}} ({{60°}}).",
          "At {{ωt = 60°}}, evaluate {{|ε| = ε_0 sin 60°}} (or {{ε_0 sqrt(1 - 0.50^2)}}).",
        ],
        modelAnswer:
          "(a) Peak flux linkage is NΦ₀ = NBA = 200 × 0.50 × 0.010 = 1.00 Wb. (b) Angular speed is ω = 2π(25) = 50π ≈ 157.1 rad s⁻¹, giving peak EMF ε₀ = NΦ₀ ω = 1.00 × 50π ≈ 157 V. (c) Setting 1.00 cos(50πt) = 0.50 gives 50πt = π/3 rad (60°), so the earliest time is t = 1/150 = 6.67 × 10⁻³ s (6.67 ms). (d) At ωt = 60°, the instantaneous EMF magnitude is |ε| = ε₀ sin 60° = 157.1 × 0.8660 ≈ 136 V (equivalently ε₀ √(1 − 0.50²) = 136 V).",
        markScheme: [
          {
            point: "Calculates peak magnetic flux linkage NΦ₀ = NBA = 1.00 Wb.",
            keywords: ["1.00 wb"],
          },
          {
            point: "Finds ω = 50π rad s⁻¹ and peak EMF ε₀ = 157 V.",
            keywords: ["157 v", "50π"],
          },
          {
            point: "Solves cos(50πt) = 0.50 to obtain 50πt = π/3 and t = 6.67 ms (6.67 × 10⁻³ s).",
            keywords: ["6.67 ms", "6.67 × 10⁻³", "π/3", "1/150"],
          },
          {
            point: "Calculates instantaneous EMF |ε| = 157 sin 60° ≈ 136 V.",
            keywords: ["136 v"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid AC generator flux or EMF calculations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes NΦ₀ and ε₀ accurately, but makes linear-interpolation errors on timing t or instantaneous EMF.",
            indicators: ["Often sets t = T/8 = 5.0 ms (linear) or takes |ε| = 50% of 157 V."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Full sinusoidal precision across all four parts, correctly solving arccos(0.50) = π/3 and computing 136 V via sin 60°.",
            indicators: ["Clean radian/degree consistency throughout parts (c) and (d)."],
          },
        ],
        commonError:
          "Assuming flux drops linearly to half its peak in half a quarter-period (5.0 ms instead of 6.67 ms) or taking instantaneous EMF as 50% of 157 V instead of 86.6% (136 V).",
      },
      {
        id: "d2-induction-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "faraday-lenz-laws",
        strategy: "Contrast Δt-independent total charge Q = |Δ(NΦ)|/R against Δt-sensitive peak EMF",
        marks: 4,
        question:
          "A student measures an unknown uniform magnetic field {{B}} by placing a small closed search coil of {{N}} turns, area {{A}}, and total circuit resistance {{R}} perpendicular to the field and connecting it to a charge sensor. (a) Show why flipping the coil through {{180°}} gives twice the sensitivity (twice the transferred charge {{Q}}) of simply pulling it completely out of the field. (b) Explain why measuring total charge {{Q}} avoids random errors from uneven hand speed, whereas measuring peak induced EMF would be highly sensitive to hand speed.",
        hints: [
          "Write {{|Δ(NΦ)|}} for pulling out ({{NBA → 0}}) versus flipping {{180°}} ({{+NBA → -NBA}}), then substitute into {{Q = |Δ(NΦ)| / R}}.",
          "Inspect whether time interval {{Δt}} appears in {{Q = N |ΔΦ| / R}} versus in instantaneous {{ε = -N dΦ / dt}}.",
        ],
        modelAnswer:
          "(a) Pulling the coil completely out changes flux linkage from NBA to 0, transferring total charge Q_pull = |Δ(NΦ)| / R = NBA / R. Flipping the coil through 180° reverses the normal relative to B, changing flux linkage from +NBA to −NBA so |Δ(NΦ)| = 2NBA and Q_flip = 2NBA / R — exactly twice the charge (double the signal/sensitivity) for the same B. (b) Combining Faraday's law with Ohm's law gives Q = ∫I dt = (1/R)∫|ε| dt = |Δ(NΦ)| / R, in which the duration Δt cancels completely; therefore uneven hand speed has no effect on total measured charge Q. Conversely, peak induced EMF equals the maximum instantaneous rate |d(NΦ)/dt|, which varies directly with how fast the student happens to twist or pull the coil, introducing large random scatter.",
        markScheme: [
          {
            point: "Shows pulling out changes flux linkage by NBA, yielding Q_pull = NBA / R.",
            keywords: ["q_pull", "nba / r"],
          },
          {
            point: "Shows flipping 180° reverses sign from +NBA to −NBA (|Δ(NΦ)| = 2NBA), yielding Q_flip = 2NBA / R (twice the charge).",
            keywords: ["2nba / r", "−nba", "-nba", "twice the charge"],
          },
          {
            point: "Demonstrates Δt cancels in Q = |Δ(NΦ)| / R, making Q independent of uneven hand speed.",
            keywords: ["cancels", "no effect on total"],
          },
          {
            point: "Contrasts peak EMF depending directly on maximum instantaneous rate |d(NΦ)/dt|, causing scatter with hand speed.",
            keywords: ["instantaneous rate", "d(nφ)/dt", "random scatter"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant physics linking flux change, charge, or rate sensitivity.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Notes 2NBA for the flip or mentions Q is time-independent without algebraic proof or contrast with peak EMF.",
            indicators: ["Gives qualitative intuition without deriving Q = |Δ(NΦ)| / R."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clear derivation of Q_flip = 2 Q_pull and rigorous experimental evaluation contrasting Δt cancellation in Q against |d(NΦ)/dt| sensitivity in peak EMF.",
            indicators: ["Explicitly links 180° normal sign reversal to doubled sensitivity and time-cancellation to repeatability."],
          },
        ],
        commonError:
          "Assuming flipping a coil faster increases the total charge Q transferred, forgetting that higher current flows for a proportionally shorter time so Q = |Δ(NΦ)|/R stays invariant.",
      },
      {
        id: "d2-induction-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "motional-emf",
        strategy: "Balance magnetic drag against weight, then track instantaneous acceleration and P_T = mgv_T scaling",
        marks: 5,
        question:
          "A conducting rod of mass {{0.060 kg}} and length {{0.50 m}} slides without friction down vertical conducting rails joined at the top by a {{0.50 Ω}} resistor, inside a uniform horizontal magnetic field of {{0.70 T}} perpendicular to the rails (take {{g = 9.8 m s^(-2)}}). (a) Calculate the rod's terminal velocity {{v_T}}. (b) Calculate the induced current and rate of thermal energy dissipation at terminal velocity. (c) Calculate the rod's downward acceleration at the instant when its downward speed is {{0.60 m s^(-1)}}. (d) Predict and explain quantitatively how the terminal thermal power changes if the magnetic field {{B}} is doubled.",
        hints: [
          "At terminal speed, set upward braking force {{B^2 L^2 v_T / R = m g}}.",
          "Check power two ways: {{P_T = I^2 R}} AND {{P_T = m g v_T}}!",
          "For part (c), compare {{0.60 m s^(-1)}} as a fraction of {{v_T}}; for part (d), find how {{v_T ∝ 1 / B^2}} scales {{P_T = m g v_T}}.",
        ],
        modelAnswer:
          "(a) At terminal velocity, upward magnetic braking equals weight: B²L²v_T / R = mg, so v_T = mgR / (B²L²) = (0.060 × 9.8 × 0.50) / (0.70² × 0.50²) = 0.294 / 0.1225 = 2.40 m s⁻¹. (b) At v_T, motional EMF is ε = 0.70 × 2.40 × 0.50 = 0.84 V, giving induced current I = 0.84 / 0.50 = 1.68 A and thermal power P_T = I²R = (1.68)² × 0.50 = 1.41 W (matching mgv_T = 0.060 × 9.8 × 2.40 = 1.41 W). (c) Because F_B ∝ v, at v = 0.60 m s⁻¹ (= ¼ v_T) the upward braking force is ¼ mg (0.147 N), leaving net downward force ¾ mg and acceleration a = 0.75 g = 7.35 m s⁻². (d) Doubling B increases B² fourfold, so terminal velocity v_T = mgR / (B²L²) drops to one-quarter (0.60 m s⁻¹). Because terminal thermal power equals gravitational power P_T = mgv_T, thermal dissipation also drops to one-quarter (0.353 W) — gravitational potential energy is converted four times more slowly despite the stronger magnetic field.",
        markScheme: [
          {
            point: "Equates B²L²v_T / R = mg to obtain v_T = 2.40 m s⁻¹.",
            keywords: ["2.40 m s", "= 2.40"],
          },
          {
            point: "Calculates ε = 0.84 V, I = 1.68 A, and terminal thermal power P_T = 1.41 W.",
            keywords: ["1.68 a", "1.41 w"],
          },
          {
            point: "Uses F_B ∝ v at 0.60 m s⁻¹ (¼ v_T) to obtain F_B = 0.25 mg (0.147 N) and downward acceleration a = 7.35 m s⁻².",
            keywords: ["7.35 m s", "0.75 g", "0.147 n"],
          },
          {
            point: "Shows doubling B cuts terminal velocity to one-quarter (v_T ∝ 1/B², down to 0.60 m s⁻¹).",
            keywords: ["one-quarter", "fourfold", "v_t = mgr / (b²l²)"],
          },
          {
            point: "Deduces P_T = mgv_T also falls to one-quarter (0.353 W) because gravitational PE is released four times slower.",
            keywords: ["0.353 w", "four times more slowly", "gravitational potential energy"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid terminal-velocity or power analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds terminal velocity or current correctly, but errs on intermediate acceleration or claims doubling B quadruples terminal power.",
            indicators: ["Commonly misapplies P ∝ B² at fixed v instead of tracking P_T = mgv_T ∝ 1/B²."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately calculates v_T, I, P_T, and a at 0.60 m s⁻¹, with partial explanation of the doubled-B power reduction.",
            indicators: ["Correctly links proportional drag F_B ∝ v to a = 7.35 m s⁻²."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete, exact multi-part analysis resolving both intermediate acceleration and the counter-intuitive P_T ∝ 1/B² power reduction via energy conservation.",
            indicators: ["Explicitly calculates 0.353 W and reconciles stronger B with slower gravitational energy release."],
          },
        ],
        commonError:
          "Predicting that doubling B quadruples terminal thermal power using P = B²L²v²/R while forgetting that v_T itself shrinks by a factor of 4 (making P_T drop to one-quarter).",
      },
      {
        id: "d2-induction-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "ac-generators-sinusoidal",
        strategy: "Compare AC vs DC waveforms, switching phase at ε = 0, and load-torque energy conservation",
        marks: 6,
        question:
          "Two identical rotating coils of {{N}} turns and area {{A}} spin at identical angular speed {{ω}} inside identical uniform magnetic fields {{B}}, connected to equal resistive loads {{R}}. Generator X uses two slip rings, whereas Generator Y uses a split-ring commutator. Discuss: (a) how the output EMF waveforms, time-averaged EMFs, and average powers dissipated in {{R}} compare; (b) why the commutator gaps are positioned to reverse external contacts precisely when the coil plane is perpendicular to {{B}}; and (c) how connecting a larger load resistance {{R}} changes the driving torque required on either generator, linking your explanation to Lenz's law and conservation of energy.",
        hints: [
          "Compare {{ε_X(t) = ε_0 sin(ωt)}} against {{ε_Y(t) = |ε_0 sin(ωt)|}} — what happens when you **square** both expressions to find power?",
          "Check what {{NΦ}}, {{d(NΦ)/dt}}, and {{ε}} equal when the coil plane is perpendicular to {{B}}.",
          "Trace {{R}} increasing → {{I = ε / R}} → Lenz opposing torque → mechanical input power {{P = τ ω}}.",
        ],
        modelAnswer:
          "(a) Generator X (slip rings) keeps fixed terminal connections and delivers an alternating sinusoidal waveform ε_X(t) = ε₀ sin(ωt) whose symmetric positive and negative lobes give zero time-averaged EMF over a full cycle. Generator Y (split-ring commutator) swaps external contacts every half-turn to produce a pulsating unidirectional (full-wave) DC output ε_Y(t) = |ε₀ sin(ωt)| with a positive non-zero time-averaged EMF (2ε₀/π). However, because instantaneous heating power ε(t)²/R depends on the square of EMF, sign reversal disappears upon squaring, so both generators dissipate identical average electrical power ε₀²/(2R) in equal loads R. (b) When the coil plane is perpendicular to B, flux linkage reaches its extremum (±NBA), so dΦ/dt = 0 and both instantaneous EMF and current are momentarily zero. Positioning the commutator swap at this zero-EMF instant rectifies the output cleanly at the exact polarity reversal point while avoiding switching high currents that would cause sparking. (c) Increasing load resistance R leaves peak EMF ε₀ = NBAω unchanged (at fixed ω) but reduces induced current I = ε/R and electrical power P = ε²/R. By Lenz's law and conservation of energy (P = τω), the weaker current generates a smaller opposing magnetic braking torque, so a smaller external driving torque is required to maintain constant angular speed.",
        markScheme: [
          {
            point: "Contrasts slip-ring alternating sinusoidal output (zero cycle-average EMF) with split-ring pulsating unidirectional DC |ε₀ sin(ωt)| (positive average EMF).",
            keywords: ["alternating sinusoidal", "pulsating unidirectional", "zero time-averaged", "positive non-zero"],
          },
          {
            point: "Shows average electrical power ε₀²/(2R) is identical for both generators because squaring ε(t)² eliminates sign differences.",
            keywords: ["squaring", "identical average electrical power", "ε₀²/(2r)"],
          },
          {
            point: "Identifies that when the coil plane is perpendicular to B, flux is extremum (±NBA) so dΦ/dt = 0 and instantaneous EMF/current are momentarily zero.",
            keywords: ["extremum", "dφ/dt = 0", "momentarily zero"],
          },
          {
            point: "Explains that ε = 0 is the instant when the EMF is about to reverse, so switching there keeps the output the same way round (or: switching at zero current avoids sparking).",
            keywords: ["polarity reversal","sparking","rectifies","about to reverse","changes direction","change direction","changes sign","same direction"],
          },
          {
            point: "States larger load resistance R leaves ε₀ = NBAω unchanged while reducing induced current I = ε/R and electrical power.",
            keywords: ["reduces induced current", "unchanged", "ε = nbaω", "ε₀ = nbaω"],
          },
          {
            point: "Applies Lenz's law and energy conservation (P = τω) to conclude weaker current produces smaller opposing magnetic torque, requiring less driving torque.",
            keywords: ["smaller opposing", "less driving torque", "smaller external driving torque", "p = τω"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid physics comparing AC/DC generation or torque-load coupling.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Basic qualitative distinction between AC and DC waveforms without addressing equal average power, zero-EMF commutation timing, or reduced torque.",
            indicators: ["Often wrongly claims the DC generator delivers a flat constant voltage or double the power."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Solidly addresses two of the three parts with accurate Faraday/Lenz physics, with minor omission on squared-EMF power equivalence or commutation timing.",
            indicators: ["Correctly explains reduced current and braking torque at higher R."],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Comprehensive synthesis comparing AC/DC waveforms, proving equal ε₀²/(2R) average power, justifying commutation at ε = 0 (plane perpendicular to B), and linking higher R to lower Lenz braking torque via P = τω.",
            indicators: ["Explicitly explains why zero average EMF still delivers full ε₀²/(2R) heating power."],
          },
        ],
        commonError:
          "Thinking a slip-ring AC generator delivers zero average power because its average EMF is zero, or thinking higher load resistance makes the generator harder rather than easier to turn.",
      },
    ],
  },
];
