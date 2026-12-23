import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: SL Core (15 MCQs — answerIndex spread: 0×4, 1×4, 2×4, 3×3)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-m1",
    title: "MCQ Set 1 · Refraction, Interference & Standing Waves (SL Core)",
    level: "SL",
    questions: [
      {
        id: "c2-wave-phenomena-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Frequency invariance at boundaries",
        question:
          "A beam of monochromatic light travels from air ({{n = 1.00}}) into a glass block ({{n = 1.50}}). How do its frequency, wavelength, and wave speed change upon entering the glass?",
        options: [
          "Frequency decreases; wavelength decreases; speed stays constant.",
          "Frequency stays constant; wavelength and speed both decrease.",
          "Frequency increases; wavelength stays constant; speed increases.",
          "Frequency stays constant; wavelength increases; speed decreases.",
        ],
        answerIndex: 1,
        explanation:
          "Wave frequency is determined solely by the source and never changes across a boundary. Entering optically denser glass slows the wave ({{v = c / n}}), and by {{v = f λ}} the wavelength decreases in the same proportion.",
        hints: [
          "Which wave quantity is fixed by the oscillating source and cannot change at a boundary?",
          "Use {{n = c / v}} and {{v = f λ}} to see how speed and wavelength respond when {{n}} increases.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Snell's law",
        question:
          "A light ray in air ({{n_1 = 1.00}}) strikes a flat glass block ({{n_2 = 1.50}}) at an angle of incidence of 30° to the normal. What is the exact value of {{sin θ_2}} inside the glass?",
        options: ["{{1/6}}", "{{1/2}}", "{{3/4}}", "{{1/3}}"],
        answerIndex: 3,
        explanation:
          "By Snell's law, {{n_1 sin θ_1 = n_2 sin θ_2}}. Substituting {{1.00 * sin 30° = 1.50 * sin θ_2}} gives {{0.50 = 1.50 sin θ_2}}, so {{sin θ_2 = 0.50 / 1.50 = 1/3}}. Multiplying instead of dividing by 1.50 yields the wrong value {{3/4}}.",
        hints: [
          "Write down Snell's law: {{n_1 sin θ_1 = n_2 sin θ_2}}.",
          "Recall {{sin 30° = 1/2}} and divide by {{n_2 = 1.50 = 3/2}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Critical angle for TIR",
        question:
          "Light travels inside diamond ({{n_1 = 2.40}}) toward a boundary with water ({{n_2 = 1.33}}). Which option gives **all** the angles of incidence at which total internal reflection occurs?",
        options: [
          "Angle of incidence in diamond exceeds 33.7°.",
          "Angle of incidence in diamond is less than 33.7°.",
          "Angle of incidence in water exceeds 33.7°.",
          "Angle of incidence in diamond exceeds 56.3°.",
        ],
        answerIndex: 0,
        explanation:
          "Total internal reflection occurs from higher to lower refractive index when {{θ_1 > θ_c}}. Here {{sin θ_c = n_2 / n_1 = 1.33 / 2.40 = 0.554}}, so {{θ_c = 33.7°}}. Saying 'exceeds 56.3°' (90° − 33.7°, the angle to the boundary) leaves out angles such as 40°, which are also totally reflected.",
        hints: [
          "Use {{sin θ_c = n_2 / n_1}} with {{n_1 > n_2}}.",
          "TIR happens when the incidence angle to the normal is *greater* than {{θ_c}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Aperture-to-wavelength comparison",
        question:
          "Plane water waves of wavelength 4.0 cm travel across a ripple tank toward a barrier containing a narrow gap. Which gap width produces the most pronounced spreading into the shadow region?",
        options: ["40 cm", "20 cm", "4.0 cm", "80 cm"],
        answerIndex: 2,
        explanation:
          "Diffraction is most pronounced when the gap width {{b}} is comparable to the wavelength {{λ}} ({{b ≈ λ}}). Much wider gaps (20 cm, 40 cm, 80 cm) let the central portion of the wavefront pass almost straight through.",
        hints: [
          "Compare aperture width {{b}} with wavelength {{λ = 4.0}} cm.",
          "Maximum semicircular spreading occurs when {{b ≈ λ}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Path difference in wavelengths",
        question:
          "Two coherent loudspeakers oscillating in phase emit sound of wavelength 0.80 m. A microphone is placed 3.40 m from one speaker and 5.40 m from the other. What is detected at the microphone?",
        options: [
          "Constructive interference because path difference is 2.00 m.",
          "Destructive interference because path difference is {{2.5 λ}}.",
          "Constructive interference because path difference is {{2.5 λ}}.",
          "Destructive interference because path difference is {{2.0 λ}}.",
        ],
        answerIndex: 1,
        explanation:
          "The path difference is {{Δ = 5.40 - 3.40 = 2.00}} m. Dividing by {{λ = 0.80}} m gives {{2.00 / 0.80 = 2.5 λ}}, which is an odd half-integer multiple {{(n + 1/2) λ}}, producing destructive interference (minimum intensity). Checking only the raw metre value (2.00 m) without dividing by {{λ}} is a classic trap.",
        hints: [
          "First find the path difference {{Δ = d_2 - d_1}} in metres.",
          "Divide {{Δ}} by {{λ = 0.80}} m to see whether it is a whole or half-integer number of wavelengths.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Young's double-slit fringe spacing",
        question:
          "Monochromatic light of wavelength 600 nm passes through two parallel slits separated by 0.50 mm onto a screen 2.0 m away. What is the spacing between adjacent bright fringes?",
        options: ["2.4 mm", "1.2 mm", "4.8 mm", "0.60 mm"],
        answerIndex: 0,
        explanation:
          "Using {{s = (λ D)/d}} in SI units: {{s = (600 * 10^(-9) * 2.0)/(0.50 * 10^(-3)) = 2.4 * 10^(-3)}} m = 2.4 mm. Forgetting the factor of 2 in {{D}} gives 1.2 mm.",
        hints: [
          "Convert {{λ = 600 * 10^(-9)}} m and {{d = 0.50 * 10^(-3)}} m.",
          "Substitute directly into {{s = (λ D)/d}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Proportional scaling",
        question:
          "In a Young's double-slit experiment using monochromatic light, the slit separation {{d}} is halved and the screen distance {{D}} is doubled. By what factor does the fringe spacing {{s}} change?",
        options: ["0.25", "1.0", "2.0", "4.0"],
        answerIndex: 3,
        explanation:
          "Since {{s = (λ D)/d}}, doubling {{D}} multiplies {{s}} by 2 and halving {{d}} multiplies {{s}} by another factor of 2, giving {{s' = 4 s}}. Assuming {{s ∝ d}} mistakenly cancels the two changes to 1.0.",
        hints: [
          "Write {{s = (λ D)/d}} and replace {{D}} by {{2D}} and {{d}} by {{d/2}}.",
          "Dividing by {{1/2}} multiplies the fraction by 2.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "standing-waves-resonance",
        strategy: "Standing vs progressive wave properties",
        question:
          "Which statement accurately describes a standing wave formed on a stretched string?",
        options: [
          "All particles along the string oscillate with the same amplitude.",
          "Energy is steadily transferred from one fixed end to the other.",
          "Particles between adjacent nodes oscillate in phase with zero net energy transfer.",
          "The distance between two adjacent nodes equals one full wavelength.",
        ],
        answerIndex: 2,
        explanation:
          "In a standing wave, there is zero net energy transfer along the string, and every point between two adjacent nodes reaches its maximum displacement at the exact same instant (in phase). Adjacent nodes are separated by {{λ / 2}}, not {{λ}}.",
        hints: [
          "Recall how energy transfer, amplitude, and phase behave differently in standing waves compared with progressive waves.",
          "Check the spacing between adjacent nodes: is it {{λ}} or {{λ / 2}}?",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Counting standing-wave loops",
        question:
          "A standing wave on a 1.60 m stretched rope exhibits 5 nodes in total (including both fixed ends). What is the wavelength of the waves forming this standing wave?",
        options: ["0.80 m", "0.40 m", "0.64 m", "1.60 m"],
        answerIndex: 0,
        explanation:
          "Five nodes enclose 4 half-wavelength loops ({{n = 4}}). Each loop has length {{λ / 2 = 1.60 / 4 = 0.40}} m, so the full wavelength is {{λ = 0.80}} m. Treating the 5 nodes as 5 half-wavelength loops ({{λ = 2L / 5}}) mistakenly gives 0.64 m.",
        hints: [
          "Sketch 5 nodes along the string and count how many antinode loops fit between them.",
          "Each loop equals {{λ / 2}}, so {{L = 4 (λ / 2) = 2 λ}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "String speed and fundamental frequency",
        question:
          "A stretched wire fixed at both ends has a fundamental frequency of 110 Hz. If the tension in the wire is multiplied by 4 while its length and mass per unit length stay constant, what is the new fundamental frequency? (Wave speed on a stretched string: {{v = sqrt(T / μ)}}, where {{T}} is the tension and {{μ}} is the mass per unit length.)",
        options: ["156 Hz", "220 Hz", "440 Hz", "55 Hz"],
        answerIndex: 1,
        explanation:
          "Wave speed along a string is {{v = sqrt(T / μ)}}, and fundamental frequency is {{f_1 = v / (2L)}}. Multiplying {{T}} by 4 multiplies {{v}} (and hence {{f_1}}) by {{sqrt(4) = 2}}, giving {{2 * 110 = 220}} Hz. Forgetting the square root gives the trap answer 440 Hz.",
        hints: [
          "Link fundamental frequency {{f_1 = v / (2L)}} to string wave speed {{v = sqrt(T / μ)}}.",
          "How does {{sqrt(T)}} change when {{T}} increases by a factor of 4?",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Open–closed pipe harmonics",
        question:
          "A cylindrical pipe of length 0.50 m is closed at one end and open at the other. Taking the speed of sound in air as 340 m s⁻¹, what is the frequency of its 3rd harmonic?",
        options: ["170 Hz", "340 Hz", "510 Hz", "680 Hz"],
        answerIndex: 2,
        explanation:
          "For an open–closed pipe, {{λ_1 = 4L = 2.0}} m, so the fundamental frequency is {{f_1 = 340 / 2.0 = 170}} Hz. The 3rd harmonic (the second allowed resonant mode) is {{f_3 = 3 f_1 = 510}} Hz. Using {{2 f_1 = 340}} Hz forgets that even harmonics cannot form.",
        hints: [
          "First find the fundamental frequency of an open–closed pipe using {{f_1 = v / (4L)}}.",
          "Multiply {{f_1}} by 3 to get the 3rd harmonic.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "standing-waves-resonance",
        strategy: "Boundary conditions in pipes",
        question:
          "Pipe X is open at both ends and has fundamental frequency {{f_X}}. Pipe Y has the exact same length {{L}} in the same room but is closed at one end, with fundamental frequency {{f_Y}}. How are {{f_X}} and {{f_Y}} related?",
        options: [
          "{{f_X = (1/2) f_Y}}",
          "{{f_X = f_Y}}",
          "{{f_X = 4 f_Y}}",
          "{{f_X = 2 f_Y}}",
        ],
        answerIndex: 3,
        explanation:
          "For the open–open pipe, {{f_X = v / (2L)}}. For the open–closed pipe of equal length, {{f_Y = v / (4L)}}. Therefore {{f_X / f_Y = 2}}, meaning the open–open pipe sounds an octave higher ({{f_X = 2 f_Y}}).",
        hints: [
          "Compare the fundamental wavelength {{λ_1}} of an open–open pipe ({{2L}}) with an open–closed pipe ({{4L}}).",
          "At fixed wave speed {{v}}, halving {{λ}} doubles {{f}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "standing-waves-resonance",
        strategy: "Effect of damping on resonance",
        question:
          "A driven mass–spring oscillator initially experiences light damping. When fluid damping is increased to a moderate level, how does its amplitude versus driving-frequency resonance curve change?",
        options: [
          "Peak amplitude falls, the curve broadens, and peak frequency shifts slightly lower.",
          "Peak amplitude rises, the curve narrows, and peak frequency shifts slightly higher.",
          "Peak amplitude falls, the curve narrows, and peak frequency remains exactly constant.",
          "Peak amplitude stays unchanged, the curve broadens, and peak frequency shifts higher.",
        ],
        answerIndex: 0,
        explanation:
          "Increasing resistive damping dissipates more energy per cycle, lowering the maximum amplitude across all driving frequencies, broadening the resonance response, and shifting the peak frequency slightly below the undamped natural frequency {{f_0}}.",
        hints: [
          "Does stronger friction/drag make the resonant amplitude taller or shorter?",
          "Recall how damping affects peak height, curve width, and peak position relative to {{f_0}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Qualitative moving-source wavefronts",
        question:
          "An emergency vehicle sounds a constant-frequency siren while driving steadily toward a stationary pedestrian. Compared with when the vehicle is parked, what does the pedestrian measure?",
        options: [
          "Longer wavelength and higher frequency in the air.",
          "Shorter wavelength and higher frequency in the air.",
          "Unchanged wavelength and higher frequency in the air.",
          "Shorter wavelength and lower frequency in the air.",
        ],
        answerIndex: 1,
        explanation:
          "Because the source chases its own emitted wavefronts, successive crests are crowded closer together in front of it (shorter wavelength {{λ'}}). Since sound speed {{v}} in air is unchanged, {{f' = v / λ'}} increases. Unchanged wavelength only applies to a moving observer.",
        hints: [
          "Picture circular wavefronts emitted by a source moving toward the listener.",
          "Are wavefronts ahead of the source compressed or stretched?",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Astronomical EM Doppler shift",
        question:
          "A laboratory absorption line of wavelength 500.0 nm is observed at 505.0 nm in the spectrum of a distant galaxy. What is the radial velocity of the galaxy relative to Earth ({{c = 3.00 * 10^8}} m s⁻¹)?",
        options: [
          "{{3.0 * 10^6}} m s⁻¹ approaching Earth",
          "{{1.5 * 10^6}} m s⁻¹ receding from Earth",
          "{{3.0 * 10^6}} m s⁻¹ receding from Earth",
          "{{6.0 * 10^6}} m s⁻¹ approaching Earth",
        ],
        answerIndex: 2,
        explanation:
          "Because {{λ' > λ_0}}, the light is redshifted and the galaxy is receding. Using {{Δλ / λ_0 ≈ v / c}}: {{v = (5.0 / 500.0) * 3.00 * 10^8 = 3.0 * 10^6}} m s⁻¹ away from Earth.",
        hints: [
          "Does an increase from 500.0 nm to 505.0 nm represent redshift (receding) or blueshift (approaching)?",
          "Apply {{v = c (Δλ / λ_0)}} with {{Δλ = 5.0}} nm.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Wavefront pivoting at a speed boundary",
        question:
          "Plane water waves in a ripple tank cross obliquely from deep water (higher wave speed) into shallow water (lower wave speed). How do the wavefront spacing and ray direction change in the shallow region?",
        options: [
          "Wavefronts spread further apart and the ray bends towards the normal.",
          "Wavefronts move closer together and the ray bends away from the normal.",
          "Wavefront spacing stays unchanged and the ray bends towards the normal.",
          "Wavefronts move closer together and the ray bends towards the normal.",
        ],
        answerIndex: 3,
        explanation:
          "Frequency stays fixed by the wave source, so lower wave speed in shallow water shortens the wavelength ({{v = f λ}}), moving consecutive wavefronts closer together. Because the edge of each wavefront hitting shallow water slows first, the perpendicular ray bends towards the normal. Assuming slower speed bends a ray away from the normal reverses Snell's law.",
        hints: [
          "With constant frequency {{f}}, what happens to wavelength {{λ}} when wave speed {{v}} drops?",
          "Entering a slower medium always swings the ray towards or away from the normal?",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Snell's law in wave-speed form",
        question:
          "A light beam travels at {{2.25 * 10^8}} m s⁻¹ in liquid X and {{1.80 * 10^8}} m s⁻¹ in solid Y. When a ray crosses from liquid X into solid Y with {{sin θ_1 = 0.60}}, what is {{sin θ_2}} inside solid Y?",
        options: ["0.48", "0.75", "0.36", "0.30"],
        answerIndex: 0,
        explanation:
          "From Snell's law, {{(sin θ_2) / (sin θ_1) = v_2 / v_1}}. Substituting gives {{sin θ_2 = 0.60 * (1.80 / 2.25) = 0.60 * 0.80 = 0.48}}. Inverting the speed ratio ({{2.25 / 1.80}}) produces the trap value 0.75, which would imply bending away from the normal despite slowing down.",
        hints: [
          "Use the speed ratio form of Snell's law: {{(sin θ_2) / (sin θ_1) = v_2 / v_1}}.",
          "Since light slows down entering solid Y, check that {{sin θ_2}} is smaller than 0.60.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Node-to-antinode spacing equals λ / 4",
        question:
          "A taut horizontal cord vibrates in a standing wave at frequency 50 Hz. The distance measured from a node to the nearest adjacent antinode is 0.15 m. What is the wave speed along the cord?",
        options: ["7.5 m s⁻¹", "15 m s⁻¹", "30 m s⁻¹", "60 m s⁻¹"],
        answerIndex: 2,
        explanation:
          "The spacing between a node and an adjacent antinode is one quarter-wavelength ({{λ / 4 = 0.15}} m), so {{λ = 0.60}} m. Using {{v = f λ}} gives {{v = 50 * 0.60 = 30}} m s⁻¹. Confusing node-to-antinode spacing with {{λ / 2}} gives half the speed (15 m s⁻¹).",
        hints: [
          "Recall that adjacent nodes are {{λ / 2}} apart, so a node to its nearest antinode is {{λ / 4}}.",
          "Multiply 0.15 m by 4 to find {{λ}}, then apply {{v = f λ}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Observed blueshifted wavelength of an approaching star",
        question:
          "A blue spectral emission line has laboratory wavelength 480.0 nm. A telescope observes this same line from a star rushing directly toward Earth at {{1.50 * 10^6}} m s⁻¹ ({{c = 3.00 * 10^8}} m s⁻¹). What wavelength does the telescope record?",
        options: ["482.4 nm", "477.6 nm", "475.2 nm", "478.8 nm"],
        answerIndex: 1,
        explanation:
          "From {{Δλ / λ_0 ≈ v / c}}, the wavelength shift magnitude is {{Δλ = 480.0 * (1.50 * 10^6) / (3.00 * 10^8) = 480.0 * 0.0050 = 2.4}} nm. Because the star approaches Earth, the light is blueshifted to a shorter wavelength: {{λ' = 480.0 - 2.4 = 477.6}} nm. Adding 2.4 nm to obtain 482.4 nm applies redshift instead of blueshift.",
        hints: [
          "Compute the shift magnitude {{Δλ = λ_0 (v / c)}}.",
          "Does an approaching star produce a blueshift (subtract {{Δλ}}) or a redshift (add {{Δλ}})?",
        ],
      },
      {
        id: "c2-wave-phenomena-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Moving observer leaves wavelength in air unchanged",
        question:
          "A stationary harbour foghorn emits sound waves of wavelength {{λ_0}} and frequency {{f_0}} in still air. A motorboat speeds directly away from the foghorn. What does a passenger on the boat measure for the sound wavelength in air and the observed frequency?",
        options: [
          "Wavelength longer than {{λ_0}} and frequency lower than {{f_0}}.",
          "Wavelength shorter than {{λ_0}} and frequency lower than {{f_0}}.",
          "Wavelength equal to {{λ_0}} and frequency higher than {{f_0}}.",
          "Wavelength equal to {{λ_0}} and frequency lower than {{f_0}}.",
        ],
        answerIndex: 3,
        explanation:
          "Because the source is stationary in air, consecutive emitted wavefronts remain equally spaced at wavelength {{λ_0}}. Moving away from the foghorn makes the passenger intercept fewer wavefronts per second, lowering the observed frequency below {{f_0}}. Claiming the wavelength increases confuses a receding observer with a receding source.",
        hints: [
          "Can the motion of a listener alter the spacing of wavefronts already travelling through still air?",
          "When moving away from incoming crests, do you cross more or fewer crests per second?",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: SL + HL Mix (15 MCQs — answerIndex spread: 0×4, 1×3, 2×4, 3×4)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-m2",
    title: "MCQ Set 2 · Wave Phenomena, Resonance & Redshift (SL + HL Mix)",
    level: "SL",
    questions: [
      {
        id: "c2-wave-phenomena-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Normal vs boundary angle check",
        question:
          "A laser ray in air ({{n = 1.00}}) strikes a calm water surface ({{n = 1.33}}) at an angle of 35° to the **surface** of the water. Which expression equals {{sin θ_2}} for the refracted ray in water?",
        options: [
          "{{(sin 35°) / 1.33}}",
          "{{1.33 sin 35°}}",
          "{{(sin 55°) / 1.33}}",
          "{{1.33 sin 55°}}",
        ],
        answerIndex: 2,
        explanation:
          "Angles in Snell's law are measured to the normal, not the surface: {{θ_1 = 90° - 35° = 55°}}. Therefore {{1.00 sin 55° = 1.33 sin θ_2}}, giving {{sin θ_2 = (sin 55°) / 1.33}}. Plugging 35° directly into Snell's law is the most common exam error.",
        hints: [
          "Notice that 35° is measured to the water *surface*, not to the normal!",
          "Find {{θ_1 = 90° - 35°}}, then apply {{n_1 sin θ_1 = n_2 sin θ_2}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "White-light double-slit superposition",
        question:
          "White light replaces a monochromatic laser in Young's double-slit experiment. What pattern is observed near the centre of the screen?",
        options: [
          "A white central maximum flanked by spectra with violet closest to the centre.",
          "A white central maximum flanked by spectra with red closest to the centre.",
          "A dark central minimum flanked by bright white fringes of equal spacing.",
          "A continuous rainbow across the centre with no distinct bright maximum.",
        ],
        answerIndex: 0,
        explanation:
          "At the centre, path difference is zero for every wavelength, so all colours interfere constructively to form a white fringe. Since {{s = λ D / d}}, violet (shortest {{λ}}) has the smallest fringe spacing and appears closest to the centre while red sits further out.",
        hints: [
          "What is the path difference at the exact midpoint of the screen for every colour?",
          "Using {{s = λ D / d}}, which colour has the smallest spacing {{s}} from the centre?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Wavelength change in a refractive medium",
        question:
          "A double-slit apparatus produces fringes spaced 5.0 mm apart in air. The entire setup is then immersed in a clear liquid of refractive index 1.25. What is the new fringe spacing?",
        options: ["6.25 mm", "5.0 mm", "3.2 mm", "4.0 mm"],
        answerIndex: 3,
        explanation:
          "Inside a medium of refractive index {{n = 1.25}}, the frequency is unchanged so wavelength shrinks to {{λ' = λ / n}}. Because {{s = λ D / d}}, fringe spacing shrinks by the same factor: {{s' = 5.0 / 1.25 = 4.0}} mm.",
        hints: [
          "How does light wavelength change when moving from air into a medium of refractive index {{n = 1.25}}?",
          "Substitute {{λ' = λ / 1.25}} into {{s = λ D / d}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Single-slit central maximum full width",
        question:
          "Monochromatic light of wavelength 600 nm passes through a single slit of width 0.12 mm. What is the angular width of the entire **central maximum**?",
        options: ["0.0050 rad", "0.010 rad", "0.020 rad", "0.0025 rad"],
        answerIndex: 1,
        explanation:
          "The first diffraction minimum lies at {{θ = λ / b = (600 * 10^(-9)) / (0.12 * 10^(-3)) = 0.0050}} rad on each side of centre. The full angular width of the central maximum from {{-θ}} to {{+θ}} is {{2θ = 0.010}} rad. Stopping at 0.0050 rad gives only the half-width.",
        hints: [
          "Remember {{θ = λ / b}} gives the angle from the centre to the *first* minimum (the half-width).",
          "Double {{θ}} to obtain the full angular width of the central maximum.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "single-slit-grating-hl",
        strategy: "Inverse slit-width scaling",
        question:
          "A laser illuminates a single slit of width {{b}}, projecting a diffraction pattern onto a distant screen. If {{b}} is halved while laser intensity and wavelength stay constant, how do the central maximum width and central peak intensity change?",
        options: [
          "Central width halves and central peak intensity increases.",
          "Central width halves and central peak intensity decreases.",
          "Central width doubles and central peak intensity increases.",
          "Central width doubles and central peak intensity decreases.",
        ],
        answerIndex: 3,
        explanation:
          "Central maximum width is {{2 λ D / b}}, which doubles when {{b}} is halved. Meanwhile, halving the slit width admits half as much total power and spreads it over twice the area, so the central peak intensity drops sharply (to one-quarter of its original value).",
        hints: [
          "Check how {{θ = λ / b}} responds when {{b}} becomes {{b / 2}}.",
          "Think about both the reduced power entering a narrower slit and the wider spread on the screen.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "single-slit-grating-hl",
        strategy: "Missing order ratio d/b",
        question:
          "In a modulated double-slit experiment, the slit separation is {{d = 0.25}} mm and each individual slit has width {{b = 0.050}} mm. Which double-slit interference order is the first missing order?",
        options: ["{{n = 2}}", "{{n = 4}}", "{{n = 5}}", "{{n = 6}}"],
        answerIndex: 2,
        explanation:
          "A missing order occurs when a double-slit maximum ({{d sin θ = n λ}}) coincides with the first single-slit minimum ({{b sin θ = λ}}), giving {{n = d / b = 0.25 / 0.050 = 5}}. Subtracting 1 confuses missing order with the highest visible order inside the central envelope ({{n = 4}}).",
        hints: [
          "Equate the double-slit maximum condition {{sin θ = n λ / d}} with the first single-slit minimum {{sin θ = λ / b}}.",
          "Compute the ratio {{d / b}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Diffraction grating equation",
        question:
          "A monochromatic laser strikes a diffraction grating of slit spacing {{d = 2.00 * 10^(-6)}} m at normal incidence. The 1st-order bright spot is measured at {{θ = 18.0°}} ({{sin 18.0° = 0.309}}). What is the wavelength of the laser?",
        options: ["618 nm", "309 nm", "650 nm", "485 nm"],
        answerIndex: 0,
        explanation:
          "Applying {{n λ = d sin θ}} with {{n = 1}}: {{λ = 2.00 * 10^(-6) * 0.309 = 6.18 * 10^(-7)}} m = 618 nm. Dividing by 2 mistakenly yields the 2nd-order value 309 nm.",
        hints: [
          "Use {{n λ = d sin θ}} with {{n = 1}}.",
          "Convert the result from metres into nanometres ({{1 nm = 10^(-9) m}}).",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "standing-waves-resonance",
        strategy: "Ratio of consecutive pipe resonances",
        question:
          "Two consecutive resonant frequencies of an air-filled pipe are measured to be 300 Hz and 400 Hz. What type of pipe is it, and what is its fundamental frequency?",
        options: [
          "Open–closed pipe with fundamental frequency 100 Hz.",
          "Open–open pipe with fundamental frequency 100 Hz.",
          "Open–closed pipe with fundamental frequency 50 Hz.",
          "Open–open pipe with fundamental frequency 150 Hz.",
        ],
        answerIndex: 1,
        explanation:
          "The ratio of the two consecutive resonances is {{300 / 400 = 3 / 4}}. Because even harmonics (such as the 4th) are present, the pipe must be open at both ends (open–open). Its fundamental frequency is the spacing {{Δf = 400 - 300 = 100}} Hz.",
        hints: [
          "Simplify the fraction {{300 / 400}} to identify which harmonics these are.",
          "Can an open–closed pipe produce an even harmonic like the 4th harmonic?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "standing-waves-resonance",
        strategy: "Displacement vs pressure nodes",
        question:
          "A standing sound wave resonates inside an organ pipe that is closed at one end and open at the other. Which pair of conditions exists at the **closed** end?",
        options: [
          "Displacement antinode and pressure node.",
          "Displacement antinode and pressure antinode.",
          "Displacement node and pressure antinode.",
          "Displacement node and pressure node.",
        ],
        answerIndex: 2,
        explanation:
          "Air molecules cannot move into the rigid barrier, so the closed end is a **displacement node**. Because air alternately piles up against and pulls away from the closed barrier, pressure fluctuates maximally there—making it a **pressure antinode**.",
        hints: [
          "Can air particles vibrate back and forth through a solid closed wall?",
          "Where air particles crowd together and pull apart against a wall, is pressure variation zero or maximum?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "standing-waves-resonance",
        strategy: "Phase across standing-wave nodes",
        question:
          "A string of length {{L}} fixed at both ends vibrates in its 3rd harmonic. Point P lies at {{L / 6}} from the left end and point Q lies at {{L / 2}}. What is the phase difference between the oscillations of P and Q?",
        options: ["0 rad", "{{π / 2}} rad", "{{2π / 3}} rad", "{{π}} rad"],
        answerIndex: 3,
        explanation:
          "In the 3rd harmonic, nodes occur at {{0, L/3, 2L/3, L}}. Point P ({{L/6}}) sits in the first loop while point Q ({{L/2}}) sits in the adjacent second loop, separated by the node at {{L/3}}. Points in adjacent loops oscillate in exact antiphase: {{π}} rad.",
        hints: [
          "Locate the nodes of the 3rd harmonic along length {{L}} (every {{L / 3}}).",
          "Count how many nodes lie between {{x = L/6}} and {{x = L/2}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "standing-waves-resonance",
        strategy: "Damping regimes",
        question:
          "A vehicle shock absorber is tuned so that after hitting a pothole, the car body returns to its equilibrium height in the shortest possible time without overshooting or bouncing. Which type of damping is used?",
        options: [
          "Critical damping",
          "Light damping",
          "Heavy damping",
          "Undamped oscillation",
        ],
        answerIndex: 0,
        explanation:
          "Critical damping returns a displaced system to equilibrium in the minimum time without oscillating past equilibrium. Heavy damping also avoids oscillation but returns much more slowly, whereas light damping causes multiple bounces.",
        hints: [
          "Eliminate regimes that allow bouncing (oscillation).",
          "Between overdamping and critical damping, which returns to rest faster?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Radial velocity component in EM Doppler",
        question:
          "A binary star moves in a circular orbit viewed edge-on from Earth, causing its spectral lines to shift periodically between red and blue. At which point in its orbit is the **redshift** greatest?",
        options: [
          "When the star moves directly across the line of sight at maximum speed.",
          "When the star moves directly toward Earth along the line of sight.",
          "When the star moves directly away from Earth along the line of sight.",
          "When the star passes directly behind its companion star along the line of sight.",
        ],
        answerIndex: 2,
        explanation:
          "Redshift depends on the radial velocity component directed away from the observer. When the star moves directly away from Earth along the line of sight, its recession speed reaches maximum and redshift peaks; when moving perpendicular to the line of sight, the classical radial Doppler shift is zero.",
        hints: [
          "Does redshift correspond to motion toward Earth, away from Earth, or perpendicular to the line of sight?",
          "At which orbital position is the recession velocity component largest?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Reflected EM wave double Doppler shift",
        question:
          "A stationary police radar gun emits 10.0 GHz microwaves that reflect off a car approaching directly at 30.0 m s⁻¹. Using the double-shift relation {{Δf / f ≈ (2 v) / c}} ({{c = 3.00 * 10^8}} m s⁻¹), what is the frequency shift {{Δf}} of the reflected signal?",
        options: ["0.50 kHz", "1.0 kHz", "4.0 kHz", "2.0 kHz"],
        answerIndex: 3,
        explanation:
          "Because the moving car both receives and re-emits the microwaves, the shift doubles: {{Δf = (10.0 * 10^9) * (2 * 30.0) / (3.00 * 10^8) = 2000}} Hz = 2.0 kHz. Omitting the reflection factor of 2 gives the trap answer 1.0 kHz.",
        hints: [
          "Convert 10.0 GHz to {{10.0 * 10^9}} Hz.",
          "Substitute directly into {{Δf = f (2v / c)}}—don't drop the factor of 2 for reflection!",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Moving source receding",
        question:
          "A train sounding a 500 Hz horn moves directly away from a stationary observer on a platform at 34 m s⁻¹. Taking the speed of sound in air as 340 m s⁻¹, what frequency does the observer hear?",
        options: ["450 Hz", "455 Hz", "550 Hz", "556 Hz"],
        answerIndex: 1,
        explanation:
          "For a receding source, {{f' = f (v / (v + u_s)) = 500 * (340 / (340 + 34)) = 500 * (340 / 374) = 454.5}} Hz ≈ 455 Hz. Using the moving-observer formula {{500 * (340 - 34) / 340}} incorrectly gives 450 Hz.",
        hints: [
          "Because the *source* is moving away, {{u_s}} goes in the denominator with a plus sign so {{f' < f}}.",
          "Calculate {{500 * 340 / 374}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Moving observer approaching",
        question:
          "A stationary warning siren emits a 440 Hz tone in air ({{v = 340}} m s⁻¹). A cyclist rides directly toward the siren at 17 m s⁻¹. What frequency does the cyclist hear, and how does the sound wavelength in air compare with its stationary value?",
        options: [
          "462 Hz, with wavelength in air unchanged.",
          "463 Hz, with wavelength in air shortened.",
          "418 Hz, with wavelength in air unchanged.",
          "462 Hz, with wavelength in air shortened.",
        ],
        answerIndex: 0,
        explanation:
          "For a moving observer approaching a stationary source, {{f' = f ((v + u_o) / v) = 440 * (357 / 340) = 462}} Hz. Because the source is stationary in the air, the spacing between emitted wavefronts (the wavelength in air) is completely unchanged.",
        hints: [
          "Use the moving-observer formula {{f' = f ((v + u_o) / v)}}.",
          "Does the motion of a listener change the physical spacing of wavefronts travelling through the air?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Refractive-index direction requirement for TIR",
        question:
          "A ray of light travels through water ({{n_1 = 1.33}}) toward a flat glass plate ({{n_2 = 1.52}}) at a grazing incidence angle of 85° to the normal. What happens to the light ray at the water–glass boundary?",
        options: [
          "It undergoes total internal reflection because 85° exceeds the critical angle.",
          "It partially reflects and refracts into the glass, bending towards the normal.",
          "It refracts into the glass, bending away from the normal along the boundary.",
          "It passes straight into the glass undeflected because the angle nears 90°.",
        ],
        answerIndex: 1,
        explanation:
          "Total internal reflection can occur only from an optically denser to a less dense medium ({{n_1 > n_2}}). Here light enters optically denser glass ({{n_2 > n_1}}), so no critical angle exists: the ray slows down and refracts towards the normal ({{θ_2 = 60.7°}}) alongside partial reflection. Assuming any steep incidence angle causes TIR is a classic misconception.",
        hints: [
          "Compare {{n_1 = 1.33}} with {{n_2 = 1.52}} before checking for total internal reflection.",
          "Can {{sin θ_c = n_2 / n_1}} have a real solution when {{n_2 > n_1}}?",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Converting phase difference to path difference",
        question:
          "Two coherent sources oscillating in phase emit microwaves of wavelength 2.4 cm. At a detector P, the phase difference between the arriving waves is {{5 π}} rad. What is the path difference at P, and what interference occurs?",
        options: [
          "12.0 cm, producing constructive interference.",
          "6.0 cm, producing constructive interference.",
          "12.0 cm, producing destructive interference.",
          "6.0 cm, producing destructive interference.",
        ],
        answerIndex: 3,
        explanation:
          "One full wavelength corresponds to {{2 π}} rad of phase, so {{Δ / λ = (5 π) / (2 π) = 2.5}}, giving {{Δ = 2.5 * 2.4 = 6.0}} cm. An odd multiple of {{π}} rad (half-integer wavelengths) produces destructive interference. Dividing by {{π}} instead of {{2 π}} gives the wrong path difference of 12.0 cm.",
        hints: [
          "Recall that a path difference of one full wavelength {{λ}} equals {{2 π}} rad of phase difference.",
          "Check whether {{(5 π) / (2 π)}} is an integer or a half-integer.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Proportional scaling of single-slit width with λ",
        question:
          "A single slit of fixed width {{b}} is illuminated first by violet light ({{λ_V = 420}} nm) and then by red light ({{λ_R = 630}} nm) on the same distant screen. What is the ratio of the red central maximum width to the violet central maximum width?",
        options: ["1.5", "0.67", "2.25", "3.0"],
        answerIndex: 0,
        explanation:
          "The linear width of a single-slit central maximum is {{W = (2 λ D)/b}}, which is directly proportional to {{λ}} at fixed {{b}} and {{D}}. Thus {{W_R / W_V = 630 / 420 = 1.5}}. Inverting the ratio gives 0.67, while squaring the wavelength ratio mistakenly yields 2.25.",
        hints: [
          "Write the formula for the central maximum width {{2 λ D / b}}.",
          "Take the ratio {{W_R / W_V}} so that {{2}}, {{D}}, and {{b}} cancel.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "standing-waves-resonance",
        strategy: "Geometry locks standing-wave wavelength in a pipe",
        question:
          "An organ pipe open at both ends resonates at its fundamental mode in a cool concert hall. When the hall warms up, the speed of sound in air increases by 2.5% while the pipe's length stays virtually constant. How do the fundamental wavelength and fundamental frequency change?",
        options: [
          "Fundamental wavelength increases by 2.5% and frequency stays unchanged.",
          "Fundamental wavelength decreases by 2.5% and frequency increases by 2.5%.",
          "Fundamental wavelength stays unchanged and frequency increases by 2.5%.",
          "Both fundamental wavelength and frequency increase by 2.5%.",
        ],
        answerIndex: 2,
        explanation:
          "The fundamental wavelength of an open–open pipe is locked strictly by its boundary geometry ({{λ_1 = 2L}}), so it remains unchanged. By {{f_1 = v / (2L)}}, raising sound speed {{v}} by 2.5% raises the fundamental frequency by 2.5%. Assuming frequency stays fixed while {{λ}} stretches applies to refraction of a driven progressive wave, not a pipe's natural standing mode.",
        hints: [
          "What determines the fundamental wavelength {{λ_1 = 2L}} of an open–open pipe: air temperature or pipe length?",
          "Once {{λ_1}} is fixed, use {{f_1 = v / λ_1}} to see how faster sound speed affects {{f_1}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Inverting moving-observer receding equation",
        question:
          "A jogger running directly away from a stationary 850 Hz alarm hears a frequency of 835 Hz in still air ({{v = 340}} m s⁻¹). At what speed is the jogger running?",
        options: ["3.0 m s⁻¹", "6.0 m s⁻¹", "6.1 m s⁻¹", "15 m s⁻¹"],
        answerIndex: 1,
        explanation:
          "For an observer receding from a stationary source, {{f' = f ((v - u_o) / v)}}, so {{(v - u_o) / v = 835 / 850}} and {{u_o / 340 = 15 / 850}}, yielding {{u_o = 6.0}} m s⁻¹. Mistakenly applying the receding-source equation {{f' = f v / (v + u_s)}} gives 6.1 m s⁻¹, and equating {{Δf}} directly to speed gives 15 m s⁻¹.",
        hints: [
          "Identify who is moving (the observer) and write {{f' = f ((v - u_o) / v)}}.",
          "Rearrange to {{u_o = v (1 - f' / f) = v (Δf / f)}}.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: HL Focus (15 MCQs — answerIndex spread: 0×3, 1×4, 2×4, 3×4)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-m3",
    title: "MCQ Set 3 · Diffraction Gratings, Modulation & Doppler (HL Focus)",
    level: "HL",
    questions: [
      {
        id: "c2-wave-phenomena-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "single-slit-grating-hl",
        strategy: "Maximum grating order floor(d/λ)",
        question:
          "Monochromatic green light of wavelength 550 nm is incident normally on a diffraction grating ruled with 400 lines per mm. What is the highest integer order maximum observable?",
        options: ["2", "3", "5", "4"],
        answerIndex: 3,
        explanation:
          "First find the slit spacing: {{d = 1 / (4.00 * 10^5) = 2.50 * 10^(-6)}} m = 2500 nm. Setting {{sin θ <= 1}} gives {{n <= d / λ = 2500 / 550 = 4.55}}. Rounding down (since {{n = 5}} would require {{sin θ > 1}}) yields {{n_max = 4}}.",
        hints: [
          "Convert 400 lines mm⁻¹ to lines m⁻¹, then take the reciprocal to find {{d}}.",
          "Compute {{d / λ}} and round **down** to the nearest integer.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "single-slit-grating-hl",
        strategy: "Effect of illuminating more slits N",
        question:
          "A laser beam of fixed intensity is expanded so that it illuminates twice as many slits on the *same* diffraction grating (unchanged spacing {{d}} and wavelength {{λ}}). How do the principal maxima change?",
        options: [
          "Angles double; peaks become wider and twice as intense.",
          "Angles stay unchanged; peaks become narrower and four times as intense.",
          "Angles halve; peaks become narrower and twice as intense.",
          "Angles stay unchanged; peaks keep the same width and double in intensity.",
        ],
        answerIndex: 1,
        explanation:
          "Because {{d}} and {{λ}} are unchanged, {{n λ = d sin θ}} gives identical angles. Doubling the number of illuminated slits {{N}} doubles the resultant wave amplitude at every principal maximum, multiplying peak intensity by {{2^2 = 4}}, while making the maxima sharper (narrower).",
        hints: [
          "Does {{n λ = d sin θ}} depend on the number of illuminated slits {{N}}?",
          "Recall how resultant amplitude ({{∝ N}}) relates to peak intensity ({{I ∝ A^2}}).",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "single-slit-grating-hl",
        strategy: "White-light grating dispersion",
        question:
          "White light (400 nm violet to 700 nm red) strikes a diffraction grating normally. Which statement correctly describes the resulting interference pattern?",
        options: [
          "The central maximum is violet, and higher orders bend violet more than red.",
          "The central maximum is white, and higher orders bend violet more than red.",
          "The central maximum is white, and higher orders bend red more than violet.",
          "All orders appear white because every wavelength satisfies the same equation.",
        ],
        answerIndex: 2,
        explanation:
          "At {{n = 0}}, {{θ = 0°}} for every wavelength, producing a white central beam. For {{n >= 1}}, {{sin θ = (n λ) / d}}, so longer-wavelength red light diffracts through a **larger** angle than shorter-wavelength violet light (the reverse of a glass prism).",
        hints: [
          "Check {{θ}} at {{n = 0}} for all wavelengths.",
          "From {{sin θ = (n λ) / d}}, does larger {{λ}} give a larger or smaller diffraction angle?",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "single-slit-grating-hl",
        strategy: "Spectral overlap condition n λ",
        question:
          "White light spanning 400 nm (violet) to 700 nm (red) passes normally through a fine diffraction grating. Where does spectral overlap between adjacent orders first occur?",
        options: [
          "3rd-order violet overlaps 2nd-order red.",
          "2nd-order violet overlaps 1st-order red.",
          "4th-order violet overlaps 3rd-order red.",
          "5th-order violet overlaps 4th-order red.",
        ],
        answerIndex: 0,
        explanation:
          "Order {{n}} violet overlaps order {{n - 1}} red whenever {{n λ_violet < (n - 1) λ_red}}, i.e., {{400 n < 700 (n - 1)}}. For {{n = 2}}: {{800 > 700}} (no overlap). For {{n = 3}}: {{1200 < 1400}} (overlap occurs!). Thus 3rd-order violet falls at a smaller angle than 2nd-order red.",
        hints: [
          "Compare {{n λ}} for violet (400 nm) with {{(n - 1) λ}} for red (700 nm).",
          "Test {{n = 2}} ({{800}} vs {{700}}) and then {{n = 3}} ({{1200}} vs {{1400}}).",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Counting fringes inside central envelope",
        question:
          "A double-slit aperture has slit separation {{d}} equal to exactly 4 times each individual slit width {{b}} ({{d / b = 4}}). How many bright interference fringes appear strictly inside the central single-slit diffraction maximum?",
        options: ["4", "6", "7", "9"],
        answerIndex: 2,
        explanation:
          "Because {{d / b = 4}}, orders {{n = ±4}} fall on the first single-slit minima and are missing. The visible bright fringes inside the central envelope are {{n = -3, -2, -1, 0, +1, +2, +3}}, giving {{2(4) - 1 = 7}} fringes in total. Forgetting the central {{n = 0}} fringe yields 6.",
        hints: [
          "Which order {{n}} lands on the first single-slit zero when {{d / b = 4}}?",
          "List every integer order from {{-(n - 1)}} through 0 to {{+(n - 1)}} and count them all.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Coinciding grating orders",
        question:
          "Two wavelengths {{λ_1}} and {{λ_2}} illuminate a diffraction grating simultaneously. The 2nd-order maximum of {{λ_1 = 600}} nm coincides at the exact same angle as the 3rd-order maximum of {{λ_2}}. What is {{λ_2}}?",
        options: ["900 nm", "450 nm", "300 nm", "400 nm"],
        answerIndex: 3,
        explanation:
          "At the same diffraction angle {{θ}}, {{d sin θ}} is identical for both wavelengths: {{2 λ_1 = 3 λ_2}}. Therefore {{λ_2 = (2 * 600) / 3 = 400}} nm. Inverting the ratio gives the distractor 900 nm.",
        hints: [
          "Write {{n λ = d sin θ}} for both wavelengths at the same angle {{θ}}.",
          "Equate {{2 λ_1 = 3 λ_2}} and solve for {{λ_2}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Higher-order single-slit minima",
        question:
          "Light of wavelength 500 nm passes through a single slit of width 0.25 mm onto a screen 3.0 m away. What is the linear distance along the screen from the centre of the central maximum to the **2nd dark minimum**?",
        options: ["6.0 mm", "12 mm", "18 mm", "24 mm"],
        answerIndex: 1,
        explanation:
          "The {{m}}-th single-slit minimum occurs at {{θ_m ≈ (m λ)/b}}. For {{m = 2}}, {{y_2 = (2 λ D)/b = (2 * 500 * 10^(-9) * 3.0)/(0.25 * 10^(-3)) = 0.012}} m = 12 mm. Computing only the 1st minimum gives 6.0 mm.",
        hints: [
          "Single-slit dark minima sit at {{y_m = (m λ D)/b}} for {{m = 1, 2, 3, ...}}.",
          "Substitute {{m = 2}} carefully in SI metres.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Non-linearity of sin θ in gratings",
        question:
          "Monochromatic light passes normally through a diffraction grating and produces its 1st-order maximum at {{θ_1 = 20.0°}}. What is the diffraction angle {{θ_2}} of the 2nd-order maximum?",
        options: ["43.2°", "40.0°", "38.6°", "46.8°"],
        answerIndex: 0,
        explanation:
          "Because {{sin θ_n = (n λ) / d}}, we have {{sin θ_2 = 2 sin θ_1 = 2 sin 20.0° = 0.6840}}, giving {{θ_2 = 43.2°}}. Simply doubling the angle to 40.0° wrongly assumes the small-angle approximation holds at large angles.",
        hints: [
          "Never double {{θ}} directly for a diffraction grating—double {{sin θ}} instead!",
          "Find {{sin θ_2 = 2 sin 20.0°}}, then take {{arcsin}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Stretched wavelength behind moving source",
        question:
          "A loudspeaker emitting 340 Hz sound moves straight away from a stationary microphone at 20 m s⁻¹ in air where sound speed is 340 m s⁻¹. What is the wavelength of the sound waves arriving at the microphone?",
        options: ["0.94 m", "1.00 m", "1.12 m", "1.06 m"],
        answerIndex: 3,
        explanation:
          "Behind a receding source, each wavefront is stretched by {{u_s T = u_s / f}}, giving {{λ' = (v + u_s) / f = (340 + 20) / 340 = 1.06}} m. Using {{v - u_s}} computes the compressed wavelength ahead of the speaker (0.94 m).",
        hints: [
          "Wavefronts behind a receding source are stretched: {{λ' = (v + u_s) / f}}.",
          "Substitute {{v = 340}}, {{u_s = 20}}, and {{f = 340}} Hz.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Asymmetry of mechanical Doppler effect",
        question:
          "A whistle emits 600 Hz in still air ({{v = 340}} m s⁻¹). In Case X, the whistle moves at 40 m s⁻¹ toward a stationary listener (heard as {{f_X}}). In Case Y, the listener moves at 40 m s⁻¹ toward a stationary whistle (heard as {{f_Y}}). How do {{f_X}} and {{f_Y}} compare?",
        options: [
          "Both exceed 600 Hz, and {{f_X}} equals {{f_Y}}.",
          "Both exceed 600 Hz, and {{f_Y}} is greater than {{f_X}}.",
          "Both exceed 600 Hz, and {{f_X}} is greater than {{f_Y}}.",
          "Only {{f_X}} exceeds 600 Hz while {{f_Y}} equals 600 Hz.",
        ],
        answerIndex: 2,
        explanation:
          "For a moving source, {{f_X = 600 * (340 / 300) = 680}} Hz. For a moving observer, {{f_Y = 600 * (380 / 340) = 671}} Hz. Because sound travels relative to air, approaching at equal speed always gives a larger shift when the source moves ({{v / (v - u) > (v + u) / v}}).",
        hints: [
          "Calculate {{f_X = f v / (v - u)}} and {{f_Y = f (v + u) / v}} with {{u = 40}} and {{v = 340}}.",
          "Compare {{340 / 300}} with {{380 / 340}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Two-step ultrasound echo Doppler shift",
        question:
          "A hovering stationary bat emits a 40.0 kHz ultrasonic pulse in air ({{v = 340}} m s⁻¹). The pulse reflects off an insect flying directly toward the bat at 10.0 m s⁻¹. What frequency does the bat detect in the reflected echo?",
        options: ["41.2 kHz", "42.4 kHz", "37.7 kHz", "44.8 kHz"],
        answerIndex: 1,
        explanation:
          "First, the insect acts as an approaching observer: {{f_1 = 40.0 * (350 / 340)}} kHz. Immediately reflecting the pulse, the insect acts as an approaching source: {{f_2 = f_1 * (340 / 330) = 40.0 * (350 / 330) = 42.4}} kHz. Applying only a single shift yields 41.2 kHz.",
        hints: [
          "Treat the reflection in two steps: first insect as moving observer, then insect as moving source.",
          "Notice the two factors of {{v = 340}} cancel: {{f_echo = f ((v + u) / (v - u))}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Inverting moving-source Doppler equation",
        question:
          "A stationary roadside observer hears a frequency of 510 Hz from an approaching car whose horn has a rest frequency of 450 Hz. Taking the speed of sound as 340 m s⁻¹, what is the speed of the car?",
        options: ["25 m s⁻¹", "30 m s⁻¹", "45 m s⁻¹", "40 m s⁻¹"],
        answerIndex: 3,
        explanation:
          "Using {{f' = f (v / (v - u_s))}}: {{510 = 450 * (340 / (340 - u_s))}}, so {{340 - u_s = 340 * (450 / 510) = 300}} m s⁻¹, giving {{u_s = 40}} m s⁻¹. Using the moving-observer formula wrongly gives 45 m s⁻¹.",
        hints: [
          "Write {{510 = 450 * (340 / (340 - u_s))}}.",
          "Rearrange for {{340 - u_s = 340 * (450 / 510)}} before solving for {{u_s}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Ratio of extreme Doppler frequencies",
        question:
          "A buzzer emitting 600 Hz is whirled in a horizontal circle at a constant tangential speed of 17 m s⁻¹ in air ({{v = 340}} m s⁻¹). A distant stationary listener in the plane of the circle measures maximum frequency {{f_max}} and minimum frequency {{f_min}}. What is the ratio {{f_max / f_min}}?",
        options: ["1.05", "1.11", "1.16", "1.21"],
        answerIndex: 1,
        explanation:
          "At maximum approach {{f_max = f v / (v - u_s)}}, and at maximum recession {{f_min = f v / (v + u_s)}}. Dividing eliminates {{f}} and {{v}} in the numerator: {{f_max / f_min = (v + u_s) / (v - u_s) = 357 / 323 = 1.11}}.",
        hints: [
          "Write expressions for {{f_max}} (moving straight toward listener) and {{f_min}} (moving straight away).",
          "Take the ratio {{f_max / f_min}} and simplify algebraically before plugging in numbers.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Eliminating end correction in resonance tubes",
        question:
          "A 512 Hz tuning fork is held over a vertical water-filled resonance tube (an open–closed pipe). The first loud resonance occurs at air-column length 16.0 cm, and the next resonance occurs at 49.0 cm. What is the speed of sound in the tube?",
        options: ["338 m s⁻¹", "328 m s⁻¹", "348 m s⁻¹", "169 m s⁻¹"],
        answerIndex: 0,
        explanation:
          "Subtracting consecutive resonant lengths cancels the unknown end correction: {{L_2 - L_1 = λ / 2 = 49.0 - 16.0 = 33.0}} cm = 0.330 m, so {{λ = 0.660}} m. Therefore {{v = f λ = 512 * 0.660 = 338}} m s⁻¹. Using {{λ = 4 * 0.160}} fails to eliminate the end correction and gives 328 m s⁻¹.",
        hints: [
          "Why is {{49.0}} cm not quite {{3 * 16.0}} cm? Because of the open-end correction {{e}}!",
          "Subtract the two lengths: {{L_2 - L_1 = λ / 2}}, then compute {{v = f λ}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "single-slit-grating-hl",
        strategy: "Comparing two gratings via sin θ",
        question:
          "The same monochromatic laser illuminates two diffraction gratings in turn. Grating X has 300 lines mm⁻¹ and produces its 1st-order maximum at angle {{θ_X}}. Grating Y has 600 lines mm⁻¹ and produces its 1st-order maximum at angle {{θ_Y}}. Which relation is strictly true?",
        options: [
          "{{θ_Y = 2 θ_X}}",
          "{{sin θ_Y = (1/2) sin θ_X}}",
          "{{sin θ_Y = 2 sin θ_X}}",
          "{{tan θ_Y = 2 tan θ_X}}",
        ],
        answerIndex: 2,
        explanation:
          "Doubling the lines per mm halves the slit spacing ({{d_Y = d_X / 2}}). From {{λ = d sin θ}}, halving {{d}} at fixed {{λ}} exactly doubles {{sin θ}}, giving {{sin θ_Y = 2 sin θ_X}}. Because the sine function is non-linear, {{θ_Y}} is *not* equal to {{2 θ_X}}.",
        hints: [
          "How does slit spacing {{d = 1 / N}} compare between 300 lines mm⁻¹ and 600 lines mm⁻¹?",
          "Apply {{1 * λ = d sin θ}} to both gratings and form the ratio {{sin θ_Y / sin θ_X}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "single-slit-grating-hl",
        strategy: "Missing order for non-integer d / b",
        question:
          "In a modulated double-slit pattern, the slit separation is {{d = 0.28}} mm and each individual slit has width {{b = 0.080}} mm ({{d / b = 3.5}}). Which interference order {{n}} is the first completely missing bright maximum?",
        options: ["{{n = 7}}", "{{n = 3}}", "{{n = 4}}", "{{n = 6}}"],
        answerIndex: 0,
        explanation:
          "A bright interference maximum is completely extinguished only when {{n / m = d / b = 3.5 = 7 / 2}} for integer orders {{n}} and {{m}}. At {{m = 1}}, the single-slit zero sits at 3.5 (already a double-slit dark minimum); the first integer match is {{m = 2, n = 7}}. Rounding 3.5 down to 3 or up to 4 is a common error.",
        hints: [
          "Write the missing-order condition {{n / m = d / b}} where both {{n}} and {{m}} must be positive integers.",
          "Express 3.5 as a reduced fraction {{7 / 2}} to find the smallest integer pair {{(n, m)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Total bright maxima 2 n_max + 1",
        question:
          "Monochromatic blue light of wavelength 450 nm illuminates a diffraction grating ruled with 500 lines mm⁻¹ at normal incidence. How many bright maxima in total are visible across a 180° semicircular screen (including the central beam)?",
        options: ["4", "8", "9", "11"],
        answerIndex: 2,
        explanation:
          "The slit spacing is {{d = 1 / (5.00 * 10^5) = 2.00 * 10^(-6)}} m = 2000 nm. Since {{sin θ <= 1}}, {{n_max = floor(2000 / 450) = floor(4.44) = 4}}. Counting both sides plus the central {{n = 0}} beam gives {{2(4) + 1 = 9}} maxima. Forgetting the central maximum gives 8, while rounding 4.44 up to 5 gives 11.",
        hints: [
          "Find {{d = 1 / (500 * 10^3)}} m and compute {{n_max = floor(d / λ)}}.",
          "Include both positive and negative orders plus the central {{n = 0}} beam: {{2 n_max + 1}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Exact flat-screen position y = D tan θ",
        question:
          "A laser of wavelength 600 nm strikes a diffraction grating of slit spacing {{d = 1.20 * 10^(-6)}} m at normal incidence. A flat screen stands {{D = 1.00}} m behind the grating. How far along the screen is the 1st-order bright spot from the central maximum?",
        options: ["0.500 m", "0.577 m", "0.524 m", "0.866 m"],
        answerIndex: 1,
        explanation:
          "From {{n λ = d sin θ}}, {{sin θ_1 = (600 * 10^(-9)) / (1.20 * 10^(-6)) = 0.500}}, so {{θ_1 = 30.0°}}. On a flat screen, {{y = D tan θ_1 = 1.00 * tan 30.0° = 0.577}} m. Applying the small-angle double-slit formula {{λ D / d}} wrongly yields 0.500 m, which breaks down badly at 30°.",
        hints: [
          "Never use {{s = (λ D)/d}} for a diffraction grating — first find {{θ_1}} from {{sin θ_1 = λ / d}}.",
          "Use right-triangle trigonometry {{y = D tan θ_1}} to find the linear distance on the flat screen.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Compressed wavelength ahead of approaching source",
        question:
          "A speedboat sounding a 500 Hz horn travels directly toward a stationary marker buoy at 20 m s⁻¹ in still air ({{v = 340}} m s⁻¹). What is the wavelength of the sound waves directly in front of the boat?",
        options: ["0.68 m", "0.72 m", "0.60 m", "0.64 m"],
        answerIndex: 3,
        explanation:
          "Ahead of an approaching source, consecutive wavefronts are compressed by {{u_s / f}}, giving {{λ' = (v - u_s) / f = (340 - 20) / 500 = 0.64}} m. Computing {{v / f}} gives the stationary wavelength 0.68 m, while using {{v + u_s}} yields the stretched wavelength behind the boat (0.72 m).",
        hints: [
          "Write the compressed wavelength ahead of an approaching source: {{λ' = (v - u_s) / f}}.",
          "Substitute {{v = 340}} m s⁻¹, {{u_s = 20}} m s⁻¹, and {{f = 500}} Hz.",
        ],
      },
      {
        id: "c2-wave-phenomena-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Double Doppler shift for receding sonar target",
        question:
          "A stationary submarine emits a 30.0 kHz sonar pulse in seawater where sound travels at 1500 m s⁻¹. The pulse reflects off a whale swimming directly away from the submarine at 15.0 m s⁻¹. What frequency does the submarine detect in the returning echo?",
        options: ["29.4 kHz", "29.7 kHz", "30.6 kHz", "28.8 kHz"],
        answerIndex: 0,
        explanation:
          "The whale first acts as a receding observer receiving {{f_1 = f ((v - u) / v)}}, then reflects {{f_1}} as a receding source so {{f_2 = f_1 (v / (v + u)) = 30.0 * (1485 / 1515) = 29.4}} kHz. Applying only a single Doppler shift gives the trap value 29.7 kHz, while flipping signs for approach gives 30.6 kHz.",
        hints: [
          "Model reflection in two steps: whale as receding observer, then whale as receding source.",
          "Combine both shifts so the factors of {{v = 1500}} cancel: {{f_2 = f ((v - u) / (v + u))}}.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: SL Core (20 MCQs — answerIndex spread: 0×5, 1×5, 2×5, 3×5)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-m4",
    title: "MCQ Set 4 — Refraction, Interference, Standing Waves & Redshift (SL)",
    level: "SL",
    questions: [
      {
        id: "c2-wave-phenomena-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Normal incidence refraction",
        question:
          "A ray of green light travels from air ({{n = 1.00}}) into a flat glass block ({{n = 1.50}}) directly along the normal ({{θ_1 = 0°}}). Which statement describes the light inside the glass?",
        options: [
          "It bends by 42°, slows down, and keeps its original wavelength.",
          "It continues straight on with unchanged speed and shorter wavelength.",
          "It continues straight on with lower speed, shorter wavelength, and constant frequency.",
          "It continues straight on with lower speed, constant wavelength, and lower frequency.",
        ],
        answerIndex: 2,
        explanation:
          "By Snell's law, {{θ_1 = 0°}} gives {{sin θ_2 = 0}}, so the ray does not bend. Even without bending, entering optically denser glass lowers wave speed ({{v = c / n}}) and shortens wavelength proportionally while source frequency stays strictly constant. Thinking normal incidence means no speed or wavelength change is a common trap.",
        hints: [
          "Substitute {{θ_1 = 0°}} into {{n_1 sin θ_1 = n_2 sin θ_2}} to check direction.",
          "Does wave speed {{v = c / n}} depend on the angle of incidence?",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Snell's law refractive index ratio",
        question:
          "A ray of light in air ({{n_1 = 1.00}}) strikes an unknown transparent crystal at {{θ_1 = 45.0°}} to the normal and refracts at {{θ_2 = 30.0°}} to the normal. What is the refractive index of the crystal?",
        options: ["1.41", "1.50", "0.71", "1.73"],
        answerIndex: 0,
        explanation:
          "From {{n_1 sin θ_1 = n_2 sin θ_2}}, {{n_2 = (sin 45.0°) / (sin 30.0°) = (sqrt(2) / 2) / (1 / 2) = sqrt(2) ≈ 1.41}}. Taking the raw ratio of the angles {{45.0° / 30.0°}} without sine yields the classic distractor 1.50, while inverting the ratio gives 0.71 (< 1, impossible).",
        hints: [
          "Rearrange Snell's law for {{n_2 = n_1 (sin θ_1 / sin θ_2)}}.",
          "Remember to divide the sines of the angles, not the raw degree values!",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Refractive index from critical angle",
        question:
          "A heavy flint-glass prism has a critical angle of {{37.0°}} at a glass–air boundary ({{n_air = 1.00}}, {{sin 37.0° = 0.602}}). What is the refractive index of the flint glass?",
        options: ["0.60", "1.25", "1.33", "1.66"],
        answerIndex: 3,
        explanation:
          "At a denser-to-air boundary, {{sin θ_c = 1 / n_1}}, so {{n_1 = 1 / 0.602 = 1.66}}. Using {{cos 37.0°}} instead of {{sin 37.0°}} gives 1.25, while forgetting to take the reciprocal yields 0.60, which violates {{n >= 1}}.",
        hints: [
          "Write {{sin θ_c = n_2 / n_1}} with {{n_2 = 1.00}} for air.",
          "Solve for {{n_1 = 1 / (sin 37.0°)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Wave invariants during diffraction",
        question:
          "Plane water waves of frequency 5.0 Hz and wavelength 2.0 cm diffract through a 2.0 cm gap in a ripple tank of uniform depth. Which wave quantities change as the waves spread through the gap?",
        options: [
          "Wavelength increases while frequency and wave speed stay constant.",
          "Neither wave speed, frequency, nor wavelength changes.",
          "Wave speed decreases while frequency and wavelength stay constant.",
          "Frequency decreases while wavelength and wave speed stay constant.",
        ],
        answerIndex: 1,
        explanation:
          "Diffraction changes the direction and curvature of the wavefronts as they spread into the geometric shadow, but because the medium depth and wave source are unchanged, wave speed, frequency, and wavelength all remain strictly constant. Thinking spreading stretches the wavelength is a common misconception.",
        hints: [
          "Does the water depth (medium) or the vibrator (source) change at the gap?",
          "Recall which wave quantities remain invariant during pure diffraction.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Constructive path-difference condition Δ = n λ",
        question:
          "Two identical loudspeakers oscillating coherently in phase emit sound of wavelength {{λ}}. A listener standing 4.20 m from one speaker and 5.10 m from the other hears a loud maximum (constructive interference). Which of the following could be the wavelength {{λ}}?",
        options: ["0.45 m", "0.60 m", "0.36 m", "1.80 m"],
        answerIndex: 0,
        explanation:
          "The path difference is {{Δ = 5.10 - 4.20 = 0.90}} m. Constructive interference requires {{Δ = n λ}} for an integer {{n}}: with {{λ = 0.45}} m, {{Δ / λ = 0.90 / 0.45 = 2}} (integer). By contrast, 1.80 m, 0.60 m, and 0.36 m give {{0.5 λ}}, {{1.5 λ}}, and {{2.5 λ}}, which all produce destructive minima.",
        hints: [
          "Find the path difference {{Δ = 5.10 - 4.20}} m.",
          "Divide {{Δ}} by each candidate wavelength and check which gives a whole integer {{n}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Finding slit separation d from multi-fringe span",
        question:
          "In a Young's double-slit experiment using red laser light ({{λ = 650}} nm) and a screen {{D = 2.00}} m away, the distance from the central bright fringe to the 5th bright fringe on one side is 13.0 mm. What is the slit separation {{d}}?",
        options: ["0.10 mm", "0.40 mm", "0.50 mm", "0.60 mm"],
        answerIndex: 2,
        explanation:
          "From the central (0th) bright fringe to the 5th bright fringe spans exactly 5 fringe spacings, so {{s = 13.0 / 5 = 2.60}} mm. Rearranging {{s = (λ D)/d}} gives {{d = (650 * 10^(-9) * 2.00) / (2.60 * 10^(-3)) = 0.50}} mm. Dividing by 6 (counting fringes instead of gaps) gives 0.60 mm, while forgetting to divide by 5 yields 0.10 mm.",
        hints: [
          "Count how many spacings lie between the central (0th) maximum and the 5th bright fringe.",
          "Find one fringe spacing {{s}}, then compute {{d = (λ D)/s}} in SI metres.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Direct proportionality of fringe spacing to λ",
        question:
          "In a Young's double-slit apparatus, a blue laser ({{λ = 450}} nm) is replaced by a red laser ({{λ = 675}} nm) without altering the slits or screen distance. How does the adjacent bright-fringe spacing change?",
        options: [
          "It decreases to two-thirds of its original value.",
          "It increases to 1.5 times its original value.",
          "It stays unchanged because slit separation {{d}} is constant.",
          "It increases to 2.25 times its original value.",
        ],
        answerIndex: 1,
        explanation:
          "From {{s = (λ D)/d}}, fringe spacing is directly proportional to wavelength {{λ}} when {{D}} and {{d}} are fixed. Changing from 450 nm to 675 nm multiplies {{s}} by {{675 / 450 = 1.5}}. Inverting the ratio gives two-thirds, while squaring the ratio mistakenly produces 2.25.",
        hints: [
          "Check how {{s = (λ D)/d}} depends on wavelength {{λ}}.",
          "Evaluate the ratio {{675 / 450}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "standing-waves-resonance",
        strategy: "Conditions for standing-wave superposition",
        question:
          "Under which condition do two progressive waves superpose to produce a stable standing wave?",
        options: [
          "They have the same frequency and travel in the same direction with different amplitudes.",
          "They have different frequencies and travel in opposite directions with equal speeds.",
          "They have the same amplitude and travel in the same direction with a π phase shift.",
          "They have the same frequency, wavelength, and amplitude, and travel in opposite directions.",
        ],
        answerIndex: 3,
        explanation:
          "A standing wave requires two progressive waves of identical frequency, identical wavelength, and identical amplitude travelling in opposite directions (such as an incident wave meeting its own reflection). Waves travelling in the same direction merely form another progressive wave.",
        hints: [
          "Must the two superposing waves move in the same direction or opposite directions?",
          "Why must both waves match in frequency, wavelength, and amplitude?",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Counting antinodes for string harmonics",
        question:
          "A guitar string of length 0.65 m is fixed at both ends and has a fundamental frequency of 220 Hz. When the string resonates in the standing-wave mode displaying 4 antinodes, what are its frequency and wavelength?",
        options: [
          "660 Hz and 0.325 m",
          "880 Hz and 0.650 m",
          "880 Hz and 0.325 m",
          "1100 Hz and 0.260 m",
        ],
        answerIndex: 2,
        explanation:
          "Four antinode loops correspond to the 4th harmonic ({{n = 4}}). Its frequency is {{f_4 = 4 f_1 = 4 * 220 = 880}} Hz and its wavelength is {{λ_4 = (2L) / 4 = 1.30 / 4 = 0.325}} m. Confusing 4 antinodes with 4 nodes (which would be {{n = 3}}) gives 660 Hz, while setting {{λ = L}} yields 0.650 m.",
        hints: [
          "Each half-wavelength loop contains one antinode, so 4 antinodes means harmonic number {{n = 4}}.",
          "Apply {{f_n = n f_1}} and {{λ_n = (2L) / n}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "standing-waves-resonance",
        strategy: "In-phase motion across an even number of nodes",
        question:
          "A horizontal elastic cord of length 1.20 m clamped at both ends resonates in its 4th harmonic. Bead X is tied at 0.15 m from the left clamp and bead Y is tied at 0.75 m from the left clamp. At the exact instant bead X reaches its highest upward crest, where is bead Y?",
        options: [
          "At its highest upward crest, oscillating in phase with bead X.",
          "At its lowest downward trough, oscillating in antiphase with bead X.",
          "Passing downward through equilibrium, lagging bead X by {{π / 2}} rad.",
          "Permanently stationary because 0.75 m is a displacement node.",
        ],
        answerIndex: 0,
        explanation:
          "In the 4th harmonic along 1.20 m, nodes sit every {{1.20 / 4 = 0.30}} m (at 0, 0.30, 0.60, 0.90, and 1.20 m). Bead X (0.15 m) is the antinode of the 1st loop and bead Y (0.75 m) is the antinode of the 3rd loop, separated by two nodes (0.30 m and 0.60 m). Crossing two nodes flips phase twice ({{2 π}}), so bead Y reaches its highest upward crest in exact phase with X. Assuming different loops always oppose one another wrongly picks the downward trough.",
        hints: [
          "Divide 1.20 m into 4 equal half-wavelength loops to locate every node (0, 0.30, 0.60, 0.90, 1.20 m).",
          "Count how many nodes lie between 0.15 m and 0.75 m; each node reverses oscillation direction by {{π}} rad.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "standing-waves-resonance",
        strategy: "Inverse square-root scaling with mass per unit length",
        question:
          "Two stretched strings P and Q have identical length {{L}} and identical tension {{T}}, but string Q has 4 times the mass per unit length {{μ}} of string P. How does the fundamental frequency {{f_Q}} of string Q compare with {{f_P}}? (Wave speed on a stretched string: {{v = sqrt(T / μ)}}.)",
        options: [
          "{{f_Q = 2 f_P}}",
          "{{f_Q = (1 / 4) f_P}}",
          "{{f_Q = 4 f_P}}",
          "{{f_Q = (1 / 2) f_P}}",
        ],
        answerIndex: 3,
        explanation:
          "Because {{v = sqrt(T / μ)}} and {{f_1 = v / (2L)}}, fundamental frequency scales as {{1 / sqrt(μ)}}. Multiplying {{μ}} by 4 divides wave speed and fundamental frequency by {{sqrt(4) = 2}}, giving {{f_Q = (1 / 2) f_P}}. Forgetting the square root gives the trap answer {{(1 / 4) f_P}}.",
        hints: [
          "Combine {{f_1 = v / (2L)}} with {{v = sqrt(T / μ)}}.",
          "Does a heavier string vibrate faster or slower, and how does {{sqrt(4)}} enter?",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Length of open–open pipe from higher harmonic",
        question:
          "An organ pipe open at both ends resonates in its 3rd harmonic at 510 Hz in air where the speed of sound is 340 m s⁻¹. What is the length of the pipe?",
        options: ["0.50 m", "1.00 m", "0.33 m", "2.00 m"],
        answerIndex: 1,
        explanation:
          "For an open–open pipe, {{f_n = (n v) / (2L)}}. Substituting {{n = 3}}, {{f_3 = 510}} Hz, and {{v = 340}} m s⁻¹ gives {{L = (3 * 340) / (2 * 510) = 1.00}} m. Mistakenly using the open–closed formula {{(3 v) / (4 f)}} yields 0.50 m, while treating 510 Hz as the fundamental gives 0.33 m.",
        hints: [
          "Write the open–open harmonic equation {{f_n = (n v) / (2L)}} with {{n = 3}}.",
          "Rearrange to solve for {{L = (3 v) / (2 f_3)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "standing-waves-resonance",
        strategy: "Predicting next harmonic of an open–closed woodwind tube",
        question:
          "A musical woodwind tube produces consecutive resonant harmonics at 210 Hz and 350 Hz, with no resonance in between. What are its fundamental frequency and the next higher resonant frequency above 350 Hz?",
        options: [
          "Fundamental frequency 70 Hz; next resonance 490 Hz.",
          "Fundamental frequency 140 Hz; next resonance 490 Hz.",
          "Fundamental frequency 70 Hz; next resonance 420 Hz.",
          "Fundamental frequency 210 Hz; next resonance 630 Hz.",
        ],
        answerIndex: 0,
        explanation:
          "The ratio {{210 / 350 = 3 / 5}} consists of consecutive odd integers (3rd and 5th harmonics), proving the tube is open–closed. Consecutive odd harmonics are spaced by {{2 f_1 = 350 - 210 = 140}} Hz, so {{f_1 = 70}} Hz, and the next resonance is the 7th harmonic at {{350 + 140 = 490}} Hz. Taking the gap 140 Hz as {{f_1}} or adding 70 Hz to reach the forbidden 6th harmonic (420 Hz) are classic exam traps.",
        hints: [
          "Simplify {{210 / 350}} to lowest whole numbers to see which harmonics are excited.",
          "Remember consecutive odd harmonics differ by {{2 f_1}}, not {{f_1}}!",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "standing-waves-resonance",
        strategy: "Distinguishing heavy damping from critical damping",
        question:
          "A hydraulic door closer is adjusted so that after the door is pulled wide open and released, it creeps sluggishly back to the closed position over several seconds without ever oscillating—much more slowly than the fastest possible non-oscillatory return. Which damping regime is this?",
        options: [
          "Undamped simple harmonic motion",
          "Light damping (underdamped)",
          "Critical damping",
          "Heavy damping (overdamped)",
        ],
        answerIndex: 3,
        explanation:
          "Heavy damping (overdamping) applies resistive force greater than the critical threshold, preventing any oscillation while causing the system to creep slowly back to equilibrium. Critical damping specifically returns the system in the shortest possible time without overshooting, whereas light damping overshoots and oscillates.",
        hints: [
          "Notice that the door neither oscillates nor returns in the shortest possible time.",
          "Which damping regime returns slowly to equilibrium with zero oscillation?",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "standing-waves-resonance",
        strategy: "Resonance frequency and energy transfer",
        question:
          "A playground swing has a natural period of 2.5 s. At what driving frequency should a parent push once per cycle to achieve resonance, and why does amplitude peak there?",
        options: [
          "2.5 Hz, because resistive air drag drops to zero at this frequency.",
          "0.20 Hz, because pushing every second cycle removes damping losses.",
          "0.40 Hz, because the driver transfers energy to the swing at the maximum rate.",
          "0.80 Hz, because driving at twice the natural frequency doubles the amplitude.",
        ],
        answerIndex: 2,
        explanation:
          "Resonance occurs when driving frequency equals natural frequency: {{f_d = f_0 = 1 / T = 1 / 2.5 = 0.40}} Hz. At this matched frequency, the periodic driver stays in step with the swing and transfers energy at the maximum rate. Confusing period (2.5 s) with frequency (2.5 Hz) is a common slip.",
        hints: [
          "Convert the natural period {{T = 2.5}} s into natural frequency {{f_0 = 1 / T}}.",
          "Recall what happens to the rate of energy transfer when {{f_d = f_0}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Cosmological redshift interpretation",
        question:
          "Astronomers observe that atomic absorption lines from almost all distant galaxies are shifted toward longer wavelengths, with more distant galaxies showing larger shifts. What key conclusion does this evidence support?",
        options: [
          "Distant galaxies emit starlight that travels slower than {{c}} through vacuum.",
          "Distant galaxies are receding from Earth, providing evidence for an expanding Universe.",
          "Distant galaxies have much lower surface temperatures than nearby stars.",
          "Intergalactic dust increases the frequency of starlight as it travels toward Earth.",
        ],
        answerIndex: 1,
        explanation:
          "A shift toward longer wavelengths (lower frequency) is a redshift, showing that distant galaxies are receding from us and providing key evidence that the Universe is expanding. Electromagnetic waves always propagate through vacuum at speed {{c}}, never slower.",
        hints: [
          "Link longer observed wavelengths to redshift and recession.",
          "Connect recession of nearly all distant galaxies to the large-scale behaviour of the Universe.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "One-way EM frequency shift Δf / f ≈ v / c",
        question:
          "A deep-space probe transmits a one-way radio carrier signal of frequency {{2.00 * 10^9}} Hz while travelling directly away from Earth at {{4.50 * 10^4}} m s⁻¹ ({{c = 3.00 * 10^8}} m s⁻¹). What frequency shift is measured by a ground dish on Earth?",
        options: [
          "Increased by 300 kHz",
          "Decreased by 600 kHz",
          "Increased by 150 kHz",
          "Decreased by 300 kHz",
        ],
        answerIndex: 3,
        explanation:
          "For a one-way electromagnetic transmission with {{v ≪ c}}, {{Δf = (f v) / c = (2.00 * 10^9) * (4.50 * 10^4) / (3.00 * 10^8) = 3.00 * 10^5}} Hz = 300 kHz. Because the probe is receding, the received frequency is lower (decreased by 300 kHz). Multiplying by 2 wrongly applies the reflected-radar formula to a one-way signal, giving 600 kHz.",
        hints: [
          "Notice this is a one-way radio transmission, not a reflected radar echo, so use {{Δf / f ≈ v / c}}.",
          "Does moving away from Earth increase or decrease the received frequency?",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Calculating redshifted observed wavelength λ'",
        question:
          "A calcium absorption line has laboratory wavelength 400.0 nm. In the light from a distant galaxy receding from Earth at {{1.20 * 10^7}} m s⁻¹ ({{c = 3.00 * 10^8}} m s⁻¹), what is the observed wavelength of this line?",
        options: ["416.0 nm", "384.0 nm", "16.0 nm", "408.0 nm"],
        answerIndex: 0,
        explanation:
          "From {{Δλ / λ_0 ≈ v / c}}, the wavelength shift is {{Δλ = 400.0 * (1.20 * 10^7) / (3.00 * 10^8) = 400.0 * 0.040 = 16.0}} nm. Because the galaxy is receding, the line is redshifted to {{λ' = 400.0 + 16.0 = 416.0}} nm. Stopping at {{Δλ = 16.0}} nm or subtracting to get 384.0 nm (blueshift) are classic traps.",
        hints: [
          "First find the shift {{Δλ = λ_0 (v / c)}}.",
          "Since the galaxy recedes (redshift), add {{Δλ}} to 400.0 nm.",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Zero radial velocity at closest approach",
        question:
          "A racing car sounding a constant 400 Hz horn drives at steady speed along a straight track past a stationary spectator standing beside the road. Consider the sound the car emits at the instant it is directly opposite the spectator (velocity perpendicular to the line of sight). What frequency does the spectator hear when this sound arrives?",
        options: [
          "The highest frequency of the entire pass, because the car is closest.",
          "Exactly 400 Hz, because the radial velocity component is momentarily zero.",
          "The lowest frequency of the entire pass, because the car changes direction.",
          "Zero Hz, because wavefronts cannot travel perpendicular to the car's motion.",
        ],
        answerIndex: 1,
        explanation:
          "The Doppler shift depends solely on the velocity component along the line joining source and observer. At closest approach, the car's velocity is strictly perpendicular to the line of sight (zero radial speed), so the sound emitted at that instant is heard, a moment later, at the true frequency of 400 Hz. Confusing loudness (distance) with pitch (frequency) leads to picking the highest frequency.",
        hints: [
          "What is the component of the car's velocity *toward or away from* the spectator at the instant it is right beside them?",
          "Do not confuse maximum sound intensity (loudness) with maximum Doppler frequency (pitch)!",
        ],
      },
      {
        id: "c2-wave-phenomena-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Doppler signature of a rotating galaxy",
        question:
          "An astronomer measures the hydrogen-alpha spectral line ({{λ_0 = 656.3}} nm) across a spiral galaxy viewed edge-on. The centre appears unshifted at 656.3 nm, the left limb appears at 655.6 nm, and the right limb appears at 657.0 nm. What does this reveal about the galaxy?",
        options: [
          "The left limb is receding and the right limb is approaching at equal speeds.",
          "The entire galaxy is receding directly from Earth without any rotation.",
          "The left limb is approaching Earth and the right limb is receding at equal speeds.",
          "The left limb is hotter than the right limb while both remain stationary.",
        ],
        answerIndex: 2,
        explanation:
          "The left limb is shifted by {{-0.7}} nm to a shorter wavelength (blueshift → approaching Earth), while the right limb is shifted by {{+0.7}} nm to a longer wavelength (redshift → receding from Earth). Equal shift magnitudes imply equal rotational speeds at opposite limbs. Swapping redshift and blueshift reverses the rotation sense.",
        hints: [
          "Compare 655.6 nm and 657.0 nm with the laboratory value 656.3 nm.",
          "Match shorter wavelength to blueshift (approach) and longer wavelength to redshift (recession).",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: SL + HL Mix (20 MCQs — answerIndex spread: 0×5, 1×5, 2×5, 3×5)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-m5",
    title: "MCQ Set 5 — Single-Slit Modulation, Gratings & Quantitative Doppler (SL + HL)",
    level: "HL",
    questions: [
      {
        id: "c2-wave-phenomena-m5-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Finding cladding index from critical angle",
        question:
          "A step-index optical fibre has a glass core of refractive index {{n_1 = 1.50}}. Engineers design the fibre so the critical angle at the core–cladding boundary is {{70.0°}} ({{sin 70.0° = 0.940}}). What refractive index {{n_2}} must the cladding have?",
        options: ["1.60", "1.41", "0.51", "1.06"],
        answerIndex: 1,
        explanation:
          "From {{sin θ_c = n_2 / n_1}}, the cladding index is {{n_2 = n_1 sin θ_c = 1.50 * 0.940 = 1.41}}. Dividing instead of multiplying gives 1.60 (higher than the core, which prevents TIR), while using {{cos 70.0°}} yields 0.51 (< 1, unphysical).",
        hints: [
          "Write the critical-angle formula {{sin θ_c = n_2 / n_1}}.",
          "Solve for {{n_2}} and check that the cladding has a *lower* refractive index than 1.50.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Dark-fringe path difference indexing",
        question:
          "Monochromatic light of wavelength 520 nm illuminates a double slit. What is the path difference between the waves arriving from the two slits at the 3rd dark fringe counted outward from the central bright maximum?",
        options: ["1.56 μm", "1.82 μm", "0.78 μm", "1.30 μm"],
        answerIndex: 3,
        explanation:
          "Dark fringes satisfy {{Δ = (n + 1/2) λ}} starting at {{n = 0}}: the 1st dark fringe is at {{0.5 λ}}, the 2nd at {{1.5 λ}}, and the 3rd at {{2.5 λ}}. Thus {{Δ = 2.5 * 520 = 1300}} nm = 1.30 μm. Plugging {{n = 3}} into {{(n + 1/2) λ}} is an off-by-one trap giving 1.82 μm (the 4th dark fringe).",
        hints: [
          "List the dark-fringe path differences starting from the centre: {{0.5 λ}} (1st), {{1.5 λ}} (2nd), ...",
          "Multiply the 3rd dark-fringe factor by 520 nm and convert to μm.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Wavelength ratio across two dense media",
        question:
          "Monochromatic light has a wavelength of 540 nm while travelling inside glass ({{n_1 = 1.50}}). It then crosses directly into liquid carbon disulfide ({{n_2 = 1.62}}). What is its wavelength inside the liquid?",
        options: ["500 nm", "583 nm", "333 nm", "810 nm"],
        answerIndex: 0,
        explanation:
          "Because frequency stays constant across the boundary, {{n_1 / n_2 = λ_2 / λ_1}}, so {{λ_2 = 540 * (1.50 / 1.62) = 500}} nm. Dividing 540 nm directly by 1.62 forgets that 540 nm is already the wavelength in glass, not vacuum (giving 333 nm), while inverting the ratio gives 583 nm.",
        hints: [
          "Use {{n_1 / n_2 = λ_2 / λ_1}} directly (or find {{λ_vacuum = n_1 λ_1}} first, then divide by {{n_2}}).",
          "Since the liquid is optically denser than glass ({{1.62 > 1.50}}), {{λ_2}} must be shorter than 540 nm.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Width of a single-slit secondary maximum",
        question:
          "Monochromatic light of wavelength 600 nm passes through a single slit of width 0.15 mm onto a screen 2.00 m away. What is the linear width of the first secondary maximum (measured between the 1st and 2nd dark minima)?",
        options: ["4.0 mm", "16.0 mm", "8.0 mm", "24.0 mm"],
        answerIndex: 2,
        explanation:
          "Single-slit minima lie at {{y_m = (m λ D)/b}}, so consecutive minima are spaced by {{(λ D)/b = (600 * 10^(-9) * 2.00) / (0.15 * 10^(-3)) = 8.0}} mm. Every secondary maximum has linear width {{(λ D)/b = 8.0}} mm—half the central maximum's 16.0 mm width. Doubling to 16.0 mm confuses a secondary peak with the central peak.",
        hints: [
          "Locate the 1st dark minimum {{y_1 = (λ D)/b}} and the 2nd dark minimum {{y_2 = (2 λ D)/b}}.",
          "Subtract {{y_2 - y_1}} to get the width of the first secondary maximum.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "single-slit-grating-hl",
        strategy: "Decoupling slit separation d from slit width b",
        question:
          "In a modulated double-slit experiment, the centre-to-centre slit separation {{d}} is doubled while each individual slit width {{b}}, wavelength {{λ}}, and screen distance {{D}} stay unchanged. How does the screen pattern change?",
        options: [
          "Fine fringe spacing doubles and the diffraction envelope width doubles.",
          "Fine fringe spacing halves and the diffraction envelope width halves.",
          "Fine fringe spacing stays unchanged and fewer fringes fit in the envelope.",
          "Fine fringe spacing halves while the diffraction envelope width stays unchanged.",
        ],
        answerIndex: 3,
        explanation:
          "Slit separation {{d}} controls only the fine interference fringe spacing {{s = (λ D)/d}}, which halves when {{d}} doubles. Individual slit width {{b}} sets the single-slit diffraction envelope width {{(2 λ D)/b}}, which stays unchanged—so roughly twice as many fine fringes fit inside the central peak. Assuming {{d}} also shrinks the envelope confuses the roles of {{d}} and {{b}}.",
        hints: [
          "Check which formula depends on {{d}} ({{s = (λ D)/d}}) and which depends on {{b}} ({{(2 λ D)/b}}).",
          "If {{b}} does not change, can the overarching single-slit envelope change width?",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Counting fringes inside central envelope for non-integer d / b",
        question:
          "A double-slit slide has slit separation {{d = 0.27}} mm and individual slit width {{b = 0.060}} mm ({{d / b = 4.5}}). How many bright interference maxima appear strictly inside the central single-slit diffraction envelope?",
        options: ["7", "9", "8", "5"],
        answerIndex: 1,
        explanation:
          "All interference orders satisfying {{|n| < d / b = 4.5}} lie inside the central single-slit maximum: {{n = -4, -3, -2, -1, 0, +1, +2, +3, +4}}, giving 9 bright fringes in total. Applying the integer-only shortcut {{2 k - 1}} after rounding 4.5 down to 4 mistakenly drops orders {{±4}} and gives 7, while omitting {{n = 0}} yields 8.",
        hints: [
          "Every integer order {{n}} with {{|n| < d / b}} falls strictly inside the central diffraction envelope.",
          "List all integers from -4 through 0 to +4 and count them carefully.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Finding grating ruling density N from n λ = d sin θ",
        question:
          "Monochromatic light of wavelength 520 nm illuminates a diffraction grating normally and forms its 2nd-order principal maximum at {{θ = 24.6°}} ({{sin 24.6° = 0.416}}). How many lines per millimetre are ruled on the grating?",
        options: [
          "400 lines mm⁻¹",
          "800 lines mm⁻¹",
          "200 lines mm⁻¹",
          "250 lines mm⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "From {{n λ = d sin θ}}, the slit spacing is {{d = (2 * 520 * 10^(-9)) / 0.416 = 2.50 * 10^(-6)}} m. Taking the reciprocal gives {{N = 1 / (2.50 * 10^(-6)) = 4.00 * 10^5}} lines m⁻¹ = 400 lines mm⁻¹. Omitting {{n = 2}} gives 800 lines mm⁻¹, while counting the factor of 2 twice (using {{n = 4}}) yields 200 lines mm⁻¹.",
        hints: [
          "Use {{d = (n λ) / (sin θ)}} with {{n = 2}} to find the slit spacing in metres.",
          "Take {{1 / d}} to get lines per metre, then divide by 1000 for lines per mm.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Total angular span between left and right 1st-order beams",
        question:
          "A laser of wavelength 625 nm strikes a diffraction grating ruled with 400 lines mm⁻¹ at normal incidence. What is the total angle between the two 1st-order bright beams (one on each side of the central maximum)?",
        options: ["14.5°", "30.0°", "29.0°", "7.2°"],
        answerIndex: 2,
        explanation:
          "Slit spacing is {{d = 1 / (4.00 * 10^5) = 2.50 * 10^(-6)}} m. For {{n = 1}}, {{sin θ_1 = (625 * 10^(-9)) / (2.50 * 10^(-6)) = 0.250}}, so {{θ_1 = 14.48°}}. Between the left and right 1st-order beams, the total angle is {{2 θ_1 = 29.0°}}. Stopping at 14.5° measures only one side, while taking {{arcsin(0.500) = 30.0°}} wrongly doubles {{sin θ}} instead of {{θ}}.",
        hints: [
          "First find the single-side 1st-order angle {{θ_1}} using {{sin θ_1 = λ / d}}.",
          "Double {{θ_1}} (not {{sin θ_1}}) to span from {{-θ_1}} to {{+θ_1}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "single-slit-grating-hl",
        strategy: "Multi-slit phasor cancellation and peak sharpness",
        question:
          "Why are the principal maxima of a 1000-slit diffraction grating vastly narrower and sharper than the interference fringes of a double slit with the same slit spacing {{d}}?",
        options: [
          "Each individual slit on a grating is much wider than in a double slit, narrowing the beam.",
          "A tiny angle shift off a maximum makes the many slit wavelets cancel to zero.",
          "The diffraction grating increases the light wavelength between neighbouring slits.",
          "Only the central pair of slits interferes constructively while outer slits absorb light.",
        ],
        answerIndex: 1,
        explanation:
          "At {{d sin θ = n λ}}, all {{N}} slit wavelets arrive in phase to create a tall maximum. Shifting the angle by a tiny amount {{δθ}} so adjacent slits differ in phase by just {{2 π / N}} curls the {{N}} phasors into a closed polygon whose vector sum is zero—creating complete darkness right next to each peak. Wider slits would narrow the diffraction envelope, not sharpen individual principal maxima.",
        hints: [
          "Think about how small a phase difference {{2 π / N}} between neighbouring slits needs to be for {{N = 1000}} wavelets to cancel out.",
          "Compare {{2 π / 2 = π}} (two slits) with {{2 π / 1000}} (1000 slits).",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "State",
        guideRef: "single-slit-grating-hl",
        strategy: "Relative intensity of single-slit secondary maxima",
        question:
          "In a single-slit diffraction pattern formed by monochromatic light, the central bright maximum has peak intensity {{I_0}}. Approximately what is the peak intensity of the first secondary maximum on either side?",
        options: ["{{0.50 I_0}}", "{{0.25 I_0}}", "{{0.16 I_0}}", "{{0.045 I_0}}"],
        answerIndex: 3,
        explanation:
          "Single-slit diffraction intensity drops very steeply away from the centre: the first secondary maximum has only about 4.5% ({{0.045 I_0}}) of the central peak intensity, because most of the slit's wavelets still cancel in pairs leaving only one-third of the slit uncancelled. Guessing {{0.50 I_0}} or {{0.25 I_0}} severely overestimates secondary-peak brightness.",
        hints: [
          "Recall how steeply intensity falls off from the central peak to the first side lobe in single-slit diffraction.",
          "Is the first secondary peak close to half as bright, or under 5% as bright?",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Designing open–closed pipe length for target fundamental",
        question:
          "An organ builder designs a cylindrical pipe closed at one end and open at the other to sound a fundamental frequency of 110 Hz in cool air where the speed of sound is 330 m s⁻¹. What must the length of the pipe be?",
        options: ["1.50 m", "3.00 m", "0.75 m", "0.38 m"],
        answerIndex: 2,
        explanation:
          "The sound wavelength at 110 Hz is {{λ_1 = v / f_1 = 330 / 110 = 3.00}} m. Because an open–closed pipe fits one quarter-wavelength in its fundamental mode ({{L = λ_1 / 4}}), its length must be {{3.00 / 4 = 0.75}} m. Using {{L = λ_1 / 2}} gives the open–open length of 1.50 m.",
        hints: [
          "First find the fundamental wavelength {{λ_1 = v / f_1}}.",
          "For an open–closed pipe, {{L}} equals one quarter of {{λ_1}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "standing-waves-resonance",
        strategy: "Node placement filters string harmonics",
        question:
          "A violin string fixed at both ends has fundamental frequency {{f_1}}. A player lightly touches the exact midpoint ({{x = L / 2}}) of the string to force a displacement node there while bowing the string. Which harmonics can still resonate?",
        options: [
          "Only even harmonics ({{2 f_1, 4 f_1, 6 f_1, ...}}).",
          "Only odd harmonics ({{f_1, 3 f_1, 5 f_1, ...}}).",
          "All harmonics higher than the fundamental ({{2 f_1, 3 f_1, 4 f_1, ...}}).",
          "No standing waves can resonate once the midpoint is touched.",
        ],
        answerIndex: 0,
        explanation:
          "Every odd harmonic ({{n = 1, 3, 5, ...}}) has a displacement antinode at the string's midpoint {{L / 2}}, so forcing a node there suppresses all odd harmonics. Every even harmonic ({{n = 2, 4, 6, ...}}) already has a natural node at {{L / 2}} and resonates cleanly. Confusing this with an open–closed pipe wrongly selects odd harmonics.",
        hints: [
          "Sketch the 1st, 2nd, 3rd, and 4th harmonics on a fixed string and check which ones have a node at {{L / 2}}.",
          "Any harmonic with an antinode at the midpoint is damped out immediately.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Odd quarter-wavelength resonances in a water tube",
        question:
          "A tuning fork resonates loudly over an open–closed resonance tube when the air-column length is 0.20 m (its fundamental mode, neglecting end correction). At what next longer air-column length will the same tuning fork resonate?",
        options: ["0.40 m", "0.60 m", "0.80 m", "1.00 m"],
        answerIndex: 1,
        explanation:
          "At fixed tuning-fork frequency, {{λ}} is constant. The fundamental mode fits {{L_1 = λ / 4 = 0.20}} m, and the next allowed open–closed resonance fits {{L_2 = (3 λ) / 4 = 3 * 0.20 = 0.60}} m. Doubling 0.20 m to 0.40 m wrongly assumes an even harmonic ({{λ / 2}}) can resonate in an open–closed tube.",
        hints: [
          "What fraction of {{λ}} fits in the first two resonant lengths of an open–closed tube?",
          "Compare {{λ / 4}} with {{3 λ / 4}} (not {{2 λ / 4}}!).",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Simultaneous length and tension scaling on a string",
        question:
          "A guitar string of vibrating length {{L}} under tension {{T}} has a fundamental frequency of 200 Hz. Its vibrating length is halved to {{L / 2}} while its tension is reduced to {{T / 4}} (mass per unit length unchanged). What is the new fundamental frequency? (Wave speed on a stretched string: {{v = sqrt(T / μ)}}, where {{μ}} is the mass per unit length.)",
        options: ["50 Hz", "100 Hz", "200 Hz", "400 Hz"],
        answerIndex: 2,
        explanation:
          "Combining {{f_1 = v / (2L)}} and {{v = sqrt(T / μ)}} gives {{f_1 = (1 / (2L)) sqrt(T / μ)}}. Halving {{L}} multiplies {{f_1}} by 2, while reducing {{T}} to {{T / 4}} multiplies {{sqrt(T)}} by {{1 / 2}}. The two factors cancel ({{2 * 1/2 = 1}}), leaving {{f_1 = 200}} Hz. Forgetting the square root on {{T}} gives the trap value 100 Hz.",
        hints: [
          "Write {{f_1 = (1 / (2L)) sqrt(T / μ)}}.",
          "Evaluate the scaling factor from {{L -> L / 2}} and from {{T -> T / 4}} separately, then multiply them.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Moving source approaching formula",
        question:
          "A racing boat sounding a 420 Hz horn speeds directly toward a stationary pier at 40 m s⁻¹ in still air ({{v = 340}} m s⁻¹). What frequency does a spectator standing on the pier hear?",
        options: ["476 Hz", "469 Hz", "376 Hz", "460 Hz"],
        answerIndex: 0,
        explanation:
          "For an approaching sound source, {{f' = f (v / (v - u_s)) = 420 * (340 / (340 - 40)) = 420 * (340 / 300) = 476}} Hz. Applying the moving-observer equation {{420 * (380 / 340)}} gives the tempting distractor 469 Hz, while using a plus sign in the denominator gives the receding frequency 376 Hz.",
        hints: [
          "Since the *source* approaches, put {{u_s}} in the denominator with a minus sign: {{f' = f (v / (v - u_s))}}.",
          "Compute {{420 * (340 / 300)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Solving for receding source speed u_s",
        question:
          "A stationary listener hears a frequency of 400 Hz from a receding fire engine whose siren emits 440 Hz in still air ({{v = 340}} m s⁻¹). What is the speed of the fire engine?",
        options: ["31 m s⁻¹", "40 m s⁻¹", "17 m s⁻¹", "34 m s⁻¹"],
        answerIndex: 3,
        explanation:
          "Using the receding-source equation {{f' = f (v / (v + u_s))}}: {{400 = 440 * (340 / (340 + u_s))}}, so {{340 + u_s = 340 * (440 / 400) = 374}} m s⁻¹, giving {{u_s = 34}} m s⁻¹. Using the receding-observer formula wrongly yields 31 m s⁻¹, and taking {{Δf = 40}} Hz directly as speed yields 40 m s⁻¹.",
        hints: [
          "Write {{400 = 440 * (340 / (340 + u_s))}}.",
          "Rearrange for {{340 + u_s = 340 * (440 / 400)}} before subtracting 340.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Recovering emitted frequency f for a moving observer",
        question:
          "A passenger on a train moving at 30 m s⁻¹ directly toward a stationary level-crossing bell hears a frequency of 555 Hz in still air ({{v = 340}} m s⁻¹). What is the true frequency emitted by the bell?",
        options: ["510 Hz", "506 Hz", "604 Hz", "525 Hz"],
        answerIndex: 0,
        explanation:
          "For an observer approaching a stationary source, {{f' = f ((v + u_o) / v)}}, so {{555 = f * (370 / 340)}} and {{f = 555 * (340 / 370) = 510}} Hz. Using the moving-source formula gives 506 Hz, while multiplying instead of dividing by {{370 / 340}} gives 604 Hz (higher than the heard frequency, impossible on approach).",
        hints: [
          "Because the passenger approaches the bell, the true frequency {{f}} must be *lower* than 555 Hz.",
          "Invert {{f' = f ((v + u_o) / v)}} to solve for {{f = f' (v / (v + u_o))}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Medical Doppler ultrasound blood-flow shift",
        question:
          "A stationary medical Doppler probe emits 4.00 MHz ultrasound into an artery where sound speed is 1540 m s⁻¹. Red blood cells approach directly along the beam at 0.385 m s⁻¹. Using {{Δf / f ≈ (2 u) / v}}, what is the frequency shift {{Δf}} of the reflected echo?",
        options: ["1.00 kHz", "4.00 kHz", "0.50 kHz", "2.00 kHz"],
        answerIndex: 3,
        explanation:
          "Reflection off moving blood cells applies the Doppler shift twice: {{Δf = f ((2 u) / v) = (4.00 * 10^6) * (2 * 0.385) / 1540 = (4.00 * 10^6) * (0.770 / 1540) = 2000}} Hz = 2.00 kHz. Forgetting the reflection factor of 2 gives the classic trap value 1.00 kHz.",
        hints: [
          "Convert 4.00 MHz to {{4.00 * 10^6}} Hz.",
          "Substitute directly into {{Δf = f ((2 u) / v)}} and notice {{(2 * 0.385) / 1540 = 0.00050}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Receding-source vs receding-observer asymmetry",
        question:
          "Two identical 500 Hz horns operate in still air ({{v = 340}} m s⁻¹). Train A carries one horn straight away from a stationary platform microphone at 34 m s⁻¹, which records {{f_A}}. Car B carries a second microphone straight away from a stationary horn at 34 m s⁻¹, recording {{f_B}}. How do {{f_A}} and {{f_B}} compare?",
        options: [
          "Both are below 500 Hz, and {{f_A}} equals {{f_B}}.",
          "Both are below 500 Hz, and {{f_B}} is greater than {{f_A}}.",
          "Both are below 500 Hz, and {{f_A}} is greater than {{f_B}}.",
          "Only {{f_A}} is below 500 Hz while {{f_B}} stays at 500 Hz.",
        ],
        answerIndex: 2,
        explanation:
          "For receding Train A (moving source), {{f_A = 500 * (340 / 374) = 454.5}} Hz. For receding Car B (moving observer), {{f_B = 500 * (306 / 340) = 450.0}} Hz. Because {{v / (v + u) > (v - u) / v}}, both lie below 500 Hz and {{f_A > f_B}} (the receding observer hears a slightly larger downward drop). Assuming relative speed alone sets the shift wrongly gives {{f_A = f_B}}.",
        hints: [
          "Evaluate {{f_A = f (v / (v + u))}} and {{f_B = f ((v - u) / v)}} with {{u = 34}} and {{v = 340}}.",
          "Compare {{340 / 374}} with {{306 / 340}} carefully.",
        ],
      },
      {
        id: "c2-wave-phenomena-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Wavefront pile-up as u_s approaches v",
        question:
          "According to the moving-source Doppler equations {{λ' = (v - u_s) / f}} and {{f' = f (v / (v - u_s))}}, what happens physically to the sound wavefronts ahead of a jet aircraft as its speed {{u_s}} approaches the speed of sound {{v}}?",
        options: [
          "The wavefronts stretch infinitely far apart ahead of the jet and sound ceases.",
          "Successive wavefronts pile on top of one another at the nose, forming a shock wave.",
          "The speed of sound in air doubles automatically to stay ahead of the jet.",
          "The emitted frequency of the engines drops to zero while wavelength stays constant.",
        ],
        answerIndex: 1,
        explanation:
          "As {{u_s -> v}}, the compressed wavelength ahead of the jet {{λ' = (v - u_s) / f}} approaches zero and the denominator {{v - u_s}} vanishes. Every newly emitted wavefront coincides with previous ones right at the aircraft's nose, superposing constructively into a high-pressure shock wave (a sonic boom). Sound speed {{v}} in air itself never changes with aircraft speed.",
        hints: [
          "Check what happens to {{λ' = (v - u_s) / f}} when {{u_s}} gets very close to {{v}}.",
          "If the spacing between consecutive crests shrinks to zero, where do all the crests accumulate?",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: Exam-Style Synthesis (20 MCQs — spread: 0×5, 1×5, 2×5, 3×5)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-m6",
    title: "MCQ Set 6 — Exam-Style Synthesis & Problem Solving (SL & HL)",
    level: "HL",
    questions: [
      {
        id: "c2-wave-phenomena-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Chaining Snell's law across parallel layers",
        question:
          "A ray of light travels from air ({{n_1 = 1.00}}) through a flat layer of oil ({{n_2 = 1.45}}) floating on calm water ({{n_3 = 1.33}}) with strictly parallel boundaries. If the angle of incidence in air is {{θ_1 = 40.0°}}, which expression equals {{sin θ_3}} inside the water?",
        options: [
          "{{(sin 40.0°) / 1.33}}",
          "{{(1.45 sin 40.0°) / 1.33}}",
          "{{(sin 40.0°) / (1.45 * 1.33)}}",
          "{{(1.33 sin 40.0°) / 1.45}}",
        ],
        answerIndex: 0,
        explanation:
          "Because the boundaries are parallel, the angle of refraction at the first interface equals the angle of incidence at the second: {{n_1 sin θ_1 = n_2 sin θ_2 = n_3 sin θ_3}}. The intermediate oil index {{n_2 = 1.45}} cancels completely, leaving {{sin θ_3 = (1.00 sin 40.0°) / 1.33}}. Retaining 1.45 in the numerator or denominator forgets that the second boundary undoes the oil's refractive factor.",
        hints: [
          "Write Snell's law at the air–oil boundary AND at the oil–water boundary.",
          "Notice that {{n_2 sin θ_2}} appears identically in both equations and cancels out!",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Linking critical angle directly to wave speed v = c sin θ_c",
        question:
          "Light inside a transparent polymer block has a critical angle of {{41.8°}} at a polymer–air boundary ({{sin 41.8° = 2 / 3}}, {{c = 3.00 * 10^8}} m s⁻¹). What is the speed of light inside the polymer?",
        options: [
          "{{1.50 * 10^8}} m s⁻¹",
          "{{2.25 * 10^8}} m s⁻¹",
          "{{2.00 * 10^8}} m s⁻¹",
          "{{2.50 * 10^8}} m s⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "Combining {{sin θ_c = 1 / n}} with {{n = c / v}} gives {{sin θ_c = v / c}}, so {{v = c sin θ_c = 3.00 * 10^8 * (2 / 3) = 2.00 * 10^8}} m s⁻¹. First finding {{n = 1.50}} and then dividing {{c}} by 2 instead of 1.50 wrongly gives {{1.50 * 10^8}} m s⁻¹.",
        hints: [
          "Combine {{sin θ_c = 1 / n}} and {{n = c / v}} to express {{v}} directly in terms of {{c}} and {{sin θ_c}}.",
          "Calculate {{3.00 * 10^8 * (2 / 3)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Combining f, n, and Young's fringe spacing",
        question:
          "Monochromatic light of frequency {{5.00 * 10^(14)}} Hz passes through two slits separated by 0.30 mm onto a screen 1.50 m away while the entire setup is submerged in clear oil of refractive index {{n = 1.50}} ({{c = 3.00 * 10^8}} m s⁻¹). What is the fringe spacing?",
        options: ["3.00 mm", "4.50 mm", "1.00 mm", "2.00 mm"],
        answerIndex: 3,
        explanation:
          "In vacuum, {{λ_0 = c / f = (3.00 * 10^8) / (5.00 * 10^(14)) = 600}} nm. Inside oil of index 1.50, frequency is unchanged so {{λ_oil = 600 / 1.50 = 400}} nm. Applying {{s = (λ_oil D)/d = (400 * 10^(-9) * 1.50) / (0.30 * 10^(-3)) = 2.00}} mm. Forgetting to divide {{λ}} by {{n = 1.50}} gives the air spacing 3.00 mm, while multiplying by 1.50 gives 4.50 mm.",
        hints: [
          "First find the vacuum wavelength {{λ_0 = c / f}}, then shrink it by {{1 / n}} inside the oil.",
          "Substitute {{λ_oil}} into {{s = (λ D)/d}} using SI metres.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Position of dark fringes relative to central maximum",
        question:
          "In a Young's double-slit pattern with adjacent bright-fringe spacing {{s = 3.6}} mm, what is the distance from the central bright maximum to the 2nd dark fringe on one side?",
        options: ["7.2 mm", "5.4 mm", "9.0 mm", "1.8 mm"],
        answerIndex: 1,
        explanation:
          "Dark fringes sit halfway between bright fringes: the 1st dark fringe lies at {{0.5s = 1.8}} mm and the 2nd dark fringe lies at {{1.5s = 1.5 * 3.6 = 5.4}} mm. Multiplying {{2 * 3.6 = 7.2}} mm locates the 2nd bright fringe instead, while {{2.5s = 9.0}} mm is an off-by-one error giving the 3rd dark fringe.",
        hints: [
          "Sketch the central bright fringe (0), 1st dark ({{0.5s}}), 1st bright ({{1.0s}}), and 2nd dark ({{1.5s}}).",
          "Multiply {{1.5}} by {{3.6}} mm.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Effect of unequal slit amplitudes on fringe contrast",
        question:
          "In a double-slit experiment, two coherent beams initially arrive with identical amplitude {{A}}, creating bright maxima and completely dark minima. If a neutral filter halves the wave amplitude from one slit to {{A / 2}} without changing phase, how does the pattern change?",
        options: [
          "Bright fringes become brighter while dark fringes stay completely dark.",
          "Fringe spacing doubles while dark fringes stay completely dark.",
          "Bright fringes become dimmer and dark fringes are no longer completely dark.",
          "The interference pattern vanishes completely into uniform darkness.",
        ],
        answerIndex: 2,
        explanation:
          "At constructive maxima, the resultant amplitude drops from {{2A}} to {{A + A / 2 = 1.5 A}}, making bright fringes dimmer. At destructive minima, the two waves no longer cancel completely: residual amplitude is {{A - A / 2 = A / 2}}, so dark fringes become partially illuminated (lower contrast). Fringe spacing depends only on {{λ, D, d}} and stays unchanged.",
        hints: [
          "Compute the resultant amplitude at a bright fringe ({{A_1 + A_2}}) and at a dark fringe ({{A_1 - A_2}}).",
          "Does {{A - A / 2}} equal zero?",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Single-slit central width inside a refractive liquid",
        question:
          "Monochromatic light of vacuum wavelength 600 nm passes through a single slit of width 0.080 mm onto a screen 2.00 m away. If the entire apparatus is submerged in a liquid of refractive index 1.25, what is the new linear width of the central diffraction maximum?",
        options: ["24.0 mm", "30.0 mm", "12.0 mm", "37.5 mm"],
        answerIndex: 0,
        explanation:
          "In the liquid, wavelength shortens to {{λ' = 600 / 1.25 = 480}} nm. The full linear width of the central maximum is {{W = (2 λ' D)/b = (2 * 480 * 10^(-9) * 2.00) / (0.080 * 10^(-3)) = 24.0}} mm. Forgetting the liquid index gives 30.0 mm, while forgetting the factor of 2 for full width yields 12.0 mm.",
        hints: [
          "First find the wavelength inside the liquid: {{λ' = λ_0 / 1.25}}.",
          "Use the *full* central-maximum width {{(2 λ' D)/b}} (twice the distance to the first minimum).",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "single-slit-grating-hl",
        strategy: "Extracting both d and b from a modulated pattern",
        question:
          "A modulated double-slit pattern formed by 500 nm light on a screen 2.00 m away shows fine bright fringes spaced 2.5 mm apart, with the 5th interference order missing (falling on the first single-slit minimum). What are the slit separation {{d}} and individual slit width {{b}}?",
        options: [
          "{{d = 0.40}} mm and {{b = 0.067}} mm",
          "{{d = 0.40}} mm and {{b = 0.080}} mm",
          "{{d = 0.20}} mm and {{b = 0.040}} mm",
          "{{d = 0.40}} mm and {{b = 0.100}} mm",
        ],
        answerIndex: 1,
        explanation:
          "From fine fringe spacing {{s = (λ D)/d}}, {{d = (500 * 10^(-9) * 2.00) / (2.5 * 10^(-3)) = 0.40}} mm. Because the 5th order sits on the first diffraction minimum, {{d / b = 5}}, giving {{b = 0.40 / 5 = 0.080}} mm. Dividing {{d}} by 4 (highest visible order) or 6 gives the distractors 0.100 mm and 0.067 mm.",
        hints: [
          "Use the fine fringe spacing {{s = 2.5}} mm in {{d = (λ D)/s}} to find {{d}} first.",
          "Use the missing-order relation {{n = d / b}} with {{n = 5}} to find {{b}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Limiting wavelength for a target grating order",
        question:
          "A diffraction grating is ruled with 500 lines mm⁻¹. What is the upper limiting wavelength (as {{θ -> 90°}}) for which a 3rd-order principal maximum can still be formed at normal incidence?",
        options: ["400 nm", "500 nm", "1000 nm", "667 nm"],
        answerIndex: 3,
        explanation:
          "The slit spacing is {{d = 1 / (5.00 * 10^5) = 2.00 * 10^(-6)}} m = 2000 nm. Setting {{sin θ = 1}} in {{n λ = d sin θ}} with {{n = 3}} gives the upper limit {{λ_max = d / 3 = 2000 / 3 = 667}} nm. Dividing by 2 gives the 2nd-order limit (1000 nm), while dividing by 4 gives the 4th-order limit (500 nm).",
        hints: [
          "Convert 500 lines mm⁻¹ into slit spacing {{d}} in nanometres.",
          "Set {{sin θ = 1}} in {{3 λ = d sin θ}} to find the limiting wavelength.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Angular width of 1st-order visible grating spectrum",
        question:
          "White light spanning 400 nm (violet) to 700 nm (red) strikes a diffraction grating of slit spacing {{d = 1.40 * 10^(-6)}} m normally. What is the angular width of the entire 1st-order visible spectrum (from violet to red)?",
        options: ["13.4°", "12.4°", "46.6°", "16.6°"],
        answerIndex: 0,
        explanation:
          "For {{n = 1}}: {{sin θ_R = 700 / 1400 = 0.500}} gives {{θ_R = 30.0°}}, and {{sin θ_V = 400 / 1400 = 0.2857}} gives {{θ_V = 16.6°}}. The angular spread is {{θ_R - θ_V = 30.0° - 16.6° = 13.4°}}. Taking {{arcsin((700 - 400) / 1400) = 12.4°}} fails because {{arcsin}} is non-linear.",
        hints: [
          "Compute {{θ_R}} and {{θ_V}} *separately* using {{sin θ = λ / d}} before subtracting.",
          "Do not subtract wavelengths first and take a single inverse sine!",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "single-slit-grating-hl",
        strategy: "Prism dispersion vs diffraction-grating dispersion",
        question:
          "A narrow beam of white light passes through a glass prism in Experiment 1 and normally through a diffraction grating in Experiment 2. How do the angular deviations of red and violet light compare in the prism spectrum versus the 1st-order grating spectrum?",
        options: [
          "Both the prism and the grating bend violet through a larger angle than red.",
          "The prism bends violet more than red, whereas the grating bends red more than violet.",
          "The prism bends red more than violet, whereas the grating bends violet more than red.",
          "Both the prism and the grating bend red through a larger angle than violet.",
        ],
        answerIndex: 1,
        explanation:
          "In a glass prism, violet has a slightly higher refractive index than red and refracts through a larger angle. In a diffraction grating, {{sin θ = (n λ) / d}} bends longer-wavelength red through a larger angle than shorter-wavelength violet—producing the exact opposite colour ordering.",
        hints: [
          "From {{sin θ = (n λ) / d}}, does red (700 nm) or violet (400 nm) diffract to a larger angle in a grating?",
          "Contrast that with how a triangular glass prism disperses white light.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "standing-waves-resonance",
        strategy: "Quarter-period snapshot of a standing wave",
        question:
          "A stretched string fixed at both ends vibrates in its 2nd harmonic with period {{T}}. At {{t = 0}}, the left loop is at maximum upward displacement and the right loop is at maximum downward displacement. What is the state of the string at {{t = T / 4}}?",
        options: [
          "The left loop is at maximum downward displacement and the right loop is maximally upward.",
          "The entire wave profile has shifted rightward along the string by a quarter wavelength.",
          "Every point on the string has both zero displacement and zero transverse velocity.",
          "The entire string is momentarily straight, with antinodes moving at maximum speed.",
        ],
        answerIndex: 3,
        explanation:
          "In a standing wave, every vibrating point passes through equilibrium at the exact same instant ({{t = T / 4}}), making the entire string momentarily straight while kinetic energy peaks and antinodes cross zero at maximum transverse speed. Reversed peaks occur at {{t = T / 2}}, while a rightward shift mistakenly treats the wave as progressive.",
        hints: [
          "At {{t = 0}}, every antinode is at extreme displacement (like a pendulum released from rest).",
          "Where is an SHM oscillator one quarter-period ({{T / 4}}) later, and how fast is it moving?",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Changing gas medium inside an organ pipe",
        question:
          "An open–closed organ pipe has a fundamental frequency of 250 Hz when filled with air (speed of sound 340 m s⁻¹). If the pipe is flushed with helium gas (speed of sound 1020 m s⁻¹) at the same temperature, what is its new fundamental frequency?",
        options: ["250 Hz", "83 Hz", "750 Hz", "1500 Hz"],
        answerIndex: 2,
        explanation:
          "Pipe length fixes {{λ_1 = 4L}}, so {{f_1 = v / (4L)}} is directly proportional to sound speed {{v}}. Replacing air with helium triples {{v}} ({{1020 / 340 = 3}}), tripling the fundamental frequency to {{3 * 250 = 750}} Hz. Thinking frequency is locked by the pipe gives 250 Hz, while inverting the ratio gives 83 Hz.",
        hints: [
          "Does filling the pipe with helium alter its physical length {{L}} or its fundamental wavelength {{λ_1 = 4L}}?",
          "Find the factor {{v_helium / v_air}} and scale {{f_1 = v / (4L)}} accordingly.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "Matching string harmonic frequency to open–closed pipe",
        question:
          "A 0.40 m string fixed at both ends has transverse wave speed 136 m s⁻¹. An air-filled open–closed pipe ({{v_air = 340}} m s⁻¹) has a fundamental frequency equal to the 2nd harmonic of the string. What is the length of the pipe?",
        options: ["0.50 m", "1.00 m", "0.125 m", "0.25 m"],
        answerIndex: 3,
        explanation:
          "The string's 2nd harmonic is {{f_2 = (2 v) / (2L) = v / L = 136 / 0.40 = 340}} Hz. Setting the open–closed pipe fundamental {{f_1 = v_air / (4 L_p) = 340}} Hz gives {{L_p = 340 / (4 * 340) = 0.25}} m. Using the string's 1st harmonic (170 Hz) or an open–open pipe formula ({{v_air / (2 L_p)}}) yields the trap answer 0.50 m.",
        hints: [
          "First calculate the 2nd-harmonic frequency of the string using {{f_2 = (2 v) / (2L)}}.",
          "Equate that frequency to {{v_air / (4 L_p)}} and solve for {{L_p}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "standing-waves-resonance",
        strategy: "Effect of open-end correction on acoustic length",
        question:
          "In a real open–open flute of physical length {{L}}, the displacement antinodes form a small distance {{e}} (the end correction) outside each open rim. Compared with the ideal formula {{f_1 = v / (2L)}}, how does the flute's true fundamental frequency behave?",
        options: [
          "Slightly lower, because the effective acoustic length is {{L + 2 e}}.",
          "Slightly higher, because air outside the rim lowers the vibrating mass.",
          "Slightly lower, because both open ends act as displacement nodes.",
          "Exactly equal to {{v / (2L)}}, because the two end corrections cancel.",
        ],
        answerIndex: 0,
        explanation:
          "Because air just outside both open ends also oscillates, the distance between the two displacement antinodes increases to {{L_eff = L + 2 e}}. That lengthens the fundamental wavelength to {{2 (L + 2 e)}} and lowers the true fundamental frequency slightly below {{v / (2L)}}. The two end extensions add rather than cancel.",
        hints: [
          "Does having an antinode just *outside* each open rim make the effective acoustic length longer or shorter than {{L}}?",
          "Check how a slightly longer {{L_eff}} affects {{f_1 = v / (2 L_eff)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "standing-waves-resonance",
        strategy: "Mitigating unwanted structural resonance",
        question:
          "A footbridge has a natural oscillation frequency of 0.50 Hz. During high winds, periodic gusts near 0.50 Hz cause hazardous large-amplitude swaying. Which pair of engineering changes most effectively reduces the swaying amplitude?",
        options: [
          "Remove friction bearings so the bridge swings freely and tune {{f_0}} to 0.50 Hz.",
          "Keep damping as light as possible and align the gusts with the natural frequency.",
          "Increase structural damping and alter stiffness or mass so {{f_0}} differs from 0.50 Hz.",
          "Drive the bridge at its 2nd harmonic while removing all mechanical dampers.",
        ],
        answerIndex: 2,
        explanation:
          "Dangerous resonance arises when {{f_d ≈ f_0}} with light damping. Adding dampers dissipates oscillation energy per cycle (lowering and flattening the resonance peak), while modifying mass or stiffness detunes {{f_0}} away from the 0.50 Hz wind-gust frequency. Reducing damping would make the resonant peak taller and far more dangerous.",
        hints: [
          "What two factors determine how large the steady-state amplitude becomes under periodic forcing?",
          "Should engineers push {{f_0}} closer to or further from 0.50 Hz, and raise or lower damping?",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Orbital speed from peak-to-peak spectral swing",
        question:
          "A spectral line of rest wavelength 500.0 nm from a star in an edge-on circular binary orbit oscillates smoothly between 499.6 nm and 500.4 nm. Taking {{c = 3.00 * 10^8}} m s⁻¹, what is the orbital speed of the star?",
        options: [
          "{{1.2 * 10^5}} m s⁻¹",
          "{{2.4 * 10^5}} m s⁻¹",
          "{{4.8 * 10^5}} m s⁻¹",
          "{{6.0 * 10^5}} m s⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "The maximum shift from the rest wavelength is half the peak-to-peak swing: {{Δλ = 500.4 - 500.0 = 0.4}} nm. Applying {{v = c (Δλ / λ_0)}} gives {{v = 3.00 * 10^8 * (0.4 / 500.0) = 2.4 * 10^5}} m s⁻¹. Using the full peak-to-peak span (0.8 nm) wrongly doubles the speed to {{4.8 * 10^5}} m s⁻¹.",
        hints: [
          "Measure the maximum shift {{Δλ}} from the rest wavelength 500.0 nm, not the full peak-to-peak range!",
          "Calculate {{v = c (0.4 / 500.0)}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Combined moving source and moving observer",
        question:
          "An emergency truck sounding a 600 Hz siren drives due east at 40 m s⁻¹ directly toward a car driving due west toward the truck at 20 m s⁻¹ in still air ({{v = 340}} m s⁻¹). What frequency does the car driver hear?",
        options: ["680 Hz", "706 Hz", "720 Hz", "729 Hz"],
        answerIndex: 2,
        explanation:
          "Ahead of the approaching truck, the sound wavelength is compressed to {{λ' = (340 - 40) / 600 = 300 / 600}} m. The approaching car sweeps through these crests at relative speed {{340 + 20 = 360}} m s⁻¹, giving {{f' = (v + u_o) / λ' = 600 * (360 / 300) = 720}} Hz. Combining both speeds into one moving source at 60 m s⁻¹ wrongly gives 729 Hz, while ignoring the car's motion yields 680 Hz.",
        hints: [
          "First find the compressed wavelength in air ahead of the truck: {{λ' = (v - u_s) / f}}.",
          "Then find how many crests per second the oncoming car intercepts at speed {{v + u_o}}: {{f' = f ((v + u_o) / (v - u_s))}}.",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Inverting reflected radar double Doppler equation",
        question:
          "A stationary police radar emits 15.0 GHz microwaves toward an oncoming car and measures a reflected frequency shift of {{Δf = 2.50}} kHz. Using {{Δf / f ≈ (2 v) / c}} ({{c = 3.00 * 10^8}} m s⁻¹), what is the speed of the car?",
        options: ["50.0 m s⁻¹", "12.5 m s⁻¹", "37.5 m s⁻¹", "25.0 m s⁻¹"],
        answerIndex: 3,
        explanation:
          "Rearranging {{Δf / f = (2 v) / c}} gives {{v = (c Δf) / (2 f) = (3.00 * 10^8 * 2.50 * 10^3) / (2 * 15.0 * 10^9) = 25.0}} m s⁻¹. Omitting the factor of 2 from the reflection gives double the actual speed (50.0 m s⁻¹), while dividing by 4 gives 12.5 m s⁻¹.",
        hints: [
          "Convert 15.0 GHz to {{15.0 * 10^9}} Hz and 2.50 kHz to {{2.50 * 10^3}} Hz.",
          "Rearrange {{Δf / f = (2 v) / c}} for {{v = (c Δf) / (2 f)}} — keep the factor of 2 in the denominator!",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Harmonic mean recovery of true source frequency",
        question:
          "A propeller aircraft flies at constant speed along a straight path directly past a stationary ground microphone. The microphone records 600 Hz as the plane approaches and 400 Hz as it recedes. What is the true rest frequency emitted by the aircraft?",
        options: ["500 Hz", "480 Hz", "490 Hz", "520 Hz"],
        answerIndex: 1,
        explanation:
          "From {{f_a = f v / (v - u_s)}} and {{f_r = f v / (v + u_s)}}, taking reciprocals gives {{1 / f_a + 1 / f_r = (v - u_s + v + u_s) / (f v) = 2 / f}}. Thus {{f = (2 f_a f_r) / (f_a + f_r) = (2 * 600 * 400) / (600 + 400) = 480}} Hz. Taking the arithmetic midpoint {{(600 + 400) / 2 = 500}} Hz is a classic trap because moving-source shifts are asymmetric.",
        hints: [
          "Write {{1 / f_a = (v - u_s) / (f v)}} and {{1 / f_r = (v + u_s) / (f v)}}, then add the two equations to eliminate {{u_s}}.",
          "Remember that an approaching source shifts upward *more* than a receding source shifts downward, so {{f}} is slightly below 500 Hz!",
        ],
      },
      {
        id: "c2-wave-phenomena-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Doppler-shifted source exciting pipe resonance",
        question:
          "An open–open organ pipe resonates in its fundamental mode at 340 Hz in still air ({{v = 340}} m s⁻¹). A tuning fork emitting 320 Hz is mounted on a trolley and pushed directly toward the stationary pipe. At what speed must the trolley move so the Doppler-shifted sound excites the pipe's fundamental resonance?",
        options: ["20 m s⁻¹", "21.3 m s⁻¹", "10 m s⁻¹", "40 m s⁻¹"],
        answerIndex: 0,
        explanation:
          "To excite the pipe's fundamental mode, the frequency arriving at the stationary pipe must equal {{f' = 340}} Hz. Using the approaching-source equation {{340 = 320 * (340 / (340 - u_s))}} simplifies directly to {{340 - u_s = 320}}, giving {{u_s = 20}} m s⁻¹. Using the moving-observer equation wrongly gives 21.3 m s⁻¹.",
        hints: [
          "Set the observed frequency {{f'}} at the stationary pipe equal to 340 Hz.",
          "Solve {{340 = 320 * (340 / (340 - u_s))}} for {{u_s}} — notice the factors of 340 cancel immediately!",
        ],
      },
    ],
  },
];
