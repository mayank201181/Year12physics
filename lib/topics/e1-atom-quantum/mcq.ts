import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: Atomic Spectra, Rutherford Scattering & Nuclear Sizing
  // answerIndex spread: [0,1,2,3,1,0,3,2,0,2,3,1,3,0,2] -> 0:4, 1:3, 2:4, 3:4
  // ===========================================================================
  {
    id: "e1-atom-quantum-m1",
    title: "MCQ Set 1 · Atomic Spectra, Rutherford & Nuclear Sizing",
    level: "SL",
    questions: [
      {
        id: "e1-atom-quantum-m1-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Identify",
        question:
          "In the Geiger–Marsden–Rutherford experiment, more than 99% of α-particles pass straight through thin gold foil with negligible deflection. What does this observation directly show?",
        options: [
          "The atom consists mostly of empty space with a tiny nucleus",
          "Gold atoms contain an equal number of protons and neutrons",
          "Alpha particles carry zero net electric charge in a vacuum",
          "Electrons are uniformly embedded across a positive atomic sphere",
        ],
        answerIndex: 0,
        explanation:
          "Because almost all fast α-particles travel straight through undeflected, the dense positive nucleus must occupy a minuscule fraction of the atomic volume, leaving most of the atom as empty space. Backscattering (~1 in 8000), not straight passage, indicates a dense positive core.",
        hints: [
          "Think about what happens when you fire projectiles through a target and almost none hit anything solid.",
          "Compare the nuclear radius (~10⁻¹⁵ m) with the overall atomic radius (~10⁻¹⁰ m).",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        question:
          "Why was the Geiger–Marsden gold-foil apparatus enclosed inside an evacuated (vacuum) chamber?",
        options: [
          "To stop the gold foil from oxidizing when struck by electrons",
          "To prevent α-particles from colliding with and ionizing air molecules",
          "To accelerate the α-particles to relativistic speeds before impact",
          "To eliminate Earth's gravitational force on the α-particle beam",
        ],
        answerIndex: 1,
        explanation:
          "Alpha particles are strongly ionizing and have a range of only a few centimetres in air. Evacuating the chamber prevents collisions with air molecules from slowing down or scattering the beam before it reaches the gold foil and zinc sulfide detector.",
        hints: [
          "How far do α-particles typically travel through ordinary air before stopping?",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "An electron in a hydrogen atom drops from the energy level at −0.85 eV to the level at −3.40 eV. What is the frequency of the emitted photon? (Take {{h = 6.63 * 10^(-34)}} J s and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "{{1.28 * 10^(14)}} Hz",
          "{{3.85 * 10^(14)}} Hz",
          "{{6.15 * 10^(14)}} Hz",
          "{{8.20 * 10^(14)}} Hz",
        ],
        answerIndex: 2,
        explanation:
          "The energy difference is ΔE = −0.85 − (−3.40) = 2.55 eV = 2.55 × 1.60 × 10⁻¹⁹ = 4.08 × 10⁻¹⁹ J. Dividing by Planck's constant gives f = ΔE / h = (4.08 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 6.15 × 10¹⁴ Hz. Using only the −3.40 eV level instead of the energy gap gives the 8.20 × 10¹⁴ Hz distractor.",
        hints: [
          "First find the positive energy gap ΔE = E_upper − E_lower in eV.",
          "Convert ΔE into joules (× 1.60 × 10⁻¹⁹), then divide by h = 6.63 × 10⁻³⁴ J s.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        question:
          "White light passes through a cool, low-pressure hydrogen gas, producing dark absorption lines against a continuous spectrum. Why do these lines appear dark to a viewer along the beam?",
        options: [
          "Absorbed photons are permanently converted into nuclear binding energy",
          "Excited electrons remain stuck in upper energy levels indefinitely",
          "Hydrogen atoms refract those specific wavelengths through 90 degrees",
          "Absorbed photons are re-emitted randomly in all directions rather than along the beam",
        ],
        answerIndex: 3,
        explanation:
          "Hydrogen atoms absorb photons whose energy exactly matches an upward transition along the incident beam. When the excited electrons de-excite shortly afterward, photons are re-emitted isotropically in all directions, so only a tiny fraction continues along the original line of sight, leaving dark lines.",
        hints: [
          "Do excited electrons stay excited forever, or do they quickly drop back down?",
          "In which direction are spontaneously re-emitted photons sent compared with the incoming beam?",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Deduce",
        question:
          "A simplified atom has four bound energy levels at −10.0 eV, −6.0 eV, −3.0 eV, and −1.0 eV. Which photon energy CANNOT be emitted by a transition between two of these levels?",
        options: [
          "3.0 eV",
          "6.0 eV",
          "7.0 eV",
          "9.0 eV",
        ],
        answerIndex: 1,
        explanation:
          "The possible energy differences between pairs of levels are: 10−6 = 4.0 eV, 10−3 = 7.0 eV, 10−1 = 9.0 eV, 6−3 = 3.0 eV, 6−1 = 5.0 eV, and 3−1 = 2.0 eV. Although −6.0 eV is the energy of one level itself, no pair of levels is separated by 6.0 eV.",
        hints: [
          "Photon energies equal DIFFERENCES between pairs of levels, not the energies of single levels.",
          "List all 6 differences between {−10, −6, −3, −1} eV and check which value is missing.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Determine",
        question:
          "Atomic transition X emits a photon of energy 6.0 eV, while transition Y emits a photon of energy 2.0 eV. What is the wavelength ratio {{λ_X / λ_Y}}?",
        options: [
          "1 : 3",
          "3 : 1",
          "1 : 9",
          "9 : 1",
        ],
        answerIndex: 0,
        explanation:
          "Since E = hc/λ, wavelength is inversely proportional to photon energy (λ ∝ 1/E). Therefore λ_X / λ_Y = E_Y / E_X = 2.0 / 6.0 = 1/3 (ratio 1 : 3). Taking 3 : 1 confuses direct and inverse proportionality.",
        hints: [
          "Recall how photon energy E relates to wavelength λ: {{E = hc/λ}}.",
          "Does a higher-energy photon have a shorter or longer wavelength?",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Determine",
        question:
          "Electrons in a large sample of hydrogen atoms are excited up to the *n* = 5 energy level. How many distinct emission spectral lines can be produced as they de-excite to *n* = 1?",
        options: [
          "4 distinct lines",
          "5 distinct lines",
          "8 distinct lines",
          "10 distinct lines",
        ],
        answerIndex: 3,
        explanation:
          "Every distinct pair of levels among n = 1, 2, 3, 4, 5 gives one unique downward transition. The total number of pairs is N(N − 1)/2 = 5 × 4 / 2 = 10 distinct spectral lines (not 4, which only counts direct single-step cascades).",
        hints: [
          "An electron at n = 5 can drop directly to n = 1, or cascade through intermediate levels like 5→3→2→1.",
          "Count all pairs of levels from {5, 4, 3, 2, 1} using N(N − 1)/2.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q08",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "What is the energy, in joules, of a green photon of wavelength 500 nm? (Take {{h = 6.63 * 10^(-34)}} J s and {{c = 3.00 * 10^8}} m s⁻¹.)",
        options: [
          "{{1.99 * 10^(-19)}} J",
          "{{2.49 * 10^(-19)}} J",
          "{{3.98 * 10^(-19)}} J",
          "{{7.96 * 10^(-19)}} J",
        ],
        answerIndex: 2,
        explanation:
          "Using E = hc/λ with λ = 500 × 10⁻⁹ m = 5.00 × 10⁻⁷ m: E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (5.00 × 10⁻⁷) = 1.989 × 10⁻²⁵ / 5.00 × 10⁻⁷ = 3.98 × 10⁻¹⁹ J.",
        hints: [
          "Convert 500 nm to metres: 500 × 10⁻⁹ m.",
          "Substitute into {{E = hc/λ}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Deduce",
        question:
          "A head-on α-particle of kinetic energy {{E_k}} has a distance of closest approach *d* to a stationary nucleus of charge +*Ze*. If the α-particle's kinetic energy is doubled to {{2 E_k}} and it is aimed at a nucleus of charge +2*Ze*, what is the new distance of closest approach?",
        options: [
          "1.0 d",
          "0.5 d",
          "2.0 d",
          "4.0 d",
        ],
        answerIndex: 0,
        explanation:
          "From conservation of energy, E_k = k(2e)(Ze)/d, so d = 2kZe² / E_k ∝ Z / E_k. Doubling both Z (numerator) and E_k (denominator) leaves the distance of closest approach unchanged at d.",
        hints: [
          "Write the closest-approach equation from {{E_k = k q_1 q_2 / d}} and rearrange for d.",
          "Check how d scales with both target proton number Z and initial kinetic energy E_k.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Explain",
        question:
          "When very high-energy α-particles are scattered off a light nucleus, the measured intensity at large scattering angles falls well below Rutherford's prediction. What causes this deviation?",
        options: [
          "The gold foil melts and loses its crystalline lattice arrangement",
          "Orbital electrons begin repelling the α-particles strongly at high speeds",
          "The α-particles come close enough to feel the attractive strong nuclear force",
          "Relativistic length contraction causes the α-particles to miss the nucleus",
        ],
        answerIndex: 2,
        explanation:
          "Rutherford's formula assumes pure electrostatic Coulomb repulsion. When high-energy α-particles approach within ~10⁻¹⁵ m of the nuclear surface, the attractive short-range strong nuclear force acts alongside Coulomb repulsion (and nuclear absorption can occur), causing deviations from Rutherford scattering.",
        hints: [
          "Which force operates only at femtometre separations inside or right at the nuclear boundary?",
          "Rutherford's scattering formula only includes electrostatic repulsion.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "Using {{R = R_0 A^(1/3)}}, what is the ratio of the nuclear radius of lead-216 (*A* = 216) to the nuclear radius of aluminium-27 (*A* = 27)?",
        options: [
          "8.0",
          "4.0",
          "2.8",
          "2.0",
        ],
        answerIndex: 3,
        explanation:
          "Taking the ratio cancels R₀: R_Pb / R_Al = (216 / 27)^(1/3) = 8^(1/3) = 2.0. Getting 8.0 forgets the cube root, while 2.8 mistakenly takes the square root.",
        hints: [
          "Divide the two nuclear radius equations so R₀ cancels out.",
          "Compute {{216/27}} first, then take the cube root.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Compare",
        question:
          "How does the nuclear density of uranium-238 (*A* = 238) compare with the nuclear density of carbon-12 (*A* = 12)?",
        options: [
          "Uranium-238 is nearly 20 times denser because it contains 20 times more nucleons",
          "Both nuclei have approximately the same density because nuclear volume scales with A",
          "Carbon-12 is denser because its protons experience weaker electrostatic repulsion",
          "Uranium-238 is about 2.7 times denser because its radius increases as A^(1/3)",
        ],
        answerIndex: 1,
        explanation:
          "Since R = R₀A^(1/3), nuclear volume V = (4/3)πR³ = (4/3)πR₀³A is proportional to A, and nuclear mass M ≈ Au is also proportional to A. Thus A cancels in ρ = M/V = 3u/(4πR₀³) ≈ 2.3 × 10¹⁷ kg m⁻³, giving nearly identical density for all nuclei.",
        hints: [
          "Write nuclear volume V = (4/3)πR³ in terms of A using {{R = R_0 A^(1/3)}}.",
          "Divide mass M ≈ Au by volume V and see what happens to A.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "High-energy electrons of de Broglie wavelength 2.0 fm diffract off a target nucleus of diameter 8.0 fm. Using {{sin θ ≈ λ/D}}, what is {{sin θ}} for the first diffraction minimum?",
        options: [
          "0.125",
          "0.50",
          "4.0",
          "0.25",
        ],
        answerIndex: 3,
        explanation:
          "Substituting directly into sin θ ≈ λ / D gives sin θ = 2.0 fm / 8.0 fm = 0.25. (Notice 0.50 uses radius instead of diameter, and 4.0 inverts the fraction.)",
        hints: [
          "Check whether the formula uses nuclear diameter D or radius R.",
          "Divide λ = 2.0 fm by D = 8.0 fm.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Determine",
        question:
          "According to the Bohr model of hydrogen, what are the energy *E* and orbital angular momentum *L* of an electron in the *n* = 3 stationary state?",
        options: [
          "E = −1.51 eV and L = 3h / (2π)",
          "E = −4.53 eV and L = 3h / (2π)",
          "E = −1.51 eV and L = 9h / (2π)",
          "E = −3.40 eV and L = h / (2π)",
        ],
        answerIndex: 0,
        explanation:
          "Hydrogen energy levels satisfy E_n = −13.6/n² eV, so E_3 = −13.6 / 9 = −1.51 eV. Bohr's angular momentum condition is L = nh/(2π), which for n = 3 gives L = 3h/(2π). Notice E scales with 1/n² whereas L scales linearly with n.",
        hints: [
          "Use {{E_n = -13.6/n^2}} eV — remember to square n in the denominator!",
          "Use {{L = nh/(2π)}} — here n is NOT squared.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Predict",
        question:
          "A hydrogen atom initially in the *n* = 2 state ({{E_2 = -3.40}} eV) is struck by a single photon of energy 5.00 eV. What is the outcome?",
        options: [
          "The photon passes through unabsorbed because 5.00 eV misses every bound level",
          "The electron jumps to n = 5 and emits a 1.60 eV infrared photon immediately",
          "The atom is ionized and the freed electron leaves with 1.60 eV kinetic energy",
          "The atom is ionized and the freed electron leaves with 8.40 eV kinetic energy",
        ],
        answerIndex: 2,
        explanation:
          "Above E = 0 (n = ∞), electron energies form a continuum rather than discrete levels. Since the photon energy (5.00 eV) exceeds the 3.40 eV needed to ionize the atom from n = 2, the photon IS absorbed, freeing the electron with excess kinetic energy E_k = 5.00 − 3.40 = 1.60 eV.",
        hints: [
          "How much energy is needed to raise an electron from n = 2 (−3.40 eV) to ionization (0 eV)?",
          "Are free electron energies above E = 0 discrete or continuous?",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q16",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        question:
          "In the Geiger–Marsden gold-foil experiment, why do orbiting atomic electrons fail to cause large-angle backscattering of incoming α-particles?",
        options: [
          "Orbital electrons carry zero net charge whenever an α-particle enters the foil",
          "An α-particle is roughly 7300 times more massive than an electron, so collisions barely deflect it",
          "Electrostatic attraction between positive α-particles and electrons always cancels out completely",
          "Electrons orbit too slowly to interact with fast-moving radioactive particles",
        ],
        answerIndex: 1,
        explanation:
          "An α-particle has ~7300 times the mass of an electron — like a bowling ball striking a ping-pong ball — so encounters with electrons cause negligible deflection. Backscattering (> 90°) requires a massive, dense positive nucleus. Assuming opposite-charge attraction cancels out or electrons carry zero charge are common misconceptions.",
        hints: [
          "Compare the mass of an α-particle (4 nucleons) with the mass of a single electron.",
          "Think of a heavy bowling ball colliding with a tiny ping-pong ball.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q17",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "In a three-level atom, an electron dropping from level 3 to level 2 emits a photon of wavelength 600 nm, and dropping from level 2 to level 1 emits a photon of wavelength 300 nm. What wavelength is emitted during a direct transition from level 3 to level 1?",
        options: [
          "900 nm",
          "450 nm",
          "300 nm",
          "200 nm",
        ],
        answerIndex: 3,
        explanation:
          "Photon energies add directly: ΔE₃₁ = ΔE₃₂ + ΔE₂₁, so hc/λ₃₁ = hc/λ₃₂ + hc/λ₂₁, giving 1/λ₃₁ = 1/600 + 1/300 = 3/600 = 1/200 nm⁻¹ and therefore λ₃₁ = 200 nm. Adding wavelengths directly (900 nm) or averaging them (450 nm) is a classic trap because energy is inversely proportional to wavelength.",
        hints: [
          "Energy is conserved across the cascade: {{ΔE_(3->1) = ΔE_(3->2) + ΔE_(2->1)}}.",
          "Substitute {{E = hc/λ}} into each term so that {{1/λ_(3->1) = 1/600 + 1/300}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q18",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Compare",
        question:
          "In the hydrogen emission spectrum, how do transitions in the ultraviolet Lyman series compare with transitions in the infrared Paschen series?",
        options: [
          "Lyman transitions end on n = 1, releasing larger energy gaps and shorter wavelengths",
          "Lyman transitions end on n = 3, releasing larger energy gaps and longer wavelengths",
          "Paschen transitions end on n = 1, releasing smaller energy gaps and shorter wavelengths",
          "Paschen transitions end on n = 2, releasing larger energy gaps and shorter wavelengths",
        ],
        answerIndex: 0,
        explanation:
          "In hydrogen, Lyman lines correspond to downward jumps ending at the ground state n = 1 (largest ΔE, ultraviolet, shortest λ), Balmer lines end at n = 2 (visible), and Paschen lines end at n = 3 (smallest ΔE of the three, infrared, longest λ). Associating larger energy with longer wavelength reverses the inverse relation E = hc/λ.",
        hints: [
          "Recall which lower level n defines the Lyman (UV), Balmer (visible), and Paschen (IR) series.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "A proton (charge +*e*) and an α-particle (charge +2*e*) are fired head-on with the exact same initial kinetic energy toward identical stationary platinum nuclei. What is the ratio {{d_p / d_α}} of their distances of closest approach?",
        options: [
          "0.25",
          "2.0",
          "0.50",
          "4.0",
        ],
        answerIndex: 2,
        explanation:
          "At closest approach, E_k = k q₁ q₂ / d, so d = k q₁ Z e / E_k is directly proportional to the projectile charge q₁ when E_k and target charge Ze are identical. Because a proton has half the charge of an α-particle (+e vs +2e), it gets twice as close: d_p / d_α = 1/2 = 0.50. Choosing 2.0 inverts the ratio, while 0.25 mistakenly squares the charge ratio.",
        hints: [
          "Rearrange {{E_k = k q_1 q_2 / d}} to see how d depends on projectile charge {{q_1}}.",
          "Compare {{q_1 = +e}} for a proton with {{q_1 = +2e}} for an α-particle at identical {{E_k}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m1-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "In the Bohr model of hydrogen, the ground-state (*n* = 1) orbital radius is {{r_1 = 5.29 * 10^(-11)}} m. What are the orbital radius {{r_4}} and total energy {{E_4}} of the electron in the *n* = 4 stationary state?",
        options: [
          "{{r_4 = 2.12 * 10^(-10)}} m and {{E_4 = -3.40}} eV",
          "{{r_4 = 8.46 * 10^(-10)}} m and {{E_4 = -0.85}} eV",
          "{{r_4 = 8.46 * 10^(-10)}} m and {{E_4 = -3.40}} eV",
          "{{r_4 = 2.12 * 10^(-10)}} m and {{E_4 = -0.85}} eV",
        ],
        answerIndex: 1,
        explanation:
          "In the Bohr model, orbital radii scale as r_n = n² r₁ and energies scale as E_n = −13.6/n² eV. For n = 4, n² = 16, giving r₄ = 16 × 5.29 × 10⁻¹¹ = 8.46 × 10⁻¹⁰ m and E₄ = −13.6 / 16 = −0.85 eV. Obtaining 2.12 × 10⁻¹⁰ m or −3.40 eV comes from the common trap of scaling linearly with n (factor of 4) instead of n² (factor of 16).",
        hints: [
          "Recall both Bohr scaling laws: {{r_n ∝ n^2}} and {{E_n = -13.6 / n^2}} eV.",
          "Evaluate {{n^2 = 16}} and apply it to both {{r_1}} and −13.6 eV.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: Photoelectric Effect & Compton Scattering (HL)
  // answerIndex spread: [2,0,3,1,2,3,0,1,3,0,1,2,1,2,0] -> 0:4, 1:4, 2:4, 3:3
  // ===========================================================================
  {
    id: "e1-atom-quantum-m2",
    title: "MCQ Set 2 · Photoelectric Effect & Compton Scattering",
    level: "HL",
    questions: [
      {
        id: "e1-atom-quantum-m2-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Define",
        question:
          "In the photoelectric effect, what is the physical meaning of the work function Φ of a metal?",
        options: [
          "The kinetic energy of the fastest electron emitted by ultraviolet light",
          "The energy required to completely ionize an isolated metal atom in a gas",
          "The minimum energy required to liberate an electron from the metal surface",
          "The electric potential difference needed to stop all emitted photoelectrons",
        ],
        answerIndex: 2,
        explanation:
          "The work function Φ is defined as the minimum energy needed to remove a delocalized electron from the surface of a solid metal into vacuum (equal to h f₀). Stopping potential is Φ subtracted from hf then divided by e.",
        hints: [
          "Think about the threshold condition where an electron just barely escapes with zero kinetic energy.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Predict",
        question:
          "Monochromatic light of frequency above the threshold frequency strikes a clean metal cathode. If the light intensity is doubled while its frequency stays constant, what happens to the stopping potential {{V_s}} and the maximum photocurrent *I*?",
        options: [
          "V_s remains unchanged and I doubles",
          "V_s doubles and I remains unchanged",
          "Both V_s and I double",
          "V_s increases by √2 and I doubles",
        ],
        answerIndex: 0,
        explanation:
          "At constant frequency, each photon still carries the same energy hf, so E_k,max = hf − Φ and V_s = E_k,max/e remain unchanged. Doubling intensity doubles the number of photons arriving per second, which doubles the rate of electron emission and therefore doubles the photocurrent I.",
        hints: [
          "Remember: frequency controls individual photon energy; intensity controls photon arrival rate.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        question:
          "When strictly monochromatic ultraviolet light strikes a sodium surface, emitted photoelectrons are detected with kinetic energies ranging from 0 up to {{E_(k,max)}}. Why do they not all have the same kinetic energy?",
        options: [
          "Monochromatic photons actually carry a continuous spread of energies",
          "Individual electrons can absorb two or three photons simultaneously",
          "The metal's work function oscillates randomly as light strikes it",
          "Electrons below the surface lose extra energy in collisions while escaping",
        ],
        answerIndex: 3,
        explanation:
          "Every incident photon has identical energy hf. Surface electrons need only the minimum work function Φ to escape and leave with E_k,max = hf − Φ, whereas electrons originating deeper inside the metal suffer inelastic collisions and lose additional energy before reaching the surface.",
        hints: [
          "Are all conduction electrons sitting right on the top atomic layer of the metal?",
          "What happens to an electron's energy as it travels upward through the metal lattice?",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "Photons of energy 5.10 eV illuminate a metal plate whose work function is 2.30 eV. What is the stopping potential {{V_s}}?",
        options: [
          "2.30 V",
          "2.80 V",
          "5.10 V",
          "7.40 V",
        ],
        answerIndex: 1,
        explanation:
          "By Einstein's equation, E_k,max = hf − Φ = 5.10 − 2.30 = 2.80 eV. Since eV_s = E_k,max, an energy of 2.80 eV corresponds directly to a stopping potential of 2.80 V. Adding Φ instead of subtracting gives the 7.40 V distractor.",
        hints: [
          "Apply {{E_(k,max) = hf - Φ}} directly in electronvolts.",
          "Recall that 1 eV divided by charge e is simply 1 volt.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "A metal exhibits a photoelectric threshold frequency of {{6.00 * 10^(14)}} Hz. What is its work function Φ in joules? (Take {{h = 6.63 * 10^(-34)}} J s.)",
        options: [
          "{{1.11 * 10^(-19)}} J",
          "{{2.49 * 10^(-19)}} J",
          "{{3.98 * 10^(-19)}} J",
          "{{6.63 * 10^(-19)}} J",
        ],
        answerIndex: 2,
        explanation:
          "At threshold frequency f₀, E_k,max = 0, so Φ = h f₀ = (6.63 × 10⁻³⁴) × (6.00 × 10¹⁴) = 3.98 × 10⁻¹⁹ J.",
        hints: [
          "Set {{E_(k,max) = 0}} in {{E_(k,max) = hf - Φ}}.",
          "Multiply Planck's constant h by {{f_0 = 6.00 * 10^(14)}} Hz.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Compare",
        question:
          "Stopping potential {{V_s}} is plotted against incident frequency *f* for two metals X and Y, where metal Y has a larger work function than metal X ({{Φ_Y > Φ_X}}). How do the two straight-line graphs compare?",
        options: [
          "Metal Y has a steeper gradient and passes through the same x-intercept",
          "Metal Y has a shallower gradient and a smaller threshold frequency",
          "Both lines share the same y-intercept while metal Y has a steeper gradient",
          "Both lines are parallel with gradient h/e, and metal Y sits to the right of X",
        ],
        answerIndex: 3,
        explanation:
          "From V_s = (h/e)f − Φ/e, the gradient h/e is a universal ratio of fundamental constants, so both metals produce parallel lines. Because Φ_Y > Φ_X, metal Y has a higher threshold frequency f₀ = Φ/h (shifted right) and a more negative y-intercept −Φ/e.",
        hints: [
          "Write {{V_s}} in straight-line form {{y = mx + c}}: {{V_s = (h/e)f - Φ/e}}.",
          "Does the gradient {{h/e}} depend on the choice of metal?",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Identify",
        question:
          "If the maximum kinetic energy {{E_(k,max)}} (in joules) of emitted photoelectrons is plotted against light frequency *f* (in Hz), what do the gradient and vertical intercept represent?",
        options: [
          "Gradient is h and vertical intercept is −Φ",
          "Gradient is h/e and vertical intercept is −Φ/e",
          "Gradient is Φ and vertical intercept is −h",
          "Gradient is e/h and vertical intercept is −Φ",
        ],
        answerIndex: 0,
        explanation:
          "Einstein's equation E_k,max = hf − Φ is already in y = mx + c form when y = E_k,max (in joules) and x = f (in Hz), so the gradient is h and the vertical intercept is −Φ. The h/e gradient applies only when V_s (in volts) is plotted on the vertical axis.",
        hints: [
          "Check which variable is on the vertical axis: {{E_(k,max)}} (joules) or {{V_s}} (volts)?",
          "Match {{E_(k,max) = h f - Φ}} directly to {{y = m x + c}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Identify",
        question:
          "Potassium has a photoelectric threshold wavelength of 540 nm. Which light source will eject photoelectrons from a clean potassium plate?",
        options: [
          "Very intense red laser light of wavelength 650 nm",
          "Very dim blue light of wavelength 450 nm",
          "High-power infrared radiation of wavelength 900 nm",
          "Bright yellow sodium light of wavelength 590 nm",
        ],
        answerIndex: 1,
        explanation:
          "Photoelectric emission requires f ≥ f₀, which means λ ≤ λ₀ (shorter wavelength = higher photon energy). Only 450 nm blue light has λ ≤ 540 nm, and it ejects electrons immediately even at very low intensity.",
        hints: [
          "Remember that higher frequency corresponds to a SHORTER wavelength.",
          "Compare each wavelength against the maximum (threshold) wavelength of 540 nm.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Deduce",
        question:
          "Light of frequency *f* ejects photoelectrons from a metal (with work function Φ > 0) with maximum kinetic energy *E*. If the incident frequency is doubled to 2*f* on the same metal, what is the new maximum kinetic energy?",
        options: [
          "Equal to E",
          "Between E and 2E",
          "Exactly equal to 2E",
          "Greater than 2E",
        ],
        answerIndex: 3,
        explanation:
          "Initially E = hf − Φ, so hf = E + Φ. Doubling the frequency gives E' = h(2f) − Φ = 2(E + Φ) − Φ = 2E + Φ. Since Φ > 0, the new maximum kinetic energy is strictly greater than 2E! Students often assume direct proportionality (2E) and forget the negative intercept −Φ.",
        hints: [
          "Write {{E = hf - Φ}} and express {{hf}} in terms of E and Φ.",
          "Substitute {{2f}} into {{E' = 2hf - Φ}} and compare with {{2E}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "What is the linear momentum of an X-ray photon of wavelength {{3.32 * 10^(-10)}} m? (Take {{h = 6.63 * 10^(-34)}} J s.)",
        options: [
          "{{2.00 * 10^(-24)}} kg m s⁻¹",
          "{{6.00 * 10^(-16)}} kg m s⁻¹",
          "{{2.20 * 10^(-43)}} kg m s⁻¹",
          "{{5.00 * 10^(23)}} kg m s⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Photon momentum is p = h / λ = (6.63 × 10⁻³⁴) / (3.32 × 10⁻¹⁰) = 2.00 × 10⁻²⁴ kg m s⁻¹. Multiplying h by λ instead of dividing produces 2.20 × 10⁻⁴³.",
        hints: [
          "Use the photon momentum formula {{p = h/λ}}.",
          "Check the powers of ten: {{10^(-34) / 10^(-10) = 10^(-24)}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "An X-ray photon undergoes Compton scattering straight backward (θ = 180°) off a stationary free electron. Using {{h/(m_e c) = 2.43 * 10^(-12)}} m, what is the wavelength shift Δλ?",
        options: [
          "0 m",
          "{{4.86 * 10^(-12)}} m",
          "{{2.43 * 10^(-12)}} m",
          "{{9.72 * 10^(-12)}} m",
        ],
        answerIndex: 1,
        explanation:
          "From Δλ = (h / m_e c)(1 − cos θ), at θ = 180° we have cos 180° = −1, so 1 − cos 180° = 2. Thus Δλ = 2 × 2.43 × 10⁻¹² = 4.86 × 10⁻¹² m (the maximum possible Compton shift).",
        hints: [
          "Recall that cos 180° = −1 (not 0 or +1).",
          "Evaluate {{1 - (-1)}} and multiply by the Compton wavelength {{2.43 * 10^(-12)}} m.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Predict",
        question:
          "In a Compton scattering experiment at a fixed scattering angle of 90°, the incident X-ray wavelength {{λ_i}} is doubled. How does the wavelength shift {{Δλ = λ_f - λ_i}} change?",
        options: [
          "It doubles because the shift is proportional to the incident wavelength",
          "It halves because lower-energy photons transfer less momentum",
          "It remains unchanged because Δλ depends only on the scattering angle θ",
          "It falls to one quarter because photon energy scales inversely with λ",
        ],
        answerIndex: 2,
        explanation:
          "In Δλ = (h / m_e c)(1 − cos θ), the incident wavelength λ_i does not appear at all! Therefore Δλ depends strictly on θ and stays constant at 2.43 pm for θ = 90° (only the fractional shift Δλ / λ_i halves).",
        hints: [
          "Look closely at every symbol inside {{Δλ = (h/(m_e c))(1 - cos θ)}}.",
          "Does {{λ_i}} appear anywhere on the right-hand side?",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Identify",
        question:
          "During Compton scattering off a stationary free electron, at which photon scattering angle θ does the recoiling electron acquire the MAXIMUM kinetic energy?",
        options: [
          "0° (undeflected forward scattering)",
          "180° (head-on backward scattering)",
          "90° (perpendicular scattering)",
          "45° (intermediate oblique scattering)",
        ],
        answerIndex: 1,
        explanation:
          "By conservation of energy, the electron's kinetic energy equals the photon's energy loss (hc/λ_i − hc/λ_f). Energy loss is maximized when Δλ = (h/m_e c)(1 − cos θ) is largest, which happens when cos θ = −1, i.e., θ = 180°.",
        hints: [
          "Where does the recoiling electron's kinetic energy come from?",
          "Which angle θ maximizes {{1 - cos θ}} and therefore maximizes the photon's energy loss?",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q14",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "A monochromatic laser emits {{5.0 * 10^(18)}} photons per second, each of frequency {{6.0 * 10^(14)}} Hz. What is the total radiant power of the laser beam? (Take {{h = 6.63 * 10^(-34)}} J s.)",
        options: [
          "0.50 W",
          "1.0 W",
          "2.0 W",
          "4.0 W",
        ],
        answerIndex: 2,
        explanation:
          "Each photon carries energy E = hf = 6.63 × 10⁻³⁴ × 6.0 × 10¹⁴ = 3.98 × 10⁻¹⁹ J. Total power is P = (number of photons per second) × E = (5.0 × 10¹⁸) × (3.98 × 10⁻¹⁹) = 1.99 W ≈ 2.0 W.",
        hints: [
          "First find the energy of one single photon using {{E = hf}}.",
          "Multiply single-photon energy by the number of photons emitted per second.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Predict",
        question:
          "Monochromatic light illuminates a metal plate above its threshold frequency. The wavelength λ is decreased while the total incident light **power (intensity)** is kept strictly constant. Assuming the same fraction of photons eject electrons, what happens to the stopping potential {{V_s}} and the maximum photocurrent?",
        options: [
          "V_s increases and the maximum photocurrent decreases",
          "V_s increases and the maximum photocurrent stays constant",
          "V_s decreases and the maximum photocurrent increases",
          "V_s stays constant and the maximum photocurrent decreases",
        ],
        answerIndex: 0,
        explanation:
          "Decreasing λ raises frequency f and photon energy hf, so E_k,max and V_s increase. However, since total power P = (N/t)·hf is constant and each photon now carries MORE energy, fewer photons arrive per second (N/t decreases) — causing the maximum photocurrent to decrease!",
        hints: [
          "First decide how shorter wavelength λ changes single-photon energy {{hc/λ}} and thus {{V_s}}.",
          "Next use {{P = (N/t) * (hc/λ)}} at CONSTANT power P: what happens to photon arrival rate N/t?",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "Ultraviolet radiation produces a stopping potential of 1.44 V on a clean sodium surface. What is the maximum speed of the emitted photoelectrons? (Take {{m_e = 9.11 * 10^(-31)}} kg and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "{{3.56 * 10^5}} m s⁻¹",
          "{{5.03 * 10^5}} m s⁻¹",
          "{{1.01 * 10^6}} m s⁻¹",
          "{{7.11 * 10^5}} m s⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "The fastest photoelectrons satisfy (1/2) m_e v_max² = e V_s, so v_max = √(2 e V_s / m_e) = √(2 × 1.60 × 10⁻¹⁹ × 1.44 / 9.11 × 10⁻³¹) = √(5.06 × 10¹¹) = 7.11 × 10⁵ m s⁻¹. Omitting the factor of 2 in kinetic energy yields the tempting 5.03 × 10⁵ m s⁻¹ distractor.",
        hints: [
          "Equate maximum kinetic energy {{(1/2) m_e v_(max)^2}} to {{e V_s}}.",
          "Solve for {{v_(max) = sqrt(2 e V_s / m_e)}} — do not forget the factor of 2!",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Deduce",
        question:
          "In a Millikan photoelectric investigation, the straight-line graph of stopping potential {{V_s}} against frequency *f* extrapolates to a vertical intercept of −2.60 V at *f* = 0. What is the metal's work function Φ in joules? (Take {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "{{1.63 * 10^(-19)}} J",
          "{{4.16 * 10^(-19)}} J",
          "{{2.60 * 10^(-19)}} J",
          "{{8.32 * 10^(-19)}} J",
        ],
        answerIndex: 1,
        explanation:
          "From V_s = (h/e) f − Φ/e, the extrapolated vertical intercept at f = 0 equals −Φ/e = −2.60 V, so Φ = 2.60 eV. Converting to joules gives Φ = 2.60 × 1.60 × 10⁻¹⁹ = 4.16 × 10⁻¹⁹ J. Leaving the numerical value 2.60 unmultiplied by e or dividing by e instead of multiplying are common exam slips.",
        hints: [
          "Match {{V_s = (h/e) f - Φ/e}} to {{y = m x + c}} to interpret the vertical intercept.",
          "Convert the work function from electronvolts to joules by multiplying by {{e = 1.60 * 10^(-19)}} C.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        question:
          "A clean metal cathode is illuminated by intensely bright monochromatic light whose frequency *f* is slightly below the threshold frequency {{f_0}}. Why is zero photocurrent measured even after prolonged exposure?",
        options: [
          "High-intensity light reflects completely off clean metal surfaces below threshold",
          "Electrons lose their kinetic energy to thermal vibrations before reaching the surface",
          "Each photon delivers energy hf < Φ in a one-to-one interaction, so no electron can escape",
          "The collector anode reverses polarity automatically when photon frequency drops below f₀",
        ],
        answerIndex: 2,
        explanation:
          "In Einstein's photon model, photoelectric absorption is a one-to-one interaction between a single photon and a single electron. When f < f₀, each photon carries energy hf < Φ, which is insufficient to overcome the work function; raising intensity only increases the arrival rate of under-energetic photons rather than allowing an electron to accumulate energy over time.",
        hints: [
          "Can a conduction electron save up energy from multiple low-energy photons over time?",
          "Compare single-photon energy {{hf}} with the metal's work function Φ when {{f < f_0}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "During a Compton scattering experiment off stationary free electrons, an X-ray photon's wavelength increases by {{0.712 * 10^(-12)}} m. Taking {{h/(m_e c) = 2.43 * 10^(-12)}} m, through what scattering angle θ was the photon deflected?",
        options: [
          "45°",
          "30°",
          "60°",
          "90°",
        ],
        answerIndex: 0,
        explanation:
          "Using Δλ = (h/m_e c)(1 − cos θ), we get 1 − cos θ = 0.712 / 2.43 = 0.293, so cos θ = 1 − 0.293 = 0.707 = √2/2, giving θ = 45°. Setting cos θ = 0.293 directly (forgetting to subtract from 1) is a common mistake that yields ~73° instead of 45°.",
        hints: [
          "Divide Δλ by the Compton wavelength {{2.43 * 10^(-12)}} m to find {{(1 - cos θ)}}.",
          "Solve for {{cos θ}} first, then take the inverse cosine in degrees.",
        ],
      },
      {
        id: "e1-atom-quantum-m2-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "An X-ray photon of initial wavelength 0.0500 nm undergoes Compton scattering straight backward (θ = 180°) off a stationary free electron, emerging with wavelength 0.0549 nm. What is the magnitude of the linear momentum transferred to the recoiling electron? (Take {{h = 6.63 * 10^(-34)}} J s.)",
        options: [
          "{{1.18 * 10^(-24)}} kg m s⁻¹",
          "{{1.21 * 10^(-23)}} kg m s⁻¹",
          "{{1.33 * 10^(-23)}} kg m s⁻¹",
          "{{2.53 * 10^(-23)}} kg m s⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Momentum is a vector! Taking the initial photon direction as positive, p_i = +h/λ_i = +1.326 × 10⁻²³ kg m s⁻¹ and the backscattered photon has p_f = −h/λ_f = −1.208 × 10⁻²³ kg m s⁻¹. By momentum conservation, the electron acquires p_e = p_i − p_f = 1.326 × 10⁻²³ + 1.208 × 10⁻²³ = 2.53 × 10⁻²³ kg m s⁻¹. Subtracting the magnitudes (1.18 × 10⁻²⁴ kg m s⁻¹) is a classic trap that ignores the sign reversal at θ = 180°.",
        hints: [
          "Remember that linear momentum is a vector: after θ = 180° backscattering, the photon moves in the OPPOSITE direction.",
          "Apply {{p_i = -p_f + p_e}}, so {{p_e = h/λ_i + h/λ_f}}.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: Matter Waves, Wave-Particle Duality & Mixed Synthesis
  // answerIndex spread: [1,3,0,2,3,1,2,0,1,3,0,2,0,1,3] -> 0:4, 1:4, 2:3, 3:4
  // ===========================================================================
  {
    id: "e1-atom-quantum-m3",
    title: "MCQ Set 3 · Matter Waves, Duality & Mixed Synthesis",
    level: "HL",
    questions: [
      {
        id: "e1-atom-quantum-m3-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "An electron moves with linear momentum {{3.32 * 10^(-24)}} kg m s⁻¹. What is its de Broglie wavelength? (Take {{h = 6.63 * 10^(-34)}} J s.)",
        options: [
          "{{5.00 * 10^(-11)}} m",
          "{{2.00 * 10^(-10)}} m",
          "{{2.20 * 10^(-57)}} m",
          "{{5.00 * 10^9}} m",
        ],
        answerIndex: 1,
        explanation:
          "By de Broglie's equation, λ = h / p = (6.63 × 10⁻³⁴) / (3.32 × 10⁻²⁴) = 2.00 × 10⁻¹⁰ m (0.200 nm). Dividing p by h gives 5.00 × 10⁹ m.",
        hints: [
          "Apply {{λ = h/p}} and check the exponent {{10^(-34) / 10^(-24) = 10^(-10)}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Predict",
        question:
          "In a thin-graphite electron diffraction tube, the accelerating potential difference is raised from 1.5 kV to 6.0 kV. How do the electron de Broglie wavelength λ and the diameter of the diffraction rings on the screen change?",
        options: [
          "λ doubles and the diffraction rings expand",
          "λ halves and the diffraction rings expand",
          "λ quarters and the diffraction rings contract",
          "λ halves and the diffraction rings contract",
        ],
        answerIndex: 3,
        explanation:
          "Since λ = h / √(2meV), quadrupling V multiplies λ by 1/√4 = 1/2 (λ halves). Because diffraction angle obeys sin θ ∝ λ/d, halving λ decreases θ so the concentric rings contract.",
        hints: [
          "How does {{λ = h/sqrt(2meV)}} scale when V is multiplied by 4?",
          "Does a shorter wavelength diffract through a larger or smaller angle?",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        question:
          "A proton (mass {{m_p}}) and an electron (mass {{m_e}}) have the exact same non-relativistic kinetic energy {{E_k}}. How do their de Broglie wavelengths compare?",
        options: [
          "The electron has a longer wavelength by a factor of {{sqrt(m_p / m_e)}}",
          "The proton has a longer wavelength by a factor of {{sqrt(m_p / m_e)}}",
          "Both particles have equal wavelengths because their kinetic energies match",
          "The electron has a longer wavelength by a factor of {{m_p / m_e}}",
        ],
        answerIndex: 0,
        explanation:
          "Since λ = h / √(2mE_k), at identical kinetic energy λ ∝ 1/√m. The lighter electron has smaller momentum and therefore a LONGER wavelength than the proton by a factor of √(m_p / m_e) ≈ 42.9. The factor m_p / m_e applies only when speeds (not kinetic energies) are equal.",
        hints: [
          "Express momentum p in terms of mass m and kinetic energy {{E_k}}: {{p = sqrt(2m E_k)}}.",
          "Substitute into {{λ = h/p}} and take the ratio {{λ_e / λ_p}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "Particle 1 (charge *q*, mass *m*) and Particle 2 (charge 2*q*, mass 8*m*) are both accelerated from rest through the same potential difference *V*. What is the ratio {{λ_2 / λ_1}} of their de Broglie wavelengths?",
        options: [
          "{{1/16}}",
          "{{1/2}}",
          "{{1/4}}",
          "4",
        ],
        answerIndex: 2,
        explanation:
          "From λ = h / √(2mqV), at fixed V we have λ ∝ 1/√(mq). Thus λ_2 / λ_1 = √(mq / (8m · 2q)) = √(1/16) = 1/4.",
        hints: [
          "Write {{λ = h/sqrt(2 m q V)}} for both particles.",
          "Take the ratio {{λ_2 / λ_1 = sqrt((m_1 q_1) / (m_2 q_2))}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Explain",
        question:
          "Why is diffraction readily observed for electrons passing through graphite crystal, yet completely unobservable for a moving tennis ball passing through a doorway?",
        options: [
          "Only electrically charged particles possess a de Broglie matter wave",
          "Macroscopic objects travel too slowly for relativistic wave effects",
          "A tennis ball's wavelength is far larger than the width of a doorway",
          "A tennis ball's wavelength is enormously smaller than the doorway width",
        ],
        answerIndex: 3,
        explanation:
          "Observable diffraction requires λ to be comparable to the aperture/spacing d. Because a tennis ball has huge momentum p = mv, its de Broglie wavelength λ = h/p (~10⁻³³ m) is utterly minuscule compared with a ~1 m doorway, making any diffraction angle far too small to observe.",
        hints: [
          "Estimate the order of magnitude of {{λ = h/(mv)}} for a 0.06 kg ball at 10 m s⁻¹.",
          "Compare that wavelength with a 1 m doorway.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Identify",
        question:
          "Which pair of experimental observations provides direct evidence for the **wave nature of matter** and the **particle nature of light**, respectively?",
        options: [
          "Compton scattering and Young's double-slit fringes",
          "Electron diffraction and the photoelectric effect",
          "The photoelectric effect and X-ray diffraction",
          "Atomic emission spectra and single-slit light diffraction",
        ],
        answerIndex: 1,
        explanation:
          "Electron diffraction through crystals demonstrates wave interference of matter particles (electrons), while the photoelectric effect (and Compton scattering) demonstrates the discrete particle/photon nature of electromagnetic radiation.",
        hints: [
          "Match 'wave nature of matter' to an interference/diffraction experiment using electrons.",
          "Match 'particle nature of light' to an experiment where light transfers energy/momentum in discrete packets.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Determine",
        question:
          "According to de Broglie's standing-wave interpretation of the Bohr atom, how many complete electron de Broglie wavelengths fit around the circumference of the *n* = 3 stationary orbit of hydrogen?",
        options: [
          "1 wavelength",
          "2 wavelengths",
          "3 wavelengths",
          "9 wavelengths",
        ],
        answerIndex: 2,
        explanation:
          "The standing-wave condition 2πr = nλ requires exactly n complete de Broglie wavelengths around the nth orbit so the electron wave interferes constructively with itself. For n = 3, exactly 3 wavelengths fit.",
        hints: [
          "Use the circular standing-wave condition {{2π r = n λ}}.",
          "Substitute n = 3 directly (do not square n here).",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Describe",
        question:
          "A beam of electrons is dimmed so that only **one electron at a time** passes through a double slit onto a sensitive detector screen. What pattern is recorded?",
        options: [
          "Individual localized dots arrive one by one and build up an interference fringe pattern",
          "Two sharp vertical bands appear directly behind the slits with zero interference",
          "Each single electron smears faintly across the entire screen as a dim wave",
          "A uniform random scatter of dots appears because one electron cannot interfere",
        ],
        answerIndex: 0,
        explanation:
          "Single-electron double-slit experiments showcase wave–particle duality directly: each electron is detected at one localized point (particle), yet its arrival probability is governed by wave superposition through both slits, so thousands of dots build up bright and dark interference fringes.",
        hints: [
          "Each electron arrives as a single click/dot — does that eliminate wave interference over many trials?",
          "Consider both single detection events and the accumulated pattern after many electrons.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q09",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Describe",
        question:
          "A cool, low-pressure vapour of sodium sits between a bright white-light bulb and a diffraction-grating spectroscope. What does the observer see?",
        options: [
          "Two bright yellow lines on a completely black background",
          "A continuous rainbow spectrum crossed by dark lines at sodium's wavelengths",
          "A continuous rainbow spectrum shifted uniformly toward the red end",
          "Dark lines at every wavelength except sodium's yellow doublet",
        ],
        answerIndex: 1,
        explanation:
          "A cool gas in front of a continuous white-light source absorbs photons matching its own energy-level transitions, producing a continuous rainbow crossed by dark absorption lines at sodium's exact characteristic wavelengths.",
        hints: [
          "Is the gas hot and glowing on its own (emission), or cool and placed in front of white light (absorption)?",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q10",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Identify",
        question:
          "Which electron transition in hydrogen emits a photon with the **shortest wavelength**?",
        options: [
          "n = 4 to n = 3",
          "n = 3 to n = 2",
          "n = 6 to n = 2",
          "n = 2 to n = 1",
        ],
        answerIndex: 3,
        explanation:
          "Shortest wavelength corresponds to the LARGEST energy drop ΔE. Because energy levels converge sharply upward (E_n = −13.6/n² eV), n = 2 → 1 releases 10.2 eV (UV Lyman-α), far larger than 6 → 2 (3.02 eV), 3 → 2 (1.89 eV), or 4 → 3 (0.66 eV).",
        hints: [
          "Recall {{λ = hc/ΔE}}: does shortest wavelength mean largest or smallest ΔE?",
          "Remember that the gap between n = 1 (−13.6 eV) and n = 2 (−3.40 eV) is huge compared to all upper gaps.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "An electron is accelerated from rest through a potential difference of 100 V. What is its de Broglie wavelength? ({{h = 6.63 * 10^(-34)}} J s, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "{{1.23 * 10^(-10)}} m",
          "{{1.23 * 10^(-8)}} m",
          "{{2.46 * 10^(-11)}} m",
          "{{4.14 * 10^(-15)}} m",
        ],
        answerIndex: 0,
        explanation:
          "Kinetic energy E_k = eV = 1.60 × 10⁻¹⁷ J. Momentum p = √(2 m_e E_k) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁷) = 5.40 × 10⁻²⁴ kg m s⁻¹. Hence λ = h/p = (6.63 × 10⁻³⁴) / (5.40 × 10⁻²⁴) = 1.23 × 10⁻¹⁰ m (0.123 nm).",
        hints: [
          "Use {{λ = h / sqrt(2 m_e e V)}}.",
          "Calculate {{2 * 9.11 * 10^(-31) * 1.60 * 10^(-19) * 100}} first, then take its square root.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Identify",
        question:
          "Why does high-energy electron diffraction provide a cleaner measurement of nuclear diameter than high-energy α-particle scattering?",
        options: [
          "Electrons carry more kinetic energy per unit charge than α-particles",
          "Electrons are positively charged and never penetrate atomic shells",
          "Electrons are leptons and do not experience the strong nuclear force",
          "Electrons have larger rest mass so they experience zero recoil",
        ],
        answerIndex: 2,
        explanation:
          "Electrons are leptons: they do not feel the strong nuclear force, and they probe the nucleus through the electromagnetic force. This avoids the complex strong-nuclear-force distortion that affects α-particles (hadrons) at femtometre separations.",
        hints: [
          "Which fundamental force complicates high-energy α-particle scattering close to a nucleus?",
          "Do electrons feel the strong nuclear force?",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q13",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        question:
          "In the Rutherford scattering experiment, why was it essential to use extremely thin gold foil (only a few hundred atoms thick)?",
        options: [
          "So most α-particles undergo at most a single nuclear encounter without absorption",
          "So gold electrons could easily ionize the incoming α-particles",
          "So α-particles would reflect smoothly like light off a flat mirror",
          "So the foil could vibrate in resonance with the radioactive source",
        ],
        answerIndex: 0,
        explanation:
          "Using ultra-thin foil ensures that α-particles are not stopped inside the gold and that large-angle deflections result from single close encounters with one nucleus rather than cumulative multiple small deflections.",
        hints: [
          "What happens to α-particles when they pass through thick metal?",
          "Why does Rutherford's analysis require single-scattering events?",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        question:
          "An electron and an X-ray photon have the exact same wavelength {{λ = 1.0 * 10^(-10)}} m. How do their linear momenta compare?",
        options: [
          "The photon has much greater momentum because it travels at speed c",
          "Both have the exact same linear momentum equal to h/λ",
          "The electron has much greater momentum because it has rest mass",
          "The photon has zero momentum because it has zero rest mass",
        ],
        answerIndex: 1,
        explanation:
          "Both photons (p = h/λ) and matter particles (λ = h/p ⇒ p = h/λ) obey the identical de Broglie momentum–wavelength relation! Equal wavelength therefore guarantees identical momentum (even though the photon's energy hc/λ is far greater than the electron's kinetic energy p²/2m).",
        hints: [
          "Write down the momentum formula in terms of wavelength λ for a photon AND for an electron.",
          "Notice that neither formula contains mass m or speed v once written in terms of λ!",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "Photons of energy 3.50 eV strike a metal with work function 2.00 eV. What is the **shortest** de Broglie wavelength among the emitted photoelectrons? ({{h = 6.63 * 10^(-34)}} J s, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "0.66 nm",
          "0.83 nm",
          "1.50 nm",
          "1.00 nm",
        ],
        answerIndex: 3,
        explanation:
          "The shortest wavelength belongs to the fastest photoelectrons, which have E_k,max = 3.50 − 2.00 = 1.50 eV = 2.40 × 10⁻¹⁹ J. Their momentum is p_max = √(2 m_e E_k,max) = √(2 × 9.11 × 10⁻³¹ × 2.40 × 10⁻¹⁹) = 6.61 × 10⁻²⁵ kg m s⁻¹, giving λ_min = h / p_max = 6.63 × 10⁻³⁴ / 6.61 × 10⁻²⁵ = 1.00 × 10⁻⁹ m = 1.00 nm.",
        hints: [
          "Which photoelectrons have the SHORTEST de Broglie wavelength — the fastest or slowest?",
          "Find {{E_(k,max) = hf - Φ}}, convert to joules, then substitute into {{λ = h / sqrt(2 m_e E_(k,max))}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        question:
          "A proton (mass {{m_p}}) and an electron (mass {{m_e}}) travel at the exact same non-relativistic speed *v*. What is the ratio {{λ_e / λ_p}} of their de Broglie wavelengths?",
        options: [
          "{{sqrt(m_p / m_e)}}",
          "{{m_e / m_p}}",
          "{{m_p / m_e}}",
          "{{sqrt(m_e / m_p)}}",
        ],
        answerIndex: 2,
        explanation:
          "Since λ = h / (mv), at identical speed v the de Broglie wavelength is inversely proportional to mass (λ ∝ 1/m). Therefore λ_e / λ_p = m_p / m_e (≈ 1836). Taking √(m_p / m_e) is a classic trap that applies when kinetic energies — not speeds — are equal.",
        hints: [
          "Write {{λ = h / (mv)}} for both particles at the same speed v.",
          "Notice that v cancels directly when dividing {{λ_e}} by {{λ_p}} — no square root is involved here.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Explain",
        question:
          "Why does firing a narrow beam of mono-energetic electrons through a thin polycrystalline graphite foil produce concentric circular rings on a fluorescent screen instead of isolated bright spots?",
        options: [
          "Randomly oriented microcrystals around the beam axis spread diffraction spots into circles",
          "The circular aperture of the electron gun forces electrons to spiral into circular bands",
          "Magnetic fields from the phosphor screen deflect straight electron beams into concentric circles",
          "Graphite atoms are completely amorphous and lack any regular interatomic spacing",
        ],
        answerIndex: 0,
        explanation:
          "Each tiny crystal grain in polycrystalline graphite has a regular atomic lattice (spacing ~0.2 nm) that diffracts electrons at specific Bragg angles θ. Because countless microcrystals are randomly oriented in all rotational directions around the beam axis, the constructive-interference spots merge into complete concentric circles. Amorphous materials with no regular spacing would not yield sharp rings.",
        hints: [
          "Think about what a single crystal produces versus thousands of tiny crystals rotated at every angle around the beam.",
          "Does polycrystalline graphite still have regular lattice spacing inside each grain?",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "A non-relativistic electron has a de Broglie wavelength of 0.200 nm. What is its kinetic energy in joules? (Take {{h = 6.63 * 10^(-34)}} J s and {{m_e = 9.11 * 10^(-31)}} kg.)",
        options: [
          "{{9.95 * 10^(-16)}} J",
          "{{6.03 * 10^(-18)}} J",
          "{{1.21 * 10^(-17)}} J",
          "{{3.02 * 10^(-18)}} J",
        ],
        answerIndex: 1,
        explanation:
          "First find momentum p = h / λ = (6.63 × 10⁻³⁴) / (2.00 × 10⁻¹⁰) = 3.315 × 10⁻²⁴ kg m s⁻¹. Then E_k = p² / (2 m_e) = (3.315 × 10⁻²⁴)² / (2 × 9.11 × 10⁻³¹) = 6.03 × 10⁻¹⁸ J. Obtaining 9.95 × 10⁻¹⁶ J comes from the major misconception of applying the massless-photon formula E = hc/λ to an electron, while 1.21 × 10⁻¹⁷ J omits the factor of 2.",
        hints: [
          "Do NOT use {{E = hc/λ}} — that equation applies only to massless photons moving at speed c!",
          "First find momentum {{p = h/λ}}, then calculate kinetic energy {{E_k = p^2 / (2 m_e)}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Deduce",
        question:
          "In the Bohr model of hydrogen, how does the electron's de Broglie wavelength {{λ_n}} in the *n*th stationary orbit depend on the principal quantum number *n*?",
        options: [
          "{{λ_n ∝ 1/n}}",
          "{{λ_n ∝ 1/n^2}}",
          "{{λ_n ∝ n^2}}",
          "{{λ_n ∝ n}}",
        ],
        answerIndex: 3,
        explanation:
          "Combining de Broglie's circular standing-wave condition 2π r_n = n λ_n with Bohr's orbital radius scaling r_n ∝ n² gives λ_n = (2π r_n) / n ∝ n² / n = n. Thus the electron's de Broglie wavelength grows linearly with n (equivalently, orbital speed falls as v_n ∝ 1/n so λ_n = h/(m_e v_n) ∝ n). Guessing 1/n forgets that the orbit circumference expands faster than n.",
        hints: [
          "Start from {{2π r_n = n λ_n}} and solve for {{λ_n}} in terms of {{r_n}} and n.",
          "Recall how Bohr orbital radius {{r_n}} scales with n ({{r_n ∝ n^2}}).",
        ],
      },
      {
        id: "e1-atom-quantum-m3-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        question:
          "An X-ray photon and a non-relativistic electron both have the exact same wavelength {{λ = 0.100}} nm. How does the photon's energy {{E_(photon)}} compare with the electron's kinetic energy {{E_k}}?",
        options: [
          "Both energies are identical because equal wavelengths always imply equal energies",
          "The electron has much greater kinetic energy because it possesses rest mass",
          "The photon carries roughly 80 times more energy (about 12.4 keV vs 151 eV)",
          "The photon carries zero kinetic energy because it has zero rest mass",
        ],
        answerIndex: 2,
        explanation:
          "Although equal wavelengths guarantee identical linear momenta (p = h/λ), their energy–momentum relations differ completely: E_photon = hc/λ ≈ 12.4 keV, whereas E_k = h²/(2 m_e λ²) ≈ 151 eV. Thus the photon carries about 82 times more energy than the electron. Assuming equal wavelengths give equal energies mistakenly applies E = hc/λ to a massive electron.",
        hints: [
          "Compare {{E_(photon) = hc/λ}} with {{E_k = h^2 / (2 m_e λ^2)}} at {{λ = 1.00 * 10^(-10)}} m.",
          "Note that {{E_(photon) / E_k = (2 m_e c λ) / h}} — evaluate whether this ratio is 1, less than 1, or much greater than 1.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MCQ Paper 4 — E.1 Atomic Structure, Spectra, Nuclear Radius & Bohr
  // answerIndex spread: [2,0,3,1,2,0,1,3,0,2,3,1,0,3,2,1,3,0,1,2] -> 5 each
  // ===========================================================================
  {
    id: "e1-atom-quantum-m4",
    title: "MCQ Set 4",
    level: "SL",
    questions: [
      {
        id: "e1-atom-quantum-m4-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Estimate",
        question:
          "Taking a typical atomic radius as {{10^(-10)}} m and a typical nuclear radius as {{10^(-15)}} m, approximately what fraction of an atom's volume is occupied by its nucleus?",
        options: [
          "{{10^(-5)}}",
          "{{10^(-10)}}",
          "{{10^(-15)}}",
          "{{10^(-25)}}",
        ],
        answerIndex: 2,
        explanation:
          "Modelling both atom and nucleus as spheres, volume scales with the cube of radius: V_nucleus / V_atom = (R_nucleus / R_atom)³ = (10⁻¹⁵ / 10⁻¹⁰)³ = (10⁻⁵)³ = 10⁻¹⁵. Choosing 10⁻⁵ gives the linear radius ratio rather than the three-dimensional volume ratio, while 10⁻¹⁰ gives the area ratio.",
        hints: [
          "How does the volume of a sphere depend on its radius R?",
          "Cube the radius ratio {{10^(-15) / 10^(-10) = 10^(-5)}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Identify",
        question:
          "In Geiger and Marsden's 1909–1911 α-scattering experiment, how were the deflected α-particles detected at different scattering angles?",
        options: [
          "By counting tiny flashes of light on a movable zinc sulfide fluorescent screen",
          "By measuring the electric current induced in a stationary copper ring",
          "By recording dark absorption lines on a diffraction-grating spectroscope",
          "By weighing the gold foil before and after α-particle bombardment",
        ],
        answerIndex: 0,
        explanation:
          "Geiger and Marsden mounted a small zinc sulfide (ZnS) fluorescent screen attached to a rotating microscope inside the darkened evacuated chamber, manually counting faint scintillation flashes caused by individual α-particle impacts at each angle. Absorption spectroscopes detect photons rather than α-particles.",
        hints: [
          "Recall what coating was placed on the movable detector screen in Rutherford's laboratory.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Predict",
        question:
          "In a Rutherford scattering experiment, thin gold foil (*Z* = 79) is replaced by an equally thin aluminium foil (*Z* = 13) using the same mono-energetic α-particle beam. How does the fraction of α-particles deflected through angles greater than 90° change?",
        options: [
          "It stays unchanged because every atom has an equally dense central nucleus",
          "It increases because aluminium nuclei are lighter and pack more closely together",
          "It drops strictly to zero because aluminium nuclei carry no positive charge",
          "It decreases sharply because the smaller nuclear charge exerts weaker electrostatic repulsion",
        ],
        answerIndex: 3,
        explanation:
          "Large-angle deflection arises from electrostatic Coulomb repulsion proportional to target nuclear charge +Ze. Replacing gold (Z = 79) with aluminium (Z = 13) reduces the repulsive force dramatically, so far fewer α-particles deflect beyond 90°. Assuming all nuclei scatter identically overlooks the role of proton number Z.",
        hints: [
          "Which force causes α-particles to deflect through large angles?",
          "Compare the positive nuclear charge of aluminium (+13e) with gold (+79e).",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        question:
          "Why are the energies of all bound electron states inside an atom assigned negative numerical values?",
        options: [
          "Electrons carry negative electric charge, so their kinetic energy must also be negative",
          "A free electron at rest infinitely far away is defined as zero energy, so work must be supplied to ionize bound states",
          "Negative values indicate that bound electrons move backward around the atomic nucleus",
          "Photons emitted during downward jumps carry negative energy to conserve total energy",
        ],
        answerIndex: 1,
        explanation:
          "By convention, E = 0 is defined for a free electron at rest far from the atom (n = ∞). Because bound electrons are trapped in an attractive potential well and require positive external energy to escape (ionize), their total energies lie below zero (negative). Kinetic energy and photon energy are always positive.",
        hints: [
          "What physical state is chosen as the zero-energy reference (*E* = 0) on an atomic energy-level diagram?",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Deduce",
        question:
          "A cool gas consists of identical atoms having 5 bound energy levels, all initially in the ground state (*n* = 1). What is the maximum number of distinct **absorption** lines observed when white light passes through the cool gas, compared with the maximum number of **emission** lines when atoms are excited up to *n* = 5?",
        options: [
          "10 absorption lines and 10 emission lines",
          "5 absorption lines and 4 emission lines",
          "4 absorption lines and 10 emission lines",
          "4 absorption lines and 4 emission lines",
        ],
        answerIndex: 2,
        explanation:
          "In a cool gas, almost all atoms start in the ground state n = 1, so upward absorption jumps can only occur from n = 1 to n = 2, 3, 4, or 5 — yielding N − 1 = 4 absorption lines. By contrast, electrons excited to n = 5 can cascade through all intermediate pairs of levels, producing N(N − 1)/2 = 5 × 4 / 2 = 10 emission lines. Answering 10 for both misses that cool-gas absorption starts strictly from n = 1.",
        hints: [
          "From which single energy level do almost all absorption transitions start in a cool gas?",
          "Compare the number of jumps starting at n = 1 with the total number of level pairs {{N(N-1)/2}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q06",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "A hydrogen atom in its ground state (−13.6 eV) absorbs a single ultraviolet photon and jumps directly to the *n* = 3 level (−1.51 eV). What is the wavelength of the absorbed photon? (Take {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "103 nm",
          "122 nm",
          "823 nm",
          "91.4 nm",
        ],
        answerIndex: 0,
        explanation:
          "The energy required is ΔE = −1.51 − (−13.6) = 12.09 eV = 12.09 × 1.60 × 10⁻¹⁹ = 1.934 × 10⁻¹⁸ J. Therefore λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1.934 × 10⁻¹⁸) = 1.03 × 10⁻⁷ m = 103 nm (Lyman-β). Getting 91.4 nm uses 13.6 eV (ionization) and 823 nm uses only 1.51 eV instead of the gap.",
        hints: [
          "Find the upward energy difference {{ΔE = E_3 - E_1}} in eV, then convert to joules.",
          "Rearrange {{ΔE = hc/λ}} to solve for λ in metres and convert to nanometres.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q07",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Predict",
        question:
          "A beam of monochromatic photons of energy 11.5 eV passes through cool atomic hydrogen whose atoms are all in the ground state ({{E_1 = -13.6}} eV, {{E_2 = -3.40}} eV, {{E_3 = -1.51}} eV). What happens to these photons?",
        options: [
          "Each photon excites an electron to n = 2 and continues onward with 1.3 eV left over",
          "The photons pass straight through unabsorbed because 11.5 eV matches no allowed gap",
          "Each photon ionizes a hydrogen atom, leaving a free electron with 2.1 eV kinetic energy",
          "Two photons combine simultaneously to ionize a single hydrogen atom",
        ],
        answerIndex: 1,
        explanation:
          "Photon absorption between bound states is strictly all-or-nothing: a photon cannot give up part of its energy and carry on with a leftover 1.3 eV. Since the upward gaps from n = 1 are 10.2 eV (to n = 2), 12.09 eV (to n = 3), and ≥ 13.6 eV (ionization), an 11.5 eV photon matches no bound transition and is below ionization, so it passes through unabsorbed.",
        hints: [
          "Calculate the exact upward energy gaps from n = 1 to n = 2 and n = 3, plus ionization.",
          "Can a single photon transfer only part of its energy to excite a bound electron?",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q08",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Compare",
        question:
          "Laser A emits red light (λ = 660 nm) and Laser B emits violet light (λ = 440 nm) at the exact same continuous radiant power *P*. What is the ratio of photons emitted per second by Laser A to photons emitted per second by Laser B?",
        options: [
          "2 : 3",
          "1 : 1",
          "9 : 4",
          "3 : 2",
        ],
        answerIndex: 3,
        explanation:
          "Power equals (photons per second) × (energy per photon), so N/t = P / (hc/λ) = Pλ / (hc). At identical power P, N/t is directly proportional to λ! Hence (N/t)_A / (N/t)_B = 660 / 440 = 3/2 (ratio 3 : 2). Choosing 2 : 3 falls into the trap of assuming higher-energy violet photons mean more photons per second.",
        hints: [
          "Express photon emission rate {{N/t}} in terms of power P and wavelength λ using {{P = (N/t)(hc/λ)}}.",
          "Each red photon carries LESS energy than a violet photon, so which laser needs more photons per second to deliver the same power?",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q09",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Deduce",
        question:
          "Electrons in a large gas sample are excited up to an upper energy level *n* = *N*. As they cascade down to the ground state *n* = 1, a maximum of 15 distinct emission spectral lines are observed. What is the value of *N*?",
        options: [
          "6",
          "5",
          "7",
          "16",
        ],
        answerIndex: 0,
        explanation:
          "The maximum number of distinct emission lines from N levels is N(N − 1)/2. Setting N(N − 1)/2 = 15 gives N(N − 1) = 30, which is satisfied by N = 6 (6 × 5 = 30). Choosing 16 mistakenly assumes only N − 1 transitions are possible.",
        hints: [
          "Use the emission-line counting formula {{N(N - 1)/2 = 15}}.",
          "Solve {{N(N - 1) = 30}} for a positive integer N.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q10",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        question:
          "When sunlight is dispersed through a high-resolution spectroscope, dark Fraunhofer lines appear against a bright continuous rainbow. What causes these dark lines?",
        options: [
          "Hot hydrogen in the Sun's core emits dark photons at specific frequencies",
          "Diffraction gratings block specific wavelengths from reaching Earth's surface",
          "Cooler gas in the Sun's outer atmosphere absorbs photons matching its atomic transitions",
          "Solar gravity stretches specific wavelengths completely out of the visible spectrum",
        ],
        answerIndex: 2,
        explanation:
          "The dense hot solar interior radiates a continuous spectrum across all visible wavelengths. As this light passes through cooler, lower-pressure gas in the Sun's outer atmosphere, atoms absorb photons matching their exact upward energy gaps and re-emit them in random directions, creating dark absorption lines that reveal the Sun's elemental composition.",
        hints: [
          "Recall the two components needed to produce an absorption line spectrum.",
          "Contrast the hot dense solar core with the cooler low-pressure outer atmosphere.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Deduce",
        question:
          "A head-on α-particle of initial speed *v* reaches a distance of closest approach *d* from a stationary gold nucleus (well outside the nuclear surface). If a second α-particle is fired head-on at initial speed 2*v* toward the same nucleus, what is its new distance of closest approach?",
        options: [
          "2.0 d",
          "0.50 d",
          "4.0 d",
          "0.25 d",
        ],
        answerIndex: 3,
        explanation:
          "From conservation of energy, (1/2) m v² = k(2e)(Ze) / d, so d ∝ 1/v². Doubling the initial speed from v to 2v quadruples the kinetic energy (4 E_k), which reduces the distance of closest approach to one quarter: d/4 = 0.25 d. Answering 0.50 d is a classic trap from forgetting that kinetic energy scales with v², not v.",
        hints: [
          "How does kinetic energy {{E_k = (1/2) m v^2}} change when speed v is doubled?",
          "Substitute the new {{E_k}} into {{d = 2 Z k e^2 / E_k}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "A 4.80 MeV α-particle (charge +2*e*) travels directly head-on toward a stationary copper nucleus (*Z* = 29). What is its distance of closest approach? (Take {{k = 8.99 * 10^9}} N m² C⁻² and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "8.69 fm",
          "17.4 fm",
          "34.8 fm",
          "26.1 fm",
        ],
        answerIndex: 1,
        explanation:
          "Equating E_k = k(2e)(29e) / d and solving for d with E_k = 4.80 × 10⁶ × 1.60 × 10⁻¹⁹ J gives d = (58 × 8.99 × 10⁹ × 1.60 × 10⁻¹⁹) / (4.80 × 10⁶) = 1.74 × 10⁻¹⁴ m = 17.4 fm. Getting 8.69 fm is the classic error of using charge +e instead of +2e for an α-particle.",
        hints: [
          "Use {{d = (2 Z k e^2) / E_k}} with Z = 29 and {{E_k = 4.80 * 10^6}} eV.",
          "Convert {{E_k}} into joules (× {{1.60 * 10^(-19)}}) and remember the α-particle charge is +2e.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Identify",
        question:
          "Experimental nuclear radii *R* across the periodic table follow {{R = R_0 A^(1/3)}}. If {{ln R}} is plotted on the vertical axis against {{ln A}} on the horizontal axis, what are the gradient and vertical intercept of the straight line?",
        options: [
          "Gradient is 1/3 and vertical intercept is ln R₀",
          "Gradient is R₀ and vertical intercept is 1/3",
          "Gradient is 3 and vertical intercept is R₀",
          "Gradient is 1/3 and vertical intercept is R₀",
        ],
        answerIndex: 0,
        explanation:
          "Taking natural logarithms of both sides gives ln R = ln(R₀ A^(1/3)) = (1/3) ln A + ln R₀. Matching this to y = m x + c yields gradient m = 1/3 and vertical intercept c = ln R₀. Reading the vertical intercept as R₀ rather than ln R₀ is a frequent data-analysis mistake.",
        hints: [
          "Take the natural logarithm of both sides of {{R = R_0 A^(1/3)}}.",
          "Apply log rules {{ln(ab) = ln a + ln b}} and {{ln(A^(1/3)) = (1/3) ln A}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "Using {{R = R_0 A^(1/3)}}, what is the ratio of the nuclear **volume** of tungsten-184 (*A* = 184) to the nuclear **volume** of magnesium-23 (*A* = 23)?",
        options: [
          "2.0",
          "4.0",
          "16",
          "8.0",
        ],
        answerIndex: 3,
        explanation:
          "Because V = (4/3)π R³ = (4/3)π R₀³ A, nuclear volume is directly proportional to nucleon number A! Hence V_W / V_Mg = 184 / 23 = 8.0. Answering 2.0 computes the radius ratio (184/23)^(1/3) instead of the volume ratio, and 4.0 gives the surface-area ratio.",
        hints: [
          "Express spherical nuclear volume {{V = (4/3)π R^3}} in terms of A using {{R = R_0 A^(1/3)}}.",
          "Check carefully whether the question asks for radius ratio or VOLUME ratio.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "Given that all atomic nuclei have an approximately constant density of {{2.3 * 10^(17)}} kg m⁻³, what is the approximate mass of {{1.0}} cm³ of pure nuclear matter?",
        options: [
          "{{2.3 * 10^(15)}} kg",
          "{{2.3 * 10^(14)}} kg",
          "{{2.3 * 10^(11)}} kg",
          "{{2.3 * 10^(13)}} kg",
        ],
        answerIndex: 2,
        explanation:
          "Convert 1.0 cm³ into cubic metres: 1 cm = 10⁻² m, so 1.0 cm³ = (10⁻² m)³ = 1.0 × 10⁻⁶ m³. Multiplying by density gives m = ρ V = (2.3 × 10¹⁷ kg m⁻³)(1.0 × 10⁻⁶ m³) = 2.3 × 10¹¹ kg. Converting 1 cm³ as 10⁻² m³ (2.3 × 10¹⁵ kg) or 10⁻³ m³ (2.3 × 10¹⁴ kg) is a very common unit-conversion error.",
        hints: [
          "Convert {{1.0}} cm³ into m³ carefully: cube the factor {{10^(-2)}} m cm⁻¹.",
          "Multiply {{ρ = 2.3 * 10^(17)}} kg m⁻³ by volume in m³.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Predict",
        question:
          "A mono-energetic beam of high-energy electrons is diffracted first off a thin oxygen-16 target (*A* = 16) and then off a thin tellurium-128 target (*A* = 128). Using {{sin θ ≈ λ/D}} and {{R = R_0 A^(1/3)}}, how does {{sin θ}} for the first diffraction minimum change?",
        options: [
          "It doubles because tellurium has a larger nuclear radius",
          "It halves because tellurium's nuclear diameter is twice as large",
          "It decreases by a factor of 8 because tellurium has 8 times as many nucleons",
          "It stays unchanged because the incident electron wavelength is fixed",
        ],
        answerIndex: 1,
        explanation:
          "Since D = 2 R₀ A^(1/3), increasing A from 16 to 128 (factor of 8) multiplies the nuclear diameter D by 8^(1/3) = 2. Because sin θ ≈ λ/D is inversely proportional to D at constant λ, doubling D halves sin θ. Answering 'decreases by a factor of 8' forgets the cube root in R ∝ A^(1/3), while 'doubles' reverses the inverse relation.",
        hints: [
          "Find the ratio of nuclear diameters {{D_(Te) / D_O = (128 / 16)^(1/3)}}.",
          "Substitute the diameter ratio into {{sin θ ≈ λ/D}} at fixed λ.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "What is the shortest possible photon wavelength (series limit) in the Balmer series of hydrogen, corresponding to a transition from *n* = ∞ down to *n* = 2 ({{E_2 = -3.40}} eV)? (Take {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "91.4 nm",
          "658 nm",
          "488 nm",
          "366 nm",
        ],
        answerIndex: 3,
        explanation:
          "The Balmer series limit is the maximum energy drop ending at n = 2: ΔE = 0 − (−3.40) = 3.40 eV = 5.44 × 10⁻¹⁹ J. Thus λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (5.44 × 10⁻¹⁹) = 3.66 × 10⁻⁷ m = 366 nm (just into the near-ultraviolet). Choosing 658 nm gives the longest Balmer wavelength (3 → 2), and 91.4 nm gives the Lyman series limit.",
        hints: [
          "The shortest wavelength in any series corresponds to the LARGEST energy drop ending on that level (from {{E_∞ = 0}} eV).",
          "Convert {{ΔE = 3.40}} eV to joules and compute {{λ = hc/ΔE}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Deduce",
        question:
          "In the Bohr model of hydrogen, an electron drops from the *n* = 4 stationary orbit to the *n* = 2 stationary orbit. How do its orbital speed *v* and orbital angular momentum *L* change?",
        options: [
          "Orbital speed v doubles while angular momentum L halves",
          "Both orbital speed v and angular momentum L halve",
          "Orbital speed v quadruples while angular momentum L halves",
          "Orbital speed v halves while angular momentum L doubles",
        ],
        answerIndex: 0,
        explanation:
          "By Bohr's quantization condition, L = mvr = nh/(2π) ∝ n, so dropping from n = 4 to n = 2 halves L. Since orbital radius scales as r_n ∝ n² (falling to 1/4 of its value), orbital speed v = L/(mr) scales as n/n² = 1/n — so speed DOUBLES from n = 4 to n = 2. Assuming speed halves alongside L forgets that the electron is now in a smaller orbit, where the Coulomb attraction is stronger.",
        hints: [
          "Check {{L = nh/(2π)}} directly to see how L changes from n = 4 to n = 2.",
          "Combine {{m v r ∝ n}} with {{r ∝ n^2}} to deduce how orbital speed v scales with n.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "According to the Bohr model of hydrogen, what is the magnitude of the change in orbital angular momentum Δ*L* when an electron drops from the *n* = 6 state to the *n* = 2 state? (Take {{h = 6.63 * 10^(-34)}} J s.)",
        options: [
          "{{2.11 * 10^(-34)}} J s",
          "{{4.22 * 10^(-34)}} J s",
          "{{6.33 * 10^(-34)}} J s",
          "{{2.65 * 10^(-33)}} J s",
        ],
        answerIndex: 1,
        explanation:
          "Since L_n = nh/(2π), the change in angular momentum is ΔL = (6 − 2) h/(2π) = 4 × (6.63 × 10⁻³⁴) / (2π) = 4.22 × 10⁻³⁴ J s. Getting 2.65 × 10⁻³³ J s forgets to divide by 2π, and 6.33 × 10⁻³⁴ J s uses n = 6 alone rather than Δn = 4.",
        hints: [
          "Use {{ΔL = (n_i - n_f) h / (2π)}} with {{n_i = 6}} and {{n_f = 2}}.",
          "Remember to divide by {{2π ≈ 6.283}}, not just π.",
        ],
      },
      {
        id: "e1-atom-quantum-m4-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "High-energy electrons diffract off a target nucleus of nucleon number *A* = 64 (take {{R_0 = 1.20}} fm). If the first diffraction minimum appears at θ = 30.0°, what is the de Broglie wavelength λ of the incident electrons according to {{sin θ ≈ λ/D}}?",
        options: [
          "2.40 fm",
          "9.60 fm",
          "4.80 fm",
          "1.20 fm",
        ],
        answerIndex: 2,
        explanation:
          "First find nuclear radius: R = R₀ A^(1/3) = 1.20 × 64^(1/3) = 1.20 × 4 = 4.80 fm. The nuclear DIAMETER is D = 2R = 9.60 fm. From sin θ ≈ λ/D, λ = D sin 30.0° = 9.60 × 0.500 = 4.80 fm. Obtaining 2.40 fm is the classic mistake of substituting radius R instead of diameter D = 2R into sin θ ≈ λ/D.",
        hints: [
          "First calculate nuclear radius {{R = R_0 A^(1/3)}} for A = 64, then double it to get diameter D = 2R.",
          "Rearrange {{sin θ ≈ λ/D}} for λ using {{sin 30.0° = 0.500}}.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: MCQ Paper 5 — E.2 Photoelectric Effect, Compton & Matter Waves (HL)
  // answerIndex spread: [1,3,0,2,1,3,2,0,3,1,0,2,3,0,1,2,0,3,2,1] -> 5 each
  // ===========================================================================
  {
    id: "e1-atom-quantum-m5",
    title: "MCQ Set 5",
    level: "HL",
    questions: [
      {
        id: "e1-atom-quantum-m5-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        question:
          "A freshly polished zinc plate rests on a gold-leaf electroscope. Ultraviolet light above the threshold frequency rapidly discharges the electroscope when it is negatively charged, yet leaves the gold leaf undisturbed when it is positively charged. Why?",
        options: [
          "Ultraviolet photons only interact with negatively charged zinc atoms and reflect off positive zinc",
          "Ejected negative electrons escape a negative plate, whereas a positive plate pulls them straight back",
          "Positive zinc plates have a much larger work function that blocks all ultraviolet absorption",
          "Ultraviolet radiation ejects positive protons from negative plates but cannot eject them from positive plates",
        ],
        answerIndex: 1,
        explanation:
          "Photoelectric emission always liberates negatively charged electrons. On a negatively charged plate, emitted electrons are repelled away into space so the plate loses negative charge and the leaf collapses. On a positively charged plate, emitted electrons are electrostatically attracted straight back onto the metal, so the net positive charge stays unchanged. Work function is an intrinsic surface property and does not block UV on a mildly charged plate.",
        hints: [
          "What sign of charge do the particles ejected in the photoelectric effect carry?",
          "Compare the electrostatic force on an escaping electron near a negative plate versus a positive plate.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        question:
          "In a vacuum photocell illuminated by steady monochromatic ultraviolet light above threshold, the collector anode potential is increased steadily from 0 V to +10 V. Why does the photocurrent rise at first and then level off at a constant saturation current?",
        options: [
          "The work function of the metal increases linearly with positive anode voltage",
          "Positive collector voltages reduce the energy of incoming ultraviolet photons",
          "Electrons reach relativistic speeds near +10 V and cannot accelerate further",
          "Once every emitted electron per second is collected, current is limited by photon arrival rate",
        ],
        answerIndex: 3,
        explanation:
          "At 0 V, some emitted photoelectrons travel sideways and miss the collector. Applying a modest positive potential pulls all emitted electrons onto the anode, reaching saturation current I_sat = (rate of electron emission) × e. Beyond saturation, increasing anode voltage cannot create extra photoelectrons because emission rate is fixed by light intensity (photon arrival rate).",
        hints: [
          "What sets the maximum number of electrons released from the cathode every second?",
          "Once 100% of those released electrons are pulled to the collector, can higher voltage extract any more?",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Analyse",
        question:
          "Two current–voltage (*I*–*V*) curves are measured on the same vacuum photocell using monochromatic light beams P and Q. Beam P reaches a larger saturation current than Q, while both curves drop to zero current at the exact same reverse stopping potential {{−V_s}}. What can be deduced about P and Q?",
        options: [
          "P and Q have the same frequency, and P has a higher intensity than Q",
          "P has a higher frequency than Q, and both beams have identical intensity",
          "P and Q have the same intensity, and P has a shorter wavelength than Q",
          "P has both a lower frequency and a lower photon arrival rate than Q",
        ],
        answerIndex: 0,
        explanation:
          "Identical stopping potential V_s on the same cathode (same Φ) proves E_k,max = hf − Φ is identical, so beams P and Q have the exact same frequency f. A larger saturation current for P indicates more electrons emitted per second, which at constant frequency means more photons per second and hence a greater intensity for P. Confusing stopping potential with saturation current leads to swapping frequency and intensity.",
        hints: [
          "Which wave/photon property fixes the stopping potential {{V_s}} for a given metal?",
          "At fixed frequency, what property determines the saturation photocurrent?",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "Ultraviolet light of wavelength 240 nm illuminates a clean silver plate and produces a stopping potential of 0.45 V. What is the work function Φ of silver? (Take {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "5.63 eV",
          "5.18 eV",
          "4.73 eV",
          "4.28 eV",
        ],
        answerIndex: 2,
        explanation:
          "First compute incident photon energy: E = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (240 × 10⁻⁹) = 8.288 × 10⁻¹⁹ J, which equals 8.288 × 10⁻¹⁹ / 1.60 × 10⁻¹⁹ = 5.18 eV. Rearranging e V_s = hf − Φ gives Φ = 5.18 − 0.45 = 4.73 eV. Adding 0.45 eV instead of subtracting gives the 5.63 eV trap.",
        hints: [
          "Calculate the incident photon energy {{E = hc/λ}} in joules, then divide by {{1.60 * 10^(-19)}} to convert to eV.",
          "Rearrange {{e V_s = E - Φ}} to solve for Φ.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "What wavelength of electromagnetic radiation is required to produce a stopping potential of 1.20 V from a clean potassium cathode whose work function is 2.30 eV? (Take {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "540 nm",
          "355 nm",
          "1040 nm",
          "264 nm",
        ],
        answerIndex: 1,
        explanation:
          "Each photon must supply both the work function and the maximum kinetic energy: E = Φ + e V_s = 2.30 + 1.20 = 3.50 eV = 3.50 × 1.60 × 10⁻¹⁹ = 5.60 × 10⁻¹⁹ J. Thus λ = hc / E = (1.989 × 10⁻²⁵) / (5.60 × 10⁻¹⁹) = 3.55 × 10⁻⁷ m = 355 nm. Using 1.20 eV alone (ignoring the work function) gives ~1040 nm, while using 2.30 eV alone gives the threshold wavelength 540 nm.",
        hints: [
          "Use {{E = Φ + e V_s}} to find the total photon energy needed in eV.",
          "Convert that energy to joules and solve {{λ = hc / E}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Identify",
        question:
          "In a photoelectric investigation, stopping potential {{V_s}} (in volts) is plotted on the vertical axis against reciprocal wavelength {{1/λ}} (in m⁻¹) on the horizontal axis. What does the gradient of the resulting straight line equal?",
        options: [
          "{{h / e}}",
          "{{h c}}",
          "{{e / (h c)}}",
          "{{hc / e}}",
        ],
        answerIndex: 3,
        explanation:
          "Substituting f = c/λ into e V_s = hf − Φ gives V_s = (hc/e)(1/λ) − Φ/e. Matching this to y = m x + c with y = V_s and x = 1/λ shows that the gradient is hc/e. Choosing h/e confuses this graph with a V_s versus frequency f plot, while hc applies to an E_k,max (in J) versus 1/λ plot.",
        hints: [
          "Replace f with {{c/λ}} in {{e V_s = hf - Φ}} and divide both sides by e.",
          "Read off the coefficient multiplying {{(1/λ)}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "Monochromatic violet light of wavelength 400 nm delivers 2.00 mW of radiant power onto a metal photocathode (Φ = 2.10 eV). If exactly 5.0% of incident photons eject a photoelectron, what is the saturation photocurrent? (Take {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "644 μA",
          "16.1 μA",
          "32.2 μA",
          "6.44 μA",
        ],
        answerIndex: 2,
        explanation:
          "Each photon carries E = hc/λ = (1.989 × 10⁻²⁵) / (400 × 10⁻⁹) = 4.973 × 10⁻¹⁹ J. The incident photon rate is N/t = P / E = (2.00 × 10⁻³) / (4.973 × 10⁻¹⁹) = 4.022 × 10¹⁵ s⁻¹. With 5.0% efficiency, I_sat = 0.050 × (4.022 × 10¹⁵) × (1.60 × 10⁻¹⁹) = 3.22 × 10⁻⁵ A = 32.2 μA. Forgetting the 5.0% efficiency factor gives the 644 μA distractor.",
        hints: [
          "First calculate single-photon energy {{E = hc/λ}} and divide total power P by E to get photons per second.",
          "Multiply photons per second by 0.050 (efficiency) and by elementary charge {{e = 1.60 * 10^(-19)}} C.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        question:
          "When Compton measured scattered X-rays from a graphite target at θ = 90°, the spectrum showed two distinct intensity peaks: one shifted to {{λ_i + 2.43}} pm and a second remaining unshifted at {{λ_i}}. What accounts for the unshifted peak?",
        options: [
          "Photons scattering off tightly bound electrons recoil the massive whole atom, making Δλ ≈ 0",
          "Some X-ray photons lose zero energy because they behave strictly as classical waves",
          "Photons passing between carbon nuclei scatter through 90° without losing momentum",
          "Outer valence electrons in graphite carry larger rest mass than free electrons",
        ],
        answerIndex: 0,
        explanation:
          "Loosely bound outer electrons recoil independently with rest mass m_e, giving Δλ = h / (c m_e) = 2.43 pm at 90°. Tightly bound inner-shell electrons cannot recoil without dragging the entire carbon atom (mass M_atom ≈ 22,000 m_e); substituting M_atom in place of m_e yields a shift ~22,000 times smaller, appearing unshifted at λ_i. Claiming photons sometimes act purely classically misunderstands quantum scattering.",
        hints: [
          "Look at the mass m in the denominator of {{Δλ = (h/(mc))(1 - cos θ)}}.",
          "What effective mass recoils if an X-ray scatters off a tightly bound inner electron attached to the whole carbon atom?",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "An X-ray photon of initial wavelength 0.0800 nm undergoes Compton scattering at θ = 90° off a stationary free electron. Taking {{h/(m_e c) = 0.00243}} nm, what is the percentage increase in the photon's wavelength?",
        options: [
          "6.08%",
          "1.52%",
          "0.304%",
          "3.04%",
        ],
        answerIndex: 3,
        explanation:
          "At θ = 90°, cos 90° = 0, so Δλ = 0.00243 × (1 − 0) = 0.00243 nm. The fractional increase is Δλ / λ_i = 0.00243 / 0.0800 = 0.03038, which equals 3.04%. Choosing 6.08% uses the θ = 180° shift (2 × 0.00243 nm), and 0.304% drops a factor of 10 in the percentage conversion.",
        hints: [
          "Find Δλ at θ = 90° using {{Δλ = (h/(m_e c))(1 - cos 90°)}}.",
          "Compute {{(Δλ / λ_i) * 100%}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Compare",
        question:
          "Suppose an energetic gamma-ray photon undergoes Compton scattering at θ = 90° off a stationary free **proton** (mass {{m_p ≈ 1836 m_e}}) instead of a free electron. Taking {{h/(m_e c) = 2.43 * 10^(-12)}} m, what is the wavelength shift Δλ?",
        options: [
          "{{4.46 * 10^(-9)}} m",
          "{{1.32 * 10^(-15)}} m",
          "{{2.43 * 10^(-12)}} m",
          "{{5.67 * 10^(-14)}} m",
        ],
        answerIndex: 1,
        explanation:
          "The Compton shift is inversely proportional to the mass of the recoiling target particle: Δλ = (h / (m c))(1 − cos θ). Replacing m_e with m_p = 1836 m_e divides the 90° shift by 1836: Δλ_p = (2.43 × 10⁻¹²) / 1836 = 1.32 × 10⁻¹⁵ m (1.32 fm). Multiplying by 1836 (4.46 × 10⁻⁹ m) or dividing by √1836 (5.67 × 10⁻¹⁴ m) uses the wrong mass scaling.",
        hints: [
          "Examine where target particle mass m sits in {{Δλ = (h/(mc))(1 - cos θ)}}.",
          "Does a much heavier target particle (a proton) produce a larger or smaller wavelength shift?",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "A non-relativistic electron moves at a speed of {{1.50 * 10^6}} m s⁻¹. What is its de Broglie wavelength? (Take {{h = 6.63 * 10^(-34)}} J s and {{m_e = 9.11 * 10^(-31)}} kg.)",
        options: [
          "{{4.85 * 10^(-10)}} m",
          "{{2.43 * 10^(-10)}} m",
          "{{9.70 * 10^(-10)}} m",
          "{{4.85 * 10^(-12)}} m",
        ],
        answerIndex: 0,
        explanation:
          "Using λ = h / (m_e v) = (6.63 × 10⁻³⁴) / (9.11 × 10⁻³¹ × 1.50 × 10⁶) = (6.63 × 10⁻³⁴) / (1.367 × 10⁻²⁴) = 4.85 × 10⁻¹⁰ m (0.485 nm). Powers-of-ten slips give 4.85 × 10⁻¹² m, while mistakenly multiplying by 2 or 1/2 yields 9.70 × 10⁻¹⁰ m or 2.43 × 10⁻¹⁰ m.",
        hints: [
          "Substitute directly into {{λ = h / (m_e v)}} and track powers of ten carefully.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Deduce",
        question:
          "In a non-relativistic electron microscope, an operator wants to reduce the electrons' de Broglie wavelength by a factor of 4 to sharpen image resolution. By what factor must the accelerating potential difference *V* be multiplied?",
        options: [
          "2",
          "4",
          "16",
          "8",
        ],
        answerIndex: 2,
        explanation:
          "Since λ = h / √(2 m_e e V), we have λ ∝ 1/√V, which rearranges to V ∝ 1/λ². Dividing λ by 4 therefore requires multiplying V by 4² = 16! Choosing 4 assumes linear inverse proportionality (λ ∝ 1/V) and forgets the square root in √(2 m_e e V).",
        hints: [
          "Rearrange {{λ = h / sqrt(2 m_e e V)}} to express V in terms of λ.",
          "Notice that V is inversely proportional to {{λ^2}}, not λ.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Identify",
        question:
          "Thin polycrystalline graphite exhibits two distinct interatomic plane spacings, {{d_1 = 0.213}} nm and {{d_2 = 0.123}} nm, producing two concentric bright rings on the screen of an electron diffraction tube. Which plane spacing creates the **outer (larger-diameter)** ring, and why?",
        options: [
          "d₁ = 0.213 nm, because wider atomic gaps diffract waves through larger angles",
          "d₁ = 0.213 nm, because larger plane spacings transmit more energetic electrons",
          "d₂ = 0.123 nm, because tighter crystal planes increase the electrons' momentum",
          "d₂ = 0.123 nm, because sin θ ∝ λ/d gives a larger diffraction angle for smaller d",
        ],
        answerIndex: 3,
        explanation:
          "Diffraction angles obey sin θ ∝ λ / d: at fixed electron wavelength λ, a SMALLER interatomic plane spacing d yields a LARGER diffraction angle θ and therefore produces the outer, larger-diameter ring. Thinking a larger spacing creates a larger ring reverses the inverse relation between θ and d.",
        hints: [
          "Check the diffraction condition {{sin θ ∝ λ / d}} for constant wavelength λ.",
          "Does a smaller spacing d make {{sin θ}} larger or smaller?",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Analyse",
        question:
          "In an electron diffraction experiment, electrons are accelerated from rest through various potential differences *V*, and their de Broglie wavelength λ is plotted on the vertical axis against {{1/sqrt(V)}} on the horizontal axis. What does the gradient of this straight line through the origin equal?",
        options: [
          "{{h / sqrt(2 m_e e)}}",
          "{{h / (2 m_e e)}}",
          "{{sqrt(2 m_e e) / h}}",
          "{{h^2 / (2 m_e e)}}",
        ],
        answerIndex: 0,
        explanation:
          "Rewriting λ = h / √(2 m_e e V) as λ = [h / √(2 m_e e)] · (1/√V) matches y = m x with y = λ and x = 1/√V, so the gradient is h / √(2 m_e e). Omitting the square root on 2 m_e e or inverting the ratio are common algebraic slips.",
        hints: [
          "Factor {{1/sqrt(V)}} out of {{λ = h / sqrt(2 m_e e V)}}.",
          "Identify the remaining constant expression multiplying {{1/sqrt(V)}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        question:
          "A proton (mass {{m_p ≈ 1836 m_e}}, charge +*e*) and an electron (mass {{m_e}}, charge −*e*) are accelerated from rest through potential differences {{V_p}} and {{V_e}}, respectively, so that both emerge with the **exact same de Broglie wavelength**. What is the ratio {{V_p / V_e}}?",
        options: [
          "1836",
          "{{1 / 1836}}",
          "{{1 / 42.9}}",
          "42.9",
        ],
        answerIndex: 1,
        explanation:
          "Equal de Broglie wavelength requires equal momentum p = √(2 m e V), so 2 m_p e V_p = 2 m_e e V_e. Dividing gives V_p / V_e = m_e / m_p ≈ 1/1836. Because the proton is 1836 times heavier, it needs only 1/1836 the accelerating voltage (kinetic energy) to carry the same momentum! Answering 1836 or 1/42.9 either inverts the ratio or forgets to square both sides.",
        hints: [
          "Set {{λ_p = λ_e}} using {{λ = h / sqrt(2 m e V)}} and square both sides.",
          "Solve {{m_p V_p = m_e V_e}} for {{V_p / V_e}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Predict",
        question:
          "A mono-energetic beam of electrons passes through a double slit and produces evenly spaced interference fringes on a detector screen. If the accelerating voltage of the electron gun is increased while the slit separation and screen distance remain fixed, how does the fringe pattern change?",
        options: [
          "The fringes spread farther apart because faster electrons carry longer waves",
          "The fringes vanish completely because faster electrons behave purely as particles",
          "The fringes move closer together because electron momentum increases and λ decreases",
          "The fringe spacing stays constant while only the overall brightness increases",
        ],
        answerIndex: 2,
        explanation:
          "Increasing accelerating voltage V raises electron momentum p = √(2 m_e e V), which shortens the de Broglie wavelength λ = h/p. Because double-slit fringe spacing is proportional to wavelength (s ∝ λ), shorter λ causes adjacent bright fringes to move closer together. Faster electrons still interfere as waves — just with a smaller wavelength.",
        hints: [
          "How does increasing accelerating voltage V affect electron de Broglie wavelength λ?",
          "Recall how double-slit fringe spacing depends on wavelength λ.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Explain",
        question:
          "Why can a 50 kV transmission electron microscope resolve structures thousands of times smaller than a standard optical microscope using 500 nm visible light?",
        options: [
          "Resolution is diffraction-limited to roughly one wavelength, and 50 kV electrons have λ ≈ 0.005 nm",
          "Electrons travel faster than light in vacuum, eliminating all optical diffraction limits",
          "Electrons have zero wave nature at 50 kV, so they never undergo diffraction at all",
          "Glass lenses focus electron beams more sharply than electromagnetic lenses focus visible light",
        ],
        answerIndex: 0,
        explanation:
          "Any imaging wave is limited by diffraction to resolving features roughly comparable to its wavelength λ. Visible light has λ ~ 500 nm, whereas 50 kV electrons have a de Broglie wavelength λ ~ 0.005 nm (~10⁵ times shorter), enabling atomic-scale resolution. Electrons still diffract (and travel slower than c), and magnetic/electrostatic coils — not glass lenses — focus them.",
        hints: [
          "What wave property sets the fundamental resolution limit of any microscope?",
          "Compare the wavelength of visible light (~500 nm) with the de Broglie wavelength of 50 kV electrons (~0.005 nm).",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "In the *n* = 2 stationary Bohr orbit of hydrogen, the orbital radius is {{r_2 = 2.12 * 10^(-10)}} m. Using de Broglie's circular standing-wave condition {{2π r = n λ}}, what is the electron's de Broglie wavelength in the *n* = 2 state?",
        options: [
          "{{1.33 * 10^(-9)}} m",
          "{{3.33 * 10^(-10)}} m",
          "{{2.12 * 10^(-10)}} m",
          "{{6.66 * 10^(-10)}} m",
        ],
        answerIndex: 3,
        explanation:
          "From 2π r₂ = 2 λ₂, the factor of 2 cancels, leaving λ₂ = π r₂ = π × 2.12 × 10⁻¹⁰ = 6.66 × 10⁻¹⁰ m (0.666 nm). Computing 2π r₂ = 1.33 × 10⁻⁹ m is the classic error of forgetting to divide the circumference by n = 2.",
        hints: [
          "Rearrange {{2π r_n = n λ_n}} for {{λ_n}} with n = 2.",
          "Notice that for n = 2, {{λ_2 = (2π r_2) / 2 = π r_2}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Deduce",
        question:
          "A non-relativistic electron initially has kinetic energy {{E_k}} and de Broglie wavelength λ. Additional electrical work Δ*W* is done on the electron so that its de Broglie wavelength decreases to {{λ/3}}. In terms of {{E_k}}, how much additional work Δ*W* was done?",
        options: [
          "{{2 E_k}}",
          "{{3 E_k}}",
          "{{8 E_k}}",
          "{{9 E_k}}",
        ],
        answerIndex: 2,
        explanation:
          "From λ = h / √(2 m_e E_k), kinetic energy scales inversely with wavelength squared (E_k ∝ 1/λ²). Reducing λ to λ/3 therefore increases the electron's final kinetic energy to E_k' = 3² E_k = 9 E_k. By the work–energy theorem, the additional work required is ΔW = E_k' − E_k = 9 E_k − E_k = 8 E_k. Choosing 9 E_k reports the total final kinetic energy instead of the extra work added, while 2 E_k forgets the squared scaling.",
        hints: [
          "From {{λ = h / sqrt(2 m_e E_k)}}, find the electron's NEW kinetic energy {{E_k'}} when λ becomes {{λ/3}}.",
          "Remember the question asks for the ADDITIONAL work {{ΔW = E_k' - E_k}}, not the final kinetic energy alone!",
        ],
      },
      {
        id: "e1-atom-quantum-m5-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Predict",
        question:
          "Fast mono-energetic electrons are directed through a thin **single crystal** of nickel rather than polycrystalline graphite. How does the resulting diffraction pattern differ?",
        options: [
          "No diffraction occurs because a single crystal lacks random grain orientations",
          "Sharp, discrete diffraction spots in a symmetric array appear instead of continuous rings",
          "The concentric circular rings become brighter and expand to twice their original diameter",
          "A single diffuse bright patch appears because electrons scatter randomly off a single lattice",
        ],
        answerIndex: 1,
        explanation:
          "In a single crystal, all atomic planes share one fixed orientation in space, so constructive interference occurs only along specific discrete directions, forming a symmetric array of sharp diffraction spots. Continuous concentric rings appear only in polycrystalline targets where randomly rotated grains smear spots around a circle.",
        hints: [
          "Why did polycrystalline graphite form complete circular rings?",
          "What remains if all crystal grains are aligned in ONE single fixed orientation?",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: MCQ Paper 6 — Comprehensive IB Paper 1A Synthesis (E.1–E.2)
  // answerIndex spread: [3,1,2,0,3,2,0,1,2,3,1,0,2,1,3,0,1,2,0,3] -> 5 each
  // ===========================================================================
  {
    id: "e1-atom-quantum-m6",
    title: "MCQ Set 6",
    level: "HL",
    questions: [
      {
        id: "e1-atom-quantum-m6-q01",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Deduce",
        question:
          "In Rutherford α-scattering, two identical mono-energetic α-particles approach the same stationary gold nucleus. Particle 1 is aimed along a line passing closer to the nuclear centre (smaller impact parameter) than Particle 2. How do their scattering angles compare?",
        options: [
          "Both deflect through the exact same angle because they have identical initial kinetic energy",
          "Particle 2 deflects through a larger angle because it spends more time near the outer electrons",
          "Particle 1 passes straight through undeflected because electrostatic force vanishes close to the core",
          "Particle 1 deflects through a larger angle because it experiences stronger Coulomb repulsion closer to the nucleus",
        ],
        answerIndex: 3,
        explanation:
          "Coulomb repulsion follows an inverse-square law (F ∝ 1/r²). A smaller impact parameter brings Particle 1 closer to the positively charged nucleus, producing a much stronger repulsive impulse and hence a larger deflection angle (approaching 180° for a direct head-on trajectory). Assuming identical energy gives identical deflection ignores the geometry of impact parameter.",
        hints: [
          "How does the electrostatic repulsive force between an α-particle and a gold nucleus change as separation decreases?",
          "Which trajectory approaches closest to the nucleus: smaller or larger impact parameter?",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q02",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "An atom has four bound energy levels at −9.20 eV, −5.80 eV, −3.10 eV, and −1.40 eV. What is the **longest** photon wavelength that can be emitted by a downward transition between two of these levels? (Take {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "159 nm",
          "731 nm",
          "888 nm",
          "460 nm",
        ],
        answerIndex: 1,
        explanation:
          "Longest wavelength corresponds to the SMALLEST energy gap ΔE. Comparing adjacent pairs: 9.20 − 5.80 = 3.40 eV, 5.80 − 3.10 = 2.70 eV, and 3.10 − 1.40 = 1.70 eV. Converting ΔE_min = 1.70 eV = 2.72 × 10⁻¹⁹ J gives λ_max = hc / ΔE_min = (1.989 × 10⁻²⁵) / (2.72 × 10⁻¹⁹) = 731 nm. Finding 159 nm uses the largest gap (7.80 eV, shortest λ), while 888 nm mistakenly uses the single level −1.40 eV rather than a difference.",
        hints: [
          "Since {{λ = hc/ΔE}}, does the longest wavelength come from the largest or smallest energy-level gap?",
          "Find the smallest positive difference between adjacent levels, convert to joules, and compute {{hc/ΔE}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q03",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Determine",
        question:
          "A large sample of hydrogen atoms is excited up to the *n* = 5 energy level. How many distinct **visible Balmer** spectral lines (transitions terminating at *n* = 2) are emitted as the atoms cascade back to the ground state?",
        options: [
          "10 lines",
          "4 lines",
          "3 lines",
          "2 lines",
        ],
        answerIndex: 2,
        explanation:
          "Visible Balmer lines are downward transitions ending specifically on n = 2. From an upper limit of n = 5, the transitions ending on n = 2 are 5 → 2, 4 → 2, and 3 → 2 — exactly 3 distinct Balmer lines. Answering 10 counts all possible transitions across Lyman, Balmer, Paschen, and Brackett combined, while 4 counts the Lyman lines ending on n = 1.",
        hints: [
          "Which final energy level n defines the Balmer series in hydrogen?",
          "List every downward transition starting at n ≤ 5 and landing strictly on n = 2.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q04",
        kind: "mcq",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        question:
          "An atom absorbs a photon of frequency {{4.50 * 10^(14)}} Hz to jump from level 1 to level 2, and then immediately absorbs a second photon of frequency {{7.20 * 10^(14)}} Hz to jump from level 2 to level 3. If the electron subsequently drops directly from level 3 back to level 1, what is the frequency of the single emitted photon?",
        options: [
          "{{1.17 * 10^(15)}} Hz",
          "{{2.70 * 10^(14)}} Hz",
          "{{5.85 * 10^(14)}} Hz",
          "{{2.77 * 10^(14)}} Hz",
        ],
        answerIndex: 0,
        explanation:
          "By conservation of energy, ΔE₃₁ = ΔE₂₁ + ΔE₃₂, so h f₃₁ = h f₁₂ + h f₂₃. Cancelling h shows that transition frequencies add directly: f₃₁ = 4.50 × 10¹⁴ + 7.20 × 10¹⁴ = 1.17 × 10¹⁵ Hz. Taking the harmonic combination (2.77 × 10¹⁴ Hz) applies the wavelength rule to frequency by mistake, and subtracting gives 2.70 × 10¹⁴ Hz.",
        hints: [
          "Relate the total energy drop {{ΔE_(3->1)}} to the two upward energy steps.",
          "Substitute {{E = hf}} — notice Planck's constant h cancels cleanly on both sides!",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q05",
        kind: "mcq",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Identify",
        question:
          "Why does a glowing, low-pressure neon discharge tube emit sharp red-orange spectral lines rather than a smooth continuous rainbow?",
        options: [
          "Glass tubing absorbs every wavelength of light except red and orange",
          "Neon atoms vibrate thermally at only one single classical frequency",
          "Electric currents cancel out all blue and violet electromagnetic waves",
          "Isolated neon atoms emit photons only at energies matching discrete transitions between quantized levels",
        ],
        answerIndex: 3,
        explanation:
          "In a low-pressure gas, atoms are far apart and act individually with sharp, discrete quantized energy levels. Excited electrons drop only between these fixed levels, emitting photons at exact element-specific wavelengths rather than a continuous band of colours.",
        hints: [
          "Think about how bound electrons in isolated low-pressure gas atoms release energy after excitation.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "Using {{R = R_0 A^(1/3)}} with {{R_0 = 1.20}} fm, what is the approximate nuclear **diameter** of gold-197 (*A* = 197)?",
        options: [
          "6.98 fm",
          "3.49 fm",
          "14.0 fm",
          "16.8 fm",
        ],
        answerIndex: 2,
        explanation:
          "First find nuclear radius: R = 1.20 × 197^(1/3) = 1.20 × 5.819 = 6.98 fm. Doubling to obtain nuclear DIAMETER gives D = 2R = 13.96 ≈ 14.0 fm. Reporting 6.98 fm is the most frequent exam oversight — giving radius when diameter was explicitly requested.",
        hints: [
          "Calculate the nuclear radius first using {{R = 1.20 * 197^(1/3)}} fm.",
          "Check the exact wording: the question asks for nuclear DIAMETER D = 2R.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Compare",
        question:
          "Using {{R = R_0 A^(1/3)}}, what is the ratio of the nuclear **surface area** of a nuclide with *A* = 64 to the nuclear **surface area** of a nuclide with *A* = 8?",
        options: [
          "4 : 1",
          "2 : 1",
          "8 : 1",
          "16 : 1",
        ],
        answerIndex: 0,
        explanation:
          "The radius ratio is R₁ / R₂ = (64 / 8)^(1/3) = 8^(1/3) = 2. Since spherical surface area is S = 4π R² ∝ R², the surface area ratio is 2² = 4 (4 : 1). Answering 2 : 1 gives the radius ratio, and 8 : 1 gives the volume ratio.",
        hints: [
          "First find the radius ratio {{(64 / 8)^(1/3)}}.",
          "Remember spherical surface area scales as {{R^2}} (so {{A^(2/3)}}).",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Predict",
        question:
          "In a high-energy electron diffraction experiment on a carbon-12 target, the kinetic energy of the incident electrons is increased. How does the angle θ of the first diffraction minimum change?",
        options: [
          "θ increases because higher-energy electrons scatter more strongly from protons",
          "θ decreases because higher electron momentum gives a shorter de Broglie wavelength λ",
          "θ stays constant because carbon-12 has a fixed nuclear diameter D",
          "θ increases because sin θ ≈ λ/D is directly proportional to electron energy",
        ],
        answerIndex: 1,
        explanation:
          "Increasing electron kinetic energy raises electron momentum p, which shortens the de Broglie wavelength λ = h/p. Because the first diffraction minimum obeys sin θ ≈ λ / D and nuclear diameter D of carbon-12 is fixed, decreasing λ decreases sin θ and therefore reduces angle θ. Assuming θ stays fixed forgets that λ depends on beam energy.",
        hints: [
          "Does higher electron energy make de Broglie wavelength λ longer or shorter?",
          "Apply {{sin θ ≈ λ / D}} with constant nuclear diameter D.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Deduce",
        question:
          "In the Bohr model of hydrogen, an electron drops from the *n* = 3 stationary orbit down to the *n* = 1 ground-state orbit. How do the electron's kinetic energy {{E_k}} and electrostatic potential energy {{E_p}} change?",
        options: [
          "Both E_k and E_p decrease because the atom loses total energy by emitting a photon",
          "E_k decreases while E_p increases as the electron moves closer to the proton",
          "E_k increases while E_p becomes more negative (decreases) by twice as much",
          "Both E_k and E_p increase because orbital speed rises at smaller radius",
        ],
        answerIndex: 2,
        explanation:
          "From Coulomb centripetal force m_e v²/r = k e²/r², kinetic energy is E_k = +k e²/(2r) = +13.6/n² eV while potential energy is E_p = −k e²/r = −27.2/n² eV (total E = −13.6/n² eV). Dropping from n = 3 to n = 1 shrinks r by a factor of 9: E_k INCREASES from +1.51 eV to +13.6 eV, while E_p drops from −3.02 eV to −27.2 eV (decreasing by twice the rise in E_k, so net total energy drops by 12.1 eV). Students often wrongly assume kinetic energy falls whenever total energy falls.",
        hints: [
          "From {{m v^2 / r = k e^2 / r^2}}, write {{E_k = +k e^2 / (2r)}} and {{E_p = -k e^2 / r}}.",
          "Check what happens to BOTH expressions when orbital radius r shrinks from n = 3 to n = 1.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        question:
          "A 9.60 MeV α-particle (charge +2*e*) travels head-on toward a stationary target nucleus and reaches a distance of closest approach of 23.7 fm. What is the proton number *Z* of the target nucleus? (Take {{k = 8.99 * 10^9}} N m² C⁻² and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "40",
          "53",
          "92",
          "79",
        ],
        answerIndex: 3,
        explanation:
          "Rearranging E_k = k(2e)(Ze)/d for Z gives Z = E_k d / (2 k e²). Converting E_k = 9.60 × 10⁶ × 1.60 × 10⁻¹⁹ J (so one factor of e cancels): Z = (9.60 × 10⁶ × 23.7 × 10⁻¹⁵) / (2 × 8.99 × 10⁹ × 1.60 × 10⁻¹⁹) = (2.275 × 10⁻⁷) / (2.877 × 10⁻⁹) = 79 (gold). Forgetting the factor of 2 for the α-particle's +2e charge doubles Z to ~158 (or halving instead of doubling gives ~40).",
        hints: [
          "Rearrange {{E_k = (2 Z k e^2) / d}} to isolate proton number Z.",
          "Convert 9.60 MeV to joules and 23.7 fm to metres ({{23.7 * 10^(-15)}} m).",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "Monochromatic photons of energy 4.20 eV illuminate two clean metal plates: metal M (Φ = 2.40 eV) and metal N (Φ = 3.60 eV). What is the ratio {{v_(max,M) / v_(max,N)}} of the maximum speeds of emitted photoelectrons from M and N?",
        options: [
          "3.00",
          "1.73",
          "1.50",
          "9.00",
        ],
        answerIndex: 1,
        explanation:
          "First compute maximum kinetic energies: E_k,M = 4.20 − 2.40 = 1.80 eV and E_k,N = 4.20 − 3.60 = 0.60 eV, giving E_k,M / E_k,N = 3.00. Because E_k = (1/2) m_e v², speed scales as √E_k, so v_max,M / v_max,N = √3 ≈ 1.73. Reporting 3.00 forgets to take the square root when going from kinetic energy to speed.",
        hints: [
          "Find {{E_(k,max) = hf - Φ}} for metal M and for metal N separately.",
          "Remember that {{v_(max) ∝ sqrt(E_(k,max))}} — take the square root of the energy ratio!",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Analyse",
        question:
          "Two current–voltage (*I*–*V*) curves are recorded on the same photocell using monochromatic beams X and Y (assuming identical quantum efficiency). Beam X stops at a more negative stopping potential than Y, while both beams plateau at the exact same saturation photocurrent. What does this imply about X and Y?",
        options: [
          "Beam X has a higher frequency than Y, and both beams deliver the same number of photons per second",
          "Beam X has a lower frequency than Y, and both beams deliver the same total radiant power",
          "Beam X and Y have identical frequency, while beam X delivers twice as many photons per second",
          "Beam X has a higher frequency than Y, and beam Y delivers more photons per second than X",
        ],
        answerIndex: 0,
        explanation:
          "A more negative stopping potential V_s means larger E_k,max = hf − Φ, so beam X has a higher frequency than beam Y. Equal saturation photocurrent I_sat (at equal quantum efficiency) means equal numbers of electrons ejected per second, which implies equal numbers of photons arriving per second for X and Y. Note that equal photon rate with higher frequency actually means beam X has greater total power than Y!",
        hints: [
          "Match the more negative stopping potential to higher photon energy (frequency).",
          "Match equal saturation photocurrent to the rate of electrons — and hence photons — per second.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "A monochromatic laser beam delivers 3.00 W of radiant power at normal incidence onto a perfectly black absorbing surface. Using photon momentum {{p = E/c}}, what steady radiation force does the beam exert on the surface? (Take {{c = 3.00 * 10^8}} m s⁻¹.)",
        options: [
          "{{2.00 * 10^(-8)}} N",
          "{{9.00 * 10^8}} N",
          "{{1.00 * 10^(-8)}} N",
          "{{3.33 * 10^(-9)}} N",
        ],
        answerIndex: 2,
        explanation:
          "Every second, the black surface absorbs total photon energy ΔE/Δt = P = 3.00 J s⁻¹, corresponding to momentum absorbed per second Δp/Δt = (ΔE/Δt) / c = P / c = 3.00 / (3.00 × 10⁸) = 1.00 × 10⁻⁸ N. Obtaining 2.00 × 10⁻⁸ N applies to a perfectly reflecting mirror (where momentum reverses), not a black absorber.",
        hints: [
          "Force equals rate of change of momentum: {{F = Δp / Δt}}.",
          "For complete absorption, {{Δp = ΔE / c}}, so divide radiant power P by c.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        question:
          "An X-ray photon of initial wavelength 0.0200 nm undergoes Compton scattering at θ = 90° off a stationary free electron (take {{h/(m_e c) = 0.00243}} nm). What is the kinetic energy gained by the recoiling electron? ({{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "3.37 keV",
          "6.73 keV",
          "12.4 keV",
          "55.4 keV",
        ],
        answerIndex: 1,
        explanation:
          "At θ = 90°, λ_f = 0.0200 + 0.00243 = 0.02243 nm. Incident energy is E_i = hc / (λ_i e) = 1.989 × 10⁻²⁵ / (2.00 × 10⁻¹¹ × 1.60 × 10⁻¹⁹) = 62.16 keV; scattered energy is E_f = 1.989 × 10⁻²⁵ / (2.243 × 10⁻¹¹ × 1.60 × 10⁻¹⁹) = 55.42 keV. By conservation of energy, E_k = E_i − E_f = 62.16 − 55.42 = 6.73 keV. Choosing 55.4 keV reports the scattered photon's energy instead of the electron's recoil energy.",
        hints: [
          "Find {{λ_f = λ_i + 0.00243}} nm at θ = 90°.",
          "Compute {{E_i = hc/λ_i}} and {{E_f = hc/λ_f}} in keV, then take their difference {{E_i - E_f}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Deduce",
        question:
          "In a Compton scattering collision at θ = 180° (where Δλ = 4.86 pm), the backscattered photon emerges with a wavelength exactly 20.0% longer than its initial wavelength. What was the incident X-ray wavelength {{λ_i}}?",
        options: [
          "0.972 pm",
          "12.2 pm",
          "29.2 pm",
          "24.3 pm",
        ],
        answerIndex: 3,
        explanation:
          "A 20.0% increase in wavelength means Δλ / λ_i = 0.200, so 0.200 λ_i = 4.86 pm and λ_i = 4.86 / 0.200 = 24.3 pm. Reporting 29.2 pm gives the scattered wavelength λ_f = λ_i + Δλ rather than the incident wavelength λ_i, while 0.972 pm multiplies by 0.20 instead of dividing.",
        hints: [
          "Translate '20.0% longer' into {{Δλ = 0.200 * λ_i}}.",
          "Substitute Δλ = 4.86 pm and solve for {{λ_i}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "Electrons in a diffraction tube are accelerated from rest through a potential difference of 900 V. What is their non-relativistic de Broglie wavelength? (Take {{h = 6.63 * 10^(-34)}} J s, {{m_e = 9.11 * 10^(-31)}} kg, and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "{{4.09 * 10^(-11)}} m",
          "{{1.23 * 10^(-10)}} m",
          "{{1.36 * 10^(-11)}} m",
          "{{8.19 * 10^(-11)}} m",
        ],
        answerIndex: 0,
        explanation:
          "Using λ = h / √(2 m_e e V): p = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 900) = 1.620 × 10⁻²³ kg m s⁻¹, giving λ = (6.63 × 10⁻³⁴) / (1.620 × 10⁻²³) = 4.09 × 10⁻¹¹ m (0.0409 nm). Notice this is exactly one-third of the 100 V electron wavelength (1.23 × 10⁻¹⁰ m), whereas 1.36 × 10⁻¹¹ m mistakenly divides by 9 instead of √9 = 3.",
        hints: [
          "Use {{λ = h / sqrt(2 m_e e V)}} with V = 900 V.",
          "Compute {{p = sqrt(2 m_e e V)}} first, then divide h by p.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "What non-relativistic kinetic energy, in eV, must a neutron (mass {{1.675 * 10^(-27)}} kg) possess in order to have a de Broglie wavelength of 0.200 nm (comparable to crystal atomic spacings)? (Take {{h = 6.63 * 10^(-34)}} J s and {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "37.7 eV",
          "0.0205 eV",
          "6220 eV",
          "0.0410 eV",
        ],
        answerIndex: 1,
        explanation:
          "Momentum is p = h / λ = (6.63 × 10⁻³⁴) / (2.00 × 10⁻¹⁰) = 3.315 × 10⁻²⁴ kg m s⁻¹. Kinetic energy is E_k = p² / (2 m_n) = (3.315 × 10⁻²⁴)² / (2 × 1.675 × 10⁻²⁷) = 3.280 × 10⁻²¹ J, which equals 3.280 × 10⁻²¹ / 1.60 × 10⁻¹⁹ = 0.0205 eV (a typical room-temperature thermal neutron). Getting 37.7 eV substitutes electron mass instead of neutron mass, and 6220 eV misapplies the photon formula hc/λ.",
        hints: [
          "Find neutron momentum {{p = h/λ}}, then calculate {{E_k = p^2 / (2 m_n)}} in joules.",
          "Divide by {{1.60 * 10^(-19)}} to convert joules to eV — watch that you use neutron mass, not electron mass!",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        question:
          "Two non-relativistic particles X and Y have identical de Broglie wavelengths, yet particle X has 4 times the kinetic energy of particle Y. What is the mass ratio {{m_X / m_Y}}?",
        options: [
          "4.0",
          "0.50",
          "0.25",
          "2.0",
        ],
        answerIndex: 2,
        explanation:
          "Identical de Broglie wavelength λ = h/p guarantees identical linear momentum p! Since E_k = p² / (2m), rearranging at fixed p gives m = p² / (2 E_k) ∝ 1/E_k. Because particle X has 4 times the kinetic energy at the same momentum, it must be 4 times LIGHTER: m_X / m_Y = 1/4 = 0.25. Choosing 4.0 forgets the inverse relation between m and E_k at constant p.",
        hints: [
          "Equal de Broglie wavelengths mean equal momentum p — write {{E_k}} in terms of p and m.",
          "Rearrange {{E_k = p^2 / (2m)}} to see how m depends on {{E_k}} at constant p.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        question:
          "A hydrogen atom drops from *n* = 3 (−1.51 eV) to *n* = 1 (−13.6 eV), emitting an ultraviolet photon that strikes a clean platinum surface (Φ = 5.65 eV). What is the **minimum** de Broglie wavelength of the emitted photoelectrons? ({{h = 6.63 * 10^(-34)}} J s, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        options: [
          "0.484 nm",
          "0.353 nm",
          "0.517 nm",
          "0.193 nm",
        ],
        answerIndex: 0,
        explanation:
          "The Lyman-β photon carries ΔE = −1.51 − (−13.6) = 12.09 eV. The fastest photoelectrons leave platinum with E_k,max = 12.09 − 5.65 = 6.44 eV = 1.030 × 10⁻¹⁸ J, giving maximum momentum p_max = √(2 m_e E_k,max) = √(2 × 9.11 × 10⁻³¹ × 1.030 × 10⁻¹⁸) = 1.370 × 10⁻²⁴ kg m s⁻¹ and shortest wavelength λ_min = h / p_max = 4.84 × 10⁻¹⁰ m = 0.484 nm. Obtaining 0.353 nm forgets to subtract the 5.65 eV work function.",
        hints: [
          "First find the photon energy ΔE from n = 3 → 1, then subtract platinum's work function Φ = 5.65 eV to get {{E_(k,max)}}.",
          "Convert {{E_(k,max)}} to joules and evaluate {{λ_(min) = h / sqrt(2 m_e E_(k,max))}}.",
        ],
      },
      {
        id: "e1-atom-quantum-m6-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Analyse",
        question:
          "In one experiment, ultraviolet light dimmed so that only one photon traverses the apparatus at a time passes through a double slit onto a CCD sensor; in a second experiment, the same light strikes a zinc plate and ejects photoelectrons instantaneously. Which statement best synthesizes both observations?",
        options: [
          "Light switches permanently from a wave into a particle whenever it crosses into a metal",
          "Single photons interfere with neighbouring photons in the beam to form bright fringes",
          "Wave behaviour explains photoelectric ejection, while particle behaviour explains double-slit fringes",
          "Each quantum propagates by wave superposition to build fringes over many hits, yet interacts locally as a discrete particle",
        ],
        answerIndex: 3,
        explanation:
          "Wave–particle duality states that wave and particle descriptions are complementary aspects of every quantum entity: propagation and arrival probability obey wave superposition (building double-slit interference even one photon at a time), whereas energy/momentum transfer and detection (CCD pixels, photoelectric emission) occur locally in discrete quanta. Claiming photons must interfere with neighbouring photons fails when only one photon is in the apparatus at once.",
        hints: [
          "Distinguish what governs how a quantum propagates through space versus how it deposits energy at a detector or metal surface.",
          "Since only one photon is present at a time, can fringes come from two different photons colliding?",
        ],
      },
    ],
  },
];
