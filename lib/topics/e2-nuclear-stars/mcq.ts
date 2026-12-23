import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: Binding Energy, Radioactive Decay, Fission & Stars (Core Mix)
  // answerIndex spread: 0×4, 1×4, 2×4, 3×3
  // ===========================================================================
  {
    id: "e2-nuclear-stars-m1",
    title: "MCQ Set 1 · Core Concepts & Calculations",
    level: "SL",
    questions: [
      {
        id: "e2-nuclear-stars-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "binding-energy-decay",
        strategy: "Distinguish binding energy from kinetic or ionization energy",
        question: "Which statement correctly defines the **nuclear binding energy** of a nucleus?",
        options: [
          "The minimum work needed to completely separate a nucleus into its individual nucleons at infinity.",
          "The total kinetic energy possessed by all protons and neutrons moving inside a stable atomic nucleus.",
          "The minimum thermal energy required to strip all orbiting atomic electrons away from a neutral atom.",
          "The total electrostatic potential energy stored between neighbouring protons inside a stable nucleus.",
        ],
        answerIndex: 0,
        hints: [
          "Think about assembling a nucleus from free nucleons: mass disappears and energy is released.",
          "To reverse that assembly, you must supply energy to pull every nucleon far apart.",
        ],
        explanation:
          "Nuclear binding energy {{E_B = Δm c^2}} is the minimum work required to completely separate a nucleus into free protons and neutrons at infinity (equivalently, the energy released when the nucleus forms). Stripping electrons is atomic ionization energy, which is at least a thousand times smaller.",
      },
      {
        id: "e2-nuclear-stars-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Conserve nucleon number A, charge Z and lepton number",
        question: "Carbon-14 (¹⁴₆C) undergoes β⁻ decay. Which set of decay products is correct?",
        options: [
          "¹⁴₅B + e⁻ + ν̄_e",
          "¹⁴₇N + e⁻ + ν̄_e",
          "¹⁴₇N + e⁻ + ν_e",
          "¹⁰₄Be + e⁻ + ν̄_e",
        ],
        answerIndex: 1,
        hints: [
          "In β⁻ decay, a neutron converts into a proton inside the nucleus, so A stays constant while Z increases by 1.",
          "To conserve electron lepton number (0 before decay, +1 for the electron), the neutral particle must have lepton number −1.",
        ],
        explanation:
          "In β⁻ decay, a neutron turns into a proton ({{n -> p + e^- +}} ν̄_e), so A stays 14 and Z rises from 6 to 7 (nitrogen-14). An electron **antineutrino** (ν̄_e), not a neutrino (ν_e), is emitted to conserve lepton number.",
      },
      {
        id: "e2-nuclear-stars-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Convert mass defect to MeV then divide by nucleon number A",
        question:
          "A nuclide with nucleon number {{A = 16}} has a mass defect of {{Δm = 0.120}} u. Using {{1 u = 931.5}} MeV c⁻², what is its **binding energy per nucleon**?",
        options: [
          "{{5.59}} MeV",
          "{{14.0}} MeV",
          "{{6.99}} MeV",
          "{{112}} MeV",
        ],
        answerIndex: 2,
        hints: [
          "First find the total binding energy {{E_B = Δm * 931.5}} MeV.",
          "Remember the question asks for binding energy **per nucleon**, so divide {{E_B}} by {{A = 16}}.",
        ],
        explanation:
          "Total binding energy is {{E_B = 0.120 * 931.5 = 111.78}} MeV. Dividing by {{A = 16}} nucleons gives {{111.78 / 16 = 6.99}} MeV nucleon⁻¹. Stopping at 112 MeV forgets to divide by A, and 14.0 MeV divides by Z = 8 instead of A = 16.",
      },
      {
        id: "e2-nuclear-stars-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "binding-energy-decay",
        strategy: "Subtract background count rate before counting half-lives",
        question:
          "A GM counter near a radioactive sample records {{260}} counts min⁻¹ at {{t = 0}} and {{50}} counts min⁻¹ after {{18}} hours. The constant background count rate is {{20}} counts min⁻¹. What is the half-life of the sample?",
        options: [
          "{{4.5}} hours",
          "{{7.5}} hours",
          "{{9.0}} hours",
          "{{6.0}} hours",
        ],
        answerIndex: 3,
        hints: [
          "Subtract the 20 counts min⁻¹ background from BOTH readings before comparing them.",
          "How many halvings take the corrected count rate from 240 down to 30?",
        ],
        explanation:
          "Subtracting background gives corrected rates of {{260 - 20 = 240}} min⁻¹ and {{50 - 20 = 30}} min⁻¹. Since {{30 / 240 = 1/8 = (1/2)^3}}, exactly 3 half-lives elapsed in 18 hours, so {{T_½ = 18 / 3 = 6.0}} hours. Dividing 50/260 without removing background gives the wrong fraction.",
      },
      {
        id: "e2-nuclear-stars-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "binding-energy-decay",
        strategy: "Compare range of strong nuclear vs electrostatic force",
        question: "Why do heavy stable nuclei contain significantly more neutrons than protons ({{N > Z}})?",
        options: [
          "Extra neutrons increase short-range strong nuclear attraction without adding long-range electrostatic repulsion.",
          "Extra neutrons cancel out the positive charge of the protons so the total nuclear charge becomes zero.",
          "Extra neutrons extend the effective range of the strong nuclear force so it acts across the entire nucleus.",
          "Extra neutrons slow down orbiting atomic electrons so they cannot be captured by inner nuclear protons.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the range of the electrostatic force between protons with the range of the strong nuclear force.",
          "What does adding a neutral neutron contribute to each of those two forces?",
        ],
        explanation:
          "Electrostatic repulsion acts across the entire nucleus (every proton repels every other proton), whereas the strong nuclear force only acts between immediate neighbours (~2–3 fm). Adding neutrons boosts local strong-force binding and proton separation without adding electrostatic repulsion.",
      },
      {
        id: "e2-nuclear-stars-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Convert half-life to seconds before using λ = ln(2)/T_½",
        question: "A radioisotope has a half-life of {{10.0}} minutes. What is its decay constant {{λ}} in s⁻¹?",
        options: [
          "{{6.93 * 10^(-2)}} s⁻¹",
          "{{1.16 * 10^(-3)}} s⁻¹",
          "{{1.67 * 10^(-3)}} s⁻¹",
          "{{8.33 * 10^(-4)}} s⁻¹",
        ],
        answerIndex: 1,
        hints: [
          "First convert 10.0 minutes into seconds: {{T_½ = 10.0 * 60 = 600}} s.",
          "Use the HL relation {{λ = ln(2) / T_½}} with {{ln(2) ≈ 0.693}}.",
        ],
        explanation:
          "Converting to seconds gives {{T_½ = 600}} s, so {{λ = ln(2) / 600 = 0.69315 / 600 = 1.16 * 10^(-3)}} s⁻¹. Using {{6.93 * 10^(-2)}} forgets to convert minutes to seconds (that is min⁻¹), while {{1.67 * 10^(-3)}} uses {{1 / T_½}} instead of {{ln(2) / T_½}}.",
      },
      {
        id: "e2-nuclear-stars-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "decay-law-hl",
        strategy: "Match ln A = ln A₀ − λt to y = c + mx",
        question:
          "A graph of {{ln(A)}} (with *A* in Bq) against time *t* (in s) for a pure radioisotope is a straight line with y-intercept {{5.0}} and gradient {{ -0.025}} s⁻¹. What are the initial activity {{A_0}} and decay constant {{λ}}?",
        options: [
          "{{A_0 = 5.0}} Bq and {{λ = 0.025}} s⁻¹",
          "{{A_0 = 10^5}} Bq and {{λ = -0.025}} s⁻¹",
          "{{A_0 = e^5}} Bq and {{λ = 0.025}} s⁻¹",
          "{{A_0 = e^5}} Bq and {{λ = 40}} s⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Take natural logarithms of {{A = A_0 e^(-λ t)}} to get {{ln A = ln A_0 - λ t}}.",
          "Match the intercept to {{ln A_0}} (base *e*, not base 10) and note that {{λ}} is always positive.",
        ],
        explanation:
          "From {{ln A = ln A_0 - λ t}}, the y-intercept is {{ln A_0 = 5.0}}, so {{A_0 = e^5}} Bq (~148 Bq). The gradient is {{ -λ = -0.025}} s⁻¹, giving {{λ = +0.025}} s⁻¹. Taking the reciprocal (40) confuses {{λ}} with the mean lifetime {{1 / λ}}.",
      },
      {
        id: "e2-nuclear-stars-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Connect continuous β-energy distribution to three-body conservation",
        question: "What experimental observation led Wolfgang Pauli to hypothesize the existence of the neutrino in β⁻ decay?",
        options: [
          "Emitted β⁻ electrons appear only at one sharp energy, proving the existence of discrete nuclear energy shells.",
          "Emitted β⁻ electrons travel faster than the speed of light in vacuum, violating the postulates of relativity.",
          "Emitted β⁻ electrons carry a positive electric charge, requiring a negatively charged neutral particle for balance.",
          "Emitted β⁻ electrons show a continuous energy spectrum up to a maximum, requiring a third particle to conserve energy.",
        ],
        answerIndex: 3,
        hints: [
          "In a two-body decay (daughter + electron), energy and momentum conservation would force every electron to have the exact same kinetic energy.",
          "What shape does the measured β⁻ kinetic energy distribution actually have?",
        ],
        explanation:
          "Unlike discrete α-particle energies, β⁻ electrons emerge with a **continuous** spectrum of kinetic energies from 0 up to {{E_max}}. A third, nearly massless neutral particle (the electron antineutrino ν̄_e) carries away the remaining energy and momentum so conservation laws hold.",
      },
      {
        id: "e2-nuclear-stars-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "nuclear-fission",
        strategy: "Separate moderator (slows) from control rods (absorbs)",
        question: "What is the primary function of the **moderator** in a thermal nuclear fission reactor?",
        options: [
          "Slows fast fission neutrons to thermal speeds via elastic collisions so U-235 can capture them.",
          "Absorbs excess thermal neutrons so the fission chain reaction stays steady or shuts down safely.",
          "Transfers thermal energy from the radioactive primary core to boil secondary water into steam.",
          "Shields technicians outside the reactor vessel from penetrating gamma radiation and stray neutrons.",
        ],
        answerIndex: 0,
        hints: [
          "Remember: Moderator Makes neutrons Mellow (slow); Control rods Catch (absorb) neutrons.",
          "Does U-235 capture fast (~2 MeV) neutrons or slow thermal (~0.025 eV) neutrons more readily?",
        ],
        explanation:
          "The moderator (e.g. water or graphite) slows fast fission neutrons down to thermal speeds through elastic collisions with light nuclei so they have a high probability of inducing fission in ²³⁵U. Absorbing excess neutrons is the job of the **control rods**.",
      },
      {
        id: "e2-nuclear-stars-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "nuclear-fission",
        strategy: "Balance total A (top) and Z (bottom) including all neutrons",
        question:
          "A uranium-235 nucleus undergoes induced fission according to: ²³⁵₉₂U + ¹₀n → ¹⁴⁴₅₆Ba + ᴬ_Z Kr + 3 ¹₀n. What are the values of *A* and *Z* for the krypton nucleus?",
        options: [
          "{{A = 92}}, {{Z = 36}}",
          "{{A = 89}}, {{Z = 36}}",
          "{{A = 89}}, {{Z = 38}}",
          "{{A = 88}}, {{Z = 36}}",
        ],
        answerIndex: 1,
        hints: [
          "Don't forget the incident neutron on the left: total A on the left is {{235 + 1 = 236}}.",
          "On the right, three emitted neutrons contribute +3 to A and 0 to Z.",
        ],
        explanation:
          "Nucleon conservation: {{235 + 1 = 144 + A + 3 => A = 236 - 147 = 89}}. Charge conservation: {{92 + 0 = 56 + Z + 0 => Z = 36}}. Getting 92 forgets the 3 emitted neutrons, and getting 88 forgets the incident neutron on the left.",
      },
      {
        id: "e2-nuclear-stars-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Multiply binding energy per nucleon by A before subtracting",
        question:
          "A heavy nucleus ({{A = 240}}, binding energy per nucleon {{7.6}} MeV) splits into two identical fragments (each {{A = 120}}, binding energy per nucleon {{8.5}} MeV). How much energy is released in this fission?",
        options: [
          "{{0.90}} MeV",
          "{{108}} MeV",
          "{{216}} MeV",
          "{{432}} MeV",
        ],
        answerIndex: 2,
        hints: [
          "Find the *increase* in binding energy per nucleon: {{8.5 - 7.6 = 0.9}} MeV per nucleon.",
          "Multiply that change per nucleon by the total number of nucleons ({{240}}).",
        ],
        explanation:
          "Total product BE = {{2 * 120 * 8.5 = 2040}} MeV; reactant BE = {{240 * 7.6 = 1824}} MeV. Energy released = {{2040 - 1824 = 216}} MeV (equivalently {{240 * 0.9 = 216}} MeV). Obtaining 108 MeV forgets there are *two* fragments of 120 nucleons each.",
      },
      {
        id: "e2-nuclear-stars-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Apply d(pc) = 1 / p(arcsec)",
        question: "A nearby star has an annual parallax angle of {{0.040}} arcseconds. What is its distance from Earth?",
        options: [
          "{{0.040}} pc",
          "{{4.0}} pc",
          "{{12.5}} pc",
          "{{25}} pc",
        ],
        answerIndex: 3,
        hints: [
          "Distance in parsecs is the reciprocal of parallax angle in arcseconds: {{d = 1 / p}}.",
        ],
        explanation:
          "Using {{d = 1 / p = 1 / 0.040 = 25}} pc. Smaller parallax angles correspond to *greater* distances from Earth.",
      },
      {
        id: "e2-nuclear-stars-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "fusion-stars-hr",
        strategy: "Identify the two opposing forces in hydrostatic equilibrium",
        question: "What maintains a main-sequence star like the Sun in stable **hydrostatic equilibrium** for billions of years?",
        options: [
          "Inward gravitational attraction balanced by outward radiation and thermal gas pressure from core fusion.",
          "Inward electrostatic attraction between protons balanced by outward strong nuclear repulsion in the core.",
          "Inward electron degeneracy pressure balanced by outward centrifugal force from rapid stellar rotation.",
          "Inward radiation pressure from nearby galaxies balanced by outward magnetic pressure from stellar spots.",
        ],
        answerIndex: 0,
        hints: [
          "What force tries to crush a massive ball of gas inward?",
          "What pushes outward while hydrogen fuses into helium in the core?",
        ],
        explanation:
          "During the main sequence, inward gravitational attraction is exactly balanced by outward radiation pressure and thermal gas pressure produced by nuclear fusion in the core. Electron degeneracy pressure supports white dwarfs only after fusion ceases.",
      },
      {
        id: "e2-nuclear-stars-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "fusion-stars-hr",
        strategy: "Use Stefan–Boltzmann ratio L₁/L₂ = (R₁/R₂)²(T₁/T₂)⁴",
        question:
          "Star P has twice the radius ({{R_P = 2 R_Q}}) and half the surface temperature ({{T_P = (1/2) T_Q}}) of Star Q. What is the luminosity ratio {{L_P / L_Q}}?",
        options: [
          "{{0.125}}",
          "{{0.25}}",
          "{{0.50}}",
          "{{4.0}}",
        ],
        answerIndex: 1,
        hints: [
          "Write the ratio form of Stefan–Boltzmann's law: {{L_P / L_Q = (R_P / R_Q)^2 (T_P / T_Q)^4}}.",
          "Square the radius factor (2) and raise the temperature factor (1/2) to the **fourth** power.",
        ],
        explanation:
          "{{L_P / L_Q = 2^2 * (1/2)^4 = 4 * (1/16) = 1/4 = 0.25}}. Because luminosity scales with {{T^4}}, halving temperature slashes luminosity by a factor of 16, outweighing the 4× boost from doubling radius.",
      },
      {
        id: "e2-nuclear-stars-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fusion-stars-hr",
        strategy: "Recall inverted HR temperature axis and constant-radius diagonals",
        question:
          "Compared to the Sun, a typical white dwarf has a much higher surface temperature and much lower luminosity. Where does it sit on an HR diagram, and how does its radius compare with the Sun's?",
        options: [
          "Bottom-right region, with a radius much smaller than the Sun.",
          "Top-left region, with a radius much larger than the Sun.",
          "Bottom-left region, with a radius much smaller than the Sun.",
          "Top-right region, with a radius much larger than the Sun.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that surface temperature on an HR diagram increases to the **left**!",
          "Low luminosity sits near the bottom; from {{L ∝ R^2 T^4}}, high T and tiny L demand a tiny radius R.",
        ],
        explanation:
          "Because the HR horizontal axis runs from hot (left) to cool (right), a hot dim white dwarf lies in the **bottom-left** region. Since {{L = 4 pi R^2 σ T^4}}, emitting very little power at a very high temperature means its surface area (and radius) must be tiny (~0.01 {{R_☉}}).",
      },
      {
        id: "e2-nuclear-stars-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "binding-energy-decay",
        strategy: "Recall the three distance regimes of the strong nuclear force",
        question:
          "How does the **strong nuclear force** between two adjacent nucleons vary with their separation distance?",
        options: [
          "It is always attractive at every distance and follows an inverse-square law like gravity.",
          "It is strongly repulsive at ~1–2 fm and becomes strongly attractive below ~0.5 fm.",
          "It acts only between positively charged protons and extends across the entire nucleus.",
          "It is repulsive below ~0.5 fm, strongly attractive at ~1–2 fm, and negligible beyond ~3 fm.",
        ],
        answerIndex: 3,
        hints: [
          "Think about why nucleons neither collapse to a point nor pull on nucleons across the far side of a heavy nucleus.",
        ],
        explanation:
          "The strong nuclear force is **repulsive below ~0.5 fm** (preventing nuclear collapse), overwhelmingly **attractive around ~1–2 fm**, and **very short-range**, dropping practically to zero beyond ~3 fm. Treating it as long-range inverse-square confuses it with electrostatic repulsion.",
      },
      {
        id: "e2-nuclear-stars-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "binding-energy-decay",
        strategy: "Apply spontaneity of radioactive decay to external physical/chemical changes",
        question:
          "A pure metallic sample of radioactive cobalt-60 is heated from {{300}} K to {{1200}} K and chemically oxidized into cobalt oxide. How do its half-life {{T_½}} and each nucleus's chance of decaying per second change?",
        options: [
          "Both the half-life {{T_½}} and the chance of decaying per second remain completely unchanged.",
          "The half-life {{T_½}} decreases by half while the chance of decaying per second doubles.",
          "The half-life {{T_½}} increases because chemical bonds shield the nucleus from decaying.",
          "The chance of decaying per second increases sharply because higher temperature speeds up nuclear collisions.",
        ],
        answerIndex: 0,
        hints: [
          "Compare thermal and chemical bond energies (~0.03 eV to a few eV) with nuclear binding energies (~MeV).",
          "Recall what it means for radioactive decay to be **spontaneous**.",
        ],
        explanation:
          "Radioactive decay is **spontaneous**: thermal energies (~0.03 eV) and chemical bonding energies (~eV) are millions of times smaller than nuclear energy scales (~MeV), so heating or chemical reactions have zero effect on the half-life or on the chance of decaying. Assuming higher temperature speeds up decay confuses nuclear decay with chemical reaction rates.",
      },
      {
        id: "e2-nuclear-stars-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Define",
        guideRef: "decay-law-hl",
        strategy: "Distinguish decay constant λ from activity A and half-life T_½",
        question:
          "Which statement correctly defines the **decay constant** {{λ}} of a radioactive isotope and gives its SI unit?",
        options: [
          "The total number of radioactive nuclei decaying each second in a sample; unit Bq.",
          "The average time required for half of the undecayed nuclei in a sample to decay; unit s.",
          "The probability of decay of a single undecayed nucleus per unit time; unit s⁻¹.",
          "The constant fraction of nuclear mass converted into gamma radiation per decay; unit kg.",
        ],
        answerIndex: 2,
        hints: [
          "Look at {{A = λ N}}: activity *A* has units of decays s⁻¹, while *N* is a dimensionless count of nuclei.",
          "Think about what {{λ Δt}} represents for one individual nucleus over a brief interval {{Δt}}.",
        ],
        explanation:
          "The decay constant {{λ}} is the **probability of decay of a single nucleus per unit time**, with SI unit **s⁻¹**. Confusing {{λ}} with total decays per second mixes it up with **activity** *A* (in Bq), which scales with sample size *N*.",
      },
      {
        id: "e2-nuclear-stars-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Link uranium enrichment to sustaining a thermal-neutron chain reaction",
        question:
          "Natural uranium contains only about {{0.7}}% ²³⁵U (the rest is mostly ²³⁸U), whereas light-water reactor fuel is enriched to ~{{3–5}}% ²³⁵U. Why is this enrichment required?",
        options: [
          "To lower the melting point of the fuel rods so uranium liquefies inside the heat exchanger.",
          "To raise the proportion of fissile ²³⁵U nuclei so enough thermal neutrons sustain the chain reaction.",
          "To remove all ²³⁸U completely so that zero radioactive fission fragments are produced in the core.",
          "To eliminate the need for a moderator by allowing fast neutrons to split ²³⁸U nuclei directly.",
        ],
        answerIndex: 1,
        hints: [
          "Between ²³⁵U and ²³⁸U, which isotope readily undergoes fission when capturing a slow thermal neutron?",
          "If too few fissile nuclei are present, neutrons get absorbed by ²³⁸U or moderator water before triggering a new fission.",
        ],
        explanation:
          "Enriching uranium to ~3–5% increases the concentration of fissile **²³⁵U**, raising the probability that thermal neutrons induce further fissions rather than being lost to non-fissile absorption in ²³⁸U or light water. Enrichment does not remove ²³⁸U entirely or remove the need for a moderator.",
      },
      {
        id: "e2-nuclear-stars-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Halve the 6-month peak-to-peak shift to get p, then convert pc to light-years",
        question:
          "Observed from Earth six months apart, a nearby star shifts by a **peak-to-peak angle** of {{0.100}} arcsec against distant background stars. Using {{1 pc = 3.26}} ly, what is the star's distance in light-years?",
        options: [
          "{{6.13}} ly",
          "{{32.6}} ly",
          "{{130}} ly",
          "{{65.2}} ly",
        ],
        answerIndex: 3,
        hints: [
          "The parallax angle *p* is **half** of the full 6-month angular shift (baseline = 1 AU, not 2 AU).",
          "Find {{d = 1 / p}} in parsecs first, then multiply by {{3.26}} ly pc⁻¹.",
        ],
        explanation:
          "The annual parallax angle is half the 6-month shift: {{p = 0.100 / 2 = 0.0500}} arcsec. Thus {{d = 1 / 0.0500 = 20.0}} pc, which equals {{20.0 * 3.26 = 65.2}} ly. Getting 32.6 ly is the classic exam mistake of substituting the full 6-month shift (0.100 arcsec) directly as *p*.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: Stability, Decay Chains, Reactor Control & Stellar Physics
  // answerIndex spread: 0×3, 1×4, 2×4, 3×4
  // ===========================================================================
  {
    id: "e2-nuclear-stars-m2",
    title: "MCQ Set 2 · Nuclear Stability, Reactors & Stars",
    level: "SL",
    questions: [
      {
        id: "e2-nuclear-stars-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Compare binding energy per nucleon, not total binding energy",
        question:
          "Nucleus X has {{A = 12}} and total binding energy {{92.2}} MeV; nucleus Y has {{A = 56}} and total binding energy {{492.3}} MeV. Which nucleus is more stable, and why?",
        options: [
          "Nucleus X, because a smaller nucleon number always implies fewer repulsive proton pairs.",
          "Nucleus Y, because it has the greater binding energy per nucleon (8.79 MeV vs 7.68 MeV).",
          "Nucleus X, because it requires less total energy to separate completely into free nucleons.",
          "Nucleus Y, because a greater nucleon number always produces higher binding energy per nucleon.",
        ],
        answerIndex: 1,
        hints: [
          "Nuclear stability is determined by binding energy **per nucleon** ({{E_B / A}}), not total {{E_B}}.",
          "Divide 92.2 by 12 and 492.3 by 56 to compare.",
        ],
        explanation:
          "{{E_B / A}} is {{92.2 / 12 = 7.68}} MeV for X and {{492.3 / 56 = 8.79}} MeV for Y (⁵⁶Fe). Higher binding energy per nucleon means greater stability. Note that greater A does *not* always mean higher {{E_B / A}} (above A ≈ 62 it decreases).",
      },
      {
        id: "e2-nuclear-stars-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Use ΔA to find α count first, then adjust Z with β⁻",
        question:
          "Uranium-238 (²³⁸₉₂U) decays to uranium-234 (²³⁴₉₂U) through a short sequence of α and β⁻ decays. Which particles are emitted in total?",
        options: [
          "One alpha particle and one beta-minus particle.",
          "Two alpha particles and two beta-minus particles.",
          "One alpha particle and two beta-minus particles.",
          "One alpha particle and two beta-plus particles.",
        ],
        answerIndex: 2,
        hints: [
          "Only α decay changes the nucleon number A (each α reduces A by 4).",
          "After subtracting the α decay's ΔZ = −2, how many β⁻ decays (each ΔZ = +1) return Z to 92?",
        ],
        explanation:
          "Since A drops by {{238 - 234 = 4}}, exactly **one α-particle** is emitted, lowering Z from 92 to 90. Returning Z from 90 back to 92 requires **two β⁻ decays** (each increases Z by +1 while leaving A unchanged).",
      },
      {
        id: "e2-nuclear-stars-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Match absorbers: paper (α), mm Al (β), thick Pb (γ)",
        question:
          "A radioactive sample sits in front of a GM tube. Inserting thin paper produces **no change** in count rate; inserting {{3}} mm of aluminium causes a large drop; inserting {{5}} cm of lead reduces the remaining count rate further. What radiations does the sample emit?",
        options: [
          "Alpha and beta radiation only.",
          "Alpha and gamma radiation only.",
          "Beta radiation only.",
          "Beta and gamma radiation only.",
        ],
        answerIndex: 3,
        hints: [
          "If α-particles were present, thin paper would absorb them and reduce the count rate.",
          "What radiation penetrates 3 mm of aluminium and requires thick lead to attenuate?",
        ],
        explanation:
          "No drop with thin paper rules out α-radiation. The sharp drop with 3 mm aluminium confirms β-radiation, while the penetrating component attenuated only by thick lead confirms γ-radiation.",
      },
      {
        id: "e2-nuclear-stars-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "binding-energy-decay",
        strategy: "Distinguish decayed nuclei N₀ − N from remaining nuclei N",
        question:
          "A pure radioactive sample starts with {{N_0}} undecayed nuclei. After a time equal to {{2 T_½}}, what fraction of the original nuclei have **decayed**?",
        options: [
          "{{3/4}} (75%)",
          "{{1/4}} (25%)",
          "{{1/2}} (50%)",
          "{{7/8}} (87.5%)",
        ],
        answerIndex: 0,
        hints: [
          "After 2 half-lives, what fraction of the original nuclei **remain** undecayed?",
          "Subtract the remaining fraction from 1 to find the **decayed** fraction: {{1 - (1/2)^2}}.",
        ],
        explanation:
          "After {{2 T_½}}, the fraction remaining undecayed is {{N / N_0 = (1/2)^2 = 1/4}}. Therefore the fraction that have **decayed** is {{1 - 1/4 = 3/4}} (75%). Answering 1/4 is the classic mistake of confusing remaining with decayed nuclei.",
      },
      {
        id: "e2-nuclear-stars-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Combine λ = ln(2)/T_½ with N = A/λ",
        question:
          "A sample of a radioisotope with half-life {{T_½ = 1000}} s currently has an activity of {{6.93 * 10^6}} Bq. How many undecayed nuclei are present in the sample?",
        options: [
          "{{4.80 * 10^9}}",
          "{{1.00 * 10^10}}",
          "{{6.93 * 10^9}}",
          "{{1.44 * 10^10}}",
        ],
        answerIndex: 1,
        hints: [
          "Calculate the decay constant first: {{λ = ln(2) / 1000 ≈ 6.93 * 10^(-4)}} s⁻¹.",
          "Rearrange {{A = λ N}} to solve for {{N = A / λ}}.",
        ],
        explanation:
          "With {{λ = 0.69315 / 1000 = 6.93 * 10^(-4)}} s⁻¹, we get {{N = A / λ = (6.93 * 10^6) / (6.93 * 10^(-4)) = 1.00 * 10^10}} nuclei. Answering {{6.93 * 10^9}} omits the factor of {{ln(2)}}.",
      },
      {
        id: "e2-nuclear-stars-m2-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Relate daughter-to-parent ratio to initial parent population N₀ = N_P + N_D",
        question:
          "A mineral crystal originally contained pure radioactive parent isotope P ({{T_½ = 1.2 * 10^9}} yr) and zero stable daughter isotope D. Today the measured atomic ratio is {{N_D / N_P = 7}}. What is the age of the crystal?",
        options: [
          "{{2.4 * 10^9}} yr",
          "{{8.4 * 10^9}} yr",
          "{{3.6 * 10^9}} yr",
          "{{4.8 * 10^9}} yr",
        ],
        answerIndex: 2,
        hints: [
          "Every decayed parent atom became one daughter atom, so the original parent count was {{N_0 = N_P + N_D}}.",
          "If {{N_D = 7 N_P}}, then {{N_P / N_0 = 1 / 8}}. How many half-lives reduce a sample to 1/8?",
        ],
        explanation:
          "Since {{N_0 = N_P + N_D = N_P + 7 N_P = 8 N_P}}, the surviving parent fraction is {{N_P / N_0 = 1/8 = (1/2)^3}}. Thus 3 half-lives have elapsed: {{t = 3 * 1.2 * 10^9 = 3.6 * 10^9}} yr.",
      },
      {
        id: "e2-nuclear-stars-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Connect discrete emission energies to quantized nuclear states",
        question:
          "Alpha particles emitted by a given radioisotope appear only at specific, sharp kinetic energies, often followed by gamma photons of discrete energies. What does this observation demonstrate?",
        options: [
          "Alpha particles share their decay energy continuously with an emitted electron antineutrino.",
          "Nuclear binding energy per nucleon is identical for every isotope in the periodic table.",
          "Decay probability increases steadily with time once a nucleus enters an excited state.",
          "Atomic nuclei possess discrete, quantized energy levels analogous to atomic electron shells.",
        ],
        answerIndex: 3,
        hints: [
          "Compare discrete nuclear α and γ energies with discrete atomic optical line spectra.",
          "What must be true of the initial and final nuclear states if only certain energy differences ΔE occur?",
        ],
        explanation:
          "Sharp, discrete α and γ energies mean transitions occur only between fixed energy differences {{ΔE}}, providing direct experimental evidence for **discrete, quantized nuclear energy levels**.",
      },
      {
        id: "e2-nuclear-stars-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Apply elastic-collision kinetic energy transfer",
        question:
          "Why is water (H₂O) or graphite (¹²C) effective as a reactor moderator, whereas lead (²⁰⁸Pb) is ineffective?",
        options: [
          "Light nuclei have masses close to a neutron's mass, maximizing kinetic energy transfer per elastic collision.",
          "Light nuclei strongly absorb fast fission neutrons and then re-emit them later as slow thermal neutrons.",
          "Heavy lead nuclei undergo spontaneous fission whenever struck by fast neutrons emitted from uranium-235.",
          "Light nuclei exert a much stronger electrostatic repulsion on incoming neutrons, decelerating them quickly.",
        ],
        answerIndex: 0,
        hints: [
          "Think of a billiard ball colliding elastically with another identical ball versus bouncing off a bowling ball.",
          "Neutrons are electrically neutral, so electrostatic repulsion cannot act on them!",
        ],
        explanation:
          "In an elastic collision, the fraction of kinetic energy transferred is largest when the target nucleus has a mass comparable to the neutron's mass (like ¹H, ²H, or ¹²C). Off a heavy lead nucleus, a neutron rebounds with almost unchanged speed.",
      },
      {
        id: "e2-nuclear-stars-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "nuclear-fission",
        strategy: "Control rods absorb neutrons to regulate fission rate",
        question:
          "While a nuclear fission reactor operates at steady power, boron control rods are lowered slightly deeper into the core. What is the immediate effect?",
        options: [
          "Fast neutrons are slowed more effectively, increasing the fission rate and raising thermal power.",
          "More neutrons are absorbed, reducing the fission rate and lowering the reactor's thermal power.",
          "More U-235 nuclei split per second because boron reflects escaping neutrons back into the fuel.",
          "The half-life of U-235 increases, preventing further spontaneous radioactive decay in the fuel rods.",
        ],
        answerIndex: 1,
        hints: [
          "Boron and cadmium have very high neutron-absorption cross-sections.",
          "If fewer neutrons survive to strike other U-235 nuclei, what happens to the rate of fission?",
        ],
        explanation:
          "Control rods absorb neutrons. Lowering them deeper removes more neutrons from the chain reaction, causing the average number of secondary fissions per fission to dip below 1 so the fission rate and thermal power decrease.",
      },
      {
        id: "e2-nuclear-stars-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Convert electrical power to thermal power via P_th = P_elec / η",
        question:
          "A nuclear power plant generates {{600}} MW of **electrical** power at {{40}}% overall efficiency. Each ²³⁵U fission releases {{3.0 * 10^(-11)}} J. How many fissions occur every second?",
        options: [
          "{{8.0 * 10^18}} s⁻¹",
          "{{2.0 * 10^19}} s⁻¹",
          "{{5.0 * 10^19}} s⁻¹",
          "{{1.25 * 10^20}} s⁻¹",
        ],
        answerIndex: 2,
        hints: [
          "Thermal power from the reactor core must be *larger* than electrical output: {{P_th = P_elec / η}}.",
          "Divide {{P_th}} (in W = J s⁻¹) by {{3.0 * 10^(-11)}} J per fission.",
        ],
        explanation:
          "Thermal power required is {{P_th = 600 / 0.40 = 1500}} MW = {{1.5 * 10^9}} W. Fission rate = {{(1.5 * 10^9) / (3.0 * 10^(-11)) = 5.0 * 10^19}} s⁻¹. Multiplying by 0.40 gives {{8.0 * 10^18}} s⁻¹ (too small), and ignoring efficiency gives {{2.0 * 10^19}} s⁻¹.",
      },
      {
        id: "e2-nuclear-stars-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fusion-stars-hr",
        strategy: "Overcome electrostatic Coulomb barrier to reach strong-force range",
        question: "Why does stellar proton–proton fusion require core temperatures of at least ~{{10^7}} K?",
        options: [
          "Protons must break apart into free quarks before the strong nuclear force can bind them into helium.",
          "High temperatures strengthen the gravitational pull between individual protons inside the stellar core.",
          "Protons must exceed the speed of light so that mass–energy equivalence can convert mass into photons.",
          "Protons need high kinetic energy to overcome electrostatic Coulomb repulsion and reach strong-force range.",
        ],
        answerIndex: 3,
        hints: [
          "Both protons carry a positive charge +e, so they repel each other electrostatically.",
          "How close must two protons approach (~{{10^(-15)}} m) before the attractive strong nuclear force takes over?",
        ],
        explanation:
          "Two positively charged protons strongly repel via the Coulomb force. Extreme temperature (~{{10^7}} K) provides sufficient thermal kinetic energy (aided by quantum tunnelling) to bring protons within the ~{{10^(-15)}} m range of the attractive strong nuclear force.",
      },
      {
        id: "e2-nuclear-stars-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Apply Wien's displacement law λ_max T = 2.90 × 10⁻³ m K",
        question:
          "The blackbody spectrum of Star A peaks at {{λ_max = 290}} nm and that of Star B peaks at {{λ_max = 580}} nm. Using Wien's displacement law ({{λ_max T = 2.90 * 10^(-3)}} m K), what are their surface temperatures?",
        options: [
          "{{T_A = 10 000}} K (hotter) and {{T_B = 5 000}} K (cooler)",
          "{{T_A = 5 000}} K (cooler) and {{T_B = 10 000}} K (hotter)",
          "{{T_A = 1 000}} K (cooler) and {{T_B = 2 000}} K (hotter)",
          "{{T_A = 20 000}} K (hotter) and {{T_B = 10 000}} K (cooler)",
        ],
        answerIndex: 0,
        hints: [
          "Convert nanometres to metres: {{290 nm = 2.90 * 10^(-7)}} m.",
          "Shorter peak wavelength means a **higher** surface temperature: {{T = (2.90 * 10^(-3)) / λ_max}}.",
        ],
        explanation:
          "For Star A, {{T_A = (2.90 * 10^(-3)) / (2.90 * 10^(-7)) = 10 000}} K. Since Star B's peak wavelength is twice as long (580 nm), its surface temperature is half as large: {{T_B = 5 000}} K.",
      },
      {
        id: "e2-nuclear-stars-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "fusion-stars-hr",
        strategy: "Apply inverse-square brightness ratio b₁/b₂ = (L₁/L₂)/(d₁/d₂)²",
        question:
          "Star X has 9 times the luminosity of Star Y ({{L_X = 9 L_Y}}) and is 3 times further from Earth ({{d_X = 3 d_Y}}). How does Star X's apparent brightness {{b_X}} compare with {{b_Y}}?",
        options: [
          "{{b_X = 3 b_Y}} (Star X appears three times brighter)",
          "{{b_X = b_Y}} (both stars appear equally bright)",
          "{{b_X = (1/3) b_Y}} (Star X appears three times dimmer)",
          "{{b_X = 9 b_Y}} (Star X appears nine times brighter)",
        ],
        answerIndex: 1,
        hints: [
          "Apparent brightness follows {{b = L / (4 pi d^2)}}.",
          "Compare the factor of 9 in the numerator with {{3^2}} in the denominator.",
        ],
        explanation:
          "Using {{b_X / b_Y = (L_X / L_Y) / (d_X / d_Y)^2 = 9 / 3^2 = 9 / 9 = 1}}, the two stars have identical apparent brightness from Earth! Forgetting to square distance gives the incorrect factor of 3.",
      },
      {
        id: "e2-nuclear-stars-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "fusion-stars-hr",
        strategy: "Use L ∝ M^3.5 and lifetime τ ∝ M / L ∝ M^(−2.5)",
        question:
          "Main-sequence Star M has twice the mass of the Sun ({{M = 2 M_☉}}). Using the mass–luminosity relation {{L ∝ M^3.5}}, how do its luminosity and main-sequence lifetime compare with the Sun's?",
        options: [
          "Roughly 11 times more luminous, with a much longer main-sequence lifetime.",
          "Roughly 7 times more luminous, with twice the Sun's main-sequence lifetime.",
          "Roughly 11 times more luminous, with a much shorter main-sequence lifetime.",
          "Roughly 4 times more luminous, with the exact same main-sequence lifetime.",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate {{2^3.5 = 2^3 * sqrt(2) ≈ 8 * 1.414 ≈ 11.3}}.",
          "Although Star M has 2× as much fuel, it burns fuel ~11× faster — so does it last longer or shorter?",
        ],
        explanation:
          "Luminosity scales as {{2^3.5 ≈ 11.3 L_☉}}. Main-sequence lifetime scales as fuel/burn-rate {{∝ M / L ∝ 2 / 11.3 ≈ 0.18}} times the Sun's lifetime — massive stars burn fiercely and die young.",
      },
      {
        id: "e2-nuclear-stars-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "State",
        guideRef: "fusion-stars-hr",
        strategy: "Match remnant type to supporting degeneracy pressure",
        question:
          "Once nuclear fusion ceases in a Sun-like star, what prevents its remaining white dwarf core (mass {{< 1.4 M_☉}}) from collapsing further under gravity?",
        options: [
          "Outward radiation pressure produced by slow residual iron fusion in the core.",
          "Neutron degeneracy pressure produced after protons capture all core electrons.",
          "Thermal gas pressure maintained by continuous gravitational contraction heating.",
          "Electron degeneracy pressure arising from the Pauli exclusion principle.",
        ],
        answerIndex: 3,
        hints: [
          "Fusion has completely stopped in a white dwarf, so radiation pressure is gone.",
          "Which quantum degeneracy pressure operates below the 1.4 {{M_☉}} Chandrasekhar limit?",
        ],
        explanation:
          "Below the **Chandrasekhar limit (~1.4 {{M_☉}})**, **electron degeneracy pressure** (no two electrons can occupy the same quantum state) halts gravitational collapse in a white dwarf. Neutron degeneracy pressure supports neutron stars formed above this limit.",
      },
      {
        id: "e2-nuclear-stars-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "binding-energy-decay",
        strategy: "Match identical Z to chemical properties and different N to nuclear properties",
        question:
          "How do the chemical behaviour, nuclear mass, and nuclear stability of the carbon isotopes ¹²₆C and ¹⁴₆C compare?",
        options: [
          "Identical chemical behaviour, but different nuclear masses and different nuclear stabilities.",
          "Different chemical behaviour, identical nuclear masses, and identical nuclear stabilities.",
          "Identical chemical behaviour and identical nuclear masses, but different nuclear stabilities.",
          "Different chemical behaviour and different nuclear masses, but identical nuclear stabilities.",
        ],
        answerIndex: 0,
        hints: [
          "Chemical bonding depends on the number of orbiting electrons (equal to proton number Z in a neutral atom).",
        ],
        explanation:
          "Isotopes share the same proton number {{Z = 6}}, giving identical electron configurations and therefore **identical chemical behaviour**. However, ¹⁴₆C has two extra neutrons (N = 8 vs N = 6), giving it a greater nuclear mass and making it β⁻-unstable, whereas ¹²₆C is stable. Assuming extra neutrons alter chemical reactions confuses nuclear properties with valence electron behaviour.",
      },
      {
        id: "e2-nuclear-stars-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "decay-law-hl",
        strategy: "Apply the memoryless property of random exponential decay",
        question:
          "A single carbon-14 nucleus ({{T_½ = 5730}} yr) has already survived undecayed for {{11 460}} years (two half-lives). What is the probability that this specific nucleus will decay during the **next** {{5730}} years?",
        options: [
          "{{1/8}} (12.5%)",
          "{{3/4}} (75%)",
          "{{1/2}} (50%)",
          "{{7/8}} (87.5%)",
        ],
        answerIndex: 2,
        hints: [
          "Does a radioactive nucleus 'age' or keep track of how long it has already existed?",
          "For any surviving nucleus, what is the probability of decaying within one half-life starting from *now*?",
        ],
        explanation:
          "Because radioactive decay is random and governed by a constant decay probability per unit time ({{λ}}), it is completely **memoryless**: an undecayed nucleus has the exact same **{{1/2}} (50%)** chance of decaying over the next half-life regardless of its age. Answering 1/8 or 7/8 wrongly treats the nucleus as if its previous survival changes its future decay probability.",
      },
      {
        id: "e2-nuclear-stars-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Evaluate elastic KE transfer fraction 4mM / (m + M)²",
        question:
          "In a heavy-water (D₂O) reactor moderator, a fast neutron of mass {{1}} u makes a head-on elastic collision with a stationary deuterium nucleus (²₁H, mass {{2}} u). Using the elastic energy-transfer fraction {{4 m M / (m + M)^2}}, what percentage of the neutron's kinetic energy is transferred?",
        options: [
          "{{33}}%",
          "{{89}}%",
          "{{50}}%",
          "{{67}}%",
        ],
        answerIndex: 1,
        hints: [
          "Substitute {{m = 1}} u and {{M = 2}} u directly into {{4 m M / (m + M)^2}}.",
          "Evaluate {{(4 * 1 * 2) / (1 + 2)^2 = 8 / 9}} and convert to a percentage.",
        ],
        explanation:
          "Substituting {{m = 1}} and {{M = 2}} gives {{4(1)(2) / (1 + 2)^2 = 8 / 9 ≈ 0.889}}, or **89%** of the neutron's kinetic energy transferred in a single head-on collision! Selecting 50% wrongly takes the simple mass ratio {{m / M}} instead of applying elastic momentum and energy conservation.",
      },
      {
        id: "e2-nuclear-stars-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Compare N/Z ratio of heavy U-235 with stable medium-mass nuclides",
        question:
          "Why are nuclear fission fragments such as caesium-137 (¹³⁷₅₅Cs) and strontium-90 (⁹⁰₃₈Sr) in spent reactor fuel intensely **β⁻ radioactive**?",
        options: [
          "They contain far too many protons for their nucleon number and must convert protons into neutrons.",
          "They are heavier than lead-208, so Coulomb repulsion forces them to emit fast alpha clusters.",
          "They absorb orbital electrons from reactor cooling water, forcing immediate positron emission.",
          "They inherit the high neutron-to-proton ratio of uranium-235 and are too neutron-rich to be stable.",
        ],
        answerIndex: 3,
        hints: [
          "Check the neutron-to-proton ratio {{N / Z}} of ²³⁵₉₂U ({{143 / 92 ≈ 1.55}}) versus stable medium-mass nuclei (around 1.25–1.45).",
          "Which decay mode turns an excess neutron into a proton?",
        ],
        explanation:
          "Uranium-235 has a high neutron-to-proton ratio ({{N / Z ≈ 1.55}}). When it splits into medium-mass fragments where stable nuclei need a smaller {{N / Z}}, the daughters are **excessively neutron-rich** and decay via **β⁻ emission** (converting neutrons into protons) accompanied by γ-rays. Claiming they are proton-rich confuses β⁻ decay with β⁺ decay.",
      },
      {
        id: "e2-nuclear-stars-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fusion-stars-hr",
        strategy: "Use L = 4πR²σT⁴ with the inverted HR temperature axis",
        question:
          "On a standard Hertzsprung–Russell (HR) diagram (luminosity vertical, surface temperature increasing to the left), how do lines of **constant stellar radius** run, and in which direction does stellar radius increase?",
        options: [
          "Diagonally from top-left to bottom-right, with radius increasing toward the upper-right.",
          "Diagonally from bottom-left to top-right, with radius increasing toward the upper-left.",
          "Strictly horizontally across the diagram, with radius increasing directly upward with luminosity.",
          "Strictly vertically down the diagram, with radius increasing directly leftward with temperature.",
        ],
        answerIndex: 0,
        hints: [
          "From {{L = 4 pi R^2 σ T^4}}, keeping *R* constant means higher *T* requires higher *L*.",
          "Remember that higher *T* is to the **left** on an HR diagram, while huge red supergiants sit in the upper-right!",
        ],
        explanation:
          "For fixed radius *R*, {{L ∝ T^4}}, so higher temperature (moving **left**) corresponds to higher luminosity (moving **up**). Thus constant-radius lines slope diagonally from **top-left to bottom-right**, and stellar radius increases toward the **upper-right** (Red Giants and Supergiants). Picking bottom-left to top-right forgets that the HR temperature axis is reversed.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: Higher-Order Analysis, HL Exponential Proofs & Astrophysics
  // answerIndex spread: 0×4, 1×3, 2×4, 3×4
  // ===========================================================================
  {
    id: "e2-nuclear-stars-m3",
    title: "MCQ Set 3 · Synthesis & Higher-Order Thinking",
    level: "SL",
    questions: [
      {
        id: "e2-nuclear-stars-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Conserve A, Z and lepton number in β⁺ decay",
        question:
          "Fluorine-18 (¹⁸₉F), widely used in medical PET scans, decays by β⁺ emission. Which decay products are formed?",
        options: [
          "¹⁸₁₀Ne + e⁺ + ν_e",
          "¹⁸₈O + e⁺ + ν̄_e",
          "¹⁸₈O + e⁺ + ν_e",
          "¹⁴₇N + e⁺ + ν_e",
        ],
        answerIndex: 2,
        hints: [
          "In β⁺ decay, a proton converts into a neutron, so A stays constant while Z decreases by 1.",
          "The positron e⁺ is an antilepton (lepton number −1), so the neutral companion must be a **neutrino** (lepton number +1).",
        ],
        explanation:
          "In β⁺ decay, {{p -> n + e^+ +}} ν_e: nucleon number stays 18, proton number drops from 9 to 8 (oxygen-18), and an electron **neutrino** (ν_e) is emitted alongside the positron e⁺ to conserve lepton number.",
      },
      {
        id: "e2-nuclear-stars-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "binding-energy-decay",
        strategy: "Compare the steepness of the left vs right slope of the BE/A curve",
        question:
          "Why does nuclear fusion of light nuclei release far more energy per kilogram of fuel than nuclear fission of uranium-235?",
        options: [
          "Heavy uranium nuclei have negative binding energy per nucleon, whereas helium nuclei have positive binding energy.",
          "Nuclear fusion converts one hundred percent of the initial proton rest mass directly into gamma-ray photons.",
          "Fission fragments always lie to the left of iron-56, where binding energy per nucleon is significantly lower.",
          "The binding-energy-per-nucleon curve climbs much more steeply on the fusion side than it falls on the fission side.",
        ],
        answerIndex: 3,
        hints: [
          "Compare {{Δ(E_B / A)}} for fusing hydrogen into helium (~6.7 MeV/nucleon) versus fissioning U-235 (~0.85 MeV/nucleon).",
          "Both processes convert only a small fraction (<1%) of rest mass, NOT 100%.",
        ],
        explanation:
          "On the {{E_B / A}} vs A curve, the left slope from ¹H to ⁴He rises sharply (~7 MeV per nucleon!), whereas the right slope from ²³⁵U to A ≈ 120 rises gently (~0.85 MeV per nucleon). Thus fusion yields roughly 8× more energy per nucleon (and per kilogram) than fission.",
      },
      {
        id: "e2-nuclear-stars-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Subtract product rest mass from reactant rest mass, then multiply by 931.5 MeV",
        question:
          "In deuterium–tritium fusion (²₁H + ³₁H → ⁴₂He + ¹₀n), the total rest mass of reactants is {{5.03015}} u and the total rest mass of products is {{5.01127}} u. What energy is released per reaction?",
        options: [
          "{{17.6}} MeV",
          "{{8.80}} MeV",
          "{{35.2}} MeV",
          "{{0.0189}} MeV",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the mass decrease carefully without premature rounding: {{Δm = 5.03015 - 5.01127}} u.",
          "Convert {{Δm}} in u to MeV using {{1 u = 931.5}} MeV c⁻².",
        ],
        explanation:
          "The mass decrease is {{Δm = 5.03015 - 5.01127 = 0.01888}} u. Multiplying by {{931.5}} MeV u⁻¹ yields {{Q = 0.01888 * 931.5 = 17.6}} MeV. Leaving the answer as 0.0189 forgets the u-to-MeV conversion.",
      },
      {
        id: "e2-nuclear-stars-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Evaluate A = A₀ e^(−λt) directly",
        question:
          "A radioactive sample has decay constant {{λ = 0.050}} h⁻¹ and initial activity {{1000}} Bq. What is its activity after {{20}} hours?",
        options: [
          "{{500}} Bq",
          "{{368}} Bq",
          "{{250}} Bq",
          "{{632}} Bq",
        ],
        answerIndex: 1,
        hints: [
          "Compute the dimensionless exponent {{λ t = 0.050 * 20 = 1.00}}.",
          "Evaluate {{A = 1000 * e^(-1)}} (recall {{e^(-1) ≈ 0.368}}).",
        ],
        explanation:
          "Since {{λ t = 0.050 * 20 = 1.00}}, {{A = 1000 e^(-1) = 1000 * 0.3679 ≈ 368}} Bq. Note that 632 Bq equals {{1000(1 - e^(-1))}} — the *decrease* in activity rather than the remaining activity!",
      },
      {
        id: "e2-nuclear-stars-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "decay-law-hl",
        strategy: "Use A = (ln 2 / T_½) N to relate activity inversely to half-life",
        question:
          "Sample X has half-life *T* and sample Y has half-life {{4T}}. At a given instant, both samples contain the exact same number of undecayed nuclei *N*. What is the ratio of their activities {{A_X / A_Y}}?",
        options: [
          "{{1/4}}",
          "{{1}}",
          "{{4}}",
          "{{16}}",
        ],
        answerIndex: 2,
        hints: [
          "Express activity in terms of *N* and half-life: {{A = λ N = (ln(2) / T_½) N}}.",
          "For equal *N*, which isotope decays faster — the shorter half-life or the longer half-life?",
        ],
        explanation:
          "Because {{A = (ln(2) / T_½) N}}, activity is **inversely** proportional to half-life when *N* is the same. Since X has a 4× shorter half-life, its decay constant and activity are 4× greater: {{A_X / A_Y = 4}}.",
      },
      {
        id: "e2-nuclear-stars-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Suggest",
        guideRef: "decay-law-hl",
        strategy: "Use A = λN = (ln 2 / T_½)N when T_½ is too long to observe decay",
        question:
          "How can physicists accurately determine the half-life of uranium-238 ({{T_½ ≈ 4.5 * 10^9}} years) in a laboratory measurement lasting only a few hours?",
        options: [
          "Heat the uranium sample to extreme temperatures so its decay rate accelerates into a measurable range.",
          "Plot ln(A) against time over two hours and extrapolate the straight line until activity drops by half.",
          "Bombard the uranium sample with thermal neutrons and divide the induced fission rate by Avogadro's constant.",
          "Find the number of nuclei N from the sample mass and measure its activity A, then compute {{T_½ = N ln(2) / A}}.",
        ],
        answerIndex: 3,
        hints: [
          "Over two hours, the activity of ²³⁸U decreases by less than 1 part in {{10^13}}, so a {{ln(A)}} vs *t* slope is zero within noise.",
          "Can you determine {{λ}} from a single measurement of *A* if you know how many nuclei *N* are in a weighed pure sample?",
        ],
        explanation:
          "For ultra-long half-lives, activity stays essentially constant over human timescales. Weighing a pure sample yields {{N = (m / M) N_A}}, measuring its current activity gives {{λ = A / N}}, and thus {{T_½ = ln(2) / λ = N ln(2) / A}}.",
      },
      {
        id: "e2-nuclear-stars-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "decay-law-hl",
        strategy: "Take natural log of A / A₀ = 0.10 = e^(−λt)",
        question:
          "A radioisotope has half-life {{T_½}}. Which expression gives the time *t* required for its activity to drop to {{10}}% of its initial value?",
        options: [
          "{{T_½ * ln(10) / ln(2)}}",
          "{{T_½ * ln(2) / ln(10)}}",
          "{{10 * T_½ * ln(2)}}",
          "{{T_½ / ln(10)}}",
        ],
        answerIndex: 0,
        hints: [
          "Set {{A / A_0 = 0.10 = 1/10 = e^(-λ t)}} and take natural logarithms of both sides.",
          "Substitute {{λ = ln(2) / T_½}} and check that *t* must be slightly over {{3 T_½}} (since {{2^3 = 8}} and {{2^4 = 16}}).",
        ],
        explanation:
          "From {{1/10 = e^(-λ t)}}, {{λ t = ln(10)}}. Substituting {{λ = ln(2) / T_½}} yields {{t = T_½ * ln(10) / ln(2) ≈ 3.32 T_½}}, which sensibly sits between 3 half-lives (12.5%) and 4 half-lives (6.25%).",
      },
      {
        id: "e2-nuclear-stars-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Relate critical mass to surface-area-to-volume neutron escape",
        question: "Why does a sub-critical sphere of pure uranium-235 fail to sustain a fission chain reaction?",
        options: [
          "Its density is too low, so the strong nuclear force cannot bind neighbouring uranium atoms inside the fuel.",
          "Its surface-area-to-volume ratio is too large, so too many neutrons escape before striking another U-235 nucleus.",
          "Its temperature is too low, so fast neutrons lack the kinetic energy needed to overcome Coulomb repulsion.",
          "Its proton number is too small, so each fission event produces zero secondary neutrons to continue the chain.",
        ],
        answerIndex: 1,
        hints: [
          "Neutron production scales with volume ({{∝ r^3}}), while neutron leakage through the outside scales with surface area ({{∝ r^2}}).",
          "What happens to the surface-to-volume ratio ({{3 / r}}) when a sphere is too small?",
        ],
        explanation:
          "Below the **critical mass**, the sphere's surface-area-to-volume ratio is too large: on average, fewer than one neutron per fission strikes another ²³⁵U nucleus before escaping through the surface, so the chain reaction dies out.",
      },
      {
        id: "e2-nuclear-stars-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "nuclear-fission",
        strategy: "Track where energy appears immediately after fission",
        question:
          "Immediately after a uranium-235 nucleus undergoes fission inside a fuel rod, in what form does the largest fraction (~80%) of the released energy initially appear?",
        options: [
          "Electromagnetic energy of the prompt gamma-ray photons.",
          "Kinetic energy of the two or three emitted fast neutrons.",
          "Kinetic energy of the two heavy fission fragment nuclei.",
          "Rest-mass energy of the antineutrinos emitted during beta decay.",
        ],
        answerIndex: 2,
        hints: [
          "The two positively charged daughter fragments form right next to each other (~{{10^(-14)}} m apart) and fly apart violently under electrostatic repulsion.",
          "Their collisions with surrounding uranium atoms heat up the fuel rod.",
        ],
        explanation:
          "Roughly 80–85% of the ~200 MeV fission release appears immediately as **kinetic energy of the two heavy fission fragments** propelled apart by Coulomb repulsion. Their collisions rapidly convert this into thermal energy inside the fuel rod.",
      },
      {
        id: "e2-nuclear-stars-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "nuclear-fission",
        strategy: "Explain safety isolation between primary coolant and steam loop",
        question:
          "Why does a pressurized water reactor include a **heat exchanger** between the primary coolant loop and the secondary steam loop?",
        options: [
          "To slow fast neutrons down to thermal speeds before they enter the generator coils and demagnetize them.",
          "To enrich natural uranium from 0.7% to 4% U-235 using high-pressure steam distillation inside the core.",
          "To convert kinetic energy of escaping alpha particles directly into alternating electrical current without turbines.",
          "To transfer thermal energy to generate steam while keeping radioactive core coolant isolated from the turbine.",
        ],
        answerIndex: 3,
        hints: [
          "Primary coolant passes straight through the radioactive core and becomes neutron-activated.",
          "You do NOT want radioactive water leaking into the turbine hall or condenser cooling river.",
        ],
        explanation:
          "The heat exchanger transfers thermal energy across sealed metal tubing from the pressurized, potentially radioactive primary coolant to clean water in the secondary loop, generating non-radioactive steam to drive the turbines safely.",
      },
      {
        id: "e2-nuclear-stars-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fusion-stars-hr",
        strategy: "Link stellar core collapse directly to the Fe-56 peak on the BE/A curve",
        question:
          "Why does exothermic nuclear fusion abruptly stop once a massive red supergiant develops an iron-56 core?",
        options: [
          "Iron-56 sits at the binding-energy-per-nucleon peak, so fusing iron absorbs energy rather than releasing it.",
          "Iron-56 loses its magnetic field at core temperatures, so magnetic confinement can no longer trap the plasma.",
          "Iron-56 nuclei are too light to attract one another via gravity, causing the outer envelope to drift away gently.",
          "Iron-56 spontaneously fissions back into hydrogen nuclei, cooling the stellar core below fusion temperatures.",
        ],
        answerIndex: 0,
        hints: [
          "Recall where ⁵⁶Fe sits on the binding energy per nucleon curve.",
          "Does moving to nuclei heavier than ⁵⁶Fe increase or decrease binding energy per nucleon?",
        ],
        explanation:
          "Because ⁵⁶Fe lies at the peak of the binding-energy-per-nucleon curve, fusing iron into heavier elements *decreases* binding energy per nucleon and is **endothermic** (absorbs energy). Outward radiation pressure vanishes and the core collapses catastrophically into a Type II supernova.",
      },
      {
        id: "e2-nuclear-stars-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fusion-stars-hr",
        strategy: "Connect distance > 100 pc to tiny parallax angle < 0.01 arcsec",
        question:
          "Why is ground-based stellar parallax generally limited to measuring distances of stars closer than about {{100}} pc?",
        options: [
          "Beyond 100 pc, starlight slows down below c because interstellar dust raises the refractive index of space.",
          "Beyond 100 pc, the parallax angle drops below 0.01 arcsec and is obscured by atmospheric blurring.",
          "Beyond 100 pc, stars stop obeying the inverse-square law for brightness because of gravitational lensing.",
          "Beyond 100 pc, Earth's orbital diameter shrinks to zero relative to the Sun's motion in the galaxy.",
        ],
        answerIndex: 1,
        hints: [
          "At {{d = 100}} pc, what is the parallax angle {{p = 1 / d}} in arcseconds?",
          "Why do space telescopes like Gaia extend parallax measurements far beyond ground-based limits?",
        ],
        explanation:
          "At 100 pc, {{p = 1 / 100 = 0.01}} arcsec. Earth's turbulent atmosphere blurs each star's image by roughly 1 arcsec. Averaging many measurements reduces the effect, but shifts smaller than about 0.01 arcsec still cannot be measured reliably from the ground. Space observatories such as ESA's Gaia (retired in 2025) work above the atmosphere and can measure much smaller parallaxes, so they reach much further.",
      },
      {
        id: "e2-nuclear-stars-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "With equal L, R ∝ 1/T²",
        question:
          "On an HR diagram, Star A has luminosity {{10^4 L_☉}} and surface temperature {{3000}} K, while Star B has the same luminosity {{10^4 L_☉}} and surface temperature {{12 000}} K. What is the ratio of their radii {{R_A / R_B}}?",
        options: [
          "{{4}}",
          "{{8}}",
          "{{16}}",
          "{{64}}",
        ],
        answerIndex: 2,
        hints: [
          "Since {{L_A = L_B}}, Stefan–Boltzmann gives {{R_A^2 T_A^4 = R_B^2 T_B^4}}.",
          "Take the square root of both sides: {{R_A / R_B = (T_B / T_A)^2}}.",
        ],
        explanation:
          "With identical luminosity, {{(R_A / R_B)^2 = (T_B / T_A)^4 => R_A / R_B = (T_B / T_A)^2 = (12000 / 3000)^2 = 4^2 = 16}}. The cooler star needs 16× the radius (256× the surface area) to match the hotter star's power output.",
      },
      {
        id: "e2-nuclear-stars-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "fusion-stars-hr",
        strategy: "Match evolutionary track to low/medium-mass star (M < 8 M_☉)",
        question: "Which sequence correctly describes the future evolution of the Sun after core hydrogen is exhausted?",
        options: [
          "Main Sequence → Red Supergiant → Type II Supernova → Neutron Star",
          "Main Sequence → White Dwarf → Red Giant → Black Hole",
          "Main Sequence → Blue Supergiant → Planetary Nebula → Neutron Star",
          "Main Sequence → Red Giant → Planetary Nebula → White Dwarf",
        ],
        answerIndex: 3,
        hints: [
          "The Sun has mass {{1 M_☉}} (well below the ~8 {{M_☉}} supernova threshold).",
          "After expanding into a Red Giant and shedding its outer layers, what compact remnant remains?",
        ],
        explanation:
          "Low- and medium-mass stars like the Sun evolve from the **Main Sequence** into a **Red Giant**, expel their outer envelope as a **Planetary Nebula**, and leave behind a cooling carbon–oxygen **White Dwarf**.",
      },
      {
        id: "e2-nuclear-stars-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Combine parallax d = 1/p with b = L/(4πd²)",
        question:
          "Stars X and Y have the exact same apparent brightness *b* as seen from Earth. Star X has parallax angle {{p_X = 0.020}} arcsec and Star Y has parallax angle {{p_Y = 0.080}} arcsec. What is the luminosity ratio {{L_X / L_Y}}?",
        options: [
          "{{16}}",
          "{{4}}",
          "{{1/4}}",
          "{{1/16}}",
        ],
        answerIndex: 0,
        hints: [
          "Find the distance ratio from {{d = 1 / p}}: Star X has a 4× smaller parallax angle, so it is 4× *further* away.",
          "If {{b_X = b_Y}}, then {{L_X / d_X^2 = L_Y / d_Y^2}}, so {{L_X / L_Y = (d_X / d_Y)^2}}.",
        ],
        explanation:
          "Distance {{d_X = 1 / 0.020 = 50}} pc and {{d_Y = 1 / 0.080 = 12.5}} pc, so {{d_X / d_Y = 4}}. Since both have the same apparent brightness {{b = L / (4 pi d^2)}}, Star X must be {{4^2 = 16}} times more luminous than Star Y.",
      },
      {
        id: "e2-nuclear-stars-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Cancel orbital electron masses by pairing neutral atomic masses with Z m_H",
        question:
          "A student calculates the mass defect of oxygen-16 (¹⁶₈O) using the **neutral atomic mass** {{m_atom}}(¹⁶O) from a data table rather than the bare nuclear mass. Which expression makes the 8 orbital electron masses cancel automatically (where {{m_H}} is the neutral ¹₁H atomic mass)?",
        options: [
          "{{8 m_p + 8 m_n - m_atom}}(¹⁶O)",
          "{{8 m_H + 8 m_n - m_atom}}(¹⁶O)",
          "{{8 m_H + 8 m_n + 8 m_e - m_atom}}(¹⁶O)",
          "{{16 m_H - m_atom}}(¹⁶O)",
        ],
        answerIndex: 1,
        hints: [
          "Neutral ¹⁶₈O contains 8 protons, 8 neutrons, AND 8 orbital electrons.",
          "Each neutral hydrogen-1 atom (¹₁H) contains 1 proton and 1 electron, so 8 of them supply the exact 8 electrons needed to cancel.",
        ],
        explanation:
          "Writing {{Δm = Z m_H + (A - Z) m_n - m_atom}} gives {{8 m_H + 8 m_n - m_atom}}(¹⁶O): the 8 electrons inside {{8 m_H}} cancel the 8 electrons inside {{m_atom}}(¹⁶O) automatically! Using {{8 m_p + 8 m_n - m_atom}} leaves 8 uncancelled electron masses, introducing a huge error of ~4 MeV.",
      },
      {
        id: "e2-nuclear-stars-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Account for base-10 logarithm factor ln(10) in log₁₀(A) = log₁₀(A₀) − (λ / ln 10)t",
        question:
          "Instead of plotting natural logarithms, a student plots **base-10 logarithms** {{log_10(A)}} against time *t* (in seconds) for a decaying sample and obtains a straight line with gradient {{ -0.020}} s⁻¹. What is the decay constant {{λ}}?",
        options: [
          "{{0.00869}} s⁻¹",
          "{{0.0139}} s⁻¹",
          "{{0.0200}} s⁻¹",
          "{{0.0461}} s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "Convert {{ln A = ln A_0 - λ t}} to base-10 log using {{log_10 A = ln A / ln(10)}}.",
          "Equate the measured gradient {{-0.020}} to {{-λ / ln(10)}} and solve for {{λ}} ({{ln(10) ≈ 2.303}}).",
        ],
        explanation:
          "Since {{log_10 A = log_10 A_0 - (λ / ln(10)) t}}, the gradient equals {{-λ / ln(10)}}. Therefore {{λ = 0.020 * ln(10) = 0.020 * 2.3026 = 0.0461}} s⁻¹. Reporting 0.0200 s⁻¹ is the classic trap of treating a base-10 log plot as if it were a natural log plot.",
      },
      {
        id: "e2-nuclear-stars-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Equate thermal energy from 1.0 g of U-235 to mass of coal × coal specific energy",
        question:
          "The specific energy (energy released per kilogram) of uranium-235 undergoing fission is ~{{8.0 * 10^13}} J kg⁻¹, whereas that of coal being burned is ~{{3.0 * 10^7}} J kg⁻¹. Approximately what mass of coal must be burned to release the same thermal energy as {{1.0}} g of fissioned ²³⁵U?",
        options: [
          "{{2.7 * 10^3}} kg",
          "{{2.7 * 10^6}} kg",
          "{{2.7 * 10^2}} kg",
          "{{3.8 * 10^(-4)}} kg",
        ],
        answerIndex: 0,
        hints: [
          "First convert {{1.0}} g to kilograms: {{m_U = 1.0 * 10^(-3)}} kg, and find the energy released.",
          "Divide that energy (in J) by {{3.0 * 10^7}} J kg⁻¹ to find the equivalent mass of coal.",
        ],
        explanation:
          "Fissioning {{1.0 * 10^(-3)}} kg of ²³⁵U releases {{E = (1.0 * 10^(-3))(8.0 * 10^13) = 8.0 * 10^10}} J. Matching this with coal requires {{m_coal = (8.0 * 10^10) / (3.0 * 10^7) ≈ 2.7 * 10^3}} kg (about 2.7 tonnes of coal!). Getting {{2.7 * 10^6}} kg forgets to convert grams to kilograms.",
      },
      {
        id: "e2-nuclear-stars-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "fusion-stars-hr",
        strategy: "Compare collapsing core mass with the Oppenheimer–Volkoff limit (~2–3 M_☉)",
        question:
          "Following a Type II supernova of a very massive star, the collapsing core has a remnant mass of {{4.5 M_☉}}, exceeding the Oppenheimer–Volkoff limit (~{{2–3 M_☉}}). What final stellar remnant forms, and why?",
        options: [
          "A white dwarf, because electron degeneracy pressure strengthens rapidly above {{3 M_☉}}.",
          "A neutron star, because neutron degeneracy pressure supports any core mass above {{1.4 M_☉}}.",
          "A black hole, because neither electron nor neutron degeneracy pressure can halt gravitational collapse.",
          "A red giant, because iron fusion resumes once core gravity compresses the core past {{3 M_☉}}.",
        ],
        answerIndex: 2,
        hints: [
          "Electron degeneracy fails above the Chandrasekhar limit (~1.4 {{M_☉}}), and neutron degeneracy fails above the Oppenheimer–Volkoff limit (~2–3 {{M_☉}}).",
          "Once no known outward quantum pressure can resist gravity, what happens to the core?",
        ],
        explanation:
          "Above the **Oppenheimer–Volkoff limit (~2–3 {{M_☉}})**, even **neutron degeneracy pressure** is overwhelmed by gravity, so the core collapses completely into a **black hole**. Selecting a neutron star overlooks that neutron degeneracy has an upper mass limit, just as electron degeneracy does.",
      },
      {
        id: "e2-nuclear-stars-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Combine Wien's law T ∝ 1/λ_max with Stefan–Boltzmann L ∝ T⁴ for equal radii",
        question:
          "Two stars P and Q have the exact same radius ({{R_P = R_Q}}). Star P's blackbody spectrum peaks at {{λ_P = 300}} nm, while Star Q's spectrum peaks at {{λ_Q = 600}} nm. What is the luminosity ratio {{L_P / L_Q}}?",
        options: [
          "{{2}}",
          "{{16}}",
          "{{4}}",
          "{{1/16}}",
        ],
        answerIndex: 1,
        hints: [
          "Use Wien's displacement law ({{λ_max T =}} constant) to find the temperature ratio {{T_P / T_Q}}.",
          "With equal radii, Stefan–Boltzmann gives {{L_P / L_Q = (T_P / T_Q)^4}}.",
        ],
        explanation:
          "By Wien's law, {{T_P / T_Q = λ_Q / λ_P = 600 / 300 = 2}} (shorter peak wavelength means twice as hot). Since {{R_P = R_Q}}, {{L_P / L_Q = (T_P / T_Q)^4 = 2^4 = 16}}. Choosing 1/16 reverses Wien's inverse relationship, while choosing 2 or 4 forgets the fourth power in Stefan–Boltzmann's law.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: Binding Energy, Decay Modes, Reactors & Stellar Laws
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "e2-nuclear-stars-m4",
    title: "MCQ Set 4 · Binding Energy, Decay & Reactors",
    level: "SL",
    questions: [
      {
        id: "e2-nuclear-stars-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Gamma emission leaves both A and Z unchanged; N = A − Z",
        question:
          "An excited cobalt-60 nucleus (⁶⁰₂₇Co*) drops to its ground state by emitting a single γ-ray photon. What are the proton number *Z* and neutron number *N* of the resulting nucleus?",
        options: [
          "{{Z = 28}} and {{N = 32}}",
          "{{Z = 25}} and {{N = 31}}",
          "{{Z = 27}} and {{N = 33}}",
          "{{Z = 27}} and {{N = 60}}",
        ],
        answerIndex: 2,
        hints: [
          "A γ-ray photon carries energy away from an excited nucleus, with zero charge and zero nucleon number.",
        ],
        explanation:
          "Gamma decay changes neither proton number nor nucleon number, so {{Z = 27}} and {{A = 60}}, giving {{N = A - Z = 60 - 27 = 33}} neutrons. Selecting {{Z = 27}} and {{N = 60}} mistakes the nucleon number *A* for the neutron number *N*, while {{Z = 28, N = 32}} describes β⁻ decay instead.",
      },
      {
        id: "e2-nuclear-stars-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "binding-energy-decay",
        strategy: "Connect α-cluster emission to the sharp local ⁴He peak on the BE/A curve",
        question:
          "Why do very heavy unstable nuclei emit tightly bound helium-4 nuclei (α-particles) rather than ejecting individual free protons or neutrons?",
        options: [
          "Helium-4 sits at a sharp local peak (~7.1 MeV/nucleon) on the binding-energy curve, making cluster emission energetically favourable.",
          "Helium-4 has the highest binding energy per nucleon of all nuclides in the periodic table, exceeding even iron-56.",
          "Helium-4 is electrically neutral, allowing it to pass straight through the electrostatic barrier without repulsion.",
          "Helium-4 has zero mass defect, so forming it inside a heavy parent nucleus requires no mass–energy conversion.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the very left side of the binding energy per nucleon curve around {{A = 4}}.",
          "Remember that ⁵⁶Fe (~8.8 MeV/nucleon) sits higher than ⁴He (~7.1 MeV/nucleon).",
        ],
        explanation:
          "Helium-4 lies at a sharp local peak (~7.1 MeV per nucleon) on the {{E_B / A}} curve, so assembling two protons and two neutrons into an α-cluster releases enough binding energy to make α-emission energetically possible. Claiming ⁴He has the highest {{E_B / A}} of all nuclides confuses its sharp local peak with the global peak at ⁵⁶Fe/⁶²Ni.",
      },
      {
        id: "e2-nuclear-stars-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Use Δm = Z m_p + (A − Z) m_n − m_nucleus without premature rounding",
        question:
          "A lithium-7 nucleus (⁷₃Li) has a nuclear mass of {{7.01436}} u. Using {{m_p = 1.00728}} u and {{m_n = 1.00867}} u, what is its mass defect {{Δm}}?",
        options: [
          "{{0.03660}} u",
          "{{0.04077}} u",
          "{{0.04633}} u",
          "{{0.04216}} u",
        ],
        answerIndex: 3,
        hints: [
          "Count carefully: ⁷₃Li has {{Z = 3}} protons and {{N = 7 - 3 = 4}} neutrons.",
          "Keep all five decimal places when computing {{3 m_p + 4 m_n - 7.01436}}.",
        ],
        explanation:
          "Total constituent mass is {{3(1.00728) + 4(1.00867) = 3.02184 + 4.03468 = 7.05652}} u. Subtracting the nuclear mass gives {{Δm = 7.05652 - 7.01436 = 0.04216}} u. Getting 0.04077 u comes from swapping the proton and neutron counts (using 4 protons and 3 neutrons).",
      },
      {
        id: "e2-nuclear-stars-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Convert e⁺ + e⁻ → 2γ rest mass into two equal photon energies",
        question:
          "A positron (e⁺) produced in β⁺ decay slows to rest and annihilates with an orbital electron (e⁻) to produce two identical γ-ray photons. Each particle has rest mass {{0.000549}} u (with {{1 u = 931.5}} MeV c⁻²). What is the energy of **each** emitted photon?",
        options: [
          "{{0.256}} MeV",
          "{{0.511}} MeV",
          "{{1.02}} MeV",
          "{{931.5}} MeV",
        ],
        answerIndex: 1,
        hints: [
          "Both the positron and the electron convert their full rest mass into energy, producing **two** equal-energy photons.",
          "Because 2 particles produce 2 identical photons, each photon carries the rest energy of 1 electron: {{0.000549 * 931.5}} MeV.",
        ],
        explanation:
          "Total rest energy converted is {{2 * 0.000549 * 931.5 = 1.023}} MeV, shared equally between two photons to conserve momentum, giving **{{0.511}} MeV per photon**. Choosing 1.02 MeV forgets to divide the total annihilation energy between the two emitted γ-photons.",
      },
      {
        id: "e2-nuclear-stars-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Subtract background, double for elapsed half-lives backwards, then add background back",
        question:
          "A GM tube records {{45}} counts s⁻¹ near a source of half-life {{5.0}} minutes, while the constant background count rate is {{15}} counts s⁻¹. What total count rate did the GM tube record {{15}} minutes **earlier**?",
        options: [
          "{{255}} counts s⁻¹",
          "{{240}} counts s⁻¹",
          "{{360}} counts s⁻¹",
          "{{105}} counts s⁻¹",
        ],
        answerIndex: 0,
        hints: [
          "Subtract the {{15}} counts s⁻¹ background first to find the present source rate ({{30}} counts s⁻¹).",
          "Going back {{15}} minutes means going back {{3}} half-lives (multiply by {{2^3 = 8}}), then add background back.",
        ],
        explanation:
          "Current corrected source rate = {{45 - 15 = 30}} counts s⁻¹. Three half-lives earlier ({{15 / 5.0 = 3}}), the source rate was {{30 * 2^3 = 240}} counts s⁻¹. Adding the 15 counts s⁻¹ background back gives **{{255}} counts s⁻¹**. Answering 240 forgets to re-add background, while 360 multiplies the raw 45 by 8 without removing background first.",
      },
      {
        id: "e2-nuclear-stars-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Use 1 Bq = 1 decay s⁻¹ and ΔN = A Δt for Δt ≪ T_½",
        question:
          "A long-lived radioactive source has an activity of {{2.4}} kBq. How many nuclei decay during a {{5.0}} s counting interval?",
        options: [
          "{{12}}",
          "{{480}}",
          "{{2.4 * 10^3}}",
          "{{1.2 * 10^4}}",
        ],
        answerIndex: 3,
        hints: [
          "Convert kilobecquerels to becquerels ({{1 kBq = 1000}} decays s⁻¹) and multiply by {{5.0}} s.",
        ],
        explanation:
          "Since {{1}} Bq = {{1}} decay s⁻¹, {{2.4}} kBq = {{2400}} decays s⁻¹. Over {{5.0}} s, {{2400 * 5.0 = 1.2 * 10^4}} nuclei decay. Getting 480 divides by 5.0 s instead of multiplying, while 12 ignores the kilo- prefix.",
      },
      {
        id: "e2-nuclear-stars-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Use N_decayed = N₀(1 − e^(−λt)) rather than N₀ e^(−λt)",
        question:
          "A pure sample initially contains {{N_0 = 2.00 * 10^12}} radioactive nuclei with decay constant {{λ = 0.100}} h⁻¹. How many nuclei have **decayed** after {{10.0}} hours?",
        options: [
          "{{7.36 * 10^11}}",
          "{{1.00 * 10^12}}",
          "{{1.26 * 10^12}}",
          "{{1.80 * 10^12}}",
        ],
        answerIndex: 2,
        hints: [
          "First find the exponent {{λ t = 0.100 * 10.0 = 1.00}} and the remaining fraction {{e^(-1) ≈ 0.368}}.",
          "The question asks for nuclei that have **decayed**, so use {{N_0 (1 - e^(-λ t))}}.",
        ],
        explanation:
          "With {{λ t = 1.00}}, the remaining number is {{N = (2.00 * 10^12) e^(-1) = 7.36 * 10^11}}. The number that have **decayed** is {{N_0 - N = 2.00 * 10^12 - 7.36 * 10^11 = 1.26 * 10^12}}. Selecting {{7.36 * 10^11}} falls for the classic trap of reporting undecayed nuclei instead of decayed nuclei.",
      },
      {
        id: "e2-nuclear-stars-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "decay-law-hl",
        strategy: "Compare slopes (−λ) and y-intercepts (ln A₀) on a ln A vs t graph",
        question:
          "Graphs of {{ln(A)}} against time *t* are plotted on the same axes for two pure isotopes P and Q. Line P has a **steeper negative slope** than line Q, while line Q has a **higher y-intercept** than line P. Which comparison is correct?",
        options: [
          "Isotope P has the larger decay constant {{λ}} and the greater initial activity {{A_0}}.",
          "Isotope P has the larger decay constant {{λ}} (shorter half-life), while Q has the greater initial activity {{A_0}}.",
          "Isotope P has the longer half-life {{T_½}}, while Q has the larger decay constant {{λ}}.",
          "Isotope Q has both the larger decay constant {{λ}} and the greater initial activity {{A_0}}.",
        ],
        answerIndex: 1,
        hints: [
          "Recall {{ln A = ln A_0 - λ t}}: which graph feature equals {{ln A_0}} and which equals {{-λ}}?",
          "Does a larger {{λ}} correspond to a shorter or longer half-life ({{T_½ = ln(2) / λ}})?",
        ],
        explanation:
          "Because the gradient of {{ln(A)}} vs *t* is {{-λ}}, a steeper negative slope means a **larger {{λ}}** and thus a **shorter half-life** for P. Because the y-intercept is {{ln(A_0)}}, Q's higher intercept means Q has the **greater initial activity {{A_0}}**. Confusing slope with half-life wrongly assigns the longer half-life to the steeper line.",
      },
      {
        id: "e2-nuclear-stars-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Apply momentum conservation (p_α = p_daughter) and E_k = p²/(2m) to two-body α decay",
        question:
          "A stationary radium-226 nucleus decays by α emission into radon-222 (²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He). How is the released kinetic energy shared between the α-particle and the radon daughter nucleus?",
        options: [
          "Both products carry identical kinetic energies because linear momentum is strictly conserved.",
          "The heavy radon nucleus takes almost all the kinetic energy because its mass is much larger.",
          "The kinetic energy is shared randomly over a continuous spectrum from zero up to {{E_max}}.",
          "Both emerge with discrete fixed kinetic energies, with the lighter α-particle taking nearly all of it.",
        ],
        answerIndex: 3,
        hints: [
          "Since the parent starts at rest, the two fragments fly apart with equal and opposite momenta: {{p_α = p_Rn}}.",
          "Express kinetic energy in terms of momentum: {{E_k = p^2 / (2m)}}. Which mass gets the larger share?",
        ],
        explanation:
          "In a two-body decay from rest, conservation of momentum and energy fixes both kinetic energies to sharp discrete values. Since {{p_α = p_Rn}} and {{E_k = p^2 / (2m)}}, the much lighter α-particle ({{A = 4}}) takes ~98% of the energy while the heavy daughter ({{A = 222}}) recoils gently. Claiming equal kinetic energies confuses equal momentum with equal energy.",
      },
      {
        id: "e2-nuclear-stars-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Convert sample mass to N = (m/M)N_A then compute A = λN",
        question:
          "A pure {{1.00}} mg ({{1.00 * 10^(-3)}} g) sample of polonium-210 (molar mass {{M = 210}} g mol⁻¹, {{N_A = 6.02 * 10^23}} mol⁻¹) has decay constant {{λ = 5.80 * 10^(-8)}} s⁻¹. What is the activity of the sample in Bq?",
        options: [
          "{{1.66 * 10^11}} Bq",
          "{{1.66 * 10^14}} Bq",
          "{{3.49 * 10^13}} Bq",
          "{{2.87 * 10^18}} Bq",
        ],
        answerIndex: 0,
        hints: [
          "First find the number of undecayed nuclei: {{N = (m / M) N_A = ((1.00 * 10^(-3)) / 210) * 6.02 * 10^23}}.",
          "Then multiply *N* by {{λ}} (already in s⁻¹) to obtain activity *A* in Bq.",
        ],
        explanation:
          "Number of nuclei {{N = ((1.00 * 10^(-3)) / 210)(6.02 * 10^23) = 2.87 * 10^18}}. Thus {{A = λ N = (5.80 * 10^(-8))(2.87 * 10^18) = 1.66 * 10^11}} Bq. Obtaining {{1.66 * 10^14}} Bq uses 1.00 g instead of 1.00 mg, while {{3.49 * 10^13}} Bq forgets to divide by the molar mass 210 g mol⁻¹.",
      },
      {
        id: "e2-nuclear-stars-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "nuclear-fission",
        strategy: "Trace the Sankey energy transformation chain through a fission station",
        question:
          "Which sequence accurately traces the main energy transformations in a pressurized thermal nuclear power station?",
        options: [
          "Nuclear potential energy → electrical energy in fuel rods → thermal energy of steam → mechanical energy.",
          "Chemical potential energy → kinetic energy of moderator → thermal energy of coolant → electrical energy.",
          "Nuclear potential energy → kinetic energy of fission fragments → thermal energy of core/coolant → kinetic energy of steam and turbine → electrical energy.",
          "Nuclear potential energy → kinetic energy of control rods → gravitational potential energy → electrical energy.",
        ],
        answerIndex: 2,
        hints: [
          "Start with fission fragments heating the fuel and coolant, then follow the steam loop through the turbine to the AC generator.",
        ],
        explanation:
          "A fission station converts nuclear potential energy into the **kinetic energy of fission fragments**, which heats the fuel and coolant (**thermal energy**), boils secondary water to drive a turbine (**kinetic energy**), and turns an AC generator (**electrical energy**). Claiming electricity is produced directly inside fuel rods skips the entire thermodynamic steam cycle.",
      },
      {
        id: "e2-nuclear-stars-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Link slower neutron speed to longer de Broglie wavelength and higher capture probability",
        question:
          "Why does a slow **thermal neutron** (~{{0.025}} eV) induce fission in ²³⁵U far more readily than a fast fission neutron (~{{2}} MeV)?",
        options: [
          "Fast neutrons experience stronger electrostatic repulsion from the 92 protons inside ²³⁵U.",
          "A slower neutron has a longer de Broglie wavelength and spends more time near ²³⁵U, raising capture probability.",
          "Thermal neutrons carry greater kinetic energy than fast neutrons, allowing them to shatter ²³⁵U on impact.",
          "Fast neutrons decay into protons before they can cross the moderator space between adjacent fuel rods.",
        ],
        answerIndex: 1,
        hints: [
          "Neutrons carry zero electric charge, so electrostatic repulsion cannot act on them!",
          "Think about how lower speed affects both interaction time near a nucleus and de Broglie wavelength ({{λ = h / p}}).",
        ],
        explanation:
          "A slow thermal neutron has a much longer de Broglie wavelength and spends more time in the vicinity of a ²³⁵U nucleus, giving a dramatically higher nuclear capture cross-section (forming excited even-even ²³⁶U* that fissions readily). Blaming electrostatic repulsion forgets that neutrons are electrically neutral.",
      },
      {
        id: "e2-nuclear-stars-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Compute Q = ΣE_(B,products) − ΣE_(B,reactants) remembering free neutrons have 0 BE",
        question:
          "In the fission ²³⁵₉₂U + ¹₀n → ¹⁴⁴₅₆Ba + ⁹⁰₃₆Kr + 2 ¹₀n, the binding energies per nucleon are {{7.59}} MeV for ²³⁵U, {{8.30}} MeV for ¹⁴⁴Ba, and {{8.55}} MeV for ⁹⁰Kr. How much energy is released per fission?",
        options: [
          "{{181}} MeV",
          "{{173}} MeV",
          "{{196}} MeV",
          "{{9.26}} MeV",
        ],
        answerIndex: 0,
        hints: [
          "Free neutrons have zero binding energy, so compute {{E_in = 235 * 7.59}} MeV and {{E_out = 144 * 8.30 + 90 * 8.55}} MeV.",
          "Energy released is {{Q = E_out - E_in}}.",
        ],
        explanation:
          "Reactant binding energy is {{235 * 7.59 = 1783.65}} MeV; product binding energy is {{144 * 8.30 + 90 * 8.55 = 1195.20 + 769.50 = 1964.70}} MeV. Thus {{Q = 1964.70 - 1783.65 = 181.05 ≈ 181}} MeV. Getting 173 MeV wrongly multiplies 7.59 MeV by 236 instead of 235 (a free incident neutron contributes zero binding energy).",
      },
      {
        id: "e2-nuclear-stars-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "nuclear-fission",
        strategy: "Match thick steel pressure vessel and concrete shield to penetrating radiation",
        question:
          "What primary radiation hazards are the thick steel pressure vessel and reinforced concrete biological shield around a nuclear reactor core designed to absorb?",
        options: [
          "Alpha particles and low-energy beta electrons that would otherwise penetrate several metres of steel.",
          "Thermal radiation from the secondary steam condenser that would otherwise overheat nearby rivers.",
          "Escaping uranium-235 atoms diffusing radially outward through solid metallic fuel cladding.",
          "Highly penetrating gamma-ray photons and stray neutrons escaping from the fissioning core.",
        ],
        answerIndex: 3,
        hints: [
          "Alpha and beta particles are already stopped inside the fuel cladding and reactor coolant water.",
          "Which two emissions from a fissioning core require metres of dense steel and concrete to attenuate?",
        ],
        explanation:
          "Thick steel vessels and reinforced concrete shielding are required to absorb **penetrating γ-rays and stray neutrons** escaping the core. Alpha particles (stopped by paper) and β-particles (stopped by mm of metal) never leave the fuel cladding and coolant.",
      },
      {
        id: "e2-nuclear-stars-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "nuclear-fission",
        strategy: "Track A and Z through neutron capture followed by two β⁻ decays",
        question:
          "Inside uranium reactor fuel, non-fissile ²³⁸₉₂U can capture a neutron to form ²³⁹₉₂U, which subsequently undergoes **two successive β⁻ decays**. Which long-lived transuranic isotope is formed?",
        options: [
          "²³⁹₉₀Th",
          "²³⁹₉₄Pu",
          "²³⁵₉₂U",
          "²³⁹₉₃Np",
        ],
        answerIndex: 1,
        hints: [
          "Each β⁻ decay leaves nucleon number *A* unchanged while increasing proton number *Z* by +1.",
          "Start from {{A = 239, Z = 92}} and apply two β⁻ steps.",
        ],
        explanation:
          "Neutron capture raises *A* from 238 to 239 while keeping {{Z = 92}}. Two β⁻ decays leave {{A = 239}} unchanged and raise *Z* by +2 from 92 to 94, producing fissile **plutonium-239 (²³⁹₉₄Pu)** (a key proliferation and long-lived waste concern). Selecting ²³⁹₉₃Np stops after only one β⁻ decay, while ²³⁹₉₀Th subtracts 2 from *Z* instead of adding 2.",
      },
      {
        id: "e2-nuclear-stars-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fusion-stars-hr",
        strategy: "Apply charge and lepton-number conservation to the overall solar p–p chain",
        question:
          "The overall proton–proton fusion chain in the Sun's core is written as: 4 ¹₁H → ⁴₂He + 2 e⁺ + 2 X + γ. What particle is X, and which conservation law requires its emission?",
        options: [
          "Electron antineutrino (ν̄_e), conserving electric charge.",
          "Free neutron (¹₀n), conserving nucleon number *A*.",
          "Electron neutrino (ν_e), conserving electron lepton number.",
          "Atomic electron (e⁻), conserving mass–energy.",
        ],
        answerIndex: 2,
        hints: [
          "Check nucleon number *A* and charge *Z* first: both already balance with 4 protons → ⁴₂He + 2 e⁺!",
          "Each positron (e⁺) is an antilepton with lepton number −1, so two positrons give total lepton number −2.",
        ],
        explanation:
          "Because two protons convert into two neutrons via {{p -> n + e^+ +}} ν_e, two **electron neutrinos (ν_e)** (each with lepton number +1) must be emitted alongside the two positrons (lepton number −1 each) to conserve **lepton number**. Choosing electron antineutrinos (ν̄_e) confuses β⁺-like conversion with β⁻ decay.",
      },
      {
        id: "e2-nuclear-stars-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Find d in pc from 1/p, convert pc to metres, then evaluate b = L/(4πd²)",
        question:
          "A star of luminosity {{L = 4.00 * 10^26}} W has an annual parallax angle {{p = 0.100}} arcsec ({{1 pc = 3.09 * 10^16}} m). What is its apparent brightness *b* measured at Earth?",
        options: [
          "{{3.33 * 10^(-8)}} W m⁻²",
          "{{4.19 * 10^(-9)}} W m⁻²",
          "{{8.33 * 10^(-11)}} W m⁻²",
          "{{3.33 * 10^(-10)}} W m⁻²",
        ],
        answerIndex: 3,
        hints: [
          "First find distance in parsecs {{d = 1 / 0.100 = 10.0}} pc, then convert to metres: {{d = 3.09 * 10^17}} m.",
          "Substitute *d* in metres into {{b = L / (4 pi d^2)}}.",
        ],
        explanation:
          "With {{d = 1 / 0.100 = 10.0}} pc = {{3.09 * 10^17}} m, {{4 pi d^2 = 4 pi (3.09 * 10^17)^2 = 1.20 * 10^36}} m². Hence {{b = (4.00 * 10^26) / (1.20 * 10^36) = 3.33 * 10^(-10)}} W m⁻². Obtaining {{4.19 * 10^(-9)}} W m⁻² omits the factor of {{4 pi}} in the sphere's surface area, while {{8.33 * 10^(-11)}} W m⁻² mistakenly halves an angle that is already the annual parallax *p*.",
      },
      {
        id: "e2-nuclear-stars-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fusion-stars-hr",
        strategy: "Read trends along the Main Sequence from top-left to bottom-right",
        question:
          "Four main-sequence stars are listed in order from **left to right** across a standard Hertzsprung–Russell (HR) diagram. How do their colour, surface temperature, and stellar mass change from left to right?",
        options: [
          "Red → yellow → white → blue; increasing surface temperature and increasing stellar mass.",
          "Blue → white → yellow → red; decreasing surface temperature and decreasing stellar mass.",
          "Blue → yellow → white → red; increasing surface temperature and decreasing stellar mass.",
          "Red → white → blue → yellow; decreasing surface temperature and increasing stellar mass.",
        ],
        answerIndex: 1,
        hints: [
          "Remember the HR horizontal axis is inverted: hot O/B stars sit on the **left** and cool K/M stars sit on the **right**.",
          "On the Main Sequence ({{L ∝ M^3.5}}), are the luminous hot stars at top-left more or less massive than dim red dwarfs at bottom-right?",
        ],
        explanation:
          "Moving left to right along the Main Sequence goes from hot, luminous, high-mass **blue** stars down to cool, dim, low-mass **red** dwarfs (blue → white → yellow → red, with both temperature and mass decreasing). Selecting red-to-blue forgets that the HR temperature axis increases to the **left**.",
      },
      {
        id: "e2-nuclear-stars-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "fusion-stars-hr",
        strategy: "Track opposite behaviour of core and outer envelope during Red Giant ascent",
        question:
          "When core hydrogen is exhausted in a Sun-like star ({{1 M_☉}}), what happens to its core and its outer envelope as it evolves off the Main Sequence?",
        options: [
          "The core contracts and heats up while the outer envelope expands and cools, moving the star up-right to the Red Giant region.",
          "Both the core and outer envelope expand and cool uniformly, moving the star straight downward into the White Dwarf region.",
          "The core expands and cools while the outer envelope contracts and heats up, moving the star to the bottom-left.",
          "Both the core and outer envelope contract and heat up together, moving the star further up-left along the Main Sequence.",
        ],
        answerIndex: 0,
        hints: [
          "Once core fusion pauses, inward gravity temporarily wins inside the core — what happens to gas temperature when a core compresses?",
          "Meanwhile, the outer layers puff outward dramatically into a cool, huge red shell.",
        ],
        explanation:
          "When core hydrogen runs out, gravity compresses the helium core so it **contracts and heats up** (triggering shell H fusion and later core He fusion), while the **outer envelope expands massively and cools**, carrying the star up and to the right into the **Red Giant** region. Assuming the entire star cools and shrinks forgets why Red Giants become hundreds of times more luminous despite cooler surfaces.",
      },
      {
        id: "e2-nuclear-stars-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Estimate",
        guideRef: "fusion-stars-hr",
        strategy: "Apply main-sequence lifetime scaling τ ∝ M / L ∝ M^(−2.5)",
        question:
          "Main-sequence Star A has mass {{M_A = 4.0 M_☉}}, and the Sun's main-sequence lifetime is {{1.0 * 10^10}} years. Using {{L ∝ M^3.5}}, what is the estimated main-sequence lifetime of Star A?",
        options: [
          "{{7.8 * 10^7}} years",
          "{{2.5 * 10^9}} years",
          "{{3.1 * 10^8}} years",
          "{{3.2 * 10^11}} years",
        ],
        answerIndex: 2,
        hints: [
          "Fuel supply scales as *M* while burn rate scales as {{L ∝ M^3.5}}, so lifetime scales as {{τ ∝ M / M^3.5 = M^(-2.5)}}.",
          "Compute {{4.0^2.5 = 4^2 * sqrt(4) = 16 * 2 = 32}}, then divide {{1.0 * 10^10}} yr by 32.",
        ],
        explanation:
          "Because {{τ_A / τ_☉ = (M_A / M_☉)^(-2.5) = 4.0^(-2.5) = 1 / 32}}, Star A lasts {{(1.0 * 10^10) / 32 = 3.1 * 10^8}} years. Obtaining {{7.8 * 10^7}} years divides by {{4^3.5 = 128}} (forgetting that Star A also starts with 4× as much hydrogen fuel), while {{3.2 * 10^11}} years multiplies instead of dividing.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: Decay Kinetics, Fission Power & Stellar Radiation Laws
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "e2-nuclear-stars-m5",
    title: "MCQ Set 5 · Decay Kinetics, Reactors & Stars",
    level: "SL",
    questions: [
      {
        id: "e2-nuclear-stars-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "binding-energy-decay",
        strategy: "Connect α-particle mass and +2e charge to intense ionization and short range",
        question:
          "Why do α-particles have a very short range (~{{5}} cm in air) compared with γ-ray photons of similar initial energy?",
        options: [
          "Alpha particles travel faster than light in air and lose all kinetic energy instantly by braking.",
          "Alpha particles are massive and doubly charged (+2e), causing intense ionization that rapidly drains their energy.",
          "Alpha particles are electrically neutral, so air nuclei capture them directly on the first collision.",
          "Alpha particles spontaneously convert into low-energy radio waves within millimetres of leaving a source.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the charge and mass of a ⁴₂He nucleus with an uncharged, massless γ-ray photon.",
        ],
        explanation:
          "Because α-particles are relatively heavy, slow-moving, and carry a **+2e** charge, they strongly ionize tens of thousands of air molecules per centimetre, losing all their kinetic energy over ~5 cm of air (or a sheet of paper). Uncharged γ-photons interact far more weakly and penetrate much further.",
      },
      {
        id: "e2-nuclear-stars-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Use ΔA / 4 for α count, then solve ΔZ = −2n_α + n_β for β⁻ count",
        question:
          "Thorium-232 (²³²₉₀Th) decays through a series of α and β⁻ emissions to form stable lead-208 (²⁰⁸₈₂Pb). How many α-particles and β⁻-particles are emitted in total?",
        options: [
          "{{6}} α-particles and {{2}} β⁻-particles",
          "{{4}} α-particles and {{6}} β⁻-particles",
          "{{6}} α-particles and {{8}} β⁻-particles",
          "{{6}} α-particles and {{4}} β⁻-particles",
        ],
        answerIndex: 3,
        hints: [
          "Only α-decay changes the nucleon number *A*: divide {{ΔA = 232 - 208 = 24}} by 4.",
          "Six α-decays drop *Z* from 90 to {{90 - 12 = 78}}. How many β⁻ decays (+1 each) raise *Z* to 82?",
        ],
        explanation:
          "Nucleon number falls by {{232 - 208 = 24}}, requiring {{24 / 4 = 6}} α-particles. Those 6 α-decays reduce *Z* by 12 (from 90 down to 78). Reaching {{Z = 82}} requires {{82 - 78 = 4}} β⁻-particles. Choosing 6 α and 8 β⁻ forgets that the α-decays already reduced *Z* by 12, not 0.",
      },
      {
        id: "e2-nuclear-stars-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Convert Δm (u) → MeV (×931.5) → joules (×1.60 × 10⁻¹³)",
        question:
          "During the assembly of a light nucleus from free protons and neutrons, the combined rest mass drops by {{0.0250}} u. Given {{1 u = 931.5}} MeV c⁻² and {{1 MeV = 1.60 * 10^(-13)}} J, how much energy (in **joules**) is released as the nucleus forms?",
        options: [
          "{{3.73 * 10^(-12)}} J",
          "{{3.73 * 10^(-18)}} J",
          "{{2.33 * 10^1}} J",
          "{{1.46 * 10^14}} J",
        ],
        answerIndex: 0,
        hints: [
          "First find the binding energy in MeV: {{E_B = 0.0250 * 931.5 = 23.29}} MeV.",
          "Convert MeV to joules by multiplying by {{1.60 * 10^(-13)}} J MeV⁻¹ (NOT {{1.60 * 10^(-19)}} J eV⁻¹!).",
        ],
        explanation:
          "In MeV, {{E_B = 0.0250 * 931.5 = 23.29}} MeV. Converting to joules gives {{23.29 * 1.60 * 10^(-13) = 3.73 * 10^(-12)}} J. Selecting {{3.73 * 10^(-18)}} J uses the electron-volt conversion ({{1.60 * 10^(-19)}} J) instead of the mega-electron-volt factor ({{1.60 * 10^(-13)}} J).",
      },
      {
        id: "e2-nuclear-stars-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "binding-energy-decay",
        strategy: "Contrast saturation of short-range strong force with cumulative long-range Coulomb repulsion",
        question:
          "Why does binding energy per nucleon ({{E_B / A}}) gently **decrease** for heavy nuclei above {{A ≈ 60}}?",
        options: [
          "Protons lose rest mass inside heavy nuclei, reducing the available mass defect per nucleon.",
          "The strong nuclear force reverses sign and becomes repulsive for every nucleus with {{Z > 26}}.",
          "The short-range strong force saturates per nucleon while long-range Coulomb repulsion grows across all protons.",
          "Heavy nuclei contain far fewer neutrons per proton, steadily weakening nuclear attraction.",
        ],
        answerIndex: 2,
        hints: [
          "Does a nucleon inside ²³⁵U feel the strong force from nucleons on the opposite side of the nucleus?",
          "Contrast the constant neighbour count of the strong force with the cumulative {{Z(Z-1)/2}} proton-proton repulsions.",
        ],
        explanation:
          "Because the strong nuclear force has a range of only ~2–3 fm, it **saturates**: each nucleon pulls only on its immediate neighbours regardless of nuclear size. Meanwhile, infinite-range **electrostatic repulsion** grows roughly as {{Z^2 / A^(1/3)}}, progressively reducing net {{E_B / A}} above Fe-56. Claiming the strong force turns repulsive above {{Z = 26}} is false.",
      },
      {
        id: "e2-nuclear-stars-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Multiply E_B/A by nucleon number A for EVERY reactant and product before subtracting",
        question:
          "Two deuterium nuclei fuse into a single helium-4 nucleus: ²₁H + ²₁H → ⁴₂He. Given binding energies per nucleon of {{1.11}} MeV for ²₁H and {{7.08}} MeV for ⁴₂He, how much energy is released?",
        options: [
          "{{5.97}} MeV",
          "{{26.1}} MeV",
          "{{32.8}} MeV",
          "{{23.9}} MeV",
        ],
        answerIndex: 3,
        hints: [
          "Calculate total binding energy of **both** deuterium nuclei: {{2 * (2 * 1.11)}} MeV.",
          "Subtract reactant total BE from product total BE ({{4 * 7.08}} MeV).",
        ],
        explanation:
          "Total reactant binding energy is {{2 * 2 * 1.11 = 4.44}} MeV; total product binding energy is {{4 * 7.08 = 28.32}} MeV. Energy released is {{Q = 28.32 - 4.44 = 23.88 ≈ 23.9}} MeV. Getting 5.97 MeV subtracts binding energies *per nucleon* without multiplying by 4, while 26.1 MeV subtracts only one deuterium nucleus instead of two.",
      },
      {
        id: "e2-nuclear-stars-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Recognize 25% remaining = 2 half-lives, then use T_½ = ln(2)/λ",
        question:
          "A medical radioisotope has decay constant {{λ = 0.0200}} min⁻¹. How long does it take for the number of undecayed nuclei to fall to {{25}}% of its initial value?",
        options: [
          "{{34.7}} min",
          "{{69.3}} min",
          "{{12.5}} min",
          "{{139}} min",
        ],
        answerIndex: 1,
        hints: [
          "Dropping to 25% ({{1/4 = (1/2)^2}}) takes exactly **2 half-lives**.",
          "Calculate {{T_½ = ln(2) / 0.0200}} and double it (or use {{t = ln(4) / λ}}).",
        ],
        explanation:
          "Half-life is {{T_½ = ln(2) / 0.0200 = 34.66}} min. Falling to {{25}}% ({{1/4}}) requires {{2 T_½ = 69.3}} min (equivalently {{t = ln(4) / 0.0200 = 69.3}} min). Selecting 34.7 min calculates only a single half-life (50% remaining) instead of two.",
      },
      {
        id: "e2-nuclear-stars-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "binding-energy-decay",
        strategy: "Count integer half-lives for each isotope separately before forming the ratio",
        question:
          "At {{t = 0}}, Sample X ({{T_½ = 2.0}} h) and Sample Y ({{T_½ = 6.0}} h) have the **same initial activity** {{A_0}}. What is the activity ratio {{A_Y / A_X}} after {{6.0}} hours?",
        options: [
          "{{4}}",
          "{{1/4}}",
          "{{3}}",
          "{{1/3}}",
        ],
        answerIndex: 0,
        hints: [
          "In {{6.0}} hours, how many half-lives pass for X ({{T_½ = 2.0}} h) versus Y ({{T_½ = 6.0}} h)?",
          "Compute {{A_X = A_0 / 2^3}} and {{A_Y = A_0 / 2^1}}, then watch the order of the ratio {{A_Y / A_X}}!",
        ],
        explanation:
          "After 6.0 h, X has passed 3 half-lives ({{A_X = A_0 / 8}}) while Y has passed 1 half-life ({{A_Y = A_0 / 2}}). Thus {{A_Y / A_X = (A_0 / 2) / (A_0 / 8) = 4}}. Choosing 1/4 inverts the ratio to {{A_X / A_Y}}, while choosing 3 simply divides the half-lives linearly instead of using powers of 2.",
      },
      {
        id: "e2-nuclear-stars-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Connect dN/dt = −λN directly to the decreasing gradient of N(t)",
        question:
          "Why does a graph of undecayed nuclei *N* against time *t* become progressively less steep rather than dropping linearly to zero?",
        options: [
          "The decay constant {{λ}} shrinks exponentially over time, causing each nucleus to stabilize.",
          "Half of all remaining nuclei decay every single second regardless of which isotope is present.",
          "The decay rate {{|dN / dt| = λ N}} is directly proportional to *N*, so fewer surviving nuclei produce fewer decays per second.",
          "Daughter nuclei shield remaining parent nuclei from cosmic rays, gradually blocking further decay.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the differential decay law {{dN / dt = -λ N}}: what represents the slope of the *N* vs *t* curve?",
          "As *N* drops while {{λ}} stays constant, how does the magnitude of the slope change?",
        ],
        explanation:
          "Because each surviving nucleus has a constant decay probability per unit time {{λ}}, the decay rate {{|dN / dt| = λ N}} decreases in direct proportion to the shrinking number *N* of undecayed nuclei, making the curve flatten asymptotically toward zero. Claiming {{λ}} decreases with time wrongly violates the constancy of decay probability.",
      },
      {
        id: "e2-nuclear-stars-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "decay-law-hl",
        strategy: "Set λ_P N_P = λ_Q N_Q and substitute λ = ln(2)/T_½",
        question:
          "At {{t = 0}}, pure Sample P ({{T_½ = 3.0}} days) and pure Sample Q ({{T_½ = 12.0}} days) have the exact same initial activity {{A_0}}. What is the ratio of their initial numbers of undecayed nuclei {{N_P / N_Q}}?",
        options: [
          "{{1/4}}",
          "{{4}}",
          "{{1/2}}",
          "{{1/16}}",
        ],
        answerIndex: 0,
        hints: [
          "Write {{A_0 = (ln(2) / T_P) N_P = (ln(2) / T_Q) N_Q}}.",
          "Does the faster-decaying isotope (shorter half-life) need *more* or *fewer* nuclei to produce the same activity?",
        ],
        explanation:
          "From {{A_0 = (ln(2) / T_½) N}}, equal initial activities require {{N_P / N_Q = T_P / T_Q = 3.0 / 12.0 = 1/4}}. Because P decays 4× faster per nucleus, only one-quarter as many P nuclei are needed to match Q's activity. Selecting 4 reverses the proportionality between *N* and {{T_½}}.",
      },
      {
        id: "e2-nuclear-stars-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Use 2-body energy and momentum conservation to rule out a continuous spectrum",
        question:
          "Why is it impossible for a stationary parent nucleus undergoing a **two-body** β⁻ decay (parent → daughter + e⁻) to produce the continuous β⁻ kinetic energy spectrum observed in experiments?",
        options: [
          "A two-body decay violates electric charge conservation unless a positively charged neutrino is emitted.",
          "A heavy daughter nucleus has zero recoil momentum, so it cannot absorb any fraction of the decay energy.",
          "Conservation of nucleon number *A* strictly requires a third particle carrying nucleon number {{A = 1}}.",
          "Two-body momentum and energy conservation uniquely fix both final speeds, forcing one sharp β⁻ kinetic energy.",
        ],
        answerIndex: 3,
        hints: [
          "With only 2 products leaving a stationary parent, how many unknown speeds exist, and how many conservation equations constrain them?",
          "Contrast this with a 3-body decay (daughter + e⁻ + ν̄_e), where an extra degree of freedom allows variable energy sharing.",
        ],
        explanation:
          "If a stationary parent splits into only two bodies (daughter + e⁻), two equations — conservation of linear momentum ({{p_d = p_e}}) and conservation of total energy — uniquely determine both final kinetic energies, predicting one sharp β⁻ energy just like α-decay. Only a third particle (ν̄_e) allows a continuous energy split. Blaming charge or nucleon conservation misses the real kinematic proof.",
      },
      {
        id: "e2-nuclear-stars-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "State",
        guideRef: "nuclear-fission",
        strategy: "Distinguish steady controlled chain reaction from exponential runaway",
        question:
          "In a commercial nuclear fission reactor operating at constant steady power output, how many neutrons released by each fission event go on, on average, to induce another fission?",
        options: [
          "Zero neutrons, because control rods absorb every emitted fission neutron.",
          "Exactly one neutron per fission, maintaining a constant reaction rate.",
          "Between two and three neutrons per fission, ensuring steady energy production.",
          "Fewer than half a neutron per fission, keeping the core safely below criticality.",
        ],
        answerIndex: 1,
        hints: [
          "If more than 1 neutron per fission triggers another fission, power grows exponentially; if fewer than 1, the reaction dies out.",
        ],
        explanation:
          "A **controlled chain reaction** at constant power requires on average **exactly one** neutron from each fission to induce a subsequent fission (excess neutrons are absorbed by control rods or leak out). Allowing 2–3 neutrons per fission to continue causes an **uncontrolled** exponential runaway.",
      },
      {
        id: "e2-nuclear-stars-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "nuclear-fission",
        strategy: "Connect loss of water moderator density to reduced neutron moderation and fission rate",
        question:
          "In a pressurized water reactor where ordinary water acts as both coolant and **moderator**, suppose the water around the fuel rods suddenly boils into low-density steam. What is the immediate effect on the fission chain reaction?",
        options: [
          "Fast neutrons split ²³⁵U much more rapidly in steam, causing power to surge exponentially.",
          "Boron control rods evaporate into the steam, reflecting escaping neutrons back into the core.",
          "Fewer fast neutrons are slowed to thermal energies, lowering ²³⁵U capture probability and reducing the fission rate.",
          "Thermal neutrons accelerate to relativistic speeds and fuse hydrogen into helium inside the rods.",
        ],
        answerIndex: 2,
        hints: [
          "Low-density steam has far fewer hydrogen nuclei per cubic metre to collide elastically with fast neutrons.",
          "Without effective moderation, do fast (~2 MeV) neutrons split ²³⁵U more easily or less easily than thermal neutrons?",
        ],
        explanation:
          "When water boils into low-density steam, far fewer elastic collisions slow the fast fission neutrons down to thermal speeds (~0.025 eV). Because fast neutrons have a much smaller capture cross-section in ²³⁵U, the fission rate immediately **decreases** (an inherent self-limiting safety feature in PWRs). Thinking fast neutrons fission ²³⁵U faster reverses nuclear capture physics.",
      },
      {
        id: "e2-nuclear-stars-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Find fission rate P_th / Q then multiply by mass of one U-235 nucleus",
        question:
          "A reactor core generates a steady **thermal** power of {{1.60}} GW ({{1.60 * 10^9}} W). Each ²³⁵U fission releases {{3.20 * 10^(-11)}} J, and one ²³⁵U nucleus has mass {{3.90 * 10^(-25)}} kg. What mass of ²³⁵U undergoes fission every second?",
        options: [
          "{{1.95 * 10^(-8)}} kg s⁻¹",
          "{{7.80 * 10^(-6)}} kg s⁻¹",
          "{{5.00 * 10^19}} kg s⁻¹",
          "{{1.95 * 10^(-5)}} kg s⁻¹",
        ],
        answerIndex: 3,
        hints: [
          "First divide thermal power ({{1.60 * 10^9}} W) by energy per fission ({{3.20 * 10^(-11)}} J) to get fissions per second.",
          "Multiply the fission rate ({{5.00 * 10^19}} s⁻¹) by the mass of a single ²³⁵U nucleus ({{3.90 * 10^(-25)}} kg).",
        ],
        explanation:
          "Fission rate = {{(1.60 * 10^9) / (3.20 * 10^(-11)) = 5.00 * 10^19}} fissions s⁻¹. Multiplying by {{3.90 * 10^(-25)}} kg per nucleus gives {{1.95 * 10^(-5)}} kg s⁻¹ (about 19.5 mg s⁻¹). Choosing {{5.00 * 10^19}} stops at the number of fissions per second, while {{1.95 * 10^(-8)}} mistakes GW ({{10^9}}) for MW ({{10^6}}).",
      },
      {
        id: "e2-nuclear-stars-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "nuclear-fission",
        strategy: "Balance both A and Z including the incident thermal neutron",
        question:
          "In an induced uranium-235 fission pathway: ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₅Cs + ᴬ_Z Rb + 2 ¹₀n. What are the nucleon number *A* and proton number *Z* of the rubidium daughter nucleus?",
        options: [
          "{{A = 93}}, {{Z = 37}}",
          "{{A = 92}}, {{Z = 37}}",
          "{{A = 95}}, {{Z = 37}}",
          "{{A = 93}}, {{Z = 35}}",
        ],
        answerIndex: 0,
        hints: [
          "Sum total *A* on the left including the incoming neutron: {{235 + 1 = 236}}.",
          "Subtract {{141}} and the {{2}} emitted neutrons from {{236}}, and subtract {{55}} from {{92}}.",
        ],
        explanation:
          "Conserving *A* gives {{235 + 1 = 141 + A + 2 => A = 236 - 143 = 93}}. Conserving *Z* gives {{92 = 55 + Z => Z = 37}}. Choosing {{A = 92}} forgets the incident neutron on the left, while choosing {{A = 95}} forgets to subtract the 2 emitted neutrons on the right.",
      },
      {
        id: "e2-nuclear-stars-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Identify the dual thermal cooling and radiation-shielding roles of storage ponds",
        question:
          "Why are spent nuclear fuel rods placed in deep water-filled cooling ponds for several years before vitrification and deep geological disposal?",
        options: [
          "Water reacts chemically with uranium-235 to convert all radioactive waste into stable iron.",
          "Water increases the decay constant {{λ}} of caesium-137 so its half-life shrinks to a few weeks.",
          "Water continuously removes intense radioactive decay heat while shielding workers from penetrating β and γ radiation.",
          "Water converts plutonium-239 directly into harmless graphite moderator blocks for reuse.",
        ],
        answerIndex: 2,
        hints: [
          "Even after fission stops, short-lived β⁻ and γ fission fragments keep releasing huge amounts of thermal power and ionizing radiation.",
          "Remember that water cannot change nuclear decay constants or chemically neutralize radioactivity.",
        ],
        explanation:
          "Freshly removed spent fuel generates substantial **decay heat** and emits intense **β and γ radiation** from short-lived fission fragments. Deep water ponds both circulate away thermal energy (preventing overheating) and act as transparent radiation shielding until short-lived isotopes decay away. Claiming water speeds up decay violates the spontaneity of radioactivity.",
      },
      {
        id: "e2-nuclear-stars-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "fusion-stars-hr",
        strategy: "Apply Wien's law λ_max T = 2.90 × 10⁻³ m K to compare red vs blue stars",
        question:
          "The supergiant Betelgeuse appears red-orange with peak emission around {{λ_max ≈ 830}} nm, whereas Rigel appears blue-white with {{λ_max ≈ 240}} nm. What does Wien's displacement law tell us about these two stars?",
        options: [
          "Betelgeuse has a much higher surface temperature than Rigel because longer wavelength means higher energy.",
          "Rigel has a much higher surface temperature (~{{12 000}} K) than Betelgeuse (~{{3 500}} K).",
          "Both stars have identical surface temperatures, and the colour difference is caused purely by distance.",
          "Rigel must have a larger physical radius than Betelgeuse because it peaks in the blue-violet.",
        ],
        answerIndex: 1,
        hints: [
          "In {{λ_max T = 2.90 * 10^(-3)}} m K, surface temperature *T* is **inversely** proportional to {{λ_max}}.",
        ],
        explanation:
          "By Wien's law, {{T = (2.90 * 10^(-3)) / λ_max}}, giving ~{{12 000}} K for Rigel (shorter, bluer wavelength) and ~{{3 500}} K for Betelgeuse (longer, redder wavelength). Thinking red stars are hotter confuses everyday tap-colour conventions with blackbody physics, and Wien's law alone says nothing about radius.",
      },
      {
        id: "e2-nuclear-stars-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Substitute R and T into Stefan–Boltzmann L = 4πR²σT⁴",
        question:
          "A spherical star has radius {{R = 1.00 * 10^9}} m and surface temperature {{T = 10 000}} K ({{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴). What is its luminosity *L*?",
        options: [
          "{{7.13 * 10^27}} W",
          "{{1.78 * 10^27}} W",
          "{{5.67 * 10^26}} W",
          "{{7.13 * 10^15}} W",
        ],
        answerIndex: 0,
        hints: [
          "Use the surface area of a sphere {{A = 4 pi R^2}} inside {{L = σ A T^4 = 4 pi R^2 σ T^4}}.",
          "Be careful with powers of ten: {{(10^9)^2 = 10^18}} and {{(10^4)^4 = 10^16}}.",
        ],
        explanation:
          "Substituting into {{L = 4 pi R^2 σ T^4}} gives {{4 pi (1.00 * 10^9)^2 (5.67 * 10^(-8)) (1.00 * 10^4)^4 = 71.25 * 10^26 = 7.13 * 10^27}} W. Selecting {{1.78 * 10^27}} W uses the disc area {{pi R^2}} instead of the spherical surface area {{4 pi R^2}}, while {{7.13 * 10^15}} W forgets to raise *T* to the fourth power.",
      },
      {
        id: "e2-nuclear-stars-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "For equal surface temperatures on an HR diagram, L₁/L₂ = (R₁/R₂)²",
        question:
          "On an HR diagram, Red Giant U sits directly **above** Main-Sequence Star V (meaning both have the exact same surface temperature *T*), with {{L_U = 100 L_V}}. What is the radius ratio {{R_U / R_V}}?",
        options: [
          "{{50}}",
          "{{100}}",
          "{{1000}}",
          "{{10}}",
        ],
        answerIndex: 3,
        hints: [
          "Write the Stefan–Boltzmann ratio {{L_U / L_V = (R_U / R_V)^2 (T_U / T_V)^4}} with {{T_U = T_V}}.",
          "Solve {{(R_U / R_V)^2 = 100}} by taking the square root.",
        ],
        explanation:
          "At identical surface temperatures, {{L_U / L_V = (R_U / R_V)^2 = 100}}, so {{R_U / R_V = sqrt(100) = 10}}. Because surface area scales as {{R^2}}, a 10× larger radius provides 100× the emitting area. Choosing 100 forgets to take the square root.",
      },
      {
        id: "e2-nuclear-stars-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fusion-stars-hr",
        strategy: "Link endothermic synthesis beyond Fe-56 to Type II supernova energy",
        question:
          "In which of these situations are elements heavier than iron-56 (such as gold and uranium) synthesized?",
        options: [
          "Inside the steady main-sequence cores of Sun-like stars via the proton–proton chain.",
          "Inside cooling carbon–oxygen white dwarfs stabilized by electron degeneracy pressure.",
          "During core-collapse (Type II) supernovae of massive stars, where intense neutron fluxes drive rapid neutron capture onto lighter seed nuclei.",
          "Inside expanding planetary nebulae after low-mass red giants gently eject their outer envelopes.",
        ],
        answerIndex: 2,
        hints: [
          "Recall that fusing nuclei beyond ⁵⁶Fe is **endothermic** (absorbs energy rather than releasing it).",
          "Which violent stellar event releases enough surplus energy to forge heavy nuclei past iron and scatter them across space?",
        ],
        explanation:
          "Because forming nuclei heavier than ⁵⁶Fe requires an input of energy (descending past the binding-energy peak), heavy elements like gold and uranium cannot be forged in steady stellar cores. They are built up mainly by rapid neutron capture (the r-process) in violent events — **Type II supernovae** of high-mass stars and neutron-star mergers — and dispersed into space to seed future planets. Main-sequence stars only fuse H into He.",
      },
      {
        id: "e2-nuclear-stars-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Rearrange b = L / (4πd²) to d = √(L / (4πb))",
        question:
          "A star of known luminosity {{L = 5.03 * 10^28}} W has a measured apparent brightness at Earth of {{b = 1.00 * 10^(-9)}} W m⁻². What is the distance *d* to the star in metres?",
        options: [
          "{{4.00 * 10^36}} m",
          "{{2.00 * 10^18}} m",
          "{{7.09 * 10^18}} m",
          "{{5.03 * 10^17}} m",
        ],
        answerIndex: 1,
        hints: [
          "Rearrange {{b = L / (4 pi d^2)}} to solve for {{d^2 = L / (4 pi b)}}.",
          "Remember to include {{4 pi}} in the denominator and take the **square root** at the end!",
        ],
        explanation:
          "Rearranging {{b = L / (4 pi d^2)}} gives {{d^2 = (5.03 * 10^28) / (4 pi * 1.00 * 10^(-9)) = 4.00 * 10^36}} m². Taking the square root yields {{d = 2.00 * 10^18}} m. Choosing {{4.00 * 10^36}} m forgets the square root, while {{7.09 * 10^18}} m omits the {{4 pi}} factor.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: HL Synthesis, Multi-Step Nuclear & Astrophysics Calculations
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "e2-nuclear-stars-m6",
    title: "MCQ Set 6 · HL Synthesis & Astrophysics",
    level: "HL",
    questions: [
      {
        id: "e2-nuclear-stars-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "binding-energy-decay",
        strategy: "Distinguish ionizing background radiation sources from non-ionizing everyday waves",
        question:
          "Which list consists entirely of genuine sources of **background radiation** that contribute to a Geiger–Müller (GM) tube reading when no laboratory source is present?",
        options: [
          "Radio waves from mobile masts, visible sunlight, and kitchen microwave ovens.",
          "Infrared radiation from room heaters, ultrasonic waves, and static electric sparks.",
          "Sound waves from ventilation fans, ultraviolet lamps, and household dry-cell batteries.",
          "Cosmic rays from space, radon gas from rocks, and trace medical or terrestrial isotopes.",
        ],
        answerIndex: 3,
        hints: [
          "A GM tube detects **ionizing** radiation (α, β, γ, and energetic cosmic particles), not low-energy electromagnetic or mechanical waves.",
        ],
        explanation:
          "Ambient **background radiation** arises from **cosmic rays**, **radon gas** seeping from rocks and soil, natural terrestrial radioisotopes, and minor medical/industrial sources. Radio waves, microwaves, visible light, and infrared radiation are non-ionizing and do not trigger a GM counter.",
      },
      {
        id: "e2-nuclear-stars-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Match proton-rich nuclei to β⁺ decay (p → n + e⁺ + ν_e)",
        question:
          "An artificially produced unstable isotope is **too proton-rich** (its neutron-to-proton ratio {{N / Z}} is too small for stability). Which decay mode moves it closer to the stability belt, and how do *A* and *Z* change?",
        options: [
          "Beta-minus (β⁻) decay, leaving *A* unchanged while increasing *Z* by 1.",
          "Beta-plus (β⁺) decay, leaving *A* unchanged while decreasing *Z* by 1.",
          "Gamma (γ) decay, decreasing *A* by 1 while leaving *Z* unchanged.",
          "Alpha (α) decay, increasing *Z* by 2 while decreasing *A* by 4.",
        ],
        answerIndex: 1,
        hints: [
          "To fix having too many protons and too few neutrons, a proton must turn into a neutron!",
          "Which beta decay follows {{p -> n + e^+ +}} ν_e?",
        ],
        explanation:
          "A proton-rich nucleus stabilizes via **β⁺ decay** ({{p -> n + e^+ +}} ν_e), converting a proton into a neutron so *A* stays constant while *Z* decreases by 1 (and *N* increases by 1). Choosing β⁻ decay reverses the direction, making a proton-rich nucleus even more proton-rich!",
      },
      {
        id: "e2-nuclear-stars-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Bound nucleus is lighter than its free nucleons by Δm = E_B / 931.5 u",
        question:
          "A boron-10 nucleus (¹⁰₅B) has a total nuclear binding energy of {{64.8}} MeV. Using {{1 u = 931.5}} MeV c⁻², how does the mass of the bound ¹⁰₅B nucleus compare with the combined mass of 5 free protons and 5 free neutrons?",
        options: [
          "The bound nucleus is heavier by {{0.0696}} u.",
          "The bound nucleus is lighter by {{0.00696}} u.",
          "The bound nucleus is lighter by {{0.0696}} u.",
          "The bound nucleus is heavier by {{0.00696}} u.",
        ],
        answerIndex: 2,
        hints: [
          "Convert the **total** binding energy ({{64.8}} MeV) to mass defect in u by dividing by {{931.5}} MeV u⁻¹.",
          "When free nucleons bind together, energy is *released*, so does the assembled nucleus weigh MORE or LESS than its separated parts?",
        ],
        explanation:
          "The mass defect is {{Δm = 64.8 / 931.5 = 0.0696}} u. Because energy is released when nucleons bind together, the bound nucleus is **lighter** than its separated nucleons by {{0.0696}} u. Saying it is heavier reverses the sign of mass defect, while {{0.00696}} u mistakenly divides by {{A = 10}}.",
      },
      {
        id: "e2-nuclear-stars-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "For exothermic decay Q > 0, m_parent = m_products + Q / 931.5",
        question:
          "In the spontaneous α-decay ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He, the total kinetic energy released is {{Q = 4.87}} MeV. If the combined nuclear mass of ²²²Rn and ⁴He is {{225.97221}} u (with {{1 u = 931.5}} MeV c⁻²), what is the nuclear mass of ²²⁶Ra?",
        options: [
          "{{225.97744}} u",
          "{{225.96698}} u",
          "{{225.97221}} u",
          "{{226.02449}} u",
        ],
        answerIndex: 0,
        hints: [
          "Convert {{Q = 4.87}} MeV into mass equivalent {{Δm = 4.87 / 931.5 = 0.00523}} u.",
          "In an exothermic decay, rest mass *decreases* — so the parent ²²⁶Ra must be slightly **heavier** than the products!",
        ],
        explanation:
          "The mass converted to kinetic energy is {{Δm = 4.87 / 931.5 = 0.00523}} u. Since {{Q = (m_Ra - m_products) c^2 > 0}}, {{m_Ra = 225.97221 + 0.00523 = 225.97744}} u. Choosing 225.96698 u subtracts {{Δm}} instead of adding it, wrongly making the parent lighter than its exothermic decay products.",
      },
      {
        id: "e2-nuclear-stars-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "binding-energy-decay",
        strategy: "Balance both nucleon number A and charge Z across the nuclear reaction",
        question:
          "In Rutherford's artificial nuclear transmutation, nitrogen-14 absorbs an α-particle to form oxygen-17 and one emitted particle X: ¹⁴₇N + ⁴₂He → ¹⁷₈O + X. What is particle X?",
        options: [
          "A free neutron (¹₀n)",
          "An electron (⁰₋₁e)",
          "A proton (¹₁p)",
          "A positron (⁰₊₁e)",
        ],
        answerIndex: 2,
        hints: [
          "Compare total nucleon number *A* on the left ({{14 + 4 = 18}}) with {{17}} on the right.",
          "Compare total charge *Z* on the left ({{7 + 2 = 9}}) with {{8}} on the right.",
        ],
        explanation:
          "Conserving nucleon number gives {{A_X = 14 + 4 - 17 = 1}}, and conserving charge gives {{Z_X = 7 + 2 - 8 = 1}}, uniquely identifying particle X as a **proton (¹₁p)**. Choosing a neutron overlooks the missing +1 unit of charge, while choosing a positron overlooks the missing nucleon ({{A = 1}}).",
      },
      {
        id: "e2-nuclear-stars-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Evaluate remaining fraction N/N₀ = e^(−ln(2) · t / T_½) for non-integer half-lives",
        question:
          "A radiotherapy cobalt-60 source has half-life {{T_½ = 5.27}} years. What percentage of the original ⁶⁰Co nuclei remain **undecayed** after {{10.0}} years?",
        options: [
          "{{73.2}}%",
          "{{15.0}}%",
          "{{52.7}}%",
          "{{26.8}}%",
        ],
        answerIndex: 3,
        hints: [
          "Estimate first: {{10.0}} years is just under {{2}} half-lives ({{10.54}} yr), so the remaining percentage must sit just above 25%!",
          "Evaluate {{e^(-ln(2) * 10.0 / 5.27)}} and express as a percentage.",
        ],
        explanation:
          "The exponent is {{λ t = ln(2) * (10.0 / 5.27) = 1.3153}}, giving remaining fraction {{N / N_0 = e^(-1.3153) = 0.2684}}, or **{{26.8}}%**. Selecting 73.2% reports the percentage that have *decayed* ({{1 - 0.268 = 73.2}}%) rather than those remaining undecayed.",
      },
      {
        id: "e2-nuclear-stars-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Extract λ = −Δ(ln A)/Δt from two data points then compute T_½ = ln(2)/λ",
        question:
          "For a pure decaying isotope, {{ln(A / Bq) = 7.00}} at {{t = 0}} and {{ln(A / Bq) = 4.23}} at {{t = 40.0}} s. What is the half-life {{T_½}} of this isotope?",
        options: [
          "{{10.0}} s",
          "{{14.4}} s",
          "{{20.0}} s",
          "{{5.00}} s",
        ],
        answerIndex: 0,
        hints: [
          "Find the decay constant from the negative slope: {{λ = (7.00 - 4.23) / 40.0}} s⁻¹.",
          "Convert {{λ}} into half-life using {{T_½ = ln(2) / λ}}.",
        ],
        explanation:
          "The decay constant is {{λ = (7.00 - 4.23) / 40.0 = 2.77 / 40.0 = 0.06925}} s⁻¹. Thus {{T_½ = ln(2) / 0.06925 = 0.69315 / 0.06925 = 10.0}} s. Getting 14.4 s computes the mean lifetime {{1 / λ}} by omitting the factor of {{ln(2)}}.",
      },
      {
        id: "e2-nuclear-stars-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Express N_Y / N_X = (N_0 − N_X) / N_X = e^(λt) − 1",
        question:
          "A sealed vial initially contains pure radioactive isotope X with decay constant {{λ = 0.0400}} day⁻¹, which decays directly into a stable daughter isotope Y. After {{25.0}} days, what is the ratio of stable daughter nuclei to surviving parent nuclei ({{N_Y / N_X}})?",
        options: [
          "{{0.632}}",
          "{{1.72}}",
          "{{0.368}}",
          "{{2.72}}",
        ],
        answerIndex: 1,
        hints: [
          "Compute {{λ t = 0.0400 * 25.0 = 1.00}}, so remaining parent is {{N_X = N_0 e^(-1)}} and daughter is {{N_Y = N_0 (1 - e^(-1))}}.",
          "Divide {{N_Y}} by {{N_X}}: {{(1 - e^(-1)) / e^(-1) = e^1 - 1}}.",
        ],
        explanation:
          "With {{λ t = 1.00}}, {{N_X = N_0 e^(-1)}} and {{N_Y = N_0 (1 - e^(-1))}}, giving {{N_Y / N_X = e^1 - 1 = 2.718 - 1 = 1.72}}. Choosing 0.632 computes {{N_Y / N_0}} (fraction of initial parent decayed) instead of {{N_Y / N_X}}, while 2.72 computes {{N_0 / N_X = e^1}} and forgets to subtract 1.",
      },
      {
        id: "e2-nuclear-stars-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "decay-law-hl",
        strategy: "Compute A_P = λ_P N_0 and A_Q = λ_Q N_0 before forming A_P / (A_P + A_Q)",
        question:
          "A mixed sample initially contains **equal numbers** {{N_0}} of undecayed nuclei of isotope P ({{λ_P = 0.30}} h⁻¹) and isotope Q ({{λ_Q = 0.10}} h⁻¹). What percentage of the **initial total activity** is produced by isotope P?",
        options: [
          "{{50}}%",
          "{{25}}%",
          "{{33}}%",
          "{{75}}%",
        ],
        answerIndex: 3,
        hints: [
          "Write the initial activity of each isotope using {{A = λ N_0}}.",
          "Form the fraction {{A_P / (A_P + A_Q) = λ_P / (λ_P + λ_Q)}}.",
        ],
        explanation:
          "Initial activities are {{A_P = 0.30 N_0}} and {{A_Q = 0.10 N_0}}, giving total initial activity {{0.40 N_0}}. Isotope P therefore contributes {{0.30 / 0.40 = 0.75}} (**75%**). Choosing 50% assumes equal numbers of nuclei produce equal activities regardless of their decay constants.",
      },
      {
        id: "e2-nuclear-stars-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Apply E_β + E_ν ≈ E_max for three-body β⁻ decay",
        question:
          "In the β⁻ decay of bismuth-210, the endpoint (maximum possible) kinetic energy of emitted β⁻ electrons is {{E_max = 1.16}} MeV. If a particular β⁻ electron emerges with kinetic energy {{0.42}} MeV, what is the approximate kinetic energy of the accompanying electron antineutrino ν̄_e?",
        options: [
          "{{0.42}} MeV",
          "{{1.16}} MeV",
          "{{0.74}} MeV",
          "{{0.00}} MeV",
        ],
        answerIndex: 2,
        hints: [
          "Neglecting the tiny recoil kinetic energy of the heavy daughter nucleus, the electron and antineutrino share {{E_max}}.",
          "Subtract {{0.42}} MeV from {{1.16}} MeV using {{E_β + E_ν ≈ E_max}}.",
        ],
        explanation:
          "By conservation of energy across the three-body β⁻ decay, {{E_β + E_ν ≈ E_max}}, so the antineutrino carries away {{E_ν ≈ 1.16 - 0.42 = 0.74}} MeV. Claiming {{0.00}} MeV assumes the antineutrino carries no energy, contradicting Pauli's entire reason for proposing it.",
      },
      {
        id: "e2-nuclear-stars-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "State",
        guideRef: "nuclear-fission",
        strategy: "Combine light nuclear mass with low neutron absorption for an ideal moderator",
        question:
          "Which pair of nuclear properties makes a material suitable as a **moderator** inside a thermal nuclear fission reactor?",
        options: [
          "Low nuclear mass (close to a neutron's mass) and very low neutron-absorption probability.",
          "Low nuclear mass (close to a neutron's mass) and very strong neutron-absorption probability.",
          "High nuclear mass (such as lead) and very low neutron-absorption probability.",
          "High nuclear mass (such as lead) and very strong neutron-absorption probability.",
        ],
        answerIndex: 0,
        hints: [
          "The moderator must slow neutrons efficiently in elastic collisions WITHOUT removing them from the chain reaction.",
          "Which separate reactor component is supposed to have a very strong neutron-absorption probability?",
        ],
        explanation:
          "An ideal moderator (H₂O, D₂O, or graphite) needs **low nuclear mass** (maximizing elastic kinetic energy transfer per collision) AND **very low neutron absorption** so slowed thermal neutrons survive to reach ²³⁵U. Strong neutron absorption is the role of boron/cadmium **control rods**, not the moderator.",
      },
      {
        id: "e2-nuclear-stars-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Find total thermal power P_th = P_elec / η, then subtract P_elec for waste heat",
        question:
          "A nuclear power station delivers {{1200}} MW of **electrical** power at {{30}}% overall thermal-to-electrical efficiency. At what rate is **waste thermal energy** rejected to the condenser cooling water?",
        options: [
          "{{840}} MW",
          "{{2800}} MW",
          "{{4000}} MW",
          "{{360}} MW",
        ],
        answerIndex: 1,
        hints: [
          "First find total reactor thermal power: {{P_th = P_elec / η = 1200 / 0.30}} MW.",
          "Waste thermal power is the difference {{P_waste = P_th - P_elec}}.",
        ],
        explanation:
          "Total thermal power produced is {{P_th = 1200 / 0.30 = 4000}} MW. Since 1200 MW becomes electricity, {{4000 - 1200 = 2800}} MW is rejected as waste heat to the cooling water. Getting 840 MW wrongly takes 70% of the *electrical* power (1200 MW) instead of 70% of the *thermal* power (4000 MW), while 4000 MW forgets to subtract the useful electrical output.",
      },
      {
        id: "e2-nuclear-stars-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Compute total daily thermal energy E = P_th t then divide by specific energy",
        question:
          "A fission reactor runs at a steady **thermal** power of {{1000}} MW ({{1.00 * 10^9}} W). Taking the specific energy of ²³⁵U undergoing fission as {{8.0 * 10^13}} J kg⁻¹ and {{1 day = 8.64 * 10^4}} s, what mass of ²³⁵U undergoes fission in one day?",
        options: [
          "{{0.0125}} kg",
          "{{0.926}} kg",
          "{{1.08}} kg",
          "{{1.08 * 10^3}} kg",
        ],
        answerIndex: 2,
        hints: [
          "Calculate total thermal energy produced in one day: {{E = P_th * t = (1.00 * 10^9)(8.64 * 10^4)}} J.",
          "Divide *E* by the energy released per kilogram ({{8.0 * 10^13}} J kg⁻¹).",
        ],
        explanation:
          "Daily thermal energy output is {{E = (1.00 * 10^9)(8.64 * 10^4) = 8.64 * 10^13}} J. Dividing by {{8.0 * 10^13}} J kg⁻¹ yields {{m = 8.64 / 8.0 = 1.08}} kg of ²³⁵U per day. Selecting 0.926 kg inverts the division ({{8.0 / 8.64}}), while {{1.08 * 10^3}} kg mis-converts MW to W.",
      },
      {
        id: "e2-nuclear-stars-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "nuclear-fission",
        strategy: "Recall genuine operational advantages of nuclear fission over coal combustion",
        question:
          "Which statement accurately gives two major operational **advantages** of nuclear fission power stations compared with coal-fired power stations?",
        options: [
          "Vastly higher fuel specific energy (~{{8 * 10^13}} J kg⁻¹ vs ~{{3 * 10^7}} J kg⁻¹) and virtually zero operational CO₂ emissions.",
          "Zero production of long-lived hazardous waste and significantly lower plant decommissioning costs.",
          "No need for a steam turbine or cooling water and complete immunity to nuclear proliferation concerns.",
          "Direct conversion of nuclear binding energy into DC electricity and unlimited global natural ²³⁵U reserves.",
        ],
        answerIndex: 0,
        hints: [
          "Nuclear stations still produce high-level radioactive waste, require steam turbines and cooling, and have high decommissioning costs.",
          "What are nuclear power's standout strengths regarding fuel mass and greenhouse gases?",
        ],
        explanation:
          "Compared with coal, nuclear fission delivers roughly 2.7 million times greater **specific energy** (~{{8 * 10^13}} J kg⁻¹ vs ~{{3 * 10^7}} J kg⁻¹), reliable baseload output, and **virtually zero operational CO₂ emissions**. High-level waste management, meltdown risk, proliferation, and decommissioning costs remain genuine disadvantages.",
      },
      {
        id: "e2-nuclear-stars-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Apply Δm = Q / c² directly in SI units",
        question:
          "A single induced nuclear fission event releases {{3.00 * 10^(-11)}} J of energy. Taking {{c = 3.00 * 10^8}} m s⁻¹, what decrease in total rest mass {{Δm}} (in kg) occurs during this fission?",
        options: [
          "{{1.00 * 10^(-19)}} kg",
          "{{2.70 * 10^6}} kg",
          "{{3.33 * 10^(-25)}} kg",
          "{{3.33 * 10^(-28)}} kg",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange Einstein's equation {{E = Δm c^2}} to {{Δm = E / c^2}}.",
          "Square *c* carefully: {{c^2 = (3.00 * 10^8)^2 = 9.00 * 10^16}} m² s⁻².",
        ],
        explanation:
          "From {{Δm = E / c^2 = (3.00 * 10^(-11)) / (9.00 * 10^16) = 3.33 * 10^(-28)}} kg (roughly 0.20 u, matching ~0.09% of a ²³⁵U nucleus's mass!). Obtaining {{1.00 * 10^(-19)}} kg divides by *c* instead of {{c^2}}, while {{2.70 * 10^6}} kg multiplies by {{c^2}}.",
      },
      {
        id: "e2-nuclear-stars-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "State",
        guideRef: "fusion-stars-hr",
        strategy: "Identify core helium fusion into carbon/oxygen during the Red Giant phase",
        question:
          "After a Sun-like star exhausts core hydrogen and evolves into a **Red Giant**, what core fusion reaction eventually ignites inside its contracted, hotter core?",
        options: [
          "Iron-56 nuclei fuse into uranium-235 to maintain outward radiation pressure.",
          "Helium nuclei fuse into carbon by the triple-alpha process, and then into oxygen.",
          "Protons capture free core electrons to form a stable neutron-star interior.",
          "Hydrogen nuclei split into free quarks at lower temperatures than on the Main Sequence.",
        ],
        answerIndex: 1,
        hints: [
          "Main-sequence fusion left behind a dense core of helium ash — once gravity heats that core sufficiently, what does helium fuse into?",
          "Remember that Sun-like stars never get hot enough to fuse all the way to iron.",
        ],
        explanation:
          "Inside a Red Giant's contracted core, temperatures rise high enough for **helium nuclei to fuse into carbon** (the triple-alpha process) **and then oxygen**, ultimately leaving a carbon–oxygen **White Dwarf** after the outer envelope forms a planetary nebula. Only massive stars ({{M > 8 M_☉}}) fuse heavier elements up to iron-56.",
      },
      {
        id: "e2-nuclear-stars-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Compute p = 1/d(pc) and convert parsecs to metres via 1 pc = 3.09 × 10¹⁶ m",
        question:
          "Proxima Centauri lies at a distance of {{1.30}} pc from Earth ({{1 pc = 3.09 * 10^16}} m). What are its annual parallax angle *p* and its distance *d* in metres?",
        options: [
          "{{p = 0.769}} arcsec and {{d = 4.02 * 10^16}} m",
          "{{p = 1.30}} arcsec and {{d = 4.02 * 10^16}} m",
          "{{p = 0.769}} arcsec and {{d = 2.38 * 10^16}} m",
          "{{p = 0.385}} arcsec and {{d = 4.02 * 10^16}} m",
        ],
        answerIndex: 0,
        hints: [
          "Invert distance in parsecs to find parallax in arcseconds: {{p = 1 / 1.30}} arcsec.",
          "Multiply {{1.30}} pc by {{3.09 * 10^16}} m pc⁻¹ to convert to metres.",
        ],
        explanation:
          "Parallax angle is {{p = 1 / d = 1 / 1.30 = 0.769}} arcsec, and distance in metres is {{1.30 * 3.09 * 10^16 = 4.02 * 10^16}} m. Choosing {{p = 1.30}} arcsec forgets to take the reciprocal, while {{2.38 * 10^16}} m divides by 1.30 instead of multiplying.",
      },
      {
        id: "e2-nuclear-stars-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Rearrange Stefan–Boltzmann ratio to R/R_☉ = √(L/L_☉) / (T/T_☉)²",
        question:
          "A hot white dwarf has luminosity {{L = 1.00 * 10^(-2) L_☉}} and surface temperature {{T = 2.00 T_☉}}. What is its radius *R* as a multiple of the Sun's radius {{R_☉}}?",
        options: [
          "{{0.050 R_☉}}",
          "{{6.25 * 10^(-4) R_☉}}",
          "{{0.025 R_☉}}",
          "{{0.40 R_☉}}",
        ],
        answerIndex: 2,
        hints: [
          "Start from {{L / L_☉ = (R / R_☉)^2 (T / T_☉)^4}} and solve for {{(R / R_☉)^2}}.",
          "Compute {{(R / R_☉)^2 = 0.01 / 2^4 = 0.01 / 16 = 6.25 * 10^(-4)}}, then take the square root!",
        ],
        explanation:
          "From {{(R / R_☉)^2 = (L / L_☉) / (T / T_☉)^4 = 0.01 / 16 = 6.25 * 10^(-4)}}, taking the square root gives {{R / R_☉ = 0.025}} (Earth-scale size!). Selecting {{6.25 * 10^(-4) R_☉}} forgets to take the square root, while {{0.050 R_☉}} squares *T* instead of raising *T* to the fourth power.",
      },
      {
        id: "e2-nuclear-stars-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Combine b ∝ L / d² with L ∝ R² T⁴ when T is equal",
        question:
          "Stars K and M have the exact same surface temperature ({{T_K = T_M}}). Star K has twice the radius of Star M ({{R_K = 2 R_M}}) and lies 4 times further from Earth ({{d_K = 4 d_M}}). What is the ratio of their apparent brightnesses {{b_K / b_M}}?",
        options: [
          "{{1.0}}",
          "{{0.25}}",
          "{{0.50}}",
          "{{0.125}}",
        ],
        answerIndex: 1,
        hints: [
          "First find the luminosity ratio at equal temperature: {{L_K / L_M = (R_K / R_M)^2 = 2^2 = 4}}.",
          "Now divide by the distance-squared factor: {{b_K / b_M = (L_K / L_M) / (d_K / d_M)^2}}.",
        ],
        explanation:
          "Equal temperatures give {{L_K / L_M = (R_K / R_M)^2 = 4}}. Applying the inverse-square brightness law gives {{b_K / b_M = 4 / 4^2 = 4 / 16 = 0.25}}. Getting 1.0 forgets to square the distance ratio ({{4 / 4}}), while 0.125 forgets to square the radius ratio ({{2 / 16}}).",
      },
      {
        id: "e2-nuclear-stars-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Combine L ∝ M^3.5 with b = L/(4πd²) for equal apparent brightness",
        question:
          "Main-sequence stars A and B have the exact same apparent brightness as seen from Earth ({{b_A = b_B}}), but Star A has four times the mass of Star B ({{M_A = 4.0 M_B}}). Using {{L ∝ M^3.5}}, what is the distance ratio {{d_A / d_B}}?",
        options: [
          "{{8.0}}",
          "{{16}}",
          "{{128}}",
          "{{11.3}}",
        ],
        answerIndex: 3,
        hints: [
          "First compute the luminosity ratio from mass: {{L_A / L_B = 4.0^3.5 = 4^3 * sqrt(4) = 128}}.",
          "Since {{b_A = b_B}}, {{L_A / d_A^2 = L_B / d_B^2}}, so {{d_A / d_B = sqrt(L_A / L_B)}}.",
        ],
        explanation:
          "Mass–luminosity gives {{L_A / L_B = 4.0^3.5 = 128}}. For identical apparent brightness, {{(d_A / d_B)^2 = L_A / L_B = 128}}, so {{d_A / d_B = sqrt(128) ≈ 11.3}}. Choosing 128 forgets to take the square root of the luminosity ratio, while 16 comes from using {{L ∝ M^4}} instead of {{M^3.5}} ({{sqrt(4^4) = 16}}).",
      },
    ],
  },
];
