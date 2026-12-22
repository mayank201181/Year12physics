import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — SL Foundations, Oscillators & Wave Phenomena (10 Written)
  // ===========================================================================
  {
    id: "c1-shm-waves-p3",
    title: "Written Set 3 — SL Foundations, Oscillators & Wave Phenomena",
    level: "SL",
    questions: [
      {
        id: "c1-shm-waves-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "shm-foundations",
        strategy: "Physical origin of isochronism from Hooke's law",
        marks: 2,
        question:
          "A block on a frictionless horizontal track is pulled twice as far from rest on an ideal spring before being released. Explain why the time for one complete cycle stays the same.",
        hints: [
          "Use Hooke's law {{F = -kx}} to compare the restoring force and acceleration at double the extension.",
          "Think about how covering twice the path length at twice the average speed affects the cycle time.",
        ],
        modelAnswer:
          "Because the spring obeys Hooke's law ({{F = -kx}}), doubling the extension doubles the restoring force and therefore doubles the acceleration at every corresponding point in the motion. Although the block covers twice the distance per cycle, its average speed also doubles, so the two factors cancel exactly and the period {{T = 2π sqrt(m/k)}} remains independent of amplitude.",
        markScheme: [
          {
            point: "Hooke's law linearity: doubling extension doubles restoring force and acceleration at every corresponding point of the motion.",
            keywords: ["hooke", "restoring force", "doubles the acceleration", "linear"],
          },
          {
            point: "Doubled average speed compensates exactly for doubled distance (or cites T = 2π√(m/k) independent of amplitude).",
            keywords: ["average speed", "cancel", "independent of amplitude", "sqrt(m/k)"],
          },
        ],
        commonError:
          "Claiming the period doubles because the block travels twice as far, overlooking that the restoring force and average speed double in exact proportion.",
      },
      {
        id: "c1-shm-waves-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Extracting ω, T, and k from an a–x graph",
        marks: 3,
        question:
          "A {{0.50}} kg metal cylinder bounces vertically on a helical spring in SHM. Its acceleration–displacement graph is a straight segment joining {{(-0.050 m, +16.2 m s^(-2))}} and {{(+0.050 m, -16.2 m s^(-2))}}. Calculate (a) the angular frequency {{ω}}, (b) the period {{T}}, and (c) the spring constant {{k}}.",
        hints: [
          "Match the straight-line slope to {{-ω^2}} from {{a = -ω^2 x}}.",
          "Remember to take the square root of {{ω^2}} before computing {{T = 2π / ω}}.",
          "Use {{ω^2 = k / m}} to solve for {{k}}.",
        ],
        modelAnswer:
          "(a) The gradient of the {{a}}–{{x}} line is {{(-16.2 - 16.2) / (0.050 - (-0.050)) = -324}} s⁻². Equating this to {{-ω^2}} gives {{ω^2 = 324}} s⁻², so {{ω = sqrt(324) = 18}} rad s⁻¹. (b) The period is {{T = 2π / ω = 2π / 18 = π / 9 ≈ 0.349}} s (or {{0.35}} s). (c) From {{ω^2 = k / m}}, the spring constant is {{k = m ω^2 = 0.50 * 324 = 162}} N m⁻¹.",
        markScheme: [
          {
            point: "Computes gradient −324 s⁻² = −ω² and takes square root to get ω = 18 rad s⁻¹.",
            keywords: ["18 rad", "= 18", "sqrt(324)"],
          },
          {
            point: "Calculates period T = 2π / 18 ≈ 0.349 s (or 0.35 s).",
            keywords: ["0.349", "0.35", "π / 9", "pi/9"],
          },
          {
            point: "Calculates spring constant k = mω² = 0.50 × 324 = 162 N m⁻¹.",
            keywords: ["162"],
          },
        ],
        commonError:
          "Reading the graph slope magnitude (324 s⁻²) directly as ω instead of ω², which produces a period 18 times too small.",
      },
      {
        id: "c1-shm-waves-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "shm-foundations",
        strategy: "Contrasting g-independence of springs with g-dependence of pendulums",
        marks: 3,
        question:
          "An astronaut brings both a vertical spring oscillator and a simple pendulum from Earth to the Moon, where surface gravity is roughly one-sixth as strong. Explain why the spring oscillator keeps the exact same period while the pendulum swings much more slowly.",
        hints: [
          "For a vertical spring, what role does weight {{mg}} play: shifting static equilibrium, or altering Hooke's law stiffness {{k}}?",
          "Compare {{T = 2π sqrt(m / k)}} with {{T = 2π sqrt(l / g)}}.",
          "Identify which force supplies the restoring torque/acceleration for a simple pendulum.",
        ],
        modelAnswer:
          "On the Moon, weaker gravity merely reduces the spring's static equilibrium extension ({{e = mg / k}}), whereas any displacement {{x}} about that new equilibrium still produces the linear restoring force {{-kx}}. Because {{T = 2π sqrt(m / k)}} has no gravitational dependence, the spring period stays identical. By contrast, a pendulum's tangential restoring force {{-mg sin(θ)}} comes directly from weight; reducing {{g}} by six times weakens the restoring acceleration, lengthening {{T = 2π sqrt(l / g)}} by a factor of {{sqrt(6) ≈ 2.45}}.",
        markScheme: [
          {
            point: "For the vertical spring, weaker gravity only shifts static equilibrium extension (mg/k), leaving restoring force −kx unchanged.",
            keywords: ["equilibrium extension", "static", "-kx", "mg / k"],
          },
          {
            point: "Spring period T = 2π√(m/k) is independent of g (depends only on m and k).",
            keywords: ["sqrt(m / k)", "sqrt(m/k)", "no gravitational", "independent of g"],
          },
          {
            point: "Pendulum restoring force −mg sin θ depends directly on weight/g, so T = 2π√(l/g) lengthens (by √6 ≈ 2.45).",
            keywords: ["sqrt(l / g)", "sqrt(l/g)", "weight", "2.45", "sqrt(6)"],
          },
        ],
        commonError:
          "Assuming that because a vertical spring hangs under gravity, weaker lunar gravity must also slow down its oscillations.",
      },
      {
        id: "c1-shm-waves-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "shm-foundations",
        strategy: "Experimental linearisation of T² vs l to measure g",
        marks: 4,
        question:
          "Outline how a student can use a simple pendulum and a stopwatch to determine the local gravitational field strength {{g}} graphically, including one precaution to keep the motion close to SHM and one precaution to reduce timing error.",
        hints: [
          "State what length {{l}} is measured (from pivot to which point on the bob?) and vary it over several trials.",
          "Keep the swing angle small ({{θ <= 10°}}) for SHM, and time many swings (e.g. 20 oscillations) past a fiducial mark at equilibrium.",
          "Square {{T = 2π sqrt(l / g)}} to identify what axes give a straight line and how its gradient yields {{g}}.",
        ],
        modelAnswer:
          "Measure the pendulum length {{l}} from the pivot to the centre of mass of the bob for at least five different lengths. Release the bob from a small angular displacement ({{θ <= 10°}}) so that {{sin(θ) ≈ θ}} holds and the swing remains close to SHM. To minimise human reaction-time uncertainty, time {{20}} complete oscillations using a fiducial marker placed at the equilibrium midpoint (where speed is highest) and divide total time by {{20}} to obtain period {{T}}. Plot {{T^2}} against {{l}} to obtain a straight line through the origin with gradient {{m = 4π^2 / g}}, then compute {{g = 4π^2 / m}}.",
        markScheme: [
          {
            point: "Varies length l (measured from pivot to bob centre of mass) over multiple lengths and measures period T.",
            keywords: ["centre of mass", "center of mass", "five", "different lengths"],
          },
          {
            point: "SHM precaution: release from small angle (θ ≤ 10°) so sin θ ≈ θ holds.",
            keywords: ["10°", "small angular", "small angle", "sin(θ) ≈ θ"],
          },
          {
            point: "Timing precaution: time multiple swings (e.g. 10–20 oscillations) and divide, and/or use a fiducial marker at equilibrium to cut reaction-time error.",
            keywords: ["reaction-time", "reaction time", "fiducial", "divide total time"],
          },
          {
            point: "Plots T² against l to obtain a straight line of gradient 4π²/g, yielding g = 4π² / gradient.",
            keywords: ["t^2", "4π^2", "4pi^2", "gradient"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid experimental method or graphical analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Measures length and period or mentions one valid precaution, without correctly linearising T² vs l.",
            indicators: ["Mentions small angle OR timing multiple oscillations."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete IB lab outline specifying centre-of-mass length, small-angle SHM limit, multi-cycle fiducial timing, and T²–l gradient extraction of g.",
            indicators: ["Explicitly extracts g = 4π² / gradient from a T² against l plot."],
          },
        ],
        commonError:
          "Plotting T against l instead of T² against l (giving a curve rather than a straight line), or measuring length only to the top of the bob instead of its centre of mass.",
      },
      {
        id: "c1-shm-waves-p3-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "wave-model-graphs",
        strategy: "Boundary invariance of frequency and λ = v/f",
        marks: 3,
        question:
          "An acoustic pulse of frequency {{500}} Hz travels through air at {{340}} m s⁻¹ and enters fresh water where it travels at {{1500}} m s⁻¹. Explain why the frequency stays constant across the air–water boundary, and calculate the wavelengths in both media.",
        hints: [
          "Think about how oscillating air molecules at the interface drive the adjacent water molecules.",
          "Apply {{λ = v / f}} separately in air and in water using the same {{f = 500}} Hz.",
        ],
        modelAnswer:
          "Frequency is fixed solely by the vibrating source: air molecules oscillating at {{500}} Hz drive neighbouring water molecules across the interface at the exact same rate, so no wave cycles can be created or destroyed at the boundary. Applying {{λ = v / f}} gives {{λ_air = 340 / 500 = 0.68}} m in air, while in water the wavelength stretches to {{λ_water = 1500 / 500 = 3.00}} m.",
        markScheme: [
          {
            point: "Explains frequency is set by the source / adjacent water molecules are driven at the arriving oscillation rate (no cycles created or destroyed).",
            keywords: ["source", "driven", "created or destroyed", "same rate"],
          },
          {
            point: "Calculates wavelength in air: λ_air = 340 / 500 = 0.68 m.",
            keywords: ["0.68"],
          },
          {
            point: "Calculates wavelength in water: λ_water = 1500 / 500 = 3.00 m (or 3.0 m).",
            keywords: ["3.00", "3.0 m"],
          },
        ],
        commonError:
          "Assuming wavelength stays constant across the boundary and wrongly computing a new frequency in water.",
      },
      {
        id: "c1-shm-waves-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "wave-model-graphs",
        strategy: "Forward-shift method on a y–x snapshot",
        marks: 4,
        question:
          "A sinusoidal transverse wave moves to the right along a stretched rope at {{24}} m s⁻¹. At {{t = 0}}, particle P sits at equilibrium where the displacement–distance curve slopes **upwards** to the right (positive gradient), while particle Q sits at the very bottom of a trough. Deduce the instantaneous direction of motion of both P and Q at {{t = 0}}, and explain why neither particle moves rightward with the wave.",
        hints: [
          "Because the curve slopes upwards at P, a trough lies immediately to the LEFT of P and a crest lies to its right.",
          "Shift the waveform slightly to the right (the travel direction) to see where P moves an instant later.",
          "At the bottom of a trough, particle Q is at a turning point of vertical SHM.",
        ],
        modelAnswer:
          "Because the snapshot slopes upwards through zero at P, a trough sits immediately to the left of P. When the waveform shifts slightly rightward an instant later, that trough advances onto P's position, pulling particle P **downwards** (in the negative y-direction). Particle Q lies at the lowest turning point of its oscillation, so it is instantaneously **stationary** (zero velocity, with maximum upward acceleration). Neither particle travels rightward because in a transverse progressive wave, medium particles oscillate perpendicular to propagation about fixed equilibrium positions, transferring energy without net transfer of matter.",
        markScheme: [
          {
            point: "Shifts waveform slightly right: the trough immediately left of P advances onto P's x-position.",
            keywords: ["shifts slightly", "left of p", "shifted", "advances onto"],
          },
          {
            point: "Deduces particle P is moving downwards (negative y-direction).",
            keywords: ["downwards", "downward", "negative y"],
          },
          {
            point: "Deduces particle Q is instantaneously stationary / at rest (zero velocity at turning point).",
            keywords: ["stationary", "at rest", "zero velocity", "turning point"],
          },
          {
            point: "Explains transverse particles oscillate perpendicular to propagation about fixed equilibrium positions, transferring energy without net matter transfer.",
            keywords: ["perpendicular", "without net", "fixed equilibrium", "energy"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid deduction of particle velocities or wave mechanics.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Correctly identifies either P's downward motion or Q's instantaneous rest, with incomplete justification.",
            indicators: ["States Q is stationary OR P moves downwards."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Rigorous forward-shift deduction of both P (downwards) and Q (stationary), clearly distinguishing perpendicular oscillation from energy transfer.",
            indicators: ["Justifies P's downward motion via forward wave shift and explains zero net matter transport."],
          },
        ],
        commonError:
          "Assuming a positive spatial gradient automatically means upward particle motion, or claiming rope particles move horizontally at 24 m s⁻¹.",
      },
      {
        id: "c1-shm-waves-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "String linear density μ = m/L, v = √(F_T/μ), and tension scaling",
        marks: 4,
        question:
          "A steel cello string of length {{0.70}} m has mass {{5.6}} g and is tightened to a tension of {{180}} N. (a) Calculate the linear mass density {{μ}} and transverse wave speed {{v}} along the string. (b) If the string is vibrated at {{250}} Hz, calculate the wavelength of the travelling wave, and calculate the new wave speed if the tension is raised to {{320}} N. (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{F_T}} is the tension.)",
        hints: [
          "Convert {{5.6}} g to kilograms first: {{m = 5.6 * 10^(-3)}} kg, then compute {{μ = m / L}}.",
          "Substitute into {{v = sqrt(F_T / μ)}} and then {{λ = v / f}}.",
          "For the new tension, use either {{v' = sqrt(320 / μ)}} or scaling {{v' = v sqrt(320 / 180)}}.",
        ],
        modelAnswer:
          "(a) Converting mass to kilograms gives {{m = 5.6 * 10^(-3)}} kg, so linear mass density is {{μ = m / L = (5.6 * 10^(-3)) / 0.70 = 8.0 * 10^(-3)}} kg m⁻¹ ({{0.0080}} kg m⁻¹). The transverse wave speed is {{v = sqrt(F_T / μ) = sqrt(180 / 0.0080) = sqrt(22500) = 150}} m s⁻¹. (b) At {{f = 250}} Hz, the wavelength is {{λ = v / f = 150 / 250 = 0.60}} m. Raising tension to {{320}} N gives {{v' = sqrt(320 / 0.0080) = sqrt(40000) = 200}} m s⁻¹ (equivalently {{150 * sqrt(320 / 180) = 150 * (4/3) = 200}} m s⁻¹).",
        markScheme: [
          {
            point: "Converts mass to kg and finds linear mass density μ = 0.0080 kg m⁻¹ (8.0 × 10⁻³ kg m⁻¹).",
            keywords: ["0.0080", "8.0 * 10^(-3)", "0.008"],
          },
          {
            point: "Calculates initial transverse wave speed v = √(180 / 0.0080) = 150 m s⁻¹.",
            keywords: ["150"],
          },
          {
            point: "Calculates wavelength λ = 150 / 250 = 0.60 m.",
            keywords: ["0.60"],
          },
          {
            point: "Calculates new wave speed v' = √(320 / 0.0080) = 200 m s⁻¹.",
            keywords: ["200"],
          },
        ],
        commonError:
          "Leaving string mass in grams rather than kilograms, which makes the calculated wave speed √1000 ≈ 31.6 times too small.",
      },
      {
        id: "c1-shm-waves-p3-q08",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "em-spectrum-intensity",
        strategy: "EM wave invariants, spectrum extremes, and X-ray vs gamma origin",
        marks: 3,
        question:
          "Compare and contrast radio waves and gamma rays in vacuum, and state what physically distinguishes X-rays from gamma rays where their wavelengths overlap.",
        hints: [
          "State what ALL electromagnetic waves share in vacuum (wave type, fields, and speed {{c}}).",
          "Contrast their wavelength and frequency ranges using the EM spectrum sequence.",
          "Recall the physical source (atomic nuclei vs electrons) that separates gamma rays from X-rays.",
        ],
        modelAnswer:
          "Both radio waves and gamma rays are transverse electromagnetic waves made of mutually perpendicular oscillating electric and magnetic fields that travel through vacuum at the identical speed {{c = 3.00 * 10^8}} m s⁻¹. However, radio waves sit at the longest-wavelength, lowest-frequency extreme ({{λ > 10^(-1)}} m, {{f < 3 * 10^9}} Hz), whereas gamma rays occupy the shortest-wavelength, highest-frequency extreme ({{λ < 10^(-11)}} m, {{f > 3 * 10^19}} Hz). Where X-rays and gamma rays overlap in wavelength, they are distinguished strictly by origin: gamma rays originate from atomic nuclei, while X-rays come from decelerating fast electrons or inner-shell electron transitions.",
        markScheme: [
          {
            point: "Similarity: both are transverse EM waves (oscillating E and B fields) travelling at identical speed c = 3.00 × 10⁸ m s⁻¹ in vacuum.",
            keywords: ["transverse", "3.00", "identical speed", "same speed"],
          },
          {
            point: "Difference: radio waves have much longer wavelengths and lower frequencies than gamma rays.",
            keywords: ["longest-wavelength", "longer wavelength", "highest-frequency", "higher frequency"],
          },
          {
            point: "Overlap distinction: distinguished by origin — gamma rays come from atomic nuclei whereas X-rays come from electrons.",
            keywords: ["origin", "nuclei", "nucleus", "electron"],
          },
        ],
        commonError:
          "Claiming gamma rays travel faster than radio waves in vacuum, or omitting similarities when answering a 'Compare and contrast' command term.",
      },
      {
        id: "c1-shm-waves-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Using c = fλ with SI prefixes and EM band identification",
        marks: 4,
        question:
          "Two electromagnetic signals travel through a vacuum ({{c = 3.00 * 10^8}} m s⁻¹). Signal A has a frequency of {{6.00 * 10^14}} Hz, while Signal B has a wavelength of {{1.50}} cm. Calculate the vacuum wavelength of Signal A (in nm) and the frequency of Signal B (in GHz), and identify the EM spectrum region of each signal.",
        hints: [
          "For Signal A, compute {{λ_A = c / f_A}} in metres and multiply by {{10^9}} to get nanometres.",
          "Check whether {{λ_A}} lies within the visible range (400 nm to 700 nm).",
          "For Signal B, convert {{1.50}} cm to {{1.50 * 10^(-2)}} m before finding {{f_B = c / λ_B}} and converting to GHz ({{10^9}} Hz).",
        ],
        modelAnswer:
          "For Signal A: {{λ_A = c / f_A = (3.00 * 10^8) / (6.00 * 10^14) = 5.00 * 10^(-7)}} m = {{500}} nm. Because {{500}} nm falls between {{400}} nm (violet) and {{700}} nm (red), Signal A lies in the **visible** light region. For Signal B: converting {{1.50}} cm = {{1.50 * 10^(-2)}} m gives {{f_B = c / λ_B = (3.00 * 10^8) / (1.50 * 10^(-2)) = 2.00 * 10^10}} Hz = {{20.0}} GHz. Since {{1.50 * 10^(-2)}} m lies between {{10^(-3)}} m and {{10^(-1)}} m ({{3}} GHz to {{300}} GHz), Signal B lies in the **microwave** region.",
        markScheme: [
          {
            point: "Calculates Signal A wavelength λ_A = 5.00 × 10⁻⁷ m = 500 nm.",
            keywords: ["500 nm", "500", "5.00 * 10^(-7)"],
          },
          {
            point: "Identifies Signal A as visible light (within 400–700 nm).",
            keywords: ["visible", "400 nm", "700 nm"],
          },
          {
            point: "Converts 1.50 cm to 0.0150 m and calculates f_B = 2.00 × 10¹⁰ Hz = 20.0 GHz.",
            keywords: ["20.0 ghz", "20 ghz", "2.00 * 10^10"],
          },
          {
            point: "Identifies Signal B as belonging to the microwave region.",
            keywords: ["microwave"],
          },
        ],
        commonError:
          "Forgetting to convert centimetres to metres before dividing c / λ, or confusing 1 GHz (10⁹ Hz) with 1 MHz (10⁶ Hz).",
      },
      {
        id: "c1-shm-waves-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "em-spectrum-intensity",
        strategy: "Deep-space inverse-square intensity, received power, and E-field amplitude",
        marks: 5,
        question:
          "A spacecraft at {{1.0}} AU from the Sun receives a solar intensity of {{1360}} W m⁻² on its flat solar array of area {{4.0}} m² facing directly toward the Sun. The spacecraft later cruises to an asteroid belt orbit at {{2.5}} AU. (a) Calculate the radiant power incident on the array at {{1.0}} AU. (b) Calculate the solar intensity and incident power at {{2.5}} AU. (c) Determine the factor by which the sunlight's electric-field amplitude decreases, and explain why the inverse-square law applies accurately in interplanetary space.",
        hints: [
          "Part (a): use {{P = I A}} directly.",
          "Part (b): apply {{I_2 / I_1 = (r_1 / r_2)^2}} with {{r_2 / r_1 = 2.5}}, remembering to square {{2.5}}.",
          "Part (c): combine {{I ∝ 1 / r^2}} with {{I ∝ A^2}} to find how amplitude scales with {{r}}, and state the two assumptions behind {{I = P / (4π r^2)}}.",
        ],
        modelAnswer:
          "(a) At {{1.0}} AU, the incident radiant power is {{P_1 = I_1 A = 1360 * 4.0 = 5440}} W ({{5.44}} kW). (b) Moving out from {{1.0}} AU to {{2.5}} AU multiplies distance by {{2.5}}, so by {{I ∝ 1 / r^2}} the solar intensity falls by {{2.5^2 = 6.25}} to {{I_2 = 1360 / 6.25 = 217.6}} W m⁻² (≈ {{218}} W m⁻²). The power striking the same {{4.0}} m² array drops to {{P_2 = 217.6 * 4.0 = 870.4}} W (≈ {{870}} W). (c) Since {{I ∝ A^2}} and {{I ∝ 1 / r^2}}, electric-field amplitude obeys {{A ∝ 1 / r}}, so amplitude decreases by a factor of {{2.5}}, to {{1 / 2.5 = 0.40}} ({{40}}%, or two-fifths) of its value at {{1.0}} AU. The inverse-square law applies accurately because interplanetary space is a near-vacuum with negligible absorption, and at AU distances the Sun acts as an isotropic emitter spreading power evenly over concentric spherical surfaces of area {{4π r^2}}.",
        markScheme: [
          {
            point: "Calculates incident power at 1.0 AU: P₁ = 1360 × 4.0 = 5440 W (5.44 kW).",
            keywords: ["5440", "5.44"],
          },
          {
            point: "Applies inverse-square law to obtain I₂ = 1360 / 2.5² = 217.6 W m⁻² (or 218 W m⁻²).",
            keywords: ["217.6", "218"],
          },
          {
            point: "Calculates incident power at 2.5 AU: P₂ = 870.4 W (or 870 W).",
            keywords: ["870.4", "870"],
          },
          {
            point: "Uses I ∝ A² and I ∝ 1/r² ⇒ A ∝ 1/r to show amplitude decreases by a factor of 2.5 (to 0.40, 40% or two-fifths of its value).",
            keywords: ["0.40","40%","1/r","a ∝ 1 / r","two-fifths","factor of 2.5","2.5 times"],
          },
          {
            point: "Explains why the law holds: space is a near-vacuum so negligible energy is absorbed, and/or the Sun's power simply spreads over spheres of area 4πr² (either idea earns the mark).",
            keywords: ["vacuum","negligible absorption","no absorption","absorbed","empty space","spherical","4π r"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid intensity or inverse-square analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes initial power P₁ or scales intensity linearly rather than inversely with r².",
            indicators: ["Correctly obtains P₁ = 5440 W."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correctly evaluates I₂ = 218 W m⁻² and P₂ = 870 W, with partial reasoning on amplitude scaling or physical assumptions.",
            indicators: ["Applies 2.5² = 6.25 correctly to find both intensity and power."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete IB analysis accurately evaluating P₁, I₂, P₂, amplitude factor 0.40 via A ∝ 1/r, and vacuum/isotropic spreading conditions.",
            indicators: ["Clearly distinguishes 1/r² intensity falloff from 1/r amplitude falloff."],
          },
        ],
        commonError:
          "Dividing solar intensity by 2.5 instead of 2.5² = 6.25, or claiming electric-field amplitude also drops by a factor of 6.25 instead of 2.5.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — HL Quantitative SHM, Phase & Wave Synthesis (10 Written)
  // ===========================================================================
  {
    id: "c1-shm-waves-p4",
    title: "Written Set 4 — HL Quantitative SHM, Phase & Wave Synthesis",
    level: "HL",
    questions: [
      {
        id: "c1-shm-waves-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Differentiating x(t) = x₀ sin(ωt + φ) and evaluating in radians",
        marks: 4,
        question:
          "A particle executes SHM according to {{x(t) = 0.060 sin(4.0 t + π/3)}}, where {{x}} is in metres and {{t}} is in seconds. (a) Write expressions for velocity {{v(t)}} and acceleration {{a(t)}}. (b) Calculate the particle's displacement, velocity, and acceleration at {{t = 0}}, taking care to include signs.",
        hints: [
          "Differentiate {{x = x_0 sin(ωt + φ)}} once for {{v = ω x_0 cos(ωt + φ)}} and again for {{a = -ω^2 x_0 sin(ωt + φ)}}.",
          "Ensure your calculator is in **radians**: {{sin(π / 3) = sqrt(3) / 2 ≈ 0.866}} and {{cos(π / 3) = 0.50}}.",
          "Verify your final acceleration using {{a(0) = -ω^2 x(0)}}.",
        ],
        modelAnswer:
          "(a) Differentiating with {{x_0 = 0.060}} m and {{ω = 4.0}} rad s⁻¹ gives {{v(t) = 0.24 cos(4.0 t + π/3)}} m s⁻¹ and {{a(t) = -0.96 sin(4.0 t + π/3)}} m s⁻². (b) At {{t = 0}} (in radians): {{x(0) = 0.060 sin(π / 3) = 0.060 * 0.8660 = +0.0520}} m ({{+0.052}} m); {{v(0) = 0.24 cos(π / 3) = 0.24 * 0.50 = +0.12}} m s⁻¹; and {{a(0) = -0.96 sin(π / 3) = -ω^2 x(0) = -16 * 0.0520 = -0.831}} m s⁻² ({{-0.83}} m s⁻²).",
        markScheme: [
          {
            point: "Correct expressions v(t) = 0.24 cos(4.0t + π/3) and a(t) = −0.96 sin(4.0t + π/3).",
            keywords: ["0.24 cos", "-0.96 sin", "-0.96"],
          },
          {
            point: "Evaluates x(0) = +0.052 m (0.0520 m).",
            keywords: ["0.052", "0.0520"],
          },
          {
            point: "Evaluates v(0) = +0.12 m s⁻¹.",
            keywords: ["0.12"],
          },
          {
            point: "Evaluates a(0) = −0.83 m s⁻² (−0.831 m s⁻²) with negative sign.",
            keywords: ["-0.83", "-0.831"],
          },
        ],
        commonError:
          "Leaving the calculator in degree mode when evaluating sin(π/3) and cos(π/3), or omitting the minus sign in a(0) = −ω²x(0).",
      },
      {
        id: "c1-shm-waves-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "shm-equations-hl",
        strategy: "Analytical & physical explanation of x–v–a phase shifts",
        marks: 3,
        question:
          "For an oscillator with {{x(t) = x_0 sin(ωt)}}, explain why velocity leads displacement by {{π/2}} rad and why acceleration is in antiphase with displacement.",
        hints: [
          "Write {{v(t) = dx / dt = ω x_0 cos(ωt)}} and express {{cos(ωt)}} as a phase-shifted sine function.",
          "Check when {{v}} hits its positive peak ({{t = 0}}) compared with when {{x}} hits its positive peak ({{t = T/4}}).",
          "Write {{a(t) = -ω^2 x_0 sin(ωt)}} and explain the meaning of the minus sign in terms of a {{π}} rad ({{T/2}}) shift.",
        ],
        modelAnswer:
          "Differentiating gives {{v(t) = ω x_0 cos(ωt) = ω x_0 sin(ωt + π/2)}}. Physically, velocity reaches its positive peak at {{t = 0}}, exactly one quarter-period ({{T/4}}) earlier than displacement reaches {{+x_0}} at {{t = T/4}}, so velocity leads displacement by {{π/2}} rad. Differentiating again yields {{a(t) = -ω^2 x_0 sin(ωt) = ω^2 x_0 sin(ωt + π)}}, meaning acceleration is always opposite in sign to displacement—peaking negatively when {{x = +x_0}} and positively when {{x = -x_0}}—which is a half-cycle ({{T/2}}, {{π}} rad) antiphase shift.",
        markScheme: [
          {
            point: "Obtains v(t) = ωx₀ cos(ωt) = ωx₀ sin(ωt + π/2), by differentiating or by quoting the data-booklet equation.",
            keywords: ["cos(ωt)", "sin(ωt + π/2)", "differentiating"],
          },
          {
            point: "Explains physically that velocity reaches its positive peak a quarter-period (T/4) earlier than displacement.",
            keywords: ["t/4", "quarter-period", "quarter period", "earlier"],
          },
          {
            point: "Shows a(t) = −ω²x₀ sin(ωt) = ω²x₀ sin(ωt + π) is always opposite in sign to x (a half-cycle T/2 shift).",
            keywords: ["opposite in sign", "t/2", "half-cycle", "sin(ωt + π)"],
          },
        ],
        commonError:
          "Stating that velocity lags displacement by π/2 rad instead of leading it, misreading cos(ωt) as shifted right rather than left.",
      },
      {
        id: "c1-shm-waves-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Simultaneous equations with v² = ω²(x₀² − x²) to find ω, x₀, v_max, E_T",
        marks: 4,
        question:
          "A {{0.50}} kg mass executes SHM on a frictionless surface. When its displacement is {{x_1 = 0.060}} m its speed is {{v_1 = 1.60}} m s⁻¹, and when its displacement is {{x_2 = 0.080}} m its speed is {{v_2 = 1.20}} m s⁻¹. Calculate (a) the angular frequency {{ω}}, (b) the amplitude {{x_0}}, (c) the maximum speed {{v_max}}, and (d) the total mechanical energy {{E_T}}.",
        hints: [
          "Write {{v_1^2 = ω^2(x_0^2 - x_1^2)}} and {{v_2^2 = ω^2(x_0^2 - x_2^2)}}, then subtract to eliminate {{x_0^2}}.",
          "Substitute {{ω^2}} back into either equation to solve for {{x_0}}.",
          "Evaluate {{v_max = ω x_0}} and {{E_T = 1/2 m v_max^2 = 1/2 m ω^2 x_0^2}}.",
        ],
        modelAnswer:
          "(a) Subtracting {{v_2^2 = ω^2(x_0^2 - x_2^2)}} from {{v_1^2 = ω^2(x_0^2 - x_1^2)}} eliminates {{x_0^2}}: {{v_1^2 - v_2^2 = ω^2(x_2^2 - x_1^2)}} ⇒ {{1.60^2 - 1.20^2 = ω^2(0.080^2 - 0.060^2)}} ⇒ {{1.12 = ω^2(0.0028)}} ⇒ {{ω^2 = 400}} s⁻², so {{ω = 20}} rad s⁻¹. (b) Substituting back: {{x_0^2 = x_1^2 + v_1^2 / ω^2 = 0.0036 + 2.56 / 400 = 0.0100}} m², giving {{x_0 = 0.10}} m. (c) Maximum speed {{v_max = ω x_0 = 20 * 0.10 = 2.00}} m s⁻¹. (d) Total energy {{E_T = 1/2 m v_max^2 = 0.5 * 0.50 * (2.00)^2 = 1.00}} J.",
        markScheme: [
          {
            point: "Eliminates x₀² to find ω² = 400 s⁻² and ω = 20 rad s⁻¹.",
            keywords: ["20 rad", "= 20", "400"],
          },
          {
            point: "Substitutes back to obtain amplitude x₀ = 0.10 m.",
            keywords: ["0.10 m", "0.100", "0.0100"],
          },
          {
            point: "Calculates maximum speed v_max = ωx₀ = 2.00 m s⁻¹ (or 2.0 m s⁻¹).",
            keywords: ["2.00", "2.0 m"],
          },
          {
            point: "Calculates total mechanical energy E_T = ½mω²x₀² = 1.00 J (or 1.0 J).",
            keywords: ["1.00 j", "1.0 j", "= 1.0"],
          },
        ],
        commonError:
          "Dividing v₁ by v₂ linearly without squaring, or wrongly treating the larger given displacement (0.080 m) as the amplitude.",
      },
      {
        id: "c1-shm-waves-p4-q04",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "shm-equations-hl",
        strategy: "Energy partitioning E_p = 3E_k combined with sine phase timing",
        marks: 5,
        question:
          "A {{0.40}} kg oscillator executes SHM with period {{T = 0.60}} s and amplitude {{x_0 = 0.12}} m. At {{t = 0}}, it passes through equilibrium moving in the positive direction. (a) Calculate its total mechanical energy {{E_T}}. (b) Determine the positive displacement {{x}} at which {{E_p = 3 E_k}}, and calculate its speed there. (c) Calculate the shortest time after {{t = 0}} to reach that displacement.",
        hints: [
          "Compute {{ω = 2π / T}} first, then {{E_T = 1/2 m ω^2 x_0^2}}.",
          "If {{E_p = 3 E_k}}, then {{E_p = 3/4 E_T}} and {{E_k = 1/4 E_T}}; use {{(x / x_0)^2 = 3/4}} and {{(v / v_max)^2 = 1/4}}.",
          "Since {{x(0) = 0}} and {{v(0) > 0}}, model {{x(t) = x_0 sin(2πt / T)}} and solve {{sin(2πt / T) = sqrt(3) / 2}} in radians.",
        ],
        modelAnswer:
          "(a) Angular frequency is {{ω = 2π / 0.60 = 10π / 3 ≈ 10.47}} rad s⁻¹, so total energy is {{E_T = 1/2 m ω^2 x_0^2 = 0.5 * 0.40 * (10.472)^2 * (0.12)^2 = 0.032π^2 ≈ 0.316}} J ({{0.32}} J). (b) Combining {{E_p = 3 E_k}} with {{E_p + E_k = E_T}} gives {{E_p = 3/4 E_T}} and {{E_k = 1/4 E_T}}. From {{(x / x_0)^2 = 3/4}}, the positive displacement is {{x = (sqrt(3) / 2) x_0 = 0.8660 * 0.12 ≈ +0.104}} m. Since {{(v / v_max)^2 = 1/4}}, speed is half of {{v_max = ω x_0 = 0.40π ≈ 1.257}} m s⁻¹, giving {{v = 0.20π ≈ 0.628}} m s⁻¹ ({{0.63}} m s⁻¹). (c) Using {{x(t) = x_0 sin(2πt / T)}}, setting {{sin(2πt / 0.60) = sqrt(3) / 2}} gives {{2πt / 0.60 = π / 3}} rad, so the shortest elapsed time is {{t = T / 6 = 0.10}} s.",
        markScheme: [
          {
            point: "Computes ω = 2π / 0.60 ≈ 10.47 rad s⁻¹ and E_T ≈ 0.316 J (or 0.32 J).",
            keywords: ["0.316", "0.32 j", "10.47", "10.5"],
          },
          {
            point: "Deduces E_p = ¾E_T and E_k = ¼E_T from E_p = 3E_k.",
            keywords: ["3/4", "three-quarters", "0.75", "1/4"],
          },
          {
            point: "Solves (x/x₀)² = 3/4 ⇒ x = (√3/2)x₀ ≈ 0.104 m.",
            keywords: ["0.104", "sqrt(3) / 2", "sqrt(3)/2", "√3/2"],
          },
          {
            point: "Calculates speed v = ½v_max ≈ 0.628 m s⁻¹ (or 0.63 m s⁻¹).",
            keywords: ["0.628", "0.63"],
          },
          {
            point: "Solves sin(2πt / T) = √3/2 ⇒ 2πt / T = π/3 ⇒ t = T/6 = 0.10 s.",
            keywords: ["0.10 s", "t / 6", "t/6", "π / 3", "π/3"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid quantitative progress.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Evaluates ω or E_T, or identifies the 3/4 energy fraction without solving displacement or timing accurately.",
            indicators: ["Computes E_T ≈ 0.316 J OR states E_p = 3/4 E_T."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Completes parts (a) and (b) accurately for x = 0.104 m and v = 0.628 m s⁻¹, with a minor slip in sine timing.",
            indicators: ["Uses square-root energy ratios correctly for both x and v."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Full HL synthesis accurately determining E_T, x, v, and non-uniform phase timing t = 0.10 s.",
            indicators: ["Solves sin(2πt / T) = √3/2 cleanly in radians to obtain t = T/6 = 0.10 s."],
          },
        ],
        commonError:
          "Setting x = 0.75 x₀ without taking the square root of 3/4, or using cos(ωt) instead of sin(ωt) even though motion begins at equilibrium.",
      },
      {
        id: "c1-shm-waves-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "shm-equations-hl",
        strategy: "Trigonometric proof of constant E_T and energy frequency 2f",
        marks: 3,
        question:
          "Starting from {{x = x_0 sin(ωt)}} and {{v = ω x_0 cos(ωt)}}, prove mathematically that the total mechanical energy {{E_T}} is constant at every instant, and explain why kinetic energy reaches its maximum at frequency {{2f}}.",
        hints: [
          "Substitute {{x(t)}} into {{E_p = 1/2 m ω^2 x^2}} and {{v(t)}} into {{E_k = 1/2 m v^2}}.",
          "Factor out {{1/2 m ω^2 x_0^2}} and apply {{sin^2(θ) + cos^2(θ) ≡ 1}}.",
          "Explain how many times per cycle {{cos^2(ωt)}} hits {{1}} (or use {{cos^2(ωt) = 1/2[1 + cos(2ωt)]}}).",
        ],
        modelAnswer:
          "Substituting yields {{E_p = 1/2 m ω^2 x_0^2 sin^2(ωt)}} and {{E_k = 1/2 m ω^2 x_0^2 cos^2(ωt)}}. Adding them gives {{E_T = E_k + E_p = 1/2 m ω^2 x_0^2 [cos^2(ωt) + sin^2(ωt)]}}. Since {{cos^2(ωt) + sin^2(ωt) ≡ 1}} identically for all {{t}}, {{E_T = 1/2 m ω^2 x_0^2}} is strictly constant and independent of time. By the double-angle identity {{cos^2(ωt) = 1/2 [1 + cos(2ωt)]}} (or physically because the particle passes through equilibrium twice in every period, once in each direction with equal maximum speed), kinetic energy completes two full cycles per period {{T}}, peaking at frequency {{2f}}.",
        markScheme: [
          {
            point: "Expresses E_k = ½mω²x₀² cos²(ωt) and E_p = ½mω²x₀² sin²(ωt).",
            keywords: ["cos^2", "sin^2"],
          },
          {
            point: "Sums E_k + E_p using cos²(ωt) + sin²(ωt) = 1 to prove E_T = ½mω²x₀² is independent of time.",
            keywords: ["≡ 1", "= 1", "independent of time", "strictly constant"],
          },
          {
            point: "Explains 2f using cos²(ωt) = ½[1 + cos(2ωt)] OR passing equilibrium twice per period in opposite directions.",
            keywords: ["cos(2ωt)", "equilibrium twice", "two full cycles", "each direction"],
          },
        ],
        commonError:
          "Claiming kinetic energy peaks only once per oscillation period, forgetting that speed squared is identical whether the oscillator crosses equilibrium going left or right.",
      },
      {
        id: "c1-shm-waves-p4-q06",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "shm-foundations",
        strategy: "Effective stiffness of unequal springs in parallel vs series",
        marks: 4,
        question:
          "Two ideal springs have spring constants {{k_1 = 20}} N m⁻¹ and {{k_2 = 80}} N m⁻¹. A block of mass {{0.25}} kg is attached to both springs connected (a) in parallel (side by side) and (b) in series (end to end). Calculate the effective spring constant and oscillation period for each arrangement, and determine the exact period ratio {{T_s / T_p}}.",
        hints: [
          "In parallel, both springs stretch by the same {{x}}, so their forces add: {{k_p = k_1 + k_2}}.",
          "In series, both springs carry the same tension {{F}}, so their extensions add: {{1 / k_s = 1 / k_1 + 1 / k_2}}.",
          "Substitute {{k_p}} and {{k_s}} into {{T = 2π sqrt(m / k_eff)}} and take the ratio.",
        ],
        modelAnswer:
          "(a) In parallel, both springs share the same extension so {{k_p = k_1 + k_2 = 20 + 80 = 100}} N m⁻¹. Thus {{T_p = 2π sqrt(m / k_p) = 2π sqrt(0.25 / 100) = 2π(0.050) = 0.10π ≈ 0.314}} s. (b) In series, both springs experience the same tension so {{1 / k_s = 1 / 20 + 1 / 80 = 5 / 80 = 1 / 16}}, giving {{k_s = 16}} N m⁻¹. Thus {{T_s = 2π sqrt(m / k_s) = 2π sqrt(0.25 / 16) = 2π(0.125) = 0.25π ≈ 0.785}} s. The exact period ratio is {{T_s / T_p = sqrt(k_p / k_s) = sqrt(100 / 16) = 10 / 4 = 2.5}}.",
        markScheme: [
          {
            point: "Calculates parallel effective spring constant k_p = k₁ + k₂ = 100 N m⁻¹.",
            keywords: ["= 100", "100 n"],
          },
          {
            point: "Calculates parallel period T_p = 2π√(0.25 / 100) = 0.10π ≈ 0.314 s (or 0.31 s).",
            keywords: ["0.314", "0.31 s", "0.10π"],
          },
          {
            point: "Calculates series effective spring constant from 1/k_s = 1/20 + 1/80 ⇒ k_s = 16 N m⁻¹.",
            keywords: ["= 16", "16 n"],
          },
          {
            point: "Calculates series period T_s = 0.25π ≈ 0.785 s and exact ratio T_s / T_p = 2.5.",
            keywords: ["0.785", "0.79 s", "2.5"],
          },
        ],
        commonError:
          "Swapping the series and parallel spring rules (applying resistor rules instead of capacitor rules), or forgetting to invert 1/k_s = 5/80 to obtain k_s = 16 N m⁻¹.",
      },
      {
        id: "c1-shm-waves-p4-q07",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "wave-model-graphs",
        strategy: "Separating string wave speed from particle SHM kinematics",
        marks: 5,
        question:
          "A sinusoidal transverse wave of amplitude {{A = 0.015}} m and frequency {{f = 40}} Hz travels along a string of length {{1.50}} m and mass {{9.0}} g stretched to a tension of {{86.4}} N. (a) Calculate the wave propagation speed {{v}} and wavelength {{λ}}. (b) Calculate the maximum transverse speed {{v_(y,max)}} and maximum transverse acceleration {{a_(y,max)}} of a point on the string. (c) Explain briefly why the wave speed {{v}} stays constant while a string particle's transverse speed varies continuously. (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{F_T}} is the tension and {{μ}} is the mass per unit length.)",
        hints: [
          "Convert {{9.0}} g to {{9.0 * 10^(-3)}} kg to find {{μ = m / L}}, then {{v = sqrt(F_T / μ)}} and {{λ = v / f}}.",
          "Every point on the string executes SHM with {{ω = 2πf}}, so {{v_(y,max) = ω A}} and {{a_(y,max) = ω^2 A}}.",
          "Contrast what controls wave propagation speed (medium properties) vs what governs a single particle's transverse speed (its SHM about equilibrium).",
        ],
        modelAnswer:
          "(a) Linear mass density is {{μ = (9.0 * 10^(-3)) / 1.50 = 6.0 * 10^(-3)}} kg m⁻¹ ({{0.0060}} kg m⁻¹). Wave speed is {{v = sqrt(86.4 / 0.0060) = sqrt(14400) = 120}} m s⁻¹, giving wavelength {{λ = v / f = 120 / 40 = 3.00}} m. (b) Angular frequency is {{ω = 2πf = 80π ≈ 251.3}} rad s⁻¹, so maximum transverse particle speed is {{v_(y,max) = ω A = 80π * 0.015 = 1.20π ≈ 3.77}} m s⁻¹ ({{3.8}} m s⁻¹), and maximum transverse acceleration is {{a_(y,max) = ω^2 A = (80π)^2 * 0.015 = 96π^2 ≈ 947}} m s⁻² ({{950}} m s⁻²). (c) Wave speed {{v = sqrt(F_T / μ)}} is fixed strictly by the uniform medium properties (constant tension and linear density), whereas each individual string particle executes vertical SHM, speeding up from rest at a crest or trough to {{v_(y,max)}} at equilibrium and then slowing down again, because the neighbouring string always pulls it back towards equilibrium.",
        markScheme: [
          {
            point: "Finds μ = 0.0060 kg m⁻¹ and wave speed v = √(86.4 / 0.0060) = 120 m s⁻¹.",
            keywords: ["120 m", "= 120", "0.0060"],
          },
          {
            point: "Calculates wavelength λ = 120 / 40 = 3.00 m (or 3.0 m).",
            keywords: ["3.00 m", "3.0 m", "= 3.0"],
          },
          {
            point: "Calculates maximum transverse speed v_y,max = 2πfA = 1.20π ≈ 3.77 m s⁻¹ (or 3.8 m s⁻¹).",
            keywords: ["3.77", "3.8 m", "1.20π"],
          },
          {
            point: "Calculates maximum transverse acceleration a_y,max = (2πf)²A = 96π² ≈ 947 m s⁻² (or 950 m s⁻²).",
            keywords: ["947", "950", "96π"],
          },
          {
            point: "Explains v depends solely on constant medium properties (F_T, μ), whereas each particle executes vertical SHM continuously changing speed.",
            keywords: ["medium", "shm", "simple harmonic", "vertical shm"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid wave or SHM calculations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Completes wave speed and wavelength in part (a), with conceptual confusion between wave speed and particle speed in part (b).",
            indicators: ["Obtains v = 120 m s⁻¹ and λ = 3.00 m."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correctly evaluates v, λ, v_y,max, and a_y,max, with an incomplete qualitative contrast in part (c).",
            indicators: ["Correctly applies ωA and ω²A to obtain 3.77 m s⁻¹ and 947 m s⁻²."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Flawless HL synthesis cleanly distinguishing constant medium-controlled wave speed from varying SHM particle kinematics.",
            indicators: ["All four numerical values exact plus crisp medium vs SHM explanation."],
          },
        ],
        commonError:
          "Equating maximum particle speed to wave speed (120 m s⁻¹), or forgetting to square 2π when computing a_y,max = (2πf)²A.",
      },
      {
        id: "c1-shm-waves-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "wave-model-graphs",
        strategy: "Decoding longitudinal y–x features, λ/2 spacing, and particle velocity",
        marks: 4,
        question:
          "A longitudinal sound wave travels in the {{+x}} direction through air at {{340}} m s⁻¹. At {{t = 0}}, a displacement–distance graph (taking {{+x}} displacement as positive) has a zero crossing with negative gradient at {{x = 0.40}} m and the next zero crossing with positive gradient at {{x = 0.80}} m. (a) Identify the physical feature at {{x = 0.40}} m and at {{x = 0.80}} m. (b) Calculate the wavelength {{λ}} and frequency {{f}} of the sound wave. (c) Deduce the direction of instantaneous velocity of an air layer at {{x = 0.40}} m at {{t = 0}}.",
        hints: [
          "Check which zero crossing crowds neighbouring air layers inward (compression) vs pulls them apart (rarefaction).",
          "Adjacent compression-to-rarefaction separation equals half a wavelength ({{λ / 2}}).",
          "Shift the displacement curve slightly forward in the {{+x}} travel direction to see whether displacement at {{x = 0.40}} m becomes positive or negative right after {{t = 0}}.",
        ],
        modelAnswer:
          "(a) At {{x = 0.40}} m (zero displacement with negative gradient), particles just left are displaced forward and particles just right are displaced backward, crowding together to form a **compression**; at {{x = 0.80}} m (positive gradient), neighbouring particles pull apart to form a **rarefaction**. (b) Adjacent compression and rarefaction are separated by half a wavelength: {{λ / 2 = 0.80 - 0.40 = 0.40}} m, so {{λ = 0.80}} m and frequency is {{f = v / λ = 340 / 0.80 = 425}} Hz. (c) Because the graph slopes downwards at {{x = 0.40}} m, positive displacement lies immediately to its left; shifting the wave slightly forward moves positive displacement onto {{x = 0.40}} m, so the air layer moves rightwards (in the same direction as the wave).",
        markScheme: [
          {
            point: "Identifies compression at x = 0.40 m and rarefaction at x = 0.80 m.",
            keywords: ["compression", "rarefaction"],
          },
          {
            point: "Recognises separation equals λ/2 = 0.40 m, giving λ = 0.80 m.",
            keywords: ["λ / 2", "λ/2", "half a wavelength", "λ = 0.80"],
          },
          {
            point: "Calculates frequency f = 340 / 0.80 = 425 Hz.",
            keywords: ["425"],
          },
          {
            point: "Shifts waveform forward to deduce the air layer moves rightwards (in the same direction as the wave).",
            keywords: ["rightwards", "moves right", "moving right", "same direction as the wave"],
          },
        ],
        commonError:
          "Treating the compression-to-rarefaction distance (0.40 m) as a full wavelength, or assuming molecules at a compression are momentarily at rest instead of moving at maximum speed.",
      },
      {
        id: "c1-shm-waves-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "em-spectrum-intensity",
        strategy: "Linearised I vs 1/r² graph, amplitude scaling, and absorption effects",
        marks: 4,
        question:
          "A student measures sound intensity {{I}} at varying distances {{r}} from an isotropic point speaker in an open field and plots {{I}} against {{1 / r^2}}. The graph is a straight line through the origin passing through {{(0.25 m^(-2), 1.50 W m^(-2))}}. (a) Calculate the acoustic power {{P}} radiated by the speaker. (b) Determine the distance from the speaker where the sound wave's amplitude is half its value at {{r = 2.0}} m. (c) Predict how the {{I}} against {{1 / r^2}} graph would change if measurements were repeated in thick sound-absorbing fog.",
        hints: [
          "Rewrite {{I = P / (4π r^2)}} as {{I = (P / (4π)) * (1 / r^2)}} so you can link the gradient to {{P}}.",
          "Combine {{I ∝ 1 / r^2}} and {{I ∝ A^2}} to determine how distance scales when amplitude halves.",
          "Remember that small {{1 / r^2}} corresponds to **large** distance {{r}}, where absorption has removed the largest fraction of energy.",
        ],
        modelAnswer:
          "(a) The straight-line gradient is {{1.50 / 0.25 = 6.0}} W. Comparing with {{I = (P / (4π)) * (1 / r^2)}} identifies gradient {{= P / (4π)}}, so total acoustic power is {{P = 4π * 6.0 = 24π ≈ 75.4}} W ({{75}} W). (b) For an unabsorbed spherical wave, {{I ∝ 1 / r^2}} and {{I ∝ A^2}} combine to give {{A ∝ 1 / r}}; halving the amplitude therefore doubles the distance from {{2.0}} m to {{4.0}} m. (c) In thick fog, exponential absorption removes extra energy on top of geometric spreading—especially at larger distances (smaller {{1 / r^2}})—so the plotted curve falls **below** the ideal straight line and becomes non-linear.",
        markScheme: [
          {
            point: "Computes gradient = 1.50 / 0.25 = 6.0 W and equates it to P / (4π).",
            keywords: ["6.0", "p / (4π)", "p/(4π)", "4π"],
          },
          {
            point: "Calculates radiated power P = 4π × 6.0 = 24π ≈ 75.4 W (or 75 W).",
            keywords: ["75.4", "75 w", "24π"],
          },
          {
            point: "Uses A ∝ 1/r to deduce distance r = 4.0 m.",
            keywords: ["4.0 m", "4.0", "1 / r", "1/r"],
          },
          {
            point: "Predicts the graph lies below the ideal straight line and curves non-linearly due to absorption at greater distances.",
            keywords: ["below", "non-linear", "nonlinear", "exponential", "curves"],
          },
        ],
        commonError:
          "Equating the I vs 1/r² gradient directly to power P (omitting the 4π spherical factor), or multiplying 2.0 m by √2 instead of 2 when amplitude halves.",
      },
      {
        id: "c1-shm-waves-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "shm-equations-hl",
        strategy: "Full vertical mass–spring HL synthesis with Newton's 2nd law",
        marks: 6,
        question:
          "A {{0.50}} kg mass hangs in static equilibrium from a vertical ideal spring of constant {{k = 32}} N m⁻¹ (take {{g = 9.8}} m s⁻²). Taking upward displacement from equilibrium as positive, the mass is pulled {{0.10}} m downward and released from rest at {{t = 0}}. (a) Calculate its angular frequency {{ω}}, period {{T}}, and static equilibrium extension {{e}}. (b) Write the analytical equation for displacement {{x(t)}}. (c) Calculate its maximum speed {{v_max}} and total oscillation energy {{E_T}}. (d) Determine the maximum and minimum tensions exerted by the spring during the cycle.",
        hints: [
          "Use {{ω = sqrt(k / m)}}, {{T = 2π / ω}}, and static force balance {{k e = m g}}.",
          "At {{t = 0}}, the mass starts from rest at {{x = -0.10}} m: choose the cosine function with the correct sign!",
          "Evaluate {{v_max = ω x_0}} and {{E_T = 1/2 m ω^2 x_0^2}}.",
          "At the bottom and top turning points, apply Newton's second law {{F_T - mg = m a}} with {{a = ±ω^2 x_0}} (or Hooke's law {{k(e ± x_0)}}).",
        ],
        modelAnswer:
          "(a) Angular frequency is {{ω = sqrt(k / m) = sqrt(32 / 0.50) = sqrt(64) = 8.0}} rad s⁻¹, giving period {{T = 2π / 8.0 = π / 4 ≈ 0.785}} s ({{0.79}} s). Static equilibrium extension is {{e = mg / k = (0.50 * 9.8) / 32 = 4.9 / 32 ≈ 0.153}} m ({{15.3}} cm). (b) Because the mass is released from rest at the lowest point {{x(0) = -0.10}} m, its displacement is {{x(t) = -0.10 cos(8.0 t)}} m (equivalently {{0.10 sin(8.0 t - π/2)}} m). (c) Maximum speed is {{v_max = ω x_0 = 8.0 * 0.10 = 0.80}} m s⁻¹, and total oscillation energy is {{E_T = 1/2 m ω^2 x_0^2 = 0.5 * 0.50 * 64 * 0.0100 = 0.16}} J. (d) Peak acceleration magnitude is {{a_max = ω^2 x_0 = 64 * 0.10 = 6.4}} m s⁻². At the lowest point (accelerating upwards), maximum spring tension is {{F_max = m(g + a_max) = 0.50 * (9.8 + 6.4) = 8.1}} N (confirming {{k(e + x_0) = 32 * 0.2531 = 8.10}} N). At the highest point (accelerating downwards), minimum spring tension is {{F_min = m(g - a_max) = 0.50 * (9.8 - 6.4) = 1.7}} N (confirming {{k(e - x_0) = 32 * 0.0531 = 1.70}} N).",
        markScheme: [
          {
            point: "Calculates ω = √(32 / 0.50) = 8.0 rad s⁻¹ and T = 2π / 8.0 ≈ 0.785 s (or 0.79 s).",
            keywords: ["8.0 rad", "0.785", "0.79 s"],
          },
          {
            point: "Calculates static equilibrium extension e = mg / k ≈ 0.153 m (15.3 cm).",
            keywords: ["0.153", "15.3"],
          },
          {
            point: "Writes correct displacement equation x(t) = −0.10 cos(8.0t) (or 0.10 sin(8.0t − π/2)).",
            keywords: ["-0.10 cos", "cos(8.0", "sin(8.0t - π/2)"],
          },
          {
            point: "Calculates v_max = 0.80 m s⁻¹ and total oscillation energy E_T = 0.16 J.",
            keywords: ["0.80 m", "0.16 j", "0.16"],
          },
          {
            point: "Determines maximum spring tension at bottom turning point: F_max = m(g + ω²x₀) = 8.1 N.",
            keywords: ["8.1 n", "8.10"],
          },
          {
            point: "Determines minimum spring tension at top turning point: F_min = m(g − ω²x₀) = 1.7 N.",
            keywords: ["1.7 n", "1.70"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid SHM or force analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Evaluates ω, T, or static extension e with errors in analytical phase sign or tension equations.",
            indicators: ["Obtains ω = 8.0 rad s⁻¹ and/or e = 0.153 m."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Completes kinematics, analytical equation, and energy accurately, or computes only net restoring force ±3.2 N instead of total spring tension.",
            indicators: ["Correctly obtains x(t) = −0.10 cos(8.0t), v_max = 0.80 m s⁻¹, and E_T = 0.16 J."],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Complete, rigorous HL Grade-7 solution integrating static equilibrium, cosine phase sign, energy, and extreme tensions 8.1 N and 1.7 N.",
            indicators: ["Clearly combines weight mg with ±mω²x₀ (or Hooke's law from natural length) to find 8.1 N and 1.7 N."],
          },
        ],
        commonError:
          "Writing +0.10 cos(8.0t) despite releasing from the lowest point (−0.10 m), or computing maximum tension as kx₀ = 3.2 N while forgetting the static weight mg = 4.9 N.",
      },
    ],
  },
];
