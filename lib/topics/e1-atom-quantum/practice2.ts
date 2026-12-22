import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: E.1 Atomic Structure, Spectra, Nuclear Radius & Bohr + Intro E.2
  // ===========================================================================
  {
    id: "e1-atom-quantum-p3",
    title: "Written Set 3",
    level: "SL",
    questions: [
      {
        id: "e1-atom-quantum-p3-q01",
        kind: "written",
        level: "SL",
        difficulty: "warmup",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Explain",
        strategy: "Linking experimental apparatus choices to physical scattering assumptions",
        marks: 3,
        question:
          "Explain three essential experimental design features of the Geiger–Marsden α-scattering apparatus: (a) why air was pumped out of the chamber, (b) why ultra-thin gold foil only a few hundred atoms thick was used, and (c) why orbital electrons in the gold atoms did not produce the observed rebounds beyond 90°.",
        hints: [
          "Consider the very short range of strongly ionizing α-particles in air.",
          "Think about both multiple scattering inside a thick sheet and the huge mass difference between an α-particle and an electron.",
        ],
        modelAnswer:
          "(a) Evacuating the chamber prevents α-particles from colliding with and ionizing air molecules, which would otherwise slow them down or absorb the beam before it reaches the foil and zinc sulfide screen. (b) Gold is highly malleable and can be beaten ultra-thin so that α-particles are not stopped and experience at most a single close nuclear encounter, minimizing multiple scattering. (c) An α-particle is roughly 7300 times more massive than an electron (analogous to a bowling ball striking a ping-pong ball), so encounters with orbital electrons cause negligible deflection; backscattering requires a heavy, dense positive nucleus.",
        markScheme: [
          {
            point: "Vacuum prevents α-particles from colliding with and ionizing air molecules (losing energy or being absorbed before reaching the foil/screen).",
            keywords: ["ionizing air molecules", "slow them down", "absorb the beam"],
          },
          {
            point: "Ultra-thin malleable gold avoids stopping the beam and minimizes multiple scattering (ensuring single close nuclear encounters).",
            keywords: ["multiple scattering", "single close", "malleable"],
          },
          {
            point: "α-particles are ~7300 times more massive than electrons, so electrons cause negligible deflection (rebounds require a heavy, dense nucleus).",
            keywords: ["7300 times", "negligible deflection", "bowling ball"],
          },
        ],
        commonError:
          "Stating that the chamber was evacuated to stop gold from rusting, or claiming electrons attract α-particles so weakly because they have zero charge rather than citing the ~7300× mass ratio.",
      },
      {
        id: "e1-atom-quantum-p3-q02",
        kind: "written",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        strategy: "Multi-level atomic spectrum accounting and inverse λ–ΔE scaling",
        marks: 4,
        question:
          "A simplified four-level atom has discrete bound states at {{E_1 = -12.4}} eV, {{E_2 = -6.20}} eV, {{E_3 = -3.10}} eV, and {{E_4 = -1.20}} eV. (a) State the ionization energy from the ground state and explain why all bound energies are negative. (b) Determine the maximum number of distinct emission wavelengths produced as a sample excited to {{E_4}} cascades to {{E_1}}. (c) Calculate the shortest emitted wavelength in nm. (d) Identify which downward jump produces the longest wavelength and justify your choice. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Ionization lifts an electron to the zero-energy free state at n = ∞; count distinct pairs among 4 levels via {{N(N-1)/2}}.",
          "Remember {{λ = hc/ΔE}}: shortest wavelength needs the LARGEST ΔE, while longest wavelength needs the SMALLEST ΔE.",
          "Convert the largest energy gap into joules before dividing into hc.",
        ],
        modelAnswer:
          "(a) The ionization energy from the ground state is 12.4 eV; bound states carry negative values because a free electron at rest infinitely far away is defined as zero energy, so external work must be supplied to free a bound electron. (b) With four accessible levels, the total number of distinct downward pairs is N(N − 1)/2 = 4 × 3 / 2 = 6 emission lines. (c) The shortest wavelength corresponds to the largest energy gap, from E₄ to E₁: ΔE = −1.20 − (−12.4) = 11.2 eV = 11.2 × 1.60 × 10⁻¹⁹ = 1.792 × 10⁻¹⁸ J, giving λ_min = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1.792 × 10⁻¹⁸) = 1.11 × 10⁻⁷ m = 111 nm. (d) Because wavelength is inversely proportional to photon energy, the longest wavelength arises from the smallest energy gap, which is the jump from level 4 to level 3 (ΔE = 1.90 eV).",
        markScheme: [
          {
            point: "States ionization energy = 12.4 eV and explains that free electrons at infinity have E = 0 so external work is needed to free bound electrons.",
            keywords: ["12.4 ev", "external work", "zero energy"],
          },
          {
            point: "Computes N(N − 1)/2 = 6 distinct emission lines.",
            keywords: ["6 emission lines", "n(n - 1)/2", "6"],
          },
          {
            point: "Uses largest gap ΔE = 11.2 eV (= 1.79 × 10⁻¹⁸ J) in λ = hc/ΔE to obtain λ_min = 111 nm.",
            keywords: ["111 nm", "11.2 ev", "1.792"],
          },
          {
            point: "Identifies transition 4 → 3 (smallest gap 1.90 eV) as the longest wavelength because λ is inversely proportional to ΔE.",
            keywords: ["1.90 ev", "smallest energy gap", "inversely proportional"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly answers one or two parts with incomplete justification or a conversion error in λ." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate negative-energy reasoning, exact count of 6 lines, clean 111 nm calculation, and justified 4 → 3 identification." },
        ],
        commonError:
          "Pairing the largest energy gap with the longest wavelength, or reporting 3 emission lines by only counting direct jumps to the ground state.",
      },
      {
        id: "e1-atom-quantum-p3-q03",
        kind: "written",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Predict",
        strategy: "All-or-nothing discrete absorption versus continuous ionization",
        marks: 3,
        question:
          "A cool cloud of atomic hydrogen in its ground state ({{E_1 = -13.6}} eV, {{E_2 = -3.40}} eV, {{E_3 = -1.51}} eV) is illuminated separately by three monochromatic photon beams with individual photon energies of (i) 10.2 eV, (ii) 11.4 eV, and (iii) 15.0 eV. Predict and explain the interaction outcome for each beam.",
        hints: [
          "Compare each photon energy against the exact upward transition gaps from n = 1: 10.2 eV (to n = 2), 12.09 eV (to n = 3), and 13.6 eV (ionization).",
          "Remember that photons are indivisible packets — they cannot be partially absorbed between bound levels, yet free electrons above E = 0 occupy a continuum.",
        ],
        modelAnswer:
          "(i) The 10.2 eV photons are strongly absorbed because 10.2 eV matches the exact energy gap ΔE = −3.40 − (−13.6) = 10.2 eV, raising ground-state electrons to the n = 2 excited state (which later de-excite and re-emit randomly in all directions). (ii) The 11.4 eV photons pass straight through unabsorbed: because a photon is an indivisible packet, absorption between bound levels is all-or-nothing, and 11.4 eV lies between the allowed 10.2 eV and 12.09 eV gaps while remaining below ionization. (iii) The 15.0 eV photons are absorbed and ionize the hydrogen atoms because 15.0 eV exceeds the 13.6 eV ionization energy, liberating electrons into the free-energy continuum with leftover kinetic energy E_k = 15.0 − 13.6 = 1.4 eV.",
        markScheme: [
          {
            point: "10.2 eV photons are absorbed, exciting electrons exactly from n = 1 to n = 2 (matching ΔE = 10.2 eV).",
            keywords: ["strongly absorbed", "exact energy gap", "n = 2 excited"],
          },
          {
            point: "11.4 eV photons pass straight through unabsorbed because photons are indivisible packets and 11.4 eV matches no allowed bound gap (nor ionization).",
            keywords: ["unabsorbed", "indivisible", "all-or-nothing", "12.09 ev"],
          },
          {
            point: "15.0 eV photons ionize the atoms (exceeding 13.6 eV), freeing electrons into the continuum with 1.4 eV kinetic energy.",
            keywords: ["ionize", "continuum", "1.4 ev"],
          },
        ],
        commonError:
          "Claiming that an 11.4 eV photon excites hydrogen to n = 2 and continues on with 1.2 eV left over, or asserting that a 15.0 eV photon cannot be absorbed because it exceeds 13.6 eV.",
      },
      {
        id: "e1-atom-quantum-p3-q04",
        kind: "written",
        level: "SL",
        difficulty: "core",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Calculate",
        strategy: "Relating optical power, photon energy, and photon flux",
        marks: 4,
        question:
          "A violet diode laser ({{λ_1 = 405}} nm) and a red diode laser ({{λ_2 = 650}} nm) each emit an identical continuous optical power of 5.00 mW. (a) Calculate the energy of one photon from each laser in eV. (b) Calculate the number of photons emitted per second by each laser. (c) Explain briefly why the red laser emits more photons per second at equal power. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Compute {{E = hc/λ}} in joules first for both wavelengths, then divide by {{1.60 * 10^(-19)}} to convert to eV.",
          "Use {{N/t = P / E}} with power P = {{5.00 * 10^(-3)}} W and E in joules (NOT eV!).",
        ],
        modelAnswer:
          "(a) For the violet laser (405 nm), E₁ = hc / λ₁ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (405 × 10⁻⁹) = 4.91 × 10⁻¹⁹ J = 3.07 eV. For the red laser (650 nm), E₂ = hc / λ₂ = (1.989 × 10⁻²⁵) / (650 × 10⁻⁹) = 3.06 × 10⁻¹⁹ J = 1.91 eV. (b) Dividing power P = 5.00 × 10⁻³ W by each photon energy in joules gives emission rates N₁/t = (5.00 × 10⁻³) / (4.91 × 10⁻¹⁹) = 1.02 × 10¹⁶ s⁻¹ for violet and N₂/t = (5.00 × 10⁻³) / (3.06 × 10⁻¹⁹) = 1.63 × 10¹⁶ s⁻¹ for red. (c) Because each longer-wavelength red photon carries less individual energy than a violet photon, more red photons must be emitted every second to transfer the same 5.00 mJ of total energy each second.",
        markScheme: [
          {
            point: "Calculates violet photon energy E₁ = 4.91 × 10⁻¹⁹ J = 3.07 eV.",
            keywords: ["3.07 ev", "4.91"],
          },
          {
            point: "Calculates red photon energy E₂ = 3.06 × 10⁻¹⁹ J = 1.91 eV.",
            keywords: ["1.91 ev", "3.06"],
          },
          {
            point: "Calculates photon rates N₁/t = 1.02 × 10¹⁶ s⁻¹ and N₂/t = 1.63 × 10¹⁶ s⁻¹ using P / E (with E in joules).",
            keywords: ["1.02", "1.63"],
          },
          {
            point: "Explains that smaller individual photon energy requires a higher photon emission rate to deliver the same total power.",
            keywords: ["less individual energy", "same 5.00 mj", "higher photon"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly calculates single-photon energies or explains the qualitative comparison with arithmetic errors in flux." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate single-photon energies in J/eV, accurate emission rates for both lasers, and clear constant-power explanation." },
        ],
        commonError:
          "Dividing power in watts (J s⁻¹) directly by photon energy in electronvolts instead of joules, which makes the rate about 6 × 10¹⁸ times too small.",
      },
      {
        id: "e1-atom-quantum-p3-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        strategy: "Comparing closest approach against actual nuclear radius",
        marks: 4,
        question:
          "A head-on α-particle (charge +2*e*) of kinetic energy 7.70 MeV approaches a stationary platinum-195 nucleus (*Z* = 78, *A* = 195). (a) Calculate the distance of closest approach *d* in femtometres. (b) Using {{R = R_0 A^(1/3)}} with {{R_0 = 1.20}} fm, calculate the nuclear radius of platinum-195. (c) Compare your two distances to decide whether the strong nuclear force significantly influences this scattering event, and state one simplifying assumption made in part (a). (Use {{k = 8.99 * 10^9}} N m² C⁻² and {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Equate {{E_k = k(2e)(78e)/d}} after converting 7.70 MeV into joules.",
          "Remember to take the CUBE ROOT of A = 195 when finding the platinum radius.",
          "Compare d with R: does the α-particle come within ~1 fm of the nuclear surface?",
        ],
        modelAnswer:
          "(a) At the turning point, E_k = k(2e)(78e) / d. Converting E_k = 7.70 × 10⁶ × 1.60 × 10⁻¹⁹ = 1.232 × 10⁻¹² J gives d = (8.99 × 10⁹ × 156 × (1.60 × 10⁻¹⁹)²) / (1.232 × 10⁻¹²) = 2.91 × 10⁻¹⁴ m = 29.1 fm. (b) Using R = R₀ A^(1/3) with 195^(1/3) = 5.80 gives R = 1.20 × 5.80 = 6.96 fm. (c) Because d = 29.1 fm is more than four times larger than platinum's nuclear radius of 6.96 fm, the α-particle turns back well outside the ~1 fm range of the short-range strong nuclear force, so pure electrostatic Coulomb repulsion dominates. Part (a) assumes the platinum nucleus remains stationary with zero recoil (and treats both particles as point charges / ignores atomic electron screening).",
        markScheme: [
          {
            point: "Applies E_k = k(2e)(78e)/d with MeV-to-J conversion to obtain d = 29.1 fm (2.91 × 10⁻¹⁴ m).",
            keywords: ["29.1 fm", "2.91"],
          },
          {
            point: "Calculates platinum nuclear radius R = 1.20 × 195^(1/3) = 6.96 fm.",
            keywords: ["6.96 fm", "5.80"],
          },
          {
            point: "Concludes strong nuclear force has negligible influence because 29.1 fm is much larger than 6.96 fm (turns back well outside nuclear range).",
            keywords: ["four times larger", "well outside", "coulomb repulsion dominates"],
          },
          {
            point: "States a valid assumption in part (a): target nucleus does not recoil (remains stationary) or particles are treated as point charges / non-relativistic.",
            keywords: ["zero recoil", "point charges", "electron screening"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates either d or R accurately, or makes a qualitative comparison without full quantitative backing." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate calculations of 29.1 fm and 6.96 fm, clear conclusion regarding Coulomb dominance, and a valid physical assumption." },
        ],
        commonError:
          "Using charge +e instead of +2e for the α-particle (halving d to 14.6 fm) or using A = 195 instead of Z = 78 for the nuclear charge.",
      },
      {
        id: "e1-atom-quantum-p3-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Analyse",
        strategy: "Extracting nuclear radius and R₀ from electron diffraction data",
        marks: 4,
        question:
          "High-energy electrons of de Broglie wavelength 1.80 fm diffract off a thin silicon-28 target (*A* = 28), producing a first diffraction minimum at θ = 14.3°. (a) Use {{sin θ ≈ λ/D}} to calculate the experimental nuclear radius *R* of silicon-28. (b) Deduce the empirical Fermi radius {{R_0}} from your result. (c) Predict and explain how the first diffraction minimum angle θ changes if the silicon-28 foil is replaced with a lead-208 target (*A* = 208) at the exact same electron beam energy.",
        hints: [
          "Solve {{sin 14.3° ≈ 1.80 / D}} for nuclear DIAMETER D first, then halve D to obtain radius R.",
          "Divide R by {{28^(1/3)}} to recover {{R_0}}.",
          "Check how increasing A from 28 to 208 changes nuclear diameter D and therefore {{sin θ ≈ λ/D}}.",
        ],
        modelAnswer:
          "(a) Rearranging sin θ ≈ λ / D gives nuclear diameter D = 1.80 / sin 14.3° = 1.80 / 0.2470 = 7.29 fm. Halving the diameter yields nuclear radius R = D / 2 = 3.64 fm. (b) From R = R₀ A^(1/3) with 28^(1/3) = 3.037, the Fermi radius is R₀ = 3.644 / 3.037 = 1.20 fm (1.20 × 10⁻¹⁵ m). (c) Replacing silicon-28 with lead-208 increases A by a factor of 208/28 ≈ 7.43, which enlarges nuclear diameter D by (208/28)^(1/3) ≈ 1.95 (nearly doubling D). At fixed electron energy, λ remains constant, so sin θ ≈ λ / D shrinks by roughly half and the first minimum shifts inward to a smaller angle (θ ≈ 7.3°).",
        markScheme: [
          {
            point: "Finds nuclear diameter D = 1.80 / sin 14.3° = 7.29 fm and halves it to obtain R = 3.64 fm.",
            keywords: ["7.29 fm", "3.64 fm", "halving"],
          },
          {
            point: "Divides R by 28^(1/3) (= 3.037) to obtain R₀ = 1.20 fm.",
            keywords: ["1.20 fm", "3.037"],
          },
          {
            point: "Recognizes that larger nucleon number A = 208 gives a larger nuclear diameter D (∝ A^(1/3), ~1.95× larger).",
            keywords: ["1.95", "nearly doubling", "enlarges"],
          },
          {
            point: "At constant λ, larger D decreases sin θ ≈ λ/D, so the first diffraction minimum moves to a smaller angle (θ ≈ 7.3°).",
            keywords: ["smaller angle", "7.3°", "shifts inward"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly computes D or R (possibly forgetting D = 2R) with incomplete reasoning for lead-208." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact R = 3.64 fm and R₀ = 1.20 fm plus clear causal explanation of why larger lead-208 produces a smaller diffraction angle." },
        ],
        commonError:
          "Forgetting to halve the diameter D = 7.29 fm before dividing by 28^(1/3), which doubles R₀ to 2.40 fm.",
      },
      {
        id: "e1-atom-quantum-p3-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Calculate",
        strategy: "Connecting Bohr angular momentum, orbital speed, and Balmer-γ emission",
        marks: 4,
        question:
          "An electron in a Bohr hydrogen atom occupies the *n* = 2 stationary state ({{E_2 = -3.40}} eV, orbital radius {{r_2 = 2.12 * 10^(-10)}} m). (a) Calculate the electron's orbital angular momentum {{L_2}}. (b) Use {{L = m_e v r}} to determine its orbital speed {{v_2}}. (c) Calculate the wavelength (in nm) of the photon emitted when an electron drops from *n* = 5 to *n* = 2 using {{E_n = -13.6/n^2}} eV, and identify its electromagnetic spectrum region. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Substitute n = 2 into {{L = n h / (2π)}}; note that the factors of 2 cancel nicely.",
          "Rearrange {{v_2 = L_2 / (m_e r_2)}} carefully in SI units.",
          "Find {{E_5 = -13.6 / 25}} eV first, subtract {{E_2 = -3.40}} eV, convert to joules, then apply {{λ = hc / ΔE}}.",
        ],
        modelAnswer:
          "(a) From Bohr's quantization rule L_n = nh / (2π), for n = 2 we get L₂ = 2(6.63 × 10⁻³⁴) / (2π) = 6.63 × 10⁻³⁴ / π = 2.11 × 10⁻³⁴ J s. (b) Rearranging L₂ = m_e v₂ r₂ gives v₂ = (2.110 × 10⁻³⁴) / (9.11 × 10⁻³¹ × 2.12 × 10⁻¹⁰) = 1.09 × 10⁶ m s⁻¹. (c) For n = 5, E₅ = −13.6 / 25 = −0.544 eV, so the transition gap is ΔE = −0.544 − (−3.40) = 2.856 eV = 2.856 × 1.60 × 10⁻¹⁹ = 4.570 × 10⁻¹⁹ J. The emitted wavelength is λ = hc / ΔE = (1.989 × 10⁻²⁵) / (4.570 × 10⁻¹⁹) = 4.35 × 10⁻⁷ m = 435 nm, which lies in the blue–violet part of the visible region (Balmer-γ line).",
        markScheme: [
          {
            point: "Calculates L₂ = 2h / (2π) = 2.11 × 10⁻³⁴ J s.",
            keywords: ["2.11", "h / π", "6.63 × 10⁻³⁴ / π"],
          },
          {
            point: "Calculates orbital speed v₂ = L₂ / (m_e r₂) = 1.09 × 10⁶ m s⁻¹.",
            keywords: ["1.09"],
          },
          {
            point: "Finds E₅ = −0.544 eV and ΔE = 2.86 eV (= 4.57 × 10⁻¹⁹ J).",
            keywords: ["0.544", "2.856", "2.86", "4.57"],
          },
          {
            point: "Computes λ = 435 nm and identifies it as visible (blue–violet) light.",
            keywords: ["435 nm", "violet", "visible"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Completes either the angular-momentum/speed part or the Balmer-γ calculation with an arithmetic or unit slip." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate calculations of L₂ = 2.11 × 10⁻³⁴ J s, v₂ = 1.09 × 10⁶ m s⁻¹, and λ = 435 nm (visible, blue–violet)." },
        ],
        commonError:
          "Computing E₅ = −13.6 / 5 = −2.72 eV instead of dividing by 5² = 25, or forgetting to divide by 2π in L = nh/(2π).",
      },
      {
        id: "e1-atom-quantum-p3-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Analyse",
        strategy: "Millikan graphical analysis comparing two photocathode metals",
        marks: 4,
        question:
          "In a Millikan photoelectric investigation, stopping potential {{V_s}} is plotted against incident light frequency *f* for two clean metals: sodium (Φ = 2.28 eV) and zinc (Φ = 4.30 eV). (a) Write the linear equation relating {{V_s}} to *f*. (b) Calculate the threshold frequency {{f_0}} for each metal. (c) Compare the two plotted straight lines in terms of gradient, horizontal intercept, and extrapolated vertical intercept, stating the physical meaning of each feature. (Use {{h = 6.63 * 10^(-34)}} J s and {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Rearrange {{e V_s = hf - Φ}} into {{y = m x + c}} form by dividing by e.",
          "Convert both work functions from eV to joules before dividing by h to get {{f_0}}.",
          "Check whether the gradient depends on which metal is tested.",
        ],
        modelAnswer:
          "(a) Dividing Einstein's equation e V_s = hf − Φ by elementary charge e gives the linear relation V_s = (h/e) f − Φ/e. (b) Using f₀ = Φ / h: for sodium, f₀ = (2.28 × 1.60 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 5.50 × 10¹⁴ Hz; for zinc, f₀ = (4.30 × 1.60 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 1.04 × 10¹⁵ Hz. (c) Both metals yield parallel straight lines with the exact same universal gradient h/e = 4.14 × 10⁻¹⁵ V s because h and e are fundamental constants independent of the metal. Zinc's line sits to the right of sodium's with a higher horizontal intercept (threshold frequency 1.04 × 10¹⁵ Hz vs 5.50 × 10¹⁴ Hz) and extrapolates to a more negative vertical intercept (−Φ/e = −4.30 V vs −2.28 V) because electrons are more tightly bound in zinc.",
        markScheme: [
          {
            point: "Writes the linearized Millikan equation V_s = (h/e) f − Φ/e.",
            keywords: ["(h/e)", "φ/e", "linear relation"],
          },
          {
            point: "Calculates threshold frequency of sodium as 5.50 × 10¹⁴ Hz.",
            keywords: ["5.50"],
          },
          {
            point: "Calculates threshold frequency of zinc as 1.04 × 10¹⁵ Hz.",
            keywords: ["1.04"],
          },
          {
            point: "Compares graphs: parallel lines with universal gradient h/e (4.14 × 10⁻¹⁵ V s), zinc shifted right (higher f₀) with more negative y-intercept (−4.30 V vs −2.28 V).",
            keywords: ["parallel", "4.14", "-4.30 v", "tightly bound"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "States linear equation or calculates threshold frequencies with incomplete or inaccurate graphical comparison." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate linear equation, both threshold frequencies, and complete comparison of parallel universal gradient h/e, shifted f₀, and −Φ/e intercepts." },
        ],
        commonError:
          "Stating that the gradient of a V_s versus f graph equals Planck's constant h rather than h/e, or drawing steeper lines for metals with larger work functions.",
      },
      {
        id: "e1-atom-quantum-p3-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        guideRef: "nuclear-radius-bohr-hl",
        commandTerm: "Explain",
        strategy: "Quantitative nuclear density and physical interpretation of nucleon packing",
        marks: 5,
        question:
          "Using the empirical nuclear radius law {{R = R_0 A^(1/3)}} with {{R_0 = 1.20}} fm and unified atomic mass unit {{u = 1.661 * 10^(-27)}} kg: (a) Calculate the approximate density ρ of nuclear matter in kg m⁻³. (b) Compare the nuclear density of helium-4 (*A* = 4) with that of uranium-238 (*A* = 238), and explain why nuclear density is roughly 13 orders of magnitude larger than the bulk density of solid gold (~{{1.9 * 10^4}} kg m⁻³). (c) Explain what constant nuclear density implies about the packing of nucleons and the range of the strong nuclear force.",
        hints: [
          "Substitute {{R = R_0 A^(1/3)}} into {{V = (4/3)π R^3}} and {{M ≈ A u}} so A cancels, yielding {{ρ = 3u / (4π R_0^3)}}.",
          "Remember to cube {{R_0 = 1.20 * 10^(-15)}} m accurately in the denominator.",
          "Link the huge contrast between bulk gold and nuclear density to Rutherford's discovery of empty atomic space.",
        ],
        modelAnswer:
          "(a) With nuclear volume V = (4/3)π R³ = (4/3)π R₀³ A and mass M ≈ A u, nucleon number A cancels to give ρ = 3u / (4π R₀³) = (3 × 1.661 × 10⁻²⁷) / [4π (1.20 × 10⁻¹⁵)³] = (4.983 × 10⁻²⁷) / (2.171 × 10⁻⁴⁴) = 2.29 × 10¹⁷ kg m⁻³ (≈ 2.3 × 10¹⁷ kg m⁻³). (b) Helium-4 and uranium-238 have virtually identical nuclear densities because A cancels out completely (volume scales directly with nucleon count). Nuclear matter is ~10¹³ times denser than bulk gold because atoms are mostly empty space: practically all of a gold atom's mass sits inside a nucleus occupying only about 10⁻¹³ of the atom's volume. (c) Constant density across all nuclides implies that nucleons pack tightly at uniform separation like incompressible marbles, confirming that the strong nuclear force is short-range so each nucleon interacts only with its immediate neighbours rather than pulling the whole nucleus tighter as A grows.",
        markScheme: [
          {
            point: "Uses ρ = 3u / (4π R₀³) (showing A cancels between M ≈ Au and V = (4/3)π R₀³ A).",
            keywords: ["3u / (4π", "a cancels"],
          },
          {
            point: "Substitutes values cleanly to calculate ρ = 2.3 × 10¹⁷ kg m⁻³ (2.29 × 10¹⁷ kg m⁻³).",
            keywords: ["2.29", "2.3 × 10¹⁷", "2.3 * 10^17"],
          },
          {
            point: "States helium-4 and uranium-238 have essentially identical nuclear densities because volume scales directly with A.",
            keywords: ["virtually identical", "directly with nucleon", "identical nuclear"],
          },
          {
            point: "Explains the ~10¹³× contrast with bulk gold because atoms are mostly empty space (mass packed into a tiny fraction, ~10⁻¹³ for gold, of the atom's volume).",
            keywords: ["mostly empty space", "10⁻¹³ of the atom"],
          },
          {
            point: "Interprets constant density physically: nucleons pack like incompressible marbles with a short-range strong force acting mainly on nearest neighbours.",
            keywords: ["incompressible", "short-range", "immediate neighbours"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Attempts density calculation or states density is constant without full algebraic cancellation or strong-force interpretation." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate 2.3 × 10¹⁷ kg m⁻³ calculation and solid comparison with bulk gold, with minor omission in neighbour/short-range reasoning." },
          { band: "5", marks: [5, 5], descriptor: "Complete derivation, exact numerical value, clear empty-space explanation vs bulk gold, and crisp short-range incompressible packing synthesis." },
        ],
        commonError:
          "Forgetting to cube 10⁻¹⁵ (getting 10⁻¹⁵ instead of 10⁻⁴⁵ in the denominator) or claiming uranium-238 is denser than helium-4 because it contains more nucleons.",
      },
      {
        id: "e1-atom-quantum-p3-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        guideRef: "atomic-spectra-levels",
        commandTerm: "Discuss",
        strategy: "Applying atomic energy levels and line spectra to astrophysical spectroscopy",
        marks: 5,
        question:
          "Discuss how line spectroscopy enables astronomers to identify chemical elements in distant stars and nebulae. In your response, distinguish the spectra produced by (a) a hot, low-pressure emission nebula and (b) the outer atmosphere of a star illuminated by its hot dense core; explain why re-emitted photons do not fill in dark stellar absorption lines; and explain why hydrogen's Balmer series is observed with ground-based optical telescopes whereas its Lyman series lies in the ultraviolet.",
        hints: [
          "Contrast bright coloured lines on a dark background (emission nebula) with dark lines across a continuous rainbow (stellar atmosphere).",
          "Connect element identification to unique nuclear charge / unique quantized energy-level gaps.",
          "Compare the energy-level gaps ending at n = 2 (Balmer) versus ending at n = 1 (Lyman) using {{E_n = -13.6/n^2}} eV.",
        ],
        modelAnswer:
          "Every chemical element has a unique nuclear charge and electron structure, giving it a unique set of discrete energy-level gaps ΔE = hc/λ that act as unmistakable atomic fingerprints. (a) A hot, glowing, low-pressure emission nebula contains excited gas atoms whose electrons drop to lower levels, producing sharp bright coloured emission lines against a dark background. (b) In a star, the hot dense interior radiates a continuous rainbow spectrum; as that light passes through the cooler, lower-pressure outer stellar atmosphere, atoms absorb only photons matching their upward level gaps, leaving dark absorption lines at the exact same wavelengths as each element's emission lines. Although excited atmospheric atoms rapidly drop back down and re-emit those photons, re-emission occurs isotropically in all random directions rather than along the original line of sight toward Earth, so those wavelengths remain dark in the star's spectrum. Finally, in hydrogen (E_n = −13.6/n² eV), transitions down to n = 2 (Balmer series) span modest energy gaps of 1.89–3.40 eV (658 nm down to 366 nm, so the main lines are visible to optical telescopes), whereas transitions down to n = 1 (Lyman series) span much larger gaps of 10.2–13.6 eV, giving much shorter ultraviolet wavelengths (≤ 122 nm) because λ = hc/ΔE.",
        markScheme: [
          {
            point: "Explains atomic fingerprints: each element has unique discrete energy-level gaps ΔE = hc/λ producing unique spectral wavelengths.",
            keywords: ["atomic fingerprints", "unique set of discrete", "hc/λ"],
          },
          {
            point: "Distinguishes hot low-pressure emission nebula (bright sharp lines on dark background from downward jumps).",
            keywords: ["bright coloured emission lines", "dark background", "downward"],
          },
          {
            point: "Distinguishes stellar absorption spectrum (continuous rainbow from core crossed by dark lines absorbed by cooler outer atmosphere at matching wavelengths).",
            keywords: ["continuous rainbow", "cooler", "exact same wavelengths"],
          },
          {
            point: "Explains dark lines persist because re-emitted photons scatter isotropically in all random directions rather than along the line of sight.",
            keywords: ["isotropically", "all random directions", "line of sight"],
          },
          {
            point: "Links hydrogen level spacing (E_n = −13.6/n²) to spectral regions: Balmer (to n = 2, 1.89–3.40 eV, main lines visible) vs Lyman (to n = 1, ≥ 10.2 eV, shorter UV wavelengths).",
            keywords: ["1.89", "10.2", "shorter ultraviolet"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Basic description of emission vs absorption spectra without isotropic re-emission or quantitative Balmer/Lyman contrast." },
          { band: "3–4", marks: [3, 4], descriptor: "Clear distinction of nebula and stellar spectra with element-fingerprint reasoning, omitting either isotropic scattering or Balmer/Lyman energy-gap comparison." },
          { band: "5", marks: [5, 5], descriptor: "Comprehensive, cohesive astrophysical synthesis covering atomic fingerprints, nebula vs stellar spectra, isotropic re-emission, and quantitative Balmer vs Lyman wavelength ranges." },
        ],
        commonError:
          "Writing that dark absorption lines appear because atoms permanently trap absorbed photons and never re-emit them, rather than explaining random isotropic re-emission in all directions.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: E.2 Photoelectric Effect, Compton Scattering, Matter Waves & Synthesis (HL)
  // ===========================================================================
  {
    id: "e1-atom-quantum-p4",
    title: "Written Set 4",
    level: "HL",
    questions: [
      {
        id: "e1-atom-quantum-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        strategy: "Three-step photoelectric chain: λ → E → V_s → v_max",
        marks: 3,
        question:
          "Monochromatic ultraviolet light of wavelength 280 nm illuminates a clean magnesium plate whose work function is Φ = 3.68 eV. (a) Calculate the energy of an incident photon in eV. (b) Determine the stopping potential {{V_s}} in volts. (c) Calculate the maximum speed {{v_(max)}} of the emitted photoelectrons. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{e = 1.60 * 10^(-19)}} C, {{m_e = 9.11 * 10^(-31)}} kg.)",
        hints: [
          "Calculate {{E = hc/λ}} in joules first, then divide by {{1.60 * 10^(-19)}} to convert to eV.",
          "Subtract Φ = 3.68 eV to get {{E_(k,max)}} (numerically equal to {{V_s}} in volts), then convert {{E_(k,max)}} back to joules to find {{v_(max) = sqrt(2 E_(k,max) / m_e)}}.",
        ],
        modelAnswer:
          "(a) The incident photon energy is E = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (280 × 10⁻⁹) = 7.104 × 10⁻¹⁹ J. Dividing by 1.60 × 10⁻¹⁹ J eV⁻¹ gives E = 4.44 eV. (b) By Einstein's photoelectric equation, E_k,max = hf − Φ = 4.44 − 3.68 = 0.76 eV, so the stopping potential is V_s = 0.76 V. (c) Converting E_k,max = 0.76 × 1.60 × 10⁻¹⁹ = 1.216 × 10⁻¹⁹ J and solving (1/2) m_e v_max² = E_k,max gives v_max = √(2 × 1.216 × 10⁻¹⁹ / 9.11 × 10⁻³¹) = 5.17 × 10⁵ m s⁻¹.",
        markScheme: [
          {
            point: "Calculates incident photon energy E = 7.10 × 10⁻¹⁹ J = 4.44 eV.",
            keywords: ["4.44 ev", "7.10"],
          },
          {
            point: "Applies e V_s = hf − Φ to find stopping potential V_s = 0.76 V.",
            keywords: ["0.76 v", "0.76 ev"],
          },
          {
            point: "Converts 0.76 eV to joules (1.22 × 10⁻¹⁹ J) and calculates v_max = √(2 E_k,max / m_e) = 5.17 × 10⁵ m s⁻¹.",
            keywords: ["5.17", "1.216", "1.22"],
          },
        ],
        commonError:
          "Substituting E_k,max = 0.76 directly in electronvolts into v = √(2 E_k / m_e) without converting back to joules, which inflates the speed by a factor of ~2.5 × 10⁹.",
      },
      {
        id: "e1-atom-quantum-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        strategy: "Interpreting photocell I–V characteristic shifts under intensity vs frequency changes",
        marks: 4,
        question:
          "A vacuum photocell illuminated by monochromatic blue light above its threshold frequency produces a graph of photocurrent *I* against collector potential difference *V*. Describe and explain how this *I*–*V* curve changes in two separate experiments: (a) the intensity of the blue light is halved while its frequency stays fixed; (b) the blue light is replaced with higher-frequency ultraviolet light whose intensity is adjusted so the exact same number of photons arrive per second (assuming identical quantum efficiency).",
        hints: [
          "For each case, address BOTH key landmarks on the I–V curve: the horizontal saturation plateau {{I_(sat)}} and the negative voltage intercept {{−V_s}}.",
          "Remember that frequency governs {{V_s}} (via {{e V_s = hf - Φ}}), while photon arrival rate governs {{I_(sat)}}.",
        ],
        modelAnswer:
          "(a) When the blue light's intensity is halved at constant frequency, each photon still carries identical energy hf, so E_k,max = hf − Φ is unchanged and the curve meets the horizontal voltage axis at the exact same negative stopping potential −V_s. However, halving intensity halves the number of photons arriving per second, halving the rate of electron emission so the flat saturation plateau drops to half its original height (I_sat / 2). (b) When higher-frequency ultraviolet light delivers the same number of photons per second, each photon supplies greater energy hf, raising E_k,max so the curve shifts leftward to a more negative stopping potential (−V_s' with |V_s'| > |V_s|). Because the photon arrival rate and quantum efficiency are unchanged, the rate of emitted electrons is unchanged and the curve plateaus at the exact same saturation current I_sat.",
        markScheme: [
          {
            point: "Part (a) stopping potential: −V_s remains unchanged because frequency f (and hence photon energy hf and E_k,max) is fixed.",
            keywords: ["exact same negative", "unchanged", "identical energy hf"],
          },
          {
            point: "Part (a) saturation current: plateaus at half the height (I_sat / 2) because half as many photons arrive per second.",
            keywords: ["half its original", "halves the number", "i_sat / 2"],
          },
          {
            point: "Part (b) stopping potential: shifts leftward to a more negative stopping potential because higher frequency increases hf and E_k,max.",
            keywords: ["more negative", "shifts leftward", "greater energy hf"],
          },
          {
            point: "Part (b) saturation current: plateaus at the identical saturation current I_sat because the same number of electrons are released per second.",
            keywords: ["exact same saturation", "rate of emitted electrons"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly describes changes to either stopping potential or saturation current in one case without full photon explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Clear, accurate description and photon-model explanation of both −V_s and I_sat for both experimental modifications." },
        ],
        commonError:
          "Shifting the stopping potential toward zero when intensity is halved, or raising the saturation current automatically whenever frequency increases even though photon arrival rate is fixed.",
      },
      {
        id: "e1-atom-quantum-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        strategy: "Combining photoelectric threshold verification with quantum-efficiency photocurrent",
        marks: 4,
        question:
          "A clean tungsten cathode (Φ = 4.55 eV) is illuminated by a 12.0 mW ultraviolet laser of wavelength 220 nm. Exactly 2.0% of incident photons liberate an electron. (a) Show quantitatively that photoelectrons are emitted. (b) Calculate the maximum kinetic energy of emitted photoelectrons in eV. (c) Calculate the number of photons striking the tungsten plate per second. (d) Calculate the saturation photocurrent in μA. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Find single-photon energy {{E = hc/λ}} in joules AND in eV, then compare against Φ = 4.55 eV.",
          "Divide laser power {{12.0 * 10^(-3)}} W by single-photon energy in joules to find photon arrival rate.",
          "Multiply photon rate by 0.020 (2.0% efficiency) and by {{e = 1.60 * 10^(-19)}} C for current in amperes.",
        ],
        modelAnswer:
          "(a) Each 220 nm photon carries energy E = hc / λ = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (220 × 10⁻⁹) = 9.041 × 10⁻¹⁹ J, which equals 9.041 × 10⁻¹⁹ / 1.60 × 10⁻¹⁹ = 5.65 eV. Since 5.65 eV exceeds tungsten's work function of 4.55 eV, photoelectric emission occurs immediately. (b) By Einstein's equation, E_k,max = 5.65 − 4.55 = 1.10 eV. (c) The photon arrival rate is N/t = P / E = (12.0 × 10⁻³) / (9.041 × 10⁻¹⁹) = 1.33 × 10¹⁶ s⁻¹. (d) With 2.0% of photons liberating an electron, the electron emission rate is 0.020 × 1.327 × 10¹⁶ = 2.65 × 10¹⁴ s⁻¹, yielding saturation photocurrent I_sat = (2.65 × 10¹⁴)(1.60 × 10⁻¹⁹) = 4.25 × 10⁻⁵ A = 42.5 μA.",
        markScheme: [
          {
            point: "Calculates single-photon energy E = 9.04 × 10⁻¹⁹ J = 5.65 eV and explicitly compares 5.65 eV > 4.55 eV to confirm emission.",
            keywords: ["5.65 ev", "exceeds", "9.04"],
          },
          {
            point: "Calculates E_k,max = 5.65 − 4.55 = 1.10 eV.",
            keywords: ["1.10 ev"],
          },
          {
            point: "Calculates incident photon rate N/t = (12.0 × 10⁻³) / (9.041 × 10⁻¹⁹) = 1.33 × 10¹⁶ s⁻¹.",
            keywords: ["1.33", "1.327"],
          },
          {
            point: "Applies 2.0% efficiency and multiplies by e = 1.60 × 10⁻¹⁹ C to obtain I_sat = 42.5 μA (4.25 × 10⁻⁵ A).",
            keywords: ["42.5", "4.25"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly verifies threshold and finds E_k,max, with errors in photon rate or efficiency conversion." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete, accurate four-part calculation yielding 5.65 eV, 1.10 eV, 1.33 × 10¹⁶ s⁻¹, and 42.5 μA." },
        ],
        commonError:
          "Multiplying by 2 instead of 0.020 for the 2.0% efficiency, or using E_k,max (1.10 eV) instead of the full photon energy (5.65 eV) when dividing into total laser power.",
      },
      {
        id: "e1-atom-quantum-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Calculate",
        strategy: "Compton shift, photon momentum change, and recoil kinetic energy",
        marks: 4,
        question:
          "An X-ray photon of initial wavelength {{λ_i = 0.0250}} nm undergoes Compton scattering at θ = 90° off a stationary free electron in a graphite target. (a) Taking {{h/(m_e c) = 0.00243}} nm, calculate the scattered wavelength {{λ_f}}. (b) Calculate the magnitudes of the incident photon momentum {{p_i}} and scattered photon momentum {{p_f}}. (c) Calculate the kinetic energy acquired by the recoiling electron in keV. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "At θ = 90°, {{1 - cos 90° = 1}}, so add 0.00243 nm directly to 0.0250 nm.",
          "Use {{p = h/λ}} (with λ converted to metres!) for both incident and scattered momenta.",
          "Use conservation of energy {{E_k = hc/λ_i - hc/λ_f}} and convert joules to keV (divide by {{1.60 * 10^(-16)}}).",
        ],
        modelAnswer:
          "(a) Applying Δλ = (h / m_e c)(1 − cos 90°) = 0.00243 × (1 − 0) = 0.00243 nm gives scattered wavelength λ_f = 0.0250 + 0.00243 = 0.02743 nm (2.743 × 10⁻¹¹ m). (b) Using p = h / λ: incident momentum is p_i = (6.63 × 10⁻³⁴) / (2.50 × 10⁻¹¹) = 2.65 × 10⁻²³ kg m s⁻¹, and scattered momentum is p_f = (6.63 × 10⁻³⁴) / (2.743 × 10⁻¹¹) = 2.42 × 10⁻²³ kg m s⁻¹. (c) By energy conservation, the electron gains the photon's energy loss: E_i = hc / (λ_i e) = 1.989 × 10⁻²⁵ / (2.50 × 10⁻¹¹ × 1.60 × 10⁻¹⁹) = 49.73 keV and E_f = 1.989 × 10⁻²⁵ / (2.743 × 10⁻¹¹ × 1.60 × 10⁻¹⁹) = 45.32 keV, giving recoil kinetic energy E_k = 49.73 − 45.32 = 4.41 keV.",
        markScheme: [
          {
            point: "Finds scattered wavelength λ_f = 0.0250 + 0.00243 = 0.02743 nm.",
            keywords: ["0.02743", "2.743"],
          },
          {
            point: "Calculates incident momentum p_i = 2.65 × 10⁻²³ kg m s⁻¹ and scattered momentum p_f = 2.42 × 10⁻²³ kg m s⁻¹.",
            keywords: ["2.65", "2.42"],
          },
          {
            point: "Evaluates initial and final photon energies as 49.73 keV and 45.32 keV (or 7.96 × 10⁻¹⁵ J and 7.25 × 10⁻¹⁵ J).",
            keywords: ["49.73", "45.32", "7.96", "7.25"],
          },
          {
            point: "Applies energy conservation E_k = E_i − E_f to obtain recoil kinetic energy = 4.41 keV.",
            keywords: ["4.41 kev", "4.41"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly computes λ_f and momenta, with unit or formula errors in the recoil energy step." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate calculations of λ_f = 0.02743 nm, both photon momenta, and recoil electron kinetic energy 4.41 keV." },
        ],
        commonError:
          "Computing recoil electron energy as hc/Δλ instead of (hc/λ_i − hc/λ_f), which vastly overestimates the recoil energy by more than a factor of 100!",
      },
      {
        id: "e1-atom-quantum-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "photoelectric-compton-hl",
        commandTerm: "Explain",
        strategy: "Explaining shifted vs unshifted Compton peaks and angular energy transfer",
        marks: 4,
        question:
          "When monochromatic X-rays of wavelength {{λ_i}} scatter off a carbon target at θ = 90°, a spectrometer detects two distinct intensity peaks: a shifted peak at {{λ_i + 2.43}} pm and an unshifted peak at {{λ_i}}. (a) Explain why the wavelength shift of the shifted peak does not depend on {{λ_i}} or on the target element. (b) Explain the physical origin of the unshifted peak at {{λ_i}}. (c) Explain why the recoiling electron receives zero kinetic energy at θ = 0° and maximum kinetic energy at θ = 180°.",
        hints: [
          "Inspect every variable in {{Δλ = (h/(m_e c))(1 - cos θ)}} — notice neither {{λ_i}} nor Z appears.",
          "Compare scattering off a loosely bound outer electron (mass {{m_e}}) versus a tightly bound inner electron attached to the whole carbon atom (mass M ≫ {{m_e}}).",
          "Evaluate {{(1 - cos θ)}} at θ = 0° and θ = 180° and link Δλ to photon energy loss.",
        ],
        modelAnswer:
          "(a) In Compton's equation Δλ = (h / m_e c)(1 − cos θ), the shift depends solely on fundamental constants (h, c), the electron rest mass m_e, and the scattering angle θ — neither the incident wavelength λ_i nor the target material's proton number appears, provided the struck electrons are loosely bound. (b) The unshifted peak arises when X-rays scatter off tightly bound inner-shell electrons that cannot be knocked free; the entire massive carbon atom recoils as a single unit (M_atom ≈ 22,000 m_e), reducing h / (M_atom c) by over four orders of magnitude so Δλ ≈ 0. (c) At θ = 0°, cos 0° = 1 gives 1 − cos 0° = 0, so Δλ = 0 and the photon passes straight through losing zero energy to the electron. At θ = 180° (head-on backscatter), cos 180° = −1 maximizes 1 − cos θ = 2 (Δλ_max = 4.86 pm), producing the largest photon energy loss and therefore maximum recoil kinetic energy for the electron.",
        markScheme: [
          {
            point: "Cites Δλ = (h/m_e c)(1 − cos θ) to show shift depends only on fundamental constants, electron mass m_e, and angle θ (independent of λ_i and target element).",
            keywords: ["solely on fundamental constants", "electron rest mass", "1 - cos θ"],
          },
          {
            point: "Attributes the unshifted peak to tightly bound inner-shell electrons where the entire massive atom recoils (M ≫ m_e, making h/(Mc) ≈ 0).",
            keywords: ["tightly bound", "entire massive carbon atom", "m_atom"],
          },
          {
            point: "At θ = 0°, 1 − cos 0° = 0 gives Δλ = 0 (undeflected photon loses no energy, so electron gains zero KE).",
            keywords: ["cos 0° = 1", "straight through", "losing zero energy"],
          },
          {
            point: "At θ = 180°, 1 − cos 180° = 2 maximizes Δλ (4.86 pm), maximizing photon energy loss and electron recoil KE.",
            keywords: ["cos 180° = -1", "4.86 pm", "head-on backscatter"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "States θ = 0° and θ = 180° outcomes or mentions bound electrons without full mass-ratio or equation justification." },
          { band: "3–4", marks: [3, 4], descriptor: "Thorough explanation of independence from λ_i, whole-atom recoil for the unshifted peak, and exact cosine analysis of 0° vs 180°." },
        ],
        commonError:
          "Claiming the unshifted peak comes from photons missing all electrons and bouncing off empty space, or assuming cos 180° = 0 so Δλ = 2.43 pm at 180°.",
      },
      {
        id: "e1-atom-quantum-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        strategy: "Mass scaling of de Broglie wavelength at equal accelerating voltage",
        marks: 4,
        question:
          "An electron ({{m_e = 9.11 * 10^(-31)}} kg) and a proton ({{m_p = 1.673 * 10^(-27)}} kg) are each accelerated from rest through the same potential difference of 1600 V. (a) Calculate the de Broglie wavelength of the electron in picometres. (b) Using the mass ratio rather than repeating the full formula from scratch, deduce the de Broglie wavelength of the proton in picometres. (c) Explain why it is physically invalid to calculate either particle's kinetic energy from its de Broglie wavelength using {{E = hc/λ}}. (Use {{h = 6.63 * 10^(-34)}} J s and {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "For the electron, compute {{p_e = sqrt(2 m_e e V)}} and then {{λ_e = h / p_e}} (1 pm = {{10^(-12)}} m).",
          "At identical charge magnitude e and voltage V, {{λ ∝ 1/sqrt(m)}} — divide {{λ_e}} by {{sqrt(m_p / m_e)}}.",
          "Contrast the dispersion relation of a massless photon moving at c with a massive particle moving at v ≪ c.",
        ],
        modelAnswer:
          "(a) The electron's momentum is p_e = √(2 m_e e V) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 1600) = 2.160 × 10⁻²³ kg m s⁻¹, giving de Broglie wavelength λ_e = h / p_e = (6.63 × 10⁻³⁴) / (2.160 × 10⁻²³) = 3.07 × 10⁻¹¹ m = 30.7 pm. (b) Since both carry equal charge magnitude e and experience the same potential difference V, both gain identical kinetic energy E_k = eV, so λ = h / √(2 m E_k) ∝ 1/√m. The scaling factor is √(m_p / m_e) = √(1.673 × 10⁻²⁷ / 9.11 × 10⁻³¹) = √1836 = 42.85, yielding λ_p = 30.70 / 42.85 = 0.716 pm. (c) The equation E = hc / λ applies exclusively to massless photons travelling at speed c (where E = pc). Massive non-relativistic particles travel far slower than c and obey E_k = p² / (2m) = h² / (2 m λ²), so substituting a matter wavelength into hc/λ yields a completely wrong energy.",
        markScheme: [
          {
            point: "Computes electron momentum p_e = 2.16 × 10⁻²³ kg m s⁻¹ and de Broglie wavelength λ_e = 30.7 pm (3.07 × 10⁻¹¹ m).",
            keywords: ["30.7 pm", "2.16", "3.07"],
          },
          {
            point: "Identifies inverse square-root mass scaling λ ∝ 1/√m at equal E_k = eV and computes √(m_p / m_e) = 42.9 (42.85).",
            keywords: ["1/√m", "42.85", "42.9", "1836"],
          },
          {
            point: "Divides λ_e by 42.85 to obtain λ_p = 0.716 pm (7.16 × 10⁻¹³ m).",
            keywords: ["0.716 pm", "7.16"],
          },
          {
            point: "Explains E = hc/λ holds exclusively for massless photons at speed c, whereas non-relativistic massive particles obey E_k = p²/(2m) = h²/(2mλ²).",
            keywords: ["massless photons", "h² / (2 m λ²)", "p² / (2m)"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly calculates λ_e or explains the photon-equation fallacy with an error in proton mass scaling." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate 30.7 pm and 0.716 pm results via √(m_p/m_e) scaling plus crisp distinction between massless photons and massive particles." },
        ],
        commonError:
          "Dividing λ_e by the raw mass ratio 1836 (which applies at equal speed, not equal voltage) instead of √1836 ≈ 42.9, or assuming equal voltage gives equal wavelength.",
      },
      {
        id: "e1-atom-quantum-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Compare",
        strategy: "Contrasting equal-wavelength X-ray photons and non-relativistic electrons",
        marks: 4,
        question:
          "An X-ray photon and a non-relativistic electron both have an identical wavelength of λ = 0.150 nm. (a) Calculate and compare their linear momenta. (b) Calculate the photon's energy in keV and the electron's kinetic energy in eV. (c) Explain why both beams diffract through the exact same angle off a given crystal lattice despite having vastly different energies. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Check {{p = h/λ}} for both a photon and an electron — does mass or speed appear once λ is fixed?",
          "Use {{E = hc/λ}} for the photon and {{E_k = p^2 / (2 m_e)}} for the electron.",
          "Inspect the crystal diffraction condition {{sin θ ∝ λ/d}}.",
        ],
        modelAnswer:
          "(a) Both photons and matter particles obey p = h / λ, so their linear momenta are strictly identical: p = (6.63 × 10⁻³⁴) / (1.50 × 10⁻¹⁰) = 4.42 × 10⁻²⁴ kg m s⁻¹. (b) The photon's energy is E_photon = pc = hc / λ = (4.42 × 10⁻²⁴)(3.00 × 10⁸) = 1.326 × 10⁻¹⁵ J = 8.29 keV. The electron's kinetic energy is E_k = p² / (2 m_e) = (4.42 × 10⁻²⁴)² / (2 × 9.11 × 10⁻³¹) = 1.072 × 10⁻¹⁷ J = 67.0 eV (over 120 times smaller than the photon's energy). (c) Constructive wave interference from crystal planes depends purely on path difference relative to wavelength (sin θ ∝ λ / d), not on particle energy or rest mass; hence matching λ = 0.150 nm guarantees identical diffraction angles.",
        markScheme: [
          {
            point: "States both have identical linear momentum p = h/λ = 4.42 × 10⁻²⁴ kg m s⁻¹.",
            keywords: ["strictly identical", "4.42"],
          },
          {
            point: "Calculates photon energy E_photon = 1.33 × 10⁻¹⁵ J = 8.29 keV.",
            keywords: ["8.29 kev", "1.326", "1.33"],
          },
          {
            point: "Calculates electron kinetic energy E_k = p²/(2 m_e) = 1.07 × 10⁻¹⁷ J = 67.0 eV.",
            keywords: ["67.0 ev", "1.072", "1.07"],
          },
          {
            point: "Explains that diffraction angles depend solely on wavelength relative to lattice spacing (sin θ ∝ λ/d), independent of energy or rest mass.",
            keywords: ["path difference", "λ / d", "not on particle energy"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds momentum or one energy correctly, or explains diffraction without quantifying the energy gap." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact momentum 4.42 × 10⁻²⁴ kg m s⁻¹, exact energies 8.29 keV vs 67.0 eV, and clear geometric diffraction explanation." },
        ],
        commonError:
          "Assuming the X-ray photon has greater momentum because it moves at speed c, or concluding both must have the same energy because their wavelengths match.",
      },
      {
        id: "e1-atom-quantum-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Explain",
        strategy: "Linking de Broglie wavelength to electron-microscope resolution vs macroscopic objects",
        marks: 4,
        question:
          "Explain why a transmission electron microscope operating at 40.0 kV can clearly resolve viruses (~20 nm wide) that remain completely unresolvable under an optical microscope using 500 nm visible light. Include a non-relativistic calculation of the electrons' de Broglie wavelength at 40.0 kV, explain the diffraction limit on resolution, and explain why a 0.050 kg ball moving at 10 m s⁻¹ shows no observable diffraction when passing through a 1.0 m doorway. (Use {{h = 6.63 * 10^(-34)}} J s, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Calculate {{λ = h / sqrt(2 m_e e V)}} with V = 40,000 V and compare your answer in nm with both 20 nm and 500 nm.",
          "Explain why a microscope cannot resolve structures much smaller than the imaging wavelength λ.",
          "Calculate {{λ = h / (mv)}} for the 0.050 kg ball and compare it with 1.0 m.",
        ],
        modelAnswer:
          "At V = 4.00 × 10⁴ V, the non-relativistic electron momentum is p = √(2 m_e e V) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ × 4.00 × 10⁴) = 1.080 × 10⁻²² kg m s⁻¹, giving de Broglie wavelength λ = h / p = 6.14 × 10⁻¹² m = 0.00614 nm. Wave diffraction limits the smallest detail any microscope can resolve to roughly one wavelength λ. Because 500 nm visible light is 25 times larger than a 20 nm virus, light waves diffract around the virus without resolving its structure, whereas 0.00614 nm electron waves are thousands of times smaller than 20 nm and resolve it sharply. By contrast, a 0.050 kg ball moving at 10 m s⁻¹ has momentum p = 0.50 kg m s⁻¹ and de Broglie wavelength λ = (6.63 × 10⁻³⁴) / 0.50 = 1.33 × 10⁻³³ m — utterly minuscule compared with a 1.0 m doorway (λ / d ~ 10⁻³³), so its diffraction angle is effectively zero.",
        markScheme: [
          {
            point: "Calculates de Broglie wavelength of 40.0 kV electrons as λ = 6.14 × 10⁻¹² m (0.00614 nm).",
            keywords: ["6.14", "0.00614 nm"],
          },
          {
            point: "States diffraction limits optical resolution to roughly one wavelength λ (smaller λ gives finer resolution).",
            keywords: ["roughly one wavelength", "smallest detail"],
          },
          {
            point: "Contrasts 500 nm (far larger than 20 nm virus) against 0.00614 nm (thousands of times smaller than 20 nm virus).",
            keywords: ["25 times larger", "thousands of times smaller"],
          },
          {
            point: "Evaluates ball wavelength λ ≈ 1.3 × 10⁻³³ m (or orders of magnitude smaller than 1.0 m doorway), making diffraction angles effectively zero.",
            keywords: ["1.33", "utterly minuscule", "effectively zero"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly computes 40 kV electron wavelength or explains resolution qualitatively, omitting the macroscopic comparison." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate 0.00614 nm and 1.33 × 10⁻³³ m calculations integrated smoothly with diffraction-limited resolution reasoning." },
        ],
        commonError:
          "Writing that a moving ball fails to diffract because its de Broglie wavelength is far LARGER than the doorway, rather than enormously smaller.",
      },
      {
        id: "e1-atom-quantum-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Calculate",
        strategy: "Chaining atomic emission → photoelectric effect → photoelectron de Broglie spread",
        marks: 5,
        question:
          "Hydrogen atoms in the *n* = 4 state ({{E_4 = -0.85}} eV) drop directly to the *n* = 1 ground state ({{E_1 = -13.6}} eV). The emitted ultraviolet photons strike a clean copper surface of work function Φ = 4.50 eV. (a) Calculate the energy (in eV) and wavelength (in nm) of the emitted photons. (b) Determine the stopping potential {{V_s}} required to halt all emitted photoelectrons. (c) Calculate the shortest de Broglie wavelength (in nm) among the emitted photoelectrons, and explain why photoelectrons emitted from deeper below the copper surface have longer de Broglie wavelengths. (Use {{h = 6.63 * 10^(-34)}} J s, {{c = 3.00 * 10^8}} m s⁻¹, {{m_e = 9.11 * 10^(-31)}} kg, {{e = 1.60 * 10^(-19)}} C.)",
        hints: [
          "Find ΔE from n = 4 → 1 first, convert to joules, and compute photon wavelength {{hc / ΔE}}.",
          "Apply {{e V_s = ΔE - Φ}} directly in eV to find {{V_s}} and {{E_(k,max)}}.",
          "Fastest surface electrons have largest momentum {{p_(max) = sqrt(2 m_e E_(k,max))}} and therefore the SHORTEST {{λ = h / p}}.",
        ],
        modelAnswer:
          "(a) The transition releases ΔE = −0.85 − (−13.6) = 12.75 eV = 12.75 × 1.60 × 10⁻¹⁹ = 2.040 × 10⁻¹⁸ J. The photon wavelength is λ_ph = hc / ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (2.040 × 10⁻¹⁸) = 9.75 × 10⁻⁸ m = 97.5 nm. (b) Surface photoelectrons escape with maximum kinetic energy E_k,max = 12.75 − 4.50 = 8.25 eV, requiring a stopping potential V_s = 8.25 V. (c) Converting E_k,max = 8.25 × 1.60 × 10⁻¹⁹ = 1.320 × 10⁻¹⁸ J gives maximum momentum p_max = √(2 × 9.11 × 10⁻³¹ × 1.320 × 10⁻¹⁸) = 1.551 × 10⁻²⁴ kg m s⁻¹ and minimum de Broglie wavelength λ_min = h / p_max = (6.63 × 10⁻³⁴) / (1.551 × 10⁻²⁴) = 4.28 × 10⁻¹⁰ m = 0.428 nm. Deeper electrons lose extra energy in collisions while escaping through the lattice, emerging with smaller kinetic energy and smaller momentum p, which produces a longer de Broglie wavelength since λ = h / p.",
        markScheme: [
          {
            point: "Calculates photon energy ΔE = 12.75 eV (= 2.04 × 10⁻¹⁸ J).",
            keywords: ["12.75 ev", "2.040", "2.04"],
          },
          {
            point: "Calculates emitted Lyman-γ photon wavelength λ_ph = 97.5 nm.",
            keywords: ["97.5 nm", "9.75"],
          },
          {
            point: "Determines E_k,max = 8.25 eV and stopping potential V_s = 8.25 V.",
            keywords: ["8.25 v", "8.25 ev"],
          },
          {
            point: "Calculates p_max = 1.55 × 10⁻²⁴ kg m s⁻¹ and shortest electron de Broglie wavelength λ_min = 0.428 nm (4.28 × 10⁻¹⁰ m).",
            keywords: ["0.428 nm", "4.28", "1.551"],
          },
          {
            point: "Explains that deeper electrons lose energy in collisions, leaving with smaller momentum p and hence larger λ = h/p.",
            keywords: ["extra energy in collisions", "smaller momentum", "λ = h / p"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Completes the hydrogen transition or stopping potential accurately, with algebraic or unit errors in the de Broglie stage." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate calculations through 0.428 nm with one minor rounding slip or incomplete explanation of deeper-electron collisions." },
          { band: "5", marks: [5, 5], descriptor: "Seamless multi-stage synthesis yielding 12.75 eV, 97.5 nm, 8.25 V, 0.428 nm, and crisp collision-momentum explanation." },
        ],
        commonError:
          "Using the full 12.75 eV photon energy instead of subtracting copper's 4.50 eV work function when computing the electron's de Broglie wavelength, or thinking slower electrons have shorter wavelengths.",
      },
      {
        id: "e1-atom-quantum-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        guideRef: "wave-particle-duality-hl",
        commandTerm: "Discuss",
        strategy: "Unified synthesis of Bohr scaling, circular standing waves, and wave–particle duality",
        marks: 6,
        question:
          "Combining de Broglie's circular standing-wave condition {{2π r = n λ}} with Bohr's hydrogen relations ({{r_n = n^2 r_1}}, {{L_n = n h / (2π)}}, with {{r_1 = 5.29 * 10^(-11)}} m): (a) Show how the electron's de Broglie wavelength {{λ_n}} scales with quantum number *n*, and verify numerically that {{λ_3 = 3 λ_1}}. (b) Explain why orbital speed decreases ({{v_n ∝ 1/n}}) even though orbital angular momentum increases ({{L_n ∝ n}}) in higher Bohr states. (c) Evaluate how de Broglie's matter waves gave physical meaning to Bohr's previously arbitrary quantization rule, and contrast when wave behaviour versus particle behaviour dominates across quantum physics.",
        hints: [
          "Substitute {{r_n = n^2 r_1}} into {{λ_n = 2π r_n / n}} to show {{λ_n = 2π n r_1 ∝ n}}, then evaluate {{λ_1}} and {{λ_3}} in nm.",
          "Relate orbital speed to de Broglie wavelength via {{v_n = h / (m_e λ_n)}} (or {{v_n = L_n / (m_e r_n)}}).",
          "Connect integer wavelengths around an orbit to constructive vs destructive self-interference, and summarize propagation/interference vs localized energy-momentum exchange.",
        ],
        modelAnswer:
          "(a) Substituting Bohr's radius scaling r_n = n² r₁ into the circular standing-wave condition 2π r_n = n λ_n yields λ_n = (2π n² r₁) / n = 2π n r₁, demonstrating that λ_n is directly proportional to n (λ_n = n λ₁). Numerically, λ₁ = 2π (5.29 × 10⁻¹¹) = 3.32 × 10⁻¹⁰ m (0.332 nm) and for n = 3 (where r₃ = 9 r₁ = 4.76 × 10⁻¹⁰ m), λ₃ = 2π (4.76 × 10⁻¹⁰) / 3 = 9.97 × 10⁻¹⁰ m (0.997 nm = 3 λ₁). (b) Since orbital angular momentum L_n = m_e v_n r_n grows linearly with n while orbital radius r_n grows faster as n², speed must fall as v_n = L_n / (m_e r_n) ∝ n / n² = 1/n (matching v_n = h / (m_e λ_n) ∝ 1/n); physically, weaker Coulomb attraction at larger radius requires less centripetal speed. (c) Bohr originally postulated mvr = nh/(2π) ad hoc purely to match hydrogen's spectrum without explaining why only integer multiples survived. De Broglie resolved this mystery by showing that an electron wave wrapping around an orbit cancels itself by destructive interference unless an exact integer number of wavelengths closes smoothly in phase (2π r = n λ ⇒ mvr = nh/2π). Across quantum physics, this duality is complementary: wave behaviour governs propagation and probability interference (double-slit fringes, electron diffraction, atomic standing waves), whereas particle behaviour dominates localized energy and momentum exchanges (photoelectric ejection, Compton collisions, and individual detector clicks).",
        markScheme: [
          {
            point: "Substitutes r_n = n² r₁ into 2π r_n = n λ_n to prove λ_n = 2π n r₁ ∝ n (so λ_n = n λ₁).",
            keywords: ["2π n r₁", "directly proportional to n", "n λ₁"],
          },
          {
            point: "Verifies numerically: λ₁ = 0.332 nm (3.32 × 10⁻¹⁰ m) and λ₃ = 0.997 nm (9.97 × 10⁻¹⁰ m = 3 λ₁).",
            keywords: ["0.332 nm", "0.997 nm", "3.32", "9.97"],
          },
          {
            point: "Explains v_n ∝ 1/n from v_n = L_n / (m_e r_n) ∝ n/n² (or from h/(m_e λ_n), or from the weaker Coulomb force at larger radius).",
            keywords: ["grows faster as n²", "weaker coulomb attraction", "n / n²"],
          },
          {
            point: "Explains Bohr's rule was initially ad hoc and de Broglie justified it because non-integer wavelengths suffer destructive interference while exact integers close in phase.",
            keywords: ["ad hoc", "destructive interference", "closes smoothly in phase"],
          },
          {
            point: "Identifies wave behaviour as governing propagation and interference (diffraction, double-slit fringes, atomic standing waves).",
            keywords: ["governs propagation", "double-slit fringes", "electron diffraction"],
          },
          {
            point: "Identifies particle behaviour as governing localized energy/momentum exchanges (photoelectric effect, Compton collisions, individual detector clicks).",
            keywords: ["localized energy", "photoelectric ejection", "compton collisions", "detector clicks"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
          { band: "1–2", marks: [1, 2], descriptor: "Attempts scaling or qualitative duality discussion with algebraic slips or missing numerical verification." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct derivation and verification of λ₃ = 3λ₁ and solid explanation of v_n ∝ 1/n, with partial evaluation of wave–particle complementarity." },
          { band: "5–6", marks: [5, 6], descriptor: "Authoritative, rigorous synthesis uniting λ_n ∝ n derivation, exact 0.332 nm / 0.997 nm check, v_n vs L_n mechanics, standing-wave justification, and wave–particle complementarity." },
        ],
        commonError:
          "Assuming the electron's de Broglie wavelength shrinks as 1/n in higher orbits (forgetting that r_n expands as n² so the electron actually slows down and its wavelength lengthens).",
      },
    ],
  },
];
