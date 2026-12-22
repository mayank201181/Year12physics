import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1 — SL Core Foundations (15 MCQs: 0:4, 1:4, 2:4, 3:3)
  // ===========================================================================
  {
    id: "c1-shm-waves-m1",
    title: "MCQ Set 1 — Core SHM, Waves & EM Spectrum (SL)",
    level: "SL",
    questions: [
      {
        id: "c1-shm-waves-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "shm-foundations",
        strategy: "SHM defining equation",
        question:
          "Which statement correctly describes the acceleration of an object executing Simple Harmonic Motion (SHM)?",
        options: [
          "Directly proportional to displacement and directed towards equilibrium",
          "Inversely proportional to displacement and directed towards equilibrium",
          "Directly proportional to velocity and directed opposite to motion",
          "Constant in magnitude and always directed towards equilibrium",
        ],
        answerIndex: 0,
        hints: [
          "Recall the defining equation of SHM: {{a = -ω^2 x}}.",
          "Both the proportionality to {{x}} and the meaning of the minus sign are essential.",
        ],
        explanation:
          "The defining equation {{a = -ω^2 x}} means acceleration is directly proportional to displacement {{x}} and always directed opposite to {{x}}, i.e. towards the equilibrium position. Constant acceleration (such as free fall) or proportionality to velocity (such as viscous drag) does not produce SHM.",
      },
      {
        id: "c1-shm-waves-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "shm-foundations",
        strategy: "Proportionality scaling",
        question:
          "A mass {{m}} attached to an ideal spring oscillates with period {{T}}. If the mass is replaced by {{4m}} on the same spring, what is the new period?",
        options: ["{{T/2}}", "{{sqrt(2) T}}", "{{2T}}", "{{4T}}"],
        answerIndex: 2,
        hints: [
          "Write the mass–spring period formula from C.1.",
          "Because {{T = 2π sqrt(m/k)}}, how does {{T}} scale with {{m}}?",
        ],
        explanation:
          "Since {{T = 2π sqrt(m/k)}}, we have {{T ∝ sqrt(m)}}. Replacing {{m}} by {{4m}} multiplies the period by {{sqrt(4) = 2}}, giving {{2T}}. Choosing {{4T}} forgets the square root.",
      },
      {
        id: "c1-shm-waves-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "shm-foundations",
        strategy: "Proportionality scaling",
        question:
          "A simple pendulum of length {{l}} and bob mass {{m}} has small-angle period {{T}} on Earth (field strength {{g}}). It is moved to a planet with gravitational field strength {{g/4}} and its bob mass is doubled to {{2m}}. What is its new period?",
        options: ["{{T}}", "{{2T}}", "{{2 sqrt(2) T}}", "{{4T}}"],
        answerIndex: 1,
        hints: [
          "Check which variables appear in {{T = 2π sqrt(l/g)}}.",
          "Does changing the bob mass affect a simple pendulum's period? Now substitute {{g -> g/4}}.",
        ],
        explanation:
          "A simple pendulum's period {{T = 2π sqrt(l/g)}} is independent of bob mass {{m}}. Dividing {{g}} by 4 multiplies {{l/g}} by 4, so the period multiplies by {{sqrt(4) = 2}}, giving {{2T}}. Including {{sqrt(2)}} mistakenly assumes mass affects the pendulum period.",
      },
      {
        id: "c1-shm-waves-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Gradient of a–x graph",
        question:
          "An object executes SHM. Its acceleration–displacement graph is a straight line passing through the origin and the point {{(+0.040 m, -9.0 m s^(-2))}}. What is its angular frequency {{ω}}?",
        options: [
          "{{0.60}} rad s⁻¹",
          "{{3.0}} rad s⁻¹",
          "{{225}} rad s⁻¹",
          "{{15}} rad s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Use {{a = -ω^2 x}} to find {{ω^2}} first.",
          "Compute {{ω^2 = -a/x = 9.0 / 0.040}}, then remember to take the square root.",
        ],
        explanation:
          "From {{a = -ω^2 x}}, {{ω^2 = 9.0 / 0.040 = 225}} s⁻², so {{ω = sqrt(225) = 15}} rad s⁻¹. Selecting {{225}} rad s⁻¹ is the classic slip of reading the slope magnitude as {{ω}} instead of {{ω^2}}.",
      },
      {
        id: "c1-shm-waves-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "shm-foundations",
        strategy: "Equilibrium vs turning points",
        question:
          "A frictionless horizontal mass–spring oscillator passes through its equilibrium position ({{x = 0}}). Which row correctly describes its kinetic energy and acceleration magnitude at that instant?",
        options: [
          "Kinetic energy: maximum; acceleration magnitude: zero",
          "Kinetic energy: zero; acceleration magnitude: maximum",
          "Kinetic energy: maximum; acceleration magnitude: maximum",
          "Kinetic energy: zero; acceleration magnitude: zero",
        ],
        answerIndex: 0,
        hints: [
          "At {{x = 0}}, substitute into {{a = -ω^2 x}} to find the acceleration.",
          "At equilibrium all mechanical energy is kinetic because potential energy is at its minimum.",
        ],
        explanation:
          "At equilibrium ({{x = 0}}), the restoring force and acceleration {{a = -ω^2 x = 0}} vanish, while speed and kinetic energy reach their maximum values. At the turning points ({{x = ±x_0}}) the roles reverse.",
      },
      {
        id: "c1-shm-waves-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "wave-model-graphs",
        strategy: "Wave classification",
        question:
          "Which statement correctly distinguishes a transverse wave from a longitudinal wave?",
        options: [
          "Transverse waves always travel faster than longitudinal waves",
          "Transverse waves oscillate perpendicular to energy transfer",
          "Transverse waves transfer matter along the direction of motion",
          "Transverse waves require an elastic medium in order to propagate",
        ],
        answerIndex: 1,
        hints: [
          "Compare the direction of oscillation relative to the direction of wave propagation.",
          "Remember that all electromagnetic waves are transverse and travel through vacuum.",
        ],
        explanation:
          "In a transverse wave, oscillations occur perpendicular to the direction of energy transfer, whereas in a longitudinal wave they occur parallel to it. Neither type produces net matter transfer, and EM transverse waves do not require a medium.",
      },
      {
        id: "c1-shm-waves-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Wave equation v = fλ",
        question:
          "A sound wave of frequency {{680}} Hz travels through air at a speed of {{340}} m s⁻¹. What is the wavelength of the sound wave?",
        options: ["{{0.25}} m", "{{2.0}} m", "{{0.50}} m", "{{1.5}} m"],
        answerIndex: 2,
        hints: [
          "Rearrange the wave equation {{v = fλ}} for {{λ}}.",
          "Divide wave speed by frequency: {{λ = 340 / 680}}.",
        ],
        explanation:
          "Using {{v = fλ}}, we get {{λ = v/f = 340 / 680 = 0.50}} m. Selecting {{2.0}} m comes from inverting the ratio as {{f/v}}.",
      },
      {
        id: "c1-shm-waves-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "String wave speed",
        question:
          "A taut string with linear mass density {{μ = 5.0 * 10^(-3)}} kg m⁻¹ is held at a tension of {{72}} N. What is the speed of transverse waves along the string? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{F_T}} is the tension.)",
        options: [
          "{{120}} m s⁻¹",
          "{{60}} m s⁻¹",
          "{{144}} m s⁻¹",
          "{{240}} m s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Recall {{v = sqrt(F_T / μ)}} for transverse waves on a string.",
          "Evaluate {{72 / (5.0 * 10^(-3)) = 14400}}, then take the square root.",
        ],
        explanation:
          "Using {{v = sqrt(F_T / μ) = sqrt(72 / 0.0050) = sqrt(14400) = 120}} m s⁻¹. Dividing by {{0.0050}} is equivalent to multiplying by {{200}}, and {{144}} m s⁻¹ comes from misplacing the decimal point in {{14400}} rather than taking its square root.",
      },
      {
        id: "c1-shm-waves-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "wave-model-graphs",
        strategy: "Boundary invariance of frequency",
        question:
          "A surface water wave travels from deep water into shallow water, where its speed decreases. How do its frequency and wavelength change?",
        options: [
          "Frequency decreases and wavelength stays constant",
          "Frequency increases and wavelength decreases",
          "Frequency stays constant and wavelength increases",
          "Frequency stays constant and wavelength decreases",
        ],
        answerIndex: 3,
        hints: [
          "Which wave quantity is fixed solely by the source and never changes at a boundary?",
          "With {{f}} constant in {{v = fλ}}, what happens to {{λ}} when {{v}} decreases?",
        ],
        explanation:
          "When any wave enters a new medium, its frequency {{f}} stays constant because it is set by the source. Since {{v = fλ}} and speed {{v}} decreases in shallow water, the wavelength {{λ = v/f}} must decrease in the same proportion.",
      },
      {
        id: "c1-shm-waves-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Reading displacement–distance graphs",
        question:
          "On a displacement–distance snapshot of a travelling wave, a crest is located at {{x = 0.20}} m and the adjacent trough is at {{x = 0.50}} m. If the wave frequency is {{10}} Hz, what is the wave speed?",
        options: [
          "{{3.0}} m s⁻¹",
          "{{6.0}} m s⁻¹",
          "{{12}} m s⁻¹",
          "{{1.5}} m s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "What fraction of a full wavelength separates a crest from the very next trough?",
          "Find {{λ}} from {{1/2 λ = 0.50 - 0.20}}, then multiply by {{f = 10}} Hz.",
        ],
        explanation:
          "A crest to the adjacent trough spans half a wavelength: {{λ/2 = 0.50 - 0.20 = 0.30}} m, so {{λ = 0.60}} m. Therefore {{v = fλ = 10 * 0.60 = 6.0}} m s⁻¹. Obtaining {{3.0}} m s⁻¹ mistakes the crest-to-trough distance for a full wavelength.",
      },
      {
        id: "c1-shm-waves-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "em-spectrum-intensity",
        strategy: "EM spectrum ordering",
        question:
          "Which list orders regions of the electromagnetic spectrum by **increasing frequency**?",
        options: [
          "Gamma rays, X-rays, ultraviolet, visible light",
          "Infrared, microwave, visible light, ultraviolet",
          "Microwave, infrared, visible light, ultraviolet",
          "Radio waves, ultraviolet, infrared, microwaves",
        ],
        answerIndex: 2,
        hints: [
          "Increasing frequency corresponds to decreasing wavelength ({{f = c/λ}}).",
          "Recall the sequence: Radio → Microwave → Infrared → Visible → Ultraviolet → X-rays → Gamma.",
        ],
        explanation:
          "From lowest to highest frequency (longest to shortest wavelength), the sequence is radio, microwave, infrared, visible, ultraviolet, X-rays, and gamma rays. Thus microwave → infrared → visible → ultraviolet increases monotonically in frequency.",
      },
      {
        id: "c1-shm-waves-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "EM frequency and band lookup",
        question:
          "An electromagnetic wave travels in a vacuum with wavelength {{600}} nm ({{6.00 * 10^(-7)}} m). Take {{c = 3.00 * 10^8}} m s⁻¹. What are its frequency and EM region?",
        options: [
          "{{5.0 * 10^14}} Hz, ultraviolet region",
          "{{2.0 * 10^15}} Hz, visible region",
          "{{5.0 * 10^13}} Hz, infrared region",
          "{{5.0 * 10^14}} Hz, visible region",
        ],
        answerIndex: 3,
        hints: [
          "Calculate {{f = c/λ = (3.00 * 10^8)/(6.00 * 10^(-7))}}.",
          "Visible light spans 400 nm (violet) to 700 nm (red).",
        ],
        explanation:
          "{{f = (3.00 * 10^8)/(6.00 * 10^(-7)) = 5.00 * 10^14}} Hz. Because {{600}} nm lies between {{400}} nm and {{700}} nm, it falls squarely inside the visible region (orange light).",
      },
      {
        id: "c1-shm-waves-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Inverse-square law",
        question:
          "An isotropic point source emits waves with intensity {{I_0}} at distance {{r}}. Assuming no absorption, what is the intensity at distance {{4r}}?",
        options: ["{{I_0 / 16}}", "{{I_0 / 8}}", "{{I_0 / 4}}", "{{I_0 / 2}}"],
        answerIndex: 0,
        hints: [
          "Intensity from a point isotropic source satisfies {{I = P / (4π r^2)}}.",
          "Squaring the distance factor of 4 gives the reduction factor for intensity.",
        ],
        explanation:
          "By the inverse-square law {{I ∝ 1/r^2}}, multiplying the distance by 4 spreads the power over {{4^2 = 16}} times the spherical surface area, reducing intensity to {{I_0 / 16}}.",
      },
      {
        id: "c1-shm-waves-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Intensity–amplitude scaling",
        question:
          "Two waves of identical frequency travel in the same medium. Wave Y has three times the amplitude of Wave X ({{A_Y = 3 A_X}}). What is the intensity ratio {{I_Y / I_X}}?",
        options: ["{{3}}", "{{6}}", "{{9}}", "{{1/9}}"],
        answerIndex: 2,
        hints: [
          "Recall how wave intensity depends on amplitude.",
          "Square the amplitude ratio: {{I_Y / I_X = (A_Y / A_X)^2}}.",
        ],
        explanation:
          "Because wave intensity is proportional to amplitude squared ({{I ∝ A^2}}), tripling the amplitude increases intensity by a factor of {{3^2 = 9}}.",
      },
      {
        id: "c1-shm-waves-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "em-spectrum-intensity",
        strategy: "Combining I ∝ 1/r² and I ∝ A²",
        question:
          "An isotropic point source produces waves of amplitude {{A_0}} at distance {{r}} in a non-absorbing medium. What is the wave amplitude at distance {{3r}}?",
        options: [
          "{{A_0 / 9}}",
          "{{A_0 / 3}}",
          "{{A_0 / sqrt(3)}}",
          "{{3 A_0}}",
        ],
        answerIndex: 1,
        hints: [
          "First find by what factor the intensity drops when distance triples.",
          "Now apply {{I ∝ A^2}} (so {{A ∝ sqrt(I)}}) to find the amplitude factor.",
        ],
        explanation:
          "Tripling distance reduces intensity by {{3^2 = 9}} (since {{I ∝ 1/r^2}}). Because {{I ∝ A^2}}, amplitude scales as {{sqrt(I) ∝ 1/r}}, so amplitude becomes {{A_0 / sqrt(9) = A_0 / 3}}. Choosing {{A_0 / 9}} confuses amplitude with intensity.",
      },
      {
        id: "c1-shm-waves-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Total path length in one SHM period",
        question:
          "A block attached to a horizontal spring executes SHM with amplitude {{6.0}} cm and period {{0.80}} s. What is the total distance travelled by the block during one complete oscillation?",
        options: ["{{6.0}} cm", "{{12.0}} cm", "{{18.0}} cm", "{{24.0}} cm"],
        answerIndex: 3,
        hints: [
          "Track the block from {{0}} to {{+x_0}}, back to {{0}}, out to {{-x_0}}, and back to {{0}}.",
        ],
        explanation:
          "In one complete oscillation the block moves through four quarter-cycles, each of length {{x_0 = 6.0}} cm, giving a total distance of {{4 x_0 = 4 * 6.0 = 24.0}} cm. Selecting {{12.0}} cm gives only the peak-to-peak span ({{2 x_0}}, half a cycle), while {{6.0}} cm is just one amplitude.",
      },
      {
        id: "c1-shm-waves-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "shm-foundations",
        strategy: "Linearising the pendulum equation",
        question:
          "A student investigates a simple pendulum by plotting {{T^2}} on the vertical axis against pendulum length {{l}} on the horizontal axis for small-angle oscillations. What is the gradient of the resulting straight-line graph?",
        options: [
          "{{4π^2 / g}}",
          "{{2π / g}}",
          "{{g / (4π^2)}}",
          "{{4π^2 g}}",
        ],
        answerIndex: 0,
        hints: [
          "Square both sides of the small-angle pendulum formula {{T = 2π sqrt(l/g)}}.",
          "Match your squared equation to {{y = m x}} with {{y = T^2}} and {{x = l}}.",
        ],
        explanation:
          "Squaring {{T = 2π sqrt(l/g)}} gives {{T^2 = (4π^2 / g) l}}, so plotting {{T^2}} against {{l}} produces a straight line through the origin with gradient {{4π^2 / g}}. Choosing {{2π / g}} forgets to square the {{2π}} prefactor, while {{g / (4π^2)}} inverts the slope.",
      },
      {
        id: "c1-shm-waves-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "wave-model-graphs",
        strategy: "Polarisation as a transverse-wave test",
        question:
          "Which pair consists of **one** wave that can be polarised and **one** wave that cannot be polarised?",
        options: [
          "Microwaves and transverse waves on a guitar string",
          "Ultrasound waves and seismic P-waves",
          "Seismic S-waves and airborne sound waves",
          "Ultraviolet radiation and X-ray radiation",
        ],
        answerIndex: 2,
        hints: [
          "Only transverse waves can be polarised; longitudinal waves cannot.",
        ],
        explanation:
          "Only transverse waves can be polarised because their oscillations occur in a plane perpendicular to propagation; longitudinal oscillations already lie along one line. Seismic S-waves are transverse (polarisable) whereas airborne sound waves are longitudinal (unpolarisable). Selecting microwaves and string waves, or UV and X-rays, pairs two transverse waves, while ultrasound and seismic P-waves are both longitudinal.",
      },
      {
        id: "c1-shm-waves-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Crest-to-trough height vs amplitude & fencepost cycle count",
        question:
          "A floating cork on a pond moves vertically through a total distance of {{16}} cm from its lowest point to its highest point. A student starts a stopwatch as the first crest lifts the cork and stops it at {{2.0}} s when the fifth crest reaches the cork. What are the wave's amplitude and frequency?",
        options: [
          "Amplitude {{16}} cm and frequency {{2.5}} Hz",
          "Amplitude {{8.0}} cm and frequency {{2.5}} Hz",
          "Amplitude {{16}} cm and frequency {{2.0}} Hz",
          "Amplitude {{8.0}} cm and frequency {{2.0}} Hz",
        ],
        answerIndex: 3,
        hints: [
          "Amplitude is measured from equilibrium to a crest — half of the total trough-to-crest height.",
          "Count how many full periods elapse between the 1st crest and the 5th crest ({{5 - 1 = 4}}).",
        ],
        explanation:
          "The trough-to-crest vertical span is {{2A = 16}} cm, so amplitude is {{A = 8.0}} cm. Between the 1st crest and the 5th crest, exactly {{5 - 1 = 4}} complete periods pass in {{2.0}} s, giving {{T = 2.0 / 4 = 0.50}} s and {{f = 1 / T = 2.0}} Hz. Choosing {{16}} cm confuses peak-to-trough height with amplitude, and choosing {{2.5}} Hz divides {{5}} crests by {{2.0}} s instead of counting {{4}} intervals.",
      },
      {
        id: "c1-shm-waves-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "em-spectrum-intensity",
        strategy: "Universal vacuum speed c and c = fλ",
        question:
          "A radio pulse of wavelength {{3.0}} m and an ultraviolet pulse of wavelength {{300}} nm are emitted simultaneously from a distant spacecraft towards Earth through the vacuum of space. How do their travel speeds and frequencies compare?",
        options: [
          "The ultraviolet pulse travels faster and has a higher frequency",
          "Both pulses travel at the same speed, and the ultraviolet pulse has a higher frequency",
          "The radio pulse travels faster and has a lower frequency",
          "Both pulses travel at the same speed, and the radio pulse has a higher frequency",
        ],
        answerIndex: 1,
        hints: [
          "Every electromagnetic wave travels through vacuum at the same universal speed {{c = 3.00 * 10^8}} m s⁻¹.",
          "Use {{f = c / λ}} to see which shorter wavelength corresponds to a higher frequency.",
        ],
        explanation:
          "All electromagnetic waves travel through vacuum at the identical speed {{c = 3.00 * 10^8}} m s⁻¹ regardless of wavelength. Because {{f = c / λ}}, the much shorter ultraviolet wavelength ({{300}} nm) gives a far higher frequency ({{1.0 * 10^15}} Hz) than the {{3.0}} m radio wave ({{1.0 * 10^8}} Hz). Claiming that ultraviolet travels faster is the classic misconception that higher-frequency EM radiation moves faster in vacuum.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2 — Mixed SL Core & HL SHM (15 MCQs: 0:4, 1:3, 2:4, 3:4)
  // ===========================================================================
  {
    id: "c1-shm-waves-m2",
    title: "MCQ Set 2 — Oscillators, Wave Graphs & HL SHM",
    level: "SL",
    questions: [
      {
        id: "c1-shm-waves-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "shm-foundations",
        strategy: "Identifying invariants in T = 2π√(m/k)",
        question:
          "A mass–spring system oscillates vertically on Earth ({{g = 9.8}} m s⁻²) with period {{1.6}} s. It is transported to the Moon ({{g = 1.6}} m s⁻²) and released with twice its original amplitude. What is its new period?",
        options: ["{{0.65}} s", "{{3.2}} s", "{{1.6}} s", "{{4.0}} s"],
        answerIndex: 2,
        hints: [
          "Write down the period formula for a mass–spring system.",
          "Check whether either {{g}} or amplitude {{x_0}} appears in {{T = 2π sqrt(m/k)}}.",
        ],
        explanation:
          "For a mass–spring oscillator, {{T = 2π sqrt(m/k)}} depends only on mass and spring stiffness—neither gravity {{g}} nor amplitude {{x_0}} affects it. Weaker lunar gravity merely reduces the static equilibrium extension, leaving the period unchanged at {{1.6}} s.",
      },
      {
        id: "c1-shm-waves-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Angular frequency from cycle count",
        question:
          "A {{0.40}} kg mass on a spring completes {{20}} full oscillations in {{10.0}} s. What is its angular frequency {{ω}}?",
        options: [
          "{{12.6}} rad s⁻¹",
          "{{6.28}} rad s⁻¹",
          "{{3.14}} rad s⁻¹",
          "{{2.00}} rad s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Find the frequency {{f = N / t}} first.",
          "Convert frequency to angular frequency using {{ω = 2πf}}.",
        ],
        explanation:
          "The frequency is {{f = 20 / 10.0 = 2.00}} Hz, so the angular frequency is {{ω = 2πf = 4π ≈ 12.6}} rad s⁻¹. Selecting {{2.00}} rad s⁻¹ forgets the factor of {{2π}}.",
      },
      {
        id: "c1-shm-waves-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "shm-foundations",
        strategy: "Testing the SHM condition",
        question:
          "A perfectly elastic ball bounces repeatedly to the same height on a hard horizontal floor. Why is its vertical motion **not** Simple Harmonic Motion?",
        options: [
          "Its gravitational potential energy remains constant throughout the bounce",
          "Its velocity never changes sign at the turning points of the motion",
          "Its total mechanical energy drops to zero at the lowest point of contact",
          "Its acceleration is constant in flight rather than proportional to displacement",
        ],
        answerIndex: 3,
        hints: [
          "What is the ball's acceleration while moving freely through the air?",
          "Compare constant gravitational acceleration with the SHM condition {{a = -ω^2 x}}.",
        ],
        explanation:
          "Although the bouncing ball is periodic, while airborne its acceleration is constant ({{-g}}) rather than proportional to displacement from an equilibrium point. SHM strictly requires {{a = -ω^2 x}} throughout the entire cycle.",
      },
      {
        id: "c1-shm-waves-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Velocity–displacement equation",
        question:
          "A particle executes SHM with amplitude {{x_0 = 0.10}} m and angular frequency {{ω = 8.0}} rad s⁻¹. What is its speed when its displacement is {{x = 0.060}} m?",
        options: [
          "{{0.48}} m s⁻¹",
          "{{0.64}} m s⁻¹",
          "{{0.80}} m s⁻¹",
          "{{0.32}} m s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Use the HL velocity–displacement equation {{v = ±ω sqrt(x_0^2 - x^2)}}.",
          "Recognise the 3–4–5 triangle: {{sqrt(0.10^2 - 0.060^2) = 0.080}} m.",
        ],
        explanation:
          "{{|v| = ω sqrt(x_0^2 - x^2) = 8.0 * sqrt(0.10^2 - 0.060^2) = 8.0 * 0.080 = 0.64}} m s⁻¹. Getting {{0.80}} m s⁻¹ computes the maximum speed at equilibrium instead of at {{x = 0.060}} m, while {{0.32}} m s⁻¹ mistakenly uses {{ω(x_0 - x)}} without squaring.",
      },
      {
        id: "c1-shm-waves-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "shm-equations-hl",
        strategy: "Phase difference between x and v",
        question:
          "Which statement accurately describes the phase relationship between velocity {{v}} and displacement {{x}} in SHM?",
        options: [
          "Velocity and displacement are always in phase (phase difference 0)",
          "Velocity is in antiphase with displacement (phase difference π rad)",
          "Velocity leads displacement by a quarter cycle (phase difference π/2 rad)",
          "Velocity lags displacement by a quarter cycle (phase difference π/2 rad)",
        ],
        answerIndex: 2,
        hints: [
          "Compare {{x = x_0 sin(ωt)}} and {{v = ω x_0 cos(ωt)}}.",
          "Recall the identity {{cos(θ) = sin(θ + π/2)}}: does {{v}} peak before or after {{x}}?",
        ],
        explanation:
          "Since {{x = x_0 sin(ωt)}} and {{v = ω x_0 cos(ωt) = ω x_0 sin(ωt + π/2)}}, velocity reaches its positive peak a quarter period ({{T/4}}) **before** displacement does—so velocity leads displacement by {{π/2}} rad. It is acceleration that is in antiphase ({{π}} rad) with displacement.",
      },
      {
        id: "c1-shm-waves-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Energy fraction E_p/E_T = (x/x_0)²",
        question:
          "An SHM oscillator has total mechanical energy {{E_T = 0.80}} J and amplitude {{x_0}}. What is its kinetic energy {{E_k}} when its displacement is {{x = x_0 / 2}}?",
        options: ["{{0.20}} J", "{{0.40}} J", "{{0.57}} J", "{{0.60}} J"],
        answerIndex: 3,
        hints: [
          "First find the fraction of total energy stored as potential energy: {{E_p / E_T = (x / x_0)^2}}.",
          "Subtract {{E_p}} from {{E_T}} to obtain {{E_k}}.",
        ],
        explanation:
          "At {{x = x_0/2}}, potential energy is {{E_p = (1/2)^2 E_T = 1/4(0.80) = 0.20}} J. Therefore kinetic energy is {{E_k = E_T - E_p = 0.80 - 0.20 = 0.60}} J. Choosing {{0.40}} J falls for the misconception that energy splits 50–50 at half amplitude.",
      },
      {
        id: "c1-shm-waves-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Reading ω and x₀ from x(t)",
        question:
          "The displacement of an SHM oscillator (in metres) varies with time {{t}} (in seconds) as {{x(t) = 0.040 cos(10t)}}. What is the magnitude of its maximum acceleration?",
        options: [
          "{{4.0}} m s⁻²",
          "{{0.40}} m s⁻²",
          "{{40}} m s⁻²",
          "{{2.0}} m s⁻²",
        ],
        answerIndex: 0,
        hints: [
          "Read {{x_0}} and {{ω}} directly from {{x(t) = x_0 cos(ωt)}}.",
          "Evaluate {{|a_max| = ω^2 x_0}}.",
        ],
        explanation:
          "Comparing with {{x_0 cos(ωt)}} gives {{x_0 = 0.040}} m and {{ω = 10}} rad s⁻¹. Thus {{|a_max| = ω^2 x_0 = 10^2 * 0.040 = 4.0}} m s⁻². Obtaining {{0.40}} m s⁻² computes {{v_max = ω x_0}} instead of {{a_max}}.",
      },
      {
        id: "c1-shm-waves-m2-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "shm-equations-hl",
        strategy: "Frequency of energy oscillations",
        question:
          "A mass on a spring executes SHM with frequency {{f = 3.0}} Hz. How many times per second does its kinetic energy reach a maximum?",
        options: ["{{3.0}} s⁻¹", "{{6.0}} s⁻¹", "{{1.5}} s⁻¹", "{{12}} s⁻¹"],
        answerIndex: 1,
        hints: [
          "Where in each oscillation cycle does kinetic energy reach a maximum?",
          "How many times does the mass pass through equilibrium during ONE complete oscillation?",
        ],
        explanation:
          "The oscillator passes through equilibrium ({{x = 0}}) **twice** in every full cycle—once moving right and once moving left—so {{E_k}} peaks at frequency {{2f = 6.0}} s⁻¹ (mathematically, {{cos^2(ωt) = 1/2(1 + cos(2ωt))}}).",
      },
      {
        id: "c1-shm-waves-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "wave-model-graphs",
        strategy: "Longitudinal y–x graph decoding",
        question:
          "A longitudinal sound wave travels to the right. Taking displacements to the right as positive, where is a **compression** located on a displacement–distance graph?",
        options: [
          "At a maximum positive displacement peak (zero gradient)",
          "At a maximum negative displacement trough (zero gradient)",
          "At zero displacement where the graph has a positive gradient",
          "At zero displacement where the graph has a negative gradient",
        ],
        answerIndex: 3,
        hints: [
          "For particles to crowd together at point P, which way must particles immediately to the left and right of P be displaced?",
          "Left particles must shift right ({{y > 0}}) and right particles must shift left ({{y < 0}}). What is the gradient of {{y}} vs {{x}} across P?",
        ],
        explanation:
          "At a zero crossing with a **negative gradient**, particles just to the left have positive displacement (shifted right) while particles just to the right have negative displacement (shifted left). Both sides crowd inwards onto the crossing, creating maximum density—a compression. A positive-gradient zero crossing produces a rarefaction.",
      },
      {
        id: "c1-shm-waves-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "wave-model-graphs",
        strategy: "Nudging a wave snapshot forward",
        question:
          "A sinusoidal transverse wave travels in the {{+x}} direction along a rope. At {{t = 0}}, particle P sits at equilibrium ({{y = 0}}) where the displacement–distance graph slopes downwards (negative gradient). In which direction is particle P moving at {{t = 0}}?",
        options: [
          "Downwards in the negative y-direction",
          "To the right in the positive x-direction",
          "Upwards in the positive y-direction",
          "Instantaneously at rest with zero velocity",
        ],
        answerIndex: 2,
        hints: [
          "Because the slope at P is negative, there is a crest immediately to the LEFT of P and a trough to the RIGHT.",
          "Nudge the whole wave slightly to the right (the travel direction): does the curve at P's x-position move up or down?",
        ],
        explanation:
          "Where the snapshot slopes downwards at {{y = 0}}, a crest lies immediately to the left of P. As the wave moves right, that crest shifts onto P's position, lifting particle P **upwards** in the {{+y}} direction. Remember particles in a transverse wave never travel along {{+x}}.",
      },
      {
        id: "c1-shm-waves-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "wave-model-graphs",
        strategy: "Proportionality in v = √(F_T/μ)",
        question:
          "Transverse waves travel along a wire at speed {{v_0}}. If the wire is replaced with one of half the linear mass density ({{μ/2}}) and the tension is doubled ({{2 F_T}}), what is the new wave speed? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}.)",
        options: ["{{2 v_0}}", "{{4 v_0}}", "{{sqrt(2) v_0}}", "{{v_0}}"],
        answerIndex: 0,
        hints: [
          "Use {{v = sqrt(F_T / μ)}}.",
          "Substitute {{2 F_T}} for {{F_T}} and {{μ/2}} for {{μ}} inside the square root.",
        ],
        explanation:
          "{{v' = sqrt((2 F_T) / (μ/2)) = sqrt(4 F_T / μ) = 2 sqrt(F_T / μ) = 2 v_0}}. Choosing {{v_0}} mistakenly assumes the two factors of 2 cancel instead of multiplying to 4 inside the radical.",
      },
      {
        id: "c1-shm-waves-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Period from y–t graph + wave equation",
        question:
          "A displacement–time graph for one particle in a travelling wave shows {{5}} complete cycles in {{0.025}} s. If the wave travels at {{400}} m s⁻¹, what is its wavelength?",
        options: ["{{0.50}} m", "{{10}} m", "{{1.0}} m", "{{2.0}} m"],
        answerIndex: 3,
        hints: [
          "Compute the period {{T = 0.025 / 5}} s (or frequency {{f = 5 / 0.025}} Hz).",
          "Apply {{λ = v T = v / f}}.",
        ],
        explanation:
          "The frequency is {{f = 5 / 0.025 = 200}} Hz (period {{T = 0.0050}} s). Hence {{λ = v/f = 400 / 200 = 2.0}} m. Obtaining {{10}} m forgets to divide {{0.025}} s by 5 cycles.",
      },
      {
        id: "c1-shm-waves-m2-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "em-spectrum-intensity",
        strategy: "EM spectrum overlap",
        question:
          "X-rays and gamma rays overlap in wavelength around {{10^(-11)}} m. What physically distinguishes them?",
        options: [
          "Gamma rays travel faster in a vacuum than X-rays do",
          "Gamma rays originate from atomic nuclei whereas X-rays do not",
          "X-rays are longitudinal waves whereas gamma rays are transverse",
          "X-rays cannot be polarised whereas gamma rays can be polarised",
        ],
        answerIndex: 1,
        hints: [
          "Both X-rays and gamma rays are transverse electromagnetic waves travelling at {{c}} in vacuum.",
          "Think about what emits each type of radiation: atomic electrons vs nuclear transitions.",
        ],
        explanation:
          "All EM waves are transverse, polarisable, and travel at {{c}} in vacuum. Where X-rays and gamma rays overlap in wavelength, they are distinguished purely by **origin**: gamma rays are emitted by excited atomic nuclei, while X-rays come from decelerating fast electrons or inner-shell atomic transitions.",
      },
      {
        id: "c1-shm-waves-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "SI prefixes in c = fλ",
        question:
          "An FM radio station broadcasts at {{100}} MHz ({{1.00 * 10^8}} Hz). What is the wavelength of these waves in a vacuum ({{c = 3.00 * 10^8}} m s⁻¹)?",
        options: [
          "{{3.00}} m",
          "{{0.333}} m",
          "{{30.0}} m",
          "{{3.00 * 10^(-2)}} m",
        ],
        answerIndex: 0,
        hints: [
          "Convert {{100}} MHz to Hz: {{100 * 10^6 = 1.00 * 10^8}} Hz.",
          "Compute {{λ = c / f}}.",
        ],
        explanation:
          "{{λ = c/f = (3.00 * 10^8)/(1.00 * 10^8) = 3.00}} m, which sits comfortably inside the radio wave band ({{> 0.1}} m).",
      },
      {
        id: "c1-shm-waves-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Inverse-square ratio method",
        question:
          "At a distance of {{2.0}} m from an isotropic point source, a detector measures intensity {{90}} W m⁻². At what distance from the source will the detector measure {{10}} W m⁻²?",
        options: ["{{18}} m", "{{4.5}} m", "{{6.0}} m", "{{3.0}} m"],
        answerIndex: 2,
        hints: [
          "Use the ratio {{I_2 / I_1 = (r_1 / r_2)^2}}.",
          "Intensity drops by a factor of {{90/10 = 9}}, so by what factor must distance increase?",
        ],
        explanation:
          "Since {{I_2 / I_1 = 10/90 = 1/9 = (r_1/r_2)^2}}, taking the square root gives {{r_2 / r_1 = sqrt(9) = 3}}. Thus {{r_2 = 3 * 2.0 = 6.0}} m. Selecting {{18}} m forgets to take the square root of 9.",
      },
      {
        id: "c1-shm-waves-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "shm-foundations",
        strategy: "Linking static equilibrium extension e = mg/k to T",
        question:
          "When a block of unknown mass is gently hung from a vertical ideal spring on Earth ({{g = 9.8}} m s⁻²), the spring stretches by a static equilibrium extension of {{0.098}} m. The block is then pulled down slightly and released to oscillate vertically. What is its oscillation period?",
        options: ["{{0.10}} s", "{{0.63}} s", "{{1.26}} s", "{{0.31}} s"],
        answerIndex: 1,
        hints: [
          "At static equilibrium, weight equals spring tension: {{m g = k e}}.",
          "Solve for the ratio {{m / k = e / g}} and substitute into {{T = 2π sqrt(m / k)}}.",
        ],
        explanation:
          "At static equilibrium {{k e = m g}}, so {{m / k = e / g = 0.098 / 9.8 = 0.010}} s² regardless of the block's mass. Substituting into {{T = 2π sqrt(m / k)}} gives {{T = 2π sqrt(0.010) = 0.20π ≈ 0.63}} s. Selecting {{0.10}} s evaluates {{sqrt(e / g)}} while forgetting the {{2π}} factor.",
      },
      {
        id: "c1-shm-waves-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Combining v_max = ωx₀ and |a_max| = ω²x₀",
        question:
          "An oscillator executing SHM has a maximum speed of {{0.60}} m s⁻¹ and a maximum acceleration magnitude of {{4.8}} m s⁻². What is the amplitude {{x_0}} of its oscillation?",
        options: [
          "{{0.125}} m",
          "{{0.150}} m",
          "{{0.038}} m",
          "{{0.075}} m",
        ],
        answerIndex: 3,
        hints: [
          "Divide {{|a_max| = ω^2 x_0}} by {{v_max = ω x_0}} to find {{ω}} first.",
          "Once you have {{ω}}, rearrange {{v_max = ω x_0}} to solve for {{x_0}}.",
        ],
        explanation:
          "Dividing {{|a_max| / v_max = (ω^2 x_0) / (ω x_0) = ω}} gives {{ω = 4.8 / 0.60 = 8.0}} rad s⁻¹. Therefore {{x_0 = v_max / ω = 0.60 / 8.0 = 0.075}} m (equivalently {{x_0 = v_max^2 / |a_max|}}). Choosing {{0.125}} m computes {{v_max / |a_max| = 1 / ω}}, forgetting to square {{v_max}}.",
      },
      {
        id: "c1-shm-waves-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "wave-model-graphs",
        strategy: "Inferring wavelength and travel direction from particle motion",
        question:
          "On a frozen photograph of a transverse ripple on a long tank, a crest appears at {{x = 0.20}} m and the next zero crossing to its right appears at {{x = 0.40}} m. High-speed video reveals that the water surface at {{x = 0.40}} m is currently dropping downwards. What are the ripple's wavelength and travel direction?",
        options: [
          "Wavelength {{0.80}} m, travelling to the left",
          "Wavelength {{0.80}} m, travelling to the right",
          "Wavelength {{0.40}} m, travelling to the left",
          "Wavelength {{0.40}} m, travelling to the right",
        ],
        answerIndex: 0,
        hints: [
          "From a crest to the very next equilibrium zero crossing is one-quarter of a wavelength ({{λ / 4}}).",
          "A trough sits to the right of {{x = 0.40}} m and a crest sits to its left — which way must the wave shift so the surface at {{x = 0.40}} m moves downwards?",
        ],
        explanation:
          "A crest to the adjacent zero crossing spans {{λ / 4 = 0.40 - 0.20 = 0.20}} m, giving {{λ = 0.80}} m. Because a crest lies left of {{x = 0.40}} m and a trough lies right of it, for the surface at {{x = 0.40}} m to drop downwards the trough must advance from the right—meaning the ripple travels **to the left**. Choosing {{0.40}} m confuses a quarter-wavelength with a half-wavelength, and predicting rightward travel moves the crest onto {{x = 0.40}} m instead.",
      },
      {
        id: "c1-shm-waves-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Constant frequency across a glass–vacuum boundary",
        question:
          "A light wave of wavelength {{400}} nm in glass travels at {{2.00 * 10^8}} m s⁻¹. When it exits into vacuum (speed {{3.00 * 10^8}} m s⁻¹), what is its new wavelength in vacuum?",
        options: ["{{267}} nm", "{{600}} nm", "{{400}} nm", "{{900}} nm"],
        answerIndex: 1,
        hints: [
          "Remember that frequency {{f}} stays strictly constant when a wave enters a new medium.",
          "Since {{v = fλ}} with constant {{f}}, apply {{λ_vac / λ_glass = v_vac / v_glass}}.",
        ],
        explanation:
          "Because frequency {{f}} is unchanged across the boundary, wavelength scales directly with wave speed: {{λ_vac = λ_glass (v_vac / v_glass) = 400 * (3.00 / 2.00) = 600}} nm. Obtaining {{267}} nm inverts the speed ratio, while {{400}} nm mistakenly assumes wavelength rather than frequency remains invariant.",
      },
      {
        id: "c1-shm-waves-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Rearranging I = P / (4πr²) for source power P",
        question:
          "A sensor placed {{5.0}} m from an isotropic point source in a non-absorbing medium measures an intensity of {{0.20}} W m⁻². What is the total power emitted by the source?",
        options: ["{{5.0}} W", "{{12.6}} W", "{{62.8}} W", "{{15.7}} W"],
        answerIndex: 2,
        hints: [
          "Rearrange the isotropic intensity formula {{I = P / (4π r^2)}} for {{P}}.",
          "Multiply {{I = 0.20}} W m⁻² by the full spherical surface area {{4π (5.0)^2}}.",
        ],
        explanation:
          "Rearranging {{I = P / (4π r^2)}} gives {{P = 4π r^2 I = 4π (5.0)^2 (0.20) = 20π ≈ 62.8}} W. Selecting {{12.6}} W forgets to square {{r}}, {{15.7}} W uses disc area {{π r^2}} instead of sphere area {{4π r^2}}, and {{5.0}} W omits {{4π}} altogether.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3 — HL Quantitative SHM & Synthesis (15 MCQs: 0:3, 1:4, 2:4, 3:4)
  // ===========================================================================
  {
    id: "c1-shm-waves-m3",
    title: "MCQ Set 3 — HL Quantitative SHM, Phase & Wave Synthesis",
    level: "HL",
    questions: [
      {
        id: "c1-shm-waves-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "shm-equations-hl",
        strategy: "Energy proportionality scaling",
        question:
          "An SHM oscillator of fixed mass {{m}} has total mechanical energy {{E_0}}. Both its amplitude {{x_0}} and its angular frequency {{ω}} are doubled. What is its new total energy?",
        options: ["{{4 E_0}}", "{{16 E_0}}", "{{8 E_0}}", "{{2 E_0}}"],
        answerIndex: 1,
        hints: [
          "Write the HL total energy equation {{E_T = 1/2 m ω^2 x_0^2}}.",
          "Each of {{ω}} and {{x_0}} is squared, so each doubling multiplies {{E_T}} by 4.",
        ],
        explanation:
          "From {{E_T = 1/2 m ω^2 x_0^2}}, doubling {{ω}} multiplies {{E_T}} by {{2^2 = 4}} and doubling {{x_0}} multiplies it by another {{2^2 = 4}}, giving {{4 * 4 = 16 E_0}}.",
      },
      {
        id: "c1-shm-waves-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "shm-equations-hl",
        strategy: "Setting E_p = E_k = ½E_T",
        question:
          "At what displacement magnitude {{|x|}} (in terms of amplitude {{x_0}}) does an SHM oscillator have equal kinetic and potential energies?",
        options: [
          "{{x_0 / 4}}",
          "{{x_0 / 2}}",
          "{{sqrt(3) x_0 / 2}}",
          "{{x_0 / sqrt(2)}}",
        ],
        answerIndex: 3,
        hints: [
          "When {{E_k = E_p}}, each equals {{1/2 E_T}}.",
          "Solve {{1/2 m ω^2 x^2 = 1/2 (1/2 m ω^2 x_0^2)}} for {{|x|}}.",
        ],
        explanation:
          "Setting {{E_p = 1/2 E_T}} gives {{(x / x_0)^2 = 1/2}}, so {{|x| = x_0 / sqrt(2) ≈ 0.707 x_0}}. Half amplitude ({{x_0/2}}) gives {{E_p = 1/4 E_T}}, not {{1/2 E_T}}.",
      },
      {
        id: "c1-shm-waves-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Phase difference Δφ = 2π(Δt/T)",
        question:
          "Two SHM oscillators P and Q both have period {{T = 0.80}} s. Oscillator Q reaches its positive maximum displacement {{0.20}} s after oscillator P. What is the phase difference between P and Q?",
        options: [
          "{{π/4}} rad",
          "{{π}} rad",
          "{{π/2}} rad",
          "{{2π}} rad",
        ],
        answerIndex: 2,
        hints: [
          "Find what fraction of a full period {{0.20}} s represents.",
          "Multiply that fraction by {{2π}} rad using {{Δφ = 2π (Δt / T)}}.",
        ],
        explanation:
          "The time delay is {{Δt / T = 0.20 / 0.80 = 1/4}} of a period, so the phase difference is {{Δφ = 2π(1/4) = π/2}} rad ({{90°}}).",
      },
      {
        id: "c1-shm-waves-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "shm-equations-hl",
        strategy: "Initial conditions & differentiation",
        question:
          "A particle is released from rest at maximum positive displacement {{x = +x_0}} at {{t = 0}} and executes SHM with angular frequency {{ω}}. Which equation gives its velocity {{v(t)}}?",
        options: [
          "{{-ω x_0 sin(ωt)}}",
          "{{+ω x_0 sin(ωt)}}",
          "{{+ω x_0 cos(ωt)}}",
          "{{-ω x_0 cos(ωt)}}",
        ],
        answerIndex: 0,
        hints: [
          "When {{x(0) = +x_0}} and {{v(0) = 0}}, displacement is {{x(t) = x_0 cos(ωt)}}.",
          "Just after {{t = 0}}, the particle moves from {{+x_0}} back towards zero, so {{v}} must be negative.",
        ],
        explanation:
          "Releasing from rest at {{+x_0}} gives {{x(t) = x_0 cos(ωt)}}. Differentiating yields {{v(t) = dx/dt = -ω x_0 sin(ωt)}}, which is zero at {{t = 0}} and immediately negative as the particle accelerates towards equilibrium.",
      },
      {
        id: "c1-shm-waves-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Computing E_T from f, m and x₀",
        question:
          "A {{0.50}} kg block executes SHM with amplitude {{0.080}} m and frequency {{2.5}} Hz. What is its total mechanical energy?",
        options: ["{{0.197}} J", "{{0.790}} J", "{{4.93}} J", "{{0.395}} J"],
        answerIndex: 3,
        hints: [
          "First convert frequency {{f = 2.5}} Hz to angular frequency {{ω = 2πf = 5π}} rad s⁻¹.",
          "Substitute into {{E_T = 1/2 m ω^2 x_0^2}}.",
        ],
        explanation:
          "{{ω = 2π(2.5) = 5π}} rad s⁻¹, so {{E_T = 1/2 (0.50)(5π)^2 (0.080)^2 = 0.25 * 25π^2 * 0.0064 = 0.04π^2 ≈ 0.395}} J. Getting {{4.93}} J forgets to square the amplitude {{0.080}} m.",
      },
      {
        id: "c1-shm-waves-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Eliminating ω via v / v_max",
        question:
          "An SHM oscillator has maximum speed {{v_max = 0.50}} m s⁻¹. At displacement {{x = 0.030}} m, its speed is {{0.40}} m s⁻¹. What is its amplitude {{x_0}}?",
        options: ["{{0.040}} m", "{{0.050}} m", "{{0.060}} m", "{{0.075}} m"],
        answerIndex: 1,
        hints: [
          "Divide {{v = ω sqrt(x_0^2 - x^2)}} by {{v_max = ω x_0}} to cancel {{ω}}.",
          "Solve {{0.40 / 0.50 = sqrt(1 - (x/x_0)^2)}} for {{x_0}}.",
        ],
        explanation:
          "Dividing {{v / v_max = sqrt(1 - (x/x_0)^2) = 0.40/0.50 = 4/5}} gives {{1 - (x/x_0)^2 = 16/25}}, so {{x/x_0 = 3/5}}. With {{x = 0.030}} m, {{x_0 = (5/3)(0.030) = 0.050}} m.",
      },
      {
        id: "c1-shm-waves-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "shm-equations-hl",
        strategy: "Linking E_k/E_T to (v/v_max)²",
        question:
          "At a certain instant in SHM, an oscillator's potential energy is {{0.36 E_T}}, where {{E_T}} is its total energy. What is the ratio of its speed {{v}} to its maximum speed {{v_max}}?",
        options: ["{{0.36}}", "{{0.64}}", "{{0.80}}", "{{0.60}}"],
        answerIndex: 2,
        hints: [
          "Use conservation of energy {{E_k = E_T - E_p}} to find {{E_k / E_T}}.",
          "Since {{E_k = 1/2 m v^2}} and {{E_T = 1/2 m v_max^2}}, relate {{v/v_max}} to {{sqrt(E_k / E_T)}}.",
        ],
        explanation:
          "Conservation of energy gives {{E_k = E_T - 0.36 E_T = 0.64 E_T}}. Since {{E_k / E_T = (v / v_max)^2}}, taking the square root yields {{v / v_max = sqrt(0.64) = 0.80}}. Choosing {{0.60}} finds {{|x|/x_0}} rather than {{v/v_max}}.",
      },
      {
        id: "c1-shm-waves-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "shm-equations-hl",
        strategy: "Reading E–t SHM graphs",
        question:
          "For an undamped SHM oscillator with displacement {{x(t) = x_0 sin(ωt)}}, which statement about its energy–time graph over one complete period {{T}} is correct?",
        options: [
          "Kinetic energy reaches one maximum and one minimum during time T",
          "Potential energy reaches its maximum at t = 0 and again at t = T",
          "Total mechanical energy oscillates smoothly between 0 and ½mω²x₀²",
          "Kinetic and potential energy curves intersect four times during time T",
        ],
        answerIndex: 3,
        hints: [
          "Remember {{E_p ∝ sin^2(ωt)}} and {{E_k ∝ cos^2(ωt)}} both oscillate at frequency {{2f}}.",
          "Find how many solutions {{sin^2(ωt) = cos^2(ωt)}} has in {{0 <= t < T}}.",
        ],
        explanation:
          "Over one period {{T}}, both {{E_k}} and {{E_p}} complete **two** full oscillations, crossing each other at {{t = T/8, 3T/8, 5T/8, 7T/8}}—four intersections in total (where {{E_k = E_p = 1/2 E_T}}). Total energy remains constant throughout.",
      },
      {
        id: "c1-shm-waves-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Non-uniform speed in SHM (phase angle)",
        question:
          "A mass on a spring oscillates in SHM with amplitude {{x_0}} and period {{T}}. Released from rest at {{x = +x_0}} at {{t = 0}}, what is the shortest time taken to reach {{x = +x_0 / 2}}?",
        options: ["{{T/6}}", "{{T/8}}", "{{T/12}}", "{{T/4}}"],
        answerIndex: 0,
        hints: [
          "Use {{x(t) = x_0 cos(ωt)}} with {{ω = 2π/T}}.",
          "Solve {{cos(2πt / T) = 1/2}} for the smallest positive time {{t}}.",
        ],
        explanation:
          "Setting {{x_0 cos(2πt/T) = x_0/2}} gives {{cos(2πt/T) = 1/2}}, whose first positive solution is {{2πt/T = π/3}}, so {{t = T/6}}. Selecting {{T/8}} mistakenly assumes constant speed; the mass starts slowly from rest near {{+x_0}} so the first half of the distance takes {{T/6}} while the faster second half takes only {{T/12}}.",
      },
      {
        id: "c1-shm-waves-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "shm-foundations",
        strategy: "Series vs parallel effective spring constant",
        question:
          "Two identical springs of constant {{k}} connected in **parallel** carry mass {{m}} with period {{T_p}}. The same two springs connected in **series** carry the same mass {{m}} with period {{T_s}}. What is the ratio {{T_s / T_p}}?",
        options: ["{{sqrt(2)}}", "{{1/2}}", "{{2}}", "{{4}}"],
        answerIndex: 2,
        hints: [
          "Find the effective spring constants: parallel gives {{k_p = 2k}} and series gives {{k_s = k/2}}.",
          "Substitute both into {{T = 2π sqrt(m/k_eff)}} and take the ratio {{T_s / T_p}}.",
        ],
        explanation:
          "Two identical springs in parallel have {{k_p = 2k}} whereas in series they have {{k_s = k/2}}, a ratio {{k_p / k_s = 4}}. Since {{T ∝ 1/sqrt(k_eff)}}, {{T_s / T_p = sqrt(k_p / k_s) = sqrt(4) = 2}}.",
      },
      {
        id: "c1-shm-waves-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Suggest",
        guideRef: "shm-foundations",
        strategy: "Applying T = 2π√(l/g) to pendulum clocks",
        question:
          "On a hot day, thermal expansion lengthens the metal rod of a simple-pendulum clock so the clock loses time (runs slowly). Which adjustment restores accurate timekeeping?",
        options: [
          "Increase the mass of the pendulum bob to increase the restoring force",
          "Raise the pendulum bob slightly up the rod to reduce the effective length",
          "Increase the swing amplitude so the bob moves faster through equilibrium",
          "Lower the pendulum bob slightly down the rod to increase the effective length",
        ],
        answerIndex: 1,
        hints: [
          "A clock that loses time has a period {{T}} that is slightly too long.",
          "Check {{T = 2π sqrt(l/g)}}: what must change to shorten {{T}}?",
        ],
        explanation:
          "Because {{T = 2π sqrt(l/g)}}, lengthening the rod increases {{T}} (making ticks occur less frequently so the clock runs slowly). Raising the bob slightly shortens the effective length {{l}}, reducing {{T}} back to its calibrated value. Neither bob mass nor small amplitude changes {{T}}.",
      },
      {
        id: "c1-shm-waves-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Two-step string wave calculation",
        question:
          "A string of length {{0.80}} m and mass {{4.0}} g is stretched under a tension of {{50}} N. Waves of frequency {{250}} Hz are sent along the string. What is their wavelength? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{F_T}} is the tension and {{μ}} is the mass per unit length.)",
        options: ["{{2.5}} m", "{{0.20}} m", "{{0.80}} m", "{{0.40}} m"],
        answerIndex: 3,
        hints: [
          "Convert mass to kg ({{4.0 * 10^(-3)}} kg) and compute {{μ = m/L}}.",
          "Find {{v = sqrt(F_T / μ)}}, then apply {{λ = v / f}}.",
        ],
        explanation:
          "Linear density {{μ = (4.0 * 10^(-3))/0.80 = 5.0 * 10^(-3)}} kg m⁻¹. Wave speed {{v = sqrt(50 / 0.0050) = sqrt(10000) = 100}} m s⁻¹. Finally, {{λ = v/f = 100 / 250 = 0.40}} m.",
      },
      {
        id: "c1-shm-waves-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Wave speed vs maximum particle SHM speed",
        question:
          "A sinusoidal transverse wave has amplitude {{A = 0.020}} m, wavelength {{λ = 0.80}} m, and wave speed {{v = 16}} m s⁻¹. What is the maximum transverse speed of a particle on the string?",
        options: [
          "{{16}} m s⁻¹",
          "{{0.40}} m s⁻¹",
          "{{2.5}} m s⁻¹",
          "{{5.0}} m s⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Find the wave frequency {{f = v / λ}} first.",
          "Each particle executes SHM with amplitude {{A}} and angular frequency {{ω = 2πf}}; compute {{v_max = ω A}}.",
        ],
        explanation:
          "Wave frequency is {{f = v/λ = 16 / 0.80 = 20}} Hz, so each oscillating particle has {{ω = 2πf = 40π}} rad s⁻¹. Its maximum SHM speed is {{v_max = ω A = 40π * 0.020 = 0.80π ≈ 2.5}} m s⁻¹—distinct from the {{16}} m s⁻¹ wave propagation speed!",
      },
      {
        id: "c1-shm-waves-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Simultaneous power and distance scaling",
        question:
          "Point source 1 of power {{P_1}} sits at distance {{d}} from a sensor, giving intensity {{I}}. Point source 2 of power {{P_2 = 9 P_1}} is placed at distance {{3d}} from the sensor. What intensity does source 2 produce on its own?",
        options: ["{{3I}}", "{{I}}", "{{I / 3}}", "{{9I}}"],
        answerIndex: 1,
        hints: [
          "Write {{I = P / (4π r^2)}} for both sources.",
          "Compare {{P_2 / r_2^2 = (9 P_1) / (3d)^2}} with {{P_1 / d^2}}.",
        ],
        explanation:
          "{{I_2 = (9 P_1) / (4π (3d)^2) = (9 P_1) / (9 * 4π d^2) = P_1 / (4π d^2) = I}}. The 9-fold increase in power cancels the {{3^2 = 9}}-fold geometric spreading.",
      },
      {
        id: "c1-shm-waves-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "em-spectrum-intensity",
        strategy: "Equal amplitude implies equal intensity",
        question:
          "Two isotropic point sources X and Y emit waves of identical frequency into the same non-absorbing medium. At a detector {{2.0}} m from X and {{6.0}} m from Y, the waves from X and Y arrive with **equal amplitude**. What is the power ratio {{P_Y / P_X}}?",
        options: ["{{9}}", "{{3}}", "{{81}}", "{{1/9}}"],
        answerIndex: 0,
        hints: [
          "If two identical-frequency waves in the same medium arrive with equal amplitude, how do their intensities compare?",
          "Set {{P_X / (4π r_X^2) = P_Y / (4π r_Y^2)}} and solve for {{P_Y / P_X}}.",
        ],
        explanation:
          "Equal amplitude (at the same frequency and medium) implies equal intensity at the detector ({{I_X = I_Y}}). Therefore {{P_Y / P_X = (r_Y / r_X)^2 = (6.0 / 2.0)^2 = 9}}. Choosing {{81}} squares the ratio twice.",
      },
      {
        id: "c1-shm-waves-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "shm-equations-hl",
        strategy: "Energy ratio E_k / E_p from displacement fraction",
        question:
          "A particle executes SHM with amplitude {{x_0}}. At displacement {{x = 0.80 x_0}}, what is the ratio of its kinetic energy to its potential energy, {{E_k / E_p}}?",
        options: ["{{1 / 4}}", "{{16 / 9}}", "{{9 / 16}}", "{{3 / 4}}"],
        answerIndex: 2,
        hints: [
          "Compute {{E_p / E_T = (x / x_0)^2 = (0.80)^2}} first.",
          "Find {{E_k / E_T = 1 - E_p / E_T}}, then divide {{E_k / E_p}}.",
        ],
        explanation:
          "At {{x = 0.80 x_0}}, potential energy is {{E_p = (0.80)^2 E_T = 0.64 E_T}}, leaving {{E_k = E_T - 0.64 E_T = 0.36 E_T}}. Hence {{E_k / E_p = 0.36 / 0.64 = 9 / 16}}. Choosing {{16 / 9}} inverts the ratio to {{E_p / E_k}}, while {{1 / 4}} mistakenly uses linear ratios without squaring {{x / x_0}}.",
      },
      {
        id: "c1-shm-waves-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "shm-equations-hl",
        strategy: "Phase-space v–x curve from v² = ω²(x₀² − x²)",
        question:
          "For an undamped oscillator executing SHM, what is the shape of the graph of velocity {{v}} plotted against displacement {{x}}?",
        options: [
          "An ellipse centred on the origin",
          "A straight line through the origin with negative gradient",
          "An inverted parabola passing through equilibrium",
          "A sinusoidal curve repeating every period",
        ],
        answerIndex: 0,
        hints: [
          "Square {{v = ±ω sqrt(x_0^2 - x^2)}} and rearrange with both {{x^2}} and {{v^2}} on the left-hand side.",
          "Recognise the standard equation {{(x / x_0)^2 + (v / (ω x_0))^2 = 1}}.",
        ],
        explanation:
          "Rearranging {{v^2 = ω^2 (x_0^2 - x^2)}} gives {{(x / x_0)^2 + (v / v_max)^2 = 1}}, which is a closed **ellipse** centred on the origin with intercepts {{±x_0}} and {{±v_max}}. Selecting a straight line with negative gradient confuses {{v}}–{{x}} with {{a}}–{{x}}, and selecting an inverted parabola confuses {{v}}–{{x}} with {{E_k}}–{{x}}.",
      },
      {
        id: "c1-shm-waves-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "shm-equations-hl",
        strategy: "Determining phase constant φ from initial conditions",
        question:
          "An SHM oscillator described by {{x(t) = x_0 sin(ωt + φ)}} (with {{0 <= φ < 2π}}) starts at {{t = 0}} at displacement {{x = -x_0}} momentarily at rest. What is the phase constant {{φ}}?",
        options: [
          "{{π / 2}} rad",
          "{{π}} rad",
          "{{0}} rad",
          "{{3π / 2}} rad",
        ],
        answerIndex: 3,
        hints: [
          "Substitute {{t = 0}} into {{x(0) = x_0 sin(φ) = -x_0}}.",
          "Find the unique angle {{φ}} in {{[0, 2π)}} where {{sin(φ) = -1}} and {{cos(φ) = 0}}.",
        ],
        explanation:
          "At {{t = 0}}, {{x(0) = x_0 sin(φ) = -x_0}} requires {{sin(φ) = -1}} (which automatically gives {{v(0) = ω x_0 cos(φ) = 0}}). Within {{0 <= φ < 2π}}, the unique solution is {{φ = 3π / 2}} rad. Selecting {{π / 2}} rad starts the oscillator at {{+x_0}}, whereas {{π}} rad starts it at equilibrium moving negatively.",
      },
      {
        id: "c1-shm-waves-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Maximum transverse particle acceleration a_max = ω²A",
        question:
          "A sinusoidal transverse wave of amplitude {{5.0}} mm and period {{0.020}} s travels along a stretched string. What is the maximum transverse acceleration magnitude of a particle on the string?",
        options: [
          "{{1.57}} m s⁻²",
          "{{493}} m s⁻²",
          "{{78.5}} m s⁻²",
          "{{12.5}} m s⁻²",
        ],
        answerIndex: 1,
        hints: [
          "Convert amplitude to metres ({{5.0 * 10^(-3)}} m) and find {{ω = 2π / T}}.",
          "Evaluate {{|a_max| = ω^2 A}} for a particle executing transverse SHM.",
        ],
        explanation:
          "Each string particle executes vertical SHM with {{ω = 2π / T = 2π / 0.020 = 100π}} rad s⁻¹ and {{A = 5.0 * 10^(-3)}} m. Thus {{|a_max| = ω^2 A = (100π)^2 (5.0 * 10^(-3)) = 50π^2 ≈ 493}} m s⁻². Obtaining {{1.57}} m s⁻² calculates maximum particle speed {{ω A}} instead of acceleration, while {{12.5}} m s⁻² uses {{f^2 A}} omitting {{(2π)^2}}.",
      },
      {
        id: "c1-shm-waves-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Combining I = P/(4πr²) with I ∝ A² for amplitude scaling",
        question:
          "Isotropic point source P radiates power {{P_0}} and produces wave amplitude {{A_0}} at distance {{r}} in a non-absorbing medium. Isotropic point source Q emits waves of the same frequency with power {{16 P_0}}. What is the wave amplitude produced by Q at distance {{2r}}?",
        options: ["{{2 A_0}}", "{{4 A_0}}", "{{8 A_0}}", "{{A_0}}"],
        answerIndex: 0,
        hints: [
          "First find the intensity ratio {{I_Q / I_P}} using {{I = P / (4π r^2)}}.",
          "Since {{I ∝ A^2}}, take the square root of the intensity ratio to get {{A_Q / A_0}}.",
        ],
        explanation:
          "Using {{I = P / (4π r^2)}}, source Q at distance {{2r}} gives intensity {{I_Q = (16 P_0) / (4π (2r)^2) = (16 / 4) I_P = 4 I_P}}. Because {{I ∝ A^2}}, the amplitude scales as {{sqrt(I_Q / I_P) = sqrt(4) = 2}}, yielding {{2 A_0}}. Selecting {{4 A_0}} confuses the intensity ratio with the amplitude ratio.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4 — Oscillators, Wave Motion & Spectra (SL, 20 MCQs: 5×0..3)
  // ===========================================================================
  {
    id: "c1-shm-waves-m4",
    title: "MCQ Set 4 — Oscillators, Wave Motion & Spectra (SL)",
    level: "SL",
    questions: [
      {
        id: "c1-shm-waves-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Converting period T to f and ω",
        question:
          "An oscillator has period {{0.25}} s. What are its frequency {{f}} and angular frequency {{ω}}?",
        options: [
          "{{f = 0.25}} Hz and {{ω = 1.57}} rad s⁻¹",
          "{{f = 4.0}} Hz and {{ω = 12.6}} rad s⁻¹",
          "{{f = 4.0}} Hz and {{ω = 25.1}} rad s⁻¹",
          "{{f = 4.0}} Hz and {{ω = 4.0}} rad s⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Use {{f = 1 / T}} and {{ω = 2πf}}.",
        ],
        explanation:
          "Frequency is {{f = 1 / T = 1 / 0.25 = 4.0}} Hz, and angular frequency is {{ω = 2πf = 8π ≈ 25.1}} rad s⁻¹. Selecting {{12.6}} rad s⁻¹ multiplies by {{π}} instead of {{2π}}, while {{4.0}} rad s⁻¹ equates {{ω}} directly to {{f}}.",
      },
      {
        id: "c1-shm-waves-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Rearranging mass–spring period formula for k",
        question:
          "A {{0.50}} kg trolley attached to an ideal horizontal spring oscillates in SHM with period {{π / 5}} s (approximately {{0.628}} s). What is the spring constant {{k}} of the spring?",
        options: [
          "{{50}} N m⁻¹",
          "{{5.0}} N m⁻¹",
          "{{25}} N m⁻¹",
          "{{200}} N m⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Square {{T = 2π sqrt(m / k)}} to isolate {{k = 4π^2 m / T^2}}.",
          "Notice that substituting {{T = π / 5}} cancels {{π^2}} cleanly!",
        ],
        explanation:
          "Squaring {{T = 2π sqrt(m / k)}} gives {{k = (4π^2 m) / T^2 = (4π^2 * 0.50) / (π^2 / 25) = 2.0 * 25 = 50}} N m⁻¹. Choosing {{5.0}} N m⁻¹ forgets to square the denominator {{1 / 10}} from {{T / (2π)}}, while {{25}} N m⁻¹ drops the factor of {{2}}.",
      },
      {
        id: "c1-shm-waves-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "shm-foundations",
        strategy: "Limits of the small-angle pendulum approximation",
        question:
          "A simple pendulum is pulled aside to a large angle of {{45°}} instead of a small angle of {{5°}} and released. Because {{sin(θ) < θ}} (in radians) at large angles, how does the true period at {{45°}} compare with {{2π sqrt(l/g)}}?",
        options: [
          "It is shorter because the gravitational force is stronger at larger angles",
          "It is identical because simple pendulums are strictly isochronous at all angles",
          "It is shorter because the bob accelerates faster over the steeper arc",
          "It is longer because the restoring force is weaker than a linear restoring force",
        ],
        answerIndex: 3,
        hints: [
          "Compare the actual restoring acceleration {{-g sin(θ)}} with the ideal SHM restoring acceleration {{-g θ}}.",
          "Does a weaker restoring acceleration make the bob return to equilibrium faster or slower?",
        ],
        explanation:
          "The true tangential restoring acceleration is {{-g sin(θ)}}. At large angles {{sin(θ) < θ}}, so the restoring pull is weaker than the linear law required for SHM; consequently the bob returns more sluggishly and the true period is **longer** than {{2π sqrt(l/g)}}. Claiming it stays identical misapplies the small-angle approximation beyond {{θ <= 10°}}.",
      },
      {
        id: "c1-shm-waves-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "shm-foundations",
        strategy: "Simultaneous mass and stiffness scaling in T = 2π√(m/k)",
        question:
          "A mass–spring oscillator has period {{T}}. If the mass is halved to {{m / 2}} and the spring is replaced with one of double the spring constant ({{2k}}), what is the new oscillation period?",
        options: ["{{T / 4}}", "{{T / 2}}", "{{T}}", "{{2T}}"],
        answerIndex: 1,
        hints: [
          "Substitute {{m -> m/2}} and {{k -> 2k}} into {{T = 2π sqrt(m / k)}}.",
          "Evaluate the combined factor inside the square root carefully: {{(1/2) / 2 = 1/4}}.",
        ],
        explanation:
          "Substituting {{m/2}} and {{2k}} gives {{T' = 2π sqrt((m/2) / (2k)) = 2π sqrt(m / (4k)) = T / 2}}. Choosing {{T}} mistakenly assumes halving {{m}} and doubling {{k}} cancel out, while {{T / 4}} forgets to take the square root.",
      },
      {
        id: "c1-shm-waves-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "shm-foundations",
        strategy: "Effect of amplitude on the a–x graph",
        question:
          "The amplitude of a horizontal mass–spring SHM oscillator is doubled while keeping the same mass and spring. How does its acceleration–displacement ({{a}}–{{x}}) graph change?",
        options: [
          "Its gradient stays unchanged, while the line extends to twice the maximum displacement and acceleration",
          "Its gradient doubles in magnitude, while the maximum displacement stays unchanged",
          "Its gradient halves in magnitude, while the line extends to twice the maximum displacement",
          "The straight line curves into a parabola passing through the origin",
        ],
        answerIndex: 0,
        hints: [
          "What determines the gradient {{-ω^2}} of an {{a}}–{{x}} graph for a mass–spring system?",
          "With {{m}} and {{k}} fixed, {{ω^2 = k/m}} does not change — what happens to the endpoints {{x = ±x_0}}?",
        ],
        explanation:
          "For a fixed mass and spring, {{ω^2 = k/m}} is independent of amplitude, so the gradient {{-ω^2}} of the straight {{a}}–{{x}} line stays strictly unchanged. Doubling {{x_0}} simply extends the same line outward to {{±2x_0}} and {{∓2ω^2 x_0}}. Expecting the gradient to double confuses amplitude with stiffness or angular frequency.",
      },
      {
        id: "c1-shm-waves-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "shm-foundations",
        strategy: "Kinematics and energy at the negative turning point",
        question:
          "A mass oscillating horizontally in SHM momentarily reaches its maximum negative displacement at {{x = -x_0}}. Which row correctly describes its speed, acceleration direction, and elastic potential energy at that instant?",
        options: [
          "Speed: maximum; acceleration: in the positive x-direction; potential energy: zero",
          "Speed: zero; acceleration: in the negative x-direction; potential energy: maximum",
          "Speed: zero; acceleration: in the positive x-direction; potential energy: maximum",
          "Speed: zero; acceleration: zero; potential energy: maximum",
        ],
        answerIndex: 2,
        hints: [
          "At any turning point, the mass momentarily reverses direction ({{v = 0}}) and the restoring force points back towards {{x = 0}}.",
        ],
        explanation:
          "At {{x = -x_0}}, the block stops instantaneously ({{v = 0}}) with maximum elastic potential energy. By {{a = -ω^2 x = -ω^2 (-x_0) = +ω^2 x_0}}, acceleration is maximum and directed in the **positive** x-direction (back towards equilibrium). Choosing zero acceleration at a turning point is a common misconception that confuses velocity with acceleration.",
      },
      {
        id: "c1-shm-waves-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Restoring force F = −mω²x",
        question:
          "A {{0.20}} kg mass executes SHM with angular frequency {{ω = 10}} rad s⁻¹. What is the magnitude of the net restoring force acting on the mass when its displacement is {{x = -0.040}} m?",
        options: ["{{0.080}} N", "{{0.80}} N", "{{4.0}} N", "{{20}} N"],
        answerIndex: 1,
        hints: [
          "First find the acceleration magnitude from {{|a| = ω^2 |x|}}.",
          "Apply Newton's second law {{|F| = m |a| = m ω^2 |x|}}.",
        ],
        explanation:
          "The acceleration magnitude is {{|a| = ω^2 |x| = 10^2 * 0.040 = 4.0}} m s⁻², so the net restoring force magnitude is {{|F| = m |a| = 0.20 * 4.0 = 0.80}} N. Selecting {{4.0}} N forgets to multiply by the mass {{0.20}} kg, while {{0.080}} N forgets to square {{ω}}.",
      },
      {
        id: "c1-shm-waves-m4-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "wave-model-graphs",
        strategy: "Energy transfer without net matter transfer",
        question:
          "A progressive transverse wave travels continuously from left to right along a long rope. Which statement accurately describes what is transported from left to right?",
        options: [
          "Both rope particles and wave energy travel permanently from left to right",
          "Rope particles travel from left to right while energy stays localised",
          "Neither rope particles nor energy move from left to right",
          "Wave energy and momentum travel from left to right without net transfer of rope matter",
        ],
        answerIndex: 3,
        hints: [
          "Consider what a small ribbon tied to the middle of the rope actually does as the wave passes.",
        ],
        explanation:
          "A progressive wave transfers **energy and momentum** in the propagation direction without any net transport of matter; individual rope particles oscillate vertically about fixed equilibrium positions. Thinking the rope itself travels horizontally confuses the moving wave profile with particle motion.",
      },
      {
        id: "c1-shm-waves-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Compression-to-rarefaction distance equals λ/2",
        question:
          "In a longitudinal ultrasound wave travelling through water at {{1500}} m s⁻¹, the distance from a compression to the adjacent rarefaction is {{0.25}} mm. What is the frequency of the ultrasound wave?",
        options: [
          "{{6.0}} MHz",
          "{{1.5}} MHz",
          "{{3.0}} MHz",
          "{{0.75}} MHz",
        ],
        answerIndex: 2,
        hints: [
          "What fraction of one wavelength separates a compression from the very next rarefaction?",
          "Convert {{λ}} to metres and calculate {{f = v / λ}}.",
        ],
        explanation:
          "The spacing between a compression and the adjacent rarefaction is half a wavelength ({{λ / 2 = 0.25}} mm), so {{λ = 0.50}} mm = {{5.0 * 10^(-4)}} m. Thus {{f = v / λ = 1500 / (5.0 * 10^(-4)) = 3.0 * 10^6}} Hz = {{3.0}} MHz. Obtaining {{6.0}} MHz mistakes the compression-to-rarefaction distance for a full wavelength.",
      },
      {
        id: "c1-shm-waves-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "wave-model-graphs",
        strategy: "Locating a rarefaction on a longitudinal y–x graph",
        question:
          "A longitudinal wave travels in the positive x-direction, with rightward particle displacement plotted as positive. On a displacement–distance graph, where is the centre of a **rarefaction** located?",
        options: [
          "At zero displacement where the graph has a positive gradient",
          "At zero displacement where the graph has a negative gradient",
          "At a negative displacement trough where the gradient is zero",
          "At a positive displacement crest where the gradient is zero",
        ],
        answerIndex: 0,
        hints: [
          "At a rarefaction, particles on the left are shifted left ({{y < 0}}) and particles on the right are shifted right ({{y > 0}}).",
          "Trace how {{y}} changes from left to right across that zero crossing to find the sign of the gradient.",
        ],
        explanation:
          "At a zero crossing with a **positive gradient**, particles just to the left have negative displacement (shifted left) and particles just to the right have positive displacement (shifted right), pulling molecules apart to create minimum density—a rarefaction. A negative-gradient zero crossing corresponds to a compression, while crests and troughs have normal equilibrium spacing.",
      },
      {
        id: "c1-shm-waves-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "wave-model-graphs",
        strategy: "Gradient of a displacement–time graph",
        question:
          "A student plots a displacement–time ({{y}}–{{t}}) graph for a single particle oscillating in a travelling transverse wave. What physical quantity is represented by the gradient of this graph at any instant?",
        options: [
          "The constant propagation speed of the wave profile",
          "The instantaneous transverse velocity of that particle",
          "The instantaneous acceleration of that particle",
          "The wavelength divided by the oscillation amplitude",
        ],
        answerIndex: 1,
        hints: [
          "Check the units of the gradient: vertical axis is particle displacement {{y}} (m) and horizontal axis is time {{t}} (s).",
          "Remember this graph tracks one single particle, NOT the horizontal advance of the wave.",
        ],
        explanation:
          "The gradient {{dy / dt}} of a single particle's displacement–time graph is that particle's **instantaneous transverse velocity** {{v_y}}. Choosing the constant propagation speed of the wave profile is a widespread confusion between oscillating particle velocity ({{dy/dt}}) and wave speed ({{v = fλ}}).",
      },
      {
        id: "c1-shm-waves-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Finding string mass from v = √(F_T / μ)",
        question:
          "Transverse waves travel at {{80}} m s⁻¹ along a {{2.0}} m guitar string held under a tension of {{64}} N. What is the total mass of the {{2.0}} m string? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{F_T}} is the tension and {{μ}} is the mass per unit length.)",
        options: ["{{5.0}} g", "{{10}} g", "{{40}} g", "{{20}} g"],
        answerIndex: 3,
        hints: [
          "Rearrange {{v = sqrt(F_T / μ)}} to find linear mass density {{μ = F_T / v^2}}.",
          "Multiply {{μ}} by the full string length {{L = 2.0}} m and convert kg to grams.",
        ],
        explanation:
          "From {{v^2 = F_T / μ}}, the linear mass density is {{μ = 64 / 80^2 = 64 / 6400 = 0.010}} kg m⁻¹. Multiplying by length {{L = 2.0}} m gives total mass {{m = μ L = 0.020}} kg = {{20}} g. Selecting {{10}} g stops at the mass per metre ({{0.010}} kg m⁻¹) without multiplying by {{2.0}} m.",
      },
      {
        id: "c1-shm-waves-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "wave-model-graphs",
        strategy: "Quadratic tension scaling F_T ∝ v²",
        question:
          "A musician wishes to triple the speed of transverse waves along a fixed string without changing the string itself. By what factor must the string's tension {{F_T}} be multiplied? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{μ}} is the mass per unit length.)",
        options: ["{{9}}", "{{3}}", "{{6}}", "{{sqrt(3)}}"],
        answerIndex: 0,
        hints: [
          "Write {{v = sqrt(F_T / μ)}} and square both sides with {{μ}} constant.",
          "Since {{F_T ∝ v^2}}, square the speed factor of {{3}}.",
        ],
        explanation:
          "With fixed linear mass density {{μ}}, {{v = sqrt(F_T / μ)}} implies {{F_T = μ v^2 ∝ v^2}}. Tripling the wave speed therefore requires multiplying tension by {{3^2 = 9}}. Selecting {{3}} forgets the square root in the string speed equation.",
      },
      {
        id: "c1-shm-waves-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Particle path length vs wave travel distance",
        question:
          "A sinusoidal transverse wave of frequency {{5.0}} Hz, wavelength {{0.40}} m, and amplitude {{0.030}} m travels along a rope for {{2.0}} s. What total distance does a single particle of the rope travel during those {{2.0}} s?",
        options: ["{{0.30}} m", "{{0.60}} m", "{{1.2}} m", "{{4.0}} m"],
        answerIndex: 2,
        hints: [
          "Find how many complete oscillations occur in {{2.0}} s: {{N = f t}}.",
          "In each full oscillation, one particle moves vertically through {{4A}} (not {{λ}}!).",
        ],
        explanation:
          "In {{2.0}} s, the particle completes {{N = f t = 5.0 * 2.0 = 10}} cycles, travelling {{4A = 4 * 0.030 = 0.12}} m per cycle, for a total vertical distance of {{10 * 0.12 = 1.2}} m. Selecting {{4.0}} m computes the horizontal distance travelled by the wave crest ({{v t = f λ t}}), while {{0.60}} m uses {{2A}} per cycle instead of {{4A}}.",
      },
      {
        id: "c1-shm-waves-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "em-spectrum-intensity",
        strategy: "Visible spectrum wavelength limits (400–700 nm)",
        question:
          "Which statement accurately describes the visible region of the electromagnetic spectrum in vacuum?",
        options: [
          "Violet light has a wavelength near 700 nm and a lower frequency than red light",
          "Red light has a wavelength near 400 nm and a higher frequency than violet light",
          "Visible light spans 400 μm to 700 μm and travels slower than X-rays in vacuum",
          "Red light has a wavelength near 700 nm and a lower frequency than violet light",
        ],
        answerIndex: 3,
        hints: [
          "Recall the visible limits: 400 nm (violet, next to ultraviolet) to 700 nm (red, next to infrared).",
        ],
        explanation:
          "Visible light spans approximately **400 nm (violet)** to **700 nm (red)**. Because {{f = c / λ}}, red light's longer wavelength ({{700}} nm) corresponds to a **lower** frequency than violet light ({{400}} nm). Swapping red and violet or using micrometres instead of nanometres are common memory slips.",
      },
      {
        id: "c1-shm-waves-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "em-spectrum-intensity",
        strategy: "Classifying an EM band from frequency",
        question:
          "An electromagnetic wave has a frequency of {{1.0 * 10^15}} Hz in vacuum. To which region of the electromagnetic spectrum does it belong?",
        options: ["Infrared", "Ultraviolet", "Visible light", "X-rays"],
        answerIndex: 1,
        hints: [
          "Compute its vacuum wavelength {{λ = c / f}} with {{c = 3.00 * 10^8}} m s⁻¹.",
          "Compare {{λ}} with the visible boundary at {{400}} nm ({{7.5 * 10^14}} Hz).",
        ],
        explanation:
          "The vacuum wavelength is {{λ = (3.00 * 10^8) / (1.0 * 10^15) = 3.0 * 10^(-7)}} m = {{300}} nm, which lies between {{10^(-8)}} m and {{4 * 10^(-7)}} m—the **ultraviolet** region (just higher in frequency than the {{7.5 * 10^14}} Hz violet edge of visible light). Choosing visible light forgets that visible frequencies end around {{7.5 * 10^14}} Hz.",
      },
      {
        id: "c1-shm-waves-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Inverting I ∝ A² to find amplitude ratio",
        question:
          "Two sound waves of the same frequency travel through the same air. Wave Q has {{16}} times the intensity of Wave P. How does the amplitude of Wave Q compare with the amplitude of Wave P?",
        options: [
          "{{2}} times as large",
          "{{8}} times as large",
          "{{4}} times as large",
          "{{16}} times as large",
        ],
        answerIndex: 2,
        hints: [
          "Recall {{I ∝ A^2}} for waves of identical frequency in the same medium.",
          "Take the square root of the intensity ratio: {{A_Q / A_P = sqrt(I_Q / I_P)}}.",
        ],
        explanation:
          "Since {{I ∝ A^2}}, the amplitude ratio is {{A_Q / A_P = sqrt(I_Q / I_P) = sqrt(16) = 4}}. Choosing {{16}} times as large assumes intensity is linearly proportional to amplitude, while {{8}} divides {{16}} by {{2}} instead of taking the square root.",
      },
      {
        id: "c1-shm-waves-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Energy from intensity via P = IA and E = Pt",
        question:
          "Direct sunlight arrives perpendicular to a flat solar panel of area {{1.5}} m² with an intensity of {{1000}} W m⁻². How much radiant energy strikes the panel in {{60}} s?",
        options: ["{{90}} kJ", "{{40}} kJ", "{{1.5}} kJ", "{{60}} kJ"],
        answerIndex: 0,
        hints: [
          "Find the incident power first using {{P = I A}}.",
          "Multiply power (in watts) by time ({{60}} s) to get energy in joules, then convert to kJ.",
        ],
        explanation:
          "Incident power is {{P = I A = 1000 * 1.5 = 1500}} W, so the radiant energy arriving in {{60}} s is {{E = P t = 1500 * 60 = 90000}} J = {{90}} kJ. Choosing {{1.5}} kJ stops at power ({{1.5}} kW) without multiplying by time, while {{40}} kJ divides by area instead of multiplying.",
      },
      {
        id: "c1-shm-waves-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "em-spectrum-intensity",
        strategy: "Breakdown of inverse-square law in absorbing media",
        question:
          "A student measures the intensity of sound from a small speaker in dense fog at distances {{r}}, {{2r}}, and {{3r}}, and finds that the intensity drops significantly **faster** than {{1/r^2}}. What best explains this result?",
        options: [
          "The sound frequency decreases with distance through the fog",
          "The speaker behaves like a narrow collimated beam rather than spreading out",
          "The speed of sound increases rapidly as the wave moves away from the speaker",
          "The fog absorbs and scatters wave energy in addition to geometric spherical spreading",
        ],
        answerIndex: 3,
        hints: [
          "Review the two physical assumptions behind {{I = P / (4π r^2)}}: isotropic spreading AND a non-absorbing medium.",
          "Would collimation make intensity fall faster or slower than {{1/r^2}}?",
        ],
        explanation:
          "The inverse-square law {{I = P / (4π r^2)}} assumes zero energy loss in the medium. Dense fog absorbs and scatters acoustic energy exponentially on top of geometric {{1/r^2}} spreading, causing intensity to fall faster than {{1/r^2}}. By contrast, a collimated beam would make intensity fall **slower** than {{1/r^2}}.",
      },
      {
        id: "c1-shm-waves-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Intensity (1/r²) and amplitude (1/r) when moving closer",
        question:
          "A microphone placed {{8.0}} m from an isotropic point loudspeaker records a sound wave of intensity {{I_0}} and amplitude {{A_0}} in open air (negligible absorption). The microphone is moved straight towards the speaker to a distance of {{2.0}} m. What are the new wave intensity and new amplitude?",
        options: [
          "Intensity {{4 I_0}} and amplitude {{2 A_0}}",
          "Intensity {{16 I_0}} and amplitude {{4 A_0}}",
          "Intensity {{16 I_0}} and amplitude {{16 A_0}}",
          "Intensity {{4 I_0}} and amplitude {{4 A_0}}",
        ],
        answerIndex: 1,
        hints: [
          "The distance decreases by a factor of {{8.0 / 2.0 = 4}}.",
          "Apply {{I ∝ 1/r^2}} for intensity and {{A ∝ 1/r}} for amplitude.",
        ],
        explanation:
          "Reducing distance by a factor of {{4}} increases intensity by {{4^2 = 16}} (giving {{16 I_0}}) and increases amplitude by {{sqrt(16) = 4}} (giving {{4 A_0}}, since {{A ∝ 1/r}}). Selecting {{16 A_0}} mistakenly assumes amplitude obeys an inverse-square law, while {{4 I_0}} forgets to square the distance factor.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5 — Analytical SHM, Phase & Wave Analysis (HL, 20 MCQs: 5×0..3)
  // ===========================================================================
  {
    id: "c1-shm-waves-m5",
    title: "MCQ Set 5 — Analytical SHM, Phase & Wave Analysis (HL)",
    level: "HL",
    questions: [
      {
        id: "c1-shm-waves-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Differentiating x(t) and evaluating in radians",
        question:
          "The displacement of a particle in SHM is given by {{x(t) = 0.080 sin(5.0 t)}}, where {{x}} is in metres and {{t}} is in seconds. What is its velocity at {{t = π / 15}} s?",
        options: [
          "{{+0.35}} m s⁻¹",
          "{{+0.20}} m s⁻¹",
          "{{-0.20}} m s⁻¹",
          "{{+0.40}} m s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Differentiate {{x(t) = x_0 sin(ωt)}} to obtain {{v(t) = ω x_0 cos(ωt)}}.",
          "Substitute {{ωt = 5.0 * (π / 15) = π / 3}} rad and evaluate {{cos(π / 3) = 1/2}}.",
        ],
        explanation:
          "Differentiating gives {{v(t) = (5.0)(0.080) cos(5.0 t) = 0.40 cos(5.0 t)}} m s⁻¹. At {{t = π / 15}} s, {{5.0 t = π / 3}} rad, so {{v = 0.40 cos(π / 3) = 0.40 * 0.50 = +0.20}} m s⁻¹. Getting {{+0.35}} m s⁻¹ evaluates {{0.40 sin(π / 3)}} instead of {{cos(π / 3)}}, while {{-0.20}} m s⁻¹ flips the derivative sign.",
      },
      {
        id: "c1-shm-waves-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "shm-equations-hl",
        strategy: "Phase lead between acceleration and velocity",
        question:
          "In Simple Harmonic Motion, how is the phase of acceleration {{a}} related to the phase of velocity {{v}}?",
        options: [
          "Acceleration and velocity are always in phase (phase difference 0)",
          "Acceleration is in antiphase with velocity (phase difference π rad)",
          "Acceleration lags velocity by a quarter cycle (phase difference π/2 rad)",
          "Acceleration leads velocity by a quarter cycle (phase difference π/2 rad)",
        ],
        answerIndex: 3,
        hints: [
          "Compare {{v(t) = ω x_0 cos(ωt)}} with {{a(t) = -ω^2 x_0 sin(ωt)}}.",
          "Use the identity {{-sin(θ) = cos(θ + π/2)}} to check whether {{a}} peaks before or after {{v}}.",
        ],
        explanation:
          "Since {{v(t) = ω x_0 cos(ωt)}} and {{a(t) = -ω^2 x_0 sin(ωt) = ω^2 x_0 cos(ωt + π/2)}}, acceleration reaches its positive maximum a quarter cycle ({{T/4}}) **before** velocity does—so acceleration **leads** velocity by {{π/2}} rad. It is displacement, not velocity, that is in antiphase ({{π}} rad) with acceleration.",
      },
      {
        id: "c1-shm-waves-m5-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Non-uniform SHM timing across equilibrium",
        question:
          "A particle executes SHM with period {{T}} and amplitude {{x_0}}. What is the shortest time taken to travel directly from {{x = -x_0 / 2}} through equilibrium to {{x = +x_0 / 2}}?",
        options: ["{{T / 6}}", "{{T / 4}}", "{{T / 12}}", "{{T / 3}}"],
        answerIndex: 0,
        hints: [
          "Use {{x(t) = x_0 sin(2πt / T)}} to find the time taken from {{x = 0}} to {{x = +x_0 / 2}}.",
          "Double that time by symmetry to cover the path from {{-x_0 / 2}} to {{+x_0 / 2}}.",
        ],
        explanation:
          "From {{x(t) = x_0 sin(2πt / T)}}, reaching {{+x_0 / 2}} from equilibrium requires {{sin(2πt / T) = 1/2}}, so {{2πt / T = π / 6}} and {{t = T / 12}}. By symmetry, crossing from {{-x_0 / 2}} to {{+x_0 / 2}} takes {{2 * (T / 12) = T / 6}}. Selecting {{T / 4}} assumes constant speed across half the peak-to-peak span, overlooking that the particle moves fastest near equilibrium.",
      },
      {
        id: "c1-shm-waves-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Rearranging E_T = ½mω²x₀² for amplitude",
        question:
          "A {{0.25}} kg mass executes SHM with angular frequency {{ω = 8.0}} rad s⁻¹ and total mechanical energy {{E_T = 0.32}} J. What is the amplitude {{x_0}} of its oscillation?",
        options: ["{{0.040}} m", "{{0.10}} m", "{{0.20}} m", "{{0.40}} m"],
        answerIndex: 2,
        hints: [
          "Rearrange {{E_T = 1/2 m ω^2 x_0^2}} to isolate {{x_0^2}}.",
          "Evaluate {{x_0^2 = 0.32 / (0.5 * 0.25 * 8.0^2)}} and take the square root.",
        ],
        explanation:
          "Substituting into {{E_T = 1/2 m ω^2 x_0^2}} gives {{0.32 = 0.5 * 0.25 * 64 * x_0^2 = 8.0 x_0^2}}, so {{x_0^2 = 0.040}} m² and {{x_0 = 0.20}} m. Selecting {{0.040}} m forgets to take the square root of {{x_0^2}}, while {{0.40}} m is double the correct amplitude.",
      },
      {
        id: "c1-shm-waves-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Solving v/v_max = √(1 − (x/x₀)²) for |x|",
        question:
          "An oscillator executing SHM has amplitude {{x_0}} and maximum speed {{v_max}}. At what displacement magnitude {{|x|}} is its speed equal to half its maximum speed ({{|v| = v_max / 2}})?",
        options: [
          "{{0.500 x_0}}",
          "{{0.707 x_0}}",
          "{{0.750 x_0}}",
          "{{0.866 x_0}}",
        ],
        answerIndex: 3,
        hints: [
          "Divide {{|v| = ω sqrt(x_0^2 - x^2)}} by {{v_max = ω x_0}} to get {{|v| / v_max = sqrt(1 - (x / x_0)^2)}}.",
          "Square both sides for {{|v| / v_max = 1/2}} and solve for {{|x| / x_0}}.",
        ],
        explanation:
          "Setting {{sqrt(1 - (x / x_0)^2) = 1/2}} gives {{1 - (x / x_0)^2 = 1/4}}, so {{(x / x_0)^2 = 3/4}} and {{|x| = (sqrt(3) / 2) x_0 ≈ 0.866 x_0}}. Choosing {{0.500 x_0}} assumes speed drops linearly with displacement, while {{0.750 x_0}} forgets to take the square root of {{3/4}}.",
      },
      {
        id: "c1-shm-waves-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Time delay from phase difference Δφ = 2π(Δt/T)",
        question:
          "Two oscillators X and Y both execute SHM at frequency {{f = 2.5}} Hz with a phase difference of {{3π / 4}} rad. What is the shortest time delay {{Δt}} between X reaching its positive peak and Y reaching its positive peak?",
        options: ["{{0.30}} s", "{{0.15}} s", "{{0.075}} s", "{{0.20}} s"],
        answerIndex: 1,
        hints: [
          "Find the oscillation period {{T = 1 / f}} first.",
          "Rearrange {{Δφ = 2π (Δt / T)}} to solve for {{Δt = (Δφ / (2π)) T}}.",
        ],
        explanation:
          "The period is {{T = 1 / 2.5 = 0.40}} s. From {{Δφ = 2π (Δt / T)}}, the shortest time delay is {{Δt = ((3π/4) / (2π)) * 0.40 = (3 / 8) * 0.40 = 0.15}} s. Choosing {{0.30}} s divides {{Δφ}} by {{π}} instead of {{2π}}.",
      },
      {
        id: "c1-shm-waves-m5-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "shm-equations-hl",
        strategy: "Mass dependence of v_max and E_T on a fixed spring",
        question:
          "A block of mass {{m}} oscillates in SHM on an ideal spring of constant {{k}} with amplitude {{x_0}} and total energy {{E_0}}. The block is replaced with a block of mass {{4m}} on the **same** spring and released with the **same** amplitude {{x_0}}. What are the new maximum speed and new total energy?",
        options: [
          "Maximum speed halves; total energy stays equal to {{E_0}}",
          "Maximum speed stays unchanged; total energy becomes {{4 E_0}}",
          "Maximum speed halves; total energy becomes {{2 E_0}}",
          "Maximum speed doubles; total energy stays equal to {{E_0}}",
        ],
        answerIndex: 0,
        hints: [
          "At maximum extension {{x_0}}, all energy is elastic potential energy stored in the spring: {{E_T = 1/2 k x_0^2}}.",
          "How does {{ω = sqrt(k / m)}} change when {{m -> 4m}}, and how does that affect {{v_max = ω x_0}}?",
        ],
        explanation:
          "Because {{ω^2 = k / m}}, the total mechanical energy {{E_T = 1/2 m ω^2 x_0^2 = 1/2 k x_0^2}} depends only on spring stiffness and amplitude, so it stays unchanged at {{E_0}}. Meanwhile {{ω = sqrt(k / m)}} halves when mass quadruples, so {{v_max = ω x_0}} halves. Predicting {{4 E_0}} treats {{ω}} as fixed when changing {{m}} on the same spring.",
      },
      {
        id: "c1-shm-waves-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Kinetic energy at a specified fraction of period T",
        question:
          "An undamped SHM oscillator of total energy {{1.20}} J starts from rest at {{x = +x_0}} at {{t = 0}} with period {{T}}. What is its **kinetic energy** at time {{t = T / 6}}?",
        options: ["{{0.30}} J", "{{0.60}} J", "{{0.90}} J", "{{1.04}} J"],
        answerIndex: 2,
        hints: [
          "With {{x(t) = x_0 cos(2πt / T)}}, evaluate {{x / x_0}} at {{t = T / 6}} (phase angle {{π / 3}} rad).",
          "Compute {{E_p = (x / x_0)^2 E_T}} and subtract from {{E_T}} to get {{E_k}}.",
        ],
        explanation:
          "At {{t = T / 6}}, {{x = x_0 cos(π / 3) = x_0 / 2}}, so {{E_p = (1/2)^2 E_T = 0.25 * 1.20 = 0.30}} J. Conservation of energy gives {{E_k = 1.20 - 0.30 = 0.90}} J (equivalently {{E_T sin^2(π/3) = 0.75 * 1.20 = 0.90}} J). Choosing {{0.30}} J finds potential energy instead of kinetic energy, while {{1.04}} J evaluates {{1.20 sin(π/3)}} without squaring.",
      },
      {
        id: "c1-shm-waves-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Comparing surface gravity via g ∝ 1/T²",
        question:
          "A simple pendulum has period {{1.80}} s on Planet X and period {{1.20}} s on Planet Y without changing its length. What is the ratio of gravitational field strengths {{g_Y / g_X}}?",
        options: ["{{2.25}}", "{{1.50}}", "{{0.444}}", "{{0.667}}"],
        answerIndex: 0,
        hints: [
          "Rearrange {{T = 2π sqrt(l / g)}} to show how {{g}} scales with {{T}} for fixed {{l}}.",
          "Because {{g ∝ 1 / T^2}}, compute {{(T_X / T_Y)^2}}.",
        ],
        explanation:
          "From {{T = 2π sqrt(l / g)}}, constant length implies {{g = 4π^2 l / T^2 ∝ 1 / T^2}}. Thus {{g_Y / g_X = (T_X / T_Y)^2 = (1.80 / 1.20)^2 = (1.50)^2 = 2.25}}. Selecting {{1.50}} forgets to square the period ratio, while {{0.444}} inverts it to {{g_X / g_Y}}.",
      },
      {
        id: "c1-shm-waves-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Extracting x₀ and T from a–x graph endpoints",
        question:
          "The acceleration–displacement graph of a particle executing SHM is a straight line joining {{(-0.050 m, +7.2 m s^(-2))}} and {{(+0.050 m, -7.2 m s^(-2))}}. What are the amplitude and period of the motion?",
        options: [
          "Amplitude {{0.100}} m and period {{0.524}} s",
          "Amplitude {{0.050}} m and period {{0.044}} s",
          "Amplitude {{0.100}} m and period {{1.05}} s",
          "Amplitude {{0.050}} m and period {{0.524}} s",
        ],
        answerIndex: 3,
        hints: [
          "Read amplitude {{x_0}} directly as the maximum positive displacement coordinate on the {{x}}-axis.",
          "Find {{ω^2 = -a / x = 7.2 / 0.050}}, take the square root for {{ω}}, then compute {{T = 2π / ω}}.",
        ],
        explanation:
          "The endpoints at {{x = ±0.050}} m give amplitude {{x_0 = 0.050}} m. The gradient magnitude is {{ω^2 = 7.2 / 0.050 = 144}} s⁻², so {{ω = 12}} rad s⁻¹ and {{T = 2π / 12 ≈ 0.524}} s. Choosing {{0.100}} m confuses peak-to-peak span with amplitude, while {{0.044}} s uses {{ω = 144}} without taking the square root.",
      },
      {
        id: "c1-shm-waves-m5-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "shm-foundations",
        strategy: "Effective stiffness of unequal parallel springs",
        question:
          "A block of mass {{m}} hangs from a single spring of constant {{k}} and oscillates with period {{T_0}}. The block is instead suspended from two parallel springs of constants {{k}} and {{3k}} side by side. What is its new period?",
        options: [
          "{{T_0 / 4}}",
          "{{2 T_0}}",
          "{{T_0 / 2}}",
          "{{T_0 / sqrt(3)}}",
        ],
        answerIndex: 2,
        hints: [
          "For springs in parallel, both stretch by the same {{x}} so their restoring forces add: {{k_eff = k_1 + k_2}}.",
          "Substitute {{k_eff = 4k}} into {{T = 2π sqrt(m / k_eff)}}.",
        ],
        explanation:
          "In parallel, the effective spring constant is {{k_eff = k + 3k = 4k}}. Since {{T = 2π sqrt(m / k_eff) ∝ 1 / sqrt(k_eff)}}, quadrupling stiffness divides the period by {{sqrt(4) = 2}}, giving {{T_0 / 2}}. Selecting {{T_0 / 4}} omits the square root, while {{2 T_0}} puts {{k_eff}} in the numerator.",
      },
      {
        id: "c1-shm-waves-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "shm-foundations",
        strategy: "Testing real systems against a = −ω²x",
        question:
          "Which of the following oscillating systems satisfies the defining condition for Simple Harmonic Motion (assuming negligible friction and air resistance)?",
        options: [
          "A rubber ball bouncing elastically to a fixed height on a flat table",
          "A glider oscillating horizontally on an ideal Hookean spring",
          "A simple pendulum swinging repeatedly through an amplitude of 60°",
          "A bead sliding back and forth between two flat vertical walls with elastic collisions",
        ],
        answerIndex: 1,
        hints: [
          "SHM strictly requires {{a = -ω^2 x}} throughout the entire cycle, not merely periodic repetition.",
          "Check each system's restoring acceleration as a function of displacement {{x}}.",
        ],
        explanation:
          "Only the glider on an ideal Hookean spring obeys {{F = -kx}}, giving {{a = -(k/m)x}} everywhere. A bouncing ball has constant acceleration {{-g}} in flight, a bead between flat walls has zero acceleration between sudden bounces, and a {{60°}} pendulum violates the small-angle linearisation {{sin(θ) ≈ θ}}.",
      },
      {
        id: "c1-shm-waves-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "wave-model-graphs",
        strategy: "Scaling maximum particle SHM speed v_max = 2πfA",
        question:
          "A sinusoidal transverse wave travels along a string with particle amplitude {{A}} and frequency {{f}}. If the wave's frequency is doubled to {{2f}} while its amplitude is reduced to {{A / 2}}, how does the maximum transverse speed {{v_max}} of a string particle change?",
        options: [
          "It doubles to {{2 v_max}}",
          "It halves to {{v_max / 2}}",
          "It quadruples to {{4 v_max}}",
          "It stays unchanged at {{v_max}}",
        ],
        answerIndex: 3,
        hints: [
          "Write the maximum SHM speed of an oscillating string particle in terms of {{f}} and {{A}}.",
          "Substitute {{f -> 2f}} and {{A -> A / 2}} into {{v_max = 2π f A}}.",
        ],
        explanation:
          "Each string particle oscillates in SHM with maximum transverse speed {{v_max = ω A = 2π f A}}. Doubling {{f}} and halving {{A}} gives {{v'_max = 2π (2f)(A / 2) = 2π f A = v_max}}, leaving maximum particle speed unchanged. Choosing {{2 v_max}} mistakenly applies the acceleration formula {{(2πf)^2 A}} instead of {{2πfA}}.",
      },
      {
        id: "c1-shm-waves-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Wave speed from fractional wavelength count and period",
        question:
          "Between {{x = 0}} and {{x = 3.15}} m, a displacement–distance snapshot shows exactly {{3.5}} complete wavelengths. A displacement–time graph for one particle shows one complete cycle taking {{0.015}} s. What is the wave speed?",
        options: [
          "{{60}} m s⁻¹",
          "{{210}} m s⁻¹",
          "{{17.1}} m s⁻¹",
          "{{0.0135}} m s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Find one wavelength from {{λ = 3.15 / 3.5}} m.",
          "Divide wavelength by period {{T = 0.015}} s using {{v = λ / T}}.",
        ],
        explanation:
          "The wavelength is {{λ = 3.15 / 3.5 = 0.90}} m and the period is {{T = 0.015}} s, giving wave speed {{v = λ / T = 0.90 / 0.015 = 60}} m s⁻¹. Obtaining {{210}} m s⁻¹ divides the full {{3.15}} m span by {{T}} without dividing by {{3.5}} wavelengths, while {{0.0135}} m s⁻¹ multiplies {{λ * T}} instead of dividing.",
      },
      {
        id: "c1-shm-waves-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "wave-model-graphs",
        strategy: "Combining v = √(F_T / μ) with λ = v / f",
        question:
          "Two strings X and Y have identical length {{L}} and are held under identical tension {{F_T}}. String Y has {{4}} times the mass of string X. If the same wave generator drives both strings at frequency {{f}}, what is the wavelength ratio {{λ_Y / λ_X}}? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}, where {{μ}} is the mass per unit length.)",
        options: ["{{1 / 4}}", "{{1 / 2}}", "{{2}}", "{{4}}"],
        answerIndex: 1,
        hints: [
          "Compare linear mass densities {{μ = m / L}} and substitute into {{v = sqrt(F_T / μ)}}.",
          "With identical frequency {{f}}, how does {{λ = v / f}} scale with {{v}}?",
        ],
        explanation:
          "Since length {{L}} is identical, {{μ_Y = 4 μ_X}}. From {{v = sqrt(F_T / μ)}}, wave speed scales as {{1 / sqrt(μ)}}, so {{v_Y / v_X = 1 / sqrt(4) = 1 / 2}}. With fixed frequency {{f}}, {{λ_Y / λ_X = v_Y / v_X = 1 / 2}}. Choosing {{1 / 4}} forgets the square root, while {{2}} places {{μ}} in the numerator.",
      },
      {
        id: "c1-shm-waves-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "wave-model-graphs",
        strategy: "Particle kinematics at a transverse wave crest",
        question:
          "At a particular instant, particle P lies at the exact top of a crest on a transverse sinusoidal wave travelling to the right along a string. What are particle P's instantaneous transverse velocity and transverse acceleration?",
        options: [
          "Velocity: maximum upwards; acceleration: zero",
          "Velocity: maximum to the right; acceleration: zero",
          "Velocity: zero; acceleration: maximum downwards",
          "Velocity: zero; acceleration: maximum upwards",
        ],
        answerIndex: 2,
        hints: [
          "Remember that particle P executes vertical SHM about equilibrium ({{y = 0}}).",
          "At the top turning point ({{y = +A}}), what are its velocity and restoring acceleration?",
        ],
        explanation:
          "At a crest ({{y = +A}}), the string particle is at its upper SHM turning point: its transverse velocity is momentarily **zero**, while the restoring force pulls strongly back towards equilibrium, giving **maximum downwards** acceleration ({{a_y = -ω^2 A}}). Claiming velocity is maximum to the right confuses wave propagation with particle oscillation.",
      },
      {
        id: "c1-shm-waves-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Extracting source power from gradient of I vs 1/r²",
        question:
          "A student measures the intensity {{I}} of radiation from an isotropic point lamp at several distances {{r}} and plots {{I}} against {{1 / r^2}}. The data form a straight line through the origin with gradient {{12.0}} W. What is the emitted power {{P}} of the lamp?",
        options: ["{{151}} W", "{{37.7}} W", "{{12.0}} W", "{{0.955}} W"],
        answerIndex: 0,
        hints: [
          "Rewrite {{I = P / (4π r^2)}} as {{I = (P / (4π)) * (1 / r^2)}}.",
          "Equate the slope {{P / (4π)}} to {{12.0}} W and solve for {{P}}.",
        ],
        explanation:
          "Writing {{I = (P / (4π)) * (1 / r^2)}} identifies the gradient of {{I}} versus {{1 / r^2}} as {{P / (4π)}}. Therefore {{P = 4π * 12.0 = 48π ≈ 151}} W. Choosing {{12.0}} W overlooks the spherical {{4π}} factor, while {{37.7}} W multiplies by {{π}} instead of {{4π}}.",
      },
      {
        id: "c1-shm-waves-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Order-of-magnitude wavelength ratio across EM bands",
        question:
          "A microwave signal has frequency {{3.0 * 10^10}} Hz and an X-ray beam has frequency {{3.0 * 10^18}} Hz. In vacuum, what is the ratio of the microwave wavelength to the X-ray wavelength, {{λ_microwave / λ_Xray}}?",
        options: ["{{10^(-8)}}", "{{10^4}}", "{{10^(-4)}}", "{{10^8}}"],
        answerIndex: 3,
        hints: [
          "Use {{c = fλ}} with the same vacuum speed {{c}} for both EM waves.",
          "Because {{λ ∝ 1 / f}}, the wavelength ratio equals the inverted frequency ratio {{f_Xray / f_microwave}}.",
        ],
        explanation:
          "Since both waves travel at {{c}} in vacuum, {{λ = c / f}} gives {{λ_microwave / λ_Xray = f_Xray / f_microwave = (3.0 * 10^18) / (3.0 * 10^10) = 10^8}}. Selecting {{10^(-8)}} inverts the ratio, forgetting that lower frequency means **longer** wavelength.",
      },
      {
        id: "c1-shm-waves-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Percentage intensity transmission from amplitude factor",
        question:
          "After passing through a partially tinted pane of glass, the electric-field amplitude of a light beam is reduced to {{80}}% of its incident value. What percentage of the incident wave intensity is transmitted through the glass?",
        options: ["{{80}}%", "{{64}}%", "{{36}}%", "{{40}}%"],
        answerIndex: 1,
        hints: [
          "Recall {{I ∝ A^2}} for waves of unchanged frequency in the same medium.",
          "Square the transmitted amplitude fraction {{0.80}}.",
        ],
        explanation:
          "Because {{I ∝ A^2}}, reducing amplitude to {{0.80 A_0}} reduces transmitted intensity to {{(0.80)^2 I_0 = 0.64 I_0}}, i.e. {{64}}%. Choosing {{80}}% assumes intensity scales linearly with amplitude, while {{36}}% gives the percentage **lost** rather than transmitted.",
      },
      {
        id: "c1-shm-waves-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "em-spectrum-intensity",
        strategy: "Inferring distance ratio from inverse-square intensity",
        question:
          "Star X and Star Y emit identical total power {{P}} isotropically into space. Observed from Earth, the intensity received from Star X is {{25}} times greater than the intensity received from Star Y. If Star X is at distance {{d}}, how far away is Star Y?",
        options: ["{{25 d}}", "{{d / 5}}", "{{5 d}}", "{{12.5 d}}"],
        answerIndex: 2,
        hints: [
          "Use {{I_X / I_Y = (r_Y / r_X)^2}} for two equal-power isotropic emitters.",
          "Take the square root of {{25}} and check which star must be further away.",
        ],
        explanation:
          "For identical power {{P}}, {{I_X / I_Y = (r_Y / r_X)^2 = 25}}. Taking the square root gives {{r_Y / r_X = 5}}, so the dimmer Star Y lies at distance {{5d}}. Choosing {{25 d}} forgets the square root, while {{d / 5}} places the dimmer star closer than the brighter one.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6 — Exam-Style Synthesis & Problem Solving (20 MCQs: 5×0..3)
  // ===========================================================================
  {
    id: "c1-shm-waves-m6",
    title: "MCQ Set 6 — Exam-Style Synthesis & Problem Solving (SL/HL)",
    level: "HL",
    questions: [
      {
        id: "c1-shm-waves-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Newton's 2nd law at the lowest point of vertical SHM",
        question:
          "A {{0.50}} kg block oscillates vertically on an ideal spring with angular frequency {{ω = 6.0}} rad s⁻¹ and amplitude {{x_0 = 0.10}} m (take {{g = 9.8}} m s⁻²). What is the maximum upward tension exerted by the spring on the block during the oscillation?",
        options: ["{{1.8}} N", "{{3.1}} N", "{{4.9}} N", "{{6.7}} N"],
        answerIndex: 3,
        hints: [
          "Maximum tension occurs at the lowest turning point, where the block accelerates **upwards** with magnitude {{a_max = ω^2 x_0}}.",
          "Apply Newton's second law upwards: {{F_(T,max) - mg = m ω^2 x_0}}.",
        ],
        explanation:
          "At the bottom turning point, upward acceleration is {{a_max = ω^2 x_0 = 6.0^2 * 0.10 = 3.6}} m s⁻². By Newton's second law, {{F_(T,max) = m(g + a_max) = 0.50 * (9.8 + 3.6) = 6.7}} N. Selecting {{1.8}} N computes only the net restoring force {{m ω^2 x_0}} (omitting weight {{mg = 4.9}} N), while {{3.1}} N computes the **minimum** tension at the highest point.",
      },
      {
        id: "c1-shm-waves-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "shm-foundations",
        strategy: "Period scaling when a spring is cut in half",
        question:
          "A uniform helical spring of spring constant {{k}} carries a mass {{m}} oscillating with period {{T}}. The spring is cut cleanly into two identical halves; because each half stretches only half as far under the same load, each half has spring constant {{2k}}. The same mass {{m}} is now hung from one of the halves. What is the new oscillation period?",
        options: ["{{T / 2}}", "{{T / sqrt(2)}}", "{{sqrt(2) T}}", "{{2T}}"],
        answerIndex: 1,
        hints: [
          "Substitute {{k -> 2k}} into the mass–spring period formula {{T = 2π sqrt(m / k)}}.",
          "Since {{T ∝ 1 / sqrt(k)}}, doubling stiffness divides the period by {{sqrt(2)}}.",
        ],
        explanation:
          "With spring constant doubled to {{2k}} and mass {{m}} unchanged, {{T' = 2π sqrt(m / (2k)) = T / sqrt(2)}}. Selecting {{T / 2}} forgets the square root, while {{sqrt(2) T}} incorrectly assumes a stiffer spring oscillates more slowly.",
      },
      {
        id: "c1-shm-waves-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Effective pendulum length to centre of mass",
        question:
          "A hollow metal sphere of radius {{4.0}} cm is suspended from a light string of length {{0.86}} m so that its centre of mass sits {{0.90}} m below the pivot. Taking {{g = 9.8}} m s⁻², what is the small-angle period of this simple pendulum?",
        options: ["{{1.86}} s", "{{1.95}} s", "{{1.90}} s", "{{0.30}} s"],
        answerIndex: 2,
        hints: [
          "In {{T = 2π sqrt(l / g)}}, pendulum length {{l}} is always measured from the pivot to the **centre of mass** of the bob.",
          "Substitute {{l = 0.90}} m and {{g = 9.8}} m s⁻².",
        ],
        explanation:
          "The effective length is {{l = 0.86 + 0.04 = 0.90}} m (pivot to the sphere's centre of mass). Therefore {{T = 2π sqrt(0.90 / 9.8) = 2π * 0.3030 ≈ 1.90}} s. Obtaining {{1.86}} s uses only the string length {{0.86}} m, {{1.95}} s measures to the bottom of the bob ({{0.94}} m), and {{0.30}} s omits the {{2π}} factor.",
      },
      {
        id: "c1-shm-waves-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "shm-foundations",
        strategy: "How pendulum length and mass affect a–x slope −g/l",
        question:
          "A simple pendulum executes small-angle SHM, producing a straight-line acceleration–displacement ({{a}}–{{x}}) graph of gradient {{-12}} s⁻². The pendulum length is tripled to {{3l}} while the bob mass is doubled to {{2m}}. What is the new gradient of its {{a}}–{{x}} graph?",
        options: [
          "{{-4.0}} s⁻²",
          "{{-6.9}} s⁻²",
          "{{-2.0}} s⁻²",
          "{{-36}} s⁻²",
        ],
        answerIndex: 0,
        hints: [
          "For a small-angle pendulum, {{a = -(g / l) x}}, so the {{a}}–{{x}} gradient equals {{-g / l}}.",
          "Check whether bob mass {{m}} affects {{g / l}}, then scale {{l -> 3l}}.",
        ],
        explanation:
          "Because {{a = -(g / l) x}}, the gradient {{-ω^2 = -g / l}} is independent of bob mass {{m}} and inversely proportional to length {{l}}. Tripling {{l}} divides the gradient by {{3}}, giving {{-12 / 3 = -4.0}} s⁻². Choosing {{-2.0}} s⁻² mistakenly divides by {{2}} for the doubled mass, while {{-6.9}} s⁻² divides by {{sqrt(3)}} instead of {{3}}.",
      },
      {
        id: "c1-shm-waves-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "shm-foundations",
        strategy: "Average speed 4x₀/T vs average velocity and v_max",
        question:
          "An oscillator performs SHM with amplitude {{0.15}} m and period {{0.50}} s. What is its **average speed** over one complete oscillation?",
        options: [
          "{{0}} m s⁻¹",
          "{{1.20}} m s⁻¹",
          "{{1.88}} m s⁻¹",
          "{{0.60}} m s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "Average speed equals total distance travelled divided by total time — remember one full cycle covers {{4 x_0}}.",
        ],
        explanation:
          "In one period {{T = 0.50}} s, the oscillator travels a total path length of {{4 x_0 = 4 * 0.15 = 0.60}} m, so its average speed is {{0.60 / 0.50 = 1.20}} m s⁻¹. Selecting {{0}} m s⁻¹ gives the average **velocity** (zero net displacement), while {{1.88}} m s⁻¹ gives the **maximum** speed {{2π x_0 / T}}.",
      },
      {
        id: "c1-shm-waves-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Finding x₀ from two (x, v) states via v² = ω²(x₀² − x²)",
        question:
          "A particle executing SHM has speed {{0.24}} m s⁻¹ at displacement {{x = 0.050}} m, and speed {{0.10}} m s⁻¹ at displacement {{x = 0.120}} m. What is the amplitude {{x_0}} of its oscillation?",
        options: [
          "{{0.120}} m",
          "{{0.170}} m",
          "{{0.140}} m",
          "{{0.130}} m",
        ],
        answerIndex: 3,
        hints: [
          "Subtract {{v_2^2 = ω^2 (x_0^2 - x_2^2)}} from {{v_1^2 = ω^2 (x_0^2 - x_1^2)}} to find {{ω^2}} first.",
          "Substitute {{ω^2}} back into {{x_0^2 = x_1^2 + v_1^2 / ω^2}} and take the square root.",
        ],
        explanation:
          "Subtracting gives {{v_1^2 - v_2^2 = ω^2 (x_2^2 - x_1^2)}} ⇒ {{0.0576 - 0.0100 = ω^2 (0.0144 - 0.0025)}} ⇒ {{ω^2 = 0.0476 / 0.0119 = 4.0}} s⁻². Substituting back yields {{x_0^2 = 0.050^2 + 0.24^2 / 4.0 = 0.0025 + 0.0144 = 0.0169}} m², so {{x_0 = 0.130}} m. Choosing {{0.170}} m adds {{0.050 + 0.120}} linearly instead of using the Pythagorean relation.",
      },
      {
        id: "c1-shm-waves-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "shm-equations-hl",
        strategy: "Multi-variable scaling of E_T = 2π²mf²x₀²",
        question:
          "Oscillator A (mass {{m}}, frequency {{f}}, amplitude {{x_0}}) has total mechanical energy {{E_A}}. Oscillator B has mass {{2m}}, frequency {{f / 2}}, and amplitude {{3 x_0}}. What is the total mechanical energy {{E_B}} of oscillator B?",
        options: [
          "{{3.0 E_A}}",
          "{{9.0 E_A}}",
          "{{4.5 E_A}}",
          "{{1.5 E_A}}",
        ],
        answerIndex: 2,
        hints: [
          "Write {{E_T = 1/2 m ω^2 x_0^2 = 2π^2 m f^2 x_0^2}} so you can see the exact exponent on each variable.",
          "Multiply the scaling factors: {{2 * (1/2)^2 * 3^2}}.",
        ],
        explanation:
          "Since {{E_T ∝ m f^2 x_0^2}}, scaling mass by {{2}}, frequency by {{1/2}}, and amplitude by {{3}} gives {{E_B / E_A = 2 * (1/2)^2 * 3^2 = 2 * (1/4) * 9 = 4.5}}, so {{E_B = 4.5 E_A}}. Choosing {{9.0 E_A}} forgets to square the {{1/2}} factor on frequency, while {{3.0 E_A}} forgets to square both {{f}} and {{x_0}}.",
      },
      {
        id: "c1-shm-waves-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Acceleration at t = 0 with a non-zero phase constant",
        question:
          "A particle executes SHM according to {{x(t) = 0.050 sin(4.0 t + π/6)}}, where {{x}} is in metres and {{t}} is in seconds. What is its acceleration at {{t = 0}}?",
        options: [
          "{{-0.40}} m s⁻²",
          "{{+0.40}} m s⁻²",
          "{{-0.69}} m s⁻²",
          "{{-0.10}} m s⁻²",
        ],
        answerIndex: 0,
        hints: [
          "Evaluate {{x(0) = 0.050 sin(π / 6)}} in radians first ({{sin(π / 6) = 1 / 2}}).",
          "Apply {{a(0) = -ω^2 x(0)}} with {{ω = 4.0}} rad s⁻¹.",
        ],
        explanation:
          "At {{t = 0}}, {{x(0) = 0.050 sin(π / 6) = +0.025}} m. Applying {{a = -ω^2 x}} with {{ω = 4.0}} rad s⁻¹ yields {{a(0) = -(4.0)^2 (0.025) = -0.40}} m s⁻². Selecting {{+0.40}} m s⁻² omits the restoring minus sign, {{-0.69}} m s⁻² uses {{cos(π / 6)}} instead of {{sin(π / 6)}}, and {{-0.10}} m s⁻² forgets to square {{ω}}.",
      },
      {
        id: "c1-shm-waves-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "shm-equations-hl",
        strategy: "Reading spring constant k from E_p–x parabola",
        question:
          "On the potential energy versus displacement ({{E_p}}–{{x}}) graph of a horizontal mass–spring SHM oscillator, the parabolic curve reaches a maximum energy of {{0.45}} J at {{x = ±0.15}} m. What is the spring constant {{k}} of the spring?",
        options: [
          "{{3.0}} N m⁻¹",
          "{{6.0}} N m⁻¹",
          "{{20}} N m⁻¹",
          "{{40}} N m⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "For a mass–spring oscillator, {{E_p = 1/2 m ω^2 x^2 = 1/2 k x^2}}.",
          "Rearrange {{E_(p,max) = 1/2 k x_0^2}} to solve for {{k = 2 E_(p,max) / x_0^2}}.",
        ],
        explanation:
          "Because {{ω^2 = k / m}}, elastic potential energy is {{E_p = 1/2 k x^2}}. At the turning points {{x_0 = 0.15}} m, {{k = (2 E_(p,max)) / x_0^2 = (2 * 0.45) / (0.15)^2 = 0.90 / 0.0225 = 40}} N m⁻¹. Choosing {{20}} N m⁻¹ drops the factor of {{1/2}}, while {{6.0}} N m⁻¹ forgets to square {{0.15}} m.",
      },
      {
        id: "c1-shm-waves-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "shm-equations-hl",
        strategy: "Comparing phases of x₁(t) = x₀ cos(ωt) and x₂(t) = −x₀ sin(ωt)",
        question:
          "Two oscillators execute SHM with the same amplitude {{x_0}} and angular frequency {{ω}}. Oscillator 1 has displacement {{x_1(t) = x_0 cos(ωt)}} and Oscillator 2 has displacement {{x_2(t) = -x_0 sin(ωt)}}. How are their oscillations related in phase?",
        options: [
          "Oscillator 1 leads Oscillator 2 by π/2 rad",
          "Oscillator 2 leads Oscillator 1 by π/2 rad",
          "Oscillator 1 and Oscillator 2 are in antiphase (π rad)",
          "Oscillator 1 and Oscillator 2 are completely in phase (0 rad)",
        ],
        answerIndex: 1,
        hints: [
          "Rewrite {{-sin(ωt)}} as a shifted cosine using the identity {{cos(ωt + π/2) = -sin(ωt)}}.",
          "Check which oscillator reaches {{x = -x_0}} earlier after {{t = 0}}: Oscillator 1 reaches {{-x_0}} at {{T/2}}, while Oscillator 2 reaches {{-x_0}} at {{T/4}}.",
        ],
        explanation:
          "Using {{cos(ωt + π/2) = -sin(ωt)}}, we can write {{x_2(t) = x_0 cos(ωt + π/2)}}. Equivalently, Oscillator 2 reaches {{-x_0}} at {{t = T/4}}, a quarter period **earlier** than Oscillator 1 reaches {{-x_0}} at {{t = T/2}}, so Oscillator 2 leads Oscillator 1 by {{π/2}} rad. Claiming Oscillator 1 leads reverses the sign of the phase shift.",
      },
      {
        id: "c1-shm-waves-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Seismic P-wave and S-wave arrival time lag",
        question:
          "An earthquake launches a longitudinal P-wave travelling at {{6.0}} km s⁻¹ and a transverse S-wave travelling at {{3.6}} km s⁻¹ from the same epicentre. A seismic station detects the P-wave {{12}} s before the S-wave arrives. How far is the station from the epicentre?",
        options: [
          "{{108}} km",
          "{{28.8}} km",
          "{{72.0}} km",
          "{{43.2}} km",
        ],
        answerIndex: 0,
        hints: [
          "Express each travel time in terms of distance {{d}}: {{t_P = d / 6.0}} and {{t_S = d / 3.6}}.",
          "Set {{t_S - t_P = 12}} s and solve for {{d}}.",
        ],
        explanation:
          "Setting {{d / 3.6 - d / 6.0 = 12}} gives {{d (5 - 3) / 18 = d / 9.0 = 12}}, so {{d = 108}} km (check: {{t_P = 18}} s, {{t_S = 30}} s, difference {{12}} s). Selecting {{28.8}} km falls for the common trap of multiplying the speed difference {{(6.0 - 3.6) * 12}}.",
      },
      {
        id: "c1-shm-waves-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Phase difference between points along a travelling wave",
        question:
          "A travelling wave of wavelength {{0.80}} m moves along a string. Two particles P and Q on the string are separated by a horizontal distance of {{0.20}} m along the direction of propagation. What is the phase difference between the oscillations of P and Q?",
        options: [
          "{{π / 4}} rad",
          "{{π}} rad",
          "{{π / 2}} rad",
          "{{3π / 4}} rad",
        ],
        answerIndex: 2,
        hints: [
          "One full wavelength {{λ}} corresponds to a full phase cycle of {{2π}} rad.",
          "Compute {{Δφ = 2π (Δx / λ)}}.",
        ],
        explanation:
          "Since one wavelength {{λ = 0.80}} m corresponds to {{2π}} rad, a separation of {{Δx = 0.20}} m is {{0.20 / 0.80 = 1/4}} of a wavelength, giving phase difference {{Δφ = 2π (1/4) = π / 2}} rad. Choosing {{π / 4}} rad uses {{π}} instead of {{2π}} for one full wavelength.",
      },
      {
        id: "c1-shm-waves-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Finding wave speed and frequency from a shifted snapshot",
        question:
          "A transverse wave of wavelength {{1.20}} m travels to the right along a rope. Between {{t = 0}} and {{t = 0.050}} s, a particular crest advances by {{0.30}} m (less than one wavelength) to the right. What are the wave speed and frequency?",
        options: [
          "Wave speed {{24}} m s⁻¹ and frequency {{20}} Hz",
          "Wave speed {{6.0}} m s⁻¹ and frequency {{5.0}} Hz",
          "Wave speed {{6.0}} m s⁻¹ and frequency {{20}} Hz",
          "Wave speed {{1.5}} m s⁻¹ and frequency {{1.25}} Hz",
        ],
        answerIndex: 1,
        hints: [
          "Compute wave speed directly from the crest's advance: {{v = Δx / Δt}}.",
          "Then use {{f = v / λ}} with {{λ = 1.20}} m.",
        ],
        explanation:
          "The crest moves {{0.30}} m in {{0.050}} s, so wave speed is {{v = 0.30 / 0.050 = 6.0}} m s⁻¹. Applying {{f = v / λ}} gives {{f = 6.0 / 1.20 = 5.0}} Hz. Obtaining {{24}} m s⁻¹ and {{20}} Hz treats {{0.050}} s as a full period {{T}} instead of a quarter period.",
      },
      {
        id: "c1-shm-waves-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "wave-model-graphs",
        strategy: "Wave crossing from a light string into a heavier string",
        question:
          "A light string of linear mass density {{μ}} is tied end-to-end to a heavier string of linear mass density {{4μ}}, and both are pulled tight under the same tension {{F_T}}. A sinusoidal wave of frequency {{f}} and wavelength {{λ}} travels from the light string into the heavy string. What are its frequency and wavelength in the heavy string? (Wave speed on a stretched string: {{v = sqrt(F_T / μ)}}.)",
        options: [
          "Frequency {{f / 2}} and wavelength {{λ}}",
          "Frequency {{f}} and wavelength {{2λ}}",
          "Frequency {{f}} and wavelength {{λ / 4}}",
          "Frequency {{f}} and wavelength {{λ / 2}}",
        ],
        answerIndex: 3,
        hints: [
          "Which quantity stays strictly constant when a wave crosses the knot between two strings?",
          "Use {{v = sqrt(F_T / μ)}} to find how speed changes when {{μ -> 4μ}}, then apply {{λ = v / f}}.",
        ],
        explanation:
          "Frequency {{f}} stays strictly constant across the junction because the light string drives the heavy string at rate {{f}}. Since {{v = sqrt(F_T / μ)}}, quadrupling {{μ}} halves the wave speed to {{v / 2}}, so wavelength {{λ = v / f}} halves to {{λ / 2}}. Choosing {{λ / 4}} forgets the square root in {{v = sqrt(F_T / μ)}}.",
      },
      {
        id: "c1-shm-waves-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "wave-model-graphs",
        strategy: "Speed in a new medium via constant frequency",
        question:
          "A sound wave of wavelength {{0.50}} m travels through air at {{340}} m s⁻¹. When it enters a tank of helium gas, its wavelength increases to {{1.45}} m. What is the speed of sound in the helium gas?",
        options: [
          "{{986}} m s⁻¹",
          "{{117}} m s⁻¹",
          "{{340}} m s⁻¹",
          "{{493}} m s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "First find the sound frequency {{f = v_air / λ_air}} (which remains unchanged in helium).",
          "Multiply {{f}} by {{λ_He = 1.45}} m (or use {{v_He = v_air (λ_He / λ_air)}}).",
        ],
        explanation:
          "Because frequency stays constant at {{f = 340 / 0.50 = 680}} Hz, the speed in helium is {{v_He = f λ_He = 680 * 1.45 = 986}} m s⁻¹. Selecting {{117}} m s⁻¹ inverts the wavelength ratio ({{340 * 0.50 / 1.45}}), while {{340}} m s⁻¹ assumes speed does not depend on the medium.",
      },
      {
        id: "c1-shm-waves-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Finding electric-field oscillation period T = λ/c",
        question:
          "A spacecraft communicates with Earth using microwaves of wavelength {{0.030}} m in vacuum ({{c = 3.00 * 10^8}} m s⁻¹). What is the time period {{T}} of one oscillation of the wave's electric field?",
        options: [
          "{{1.00 * 10^10}} s",
          "{{9.00 * 10^6}} s",
          "{{1.00 * 10^(-10)}} s",
          "{{1.00 * 10^(-8)}} s",
        ],
        answerIndex: 2,
        hints: [
          "Find frequency {{f = c / λ}} first, then invert to obtain period {{T = 1 / f}} (or use {{T = λ / c}} directly).",
          "Check powers of ten carefully: {{0.030 / (3.00 * 10^8) = 1.00 * 10^(-10)}} s.",
        ],
        explanation:
          "From {{c = λ / T}}, the oscillation period is {{T = λ / c = 0.030 / (3.00 * 10^8) = 1.00 * 10^(-10)}} s (corresponding to {{f = 10}} GHz). Selecting {{1.00 * 10^10}} s gives the frequency in hertz instead of the period in seconds, while {{9.00 * 10^6}} s multiplies {{c * λ}}.",
      },
      {
        id: "c1-shm-waves-m6-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "em-spectrum-intensity",
        strategy: "Classifying wavelengths flanking the visible band (400–700 nm)",
        question:
          "A remote-control LED emits electromagnetic radiation with a vacuum wavelength of {{940}} nm, while a sterilisation lamp emits radiation with a vacuum wavelength of {{254}} nm. Which regions of the electromagnetic spectrum do these two devices use?",
        options: [
          "Visible light for the remote control and X-rays for the sterilisation lamp",
          "Ultraviolet for the remote control and infrared for the sterilisation lamp",
          "Microwave for the remote control and visible light for the sterilisation lamp",
          "Infrared for the remote control and ultraviolet for the sterilisation lamp",
        ],
        answerIndex: 3,
        hints: [
          "Compare both wavelengths against the visible spectrum boundaries: {{400}} nm (violet) to {{700}} nm (red).",
        ],
        explanation:
          "Visible light spans {{400}} nm (violet) to {{700}} nm (red). Thus {{940}} nm ({{9.4 * 10^(-7)}} m, longer than red) lies in the **infrared** band used by remote controls, while {{254}} nm ({{2.54 * 10^(-7)}} m, shorter than violet) lies in the **ultraviolet** band used for sterilisation. Swapping infrared and ultraviolet forgets that infrared has longer wavelengths than visible light whereas ultraviolet has shorter wavelengths.",
      },
      {
        id: "c1-shm-waves-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Power collected by a circular aperture P_rec = I(πR²)",
        question:
          "A circular microphone diaphragm of radius {{0.020}} m faces an isotropic point loudspeaker emitting {{4.0}} W of sound power from a distance of {{2.0}} m (negligible absorption). Approximately how much sound power is incident on the diaphragm?",
        options: [
          "{{0.40}} mW",
          "{{0.10}} mW",
          "{{1.0}} mW",
          "{{0.025}} mW",
        ],
        answerIndex: 1,
        hints: [
          "Write intensity {{I = P / (4π r^2)}} and circular diaphragm area {{A = π R^2}}.",
          "Multiply {{P_rec = I * A = P * R^2 / (4 r^2)}} — notice how {{π}} cancels cleanly!",
        ],
        explanation:
          "The captured power is {{P_rec = [P / (4π r^2)] * (π R^2) = P R^2 / (4 r^2) = 4.0 * (0.020)^2 / (4 * 2.0^2) = 1.0 * 10^(-4)}} W = {{0.10}} mW. Selecting {{0.40}} mW omits the factor of {{4}} from the spherical area {{4π r^2}}.",
      },
      {
        id: "c1-shm-waves-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "em-spectrum-intensity",
        strategy: "Solving inverse-square equation after stepping back Δr",
        question:
          "A light meter sits at an unknown distance {{r}} from an isotropic point bulb. When the meter is moved {{2.5}} m further directly away from the bulb, the measured intensity drops to {{4 / 9}} of its original value. What was the original distance {{r}}?",
        options: ["{{5.0}} m", "{{2.0}} m", "{{7.5}} m", "{{3.75}} m"],
        answerIndex: 0,
        hints: [
          "Set up the inverse-square ratio {{I_2 / I_1 = (r / (r + 2.5))^2 = 4 / 9}}.",
          "Take the positive square root of both sides first: {{r / (r + 2.5) = 2 / 3}}, then solve for {{r}}.",
        ],
        explanation:
          "From {{(r / (r + 2.5))^2 = 4 / 9}}, taking the square root yields {{r / (r + 2.5) = 2 / 3}}, so {{3r = 2r + 5.0}} and {{r = 5.0}} m. Selecting {{2.0}} m solves {{r / (r + 2.5) = 4 / 9}} without taking the square root, while {{7.5}} m gives the final distance {{r + 2.5}} instead of the original distance.",
      },
      {
        id: "c1-shm-waves-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "em-spectrum-intensity",
        strategy: "Planetary inverse-square intensity and electric-field amplitude",
        question:
          "Assume the Sun radiates isotropically into space. Planet M orbits at {{0.50}} AU from the Sun while Planet N orbits at {{2.0}} AU from the Sun. What are the ratios of sunlight intensity {{I_M / I_N}} and electric-field amplitude {{A_M / A_N}} at Planet M compared with Planet N?",
        options: [
          "{{I_M / I_N = 4}} and {{A_M / A_N = 2}}",
          "{{I_M / I_N = 16}} and {{A_M / A_N = 16}}",
          "{{I_M / I_N = 16}} and {{A_M / A_N = 4}}",
          "{{I_M / I_N = 1/16}} and {{A_M / A_N = 1/4}}",
        ],
        answerIndex: 2,
        hints: [
          "Find the orbital distance ratio {{r_N / r_M = 2.0 / 0.50 = 4}}.",
          "Apply {{I ∝ 1 / r^2}} and {{A ∝ 1 / r}} — remember the closer planet receives **greater** intensity and amplitude.",
        ],
        explanation:
          "Planet M is {{2.0 / 0.50 = 4}} times closer to the Sun than Planet N. By {{I ∝ 1 / r^2}}, sunlight intensity is {{4^2 = 16}} times greater ({{I_M / I_N = 16}}); by {{I ∝ A^2}}, electric-field amplitude scales as {{sqrt(I) ∝ 1 / r}}, making it {{4}} times greater ({{A_M / A_N = 4}}). Selecting {{1/16}} and {{1/4}} inverts which planet is closer.",
      },
    ],
  },
];
