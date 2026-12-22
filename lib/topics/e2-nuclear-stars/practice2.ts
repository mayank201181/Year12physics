import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — Nuclear Binding, Fission Reactors & Stellar Physics (SL)
  // ===========================================================================
  {
    id: "e2-nuclear-stars-p3",
    title: "Written Set 3 · Nuclear Binding, Fission & Stars",
    level: "SL",
    questions: [
      {
        id: "e2-nuclear-stars-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "binding-energy-decay",
        strategy: "Define mass defect, total binding energy, and E_B/A cleanly and link E_B/A to stability",
        marks: 3,
        question:
          "Distinguish between **mass defect**, **nuclear binding energy**, and **binding energy per nucleon**, and state which quantity measures nuclear stability.",
        hints: [
          "Compare the combined mass of separated free nucleons with the mass of the bound nucleus.",
          "Explain how dividing total binding energy by nucleon number *A* allows fair stability comparisons across small and large nuclei.",
        ],
        modelAnswer:
          "Mass defect ({{Δm}}) is the difference between the total mass of the separated free nucleons and the actual mass of the assembled nucleus: {{Δm = Z m_p + (A - Z) m_n - m_nucleus}}. Total nuclear binding energy ({{E_B = Δm c^2}}) is the minimum work needed to completely pull a nucleus apart into free protons and neutrons at infinity. Dividing this total by the nucleon number *A* gives binding energy per nucleon ({{E_B / A}}), which determines nuclear stability because a larger value means each nucleon sits in a deeper energy well and is more tightly bound.",
        markScheme: [
          {
            point: "Defines mass defect Δm as the mass difference between separated constituent nucleons and the bound nucleus.",
            keywords: ["separated", "difference", "assembled nucleus", "m_nucleus"],
          },
          {
            point: "Defines total nuclear binding energy E_B = Δmc² as minimum work required to completely separate a nucleus into free nucleons at infinity.",
            keywords: ["minimum work", "completely pull", "infinity", "mc^2"],
          },
          {
            point: "Identifies E_B / A (dividing by nucleon number A) as the stability measure — higher value means more tightly bound.",
            keywords: ["dividing", "tightly bound", "deeper energy well", "e_b / a"],
          },
        ],
        commonError:
          "Claiming that total binding energy E_B determines stability — uranium-235 has a far larger total E_B (~1784 MeV) than iron-56 (~492 MeV), yet iron-56 is much more stable because its E_B/A is higher.",
      },
      {
        id: "e2-nuclear-stars-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "binding-energy-decay",
        strategy: "Keep all 5 decimal places for Δm before converting u → MeV → J",
        marks: 4,
        question:
          "A nitrogen-14 nucleus (¹⁴₇N) has a nuclear mass of {{13.99923}} u. Given {{m_p = 1.00728}} u, {{m_n = 1.00867}} u, {{1 u = 931.5}} MeV c⁻², and {{1 MeV = 1.60 * 10^(-13)}} J, calculate (a) its mass defect in u, (b) its total binding energy in MeV, (c) its binding energy per nucleon in MeV, and (d) its total binding energy in joules.",
        hints: [
          "Count {{Z = 7}} protons and {{N = 14 - 7 = 7}} neutrons, keeping all five decimal places when subtracting.",
          "Multiply {{Δm}} by {{931.5}} MeV u⁻¹ for (b), divide by {{A = 14}} for (c), and multiply MeV by {{1.60 * 10^(-13)}} J MeV⁻¹ for (d).",
        ],
        modelAnswer:
          "(a) Total mass of 7 free protons and 7 free neutrons is {{7(1.00728) + 7(1.00867) = 7.05096 + 7.06069 = 14.11165}} u. Subtracting the bound mass gives {{Δm = 14.11165 - 13.99923 = 0.11242}} u. (b) Total binding energy is {{E_B = 0.11242 * 931.5 = 104.7}} MeV (or {{105}} MeV to 3 s.f.). (c) Dividing by {{A = 14}} nucleons gives {{E_B / A = 104.72 / 14 = 7.48}} MeV nucleon⁻¹. (d) Converting to SI units gives {{E_B = 104.72 * 1.60 * 10^(-13) = 1.68 * 10^(-11)}} J.",
        markScheme: [
          {
            point: "Computes separated nucleon mass 14.11165 u and mass defect Δm = 0.11242 u.",
            keywords: ["0.11242", "14.11165"],
          },
          {
            point: "Converts mass defect to total binding energy E_B = 104.7 MeV (accept 105 MeV).",
            keywords: ["104.7", "105 mev"],
          },
          {
            point: "Divides by A = 14 to obtain E_B / A = 7.48 MeV nucleon⁻¹.",
            keywords: ["7.48"],
          },
          {
            point: "Converts MeV to joules to obtain 1.68 × 10⁻¹¹ J.",
            keywords: ["1.68", "1.675", "10^(-11)"],
          },
        ],
        commonError:
          "Rounding masses to 3 significant figures before subtracting (which makes Δm badly wrong) or using 1.60 × 10⁻¹⁹ J (eV) instead of 1.60 × 10⁻¹³ J (MeV) in part (d).",
      },
      {
        id: "e2-nuclear-stars-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "binding-energy-decay",
        strategy: "Measure and subtract background first, then test paper, mm aluminium, and thick lead sequentially",
        marks: 4,
        question:
          "Describe an experimental procedure using a Geiger–Müller (GM) tube and absorber sheets to identify whether an unknown radioactive source emits α, β, and/or γ radiation, stating how background radiation is accounted for.",
        hints: [
          "What measurement must be recorded *before* bringing the unknown source near the detector?",
          "Specify the exact absorber (and typical thickness) that stops each type of radiation while keeping source–detector distance fixed.",
        ],
        modelAnswer:
          "First, with the source removed to a shielded safe, record the ambient count rate over several minutes to measure the background reading and subtract this average from all subsequent readings. Next, position the source a few centimetres (less than 5 cm) from the GM tube using tongs and record the corrected count rate. Place a thin sheet of paper between the source and detector: a significant drop confirms α-particles are present (stopped by paper). Then insert a few millimetres (e.g. 3–5 mm) of aluminium: a further large drop confirms β-radiation. Finally, insert several centimetres of dense lead: if a measurable count rate remained after aluminium and is noticeably attenuated by thick lead, γ-photons are also emitted.",
        markScheme: [
          {
            point: "Measures background count rate with source absent and subtracts it from all subsequent measurements.",
            keywords: ["removed", "subtract", "ambient"],
          },
          {
            point: "Inserts thin paper between the source and the nearby GM tube: a drop in count rate confirms α radiation. (Stating the ~5 cm distance is good practice but not required.)",
            keywords: ["paper", "5 cm"],
          },
          {
            point: "Inserts a few millimetres of aluminium: a further drop confirms β radiation.",
            keywords: ["aluminium", "aluminum", "millimetres", "mm"],
          },
          {
            point: "Inserts thick lead (several cm): attenuation of remaining signal beyond aluminium confirms γ radiation.",
            keywords: ["lead", "attenuated", "centimetres"],
          },
        ],
        commonError:
          "Placing the source 15 cm away from the GM tube (beyond the ~5 cm air range of α-particles, making α invisible) or forgetting to subtract background radiation before interpreting whether counts remain.",
      },
      {
        id: "e2-nuclear-stars-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "binding-energy-decay",
        strategy: "Link steep initial rise to extra strong-force neighbours and high-A decline to strong-force saturation vs Coulomb growth",
        marks: 3,
        question:
          "Explain, in terms of the competing nuclear forces, why the binding energy per nucleon curve rises steeply for light nuclei, flattens near {{A ≈ 56}}, and gently declines for very heavy nuclei.",
        hints: [
          "For very light nuclei, how does adding nucleons change the average number of immediate strong-force neighbours?",
          "Beyond A ≈ 60, contrast the **saturation** of the ~2–3 fm strong nuclear force with the long-range Coulomb repulsion between all proton pairs.",
        ],
        modelAnswer:
          "In very light nuclei, adding nucleons rapidly increases the number of immediate neighbours each nucleon interacts with via the attractive strong nuclear force, so binding energy per nucleon climbs steeply (with a sharp local spike at tightly bound ⁴He). Once a nucleus reaches roughly A ≈ 56–62, its radius exceeds the ~2–3 fm range of the strong force, so this attraction saturates and contributes a roughly constant binding energy per nucleon. Meanwhile, electrostatic repulsion between protons is infinite-range, meaning every added proton repels all other Z − 1 protons across the entire nucleus (scaling roughly as {{Z^2 / A^(1/3)}}), causing the net curve to slope gently downward for heavier nuclides.",
        markScheme: [
          {
            point: "In light nuclei, adding nucleons rapidly increases immediate strong-force neighbours, causing the steep rise.",
            keywords: ["neighbours", "neighbors", "rapidly increases", "local spike"],
          },
          {
            point: "Near A ≈ 56–62, the short-range (~2–3 fm) strong force saturates to a roughly constant contribution per nucleon.",
            keywords: ["saturates", "2–3 fm", "2-3 fm", "constant"],
          },
          {
            point: "Above Fe-56, infinite-range electrostatic/Coulomb repulsion grows cumulatively across all proton pairs, reducing net E_B / A.",
            keywords: ["infinite-range", "electrostatic", "coulomb", "cumulatively", "z^2"],
          },
        ],
        commonError:
          "Claiming that the strong nuclear force weakens or turns repulsive in heavy nuclei — it stays equally strong between adjacent nucleons, but saturates while cumulative Coulomb repulsion keeps growing.",
      },
      {
        id: "e2-nuclear-stars-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Multiply E_B/A by A for each bound nucleus (0 for free neutrons), subtract, convert to J, and identify KE of fragments",
        marks: 4,
        question:
          "In an induced uranium-235 fission pathway: ²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₄Xe + ⁹⁴₃₈Sr + 2 ¹₀n. The binding energies per nucleon are {{7.59}} MeV for ²³⁵U, {{8.29}} MeV for ¹⁴⁰Xe, and {{8.59}} MeV for ⁹⁴Sr. Calculate (a) the total binding energy of the reactants, (b) the total binding energy of the products, (c) the energy released per fission in MeV and in joules ({{1 MeV = 1.60 * 10^(-13)}} J), and (d) state the initial energy form carrying the largest share of this release.",
        hints: [
          "Remember that free neutrons (both the incoming neutron and the two emitted neutrons) have **zero** nuclear binding energy.",
          "Compute {{Q = Σ E_(B,products) - Σ E_(B,reactants)}} before converting MeV to joules.",
        ],
        modelAnswer:
          "(a) Since the incoming free neutron has zero binding energy, total reactant binding energy is {{E_in = 235 * 7.59 = 1783.65}} MeV (≈ {{1784}} MeV). (b) Ignoring the two unbound emitted neutrons, total product binding energy is {{E_out = 140 * 8.29 + 94 * 8.59 = 1160.60 + 807.46 = 1968.06}} MeV (≈ {{1968}} MeV). (c) Energy released is {{Q = E_out - E_in = 1968.06 - 1783.65 = 184.4}} MeV (≈ {{184}} MeV), which in joules equals {{184.41 * 1.60 * 10^(-13) = 2.95 * 10^(-11)}} J. (d) Roughly 80–85% of this energy appears immediately as kinetic energy of the two heavy fission fragment nuclei (¹⁴⁰Xe and ⁹⁴Sr).",
        markScheme: [
          {
            point: "Calculates reactant total binding energy E_in = 235 × 7.59 = 1783.65 MeV (accept 1784 MeV), with 0 for free neutron.",
            keywords: ["1783.65", "1784"],
          },
          {
            point: "Calculates product total binding energy E_out = 140 × 8.29 + 94 × 8.59 = 1968.06 MeV (accept 1968 MeV).",
            keywords: ["1968.06", "1968"],
          },
          {
            point: "Finds energy released Q = 184 MeV (184.4 MeV) and converts to 2.95 × 10⁻¹¹ J.",
            keywords: ["184", "2.95"],
          },
          {
            point: "States that the largest fraction (~80–85%) initially appears as kinetic energy of the two fission fragments.",
            keywords: ["kinetic energy", "fission fragment", "fragments"],
          },
        ],
        commonError:
          "Subtracting the product BE from the reactant BE (the wrong order, which gives a negative energy) or claiming most fission energy initially leaves as gamma rays rather than kinetic energy of the two recoiling fragments.",
      },
      {
        id: "e2-nuclear-stars-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Define critical mass via surface-to-volume neutron leakage, then contrast 1 vs >1 secondary fission per event",
        marks: 4,
        question:
          "Explain the terms **critical mass**, **controlled chain reaction**, and **uncontrolled chain reaction** in uranium-235 fission, and explain why a small sub-critical sphere of pure ²³⁵U cannot sustain a chain reaction.",
        hints: [
          "Compare how neutron production (∝ volume {{r^3}}) scales against neutron escape through the boundary (∝ surface area {{r^2}}).",
          "Specify the exact average number of emitted neutrons per fission that go on to trigger further fissions in a power reactor versus a nuclear weapon.",
        ],
        modelAnswer:
          "Critical mass is the minimum mass (for a given geometry) of fissile material required to sustain a self-continuing fission chain reaction. In a small sub-critical sphere, the surface-area-to-volume ratio ({{3 / r}}) is too large, so too many emitted neutrons leak out through the exterior surface before colliding with another ²³⁵U nucleus, causing the reaction to die out. In a controlled chain reaction (as inside a nuclear power reactor), control rods regulate neutron flux so that on average exactly one neutron per fission triggers a subsequent fission, keeping thermal power constant. In an uncontrolled chain reaction (a nuclear weapon), more than one neutron per fission induces further fissions, driving exponential power growth within microseconds.",
        markScheme: [
          {
            point: "Defines critical mass as the minimum mass (and geometry) of fissile fuel needed for a self-sustaining chain reaction.",
            keywords: ["minimum mass", "self-sustaining", "self-continuing"],
          },
          {
            point: "Explains that a small sphere has too large a surface-area-to-volume ratio, allowing too many neutrons to escape before hitting another U-235 nucleus.",
            keywords: ["surface-area-to-volume", "surface", "escape", "leak"],
          },
          {
            point: "Controlled chain reaction (power reactor): on average exactly one neutron per fission causes another fission, maintaining steady power.",
            keywords: ["exactly one", "power reactor", "steady", "constant"],
          },
          {
            point: "Uncontrolled chain reaction (weapon): more than one neutron per fission causes further fissions, producing exponential growth.",
            keywords: ["more than one", "exponential", "weapon"],
          },
        ],
        commonError:
          "Writing that a sub-critical mass fails because uranium atoms are too far apart — density is identical, and failure occurs specifically because the high surface-to-volume ratio lets too many neutrons escape.",
      },
      {
        id: "e2-nuclear-stars-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "nuclear-fission",
        strategy: "Connect inherited high N/Z ratio to β⁻/γ decay, name Pu-239 from U-238 capture, and outline pond→vitrification→geological storage",
        marks: 3,
        question:
          "Spent fuel rods removed from a uranium fission reactor are intensely radioactive at first and remain hazardous for many thousands of years. Explain why fission fragments emit predominantly β⁻ and γ radiation, identify one long-lived transuranic isotope produced in the fuel, and outline how high-level waste is safely managed.",
        hints: [
          "Compare the neutron-to-proton ratio of heavy ²³⁵U with that needed by stable medium-mass nuclei.",
          "Recall what forms when ²³⁸U captures a neutron and undergoes two β⁻ decays, and list the three standard storage stages from the guide.",
        ],
        modelAnswer:
          "Heavy ²³⁵U has a high neutron-to-proton ratio (~1.55), so its medium-mass fission fragments (such as ¹³⁷Cs and ⁹⁰Sr) inherit far too many neutrons for their smaller proton numbers; they therefore stabilize through intense β⁻ decay (turning excess neutrons into protons) accompanied by γ-rays from excited daughter states. In addition, neutron capture by ²³⁸U followed by β⁻ decays produces long-lived transuranic plutonium-239 (²³⁹Pu). High-level waste is first stored underwater in cooling ponds for years to remove decay heat and shield radiation, then vitrified inside solid glass blocks sealed in corrosion-resistant canisters for permanent isolation in deep geological repositories.",
        markScheme: [
          {
            point: "Explains that fission fragments inherit too many neutrons (excessive N/Z ratio) for their lower Z, causing intense β⁻ and γ emission.",
            keywords: ["too many neutrons", "neutron-to-proton", "excess neutrons", "n/z"],
          },
          {
            point: "Identifies plutonium-239 (²³⁹Pu) formed via neutron capture in ²³⁸U.",
            keywords: ["plutonium", "239pu", "²³⁹pu", "pu-239"],
          },
          {
            point: "Outlines how the waste is managed, with at least two of: cooling ponds, vitrification in glass / sealed canisters, deep geological repositories.",
            keywords: ["cooling ponds", "vitrified", "vitrification", "geological"],
          },
        ],
        commonError:
          "Stating that spent fuel is dangerous mainly because of leftover ²³⁵U — fresh ²³⁵U is only weakly α-active, whereas the extreme hazard comes from intensely β⁻/γ-active fission fragments and long-lived transuranics like ²³⁹Pu.",
      },
      {
        id: "e2-nuclear-stars-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fusion-stars-hr",
        strategy: "Balance inward gravity with outward radiation + thermal gas pressure, then trace core contraction/heating when fusion drops",
        marks: 3,
        question:
          "Explain how a main-sequence star like the Sun remains in stable **hydrostatic equilibrium** for billions of years, and predict what happens to its core if the nuclear fusion rate suddenly decreases.",
        hints: [
          "Name both the inward force trying to compress the star and the two outward pressures opposing it.",
          "If outward pressure drops below gravity, does the core expand or compress — and how does compression affect core temperature?",
        ],
        modelAnswer:
          "Throughout the main sequence, the enormous inward gravitational attraction pulling stellar gas toward the centre is precisely balanced by outward radiation pressure (from high-energy fusion photons) combined with outward thermal gas pressure from the hot plasma. If the core fusion rate suddenly drops, outward radiation pressure weakens and gravity temporarily dominates. Consequently, the stellar core contracts inward, converting gravitational potential energy into thermal energy so that core temperature and density rise — which restores the fusion rate during the main sequence (or ignites higher-temperature burning once fuel is exhausted).",
        markScheme: [
          {
            point: "Identifies inward gravitational pull/attraction trying to collapse the stellar gas.",
            keywords: ["gravitational", "gravity", "inward"],
          },
          {
            point: "Identifies outward radiation pressure from fusion (with or without thermal gas pressure) balancing gravity.",
            keywords: ["radiation pressure", "thermal gas pressure", "gas pressure", "outward"],
          },
          {
            point: "Predicts that if fusion drops, gravity dominates so the core contracts and heats up (raising temperature/density).",
            keywords: ["contracts", "compresses", "heats up", "temperature"],
          },
        ],
        commonError:
          "Naming only 'gas pressure' while omitting outward radiation pressure from core fusion, or assuming the core cools down instead of heating up when gravity compresses it.",
      },
      {
        id: "e2-nuclear-stars-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Halve peak-to-peak angle for p, convert d to m, apply Wien's law, L = 4πd²b, and Stefan–Boltzmann for R",
        marks: 4,
        question:
          "Over six months, a nearby orange star shows a total **peak-to-peak angular shift** of {{0.200}} arcsec against distant stars. Its blackbody spectrum peaks at {{λ_max = 580}} nm and its apparent brightness at Earth is {{b = 2.50 * 10^(-9)}} W m⁻². Using {{1 pc = 3.09 * 10^16}} m, {{λ_max T = 2.90 * 10^(-3)}} m K, and {{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴, calculate (a) its distance in parsecs and metres, (b) its surface temperature *T*, (c) its luminosity *L*, and (d) its radius *R*.",
        hints: [
          "Halve the 6-month peak-to-peak shift first: {{p = 0.200 / 2 = 0.100}} arcsec, then convert {{d}} from parsecs to metres before finding *L*.",
          "Once *L* and *T* are known, rearrange {{L = 4 pi R^2 σ T^4}} to solve for {{R = sqrt(L / (4 pi σ T^4))}}.",
        ],
        modelAnswer:
          "(a) The annual parallax angle is half the 6-month shift: {{p = 0.200 / 2 = 0.100}} arcsec, giving {{d = 1 / 0.100 = 10.0}} pc = {{10.0 * 3.09 * 10^16 = 3.09 * 10^17}} m. (b) By Wien's displacement law, {{T = (2.90 * 10^(-3)) / (580 * 10^(-9)) = 5000}} K. (c) Rearranging apparent brightness gives {{L = 4 pi d^2 b = 4 pi (3.09 * 10^17)^2 (2.50 * 10^(-9)) = 3.00 * 10^27}} W. (d) From Stefan–Boltzmann's law, {{R = sqrt(L / (4 pi σ T^4)) = sqrt((3.00 * 10^27) / (4 pi * 5.67 * 10^(-8) * 5000^4)) = sqrt(6.74 * 10^18) = 2.60 * 10^9}} m.",
        markScheme: [
          {
            point: "Halves 0.200 arcsec to p = 0.100 arcsec, finding d = 10.0 pc = 3.09 × 10¹⁷ m.",
            keywords: ["0.100", "10.0 pc", "3.09"],
          },
          {
            point: "Uses Wien's law to calculate T = 5000 K.",
            keywords: ["5000"],
          },
          {
            point: "Applies L = 4πd²b with d in metres to obtain L = 3.00 × 10²⁷ W.",
            keywords: ["3.00", "10^27", "10²⁷"],
          },
          {
            point: "Applies Stefan–Boltzmann to find R = 2.60 × 10⁹ m.",
            keywords: ["2.60", "2.59", "10^9", "10⁹"],
          },
        ],
        commonError:
          "Using the full 0.200 arcsec shift instead of halving it to 0.100 arcsec (making d half as large and L four times too small), or substituting d in parsecs directly into L = 4πd²b.",
      },
      {
        id: "e2-nuclear-stars-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "fusion-stars-hr",
        strategy: "Specify logarithmic axes with inverted T, locate all four regions, and derive diagonal constant-R lines",
        marks: 4,
        question:
          "Describe the axes and four primary stellar regions of a standard **Hertzsprung–Russell (HR) diagram**, and explain how lines of constant stellar radius reveal the relative sizes of white dwarfs and red supergiants.",
        hints: [
          "State both the scale (logarithmic!) and direction of each axis — especially the horizontal temperature axis!",
          "Use {{L = 4 pi R^2 σ T^4}} to show which way constant-radius diagonals tilt when *T* increases to the left.",
        ],
        modelAnswer:
          "An HR diagram uses logarithmic scales on both axes: stellar luminosity ({{L / L_☉}}) increases upward on the vertical axis, while surface temperature *T* increases to the **left** on the inverted horizontal axis (hot blue O/B stars left, cool red K/M stars right). Its four primary populations are the diagonal Main Sequence running from top-left to bottom-right, Red Giants in the upper-right, luminous Supergiants across the very top, and hot dim White Dwarfs in the bottom-left. Because {{L = 4 pi R^2 σ T^4}}, holding radius *R* fixed forces *L* to rise rapidly with *T*, so lines of constant radius slope diagonally from top-left to bottom-right with *R* growing toward the upper-right. Consequently, upper-right red supergiants possess enormous radii (up to ~1000 {{R_☉}}) despite cool surfaces, whereas bottom-left white dwarfs have tiny Earth-scale radii (~0.01 {{R_☉}}) despite extreme temperatures.",
        markScheme: [
          {
            point: "Describes logarithmic axes: luminosity (L / L_☉) increasing upward and surface temperature T increasing to the LEFT.",
            keywords: ["logarithmic", "left", "inverted"],
          },
          {
            point: "Correctly locates all four regions: Main Sequence (diagonal), Red Giants (upper-right), Supergiants (very top), White Dwarfs (bottom-left).",
            keywords: ["main sequence", "red giants", "supergiants", "bottom-left"],
          },
          {
            point: "Uses L = 4πR²σT⁴ to explain constant-radius lines slope diagonally top-left to bottom-right, increasing toward upper-right.",
            keywords: ["top-left to bottom-right", "upper-right", "t^4", "t⁴"],
          },
          {
            point: "Contrasts enormous radii of cool upper-right red supergiants (~1000 R_☉) with tiny radii of hot bottom-left white dwarfs (~0.01 R_☉).",
            keywords: ["enormous", "1000", "0.01", "tiny"],
          },
        ],
        commonError:
          "Plotting surface temperature increasing to the right like a normal graph — this flips the Main Sequence, places white dwarfs in the wrong corner, and reverses the slope of constant-radius diagonals.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — HL Decay Calculus, Neutrinos, Reactors & Astrophysics
  // ===========================================================================
  {
    id: "e2-nuclear-stars-p4",
    title: "Written Set 4 · HL Decay Calculus & Astrophysics",
    level: "HL",
    questions: [
      {
        id: "e2-nuclear-stars-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "binding-energy-decay",
        strategy: "Systematically compare nuclear trigger, nucleon equation, A/Z changes, and emitted neutrino type",
        marks: 4,
        question:
          "Compare and contrast β⁻ decay and β⁺ decay in terms of the nuclear instability that causes each mode, the underlying nucleon transformation, the resulting changes in *A* and *Z*, and the neutral lepton emitted.",
        hints: [
          "State which process occurs in neutron-rich nuclei versus proton-rich nuclei.",
          "Check lepton number conservation carefully to pair e⁻ with ν̄_e and e⁺ with ν_e.",
        ],
        modelAnswer:
          "Beta-minus decay occurs in nuclei that are excessively neutron-rich, whereas beta-plus decay occurs in nuclei that are excessively proton-rich. Inside the nucleus, β⁻ transforms a neutron into a proton ({{n -> p + e^- +}} ν̄_e), while β⁺ transforms a proton into a neutron ({{p -> n + e^+ +}} ν_e). Both modes leave nucleon number *A* completely unchanged, but they shift atomic number in opposite directions: β⁻ increases *Z* by 1 whereas β⁺ decreases *Z* by 1. To conserve electron lepton number, β⁻ emits an electron antineutrino (ν̄_e) alongside the negatively charged electron, whereas β⁺ emits an electron neutrino (ν_e) alongside the positively charged positron.",
        markScheme: [
          {
            point: "Identifies β⁻ as occurring in neutron-rich nuclei and β⁺ in proton-rich nuclei.",
            keywords: ["neutron-rich", "proton-rich"],
          },
          {
            point: "Writes both nucleon transformations: n → p + e⁻ + ν̄_e and p → n + e⁺ + ν_e.",
            keywords: ["n -> p", "p -> n", "neutron into a proton", "proton into a neutron"],
          },
          {
            point: "States A is unchanged in both modes, while Z increases by 1 in β⁻ and decreases by 1 in β⁺.",
            keywords: ["unchanged", "+1", "-1"],
          },
          {
            point: "Distinguishes electron antineutrino (ν̄_e) in β⁻ from electron neutrino (ν_e) in β⁺ to conserve lepton number.",
            keywords: ["antineutrino", "neutrino", "lepton number"],
          },
        ],
        commonError:
          "Swapping the neutrino and antineutrino (writing ν_e for β⁻ decay) — remember that e⁻ (+1 lepton) pairs with ν̄_e (−1 lepton), while e⁺ (−1 lepton) pairs with ν_e (+1 lepton).",
      },
      {
        id: "e2-nuclear-stars-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Define λ precisely, link constancy of λ to memorylessness, and contrast nuclear MeV scale with thermal/chemical eV scale",
        marks: 3,
        question:
          "Define the **decay constant** {{λ}}, and explain why radioactive decay is both **memoryless** (independent of how old a nucleus is) and unaffected by heating or chemical bonding.",
        hints: [
          "Quote the exact probability-per-unit-time definition of {{λ}} for a single nucleus.",
          "Compare the energy scale of nuclear binding (~MeV) with thermal vibrations (~0.03 eV) and chemical bonds (~eV).",
        ],
        modelAnswer:
          "The decay constant {{λ}} is the probability of decay of a single undecayed nucleus per unit time (measured in s⁻¹). Because radioactive decay is fundamentally random and {{λ}} stays strictly constant for a given nuclide, an individual nucleus does not 'age' — a surviving nucleus that has existed for thousands of years has the exact same decay probability in the next second as a freshly formed one, making the process memoryless. Furthermore, decay is spontaneous because nuclear binding energies (~MeV) are millions of times larger than thermal kinetic energies (~0.03 eV) or outer-electron chemical bonding energies (~eV), so temperature, pressure, and chemical state cannot influence the nucleus.",
        markScheme: [
          {
            point: "Defines λ as the probability of decay of a single nucleus per unit time.",
            keywords: ["probability", "single", "per unit time"],
          },
          {
            point: "Links constant λ / random decay to memorylessness: a nucleus does not age and has the same chance of decaying next second regardless of past survival.",
            keywords: ["does not 'age'", "age", "same decay probability", "constant"],
          },
          {
            point: "Explains spontaneity by contrasting nuclear energy scale (~MeV) with tiny thermal (~0.03 eV) and chemical (~eV) energies.",
            keywords: ["mev", "spontaneous", "millions of times"],
          },
        ],
        commonError:
          "Defining λ as 'the fraction of nuclei that decay per second' without specifying a short time interval / single-nucleus probability — for large λt, the fraction decaying in 1 s is 1 − e^(−λ), not λ.",
      },
      {
        id: "e2-nuclear-stars-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Convert T_½ to seconds for λ (s⁻¹) and A_0 (Bq), then distinguish remaining N from decayed N_0 − N",
        marks: 4,
        question:
          "A freshly prepared sample of sodium-24 ({{T_½ = 15.0}} hours) contains {{N_0 = 6.00 * 10^14}} undecayed nuclei. Calculate (a) its decay constant {{λ}} in s⁻¹, (b) its initial activity {{A_0}} in MBq, (c) the number of undecayed nuclei remaining after {{40.0}} hours, and (d) the number of nuclei that have **decayed** during those {{40.0}} hours.",
        hints: [
          "Convert {{15.0}} hours into seconds ({{15.0 * 3600 = 5.40 * 10^4}} s) before applying {{λ = ln(2) / T_½}}.",
          "Inside {{e^(-λ t)}}, you can keep hours consistently: {{λ t = ln(2) * (40.0 / 15.0)}}; then subtract *N* from {{N_0}} for part (d).",
        ],
        modelAnswer:
          "(a) Converting half-life to seconds gives {{T_½ = 15.0 * 3600 = 5.40 * 10^4}} s, so {{λ = ln(2) / (5.40 * 10^4) = 1.28 * 10^(-5)}} s⁻¹. (b) Initial activity is {{A_0 = λ N_0 = (1.2836 * 10^(-5))(6.00 * 10^14) = 7.70 * 10^9}} Bq = {{7700}} MBq (or {{7.70 * 10^3}} MBq). (c) After {{40.0}} h, {{λ t = ln(2) * (40.0 / 15.0) = 1.8484}}, so remaining nuclei {{N = (6.00 * 10^14) e^(-1.8484) = 9.45 * 10^13}}. (d) The number that decayed is {{N_0 - N = 6.00 * 10^14 - 9.45 * 10^13 = 5.06 * 10^14}} nuclei.",
        markScheme: [
          {
            point: "Converts T_½ to 5.40 × 10⁴ s and computes λ = 1.28 × 10⁻⁵ s⁻¹.",
            keywords: ["1.28", "5.40"],
          },
          {
            point: "Computes A_0 = λN_0 = 7.70 × 10⁹ Bq = 7700 MBq (or 7.70 × 10³ MBq).",
            keywords: ["7700", "7.70"],
          },
          {
            point: "Evaluates N = N_0 e^(−λt) = 9.45 × 10¹³ undecayed nuclei remaining.",
            keywords: ["9.45"],
          },
          {
            point: "Subtracts N from N_0 to obtain 5.06 × 10¹⁴ decayed nuclei (accept 5.05 × 10¹⁴).",
            keywords: ["5.06", "5.05"],
          },
        ],
        commonError:
          "Plugging λ in h⁻¹ directly into A = λN and labelling the answer 'Bq' (which strictly requires λ in s⁻¹), or leaving N instead of N₀ − N as the decayed count.",
      },
      {
        id: "e2-nuclear-stars-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Linearize A = A_0 e^(−λt) with natural logs, exponentiate y-intercept, and drop minus sign on gradient",
        marks: 4,
        question:
          "An experiment tracks the corrected activity *A* (in Bq) of an unknown isotope over time *t* (in minutes). A best-fit line of {{ln(A)}} against *t* passes through {{(0, 6.21)}} and {{(25.0, 3.71)}}. (a) Show why plotting {{ln(A)}} against *t* produces a straight line, (b) determine the initial activity {{A_0}}, (c) find the decay constant {{λ}} in both min⁻¹ and s⁻¹, and (d) calculate the half-life {{T_½}} in minutes.",
        hints: [
          "Take natural logarithms of {{A = A_0 e^(-λ t)}} and compare directly with {{y = c + m x}}.",
          "Remember {{A_0 = e^(y-intercept)}} (NOT {{6.21}} Bq and NOT {{10^6.21}} Bq!), and drop the minus sign when quoting positive {{λ}}.",
        ],
        modelAnswer:
          "(a) Taking the natural logarithm of {{A = A_0 e^(-λ t)}} yields {{ln(A) = ln(A_0) - λ t}}, which has linear form {{y = c + m x}} with y-intercept {{ln(A_0)}} and constant negative gradient {{-λ}}. (b) From the y-intercept {{ln(A_0) = 6.21}}, initial activity is {{A_0 = e^6.21 = 498}} Bq. (c) The gradient is {{m = (3.71 - 6.21) / (25.0 - 0) = -2.50 / 25.0 = -0.100}} min⁻¹, so {{λ = 0.100}} min⁻¹ = {{0.100 / 60 = 1.67 * 10^(-3)}} s⁻¹. (d) Half-life is {{T_½ = ln(2) / 0.100 = 6.93}} minutes.",
        markScheme: [
          {
            point: "Derives ln(A) = ln(A_0) − λt and identifies y-intercept ln(A_0) and gradient −λ.",
            keywords: ["ln(a_0)", "gradient", "-λ", "linear"],
          },
          {
            point: "Exponentiates y-intercept: A_0 = e^6.21 = 498 Bq.",
            keywords: ["498", "e^6.21"],
          },
          {
            point: "Finds gradient −0.100 min⁻¹, giving λ = 0.100 min⁻¹ and 1.67 × 10⁻³ s⁻¹.",
            keywords: ["0.100", "1.67"],
          },
          {
            point: "Calculates T_½ = ln(2) / 0.100 = 6.93 minutes.",
            keywords: ["6.93"],
          },
        ],
        commonError:
          "Quoting λ as a negative number (−0.100 min⁻¹) instead of dropping the minus sign, or reading A_0 directly as 6.21 Bq instead of taking e^6.21.",
      },
      {
        id: "e2-nuclear-stars-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "decay-law-hl",
        strategy: "Use N = (m/M)N_A, λ = A/N, and T_½ = ln(2)/λ for ultra-long-lived nuclides",
        marks: 4,
        question:
          "A pure {{2.00}} g sample of potassium-40 (molar mass {{M = 40.0}} g mol⁻¹, {{N_A = 6.02 * 10^23}} mol⁻¹) has a measured activity of {{5.20 * 10^5}} Bq. Calculate (a) the number of ⁴⁰K nuclei *N*, (b) its decay constant {{λ}} in s⁻¹, (c) its half-life {{T_½}} in years (taking {{1 yr = 3.16 * 10^7}} s), and (d) explain why this method must be used rather than plotting {{ln(A)}} vs *t* over one week.",
        hints: [
          "Calculate moles {{n = m / M = 2.00 / 40.0 = 0.0500}} mol, multiply by {{N_A}} for *N*, then compute {{λ = A / N}}.",
          "Think about how much the activity of a billion-year isotope actually decreases over a single week!",
        ],
        modelAnswer:
          "(a) Number of ⁴⁰K nuclei is {{N = (2.00 / 40.0)(6.02 * 10^23) = 0.0500 * 6.02 * 10^23 = 3.01 * 10^22}}. (b) Using {{A = λ N}}, the decay constant is {{λ = (5.20 * 10^5) / (3.01 * 10^22) = 1.73 * 10^(-17)}} s⁻¹. (c) Half-life is {{T_½ = ln(2) / (1.728 * 10^(-17)) = 4.01 * 10^16}} s, which equals {{(4.01 * 10^16) / (3.16 * 10^7) = 1.27 * 10^9}} years. (d) Because {{T_½}} is over a billion years, the activity changes by a negligible fraction (~{{10^(-11)}}) in one week — completely masked by random statistical fluctuations, so a {{ln(A)}} vs *t* plot would appear completely flat with zero measurable slope.",
        markScheme: [
          {
            point: "Calculates N = (2.00 / 40.0) × 6.02 × 10²³ = 3.01 × 10²² nuclei.",
            keywords: ["3.01", "10^22", "10²²"],
          },
          {
            point: "Computes λ = A / N = 1.73 × 10⁻¹⁷ s⁻¹.",
            keywords: ["1.73", "1.728", "10^(-17)"],
          },
          {
            point: "Calculates T_½ = 4.01 × 10¹⁶ s and converts to 1.27 × 10⁹ years.",
            keywords: ["1.27", "4.01"],
          },
          {
            point: "Explains that over a week the fractional drop in activity is negligible / masked by statistical noise, giving no measurable gradient.",
            keywords: ["negligible", "flat", "fluctuations", "no measurable"],
          },
        ],
        commonError:
          "Forgetting to divide by the molar mass 40.0 g mol⁻¹ when finding N, or failing to convert T_½ from seconds into years by dividing by 3.16 × 10⁷ s yr⁻¹.",
      },
      {
        id: "e2-nuclear-stars-p4-q06",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "decay-law-hl",
        strategy: "Use 2 equations (momentum + energy) for 2 unknown speeds in 2-body decay, then add the 3rd body (ν̄_e)",
        marks: 4,
        question:
          "Apply conservation of linear momentum and conservation of energy to a stationary parent nucleus undergoing β⁻ decay to explain why a **two-body** decay (parent → daughter + e⁻) would force every emitted β⁻ electron to have a single fixed kinetic energy, and explain how Wolfgang Pauli's hypothesis resolves the conflict with experiment.",
        hints: [
          "Write down {{p_daughter = p_e}} and {{E_k(daughter) + E_k(e) = Q}}: with only two unknowns, how many solutions exist?",
          "Describe what experiments actually observe (continuous spectrum from 0 to {{E_max}}) and state the properties of the third particle Pauli proposed.",
        ],
        modelAnswer:
          "If a parent nucleus decays at rest into only two bodies (daughter + β⁻ electron), conservation of momentum requires equal and opposite momenta ({{p_d = p_e}}), while conservation of energy requires {{E_(k,d) + E_(k,e) = Q}} (the fixed energy release from the mass defect). Because these two simultaneous equations contain only two unknown speeds (or kinetic energies), both values are uniquely fixed, predicting every β⁻ electron should emerge at one sharp energy {{E_max}}. Experimentally, however, β⁻ electrons display a continuous kinetic energy distribution ranging from 0 up to {{E_max}}. In 1930 Pauli resolved this paradox by proposing a third, electrically neutral, nearly massless particle — the electron antineutrino (ν̄_e) — which shares the released energy, momentum, and spin freely with the electron so that {{E_β + E_ν ≈ E_max}}.",
        markScheme: [
          {
            point: "Applies momentum conservation from rest: daughter and electron must carry equal and opposite momenta (p_d = p_e).",
            keywords: ["equal and opposite", "p_d = p_e", "momentum"],
          },
          {
            point: "Combines with energy conservation (E_k,d + E_k,e = Q): two equations for two unknowns uniquely fix the electron's kinetic energy to one discrete value.",
            keywords: ["uniquely fixed", "two simultaneous", "one sharp", "discrete"],
          },
          {
            point: "States experimental contradiction: β⁻ electrons actually show a continuous kinetic energy spectrum from 0 up to E_max.",
            keywords: ["continuous", "e_max", "0 up to"],
          },
          {
            point: "Explains that a third particle, the electron antineutrino (ν̄_e), shares the released energy and momentum with the electron (E_β + E_ν ≈ E_max), so β⁻ energies can vary. (Neutral and nearly massless: good extra detail, not required. Spin need not be mentioned.)",
            keywords: ["antineutrino", "neutral", "nearly massless", "shares"],
          },
        ],
        commonError:
          "Claiming the heavy daughter nucleus simply absorbs random amounts of energy in a two-body decay — momentum conservation strictly forbids variable sharing between only two particles.",
      },
      {
        id: "e2-nuclear-stars-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "nuclear-fission",
        strategy: "Divide P_elec by η for P_th, divide by Q (in J) for fission rate, multiply by m_U and seconds/year, subtract for waste heat",
        marks: 4,
        question:
          "A nuclear power station delivers {{960}} MW of **electrical** power continuously at {{32.0}}% overall efficiency. Each ²³⁵U fission releases {{200}} MeV ({{1 MeV = 1.60 * 10^(-13)}} J), and one ²³⁵U nucleus has mass {{235 * 1.661 * 10^(-27)}} kg. Calculate (a) the thermal power {{P_th}} of the reactor core in MW, (b) the number of fissions occurring per second, (c) the total mass of ²³⁵U fissioned in one year ({{3.16 * 10^7}} s), and (d) the rate at which waste thermal energy is rejected to the cooling water.",
        hints: [
          "Thermal power must exceed electrical power: {{P_th = P_elec / η = 960 / 0.320}} MW.",
          "Convert {{200}} MeV to joules ({{3.20 * 10^(-11)}} J) before finding the fission rate, and compute {{P_waste = P_th - P_elec}}.",
        ],
        modelAnswer:
          "(a) Required core thermal power is {{P_th = P_elec / η = 960 / 0.320 = 3000}} MW ({{3.00 * 10^9}} W). (b) Energy per fission is {{Q = 200 * 1.60 * 10^(-13) = 3.20 * 10^(-11)}} J, so the fission rate is {{R = (3.00 * 10^9) / (3.20 * 10^(-11)) = 9.38 * 10^19}} fissions s⁻¹. (c) Mass of one ²³⁵U nucleus is {{m_U = 235 * 1.661 * 10^(-27) = 3.903 * 10^(-25)}} kg, giving yearly fuel mass {{m = R * m_U * t = (9.375 * 10^19)(3.903 * 10^(-25))(3.16 * 10^7) = 1.16 * 10^3}} kg (1.16 tonnes). (d) Waste thermal power rejected to cooling water is {{P_waste = 3000 - 960 = 2040}} MW (2.04 GW).",
        markScheme: [
          {
            point: "Divides electrical power by efficiency: P_th = 960 / 0.320 = 3000 MW (3.00 × 10⁹ W).",
            keywords: ["3000", "3.00 * 10^9"],
          },
          {
            point: "Converts 200 MeV to 3.20 × 10⁻¹¹ J and calculates fission rate 9.38 × 10¹⁹ s⁻¹ (accept 9.375 × 10¹⁹).",
            keywords: ["9.38", "9.375", "3.20"],
          },
          {
            point: "Multiplies rate × nuclear mass × 3.16 × 10⁷ s to find 1.16 × 10³ kg (1160 kg / 1.16 tonnes) of U-235 per year.",
            keywords: ["1.16", "1156", "1160"],
          },
          {
            point: "Computes waste heat rejection rate P_waste = 3000 − 960 = 2040 MW (2.04 GW).",
            keywords: ["2040", "2.04"],
          },
        ],
        commonError:
          "Multiplying 960 MW by 0.320 instead of dividing (giving a thermal power smaller than the electrical output!), or computing waste heat as 68% of 960 MW instead of 68% of 3000 MW.",
      },
      {
        id: "e2-nuclear-stars-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "nuclear-fission",
        strategy: "Evaluate 4mM/(m+M)² for M = 1, 12, 208 u, interpret elastic rebound, and explain thermal neutron capture cross-section",
        marks: 4,
        question:
          "In a head-on elastic collision between a fast neutron of mass {{m = 1}} u and a stationary moderator nucleus of mass *M*, the fraction of the neutron's kinetic energy transferred is {{f = 4 m M / (m + M)^2}}. (a) Calculate *f* as a percentage for hydrogen-1 ({{M = 1}} u), carbon-12 ({{M = 12}} u), and lead-208 ({{M = 208}} u). (b) Use your values to justify why water and graphite are effective moderators whereas lead is ineffective, and explain why slowing neutrons to thermal speeds (~{{0.025}} eV) increases ²³⁵U fission probability.",
        hints: [
          "Substitute {{m = 1}} with {{M = 1}}, {{12}}, and {{208}} carefully into {{4 m M / (m + M)^2}}.",
          "Remember that slower thermal neutrons have a longer de Broglie wavelength and longer interaction time near a ²³⁵U nucleus.",
        ],
        modelAnswer:
          "(a) For hydrogen-1 ({{M = 1}} u): {{f = 4(1)(1) / (1 + 1)^2 = 1.00}} (**100%**). For carbon-12 ({{M = 12}} u): {{f = 4(1)(12) / (1 + 12)^2 = 48 / 169 = 0.284}} (**28.4%**). For lead-208 ({{M = 208}} u): {{f = 4(1)(208) / (1 + 208)^2 = 832 / 43681 = 0.0190}} (**1.90%**). (b) Light nuclei with masses comparable to a neutron transfer a huge share of kinetic energy in every elastic collision, rapidly thermalizing neutrons in water (containing ¹H) or graphite (¹²C); off heavy lead-208, neutrons simply rebound with 98% of their original kinetic energy intact. Slowing neutrons down to ~0.025 eV lengthens their de Broglie wavelength and increases the time spent close to a ²³⁵U nucleus, giving a dramatically larger nuclear capture cross-section to form unstable ²³⁶U*.",
        markScheme: [
          {
            point: "Calculates f = 100% (1.00) for ¹H and 28.4% (0.284) for ¹²C.",
            keywords: ["100%", "28.4"],
          },
          {
            point: "Calculates f = 1.90% (0.0190) for ²⁰⁸Pb.",
            keywords: ["1.90", "1.9%", "0.019"],
          },
          {
            point: "Justifies light moderators via high elastic KE transfer per collision vs negligible energy loss / elastic rebound off heavy lead.",
            keywords: ["rebound", "comparable", "98%", "rapidly thermalizing"],
          },
          {
            point: "Explains thermal capture: slower speed gives longer de Broglie wavelength / longer time near U-235 and vastly larger capture cross-section.",
            keywords: ["de broglie", "cross-section", "longer", "236u", "²³⁶u"],
          },
        ],
        commonError:
          "Stating that lead fails as a moderator because lead 'absorbs neutrons' or 'repels neutrons electrostatically' — the primary kinematic flaw is that lead nuclei are far too massive to extract kinetic energy in elastic collisions.",
      },
      {
        id: "e2-nuclear-stars-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fusion-stars-hr",
        strategy: "Apply Wien's law to Star A, use ratio form L₁/L₂ = (R₁/R₂)²(T₁/T₂)⁴ cleanly, and locate both stars on HR diagram",
        marks: 4,
        question:
          "A binary star system consists of hot Star A ({{L_A = 16 L_☉}}, {{T_A = 11 600}} K) and cool Star B ({{L_B = 256 L_☉}}, {{T_B = 2900}} K). Take the Sun's surface temperature as {{T_☉ = 5800}} K and Wien's constant as {{2.90 * 10^(-3)}} m K. Calculate (a) the peak emission wavelength {{λ_max}} of Star A in nm, (b) the radius {{R_A}} as a multiple of {{R_☉}}, (c) the radius ratio {{R_B / R_A}}, and (d) identify the HR diagram region occupied by each star.",
        hints: [
          "Notice the clean temperature ratios: {{T_A / T_☉ = 2.00}}, {{T_B / T_☉ = 0.50}}, and {{T_A / T_B = 4.00}}!",
          "Use ratio form {{(R_1 / R_2)^2 = (L_1 / L_2) / (T_1 / T_2)^4}} so all constants cancel cleanly.",
        ],
        modelAnswer:
          "(a) By Wien's law, {{λ_max(A) = (2.90 * 10^(-3)) / 11600 = 2.50 * 10^(-7)}} m = {{250}} nm (in the ultraviolet). (b) Since {{T_A / T_☉ = 11600 / 5800 = 2.00}}, Stefan–Boltzmann ratio gives {{(R_A / R_☉)^2 = (L_A / L_☉) / (T_A / T_☉)^4 = 16 / 2^4 = 16 / 16 = 1.00}}, so {{R_A = 1.00 R_☉}}. (c) Comparing B to A with {{L_B / L_A = 256 / 16 = 16}} and {{T_A / T_B = 11600 / 2900 = 4.00}}, we obtain {{(R_B / R_A)^2 = (L_B / L_A)(T_A / T_B)^4 = 16 * 4^4 = 16 * 256 = 4096}}, giving {{R_B / R_A = sqrt(4096) = 64}}. (d) Star A (hotter and more luminous than the Sun) lies on the hot, left-hand side of the Main Sequence, while Star B (cool, very luminous, {{64 R_☉}}) sits in the upper-right Red Giant region.",
        markScheme: [
          {
            point: "Applies Wien's law to obtain λ_max(A) = 250 nm (2.50 × 10⁻⁷ m).",
            keywords: ["250", "2.50"],
          },
          {
            point: "Uses Stefan–Boltzmann ratio with T_A / T_☉ = 2 to obtain R_A = 1.00 R_☉.",
            keywords: ["1.00 r_☉", "= 1.00", "1 r_☉", "16 / 16"],
          },
          {
            point: "Calculates radius ratio R_B / R_A = 64 (from √4096).",
            keywords: ["64", "4096"],
          },
          {
            point: "Places Star A on the Main Sequence (hotter than the Sun, so to its left) and Star B in the upper-right Red Giant region.",
            keywords: ["main sequence", "red giant", "upper-right"],
          },
        ],
        commonError:
          "Forgetting to take the square root of 4096 (quoting R_B/R_A = 4096 instead of 64) or raising temperature to the second power instead of the fourth power in Stefan–Boltzmann's law.",
      },
      {
        id: "e2-nuclear-stars-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fusion-stars-hr",
        strategy: "Compute M^3.5 and M^(−2.5) ratios, contrast remnant degeneracy limits, and apply p = 1/d to the 100 pc ground limit",
        marks: 5,
        question:
          "An observatory compares a high-mass blue main-sequence star X ({{M_X = 9.0 M_☉}}) with a low-mass red dwarf star Y ({{M_Y = 0.25 M_☉}}). (a) Using {{L ∝ M^3.5}}, calculate both the luminosity ratio {{L_X / L_Y}} and the main-sequence lifetime ratio {{τ_X / τ_Y}}. (b) Contrast the expected final compact remnants of Star X and Star Y, naming the quantum degeneracy pressures and mass limits that govern each outcome. (c) Explain why ground-based stellar parallax cannot measure the distance to Star X if it lies {{400}} pc away, and state how astronomers overcome this limit.",
        hints: [
          "First compute the exact mass ratio {{M_X / M_Y = 9.0 / 0.25 = 36}} — notice that {{sqrt(36) = 6}} makes {{36^3.5}} and {{36^(-2.5)}} super clean!",
          "Recall the ~{{8 M_☉}} stellar evolution threshold, the Chandrasekhar limit (~{{1.4 M_☉}}), and the Oppenheimer–Volkoff limit (~{{2–3 M_☉}}).",
          "Calculate {{p = 1 / 400}} arcsec and compare with the ~{{0.01}} arcsec atmospheric blurring threshold.",
        ],
        modelAnswer:
          "(a) The mass ratio is {{M_X / M_Y = 9.0 / 0.25 = 36}}. Using {{L ∝ M^3.5}}, {{L_X / L_Y = 36^3.5 = 36^3 * 6 = 2.80 * 10^5}}. Since lifetime scales as {{τ ∝ M / L ∝ M^(-2.5)}}, {{τ_X / τ_Y = 36^(-2.5) = 1 / (36^2 * 6) = 1 / 7776 = 1.29 * 10^(-4)}} — Star X lives almost 8000 times shorter despite 36× more mass. (b) Star Y ({{0.25 M_☉ < 8 M_☉}}) will eventually leave a White Dwarf (made of helium, because its core never gets hot enough to fuse helium) held up by electron degeneracy pressure (possible below the Chandrasekhar limit of ~{{1.4 M_☉}}). Star X ({{9.0 M_☉ > 8 M_☉}}) will evolve into a Red Supergiant, develop an iron core, and explode as a Type II supernova leaving an ultra-dense Neutron Star supported by neutron degeneracy pressure (below the Oppenheimer–Volkoff limit of ~{{2–3 M_☉}}), or a Black Hole if the core exceeds that limit. (c) At {{400}} pc, the parallax angle is {{p = 1 / 400 = 0.0025}} arcsec, far smaller than the ~{{0.01}} arcsec ({{100}} pc) limit imposed by blurring from Earth's turbulent atmosphere; astronomers overcome this by placing astrometry telescopes like ESA's Gaia in space above the atmosphere.",
        markScheme: [
          {
            point: "Computes M_X / M_Y = 36 and luminosity ratio L_X / L_Y = 36^3.5 = 2.80 × 10⁵ (279 936).",
            keywords: ["2.80", "279", "36^3.5"],
          },
          {
            point: "Computes lifetime ratio τ_X / τ_Y = 36^(−2.5) = 1.29 × 10⁻⁴ (1 / 7776).",
            keywords: ["1.29", "7776"],
          },
          {
            point: "Contrasts Star Y ending as a White Dwarf (electron degeneracy pressure, Chandrasekhar limit ~1.4 M_☉).",
            keywords: ["white dwarf", "electron degeneracy", "chandrasekhar", "1.4"],
          },
          {
            point: "Contrasts Star X ending via Type II supernova as a Neutron Star (neutron degeneracy pressure, Oppenheimer–Volkoff limit ~2–3 M_☉) or Black Hole.",
            keywords: ["neutron star", "neutron degeneracy", "oppenheimer", "supernova"],
          },
          {
            point: "Calculates p = 0.0025 arcsec (< 0.01 arcsec atmospheric blurring limit) and identifies space-based observatories (e.g. Gaia) above the atmosphere.",
            keywords: ["0.0025", "atmospheric", "gaia", "space"],
          },
        ],
        commonError:
          "Using τ ∝ M^(−3.5) instead of M^(−2.5) (forgetting that fuel mass scales with M), or confusing the Chandrasekhar limit (~1.4 M_☉) with the ~8 M_☉ main-sequence mass threshold for core-collapse supernovae.",
      },
    ],
  },
];
