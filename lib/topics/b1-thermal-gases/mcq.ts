import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1 — Foundations & Core Concepts (SL + HL)
  // answerIndex spread: [0:4, 1:4, 2:4, 3:3]
  // ===========================================================================
  {
    id: "b1-thermal-gases-m1",
    title: "Paper 1A · Set 1: Thermal Transfers, Greenhouse & Gas Foundations",
    level: "SL",
    questions: [
      {
        id: "b1-thermal-gases-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "thermal-transfers-radiation",
        question:
          "Pure solid wax is heated steadily at its melting point until it has completely melted. Which statement correctly describes what happens to the average random kinetic energy and the intermolecular potential energy of its molecules during melting?",
        options: [
          "Average kinetic energy stays constant; intermolecular potential energy increases.",
          "Average kinetic energy increases; intermolecular potential energy stays constant.",
          "Average kinetic energy increases; intermolecular potential energy also increases.",
          "Average kinetic energy stays constant; intermolecular potential energy decreases.",
        ],
        answerIndex: 0,
        explanation:
          "During melting at constant temperature, average random molecular kinetic energy remains unchanged (since {{E_k = (3/2) k_B T}}). The supplied latent heat breaks rigid lattice bonds, increasing intermolecular potential energy. Thinking kinetic energy increases confuses a phase plateau ({{Q = m L}}) with single-phase warming ({{Q = m c ΔT}}).",
        hints: [
          "What does constant temperature tell you about average random molecular kinetic energy?",
          "Breaking or loosening intermolecular bonds requires energy input — which form of internal energy increases?",
        ],
        strategy: "Separate kinetic energy (temperature) from potential energy (phase)",
      },
      {
        id: "b1-thermal-gases-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "A glass window of area {{2.0}} m² and thickness {{4.0}} mm has thermal conductivity {{k = 0.80}} W m⁻¹ K⁻¹. The inner face is at {{25}} °C and the outer face is at {{15}} °C. What is the steady-state rate of thermal energy transfer through the glass?",
        options: ["4.0 W", "1.6 kW", "4.0 kW", "8.0 kW"],
        answerIndex: 2,
        explanation:
          "Convert thickness to metres: {{Δx = 4.0 * 10^(-3)}} m, and {{ΔT = 25 - 15 = 10}} K. Using {{ΔQ/Δt = k A ΔT / Δx = (0.80 * 2.0 * 10) / (4.0 * 10^(-3)) = 16 / 0.004 = 4000}} W = 4.0 kW. Getting 4.0 W comes from forgetting to convert millimetres to metres.",
        hints: [
          "Write the steady-state conduction equation: {{ΔQ/Δt = k A ΔT / Δx}}.",
          "Convert {{4.0}} mm into metres ({{4.0 * 10^(-3)}} m) before dividing.",
        ],
        strategy: "SI unit conversion before substitution",
      },
      {
        id: "b1-thermal-gases-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "Star X and Star Y both behave as ideal black bodies. Star X has twice the radius of Star Y and half the Kelvin surface temperature of Star Y. What is the luminosity ratio {{L_X / L_Y}}?",
        options: ["{{1/8}}", "{{1/4}}", "{{1/2}}", "{{1}}"],
        answerIndex: 1,
        explanation:
          "For a spherical black body, {{L = σ (4 pi R^2) T^4}}, so {{L ∝ R^2 T^4}}. Therefore {{L_X / L_Y = (R_X/R_Y)^2 (T_X/T_Y)^4 = 2^2 * (1/2)^4 = 4 * (1/16) = 1/4}}. Getting {{1/8}} comes from forgetting to square the radius ratio, while {{1}} comes from squaring the temperature ratio instead of raising it to the fourth power.",
        hints: [
          "How does spherical surface area {{A}} depend on radius {{R}}?",
          "Substitute {{R_X = 2 R_Y}} and {{T_X = (1/2) T_Y}} into {{L ∝ R^2 T^4}}.",
        ],
        strategy: "Proportionality ratios cancel constants",
      },
      {
        id: "b1-thermal-gases-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "A glowing heating element acts as an ideal black body whose peak spectral emission occurs at wavelength {{λ_max = 1.45}} μm. Using Wien's constant {{2.90 * 10^(-3)}} m K, what is the Kelvin temperature of the element?",
        options: ["500 K", "1000 K", "1450 K", "2000 K"],
        answerIndex: 3,
        explanation:
          "Convert {{1.45}} μm to {{1.45 * 10^(-6)}} m. By Wien's displacement law, {{T = (2.90 * 10^(-3)) / (1.45 * 10^(-6)) = 2.00 * 10^3 = 2000}} K. Notice that {{2.90 / 1.45 = 2}} exactly.",
        hints: [
          "Recall Wien's displacement law: {{λ_max T = 2.90 * 10^(-3)}} m K.",
          "Convert {{1.45}} μm to metres ({{1.45 * 10^(-6)}} m) and solve for {{T}}.",
        ],
        strategy: "Wien's displacement law",
      },
      {
        id: "b1-thermal-gases-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "greenhouse-effect",
        question:
          "The solar constant at Earth's orbit is {{S ≈ 1360}} W m⁻², yet the average solar intensity incident across Earth's entire surface is {{S / 4 ≈ 340}} W m⁻². Why does the factor of {{1/4}} appear?",
        options: [
          "Earth intercepts sunlight across a disc of area {{pi R^2}} but spreads it over a sphere of area {{4 pi R^2}}.",
          "Earth's atmosphere reflects three-quarters of all incoming solar radiation back into space.",
          "Earth's elliptical orbit places it twice as far from the Sun during winter as during summer.",
          "Greenhouse gases absorb three-quarters of visible sunlight before it can reach Earth's surface.",
        ],
        answerIndex: 0,
        explanation:
          "Parallel rays from the Sun are intercepted by Earth's circular cross-section of area {{pi R^2}}, giving total incident power {{S pi R^2}}. Dividing by the full spherical surface area {{4 pi R^2}} yields average incident intensity {{S / 4}}. Albedo reflection (~30%) is accounted for separately via {{(1 - α)}}.",
        hints: [
          "What shape does Earth present to a beam of parallel rays arriving from the Sun?",
          "Compare the area of a circle of radius {{R}} with the surface area of a sphere of radius {{R}}.",
        ],
        strategy: "Geometric cross-section vs spherical surface area",
      },
      {
        id: "b1-thermal-gases-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "A rocky exoplanet receives top-of-atmosphere stellar intensity {{S = 1400}} W m⁻² and has global average albedo {{α = 0.40}}. What is the average stellar intensity absorbed by the planet?",
        options: ["140 W m⁻²", "210 W m⁻²", "420 W m⁻²", "840 W m⁻²"],
        answerIndex: 1,
        explanation:
          "Average absorbed intensity is {{I_abs = ((1 - α) S) / 4 = ((1 - 0.40) * 1400) / 4 = 0.60 * 350 = 210}} W m⁻². Getting 140 W m⁻² comes from mistakenly using the reflected fraction {{α = 0.40}} instead of the absorbed fraction {{1 - α = 0.60}}; 840 W m⁻² omits the factor of {{1/4}}.",
        hints: [
          "Albedo {{α}} is the *reflected* fraction — what fraction of incident light is *absorbed*?",
          "Include both {{(1 - α)}} and the spherical averaging factor {{1/4}} in {{I_abs = (1 - α) S / 4}}.",
        ],
        strategy: "Absorbed fraction (1 − α) and spherical factor 1/4",
      },
      {
        id: "b1-thermal-gases-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "greenhouse-effect",
        question:
          "Carbon dioxide (CO₂) and water vapour (H₂O) act as greenhouse gases in Earth's atmosphere, whereas nitrogen (N₂) and oxygen (O₂) do not. Which molecular property explains this difference?",
        options: [
          "CO₂ and H₂O have larger molar masses and therefore sink closer to Earth's warm surface.",
          "CO₂ and H₂O reflect short-wave ultraviolet sunlight directly back down to the ground.",
          "CO₂ and H₂O have vibrational modes that change their dipole moment and resonate with infrared photons.",
          "CO₂ and H₂O undergo chemical combustion when struck by visible photons from the Sun.",
        ],
        answerIndex: 2,
        explanation:
          "Polyatomic greenhouse gases possess natural bending/stretching vibrational frequencies matching Earth's long-wave infrared radiation (~10 μm), and those vibrations vary the molecular electric dipole moment, allowing resonant IR absorption and isotropic re-emission. Symmetric diatomic N₂ and O₂ have zero dipole moment throughout vibration.",
        hints: [
          "What wavelength region does Earth (~288 K) emit strongly in?",
          "What happens to a molecule's electric dipole moment when it resonantly absorbs an infrared photon?",
        ],
        strategy: "Molecular resonance and dipole moment change",
      },
      {
        id: "b1-thermal-gases-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-laws-kmt",
        question:
          "A fixed mass of ideal gas is compressed slowly at constant temperature to half its original volume. According to the kinetic model, why does its pressure double?",
        options: [
          "Average molecular speed stays constant, while wall collision frequency doubles.",
          "Average molecular speed doubles, while wall collision frequency stays constant.",
          "Both average molecular speed and wall collision frequency increase by {{sqrt(2)}}.",
          "Intermolecular repulsive forces double as the mean separation halves.",
        ],
        answerIndex: 0,
        explanation:
          "Because temperature is constant, average translational kinetic energy {{(3/2) k_B T}} — and hence average molecular speed and momentum change per hit — stays strictly unchanged. Halving the volume halves the distance between walls (doubling number density), so wall collision frequency doubles, doubling pressure.",
        hints: [
          "Does constant temperature allow average molecular speed to change?",
          "If molecules travel at the same speed in half the volume, how does their rate of hitting the walls change?",
        ],
        strategy: "Kinetic theory: separate speed (T) from collision frequency (V)",
      },
      {
        id: "b1-thermal-gases-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "A fixed mass of ideal gas occupies {{0.040}} m³ at pressure {{100}} kPa and temperature {{300}} K. The gas is compressed to {{0.020}} m³ and heated to {{450}} K. What is the new pressure?",
        options: ["75 kPa", "150 kPa", "200 kPa", "300 kPa"],
        answerIndex: 3,
        explanation:
          "From the combined gas law {{P_1 V_1 / T_1 = P_2 V_2 / T_2}}, {{P_2 = P_1 (V_1/V_2)(T_2/T_1) = 100 * (0.040/0.020) * (450/300) = 100 * 2 * 1.5 = 300}} kPa. Getting 75 kPa results from inverting the volume ratio, while 150 kPa ignores the volume change and 200 kPa ignores the temperature change.",
        hints: [
          "Use {{P_1 V_1 / T_1 = P_2 V_2 / T_2}} since the number of moles is fixed.",
          "Halving {{V}} multiplies {{P}} by 2; raising {{T}} from 300 K to 450 K multiplies {{P}} by 1.5.",
        ],
        strategy: "Combined gas law ratio scaling",
      },
      {
        id: "b1-thermal-gases-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "gas-laws-kmt",
        question:
          "A sealed vessel contains a mixture of ideal helium gas (molar mass {{4}} g mol⁻¹) and ideal methane gas (molar mass {{16}} g mol⁻¹) in thermal equilibrium. What are the ratios {{E_k(\"He\") / E_k(\"CH4\")}} (average translational kinetic energy) and {{v_rms(\"He\") / v_rms(\"CH4\")}}?",
        options: [
          "Kinetic energy ratio = 4; rms speed ratio = 2",
          "Kinetic energy ratio = 1; rms speed ratio = 2",
          "Kinetic energy ratio = 1; rms speed ratio = 4",
          "Kinetic energy ratio = 0.25; rms speed ratio = 0.5",
        ],
        answerIndex: 1,
        explanation:
          "In thermal equilibrium both gases share the exact same Kelvin temperature {{T}}, so both have the same average translational kinetic energy {{(3/2) k_B T}} (ratio = 1). Since {{(1/2) m v_rms^2}} is equal, {{v_rms ∝ 1/sqrt(m)}}, giving {{v_rms(\"He\") / v_rms(\"CH4\") = sqrt(16/4) = 2}}.",
        hints: [
          "Does {{E_k = (3/2) k_B T}} depend on molecular mass?",
          "Equate {{(1/2) m_1 v_1^2 = (1/2) m_2 v_2^2}} and solve for {{v_1 / v_2}}.",
        ],
        strategy: "Equal T implies equal average Ek, not equal speed",
      },
      {
        id: "b1-thermal-gases-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-laws-kmt",
        question:
          "Under which combination of pressure and temperature does a real gas behave most closely like an ideal gas?",
        options: [
          "High pressure and low temperature",
          "High pressure and high temperature",
          "Low pressure and high temperature",
          "Low pressure and low temperature",
        ],
        answerIndex: 2,
        explanation:
          "At low pressure, molecules are far apart so their own volume is negligible compared to the container volume and intermolecular forces are negligible. At high temperature, molecular kinetic energy far exceeds attractive potential energy, preventing condensation.",
        hints: [
          "Which two ideal-gas assumptions break down when molecules are crammed close together?",
          "When is molecular kinetic energy much larger than intermolecular attraction?",
        ],
        strategy: "Check ideal-gas assumptions directly",
      },
      {
        id: "b1-thermal-gases-m1-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal gas absorbs {{600}} J of thermal energy from a heater while expanding and performing {{250}} J of mechanical work on a piston. What is the change in internal energy {{ΔU}} of the gas?",
        options: ["+350 J", "−350 J", "+850 J", "−850 J"],
        answerIndex: 0,
        explanation:
          "Using the IB First Law {{Q = ΔU + W}} with {{Q = +600}} J (heat supplied to gas) and {{W = +250}} J (work done by gas during expansion): {{ΔU = Q - W = 600 - 250 = +350}} J. Getting +850 J comes from reversing the sign of {{W}}.",
        hints: [
          "Write the IB First Law: {{Q = ΔU + W}}.",
          "Expansion means work is done BY the gas, so {{W = +250}} J.",
        ],
        strategy: "IB First Law sign convention",
      },
      {
        id: "b1-thermal-gases-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas undergoes a rapid adiabatic expansion inside an insulated cylinder. Using the IB First Law convention ({{Q = ΔU + W}}, where {{W}} is work done by the gas), which combination correctly describes {{Q}}, {{W}}, and the temperature change {{ΔT}}?",
        options: [
          "{{Q = 0}}, {{W > 0}}, and temperature increases ({{ΔT > 0}})",
          "{{Q = 0}}, {{W > 0}}, and temperature decreases ({{ΔT < 0}})",
          "{{Q > 0}}, {{W > 0}}, and temperature stays constant ({{ΔT = 0}})",
          "{{Q = 0}}, {{W < 0}}, and temperature decreases ({{ΔT < 0}})",
        ],
        answerIndex: 1,
        explanation:
          "Adiabatic means zero heat transfer ({{Q = 0}}). Expansion means the gas does positive work ({{W > 0}}). By the First Law {{0 = ΔU + W}}, {{ΔU = -W < 0}}, so internal energy and temperature must decrease. Confusing expansion with compression flips the sign of {{W}}.",
        hints: [
          "What does 'adiabatic' fix to zero?",
          "Use {{Q = ΔU + W}} with {{Q = 0}} and {{W > 0}} to find the sign of {{ΔU}}.",
        ],
        strategy: "First Law sign analysis for adiabatic process",
      },
      {
        id: "b1-thermal-gases-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "A Carnot heat engine operates between a hot thermal reservoir at {{327}} °C and a cold thermal reservoir at {{27}} °C. What is its maximum theoretical efficiency?",
        options: ["25%", "33%", "92%", "50%"],
        answerIndex: 3,
        explanation:
          "Always convert to Kelvin first: {{T_H = 327 + 273 = 600}} K and {{T_C = 27 + 273 = 300}} K. Then {{η_Carnot = 1 - T_C / T_H = 1 - 300/600 = 0.50 = 50%}}. Plugging Celsius temperatures directly gives the tempting trap {{1 - 27/327 ≈ 92%}}!",
        hints: [
          "Convert both {{327}} °C and {{27}} °C to Kelvin before using any ratio.",
          "Evaluate {{η_Carnot = 1 - T_C / T_H}}.",
        ],
        strategy: "Always convert to Kelvin before Carnot efficiency",
      },
      {
        id: "b1-thermal-gases-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "A block of ice at {{0}} °C ({{273}} K) melts reversibly by absorbing {{5.46 * 10^4}} J of thermal energy at constant temperature. What is the entropy change {{ΔS}} of the ice-water system?",
        options: ["−200 J K⁻¹", "+100 J K⁻¹", "+200 J K⁻¹", "+400 J K⁻¹"],
        answerIndex: 2,
        explanation:
          "For reversible isothermal heat transfer, {{ΔS = ΔQ / T = +54600 / 273 = +200}} J K⁻¹. Melting increases molecular disorder as rigid solid lattice becomes liquid, confirming {{ΔS > 0}}.",
        hints: [
          "Use {{ΔS = ΔQ / T}} with Kelvin temperature {{T = 273}} K.",
          "Heat enters the ice during melting, so is {{ΔQ}} positive or negative?",
        ],
        strategy: "Isothermal entropy change ΔS = ΔQ/T",
      },
      {
        id: "b1-thermal-gases-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "thermal-transfers-radiation",
        question:
          "Compare {{1.0}} kg of liquid water at {{100}} °C with {{1.0}} kg of steam at {{100}} °C. Which statement correctly compares their average random molecular kinetic energy and total internal energy?",
        options: [
          "Steam has greater average molecular kinetic energy and identical potential energy.",
          "Both have the same average molecular kinetic energy and identical internal energy.",
          "Liquid water has greater internal energy because its molecules are packed closer.",
          "Same average molecular kinetic energy, but steam has greater internal energy.",
        ],
        answerIndex: 3,
        explanation:
          "Because both samples are at the exact same Kelvin temperature ({{373.15}} K), their molecules have identical average random translational kinetic energy ({{E_k = (3/2) k_B T}}). However, converting liquid water to steam adds latent heat of vaporisation {{m L_v}}, greatly increasing intermolecular potential energy and therefore total internal energy {{U}}. Thinking both have identical internal energy confuses temperature with total internal energy.",
        hints: [
          "Does average random molecular kinetic energy depend on phase or solely on Kelvin temperature?",
          "Recall that internal energy {{U}} equals total molecular kinetic energy PLUS total intermolecular potential energy.",
        ],
        strategy: "Distinguish average KE (temperature) from total internal energy (KE + PE)",
      },
      {
        id: "b1-thermal-gases-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "A hot aluminium saucepan cools by {{45}} °C while resting on a kitchen counter. What is the magnitude of this temperature change expressed in kelvin?",
        options: ["228 K", "45 K", "318 K", "0.16 K"],
        answerIndex: 1,
        explanation:
          "Since {{T / \"K\" = t / \"°C\" + 273.15}}, subtracting initial and final temperatures cancels the {{273.15}} offset completely: {{ΔT(\"K\") = Δt(\"°C\") = 45}} K. Getting 318 K comes from mistakenly adding 273 to a temperature *difference* rather than an absolute temperature value.",
        hints: [
          "Write {{T_2 - T_1 = (t_2 + 273.15) - (t_1 + 273.15)}}.",
          "Notice what happens to the constant {{273.15}} when you subtract two temperatures.",
        ],
        strategy: "Temperature differences are identical in °C and K",
      },
      {
        id: "b1-thermal-gases-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "greenhouse-effect",
        question:
          "Which list ranks natural terrestrial surfaces correctly in order from **highest** solar albedo to **lowest** solar albedo?",
        options: [
          "Fresh snow, thick clouds, dense forest, deep ocean water",
          "Deep ocean water, dense forest, thick clouds, fresh snow",
          "Thick clouds, fresh snow, deep ocean water, dense forest",
          "Fresh snow, dense forest, thick clouds, deep ocean water",
        ],
        answerIndex: 0,
        explanation:
          "Typical solar albedos are fresh snow (~0.8–0.9), clouds (~0.5), forests (~0.15), and deep ocean water (~0.06), so reflectivity decreases from bright white snow down to dark open ocean. Reversing the sequence confuses albedo (reflected fraction {{α}}) with absorbed fraction ({{1 - α}}).",
        hints: [
          "High albedo means a bright surface that reflects a large fraction of incoming sunlight.",
        ],
        strategy: "Rank surfaces by reflectivity (albedo α)",
      },
      {
        id: "b1-thermal-gases-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-laws-kmt",
        question:
          "A fixed amount of ideal gas inside a cylinder fitted with a frictionless movable piston is heated slowly at constant pressure. According to the kinetic model, why must the gas volume increase to keep pressure unchanged?",
        options: [
          "Faster molecules hit walls less frequently, so the piston slides outward to preserve momentum.",
          "Heating weakens intermolecular attractions, forcing molecules to spread out at constant speed.",
          "Molecules keep the same speed while heating adds extra gas particles that need more volume.",
          "Faster molecules deliver larger momentum changes per hit, so larger volume lowers collision rate.",
        ],
        answerIndex: 3,
        explanation:
          "Raising Kelvin temperature increases average molecular speed, so each elastic wall collision transfers a larger momentum change {{Δp}}. To maintain constant force per unit area (constant pressure), the wall collision frequency must decrease, which requires a larger volume so molecules travel farther between wall impacts. Claiming heating weakens intermolecular forces contradicts the ideal-gas assumption of zero intermolecular forces.",
        hints: [
          "How does heating affect average molecular speed and the impulse per wall collision?",
          "If each impact hits harder, must molecules strike the walls more often or less often to hold pressure constant?",
        ],
        strategy: "Kinetic theory explanation of Charles's law",
      },
      {
        id: "b1-thermal-gases-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas undergoes an **isovolumetric (isochoric)** heating process inside a rigid sealed tank. Using the IB First Law ({{Q = ΔU + W}}), which statement is correct?",
        options: [
          "Thermal energy supplied equals the mechanical work done by the gas ({{Q = W}}).",
          "Internal energy remains strictly unchanged because the container volume is fixed.",
          "No mechanical work is done ({{W = 0}}), so all thermal energy raises internal energy ({{Q = ΔU}}).",
          "No thermal energy enters the gas ({{Q = 0}}), so pressure rises purely from external work.",
        ],
        answerIndex: 2,
        explanation:
          "Because volume is fixed ({{ΔV = 0}}), the process is a vertical line on a {{P}}–{{V}} graph with zero area under it, so {{W = 0}}. Substituting {{W = 0}} into {{Q = ΔU + W}} yields {{Q = ΔU = (3/2) V ΔP}}. Claiming {{Q = W}} confuses an isovolumetric process with an isothermal process ({{ΔU = 0}}).",
        hints: [
          "Can a gas push a boundary and perform work {{W}} if the volume cannot change?",
          "Substitute {{W = 0}} directly into the IB First Law {{Q = ΔU + W}}.",
        ],
        strategy: "Apply First Law to constant-volume process",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2 — Quantitative Thermal, Greenhouse & Gas Calculations (SL + HL)
  // answerIndex spread: [0:4, 1:3, 2:4, 3:4]
  // ===========================================================================
  {
    id: "b1-thermal-gases-m2",
    title: "Paper 1A · Set 2: Quantitative Calorimetry, Radiation & Gas Problems",
    level: "SL",
    questions: [
      {
        id: "b1-thermal-gases-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "Two solid blocks of identical mass are placed in thermal contact inside an insulated box. Block X ({{c_X = 400}} J kg⁻¹ K⁻¹) starts at {{100}} °C and Block Y ({{c_Y = 800}} J kg⁻¹ K⁻¹) starts at {{40}} °C. What is their final equilibrium temperature?",
        options: ["50 °C", "70 °C", "60 °C", "80 °C"],
        answerIndex: 2,
        explanation:
          "Equate heat lost by X to heat gained by Y: {{m (400) (100 - T_f) = m (800) (T_f - 40)}}. Dividing by {{400 m}} gives {{100 - T_f = 2(T_f - 40) = 2 T_f - 80}}, so {{3 T_f = 180}} and {{T_f = 60}} °C. Guessing the simple midpoint 70 °C ignores that Block Y has twice the heat capacity.",
        hints: [
          "Set {{m c_X (100 - T_f) = m c_Y (T_f - 40)}} — notice mass {{m}} cancels.",
          "Because Block Y has twice the specific heat capacity, {{T_f}} sits closer to 40 °C than to 100 °C.",
        ],
        strategy: "Conservation of energy in thermal mixtures",
      },
      {
        id: "b1-thermal-gases-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "An electric immersion heater rated at {{600}} W warms {{0.50}} kg of an unknown liquid. The liquid's temperature rises steadily at {{0.40}} K s⁻¹ with negligible heat loss. What is the specific heat capacity of the liquid?",
        options: ["3000 J kg⁻¹ K⁻¹", "1500 J kg⁻¹ K⁻¹", "750 J kg⁻¹ K⁻¹", "120 J kg⁻¹ K⁻¹"],
        answerIndex: 0,
        explanation:
          "Differentiating {{Q = m c ΔT}} with respect to time gives {{P = m c (ΔT/Δt)}}. Rearranging: {{c = P / (m (ΔT/Δt)) = 600 / (0.50 * 0.40) = 600 / 0.20 = 3000}} J kg⁻¹ K⁻¹.",
        hints: [
          "Link heater power {{P}} to heating rate {{ΔT/Δt}} via {{P = m c (ΔT/Δt)}}.",
          "Calculate {{m * (ΔT/Δt) = 0.50 * 0.40 = 0.20}} kg K s⁻¹ first, then divide {{600}} by it.",
        ],
        strategy: "Power form of specific heat capacity",
      },
      {
        id: "b1-thermal-gases-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "Star P has luminosity {{L}} and sits at distance {{d}} from Earth, producing apparent brightness {{b}}. Star Q has luminosity {{9L}} and sits at distance {{3 d}} from Earth. What is the apparent brightness of Star Q?",
        options: ["{{b / 3}}", "{{3 b}}", "{{9 b}}", "{{b}}"],
        answerIndex: 3,
        explanation:
          "Apparent brightness follows {{b = L / (4 pi d^2)}}. For Star Q, {{b_Q = (9L) / (4 pi (3 d)^2) = (9L) / (9 * 4 pi d^2) = b}}. The factor of 9 in luminosity cancels exactly with the {{3^2 = 9}} from the inverse-square distance law.",
        hints: [
          "Write {{b = L / (4 pi d^2)}} for both stars.",
          "Remember that distance {{d}} is **squared** in the denominator.",
        ],
        strategy: "Inverse-square brightness ratio",
      },
      {
        id: "b1-thermal-gases-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "A metal sphere's temperature increases from {{27}} °C to {{327}} °C while its emissivity and surface area stay constant. By what factor does its total radiated power increase?",
        options: ["4", "16", "12", "32"],
        answerIndex: 1,
        explanation:
          "Convert both temperatures to Kelvin: {{T_1 = 27 + 273 = 300}} K and {{T_2 = 327 + 273 = 600}} K, so {{T_2 / T_1 = 2}}. By Stefan–Boltzmann ({{P ∝ T^4}}), power rises by {{2^4 = 16}}. Dividing Celsius values ({{327/27 ≈ 12}}) is the classic Kelvin conversion trap.",
        hints: [
          "Convert {{27}} °C and {{327}} °C into Kelvin first.",
          "Apply Stefan–Boltzmann scaling {{P_2 / P_1 = (T_2 / T_1)^4}}.",
        ],
        strategy: "Stefan–Boltzmann fourth-power Kelvin scaling",
      },
      {
        id: "b1-thermal-gases-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "A matte painted plate at temperature {{500}} K radiates thermal energy at an intensity of {{1772}} W m⁻². Taking {{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴, what is the emissivity {{e}} of the plate?",
        options: ["0.25", "0.40", "0.50", "0.80"],
        answerIndex: 2,
        explanation:
          "First compute ideal blackbody intensity at 500 K: {{σ T^4 = (5.67 * 10^(-8)) * 500^4 = (5.67 * 10^(-8)) * (6.25 * 10^10) = 3544}} W m⁻². Thus {{e = I / (σ T^4) = 1772 / 3544 = 0.50}}.",
        hints: [
          "Recall emissivity {{e = I_emitted / (σ T^4)}}.",
          "Evaluate {{500^4 = 6.25 * 10^10}} K⁴ carefully before multiplying by {{5.67 * 10^(-8)}}.",
        ],
        strategy: "Emissivity relative to ideal blackbody intensity",
      },
      {
        id: "b1-thermal-gases-m2-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "greenhouse-effect",
        question:
          "Planet A (airless black body of albedo {{α}}) orbits a star at distance {{r}} and has equilibrium surface temperature {{T}}. Planet B (identical albedo {{α}} and emissivity 1) orbits the same star at distance {{4 r}}. What is Planet B's equilibrium temperature?",
        options: ["{{T / 16}}", "{{T / 8}}", "{{T / 4}}", "{{T / 2}}"],
        answerIndex: 3,
        explanation:
          "Stellar intensity obeys the inverse-square law {{S ∝ 1/r^2}}, so at {{4 r}} the intensity falls by {{4^2 = 16}}. Since radiative equilibrium gives {{σ T^4 ∝ S}}, we have {{T_B^4 = T^4 / 16}}, hence {{T_B = T / (16^(1/4)) = T / 2}}.",
        hints: [
          "How does incident stellar intensity {{S}} scale when orbital radius quadruples?",
          "Substitute that factor into {{σ T^4 = (1 - α) S / 4}} and take the fourth root.",
        ],
        strategy: "Combine inverse-square law with T⁴ radiative balance",
      },
      {
        id: "b1-thermal-gases-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "greenhouse-effect",
        question:
          "Which sequence accurately describes the **ice-albedo positive feedback loop** in Earth's polar climate?",
        options: [
          "Warming melts sea ice → albedo decreases → more sunlight is absorbed → warming accelerates.",
          "Warming melts sea ice → albedo increases → more sunlight is reflected → warming slows down.",
          "Warming melts sea ice → emissivity drops to zero → less IR escapes → surface cools rapidly.",
          "Warming melts sea ice → solar constant increases → atmospheric CO₂ vanishes → cooling begins.",
        ],
        answerIndex: 0,
        explanation:
          "Snow-covered ice has high albedo (~0.85), while exposed dark ocean water has very low albedo (~0.06). Melting ice lowers global albedo {{α}}, raising absorbed solar intensity {{(1 - α) S / 4}} and amplifying the initial warming (positive feedback).",
        hints: [
          "Which surface has higher albedo: bright white sea ice or dark open ocean water?",
          "If global albedo {{α}} falls, does {{1 - α}} increase or decrease?",
        ],
        strategy: "Trace sign of albedo change in positive feedback",
      },
      {
        id: "b1-thermal-gases-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "The Sun has surface temperature {{5800}} K and Earth's surface has average temperature {{290}} K. Treating both as black bodies, what is the ratio of Earth's peak emission wavelength to the Sun's peak emission wavelength, {{λ_max(\"Earth\") / λ_max(\"Sun\")}}?",
        options: ["10", "20", "0.05", "400"],
        answerIndex: 1,
        explanation:
          "By Wien's displacement law {{λ_max ∝ 1/T}}, so {{λ_max(\"Earth\") / λ_max(\"Sun\") = T_Sun / T_Earth = 5800 / 290 = 20}}. Earth peaks around 10 μm (infrared) compared to the Sun's 0.50 μm (visible light).",
        hints: [
          "From {{λ_max T = \"const\"}}, peak wavelength is inversely proportional to Kelvin temperature.",
          "Compute {{T_Sun / T_Earth = 5800 / 290}}.",
        ],
        strategy: "Inverse ratio via Wien's law",
      },
      {
        id: "b1-thermal-gases-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "An ideal gas occupies volume {{0.0831}} m³ at pressure {{2.0 * 10^5}} Pa and temperature {{400}} K. Given {{R = 8.31}} J K⁻¹ mol⁻¹, how many moles of gas are present?",
        options: ["0.50 mol", "2.0 mol", "2.5 mol", "5.0 mol"],
        answerIndex: 3,
        explanation:
          "Rearrange {{P V = n R T}} to {{n = (P V) / (R T) = (2.0 * 10^5 * 0.0831) / (8.31 * 400)}}. Notice {{0.0831 / 8.31 = 0.01}}, leaving {{n = (2.0 * 10^5 * 0.01) / 400 = 2000 / 400 = 5.0}} mol.",
        hints: [
          "Solve {{P V = n R T}} for {{n}}.",
          "Spot the clean cancellation {{0.0831 / 8.31 = 10^(-2)}} before multiplying!",
        ],
        strategy: "Ideal gas equation with clean power-of-10 cancellation",
      },
      {
        id: "b1-thermal-gases-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "gas-laws-kmt",
        question:
          "A sealed rigid tank of ideal gas is heated from {{300}} K to {{1200}} K. By what factor does the root-mean-square speed {{v_rms}} of the gas molecules increase?",
        options: ["1.4", "1.5", "2.0", "4.0"],
        answerIndex: 2,
        explanation:
          "Since {{(1/2) m v_rms^2 = (3/2) k_B T}}, we have {{v_rms ∝ sqrt(T)}}. Quadrupling the Kelvin temperature ({{1200/300 = 4}}) multiplies {{v_rms}} by {{sqrt(4) = 2.0}}. Picking 4.0 gives the increase in *kinetic energy* (and pressure), not rms speed.",
        hints: [
          "Average kinetic energy scales with {{T}}, and kinetic energy is proportional to {{v_rms^2}}.",
          "Take the square root of {{T_2 / T_1 = 1200 / 300}}.",
        ],
        strategy: "Root-mean-square speed scales as √T",
      },
      {
        id: "b1-thermal-gases-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "A cylinder of volume {{0.040}} m³ contains an ideal monatomic gas at pressure {{3.0 * 10^5}} Pa. What is the total internal energy {{U}} of the gas?",
        options: ["18 kJ", "12 kJ", "8.0 kJ", "30 kJ"],
        answerIndex: 0,
        explanation:
          "For an ideal monatomic gas, {{U = (3/2) n R T = (3/2) P V}}. Substituting gives {{U = 1.5 * (3.0 * 10^5) * 0.040 = 1.5 * 12000 = 18000}} J = 18 kJ. Getting 12 kJ omits the factor of {{3/2}}.",
        hints: [
          "Substitute {{n R T = P V}} into the monatomic internal energy formula {{U = (3/2) n R T}}.",
          "Compute {{1.5 * P * V}} in joules and convert to kJ.",
        ],
        strategy: "Direct U = (3/2)PV shortcut",
      },
      {
        id: "b1-thermal-gases-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas expands isobarically at constant pressure {{2.0 * 10^5}} Pa from {{0.010}} m³ to {{0.030}} m³. What percentage of the thermal energy {{Q}} supplied to the gas is converted into mechanical work {{W}}?",
        options: ["25%", "50%", "60%", "40%"],
        answerIndex: 3,
        explanation:
          "At constant pressure, {{W = P ΔV}} and {{ΔU = (3/2) P ΔV}}, so by the First Law {{Q = ΔU + W = (5/2) P ΔV}}. Thus {{W / Q = 1 / (5/2) = 2/5 = 40%}} (while 60% goes into raising internal energy {{ΔU}}).",
        hints: [
          "Express both {{W}} and {{ΔU}} in terms of {{P ΔV}} for a monatomic gas at constant pressure.",
          "Divide {{W}} by {{Q = ΔU + W}} — notice {{P ΔV}} cancels completely!",
        ],
        strategy: "Energy partition in monatomic isobaric expansion",
      },
      {
        id: "b1-thermal-gases-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas at pressure {{P_0}} and volume {{8 V_0}} is compressed adiabatically to volume {{V_0}}. What is its final pressure?",
        options: ["{{8 P_0}}", "{{32 P_0}}", "{{16 P_0}}", "{{64 P_0}}"],
        answerIndex: 1,
        explanation:
          "For an adiabatic process of a monatomic ideal gas, {{P_1 V_1^(5/3) = P_2 V_2^(5/3)}}. Therefore {{P_2 = P_0 (8 V_0 / V_0)^(5/3) = P_0 * (8^(1/3))^5 = P_0 * 2^5 = 32 P_0}}. Getting {{8 P_0}} mistakenly applies Boyle's isothermal law ({{P V = \"const\"}}).",
        hints: [
          "Recall the monatomic adiabatic equation {{P V^(5/3) = \"const\"}}.",
          "Take the cube root of 8 first ({{8^(1/3) = 2}}), then raise to the 5th power.",
        ],
        strategy: "Monatomic adiabatic relation PV^(5/3) = const",
      },
      {
        id: "b1-thermal-gases-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal gas undergoes a clockwise rectangular cycle on a {{P}}–{{V}} diagram between pressures {{1.0 * 10^5}} Pa and {{4.0 * 10^5}} Pa, and between volumes {{0.020}} m³ and {{0.060}} m³. What is the net work done by the gas in one complete cycle?",
        options: ["+12 kJ", "−12 kJ", "+16 kJ", "+24 kJ"],
        answerIndex: 0,
        explanation:
          "For a clockwise closed cycle on a {{P}}–{{V}} diagram, net work done BY the gas equals the positive enclosed area: {{W_net = ΔP * ΔV = (4.0 - 1.0) * 10^5 * (0.060 - 0.020) = (3.0 * 10^5) * 0.040 = +12000}} J = +12 kJ. Getting +24 kJ multiplies maximum {{P}} by maximum {{V}} instead of taking the rectangle's side lengths.",
        hints: [
          "On a {{P}}–{{V}} diagram, net work in a cycle equals the enclosed area of the loop.",
          "Is a clockwise loop positive work (heat engine) or negative work (refrigerator)?",
        ],
        strategy: "Enclosed p–V loop area = net work",
      },
      {
        id: "b1-thermal-gases-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "thermodynamics-hl",
        question:
          "During a spontaneous free expansion into a vacuum, the number of accessible microstates {{Ω}} of a gas increases by a factor of {{e^4}}. Using Boltzmann's formula {{S = k_B ln Ω}}, what is the entropy change {{ΔS}} of the gas?",
        options: ["{{k_B / 4}}", "{{e^4 k_B}}", "{{4 k_B}}", "{{k_B ln 4}}"],
        answerIndex: 2,
        explanation:
          "{{ΔS = S_2 - S_1 = k_B ln(e^4 Ω_1) - k_B ln Ω_1 = k_B ln(e^4) = 4 k_B}}. Because the natural logarithm turns multiplicative factors in microstates into additive entropy changes, {{ln(e^4) = 4}}.",
        hints: [
          "Write {{ΔS = k_B ln(Ω_2 / Ω_1)}} using log rules.",
          "Simplify {{ln(e^4)}}.",
        ],
        strategy: "Boltzmann statistical entropy S = kB ln Ω",
      },
      {
        id: "b1-thermal-gases-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "The cosmic microwave background behaves as an ideal black body at temperature {{2.73}} K. Using Wien's displacement law ({{λ_max T = 2.90 * 10^(-3)}} m K), what is its peak emission wavelength {{λ_max}}?",
        options: ["0.106 mm", "1.06 mm", "10.6 mm", "1.06 μm"],
        answerIndex: 1,
        explanation:
          "Rearranging Wien's displacement law gives {{λ_max = (2.90 * 10^(-3)) / 2.73 = 1.06 * 10^(-3)}} m = {{1.06}} mm (in the microwave region). Getting {{1.06}} μm comes from confusing {{10^(-3)}} m (millimetres) with {{10^(-6)}} m (micrometres).",
        hints: [
          "Divide Wien's constant {{2.90 * 10^(-3)}} m K by {{T = 2.73}} K.",
          "Convert the result in metres into millimetres ({{1}} m = {{1000}} mm).",
        ],
        strategy: "Wien's law with metric prefix conversion",
      },
      {
        id: "b1-thermal-gases-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "Star X has luminosity {{4 L_Sun}} (four times the Sun's luminosity). An exoplanet with global albedo {{α = 0.25}} orbits Star X at {{2.0}} AU. Taking the solar constant at {{1.0}} AU from the Sun as {{1360}} W m⁻², what is the average stellar intensity absorbed by this exoplanet?",
        options: ["85 W m⁻²", "170 W m⁻²", "510 W m⁻²", "255 W m⁻²"],
        answerIndex: 3,
        explanation:
          "By the inverse-square law {{S = L / (4 pi d^2)}}, multiplying luminosity by 4 while doubling distance ({{2^2 = 4}}) leaves stellar intensity unchanged at {{S_X = 1360}} W m⁻². Average absorbed intensity is {{I_abs = ((1 - 0.25) * 1360) / 4 = 0.75 * 340 = 255}} W m⁻². Getting 85 W m⁻² comes from mistakenly using the reflected fraction {{α = 0.25}} instead of {{1 - α = 0.75}}.",
        hints: [
          "First find the stellar intensity {{S_X}} at {{2.0}} AU using {{S ∝ L / d^2}}.",
          "Apply {{I_abs = ((1 - α) S_X) / 4}} using the absorbed fraction {{1 - α}}.",
        ],
        strategy: "Combine inverse-square stellar intensity with planetary albedo balance",
      },
      {
        id: "b1-thermal-gases-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "A sealed glass bulb of volume {{2.0 * 10^(-3)}} m³ holds an ideal gas at pressure {{1.38 * 10^5}} Pa and temperature {{500}} K. Given {{k_B = 1.38 * 10^(-23)}} J K⁻¹, how many gas molecules {{N}} are inside the bulb?",
        options: [
          "{{4.0 * 10^22}}",
          "{{4.0 * 10^25}}",
          "{{2.0 * 10^24}}",
          "{{8.0 * 10^21}}",
        ],
        answerIndex: 0,
        explanation:
          "From {{P V = N k_B T}}, {{N = (P V) / (k_B T) = (1.38 * 10^5 * 2.0 * 10^(-3)) / (1.38 * 10^(-23) * 500)}}. Cancelling {{1.38}} gives {{(2.0 * 10^2) / (5.0 * 10^(-21)) = 4.0 * 10^22}} molecules. Getting {{4.0 * 10^25}} results from dropping the {{10^(-3)}} exponent on the volume.",
        hints: [
          "Use the molecular form of the ideal gas law: {{P V = N k_B T}}.",
          "Cancel the factor {{1.38}} in numerator and denominator before combining powers of 10.",
        ],
        strategy: "Molecular ideal gas equation PV = NkBT",
      },
      {
        id: "b1-thermal-gases-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "Exactly {{2.0}} mol of an ideal monatomic gas expands adiabatically while its temperature falls from {{500}} K to {{300}} K. Given {{R = 8.31}} J K⁻¹ mol⁻¹, what is the mechanical work {{W}} done BY the gas?",
        options: ["−4986 J", "+4986 J", "+3324 J", "+8310 J"],
        answerIndex: 1,
        explanation:
          "In an adiabatic process {{Q = 0}}, so the IB First Law gives {{W = -ΔU = -(3/2) n R ΔT}}. With {{ΔT = 300 - 500 = -200}} K, {{W = -(3/2)(2.0)(8.31)(-200) = +4986}} J. Choosing −4986 J gives {{ΔU}} instead of {{W}}, while +3324 J omits the monatomic factor {{3/2}}.",
        hints: [
          "Substitute {{Q = 0}} into {{Q = ΔU + W}} to relate {{W}} directly to {{ΔU}}.",
          "Use {{ΔU = (3/2) n R (T_2 - T_1)}} and check that expansion gives positive {{W}}.",
        ],
        strategy: "Adiabatic work via W = −ΔU",
      },
      {
        id: "b1-thermal-gases-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "A {{0.10}} kg sample of refrigerant vapour condenses reversibly into liquid at a constant temperature of {{250}} K (specific latent heat of vaporisation {{L_v = 2.00 * 10^5}} J kg⁻¹). What is the entropy change {{ΔS}} of the refrigerant?",
        options: ["+80.0 J K⁻¹", "+800 J K⁻¹", "−80.0 J K⁻¹", "−800 J K⁻¹"],
        answerIndex: 2,
        explanation:
          "During condensation, thermal energy leaves the refrigerant: {{ΔQ = -m L_v = -0.10 * (2.00 * 10^5) = -20000}} J. Therefore {{ΔS = ΔQ / T = -20000 / 250 = -80.0}} J K⁻¹. Picking +80.0 J K⁻¹ forgets that condensation releases heat and makes the refrigerant more ordered ({{ΔS < 0}}), while −800 J K⁻¹ omits the mass {{0.10}} kg.",
        hints: [
          "Does thermal energy enter or leave a vapour when it condenses into a liquid?",
          "Compute {{ΔQ = -m L_v}} and divide by Kelvin temperature {{T = 250}} K.",
        ],
        strategy: "Signed isothermal entropy change during condensation",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3 — Exam-Style Graphs, Ratios & HL Thermodynamics
  // answerIndex spread: [0:3, 1:4, 2:4, 3:4]
  // ===========================================================================
  {
    id: "b1-thermal-gases-m3",
    title: "Paper 1A · Set 3: Graphs, Models & HL Thermodynamic Cycles",
    level: "HL",
    questions: [
      {
        id: "b1-thermal-gases-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "thermal-transfers-radiation",
        question:
          "Equal masses of Liquid X and Liquid Y are heated separately by identical constant-power heaters. On a temperature–time graph, the straight-line gradient of Liquid X is twice that of Liquid Y. What is the ratio of their specific heat capacities {{c_X / c_Y}}?",
        options: ["2.0", "0.5", "4.0", "0.25"],
        answerIndex: 1,
        explanation:
          "From {{P = m c (ΔT/Δt)}}, the temperature–time gradient is {{ΔT/Δt = P / (m c)}}. With identical {{P}} and {{m}}, specific heat capacity is **inversely proportional** to gradient, so twice the gradient means half the specific heat capacity: {{c_X / c_Y = 0.5}}.",
        hints: [
          "Express the gradient {{ΔT/Δt}} in terms of {{P}}, {{m}}, and {{c}}.",
          "Does a steeper heating graph mean a larger or smaller specific heat capacity?",
        ],
        strategy: "Gradient interpretation of heating curves",
      },
      {
        id: "b1-thermal-gases-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "Two flat slabs of equal cross-sectional area and equal thickness are bonded face-to-face. Slab 1 has thermal conductivity {{k}} (outer face held at {{90}} °C) and Slab 2 has thermal conductivity {{2 k}} (outer face held at {{30}} °C). In steady state, what is the temperature at the interface between the two slabs?",
        options: ["70 °C", "60 °C", "45 °C", "50 °C"],
        answerIndex: 3,
        explanation:
          "In steady state, the rate of heat conduction is identical through both slabs: {{k A (90 - T_m) / d = 2 k A (T_m - 30) / d}}. Cancelling {{k A / d}} gives {{90 - T_m = 2 T_m - 60}}, so {{3 T_m = 150}} and {{T_m = 50}} °C. The poorer conductor (Slab 1) supports twice the temperature drop (40 K vs 20 K).",
        hints: [
          "In steady state with no heat stored at the boundary, how do the heat transfer rates {{ΔQ/Δt}} through Slab 1 and Slab 2 compare?",
          "Set {{k (90 - T_m) = 2 k (T_m - 30)}} and solve for {{T_m}}.",
        ],
        strategy: "Equal steady-state heat flux in series slabs",
      },
      {
        id: "b1-thermal-gases-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "A {{2.0}} kW immersion heater boils water steadily at {{100}} °C ({{L_v = 2.26 * 10^6}} J kg⁻¹). Assuming all electrical energy goes into vaporisation, what mass of water boils away in {{113}} s?",
        options: ["0.10 kg", "0.20 kg", "0.50 kg", "1.0 kg"],
        answerIndex: 0,
        explanation:
          "Total thermal energy supplied is {{Q = P t = 2000 * 113 = 2.26 * 10^5}} J. Using {{Q = m L_v}}, the vaporised mass is {{m = (2.26 * 10^5) / (2.26 * 10^6) = 0.10}} kg.",
        hints: [
          "First find total energy supplied {{Q = P t}} (convert {{2.0}} kW to watts).",
          "Divide {{Q}} by {{L_v = 2.26 * 10^6}} J kg⁻¹.",
        ],
        strategy: "Electrical power linked to latent heat",
      },
      {
        id: "b1-thermal-gases-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "greenhouse-effect",
        question:
          "In a simple single-layer greenhouse model, a blackbody planet surface at temperature {{T_s}} emits infrared intensity {{σ T_s^4}}, which is completely absorbed by an isothermal blackbody atmosphere at temperature {{T_a}}. The atmosphere radiates {{σ T_a^4}} upward to space and {{σ T_a^4}} downward to the surface. If top-of-atmosphere equilibrium holds ({{I_in = σ T_a^4}}), what is the ratio {{T_s / T_a}}?",
        options: ["1.41", "2.00", "1.19", "0.84"],
        answerIndex: 2,
        explanation:
          "At the surface, energy balance gives {{σ T_s^4 = I_in + σ T_a^4 = σ T_a^4 + σ T_a^4 = 2 σ T_a^4}}. Hence {{(T_s / T_a)^4 = 2}}, so {{T_s / T_a = 2^(1/4) ≈ 1.19}}. Choosing 1.41 takes the square root instead of the fourth root.",
        hints: [
          "Write the energy balance at the surface: emitted {{σ T_s^4}} equals absorbed solar {{I_in}} plus downward atmospheric IR {{σ T_a^4}}.",
          "Substitute {{I_in = σ T_a^4}} and take the **fourth root** of the ratio.",
        ],
        strategy: "Single-layer radiative balance algebra",
      },
      {
        id: "b1-thermal-gases-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "An ice-covered airless blackbody planet has albedo {{α_1 = 0.84}} and equilibrium surface temperature {{200}} K. If its ice melts so its albedo drops to {{α_2 = 0.19}} while incident stellar intensity stays constant, what is its new equilibrium temperature?",
        options: ["250 K", "300 K", "450 K", "225 K"],
        answerIndex: 1,
        explanation:
          "From {{σ T^4 = (1 - α) S / 4}}, we have {{(T_2 / T_1)^4 = (1 - α_2) / (1 - α_1) = (1 - 0.19) / (1 - 0.84) = 0.81 / 0.16 = 81 / 16}}. Taking the fourth root gives {{T_2 / T_1 = 3 / 2 = 1.5}}, so {{T_2 = 1.5 * 200 = 300}} K.",
        hints: [
          "Compute both absorbed fractions: {{1 - 0.84 = 0.16}} and {{1 - 0.19 = 0.81}}.",
          "Notice {{81 = 3^4}} and {{16 = 2^4}} when taking the fourth root of {{(T_2 / T_1)^4}}!",
        ],
        strategy: "Fourth-root albedo scaling",
      },
      {
        id: "b1-thermal-gases-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "greenhouse-effect",
        question:
          "Suppose atmospheric carbon dioxide concentration increases abruptly while solar output and planetary albedo remain unchanged. What happens immediately before Earth reaches a new thermal equilibrium?",
        options: [
          "Incoming absorbed solar intensity increases while outgoing infrared radiation stays unchanged.",
          "Outgoing infrared radiation to space increases above absorbed solar intensity until Earth cools.",
          "Both absorbed solar intensity and outgoing infrared radiation drop immediately to zero.",
          "Outgoing infrared radiation to space temporarily drops below absorbed solar intensity, warming Earth.",
        ],
        answerIndex: 3,
        explanation:
          "Extra CO₂ absorbs more outgoing terrestrial IR, so top-of-atmosphere outgoing IR briefly falls below the constant absorbed solar intensity (~238 W m⁻²). This net positive energy imbalance warms Earth's surface and lower atmosphere until outgoing IR rises back to restore radiative balance.",
        hints: [
          "Does adding CO₂ directly change how much visible sunlight Earth absorbs?",
          "If more outgoing IR is absorbed by the atmosphere, is Energy In greater or less than Energy Out at the top of the atmosphere?",
        ],
        strategy: "Top-of-atmosphere energy imbalance drives temperature change",
      },
      {
        id: "b1-thermal-gases-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "An ideal gas has density {{ρ = 1.2}} kg m⁻³ and exerts pressure {{P = 1.0 * 10^5}} Pa. Using kinetic theory ({{P = (1/3) ρ v_rms^2}}), what is the root-mean-square speed of its molecules?",
        options: ["289 m s⁻¹", "408 m s⁻¹", "500 m s⁻¹", "866 m s⁻¹"],
        answerIndex: 2,
        explanation:
          "Rearranging {{P = (1/3) ρ v_rms^2}} gives {{v_rms = sqrt((3 P) / ρ) = sqrt((3.0 * 10^5) / 1.2) = sqrt(2.5 * 10^5) = 500}} m s⁻¹. Getting 289 m s⁻¹ forgets the factor of 3 in the numerator.",
        hints: [
          "Solve {{P = (1/3) ρ v_rms^2}} for {{v_rms}}.",
          "Evaluate {{3 * 10^5 / 1.2 = 250000}} and then take the square root.",
        ],
        strategy: "Kinetic theory pressure–speed relation",
      },
      {
        id: "b1-thermal-gases-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "Two rigid vessels at the same constant temperature are connected by a closed tap. Vessel X has volume {{2V}} and contains an ideal gas at {{300}} kPa; Vessel Y has volume {{V}} and contains the same gas at {{60}} kPa. The tap is opened at constant temperature. What is the final equilibrium pressure?",
        options: ["220 kPa", "180 kPa", "240 kPa", "360 kPa"],
        answerIndex: 0,
        explanation:
          "Total moles are conserved at constant {{T}}, so {{P_final V_total = P_X V_X + P_Y V_Y}}. Thus {{P_final (3 V) = 300(2 V) + 60(V) = 660 V}}, giving {{P_final = 660 / 3 = 220}} kPa. Choosing 180 kPa mistakenly takes the unweighted average of 300 and 60 kPa.",
        hints: [
          "Since {{n_total = n_X + n_Y}} and {{T}} is constant, sum the {{P V}} products before mixing.",
          "Divide the total {{P V}} by the combined volume {{2 V + V = 3 V}}.",
        ],
        strategy: "Conservation of moles in connected gas vessels",
      },
      {
        id: "b1-thermal-gases-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "A rigid cylinder initially holds {{4.0}} mol of ideal gas at {{400}} kPa and {{300}} K. A valve leaks gas until the pressure drops to {{240}} kPa while the temperature rises to {{360}} K. How many moles of gas remain inside the cylinder?",
        options: ["1.6 mol", "2.0 mol", "2.4 mol", "2.9 mol"],
        answerIndex: 1,
        explanation:
          "Since volume {{V}} and {{R}} are constant, {{n ∝ P / T}}. Thus {{n_2 = n_1 (P_2/P_1)(T_1/T_2) = 4.0 * (240/400) * (300/360) = 4.0 * 0.60 * (5/6) = 2.0}} mol. Getting 2.4 mol ignores the rise in temperature.",
        hints: [
          "From {{P V = n R T}} at constant {{V}}, {{(P_1)/(n_1 T_1) = (P_2)/(n_2 T_2)}}.",
          "Carefully place {{T_1 / T_2}} (not {{T_2 / T_1}}) when solving for {{n_2}}.",
        ],
        strategy: "Variable-mole ideal gas ratio",
      },
      {
        id: "b1-thermal-gases-m3-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-laws-kmt",
        question:
          "A fixed mass of ideal gas is heated at constant volume and its pressure {{P}} (vertical axis) is plotted against Celsius temperature {{t}} (horizontal axis), giving a straight line. What physical quantity is represented by the horizontal-axis intercept?",
        options: [
          "The boiling point of the gas at standard atmospheric pressure",
          "The internal energy of one mole of gas at room temperature",
          "The triple point of water on the Celsius temperature scale",
          "Absolute zero (−273.15 °C), where extrapolated ideal-gas pressure is zero",
        ],
        answerIndex: 3,
        explanation:
          "Since {{P = (n R / V)(t + 273.15)}}, setting {{P = 0}} yields {{t = -273.15}} °C — absolute zero, the temperature at which classical molecular kinetic energy and ideal-gas pressure extrapolate to zero.",
        hints: [
          "Write {{P}} as a linear function of Celsius temperature {{t}} using {{T = t + 273.15}}.",
          "Find the value of {{t}} when {{P = 0}}.",
        ],
        strategy: "Extrapolation of linear gas law graphs",
      },
      {
        id: "b1-thermal-gases-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "thermodynamics-hl",
        question:
          "Two identical samples of an ideal monatomic gas start at the same state {{(P_1, V_1)}} and expand to the same final volume {{V_2}}: Sample X expands isothermally, while Sample Y expands adiabatically. Which comparison is correct?",
        options: [
          "Sample Y does more work and ends at a higher pressure than Sample X.",
          "Both samples do equal work because they undergo the same volume change.",
          "Sample X does more work and ends at a higher temperature than Sample Y.",
          "Sample X does less work because no thermal energy enters Sample X.",
        ],
        answerIndex: 2,
        explanation:
          "On a {{P}}–{{V}} diagram, the adiabatic curve ({{P ∝ V^(-5/3)}}) drops more steeply below the isotherm ({{P ∝ V^(-1)}}). Therefore the area under the isotherm (work done by Sample X) is strictly larger, and Sample X remains at {{T_1}} while Sample Y cools below {{T_1}}.",
        hints: [
          "Sketch an isotherm and an adiabat starting from the same point {{(P_1, V_1)}} — which curve stays higher as {{V}} increases?",
          "Compare the area under each curve from {{V_1}} to {{V_2}}.",
        ],
        strategy: "Compare slopes and areas of isotherms vs adiabats",
      },
      {
        id: "b1-thermal-gases-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "thermodynamics-hl",
        question:
          "An engineer claims to have built a cyclic heat engine operating between reservoirs at {{800}} K and {{200}} K that absorbs {{1000}} J per cycle and rejects only {{200}} J to the cold reservoir. Why is this claim physically impossible?",
        options: [
          "It violates the First Law because total energy out does not equal energy in.",
          "Its 80% efficiency exceeds the 75% Carnot limit, violating the Second Law.",
          "It cannot absorb heat at 800 K unless the cold reservoir is at absolute zero.",
          "A cyclic engine must reject at least 50% of its input heat regardless of temperature.",
        ],
        answerIndex: 1,
        explanation:
          "The claimed efficiency is {{η = (1000 - 200)/1000 = 80%}}. However, the maximum possible Carnot efficiency between 800 K and 200 K is {{η_Carnot = 1 - 200/800 = 75%}}. Operating at 80% would produce {{ΔS_total = -1000/800 + 200/200 = -0.25}} J K⁻¹ < 0, violating the Second Law.",
        hints: [
          "Compute both the claimed efficiency {{1 - Q_C / Q_H}} and the Carnot maximum {{1 - T_C / T_H}}.",
          "Check whether energy is conserved (First Law) vs whether total entropy decreases (Second Law).",
        ],
        strategy: "Test engine claims against both First and Second Laws",
      },
      {
        id: "b1-thermal-gases-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal gas executes a clockwise triangular cycle on a {{P}}–{{V}} diagram with vertices at {{A(0.010 \" m\"^3, 1.0 * 10^5 \" Pa\")}}, {{B(0.010 \" m\"^3, 4.0 * 10^5 \" Pa\")}}, and {{C(0.030 \" m\"^3, 1.0 * 10^5 \" Pa\")}}. What is the net work done by the gas per cycle?",
        options: ["+3.0 kJ", "+6.0 kJ", "+4.0 kJ", "+1.5 kJ"],
        answerIndex: 0,
        explanation:
          "The loop is a right-angled triangle of base {{ΔV = 0.030 - 0.010 = 0.020}} m³ and height {{ΔP = (4.0 - 1.0) * 10^5 = 3.0 * 10^5}} Pa. Since the cycle runs clockwise, {{W_net = +(1/2) * base * height = 0.5 * 0.020 * 3.0 * 10^5 = +3000}} J = +3.0 kJ. Forgetting the {{1/2}} gives +6.0 kJ.",
        hints: [
          "Plot the three vertices on a quick {{P}}–{{V}} sketch — notice the right angle at vertex A.",
          "Area of a triangle is {{(1/2) * ΔV * ΔP}}.",
        ],
        strategy: "Geometric area of triangular p–V loop",
      },
      {
        id: "b1-thermal-gases-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "Through a metal rod, {{600}} J of thermal energy flows spontaneously from a large hot reservoir held at {{600}} K to a large cold reservoir held at {{300}} K. What is the net entropy change {{ΔS_total}} of the two reservoirs?",
        options: ["0 J K⁻¹", "−1.0 J K⁻¹", "+1.0 J K⁻¹", "+3.0 J K⁻¹"],
        answerIndex: 2,
        explanation:
          "The hot reservoir loses heat ({{ΔS_H = -600 / 600 = -1.0}} J K⁻¹) while the cold reservoir gains heat ({{ΔS_C = +600 / 300 = +2.0}} J K⁻¹). Summing gives {{ΔS_total = -1.0 + 2.0 = +1.0}} J K⁻¹ > 0, confirming spontaneous conduction is irreversible.",
        hints: [
          "Compute {{ΔS_H = -Q / T_H}} (heat leaving hot body) and {{ΔS_C = +Q / T_C}} (heat entering cold body).",
          "Add the signed entropy changes together.",
        ],
        strategy: "Total entropy change across two thermal reservoirs",
      },
      {
        id: "b1-thermal-gases-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "thermodynamics-hl",
        question:
          "A Carnot engine initially operates between {{T_H = 600}} K and {{T_C = 300}} K (efficiency 50%). Engineers can either raise {{T_H}} by {{100}} K (keeping {{T_C = 300}} K) OR lower {{T_C}} by {{100}} K (keeping {{T_H = 600}} K). Which modification yields the greater efficiency?",
        options: [
          "Raising {{T_H}} by 100 K gives higher efficiency (66.7% vs 57.1%).",
          "Both modifications produce the exact same new efficiency of 60.0%.",
          "Neither modification changes Carnot efficiency because {{T_H - T_C}} increases by the same 100 K.",
          "Lowering {{T_C}} by 100 K gives higher efficiency (66.7% vs 57.1%).",
        ],
        answerIndex: 3,
        explanation:
          "Raising {{T_H}} to 700 K gives {{η_1 = 1 - 300/700 = 4/7 ≈ 57.1%}}. Lowering {{T_C}} to 200 K gives {{η_2 = 1 - 200/600 = 2/3 ≈ 66.7%}}. Reducing {{T_C}} shrinks the numerator of {{T_C/T_H}} proportionally much more than increasing the larger denominator {{T_H}}.",
        hints: [
          "Compute {{1 - 300/700}} and compare it directly with {{1 - 200/600}}.",
          "Remember that {{η = (T_H - T_C) / T_H}} — keeping {{T_H}} smaller while raising the numerator by 100 K produces a bigger fraction!",
        ],
        strategy: "Compare fractional sensitivity of ηCarnot = 1 − TC/TH",
      },
      {
        id: "b1-thermal-gases-m3-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "A {{0.50}} kg block of ice at {{0.0}} °C ({{L_f = 3.34 * 10^5}} J kg⁻¹) is dropped into {{0.50}} kg of water at {{20.0}} °C ({{c_w = 4200}} J kg⁻¹ K⁻¹) inside a perfectly insulated container. What is the final equilibrium temperature of the mixture?",
        options: ["0.0 °C", "10.0 °C", "4.0 °C", "−29.8 °C"],
        answerIndex: 0,
        explanation:
          "First check whether the water has enough thermal energy to melt all the ice. Cooling {{0.50}} kg of water from 20.0 °C to 0.0 °C releases at most {{Q_w = 0.50 * 4200 * 20.0 = 42000}} J, whereas melting all {{0.50}} kg of ice requires {{Q_ice = 0.50 * 3.34 * 10^5 = 167000}} J. Because {{Q_w < Q_ice}}, only part of the ice (~0.13 kg) melts and the ice–water mixture equilibrates at {{0.0}} °C. Blindly assuming complete melting produces the unphysical trap −29.8 °C.",
        hints: [
          "Before solving for {{T_f}}, compare the maximum heat the warm water can release down to 0 °C with {{m_ice L_f}}.",
          "If the water cannot supply enough energy to melt all the ice, what temperature do ice and liquid water coexist at?",
        ],
        strategy: "Check phase-change energy threshold before solving for Tf",
      },
      {
        id: "b1-thermal-gases-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "greenhouse-effect",
        question:
          "Two airless blackbody planets ({{e = 1}}), Planet X of radius {{R}} and Planet Y of radius {{2 R}}, have identical albedo {{α = 0.30}} and orbit the same star at identical distance {{d}}. What are the ratios of their equilibrium surface temperatures {{T_Y / T_X}} and total radiated powers {{P_Y / P_X}}?",
        options: [
          "{{T_Y / T_X = 2}} and {{P_Y / P_X = 4}}",
          "{{T_Y / T_X = 1}} and {{P_Y / P_X = 2}}",
          "{{T_Y / T_X = 1}} and {{P_Y / P_X = 4}}",
          "{{T_Y / T_X = 4}} and {{P_Y / P_X = 16}}",
        ],
        answerIndex: 2,
        explanation:
          "In radiative equilibrium, {{σ T^4 = ((1 - α) S) / 4}}, where planet radius {{R}} cancels completely between intercepted area {{pi R^2}} and emitting area {{4 pi R^2}}. Thus {{T_Y / T_X = 1}}. However, total radiated power {{P = σ (4 pi R^2) T^4 ∝ R^2}}, so doubling radius multiplies total power by {{2^2 = 4}}. Assuming {{T_Y / T_X = 2}} forgets that a larger planet emits over a proportionally larger surface area.",
        hints: [
          "Does planetary radius {{R}} appear anywhere in {{σ T^4 = (1 - α) S / 4}}?",
          "Once you know {{T_Y = T_X}}, how does total radiated power {{P = σ (4 pi R^2) T^4}} scale with {{R}}?",
        ],
        strategy: "Separate intensive equilibrium temperature from extensive total power",
      },
      {
        id: "b1-thermal-gases-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "gas-laws-kmt",
        question:
          "For a fixed amount of ideal gas, volume {{V}} (vertical axis) is plotted against Kelvin temperature {{T}} (horizontal axis) at two different constant pressures {{P_1}} and {{P_2}}, giving two straight lines through the origin. The gradient of the {{P_1}} line is twice the gradient of the {{P_2}} line. What is the ratio {{P_1 / P_2}}?",
        options: ["2.0", "0.50", "4.0", "0.25"],
        answerIndex: 1,
        explanation:
          "Rearranging {{P V = n R T}} into {{V = (n R / P) T}} shows that the gradient of a {{V}}–{{T}} graph is {{n R / P}}, which is inversely proportional to pressure {{P}}. Therefore, twice the gradient implies half the pressure: {{P_1 / P_2 = 0.50}}. Choosing 2.0 mistakenly assumes steeper lines correspond to higher pressure.",
        hints: [
          "Express {{V}} as a linear function of {{T}} using {{P V = n R T}} to identify the gradient.",
          "Check whether {{P}} sits in the numerator or the denominator of the gradient.",
        ],
        strategy: "Identify physical meaning of gas-law graph gradients",
      },
      {
        id: "b1-thermal-gases-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas moves from initial state {{A(V_1, P_1)}} to final state {{B(V_2, P_2)}} (with {{V_2 > V_1}} and {{P_2 > P_1}}) via two routes. Route 1 heats isovolumetrically to {{P_2}} then expands isobarically to {{V_2}}; Route 2 expands isobarically at {{P_1}} to {{V_2}} then heats isovolumetrically to {{P_2}}. How do their internal energy changes and heat inputs compare?",
        options: [
          "{{ΔU_1 = ΔU_2}} and {{Q_1 > Q_2}}",
          "{{ΔU_1 = ΔU_2}} and {{Q_1 = Q_2}}",
          "{{ΔU_1 > ΔU_2}} and {{Q_1 > Q_2}}",
          "{{ΔU_1 = ΔU_2}} and {{Q_1 < Q_2}}",
        ],
        answerIndex: 0,
        explanation:
          "Internal energy {{U = (3/2) P V}} is a state function depending solely on start and end states {{A}} and {{B}}, so {{ΔU_1 = ΔU_2}}. However, work is the area under the {{P}}–{{V}} path: Route 1 expands at higher pressure {{P_2}} ({{W_1 = P_2 ΔV}}), while Route 2 expands at lower pressure {{P_1}} ({{W_2 = P_1 ΔV}}), giving {{W_1 > W_2}}. By {{Q = ΔU + W}}, {{Q_1 > Q_2}}. Picking {{Q_1 = Q_2}} treats heat as a state function.",
        hints: [
          "Does {{ΔU}} depend on the path between state A and state B?",
          "Compare the work areas {{P_2 (V_2 - V_1)}} and {{P_1 (V_2 - V_1)}}, then apply {{Q = ΔU + W}}.",
        ],
        strategy: "State function ΔU vs path-dependent W and Q",
      },
      {
        id: "b1-thermal-gases-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal gas in a refrigerator executes an **anticlockwise** closed cycle on a {{P}}–{{V}} diagram with enclosed area {{5.0}} kJ. Each cycle extracts {{15.0}} kJ of thermal energy from the cold interior. Using the IB sign convention, what are the net work {{W_net}} done BY the gas and the heat {{Q_hot}} rejected to the warm room per cycle?",
        options: [
          "{{W_net = +5.0}} kJ and {{Q_hot = 10.0}} kJ",
          "{{W_net = -5.0}} kJ and {{Q_hot = 10.0}} kJ",
          "{{W_net = +5.0}} kJ and {{Q_hot = 20.0}} kJ",
          "{{W_net = -5.0}} kJ and {{Q_hot = 20.0}} kJ",
        ],
        answerIndex: 3,
        explanation:
          "An anticlockwise {{P}}–{{V}} cycle means net external work is done ON the gas, so work done BY the gas is {{W_net = -5.0}} kJ. Around a closed cycle {{ΔU = 0}}, so {{Q_net = W_net = -5.0}} kJ; writing {{Q_net = Q_cold - Q_hot = 15.0 - Q_hot = -5.0}} kJ gives {{Q_hot = 20.0}} kJ rejected to the room. Getting {{Q_hot = 10.0}} kJ subtracts work instead of adding the compressor energy to the extracted heat.",
        hints: [
          "Does an anticlockwise {{P}}–{{V}} loop represent positive or negative work done BY the gas?",
          "By energy conservation over a cycle, rejected heat to the warm room must equal heat extracted from the cold space PLUS work input.",
        ],
        strategy: "Anticlockwise p–V cycle energy balance",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4 — MCQ Paper 4 (SL & HL Core Concepts & Applications)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "b1-thermal-gases-m4",
    title: "MCQ Paper 4",
    level: "SL",
    questions: [
      {
        id: "b1-thermal-gases-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "thermal-transfers-radiation",
        question:
          "Pure liquid naphthalene cools steadily in air and reaches its freezing point, producing a flat horizontal plateau on its temperature–time graph as it solidifies. What happens to the average random kinetic energy and intermolecular potential energy of its molecules during this plateau?",
        options: [
          "Average kinetic energy decreases; intermolecular potential energy stays constant.",
          "Average kinetic energy stays constant; intermolecular potential energy decreases.",
          "Both average kinetic energy and intermolecular potential energy decrease steadily.",
          "Average kinetic energy stays constant; intermolecular potential energy increases.",
        ],
        answerIndex: 1,
        explanation:
          "A flat plateau means constant temperature, so average random molecular kinetic energy ({{E_k = (3/2) k_B T}}) stays constant. As rigid solid bonds form, latent heat of fusion is released to the surroundings, so intermolecular potential energy decreases. Thinking potential energy increases reverses freezing and melting.",
        hints: [
          "What does the flat temperature plateau reveal about average random molecular kinetic energy?",
        ],
        strategy: "Phase-change plateau on a cooling curve",
      },
      {
        id: "b1-thermal-gases-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "A cylindrical metal rod conducts thermal energy at steady-state rate {{P}} between two fixed temperature reservoirs. A second cylindrical rod of the same metal has twice the radius and half the length between the same two reservoirs. What is the steady-state conduction rate through the second rod?",
        options: ["{{2 P}}", "{{4 P}}", "{{16 P}}", "{{8 P}}"],
        answerIndex: 3,
        explanation:
          "Steady-state conduction obeys {{ΔQ / Δt = k A ΔT / Δx}} with circular cross-sectional area {{A = pi r^2}}. Doubling the radius quadruples the area ({{2^2 = 4}}), and halving the length {{Δx}} doubles the temperature gradient, multiplying the conduction rate by {{4 * 2 = 8}}, giving {{8 P}}. Getting {{4 P}} forgets to square the radius when scaling circular area.",
        hints: [
          "How does the cross-sectional area {{A = pi r^2}} of a cylinder change when radius {{r}} doubles?",
          "Substitute {{A -> 4 A}} and {{Δx -> Δx / 2}} into {{ΔQ / Δt = k A ΔT / Δx}}.",
        ],
        strategy: "Geometric scaling of steady-state conduction",
      },
      {
        id: "b1-thermal-gases-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "thermal-transfers-radiation",
        question:
          "At room temperature, a solid copper bar conducts thermal energy several hundred times faster than an identical glass bar. Which microscopic feature accounts for copper's much higher thermal conductivity?",
        options: [
          "Copper has mobile delocalised electrons that transfer kinetic energy alongside lattice vibrations.",
          "Copper atoms circulate in rapid convection currents throughout the solid metal crystal lattice.",
          "Copper has zero intermolecular forces between atoms, allowing unimpeded ballistic energy transfer.",
          "Copper emits far stronger internal blackbody radiation through its opaque crystal structure.",
        ],
        answerIndex: 0,
        explanation:
          "Thermal conduction in non-metallic solids such as glass relies solely on neighbouring lattice vibrations (phonons). Metals like copper also possess high densities of mobile delocalised electrons that move rapidly through the lattice and transfer kinetic energy far faster. Convection cannot occur in solids because atoms cannot undergo bulk fluid flow.",
        hints: [
          "What mobile charge carriers exist inside metals that are absent in insulators like glass?",
        ],
        strategy: "Microscopic mechanism of conduction in metals vs non-metals",
      },
      {
        id: "b1-thermal-gases-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "An electric kettle rated at {{2.4}} kW heats {{1.0}} kg of water ({{c_w = 4200}} J kg⁻¹ K⁻¹) from {{20}} °C to {{95}} °C in {{150}} s. What percentage of the supplied electrical energy is absorbed by the water?",
        options: ["75.0%", "80.0%", "87.5%", "95.0%"],
        answerIndex: 2,
        explanation:
          "Thermal energy gained by the water is {{Q = m c ΔT = 1.0 * 4200 * (95 - 20) = 315000}} J. Total electrical energy supplied is {{E = P t = 2400 * 150 = 360000}} J. The absorbed percentage is {{(315000 / 360000) * 100% = (7/8) * 100% = 87.5%}} (the remaining 12.5% warms the kettle body and surroundings). Getting 75.0% confuses {{ΔT = 75}} K with the efficiency percentage.",
        hints: [
          "Compute both the thermal energy absorbed by the water ({{Q = m c ΔT}}) and total electrical energy supplied ({{E = P t}}).",
          "Divide {{Q}} by {{E}} and express as a percentage.",
        ],
        strategy: "Calorimetry with heater efficiency",
      },
      {
        id: "b1-thermal-gases-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "thermal-transfers-radiation",
        question:
          "A hot-water radiator mounted near the floor warms a closed room primarily by natural convection. What causes the warmed air next to the radiator to rise toward the ceiling?",
        options: [
          "Heated air molecules lose mass individually and therefore experience less gravitational pull.",
          "Heated air expands so its density decreases, and buoyancy drives it upward as cooler air sinks.",
          "Heated air radiates ultraviolet photons downward, creating upward reaction thrust on the gas.",
          "Heated air increases its density as faster molecules collide, pushing cooler air down beneath it.",
        ],
        answerIndex: 1,
        explanation:
          "Natural convection is bulk fluid circulation driven by buoyancy: warming causes the air to expand to a larger volume {{V}} for the same mass {{m}}, lowering its density {{ρ = m/V}}. The less-dense warm air rises while cooler, denser air sinks to take its place. Individual air molecules never lose mass when heated.",
        hints: [
          "How does thermal expansion affect the density {{ρ = m / V}} of a pocket of warm air?",
        ],
        strategy: "Density and buoyancy mechanism of convection",
      },
      {
        id: "b1-thermal-gases-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "Star M and Star N are spherical black bodies of identical radius. Star M has surface temperature {{3000}} K and Star N has surface temperature {{9000}} K. What are the ratios {{λ_max(N) / λ_max(M)}} and {{L_N / L_M}}?",
        options: [
          "{{λ_max(N) / λ_max(M) = 1/3}} and {{L_N / L_M = 81}}",
          "{{λ_max(N) / λ_max(M) = 3}} and {{L_N / L_M = 81}}",
          "{{λ_max(N) / λ_max(M) = 1/3}} and {{L_N / L_M = 9}}",
          "{{λ_max(N) / λ_max(M) = 1/9}} and {{L_N / L_M = 27}}",
        ],
        answerIndex: 0,
        explanation:
          "Since {{T_N / T_M = 9000 / 3000 = 3}}, Wien's law ({{λ_max ∝ 1/T}}) gives {{λ_max(N) / λ_max(M) = 1/3}}. With identical radii (identical surface area {{A}}), Stefan–Boltzmann ({{L = σ A T^4}}) gives {{L_N / L_M = 3^4 = 81}}. Choosing {{L_N / L_M = 9}} squares the temperature ratio instead of raising it to the fourth power.",
        hints: [
          "Find {{T_N / T_M}} first, then apply Wien's law ({{λ_max ∝ 1/T}}).",
          "For identical radii, Stefan–Boltzmann gives {{L ∝ T^4}} — compute {{3^4}} carefully.",
        ],
        strategy: "Combined Wien and Stefan–Boltzmann scaling",
      },
      {
        id: "b1-thermal-gases-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "greenhouse-effect",
        question:
          "Which statement correctly distinguishes **albedo** ({{α}}) from **emissivity** ({{e}}) for a planetary surface?",
        options: [
          "Albedo measures emitted infrared power per kelvin, whereas emissivity measures absorbed solar power.",
          "Albedo applies only to atmospheric gases, whereas emissivity applies only to solid rock surfaces.",
          "Albedo is the fraction of incident radiation absorbed, whereas emissivity is the fraction reflected.",
          "Albedo is the fraction of incident radiation reflected, whereas emissivity compares emission to a black body.",
        ],
        answerIndex: 3,
        explanation:
          "Albedo {{α = P_scattered / P_incident}} is the dimensionless fraction of incident radiation reflected or scattered back to space, while emissivity {{e = I_emitted / (σ T^4)}} is the ratio of thermal power emitted per unit area to that of an ideal black body at the same temperature {{T}}. Confusing albedo with the absorbed fraction mixes up {{α}} and {{1 - α}}.",
        hints: [
          "Recall the defining formulas {{α = P_scattered / P_incident}} and {{e = I_emitted / (σ T^4)}}.",
        ],
        strategy: "Exact definitions of albedo vs emissivity",
      },
      {
        id: "b1-thermal-gases-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "greenhouse-effect",
        question:
          "Earth's atmosphere (~255 K) is colder than Earth's surface (~288 K), yet infrared radiation emitted downward by the atmosphere raises Earth's equilibrium surface temperature. Why does this NOT violate the Second Law of Thermodynamics?",
        options: [
          "Greenhouse molecules perform chemical work to pump infrared photons up a temperature gradient.",
          "The Second Law applies only to conduction in solids and never constrains electromagnetic radiation.",
          "Photons travel both ways, reducing net cooling while net thermal flow remains from surface to space.",
          "Downward infrared photons carry negative entropy that cancels the surface's upward emission.",
        ],
        answerIndex: 2,
        explanation:
          "The Second Law forbids spontaneous **net** heat flow from cold to hot, not one-way travel of individual photons. Every object above 0 K radiates photons isotropically; atmospheric back-radiation (152 W m⁻²) simply slows the surface's net cooling rate so the surface warms until its upward emission (390 W m⁻²) balances absorbed sunlight (238 W m⁻²) plus downward IR, leaving net heat flow strictly upward from the warmer surface to the colder atmosphere and space.",
        hints: [
          "Does the Second Law forbid individual photons moving from a cooler body to a warmer body, or only *net* spontaneous heat flow?",
          "Compare the upward IR intensity from Earth's surface (~390 W m⁻²) with the downward IR from the atmosphere (~152 W m⁻²).",
        ],
        strategy: "Net heat flow vs two-way photon exchange",
      },
      {
        id: "b1-thermal-gases-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "greenhouse-effect",
        question:
          "A spherical airless asteroid of radius {{R}} and albedo {{α}} orbits the Sun where the perpendicular solar intensity is {{S}}. Which expression gives the **total solar power** (in watts) absorbed by the entire asteroid?",
        options: [
          "{{(1 - α) S pi R^2}}",
          "{{((1 - α) S) / 4}}",
          "{{4 pi R^2 (1 - α) S}}",
          "{{α S pi R^2}}",
        ],
        answerIndex: 0,
        explanation:
          "The spherical asteroid intercepts parallel solar rays across its circular cross-sectional disc of area {{pi R^2}}, giving total incident power {{S pi R^2}}. Multiplying by the absorbed fraction {{(1 - α)}} yields total absorbed power {{P_abs = (1 - α) S pi R^2}}. Choosing {{((1 - α) S) / 4}} gives average absorbed *intensity* (W m⁻²), not total power (W), while {{4 pi R^2 (1 - α) S}} wrongly uses spherical area instead of cross-sectional disc area.",
        hints: [
          "Check the SI units: total power is measured in watts (W = W m⁻² × m²).",
          "What cross-sectional area does a sphere of radius {{R}} present to a beam of parallel sunlight?",
        ],
        strategy: "Distinguish total intercepted power (πR²) from global average intensity (/4)",
      },
      {
        id: "b1-thermal-gases-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "greenhouse-effect",
        question:
          "Which statement accurately contrasts Earth's atmospheric greenhouse effect with BOTH a glass garden greenhouse and stratospheric ozone depletion?",
        options: [
          "Atmospheric greenhouse gases block wind convection exactly like glass panes and enlarge the ozone hole.",
          "Atmospheric greenhouse gases absorb and re-emit terrestrial IR, unlike glass stopping convection or ozone absorbing UV.",
          "The atmospheric greenhouse effect is driven by extra UV sunlight entering through the Antarctic ozone hole.",
          "Glass garden greenhouses trap heat solely by vibrating CO₂ molecules, while ozone absorbs infrared radiation.",
        ],
        answerIndex: 1,
        explanation:
          "Atmospheric greenhouse gases (H₂O, CO₂, CH₄, N₂O) warm Earth by resonantly absorbing outgoing long-wave terrestrial infrared radiation in the troposphere and re-emitting it isotropically. By contrast, a glass garden greenhouse stays warm primarily by physically suppressing convective mixing with outside air, and stratospheric ozone depletion is a distinct process concerning absorption of incoming ultraviolet radiation.",
        hints: [
          "How does a garden greenhouse stop warmed air from rising away?",
          "Which spectral band (UV vs IR) does stratospheric ozone absorb, compared with greenhouse gases?",
        ],
        strategy: "Separate radiative IR trapping from convection suppression and UV ozone physics",
      },
      {
        id: "b1-thermal-gases-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "A flat northern region is covered 40% by fresh snow (albedo {{0.80}}) and 60% by dark coniferous forest (albedo {{0.15}}). Assuming uniform solar illumination, what is the area-weighted average albedo of the region?",
        options: ["0.48", "0.54", "0.59", "0.41"],
        answerIndex: 3,
        explanation:
          "Compute the area-weighted mean: {{α_avg = (0.40 * 0.80) + (0.60 * 0.15) = 0.32 + 0.09 = 0.41}}. Getting 0.48 takes the unweighted arithmetic average {{(0.80 + 0.15)/2 = 0.475}}, while 0.59 gives the absorbed fraction {{1 - 0.41}} instead of the albedo.",
        hints: [
          "Weight each surface's albedo by its fractional area: {{α_avg = f_1 α_1 + f_2 α_2}}.",
          "Evaluate {{0.40 * 0.80 + 0.60 * 0.15}}.",
        ],
        strategy: "Area-weighted planetary albedo",
      },
      {
        id: "b1-thermal-gases-m4-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-laws-kmt",
        question:
          "The Boltzmann constant is defined by {{k_B = R / N_A = 1.38 * 10^(-23)}} J K⁻¹. What is the physical meaning of {{k_B}}?",
        options: [
          "The average speed of one mole of ideal gas molecules at standard temperature and pressure.",
          "The total internal energy required to vaporise one kilogram of an ideal monatomic gas.",
          "The universal gas constant per single molecule, linking Kelvin temperature to molecular kinetic energy.",
          "The number of gas molecules contained inside one cubic metre at atmospheric pressure.",
        ],
        answerIndex: 2,
        explanation:
          "Dividing the molar gas constant {{R}} (J K⁻¹ mol⁻¹) by Avogadro's constant {{N_A}} (mol⁻¹) yields the gas constant per individual molecule, {{k_B}} (J K⁻¹), which directly links Kelvin temperature to average translational kinetic energy via {{E_k = (3/2) k_B T}}. Confusing {{k_B}} with {{N_A}} or number density ignores its units of J K⁻¹.",
        hints: [
          "Look at the units of {{R}} (J K⁻¹ mol⁻¹) divided by {{N_A}} (molecules per mol).",
        ],
        strategy: "Dimensional and physical meaning of kB = R/NA",
      },
      {
        id: "b1-thermal-gases-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "A car tyre of constant internal volume is inflated to an absolute pressure of {{200}} kPa at {{17}} °C ({{290}} K). After motorway driving, the air inside warms to {{46}} °C ({{319}} K). Treating the air as an ideal gas, what is the new absolute pressure inside the tyre?",
        options: ["182 kPa", "220 kPa", "246 kPa", "541 kPa"],
        answerIndex: 1,
        explanation:
          "At constant volume and fixed moles, Gay-Lussac's (Pressure) law gives {{P_1 / T_1 = P_2 / T_2}} in Kelvin. Thus {{P_2 = 200 * (319 / 290) = 200 * 1.10 = 220}} kPa. Getting 541 kPa comes from substituting Celsius temperatures directly ({{200 * 46 / 17}}), while 182 kPa inverts the Kelvin ratio.",
        hints: [
          "Use the pressure law {{P_1 / T_1 = P_2 / T_2}} strictly with Kelvin temperatures.",
          "Notice {{319 = 290 + 29}}, so {{319 / 290 = 1.10}} cleanly!",
        ],
        strategy: "Gay-Lussac pressure law with Kelvin temperatures",
      },
      {
        id: "b1-thermal-gases-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-laws-kmt",
        question:
          "Why does the numerical factor {{1/3}} appear in the kinetic-theory pressure equation {{P = (1/3) ρ v_rms^2}}?",
        options: [
          "Random motion is equal along three perpendicular axes, so only one-third of mean square speed hits a given wall.",
          "Only one-third of the gas molecules in a container are moving at any instant while two-thirds are at rest.",
          "Each molecule loses two-thirds of its kinetic energy during elastic collisions with the container walls.",
          "Pressure is exerted equally on only three of the six faces of a cubic container at any instant.",
        ],
        answerIndex: 0,
        explanation:
          "By three-dimensional isotropy of random thermal motion, {{v_rms^2 = mean(v_x^2) + mean(v_y^2) + mean(v_z^2)}} with {{mean(v_x^2) = mean(v_y^2) = mean(v_z^2) = (1/3) v_rms^2}}. Only the velocity component perpendicular to a wall drives collisions on that wall, introducing the factor {{1/3}}. In reality all molecules move continually and collide elastically without losing kinetic energy.",
        hints: [
          "How is total squared speed {{v^2}} related to its three perpendicular Cartesian components {{v_x^2, v_y^2, v_z^2}}?",
          "By symmetry of random motion, how do {{mean(v_x^2)}}, {{mean(v_y^2)}}, and {{mean(v_z^2)}} compare?",
        ],
        strategy: "3D isotropy origin of the 1/3 factor in kinetic theory",
      },
      {
        id: "b1-thermal-gases-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "At what Kelvin temperature do ideal oxygen molecules (molar mass {{M = 32}} g mol⁻¹) have the exact same root-mean-square speed {{v_rms}} as ideal hydrogen molecules (molar mass {{M = 2.0}} g mol⁻¹) at {{200}} K?",
        options: ["12.5 K", "400 K", "800 K", "3200 K"],
        answerIndex: 3,
        explanation:
          "From {{v_rms = sqrt((3 R T) / M)}}, equal {{v_rms}} requires {{T / M}} to be identical for both gases. Therefore {{T_O2 = T_H2 * (M_O2 / M_H2) = 200 * (32 / 2.0) = 200 * 16 = 3200}} K. Getting 800 K mistakenly multiplies by {{sqrt(16) = 4}} instead of 16, while 12.5 K inverts the molar mass ratio.",
        hints: [
          "Set {{sqrt((3 R T_O2) / M_O2) = sqrt((3 R T_H2) / M_H2)}} and square both sides.",
          "Notice heavier molecules need a proportionally HIGHER Kelvin temperature to match the speed of lighter molecules.",
        ],
        strategy: "Equal vrms implies T ∝ M",
      },
      {
        id: "b1-thermal-gases-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-laws-kmt",
        question:
          "Which assumption of the kinetic model of an ideal gas directly explains why an ideal gas has zero intermolecular potential energy and can never liquefy even at extremely low temperatures?",
        options: [
          "The total volume of the molecules is negligible compared with the volume of the container.",
          "The duration of each molecular collision is negligible compared with the time between collisions.",
          "No intermolecular forces act between molecules except during the instant of a collision.",
          "A very large number of identical point particles move in continual random straight-line motion.",
        ],
        answerIndex: 2,
        explanation:
          "Liquefaction and intermolecular potential energy both arise from attractive intermolecular forces between molecules. Assuming zero intermolecular forces between collisions forces {{E_p = 0}} and eliminates condensation. Negligible molecular volume affects high-pressure compressibility rather than intermolecular potential energy.",
        hints: [
          "What physical interaction stores intermolecular potential energy and pulls gas molecules together into a liquid?",
        ],
        strategy: "Link zero intermolecular forces to zero PE and non-liquefaction",
      },
      {
        id: "b1-thermal-gases-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal gas is compressed isothermally inside a cylinder while {{320}} J of mechanical work is done ON the gas by a piston. Using the IB First Law convention ({{Q = ΔU + W}}), what are {{ΔU}} and {{Q}}?",
        options: [
          "{{ΔU = 0}} J and {{Q = -320}} J",
          "{{ΔU = 0}} J and {{Q = +320}} J",
          "{{ΔU = +320}} J and {{Q = 0}} J",
          "{{ΔU = -320}} J and {{Q = -640}} J",
        ],
        answerIndex: 0,
        explanation:
          "Because the process is isothermal ({{ΔT = 0}}), internal energy change is {{ΔU = 0}} J. Compression means work is done ON the gas, so in the IB convention {{W = -320}} J. By {{Q = ΔU + W}}, {{Q = 0 + (-320) = -320}} J (320 J of heat must leave the gas to keep its temperature constant). Choosing {{Q = +320}} J reverses the IB sign of compression work.",
        hints: [
          "What is {{ΔU}} for any isothermal process of an ideal gas?",
          "In IB Physics, is work done ON a gas positive or negative?",
        ],
        strategy: "Isothermal compression in IB First Law convention",
      },
      {
        id: "b1-thermal-gases-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "Exactly {{4.0}} mol of an ideal monatomic gas is cooled at constant volume from {{350}} K to {{300}} K. Given {{R = 8.31}} J K⁻¹ mol⁻¹, what is the thermal energy {{Q}} transferred to the gas?",
        options: ["+2493 J", "−1662 J", "−4155 J", "−2493 J"],
        answerIndex: 3,
        explanation:
          "At constant volume {{W = 0}}, so {{Q = ΔU = (3/2) n R ΔT}}. With {{ΔT = 300 - 350 = -50}} K, {{Q = 1.5 * 4.0 * 8.31 * (-50) = -2493}} J (negative because heat leaves the gas). Getting −4155 J applies the isobaric factor {{5/2}} instead of {{3/2}}, while +2493 J ignores that cooling means {{ΔT < 0}}.",
        hints: [
          "Since volume is fixed, {{W = 0}} and {{Q = ΔU = (3/2) n R ΔT}}.",
          "Check the sign of {{ΔT = T_final - T_initial}} when the gas cools.",
        ],
        strategy: "Isovolumetric cooling Q = (3/2)nRΔT",
      },
      {
        id: "b1-thermal-gases-m4-q19",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "thermodynamics-hl",
        question:
          "Which sequence of four reversible processes forms an ideal **Carnot heat engine cycle** on a {{P}}–{{V}} diagram?",
        options: [
          "Two isobaric processes alternating with two isovolumetric processes between {{T_H}} and {{T_C}}.",
          "Isothermal expansion at {{T_H}}, adiabatic expansion to {{T_C}}, isothermal compression at {{T_C}}, adiabatic compression to {{T_H}}.",
          "Isothermal expansion at {{T_H}}, isovolumetric cooling to {{T_C}}, isothermal compression at {{T_C}}, isovolumetric heating to {{T_H}}.",
          "Four consecutive adiabatic processes linking two thermal reservoirs without any isothermal heat exchange.",
        ],
        answerIndex: 1,
        explanation:
          "A reversible Carnot cycle absorbs heat isothermally at {{T_H}}, expands adiabatically until cooling to {{T_C}}, rejects heat isothermally at {{T_C}}, and compresses adiabatically back to {{T_H}}. Replacing the adiabats with isovolumetric or isobaric legs involves irreversible heat transfer across finite temperature differences, reducing efficiency below {{1 - T_C / T_H}}.",
        hints: [
          "In a Carnot cycle, all heat exchange must happen isothermally at {{T_H}} or {{T_C}} — what kind of process links those two temperatures with zero heat transfer?",
        ],
        strategy: "Four reversible legs of the Carnot cycle",
      },
      {
        id: "b1-thermal-gases-m4-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "thermodynamics-hl",
        question:
          "Which statement accurately expresses the **Kelvin–Planck form** of the Second Law of Thermodynamics?",
        options: [
          "Thermal energy can never flow spontaneously from a colder body to a warmer body without work.",
          "The total internal energy of an isolated universe remains strictly conserved during every cyclic process.",
          "No cyclic heat engine can absorb heat from a single reservoir and convert it completely into work.",
          "The local entropy of any open sub-system can never decrease during a phase change or compression.",
        ],
        answerIndex: 2,
        explanation:
          "The Kelvin–Planck statement forbids a 100%-efficient cyclic engine operating from a single thermal reservoir: some waste heat {{Q_C}} must always be rejected to a colder sink. Describing spontaneous cold-to-hot heat flow is the **Clausius** form of the Second Law, while forbidding local entropy decreases misstates the entropy form (which constrains total isolated entropy {{ΔS_total >= 0}}).",
        hints: [
          "Distinguish the Kelvin–Planck form (about heat engines) from the Clausius form (about heat flow direction) and the entropy form.",
          "What must every cyclic heat engine do in addition to absorbing heat {{Q_H}} and outputting work {{W}}?",
        ],
        strategy: "Three equivalent forms of the Second Law",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5 — MCQ Paper 5 (Data, Scaling & Multi-Step Calculations)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "b1-thermal-gases-m5",
    title: "MCQ Paper 5",
    level: "SL",
    questions: [
      {
        id: "b1-thermal-gases-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "thermal-transfers-radiation",
        question:
          "A {{50}} g copper bolt and {{5000}} g of liquid water are both in thermal equilibrium at {{60}} °C. Which statement correctly compares the water with the copper bolt?",
        options: [
          "The water has higher average molecular kinetic energy and higher total internal energy.",
          "Both objects have the exact same average molecular kinetic energy and total internal energy.",
          "Both have the same average molecular kinetic energy, while the water has far more internal energy.",
          "The copper bolt has greater average molecular kinetic energy because metals conduct heat faster.",
        ],
        answerIndex: 2,
        explanation:
          "At the same temperature ({{60}} °C = {{333.15}} K), particles in both substances share the same average random translational kinetic energy {{(3/2) k_B T}}. Because internal energy sums kinetic and potential energy over ALL particles, the vastly greater mass and particle count of the {{5000}} g of water give it far larger total internal energy {{U}}. Assuming equal temperature implies equal internal energy confuses an intensive property ({{T}}) with an extensive property ({{U}}).",
        hints: [
          "What microscopic quantity is fixed solely by temperature?",
        ],
        strategy: "Intensive temperature vs extensive internal energy",
      },
      {
        id: "b1-thermal-gases-m5-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "An exterior house wall consists of a brick section (area {{8.0}} m², thickness {{0.20}} m, {{k = 0.60}} W m⁻¹ K⁻¹) beside a single-glazed glass window (area {{2.0}} m², thickness {{0.0080}} m, {{k = 0.80}} W m⁻¹ K⁻¹). The inner faces are at {{22}} °C and the outer faces are at {{2}} °C. What is the combined steady-state rate of heat conduction through the brick and glass together?",
        options: ["4.48 kW", "0.48 kW", "4.00 kW", "3.52 kW"],
        answerIndex: 0,
        explanation:
          "Since the brick wall and glass window conduct in parallel across {{ΔT = 20}} K, add their individual rates: {{P_brick = (0.60 * 8.0 * 20) / 0.20 = 480}} W and {{P_glass = (0.80 * 2.0 * 20) / 0.0080 = 4000}} W. Combined heat loss is {{480 + 4000 = 4480}} W = 4.48 kW. Getting 3.52 kW mistakenly subtracts the two parallel heat flows instead of adding them.",
        hints: [
          "Compute {{ΔQ / Δt = k A ΔT / Δx}} separately for the brick section and the glass window.",
          "For parallel paths between the same temperatures, sum the two heat transfer rates.",
        ],
        strategy: "Parallel steady-state thermal conduction",
      },
      {
        id: "b1-thermal-gases-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        question:
          "Viewed from Earth, Star X at distance {{d_X}} produces apparent brightness {{b}}. Star Y has four times the luminosity of Star X ({{L_Y = 4 L_X}}) and appears one-quarter as bright from Earth ({{b_Y = b / 4}}). What is the distance ratio {{d_Y / d_X}}?",
        options: ["1", "2", "16", "4"],
        answerIndex: 3,
        explanation:
          "From {{b = L / (4 pi d^2)}}, {{b_Y / b_X = (L_Y / L_X)(d_X / d_Y)^2}}. Substituting {{1/4 = 4 (d_X / d_Y)^2}} gives {{(d_Y / d_X)^2 = 16}}, so {{d_Y / d_X = 4}}. Choosing 16 forgets to take the square root of {{(d_Y / d_X)^2}}, while choosing 2 drops one of the factors of 4.",
        hints: [
          "Write the brightness ratio {{b_Y / b_X = (L_Y / L_X) (d_X / d_Y)^2}}.",
          "Solve for {{(d_Y / d_X)^2}} first, then take the square root.",
        ],
        strategy: "Inverse-square brightness ratio for stellar distance",
      },
      {
        id: "b1-thermal-gases-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "thermal-transfers-radiation",
        question:
          "When the Kelvin temperature of an ideal black body is doubled from {{T}} to {{2T}}, how does its spectral intensity versus wavelength graph change?",
        options: [
          "The peak shifts to double the wavelength, while the total area under the curve quadruples.",
          "The peak shifts to half the wavelength, intensity rises at every wavelength, and total area increases 16-fold.",
          "The peak shifts to half the wavelength, but long-wavelength intensity drops so total area doubles.",
          "The peak wavelength remains unchanged, while intensity at every wavelength rises by a factor of 16.",
        ],
        answerIndex: 1,
        explanation:
          "By Wien's displacement law ({{λ_max T = \"const\"}}), doubling {{T}} halves {{λ_max}}. A hotter black body radiates more strongly at every single wavelength (curves never cross), and by Stefan–Boltzmann ({{L ∝ T^4}}) the total integrated area under the curve increases by {{2^4 = 16}}. Thinking total area only doubles or quadruples forgets the fourth-power dependence on {{T}}.",
        hints: [
          "Apply Wien's law to find the new peak wavelength when {{T}} doubles.",
          "What does the total area under a blackbody intensity–wavelength curve represent, and how does it scale with {{T}}?",
        ],
        strategy: "Graphical features of Planck blackbody curves",
      },
      {
        id: "b1-thermal-gases-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "A {{0.25}} kg aluminium block (specific heat capacity {{c = 900}} J kg⁻¹ K⁻¹) heated to {{200}} °C is placed onto a large block of ice at {{0}} °C ({{L_f = 3.34 * 10^5}} J kg⁻¹). Assuming all heat lost by the aluminium melts ice at {{0}} °C with no losses, what mass of ice melts?",
        options: ["0.067 kg", "0.270 kg", "0.135 kg", "0.540 kg"],
        answerIndex: 2,
        explanation:
          "Thermal energy released as aluminium cools from {{200}} °C to {{0}} °C is {{Q = m_Al c_Al ΔT = 0.25 * 900 * 200 = 45000}} J. Equating this to {{m_ice L_f}} gives {{m_ice = 45000 / (3.34 * 10^5) = 0.1347}} kg ≈ {{0.135}} kg. Getting 0.540 kg comes from forgetting to multiply by the aluminium block's mass {{0.25}} kg.",
        hints: [
          "Calculate the total energy released by the aluminium cooling from 200 °C to 0 °C: {{Q = m_Al c ΔT}}.",
          "Divide that energy by the specific latent heat of fusion {{L_f = 3.34 * 10^5}} J kg⁻¹.",
        ],
        strategy: "Calorimetry equating sensible cooling to latent melting",
      },
      {
        id: "b1-thermal-gases-m5-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "greenhouse-effect",
        question:
          "An airless grey-body asteroid has surface emissivity {{e = 0.50}} and absorbs the exact same average solar intensity {{I_abs}} as an ideal blackbody asteroid ({{e = 1}}) at the same orbit. How does the grey-body asteroid's radiative equilibrium temperature {{T_grey}} compare with {{T_black}}?",
        options: [
          "{{T_grey = 0.84 T_black}}",
          "{{T_grey = 0.50 T_black}}",
          "{{T_grey = 2.00 T_black}}",
          "{{T_grey = 1.19 T_black}}",
        ],
        answerIndex: 3,
        explanation:
          "Radiative equilibrium requires {{e σ T_grey^4 = I_abs = σ T_black^4}}. Thus {{T_grey^4 = T_black^4 / e = 2 T_black^4}}, giving {{T_grey = 2^(1/4) T_black ≈ 1.19 T_black}}. Because a lower-emissivity surface radiates less efficiently at any given temperature, it must heat up to a HIGHER temperature to shed the same absorbed power. Choosing {{0.84 T_black}} multiplies by {{0.50^(1/4)}} instead of dividing.",
        hints: [
          "Equate {{e σ T_grey^4 = σ T_black^4}} because both absorb the same {{I_abs}}.",
          "Solve for {{T_grey / T_black = (1 / e)^(1/4)}} — notice {{1 / 0.50 = 2}}.",
        ],
        strategy: "Emissivity dependence of radiative equilibrium temperature",
      },
      {
        id: "b1-thermal-gases-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "A major volcanic eruption injects reflective aerosols into Earth's stratosphere, increasing Earth's global average albedo from {{0.30}} to {{0.34}} while the solar constant remains {{S = 1360}} W m⁻². By how much does Earth's average absorbed solar intensity change?",
        options: ["+13.6 W m⁻²", "−13.6 W m⁻²", "−54.4 W m⁻²", "−102 W m⁻²"],
        answerIndex: 1,
        explanation:
          "Average absorbed solar intensity is {{I_abs = ((1 - α) S) / 4}}. Raising albedo by {{Δα = +0.04}} lowers {{(1 - α)}} by {{0.04}}, so {{ΔI_abs = -0.04 * (1360 / 4) = -0.04 * 340 = -13.6}} W m⁻² (a cooling effect). Getting −54.4 W m⁻² omits the spherical averaging factor {{1/4}}, while +13.6 W m⁻² reverses the sign of higher reflectivity.",
        hints: [
          "Does higher albedo reflect MORE or LESS sunlight back into space?",
          "Calculate {{ΔI_abs = -(Δα) S / 4}} with {{Δα = 0.04}} and {{S / 4 = 340}} W m⁻².",
        ],
        strategy: "Radiative forcing from albedo change",
      },
      {
        id: "b1-thermal-gases-m5-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "In a simplified global radiative balance for Earth, the surface absorbs {{238}} W m⁻² of incoming solar radiation and emits {{390}} W m⁻² of upward infrared radiation in steady state. What downward infrared intensity must the atmosphere radiate back to Earth's surface to maintain surface equilibrium?",
        options: ["152 W m⁻²", "238 W m⁻²", "390 W m⁻²", "628 W m⁻²"],
        answerIndex: 0,
        explanation:
          "For Earth's surface to remain in steady-state radiative equilibrium, total energy emitted upward must equal total energy received: {{I_up = I_solar + I_down}}. Solving gives {{I_down = 390 - 238 = 152}} W m⁻². Getting 628 W m⁻² adds the two fluxes instead of setting total incoming equal to total outgoing.",
        hints: [
          "At steady state, Energy In at the surface (solar + downward atmospheric IR) must equal Energy Out (upward surface IR).",
        ],
        strategy: "Surface radiative energy balance",
      },
      {
        id: "b1-thermal-gases-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "greenhouse-effect",
        question:
          "Planet P orbits Star 1 (luminosity {{L}}) at orbital distance {{d}}. Planet Q orbits Star 2 (luminosity {{2L}}) at orbital distance {{2 d}}. Both planets have identical global albedo {{α = 0.20}}. What is the ratio of average absorbed stellar intensity {{I_Q / I_P}}?",
        options: ["1.00", "0.25", "0.50", "2.00"],
        answerIndex: 2,
        explanation:
          "Since both planets have the same albedo, {{I_Q / I_P = S_Q / S_P}}. From the inverse-square law {{S = L / (4 pi d^2)}}, {{S_Q / S_P = (L_2 / L_1)(d_1 / d_2)^2 = 2 * (1/2)^2 = 2 / 4 = 0.50}}. Choosing 1.00 forgets to square the distance ratio in the denominator.",
        hints: [
          "Notice {{(1 - α) / 4}} cancels in the ratio {{I_Q / I_P}} because both planets share the same albedo.",
          "Evaluate {{S_Q / S_P = (2L / (2 d)^2) / (L / d^2)}}.",
        ],
        strategy: "Luminosity and inverse-square scaling for planetary irradiance",
      },
      {
        id: "b1-thermal-gases-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "Spectroscopic measurements show that a rocky exoplanet's surface emits thermal radiation peaking at wavelength {{λ_max = 11.6}} μm. Treating the surface as a black body ({{λ_max T = 2.90 * 10^(-3)}} m K), what are its surface temperature and the spectral region of this peak?",
        options: [
          "250 K, thermal infrared",
          "250 K, visible light",
          "400 K, thermal infrared",
          "2500 K, ultraviolet",
        ],
        answerIndex: 0,
        explanation:
          "Convert {{11.6}} μm to {{1.16 * 10^(-5)}} m. By Wien's law, {{T = (2.90 * 10^(-3)) / (1.16 * 10^(-5)) = 250}} K (note {{2.90 / 1.16 = 2.5}}). A wavelength of {{11.6}} μm is far longer than visible light (0.4–0.7 μm) and lies squarely in the thermal infrared band. Getting 2500 K drops a power of 10 during the micrometre conversion.",
        hints: [
          "Convert {{11.6}} μm to metres ({{11.6 * 10^(-6) = 1.16 * 10^(-5)}} m).",
          "Divide {{2.90 * 10^(-3)}} by {{1.16 * 10^(-5)}} and compare {{11.6}} μm with visible wavelengths (~0.5 μm).",
        ],
        strategy: "Wien's law for planetary thermal emission",
      },
      {
        id: "b1-thermal-gases-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "gas-laws-kmt",
        question:
          "An ideal gas of molar mass {{M}} (in kg mol⁻¹) is held at pressure {{P}} and Kelvin temperature {{T}}. Using the ideal gas equation {{P V = n R T}}, which expression gives the density {{ρ}} of the gas?",
        options: [
          "{{(R T) / (P M)}}",
          "{{(P M) / (R T)}}",
          "{{(P R T) / M}}",
          "{{(M R) / (P T)}}",
        ],
        answerIndex: 1,
        explanation:
          "Substitute {{n = m / M}} into {{P V = n R T}} to obtain {{P V = (m / M) R T}}. Rearranging for density {{ρ = m / V}} gives {{ρ = (P M) / (R T)}}, showing why hotter gases are less dense at constant pressure. Choosing {{(R T) / (P M)}} inverts the fraction and would imply density increases with temperature.",
        hints: [
          "Express the number of moles {{n}} in terms of sample mass {{m}} and molar mass {{M}}.",
          "Isolate the density ratio {{ρ = m / V}} from {{P V = (m / M) R T}}.",
        ],
        strategy: "Density form of the ideal gas law",
      },
      {
        id: "b1-thermal-gases-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "gas-laws-kmt",
        question:
          "A single ideal-gas molecule of mass {{m}} travelling horizontally at speed {{v}} strikes a rigid vertical container wall perpendicularly and rebounds elastically with speed {{v}} in the exact opposite direction. What is the magnitude of the impulse exerted on the wall?",
        options: ["{{0}}", "{{(1/2) m v}}", "{{m v}}", "{{2 m v}}"],
        answerIndex: 3,
        explanation:
          "Velocity reverses direction from {{+v}} to {{-v}}, so the molecule's momentum change is {{Δp = (-m v) - (+m v) = -2 m v}}. By Newton's third law, the wall receives an equal and opposite impulse of magnitude {{2 m v}}. Choosing {{0}} treats momentum as a scalar rather than a vector, while {{m v}} forgets the rebound velocity.",
        hints: [
          "Momentum is a vector: assign {{+v}} before impact and {{-v}} after an elastic rebound.",
          "Compute {{|p_final - p_initial|}} carefully.",
        ],
        strategy: "Vector momentum change in elastic wall collisions",
      },
      {
        id: "b1-thermal-gases-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "A sealed flask contains {{0.50}} mol of ideal monatomic argon gas at temperature {{300}} K. Given {{k_B = 1.38 * 10^(-23)}} J K⁻¹, what is the average translational kinetic energy of ONE argon atom?",
        options: [
          "{{6.21 * 10^(-21)}} J",
          "{{4.14 * 10^(-21)}} J",
          "{{3.11 * 10^(-21)}} J",
          "{{1.87 * 10^3}} J",
        ],
        answerIndex: 0,
        explanation:
          "Average translational kinetic energy per atom depends solely on Kelvin temperature: {{E_k = (3/2) k_B T = 1.5 * (1.38 * 10^(-23)) * 300 = 6.21 * 10^(-21)}} J. Getting {{3.11 * 10^(-21)}} J falls into the distractor trap of multiplying by {{0.50}} mol, while {{1.87 * 10^3}} J is the total internal energy {{U}} of the entire flask rather than one atom.",
        hints: [
          "Does the average kinetic energy of a single atom depend on how many moles are inside the flask?",
          "Evaluate {{E_k = (3/2) k_B T}} directly at {{T = 300}} K.",
        ],
        strategy: "Single-particle kinetic energy vs total internal energy",
      },
      {
        id: "b1-thermal-gases-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "gas-laws-kmt",
        question:
          "For a fixed amount of ideal gas held at constant Kelvin temperature {{T}}, pressure {{P}} (vertical axis) is plotted against reciprocal volume {{1 / V}} (horizontal axis), producing a straight line through the origin. What physical quantity equals the gradient of this line?",
        options: ["{{n R}}", "{{n R / T}}", "{{n R T}}", "{{P V / T}}"],
        answerIndex: 2,
        explanation:
          "Rewriting {{P V = n R T}} as {{P = (n R T) * (1 / V)}} matches {{y = m x}} with {{y = P}} and {{x = 1 / V}}, so the gradient is {{m = n R T}}. Choosing {{n R / T}} places {{T}} in the denominator by mistake (confusing this graph with a {{P}} vs {{T}} graph where gradient is {{n R / V}}).",
        hints: [
          "Isolate {{P}} on the left-hand side of {{P V = n R T}} so it multiplies {{(1 / V)}}.",
          "Compare the coefficient of {{(1 / V)}} with {{y = m x}}.",
        ],
        strategy: "Linearising Boyle's law P vs 1/V",
      },
      {
        id: "b1-thermal-gases-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        question:
          "Two rigid insulated chambers are separated by a thin partition. Chamber 1 holds {{1.0}} mol of ideal monatomic helium at {{300}} K and Chamber 2 holds {{3.0}} mol of ideal monatomic helium at {{500}} K. The partition is removed with no heat loss and no external work. What is the final equilibrium temperature?",
        options: ["400 K", "450 K", "350 K", "425 K"],
        answerIndex: 1,
        explanation:
          "With no heat transfer or external work, total internal energy {{U = (3/2) n R T}} is conserved: {{(3/2) R (1.0 * 300 + 3.0 * 500) = (3/2) R (4.0 * T_f)}}. Cancelling {{(3/2) R}} yields {{1800 = 4.0 T_f}}, so {{T_f = 450}} K. Choosing 400 K takes an unweighted midpoint and ignores that Chamber 2 holds three times as many moles.",
        hints: [
          "Total internal energy {{U_1 + U_2 = U_final}} is conserved when mixing isolated gases.",
          "Use {{U = (3/2) n R T}} and solve {{n_1 T_1 + n_2 T_2 = (n_1 + n_2) T_f}}.",
        ],
        strategy: "Conservation of internal energy when mixing ideal gases",
      },
      {
        id: "b1-thermal-gases-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas at constant pressure {{1.5 * 10^5}} Pa is compressed isobarically from {{0.060}} m³ to {{0.020}} m³. Using the IB sign convention, what is the thermal energy {{Q}} transferred during this compression?",
        options: ["−6.0 kJ", "−9.0 kJ", "+15 kJ", "−15 kJ"],
        answerIndex: 3,
        explanation:
          "Here {{ΔV = 0.020 - 0.060 = -0.040}} m³. Isobaric work is {{W = P ΔV = (1.5 * 10^5)(-0.040) = -6000}} J, and internal energy change is {{ΔU = (3/2) P ΔV = -9000}} J. By the First Law, {{Q = ΔU + W = -9000 + (-6000) = -15000}} J = −15 kJ (15 kJ of heat leaves the gas). Getting −6.0 kJ computes only work {{W}}, while −9.0 kJ computes only {{ΔU}}.",
        hints: [
          "Find {{ΔV = V_final - V_initial}} (note the negative sign during compression).",
          "For an isobaric monatomic process, {{Q = ΔU + W = (5/2) P ΔV}}.",
        ],
        strategy: "Isobaric compression Q = (5/2)PΔV",
      },
      {
        id: "b1-thermal-gases-m5-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "During each complete cycle, a cyclic heat engine absorbs {{800}} J of thermal energy from a hot reservoir and rejects {{520}} J of waste thermal energy to a cold reservoir. What are its net work output {{W_net}} per cycle and thermal efficiency {{η}}?",
        options: [
          "{{W_net = 280}} J and {{η = 54%}}",
          "{{W_net = 280}} J and {{η = 35%}}",
          "{{W_net = 520}} J and {{η = 65%}}",
          "{{W_net = 1320}} J and {{η = 35%}}",
        ],
        answerIndex: 1,
        explanation:
          "Over a closed cycle {{ΔU = 0}}, so {{W_net = Q_H - Q_C = 800 - 520 = 280}} J. Thermal efficiency is {{η = W_net / Q_H = 280 / 800 = 0.35 = 35%}}. Getting 54% divides {{W_net}} by rejected heat {{Q_C = 520}} J instead of heat input {{Q_H = 800}} J, while 65% gives the rejected fraction {{Q_C / Q_H}}.",
        hints: [
          "Compute {{W_net = Q_H - Q_C}} first.",
          "Divide {{W_net}} by total heat input {{Q_H}} (not by {{Q_C}}!).",
        ],
        strategy: "Heat engine work and efficiency definitions",
      },
      {
        id: "b1-thermal-gases-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "Engineers design a reversible Carnot heat engine whose cold reservoir is held at {{300}} K. What minimum hot-reservoir Kelvin temperature {{T_H}} is required to achieve a theoretical efficiency of {{60%}}?",
        options: ["480 K", "500 K", "750 K", "900 K"],
        answerIndex: 2,
        explanation:
          "From {{η_Carnot = 1 - T_C / T_H}}, setting {{0.60 = 1 - 300 / T_H}} gives {{300 / T_H = 0.40}}, so {{T_H = 300 / 0.40 = 750}} K. Getting 500 K divides {{300}} by {{0.60}} directly instead of subtracting {{0.60}} from 1 first.",
        hints: [
          "Rearrange {{η_Carnot = 1 - T_C / T_H}} to solve for {{T_C / T_H = 1 - η}}.",
          "Evaluate {{T_H = 300 / (1 - 0.60)}}.",
        ],
        strategy: "Inverse Carnot temperature calculation",
      },
      {
        id: "b1-thermal-gases-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "thermodynamics-hl",
        question:
          "Why does the net change in internal energy {{ΔU_cycle}} equal zero over one complete closed cycle on a {{P}}–{{V}} diagram for any ideal gas?",
        options: [
          "Internal energy is a state function of temperature and moles, so returning to the initial point restores {{U}}.",
          "No thermal energy enters or leaves the gas during a closed cycle, forcing {{ΔU}} and {{W_net}} to vanish.",
          "Work done during expansion always cancels work done during compression on every closed {{P}}–{{V}} loop.",
          "All closed cycles on a {{P}}–{{V}} diagram are strictly isothermal, keeping gas temperature fixed throughout.",
        ],
        answerIndex: 0,
        explanation:
          "For an ideal gas, internal energy {{U = (3/2) n R T = (3/2) P V}} is a **state function** determined solely by the current coordinates {{(P, V)}}. Returning to the starting state restores the initial {{T}} and {{U}}, guaranteeing {{ΔU_cycle = 0}} regardless of path shape or irreversibility. Expansion work does NOT cancel compression work — their difference is the enclosed area {{W_net}}.",
        hints: [
          "Does internal energy {{U = (3/2) P V}} depend on the history of a path, or only on the current state {{(P, V)}}?",
          "Compare the initial and final coordinates of a closed loop.",
        ],
        strategy: "State function property of internal energy",
      },
      {
        id: "b1-thermal-gases-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "thermodynamics-hl",
        question:
          "During a thermodynamic process, the entropy of a gas increases by {{ΔS = 3 k_B ln 2}}. Using Boltzmann's entropy equation {{S = k_B ln Ω}}, by what factor does the number of accessible microstates {{Ω}} increase?",
        options: ["3", "6", "{{e^3}}", "8"],
        answerIndex: 3,
        explanation:
          "From {{ΔS = k_B ln(Ω_2 / Ω_1)}}, equate {{k_B ln(Ω_2 / Ω_1) = 3 k_B ln 2 = k_B ln(2^3) = k_B ln 8}}. Hence {{Ω_2 / Ω_1 = 8}}. Choosing 6 multiplies {{3 * 2}} instead of raising 2 to the 3rd power using logarithm rules ({{a ln b = ln(b^a)}}).",
        hints: [
          "Use the logarithm power rule to rewrite {{3 ln 2}} as {{ln(...)}}.",
          "Compare {{k_B ln(Ω_2 / Ω_1)}} directly with {{k_B ln(2^3)}}.",
        ],
        strategy: "Logarithm power rule with Boltzmann entropy",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6 — MCQ Paper 6 (HL Synthesis, Graphs & Deep Thermodynamics)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "b1-thermal-gases-m6",
    title: "MCQ Paper 6",
    level: "HL",
    questions: [
      {
        id: "b1-thermal-gases-m6-q01",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "thermal-transfers-radiation",
        question:
          "Two identical insulated calorimeters each hold {{1.0}} kg of water at {{20}} °C. Block A (mass {{0.50}} kg, {{c = 400}} J kg⁻¹ K⁻¹) at {{100}} °C is lowered into Calorimeter 1, while Block B (mass {{0.25}} kg, {{c = 800}} J kg⁻¹ K⁻¹) at {{100}} °C is lowered into Calorimeter 2. How do the final equilibrium temperatures {{T_1}} and {{T_2}} compare?",
        options: [
          "{{T_1 = T_2}} because both metal blocks have the exact same total heat capacity {{m c}}.",
          "{{T_1 > T_2}} because Block A has twice the mass and therefore supplies twice as much heat.",
          "{{T_2 > T_1}} because Block B has twice the specific heat capacity and holds more energy.",
          "{{T_1 > T_2}} because heavier blocks cool more slowly and reach higher equilibrium temperatures.",
        ],
        answerIndex: 0,
        explanation:
          "In calorimetry, thermal energy transferred per kelvin change depends on total heat capacity {{C = m c}}. For Block A, {{C_A = 0.50 * 400 = 200}} J K⁻¹; for Block B, {{C_B = 0.25 * 800 = 200}} J K⁻¹. Because both start at {{100}} °C and enter identical water masses at {{20}} °C with identical {{m c}}, {{T_1 = T_2}} strictly. Focusing on mass alone or specific heat capacity alone overlooks their product {{m c}}.",
        hints: [
          "Calculate the heat capacity product {{m c}} for Block A and for Block B.",
          "Check how {{m c}} enters the mixture equation {{m c (100 - T_f) = m_w c_w (T_f - 20)}}.",
        ],
        strategy: "Compare total heat capacity C = mc",
      },
      {
        id: "b1-thermal-gases-m6-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "A blue-white blackbody star has peak emission wavelength {{λ_max = 250}} nm and radius {{2.0 R_Sun}}, whereas a Sun-like blackbody star has peak emission wavelength {{500}} nm and radius {{R_Sun}}. What is the luminosity ratio {{L_blue / L_Sun}}?",
        options: ["16", "32", "64", "128"],
        answerIndex: 2,
        explanation:
          "By Wien's displacement law, {{T_blue / T_Sun = λ_Sun / λ_blue = 500 / 250 = 2.0}}. Substituting into Stefan–Boltzmann ({{L = 4 pi R^2 σ T^4}}) yields {{L_blue / L_Sun = (2.0)^2 * (2.0)^4 = 4 * 16 = 64}}. Getting 16 ignores the doubled radius ({{R^2 = 4}}), while 32 multiplies by {{2}} instead of {{2^2}} for surface area.",
        hints: [
          "Use Wien's law ({{λ_max ∝ 1/T}}) to determine the temperature ratio {{T_blue / T_Sun}}.",
          "Substitute both radius and temperature ratios into {{L ∝ R^2 T^4}}.",
        ],
        strategy: "Coupled Wien and Stefan–Boltzmann luminosity ratio",
      },
      {
        id: "b1-thermal-gases-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        question:
          "A uniform cylindrical metal rod of length {{0.80}} m is perfectly insulated along its curved sides so that heat conducts solely along its axis in steady state. One end is held at {{100}} °C and the opposite end at {{20}} °C. What is the steady-state temperature at a point {{0.20}} m from the hot end?",
        options: ["40 °C", "80 °C", "60 °C", "75 °C"],
        answerIndex: 1,
        explanation:
          "In steady state along a uniform insulated rod, the conduction rate {{ΔQ / Δt = k A (ΔT / Δx)}} is constant everywhere, so the temperature gradient is uniform: {{ΔT / Δx = (100 - 20) / 0.80 = 100}} K m⁻¹. Moving {{0.20}} m from the hot end drops the temperature by {{100 * 0.20 = 20}} K, giving {{100 - 20 = 80}} °C. Getting 40 °C measures {{0.20}} m from the cold end instead of the hot end.",
        hints: [
          "In steady state through a uniform rod, temperature falls linearly with distance.",
          "Find the constant temperature drop per metre: {{(100 - 20) / 0.80}} K m⁻¹.",
        ],
        strategy: "Linear temperature profile in steady-state conduction",
      },
      {
        id: "b1-thermal-gases-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "thermal-transfers-radiation",
        question:
          "A constant-power electrical heater warms a pure solid substance steadily until it melts completely and continues warming as a liquid, with negligible heat loss. On the resulting temperature–time graph, the straight-line gradient of the liquid region is smaller than the straight-line gradient of the solid region. Which conclusion is valid?",
        options: [
          "The liquid has a smaller specific heat capacity than the solid ({{c_liquid < c_solid}}).",
          "The specific latent heat of fusion must be smaller than the specific heat capacity of the solid.",
          "The heater power decreased automatically once all of the solid had finished melting.",
          "The liquid has a larger specific heat capacity than the solid ({{c_liquid > c_solid}}).",
        ],
        answerIndex: 3,
        explanation:
          "Since {{P = m c (ΔT / Δt)}}, the heating-curve gradient is {{ΔT / Δt = P / (m c)}}. With constant heater power {{P}} and constant mass {{m}}, a gentler (smaller) temperature–time gradient means more energy is needed per kelvin rise, so {{c_liquid > c_solid}}. Concluding {{c_liquid < c_solid}} mistakes gradient for direct rather than inverse proportionality to {{c}}.",
        hints: [
          "Write the gradient {{ΔT / Δt}} in terms of {{P}}, {{m}}, and {{c}}.",
          "If temperature rises more slowly for the same power input, is {{c}} larger or smaller?",
        ],
        strategy: "Inverse relation between heating-curve slope and c",
      },
      {
        id: "b1-thermal-gases-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "Airless blackbody Exoplanet 1 has albedo {{α_1 = 0.36}} and orbits a star of luminosity {{L}} at distance {{d}}. Airless blackbody Exoplanet 2 has albedo {{α_2 = 0.84}} and orbits a star of luminosity {{4L}} at the exact same distance {{d}}. What is the ratio of their radiative equilibrium surface temperatures {{T_2 / T_1}}?",
        options: ["0.50", "1.41", "1.00", "2.00"],
        answerIndex: 2,
        explanation:
          "From {{σ T^4 = ((1 - α) S) / 4}} with {{S ∝ L / d^2}}, we have {{(T_2 / T_1)^4 = ((1 - α_2) L_2) / ((1 - α_1) L_1)}}. Computing absorbed fractions gives {{1 - 0.84 = 0.16}} and {{1 - 0.36 = 0.64}}, so {{(T_2 / T_1)^4 = (0.16 * 4) / (0.64 * 1) = 0.64 / 0.64 = 1.00}}, yielding {{T_2 / T_1 = 1.00}}. Getting 1.41 ignores the albedo difference (taking only {{4^(1/4)}}), while 2.00 takes the square root of the luminosity ratio instead of the fourth root.",
        hints: [
          "Evaluate both absorbed fractions: {{1 - 0.36}} and {{1 - 0.84}}.",
          "Multiply the absorbed-fraction ratio by the stellar luminosity ratio {{4 / 1}} before taking the fourth root.",
        ],
        strategy: "Balancing albedo and stellar luminosity in radiative equilibrium",
      },
      {
        id: "b1-thermal-gases-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "greenhouse-effect",
        question:
          "When rising anthropogenic CO₂ warms Earth's surface and lower atmosphere, how does atmospheric water vapour (H₂O) produce an amplifying **positive feedback**?",
        options: [
          "Warmer air evaporates and holds more H₂O vapour, absorbing additional outgoing IR and amplifying warming.",
          "Warmer air converts H₂O vapour into oxygen and nitrogen, lowering IR absorption and cooling Earth.",
          "Warmer air freezes atmospheric H₂O vapour into polar snow, raising Earth's albedo to reflect sunlight.",
          "Warmer air causes H₂O vapour to reflect incoming visible sunlight completely before reaching the ground.",
        ],
        answerIndex: 0,
        explanation:
          "Initial warming from elevated CO₂ increases evaporation from oceans and allows warmer air to hold higher water-vapour concentrations. Because H₂O is itself a strong greenhouse gas that resonantly absorbs terrestrial infrared radiation, extra water vapour increases atmospheric IR trapping and reinforces the initial warming. Confusing H₂O vapour with bright snow or reflective aerosols reverses the sign of the feedback.",
        hints: [
          "Does warming oceans lead to more or less evaporation of water vapour into the atmosphere?",
          "Recall from the guide whether H₂O is a greenhouse gas that absorbs terrestrial infrared radiation.",
        ],
        strategy: "Water-vapour positive feedback mechanism",
      },
      {
        id: "b1-thermal-gases-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        question:
          "A planet with an ideal blackbody surface ({{e_s = 1}}) absorbs average solar intensity {{I_abs = 300}} W m⁻². Above it sits an isothermal blackbody atmosphere ({{e_a = 1}}) that is transparent to sunlight, absorbs 100% of upward surface infrared radiation, and radiates {{σ T_a^4}} equally upward to space and downward to the surface. In radiative equilibrium, what infrared intensity {{σ T_s^4}} does the planet's surface emit?",
        options: ["150 W m⁻²", "300 W m⁻²", "450 W m⁻²", "600 W m⁻²"],
        answerIndex: 3,
        explanation:
          "Top-of-atmosphere equilibrium requires outgoing IR to space to match absorbed solar intensity: {{σ T_a^4 = I_abs = 300}} W m⁻². Because the atmosphere radiates equally downward, the planet's surface receives {{I_abs + σ T_a^4 = 300 + 300 = 600}} W m⁻², so surface equilibrium gives {{σ T_s^4 = 600}} W m⁻². Picking 300 W m⁻² omits the downward atmospheric back-radiation term.",
        hints: [
          "First balance the top of the atmosphere: outgoing {{σ T_a^4}} must equal {{I_abs = 300}} W m⁻².",
          "Now balance the surface: emitted {{σ T_s^4}} equals absorbed solar {{I_abs}} PLUS downward atmospheric IR {{σ T_a^4}}.",
        ],
        strategy: "Two-boundary radiative equilibrium in a single-layer model",
      },
      {
        id: "b1-thermal-gases-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "greenhouse-effect",
        question:
          "Two identical solid spherical probes (same mass, specific heat capacity, and radius) float in deep space far from any stars, both initially at {{400}} K. Probe X has surface emissivity {{e_X = 0.90}} and Probe Y has surface emissivity {{e_Y = 0.30}}. What is the ratio of their initial rates of temperature drop {{(ΔT / Δt)_X / (ΔT / Δt)_Y}}?",
        options: ["1.0", "3.0", "9.0", "81"],
        answerIndex: 1,
        explanation:
          "Radiated power is {{P = e σ A T^4}}, and equating heat loss rate to {{m c |ΔT / Δt|}} gives {{|ΔT / Δt| = (e σ A T^4) / (m c)}}. Because {{m}}, {{c}}, {{A}}, and initial {{T}} are identical for both probes, the initial cooling rate is directly proportional to emissivity {{e}}: {{0.90 / 0.30 = 3.0}}. Choosing 81 wrongly raises the emissivity ratio to the fourth power (only {{T}} is raised to the fourth power!).",
        hints: [
          "Link radiated power {{P = e σ A T^4}} to cooling rate via {{P = m c |ΔT / Δt|}}.",
          "Check the exponent of emissivity {{e}} in the Stefan–Boltzmann equation.",
        ],
        strategy: "Radiative cooling rate proportional to emissivity e",
      },
      {
        id: "b1-thermal-gases-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "gas-laws-kmt",
        question:
          "A sealed rigid tank holds an ideal monatomic gas at pressure {{P_1}} and total internal energy {{U_1}}. A valve is opened until exactly half of the gas molecules escape, then closed while the Kelvin temperature of the remaining gas is doubled. How do the final pressure {{P_2}} and final internal energy {{U_2}} compare with {{P_1}} and {{U_1}}?",
        options: [
          "{{P_2 = P_1}} and {{U_2 = U_1}}",
          "{{P_2 = 2 P_1}} and {{U_2 = 2 U_1}}",
          "{{P_2 = P_1}} and {{U_2 = 2 U_1}}",
          "{{P_2 = (1/2) P_1}} and {{U_2 = U_1}}",
        ],
        answerIndex: 0,
        explanation:
          "With volume {{V}} constant, {{P = (n R T) / V}}. Halving {{n}} while doubling {{T}} leaves the product {{n T}} completely unchanged, so {{P_2 = P_1}}. Since monatomic internal energy is {{U = (3/2) n R T = (3/2) P V}}, {{U_2 = U_1}} as well (fewer particles each carry twice the average kinetic energy). Thinking {{U_2 = 2 U_1}} forgets that internal energy scales with BOTH {{n}} and {{T}}.",
        hints: [
          "Substitute {{n_2 = n_1 / 2}} and {{T_2 = 2 T_1}} into {{P V = n R T}} at constant {{V}}.",
          "Apply the same substitution to {{U = (3/2) n R T}}.",
        ],
        strategy: "Simultaneous mole and temperature scaling",
      },
      {
        id: "b1-thermal-gases-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-laws-kmt",
        question:
          "For a fixed amount of gas at constant temperature, the product {{P V}} (vertical axis) is plotted against pressure {{P}} (horizontal axis). What graph does an ideal gas produce, and why does a real gas curve upward above the ideal line at extremely high pressure?",
        options: [
          "An ideal gas gives a line through the origin; a real gas rises because molecules gain mass under compression.",
          "An ideal gas gives a downward curve; a real gas rises because collisions become strongly inelastic.",
          "An ideal gas gives a horizontal line; a real gas rises because attractive forces pull molecules together.",
          "An ideal gas gives a horizontal line; a real gas rises because finite molecular volume reduces free space.",
        ],
        answerIndex: 3,
        explanation:
          "By Boyle's law at constant {{T}}, {{P V = n R T}} is constant, yielding a horizontal line on a {{P V}} vs {{P}} graph. At extremely high pressures, molecules are crowded tightly so their own finite volume is no longer negligible compared with the container volume, making the gas harder to compress and causing {{P V}} to rise above {{n R T}}. Attractive intermolecular forces actually pull {{P V}} slightly *below* {{n R T}} at moderate pressures.",
        hints: [
          "According to {{P V = n R T}}, how does {{P V}} vary with {{P}} when {{n}} and {{T}} are constant?",
          "At extreme compression, which ideal-gas assumption fails in a way that resists further volume reduction?",
        ],
        strategy: "Real-gas deviations on a PV vs P plot",
      },
      {
        id: "b1-thermal-gases-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "gas-laws-kmt",
        question:
          "Two sealed glass bulbs of equal volume {{V}} contain different ideal monatomic gases at the exact same pressure {{P}}. Bulb X holds helium (molar mass {{4}} g mol⁻¹) at {{200}} K, and Bulb Y holds neon (molar mass {{20}} g mol⁻¹) at {{400}} K. What is the ratio of their total internal energies {{U_X / U_Y}}?",
        options: ["0.20", "0.50", "1.0", "2.0"],
        answerIndex: 2,
        explanation:
          "For any ideal monatomic gas, total internal energy is {{U = (3/2) n R T = (3/2) P V}}. Because Bulb X and Bulb Y have identical pressure {{P}} and identical volume {{V}}, their total internal energies are identical: {{U_X / U_Y = 1.0}}! (Bulb X contains twice as many moles at half the temperature, cancelling exactly.) Choosing 0.50 compares temperatures alone without noticing {{n_X = 2 n_Y}}.",
        hints: [
          "Rewrite {{U = (3/2) n R T}} using the ideal gas law {{n R T = P V}}.",
          "Does molar mass or temperature appear once {{U}} is written solely in terms of {{P}} and {{V}}?",
        ],
        strategy: "Use U = (3/2)PV to bypass mole counts",
      },
      {
        id: "b1-thermal-gases-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "gas-laws-kmt",
        question:
          "A sample of ideal gas has density {{1.8}} kg m⁻³ at pressure {{1.5 * 10^5}} Pa. The gas is compressed slowly at constant temperature until its pressure reaches {{4.5 * 10^5}} Pa. What are its new density and how does its molecular root-mean-square speed {{v_rms}} compare with its initial value?",
        options: [
          "Density {{5.4}} kg m⁻³ and {{v_rms}} triples.",
          "Density {{5.4}} kg m⁻³ and {{v_rms}} is unchanged.",
          "Density {{1.8}} kg m⁻³ and {{v_rms}} increases by {{sqrt(3)}}.",
          "Density {{0.60}} kg m⁻³ and {{v_rms}} is unchanged.",
        ],
        answerIndex: 1,
        explanation:
          "Because the compression is isothermal (constant {{T}}), average molecular kinetic energy {{(3/2) k_B T}} and therefore {{v_rms}} stay strictly unchanged. From {{P = (1/3) ρ v_rms^2}} (or {{ρ = P M / (R T)}}), tripling pressure at constant {{v_rms}} triples density to {{3 * 1.8 = 5.4}} kg m⁻³. Thinking {{v_rms}} triples or rises by {{sqrt(3)}} ignores the constant-temperature condition.",
        hints: [
          "What does 'constant temperature' immediately tell you about {{v_rms = sqrt((3 R T) / M)}}?",
          "With {{v_rms}} fixed, how must density {{ρ}} change in {{P = (1/3) ρ v_rms^2}} when {{P}} triples?",
        ],
        strategy: "Isothermal scaling in P = (1/3)ρvrms²",
      },
      {
        id: "b1-thermal-gases-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "gas-laws-kmt",
        question:
          "In the kinetic model of an ideal gas, all collisions between molecules and with container walls are assumed to be perfectly elastic. What would happen to a gas sealed inside a perfectly insulated rigid box if wall collisions were slightly inelastic instead?",
        options: [
          "Pressure would stay constant because container volume and number of molecules do not change.",
          "Pressure would rise continuously as molecules slowed down and remained longer near the walls.",
          "Internal energy would remain constant while temperature dropped to absolute zero instantaneously.",
          "Kinetic energy would be lost per collision, causing average speed, temperature, and pressure to drop.",
        ],
        answerIndex: 3,
        explanation:
          "Inelastic collisions do not conserve translational kinetic energy. Each wall impact would reduce molecular kinetic energy, lowering {{v_rms}}, temperature ({{T ∝ E_k}}), and pressure ({{P = (1/3) ρ v_rms^2}}). Assuming pressure stays constant merely because {{V}} and {{N}} are fixed overlooks that pressure also depends on molecular speed.",
        hints: [
          "What happens to kinetic energy during an inelastic collision?",
          "Connect a drop in average molecular kinetic energy to both temperature and pressure.",
        ],
        strategy: "Test consequences of violating the elastic-collision assumption",
      },
      {
        id: "b1-thermal-gases-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "A sample of ideal monatomic gas with initial internal energy {{U_1 = 3000}} J undergoes an adiabatic compression in which a piston performs {{1800}} J of mechanical work ON the gas. What are the gas's final internal energy {{U_2}} and the Kelvin temperature ratio {{T_2 / T_1}}?",
        options: [
          "{{U_2 = 4800}} J and {{T_2 / T_1 = 1.60}}",
          "{{U_2 = 1200}} J and {{T_2 / T_1 = 0.40}}",
          "{{U_2 = 3000}} J and {{T_2 / T_1 = 1.00}}",
          "{{U_2 = 4800}} J and {{T_2 / T_1 = 0.60}}",
        ],
        answerIndex: 0,
        explanation:
          "Adiabatic compression means {{Q = 0}} and work done BY the gas is {{W = -1800}} J. By the IB First Law ({{Q = ΔU + W}}), {{ΔU = -W = +1800}} J, so {{U_2 = 3000 + 1800 = 4800}} J. Because {{U = (3/2) n R T ∝ T}} for a fixed amount of ideal monatomic gas, {{T_2 / T_1 = U_2 / U_1 = 4800 / 3000 = 1.60}}. Getting {{U_2 = 1200}} J reverses the IB sign of compression work, while {{U_2 = 3000}} J wrongly assumes {{Q = 0}} implies constant temperature.",
        hints: [
          "Apply {{Q = ΔU + W}} with {{Q = 0}} and {{W = -1800}} J (work done ON the gas) to find {{U_2}}.",
          "Use {{U = (3/2) n R T}} to link {{T_2 / T_1}} directly to {{U_2 / U_1}}.",
        ],
        strategy: "Connect adiabatic First Law energy gain to Kelvin temperature ratio",
      },
      {
        id: "b1-thermal-gases-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "An ideal monatomic gas expands along a straight line on a {{P}}–{{V}} diagram from state {{B(V_0, 5 P_0)}} to state {{C(3 V_0, P_0)}}. What is the thermal energy {{Q_BC}} transferred to the gas during this leg?",
        options: [
          "{{-3 P_0 V_0}}",
          "{{+3 P_0 V_0}}",
          "{{+6 P_0 V_0}}",
          "{{+9 P_0 V_0}}",
        ],
        answerIndex: 1,
        explanation:
          "Work done BY the gas equals the trapezoidal area under the straight segment {{B -> C}}: {{W_BC = (1/2)(5 P_0 + P_0)(3 V_0 - V_0) = (3 P_0)(2 V_0) = +6 P_0 V_0}}. The internal energy change is {{ΔU_BC = (3/2)(P_C V_C - P_B V_B) = (3/2)(3 P_0 V_0 - 5 P_0 V_0) = -3 P_0 V_0}}. By the First Law, {{Q_BC = ΔU_BC + W_BC = -3 P_0 V_0 + 6 P_0 V_0 = +3 P_0 V_0}} (overall, heat ENTERS even though the gas ends up cooler!). Getting {{+9 P_0 V_0}} adds magnitudes instead of respecting the negative sign of {{ΔU_BC}}.",
        hints: [
          "Compute {{W_BC}} as the area of the trapezium under the straight line from {{V_0}} to {{3 V_0}}.",
          "Compute {{ΔU_BC = (3/2)(P_C V_C - P_B V_B)}} with careful signs, then add {{ΔU_BC + W_BC}}.",
        ],
        strategy: "Trapezoidal work plus ΔU on a diagonal p–V path",
      },
      {
        id: "b1-thermal-gases-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "A coal-fired power station operates between a steam boiler at {{800}} K and river cooling water at {{300}} K. Its actual thermal efficiency is exactly half of the Carnot efficiency between those temperatures, and it absorbs {{1600}} MW of thermal power from burning fuel. What is its useful electrical power output?",
        options: ["300 MW", "600 MW", "500 MW", "1000 MW"],
        answerIndex: 2,
        explanation:
          "First find the Carnot upper limit: {{η_Carnot = 1 - 300 / 800 = 5 / 8 = 62.5%}}. Half of the Carnot efficiency is {{η = 5 / 16 = 31.25%}}. Useful electrical power output is {{P_out = η P_in = (5 / 16) * 1600 = 500}} MW. Choosing 1000 MW forgets to halve the Carnot efficiency, while 600 MW uses {{300 / 800 = 37.5%}} instead of {{1 - 300 / 800}}.",
        hints: [
          "Calculate {{η_Carnot = 1 - T_C / T_H}} as an exact fraction first.",
          "Take half of {{η_Carnot}} and multiply by {{1600}} MW.",
        ],
        strategy: "Fractional Carnot efficiency applied to power station output",
      },
      {
        id: "b1-thermal-gases-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "thermodynamics-hl",
        question:
          "An inventor claims to have built a sealed cyclic device that extracts {{500}} J of thermal energy from cold seawater at {{280}} K and transfers all {{500}} J directly into a warmer ship cabin at {{300}} K with **zero** electrical or mechanical work input. Which law(s) of thermodynamics does this claim violate?",
        options: [
          "The First Law of Thermodynamics only, because heat cannot enter a warmer cabin.",
          "Both the First Law and the Second Law of Thermodynamics simultaneously.",
          "Neither law of thermodynamics, because total energy entering equals total energy leaving.",
          "The Second Law of Thermodynamics only (Clausius form), because energy is conserved but {{ΔS_total < 0}}.",
        ],
        answerIndex: 3,
        explanation:
          "Because {{500}} J leaves the ocean and {{500}} J enters the cabin with {{W = 0}}, total energy is conserved and the First Law is satisfied. However, spontaneous heat transfer from a colder body (280 K) to a hotter body (300 K) without external work violates the Clausius statement of the Second Law, yielding {{ΔS_total = -500/280 + 500/300 < 0}}. Saying it violates both laws confuses energy conservation with entropy growth.",
        hints: [
          "Check energy conservation first: does total energy out equal total energy in?",
          "Calculate the sign of {{ΔS_total = -500/280 + 500/300}} to test the Second Law.",
        ],
        strategy: "Distinguish First Law vs Second Law violations",
      },
      {
        id: "b1-thermal-gases-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "thermodynamics-hl",
        question:
          "Exactly {{1.0}} mol of an ideal gas expands isothermally to twice its initial volume, multiplying the number of accessible spatial microstates by {{2^(N_A)}} (where {{N_A}} is the Avogadro constant). Using Boltzmann's formula {{S = k_B ln Ω}} and {{R = N_A k_B}}, what is the molar entropy change {{ΔS}}?",
        options: [
          "{{R ln 2}}",
          "{{k_B ln 2}}",
          "{{2 R}}",
          "{{(3/2) R ln 2}}",
        ],
        answerIndex: 0,
        explanation:
          "Substituting {{Ω_2 / Ω_1 = 2^(N_A)}} into {{ΔS = k_B ln(Ω_2 / Ω_1)}} gives {{ΔS = k_B ln(2^(N_A)) = N_A k_B ln 2 = R ln 2}}. Choosing {{k_B ln 2}} gives the entropy increase for just ONE molecule rather than one mole ({{N_A}} molecules), while {{(3/2) R ln 2}} inserts the unrelated monatomic internal-energy factor {{3/2}}.",
        hints: [
          "Apply the log power rule to {{ΔS = k_B ln(2^(N_A))}}.",
          "Replace the product {{N_A k_B}} with the universal gas constant {{R}}.",
        ],
        strategy: "Bridge Boltzmann statistical entropy to molar constant R",
      },
      {
        id: "b1-thermal-gases-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        question:
          "A reversible Carnot engine operating between {{T_H = 600}} K and {{T_C = 240}} K absorbs {{1500}} J during its isothermal expansion at {{600}} K. Over one complete cycle, what are the entropy changes of the hot reservoir ({{ΔS_H}}) and the cold reservoir ({{ΔS_C}})?",
        options: [
          "{{ΔS_H = +2.5}} J K⁻¹ and {{ΔS_C = -2.5}} J K⁻¹",
          "{{ΔS_H = -2.5}} J K⁻¹ and {{ΔS_C = +6.25}} J K⁻¹",
          "{{ΔS_H = -2.5}} J K⁻¹ and {{ΔS_C = +2.5}} J K⁻¹",
          "{{ΔS_H = 0}} J K⁻¹ and {{ΔS_C = 0}} J K⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "The hot reservoir loses {{1500}} J at {{600}} K, so {{ΔS_H = -1500 / 600 = -2.5}} J K⁻¹. For a reversible Carnot engine, {{Q_C / Q_H = T_C / T_H}}, giving {{Q_C = 1500 * (240 / 600) = 600}} J rejected to the cold reservoir, so {{ΔS_C = +600 / 240 = +2.5}} J K⁻¹ — confirming {{ΔS_total = ΔS_H + ΔS_C = 0}}. Choosing {{ΔS_C = +6.25}} J K⁻¹ divides all {{1500}} J (rather than {{Q_C = 600}} J) by {{240}} K.",
        hints: [
          "Since the hot reservoir LOSES heat, is {{ΔS_H = -Q_H / T_H}} negative or positive?",
          "Recall that for an ideal reversible Carnot cycle, total entropy change {{ΔS_H + ΔS_C = 0}}.",
        ],
        strategy: "Zero net entropy change in a reversible Carnot cycle",
      },
      {
        id: "b1-thermal-gases-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "thermodynamics-hl",
        question:
          "A {{1.0}} kg block of ice at {{273}} K is left in a large room held steadily at {{300}} K until all the ice has melted into water at {{273}} K (absorbing latent heat {{Q}} from the room). Which statement correctly compares the entropy changes {{ΔS_ice}} and {{ΔS_room}}?",
        options: [
          "{{ΔS_ice > 0}}, {{ΔS_room < 0}}, and {{|ΔS_ice| = |ΔS_room|}} so {{ΔS_total = 0}}.",
          "{{ΔS_ice > 0}}, {{ΔS_room < 0}}, and {{|ΔS_ice| > |ΔS_room|}} so {{ΔS_total > 0}}.",
          "{{ΔS_ice < 0}}, {{ΔS_room > 0}}, and {{|ΔS_room| > |ΔS_ice|}} so {{ΔS_total > 0}}.",
          "{{ΔS_ice > 0}}, {{ΔS_room < 0}}, and {{|ΔS_ice| < |ΔS_room|}} so {{ΔS_total < 0}}.",
        ],
        answerIndex: 1,
        explanation:
          "The ice gains heat {{Q}} at {{273}} K ({{ΔS_ice = +Q / 273 > 0}}), while the room loses the exact same heat {{Q}} at the higher temperature {{300}} K ({{ΔS_room = -Q / 300 < 0}}). Dividing the same {{Q}} by the smaller denominator {{273}} K yields {{|ΔS_ice| > |ΔS_room|}}, so {{ΔS_total = Q(1/273 - 1/300) > 0}}, reflecting that spontaneous melting across a finite temperature difference is irreversible. Assuming {{|ΔS_ice| = |ΔS_room|}} forgets that heat enters and leaves at different Kelvin temperatures.",
        hints: [
          "Write {{ΔS_ice = +Q / 273}} and {{ΔS_room = -Q / 300}}.",
          "Compare the magnitudes {{Q / 273}} and {{Q / 300}} — which denominator is smaller?",
        ],
        strategy: "Compare entropy magnitudes across finite temperature differences",
      },
    ],
  },
];
