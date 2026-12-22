import type { TopicGuide } from "../../types";

export const guide: TopicGuide = {
  id: "b1-thermal-gases",
  title: "B.1–B.4 Thermal Transfers, Greenhouse, Gases & Thermodynamics",
  strand: "Theme B: Particulate Nature of Matter",
  icon: "🌡️",
  level: "SL",
  summary:
    "Connect the random microscopic motion of atoms to macroscopic heat transfer, blackbody radiation, Earth's greenhouse balance, ideal gas laws, and (HL) the laws of thermodynamics, Carnot heat engines and entropy.",
  intro:
    "Why does boiling a kettle take far more energy than heating the water to 100 °C? Why is Earth a habitable 15 °C instead of a frozen −18 °C? And why can no power station — however cleverly engineered — convert 100% of heat into mechanical work? Theme B bridges the invisible world of colliding particles with planetary climate and the fundamental arrow of time.",

  guide: [
    // =========================================================================
    // SECTION 1 — B.1 (SL)
    // =========================================================================
    {
      id: "thermal-transfers-radiation",
      heading: "B.1 Internal Energy, Specific/Latent Heat & Blackbody Radiation",
      level: "SL",
      discovery: {
        problem:
          "You place a 1 kg block of ice at −10 °C in a perfectly insulated saucepan on a constant-power hob until it becomes steam at 110 °C. During two stretches of time, the thermometer stops rising completely even though the hob keeps pumping energy in. Meanwhile, the metal heating element glows dull red at 1000 K, whereas a halogen bulb filament at 3000 K shines blazing white. **Before reading on:** (1) Where does the energy go when the thermometer stays flat? (2) By what factor does a blackbody's radiated power increase when its Kelvin temperature triples?",
        idea:
          "During a phase change, supplied thermal energy breaks intermolecular bonds (increasing molecular **potential energy**) rather than speeding up molecules, so average kinetic energy — and therefore temperature — stays constant. For thermal radiation, the Stefan–Boltzmann law gives {{L = σ A T^4}}, so tripling Kelvin temperature multiplies radiated power by {{3^4 = 81}}, while Wien's law ({{λ_max T = 2.90 * 10^(-3)}}) shifts the peak wavelength three times shorter (from about 2.9 μm to about 0.97 μm, still in the near infrared), so far more of the emission falls in the visible range.",
      },
      body:
        "### Internal Energy & The Kelvin Scale\n" +
        "Every substance consists of particles in perpetual random motion interacting through intermolecular forces. Its **internal energy** {{U}} is the sum of the **total random kinetic energy** and **total intermolecular potential energy** of all its particles. **Thermal energy (heat)** {{Q}} is energy transferred spontaneously from a hotter body to a colder one because of a temperature difference.\n\n" +
        "**Absolute (Kelvin) temperature** {{T}} is directly proportional to the **average random translational kinetic energy** of the particles:\n" +
        "- {{T / \"K\" = t / \"°C\" + 273.15}} (so a temperature *change* has the same numerical value in K and °C: {{ΔT(\"K\") = Δt(\"°C\")}})\n" +
        "- {{E_k = (3/2) k_B T}}, where {{k_B = 1.38 * 10^(-23)}} J K⁻¹ is the Boltzmann constant.\n" +
        "- At **absolute zero** (0 K = −273.15 °C), particles have minimum possible kinetic energy.\n\n" +
        "### Specific Heat Capacity vs Specific Latent Heat\n" +
        "- **Temperature change (single phase):** {{Q = m c ΔT}}, where specific heat capacity {{c}} (J kg⁻¹ K⁻¹) is the thermal energy required to raise 1 kg of a substance by 1 K without changing phase. Here supplied energy increases average random molecular **kinetic energy**.\n" +
        "- **Phase change (constant temperature):** {{Q = m L}}, where specific latent heat {{L}} (J kg⁻¹) is the thermal energy required to change the phase of 1 kg of a substance at constant temperature. During melting ({{L_f}}, fusion) or boiling ({{L_v}}, vaporisation), supplied energy increases intermolecular **potential energy** as bonds are weakened or broken.\n" +
        "- Always {{L_v > L_f}} for the same substance: melting only loosens rigid lattice bonds so molecules can slide past each other, whereas vaporisation completely separates molecules against intermolecular attraction *and* does mechanical work pushing back the surrounding atmosphere.\n\n" +
        "### Thermal Energy Transfer Mechanisms\n" +
        "1. **Conduction:** Thermal energy transfers through matter without bulk motion, via lattice vibrations (phonons) in all solids plus mobile delocalised electrons in metals. Steady-state heat transfer rate across a slab of thermal conductivity {{k}}, cross-sectional area {{A}}, thickness {{Δx}}, and temperature difference {{ΔT}} is:\n" +
        "{{ΔQ / Δt = k A (ΔT / Δx)}}\n" +
        "2. **Convection:** Bulk movement of a fluid (liquid or gas) driven by buoyancy. Heated fluid expands, its density {{ρ = m/V}} decreases, and it rises while cooler, denser fluid sinks to replace it.\n" +
        "3. **Thermal Radiation:** Emission of electromagnetic waves by any object above 0 K; requires **no medium** and travels through vacuum at speed {{c}}.\n\n" +
        "### Blackbody Radiation, Wien's Law & Luminosity\n" +
        "An **ideal black body** absorbs 100% of incident radiation at all wavelengths and is the most efficient possible thermal emitter at temperature {{T}}. Its total radiated power (**luminosity** {{L}}, in W) obeys the **Stefan–Boltzmann law**:\n" +
        "- {{L = σ A T^4}} (or {{P = e σ A T^4}} for a real surface of emissivity {{e}}), where {{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴.\n" +
        "- **Wien's displacement law** links the peak emission wavelength {{λ_max}} to Kelvin temperature:\n" +
        "{{λ_max T = 2.90 * 10^(-3)}} m K. Hotter black bodies peak at shorter wavelengths (red → yellow → blue-white).\n" +
        "- At distance {{d}} from a spherical isotropic source of luminosity {{L}}, the radiation spreads over a sphere of area {{4π d^2}}, giving **apparent brightness** (intensity):\n" +
        "{{b = L / (4 pi d^2)}} (units: W m⁻²).",
      diagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" role="img" aria-label="Heating curve of water drawn to scale, with a short melting plateau at 0 °C and a much longer boiling plateau at 100 °C, on the left; blackbody spectral intensity curves at 4000 K, 5000 K and 6000 K on the right, the hotter curve lying above the cooler ones at every wavelength and peaking at a shorter wavelength"><rect x="4" y="4" width="328" height="262" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><rect x="344" y="4" width="332" height="262" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><text x="168" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Heating Curve of 1 kg of Water (to scale)</text><line x1="46" y1="226" x2="316" y2="226" stroke="var(--ink)" stroke-width="1.5"/><line x1="46" y1="226" x2="46" y2="40" stroke="var(--ink)" stroke-width="1.5"/><text x="181" y="248" text-anchor="middle" font-size="11" fill="var(--ink-2)">Thermal energy supplied Q</text><text x="17" y="133" text-anchor="middle" font-size="11" fill="var(--ink-2)" transform="rotate(-90 17 133)">Temperature T (°C)</text><line x1="46" y1="178" x2="312" y2="178" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><line x1="46" y1="98" x2="312" y2="98" stroke="var(--line)" stroke-width="1" stroke-dasharray="4 3"/><text x="41" y="182" text-anchor="end" font-size="10" fill="var(--ink-2)">0</text><text x="41" y="102" text-anchor="end" font-size="10" fill="var(--ink-2)">100</text><path d="M 50.0 210.0 L 56.8 178.0 L 83.9 178.0 L 118.0 98.0 L 301.5 98.0 L 308.0 66.0" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/><line x1="56.8194" y1="178" x2="83.9346" y2="178" stroke="#ea580c" stroke-width="3.8"/><line x1="118.031" y1="98" x2="301.505" y2="98" stroke="#dc2626" stroke-width="3.8"/><text x="60.8194" y="215" font-size="10.5" font-weight="700" fill="#2563eb">Solid: Q = mcΔT</text><text x="89.9346" y="195" font-size="10.5" font-weight="700" fill="#ea580c">Melting: Q = mL<tspan font-size="7" dy="2.5">f</tspan><tspan dy="-2.5"> (E</tspan><tspan font-size="7" dy="2.5">p</tspan><tspan dy="-2.5"> rises, E</tspan><tspan font-size="7" dy="2.5">k</tspan><tspan dy="-2.5"> constant)</tspan></text><text x="110.983" y="144" font-size="10.5" font-weight="700" fill="#2563eb">Liquid: Q = mcΔT</text><text x="209.768" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Boiling: Q = mL<tspan font-size="7" dy="2.5">v</tspan></text><text x="209.768" y="115" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">(E<tspan font-size="7" dy="2.5">p</tspan><tspan dy="-2.5"> rises, E</tspan><tspan font-size="7" dy="2.5">k</tspan><tspan dy="-2.5"> constant)</tspan></text><text x="302" y="62" text-anchor="end" font-size="10.5" font-weight="700" fill="#2563eb">Gas: Q = mcΔT</text><text x="510" y="24" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Blackbody Spectrum (Wien Shift)</text><rect x="428.2" y="42" width="33.1" height="184" fill="#fde68a" opacity="0.45"/><text x="444.72" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">Visible</text><path d="M 395.0 226.0 L 397.2 225.9 L 400.6 225.1 L 403.9 220.6 L 407.2 209.3 L 410.5 190.3 L 413.8 165.9 L 417.1 139.7 L 420.4 115.1 L 423.7 94.4 L 427.1 78.7 L 430.4 68.0 L 433.7 62.0 L 437.0 60.0 L 440.3 61.2 L 443.6 64.7 L 446.9 70.0 L 450.2 76.5 L 453.6 83.8 L 456.9 91.4 L 460.2 99.2 L 463.5 107.0 L 466.8 114.5 L 470.1 121.8 L 473.4 128.7 L 476.7 135.3 L 480.0 141.5 L 483.4 147.3 L 486.7 152.7 L 490.0 157.8 L 493.3 162.4 L 494.4 163.9 L 501.0 172.1 L 507.6 179.1 L 514.3 185.1 L 520.9 190.2 L 527.5 194.6 L 534.1 198.4 L 540.8 201.6 L 547.4 204.4 L 554.0 206.9 L 560.6 209.0 L 567.3 210.8 L 573.9 212.4 L 580.5 213.8 L 587.1 215.0 L 593.8 216.1 L 600.4 217.1 L 607.0 217.9 L 613.6 218.6 L 620.3 219.3 L 626.9 219.9 L 633.5 220.4 L 640.1 220.9 L 646.8 221.3 L 653.4 221.7 L 660.0 222.1" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/><line x1="437.36" y1="60.0002" x2="437.36" y2="226" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M 395.0 226.0 L 397.2 226.0 L 400.6 226.0 L 403.9 225.6 L 407.2 224.3 L 410.5 221.2 L 413.8 215.8 L 417.1 208.6 L 420.4 200.1 L 423.7 191.3 L 427.1 183.0 L 430.4 175.7 L 433.7 169.7 L 437.0 165.1 L 440.3 162.0 L 443.6 160.1 L 446.9 159.3 L 450.2 159.5 L 453.6 160.4 L 456.9 161.8 L 460.2 163.7 L 463.5 165.9 L 466.8 168.3 L 470.1 170.9 L 473.4 173.5 L 476.7 176.1 L 480.0 178.7 L 483.4 181.2 L 486.7 183.6 L 490.0 186.0 L 493.3 188.3 L 494.4 189.0 L 501.0 193.1 L 507.6 196.8 L 514.3 200.0 L 520.9 202.9 L 527.5 205.5 L 534.1 207.7 L 540.8 209.7 L 547.4 211.4 L 554.0 212.9 L 560.6 214.3 L 567.3 215.4 L 573.9 216.5 L 580.5 217.4 L 587.1 218.2 L 593.8 218.9 L 600.4 219.6 L 607.0 220.2 L 613.6 220.7 L 620.3 221.1 L 626.9 221.5 L 633.5 221.9 L 640.1 222.2 L 646.8 222.5 L 653.4 222.8 L 660.0 223.1" fill="none" stroke="#ea580c" stroke-width="2.4" stroke-linejoin="round"/><line x1="448.032" y1="159.288" x2="448.032" y2="226" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M 395.0 226.0 L 397.2 226.0 L 400.6 226.0 L 403.9 226.0 L 407.2 225.9 L 410.5 225.8 L 413.8 225.3 L 417.1 224.4 L 420.4 223.1 L 423.7 221.3 L 427.1 219.2 L 430.4 216.9 L 433.7 214.6 L 437.0 212.4 L 440.3 210.4 L 443.6 208.7 L 446.9 207.2 L 450.2 206.1 L 453.6 205.2 L 456.9 204.6 L 460.2 204.3 L 463.5 204.1 L 466.8 204.2 L 470.1 204.4 L 473.4 204.8 L 476.7 205.2 L 480.0 205.7 L 483.4 206.3 L 486.7 206.9 L 490.0 207.6 L 493.3 208.3 L 494.4 208.5 L 501.0 209.9 L 507.6 211.2 L 514.3 212.5 L 520.9 213.7 L 527.5 214.8 L 534.1 215.8 L 540.8 216.7 L 547.4 217.6 L 554.0 218.3 L 560.6 219.0 L 567.3 219.6 L 573.9 220.2 L 580.5 220.7 L 587.1 221.1 L 593.8 221.6 L 600.4 221.9 L 607.0 222.3 L 613.6 222.6 L 620.3 222.8 L 626.9 223.1 L 633.5 223.3 L 640.1 223.5 L 646.8 223.7 L 653.4 223.9 L 660.0 224.0" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linejoin="round"/><line x1="464.04" y1="204.14" x2="464.04" y2="226" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="384" y1="226" x2="662" y2="226" stroke="var(--ink)" stroke-width="1.5"/><line x1="384" y1="226" x2="384" y2="40" stroke="var(--ink)" stroke-width="1.5"/><text x="522" y="254" text-anchor="middle" font-size="11" fill="var(--ink-2)">Wavelength λ (μm)</text><text x="362" y="133" text-anchor="middle" font-size="11" fill="var(--ink-2)" transform="rotate(-90 362 133)">Spectral intensity</text><line x1="428.16" y1="226" x2="428.16" y2="230" stroke="var(--ink)" stroke-width="1"/><text x="428.16" y="240" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">0.4</text><line x1="461.28" y1="226" x2="461.28" y2="230" stroke="var(--ink)" stroke-width="1"/><text x="461.28" y="240" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">0.7</text><line x1="494.4" y1="226" x2="494.4" y2="230" stroke="var(--ink)" stroke-width="1"/><text x="494.4" y="240" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">1</text><line x1="549.6" y1="226" x2="549.6" y2="230" stroke="var(--ink)" stroke-width="1"/><text x="549.6" y="240" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">1.5</text><line x1="604.8" y1="226" x2="604.8" y2="230" stroke="var(--ink)" stroke-width="1"/><text x="604.8" y="240" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">2</text><line x1="660" y1="226" x2="660" y2="230" stroke="var(--ink)" stroke-width="1"/><text x="660" y="240" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">2.5</text><text x="484" y="72" font-size="10.5" font-weight="700" fill="#2563eb">6000 K (≈ Sun): λ<tspan font-size="7" dy="2.5">max</tspan><tspan dy="-2.5"> = 0.48 μm</tspan></text><text x="484" y="88" font-size="10.5" font-weight="700" fill="#ea580c">5000 K: λ<tspan font-size="7" dy="2.5">max</tspan><tspan dy="-2.5"> = 0.58 μm</tspan></text><text x="484" y="104" font-size="10.5" font-weight="700" fill="#dc2626">4000 K: λ<tspan font-size="7" dy="2.5">max</tspan><tspan dy="-2.5"> = 0.73 μm</tspan></text><text x="484" y="126" font-size="10" fill="var(--ink-2)">Total area ∝ T⁴</text><text x="484" y="141" font-size="10" fill="var(--ink-2)">Hotter curve is higher at every λ</text></svg>',
      diagramCaption:
        "Left: On a heating curve, sloping segments correspond to kinetic-energy increases (Q = mcΔT), while flat plateaus correspond to potential-energy increases during melting and boiling (Q = mL). Right: Higher Kelvin temperatures both shift the blackbody peak to shorter wavelengths (Wien's law) and dramatically enlarge the total area under the curve (Stefan–Boltzmann L ∝ T⁴).",
      workedExamples: [
        {
          title: "Calorimetry with Phase Change (Method of Mixtures)",
          problem:
            "A 0.20 kg block of ice at 0.0 °C is dropped into 1.00 kg of water at 40.0 °C inside a perfectly insulated container. Given {{c_w = 4200}} J kg⁻¹ K⁻¹ and {{L_f = 3.34 * 10^5}} J kg⁻¹, find the final equilibrium temperature of the water.",
          steps: [
            "First check whether all the ice melts: energy required to melt 0.20 kg of ice is {{Q_melt = m_i L_f = 0.20 * 3.34 * 10^5 = 66800}} J.",
            "Maximum energy the warm water can release cooling to 0 °C is {{Q_max = 1.00 * 4200 * 40.0 = 168000}} J. Since 168 000 J > 66 800 J, all the ice melts and the final temperature {{T_f > 0}} °C.",
            "Apply conservation of energy (heat gained by ice + melted ice water = heat lost by warm water): {{m_i L_f + m_i c_w (T_f - 0) = m_w c_w (40.0 - T_f)}}.",
            "Substitute values: {{66800 + 0.20 * 4200 * T_f = 1.00 * 4200 * (40.0 - T_f)}} → {{66800 + 840 T_f = 168000 - 4200 T_f}}.",
            "Collect terms: {{5040 T_f = 101200}} → {{T_f = 101200 / 5040 = 20.08}} °C ≈ **20.1 °C**.",
          ],
          answer: "20.1 °C",
          yourTurn: {
            question:
              "A 1500 W electric kettle heats 0.50 kg of water from 20 °C to 100 °C ({{c = 4200}} J kg⁻¹ K⁻¹). Assuming no thermal losses, calculate the time taken in seconds.",
            answer: {"type":"number","value":112,"tolerance":2,"display":"112 s"},
            solution:
              "{{Q = m c ΔT = 0.50 * 4200 * (100 - 20) = 168000}} J. Since {{P = Q / t}}, {{t = 168000 / 1500 = 112}} s.",
          },
        },
        {
          title: "Wien's Law & Stefan–Boltzmann Luminosity of a Star",
          problem:
            "A star behaves as an ideal black body with peak emission wavelength {{λ_max = 500}} nm and radius {{R = 7.0 * 10^8}} m. Determine (a) its surface temperature {{T}}, and (b) its luminosity {{L}}.",
          steps: [
            "Convert wavelength to metres: {{λ_max = 500 * 10^(-9) = 5.00 * 10^(-7)}} m.",
            "Apply Wien's displacement law: {{T = (2.90 * 10^(-3)) / (5.00 * 10^(-7)) = 5800}} K.",
            "Calculate spherical surface area: {{A = 4 pi R^2 = 4 pi (7.0 * 10^8)^2 = 6.16 * 10^18}} m².",
            "Apply the Stefan–Boltzmann law: {{L = σ A T^4 = (5.67 * 10^(-8)) * (6.16 * 10^18) * 5800^4 = 3.95 * 10^26}} W.",
          ],
          answer: "T = 5800 K; L = 3.95 × 10²⁶ W",
          yourTurn: {
            question:
              "A blackbody furnace has an internal temperature of 2900 K. Use Wien's displacement law ({{λ_max T = 2.90 * 10^(-3)}} m K) to calculate its peak emission wavelength in nanometres (nm).",
            answer: { type: "number", value: 1000, display: "1000 nm" },
            solution:
              "{{λ_max = (2.90 * 10^(-3)) / 2900 = 1.00 * 10^(-6)}} m = **1000 nm** (in the near-infrared).",
          },
        },
      ],
      keyPoints: [
        "Temperature in Kelvin measures average random translational kinetic energy ({{E_k = (3/2) k_B T}}), whereas internal energy {{U}} sums ALL molecular kinetic and intermolecular potential energies.",
        "Use {{Q = m c ΔT}} whenever temperature changes within a single phase, and {{Q = m L}} whenever a phase change occurs at constant temperature.",
        "Always convert temperatures to **Kelvin** before using Stefan–Boltzmann ({{L = σ A T^4}}) or Wien's law ({{λ_max T = 2.90 * 10^(-3)}} m K) — Celsius temperatures give wildly wrong answers!",
        "For steady-state conduction, rate of heat flow {{ΔQ/Δt = k A ΔT / Δx}} depends on the temperature *gradient* {{ΔT/Δx}}, not absolute temperature.",
        "Apparent brightness obeys the inverse-square law {{b = L / (4 pi d^2)}}; doubling distance quarters received intensity.",
      ],
      whyItWorks:
        "Why does radiated power scale as {{T^4}}? Integrating Planck's quantum spectral radiance across all wavelengths yields a factor of {{T^3}} from the number density of thermal photons in an equilibrium cavity times a factor of {{T}} from each photon's typical energy ({{h f ≈ k_B T}}), giving total energy density proportional to {{T^4}}.",
      strategies: [
        "**Mixture problems:** Always list every separate heating/cooling and phase-change term before equating {{Q_gained = Q_lost}}, and verify whether a phase change actually completes.",
        "**Ratio questions:** When comparing two stars or radiators with {{L = σ (4 pi R^2) T^4}}, divide the two equations so {{4 pi σ}} cancels: {{L_2/L_1 = (R_2/R_1)^2 (T_2/T_1)^4}}.",
        "**Unit vigilance:** Convert nm to m ({{10^(-9)}}), μm to m ({{10^(-6)}}), grams to kg ({{10^(-3)}}), and °C to K (+273.15) on line 1 of every solution.",
      ],
      thinkDeeper:
        "If two rooms are both at 22 °C, why does a ceramic tile floor feel much colder to your bare feet than a wool rug? Both are at the exact same temperature, so neither is 'colder' — the tile has a much larger thermal conductivity {{k}}, conducting heat away from your warmer skin at a far greater rate {{ΔQ/Δt}}.",
    },

    // =========================================================================
    // SECTION 2 — B.2 (SL)
    // =========================================================================
    {
      id: "greenhouse-effect",
      heading: "B.2 Albedo, Emissivity & The Greenhouse Effect",
      level: "SL",
      discovery: {
        problem:
          "Sunlight reaches the top of Earth's atmosphere with intensity {{S = 1360}} W m⁻², and Earth reflects 30% of it back to space. If you spread the remaining 70% evenly over Earth's entire spherical surface and equate it to blackbody emission {{σ T^4}}, you get {{T ≈ 255}} K (−18 °C). Yet Earth's actual average surface temperature is 288 K (+15 °C). **Why is Earth 33 K warmer than this calculation predicts, and why doesn't the atmosphere block incoming sunlight just as strongly as outgoing heat?**",
        idea:
          "The Sun (5800 K) emits **short-wave visible light** ({{λ_max ≈ 0.5}} μm) to which atmospheric gases are largely transparent. Earth (288 K) emits **long-wave infrared radiation** ({{λ_max ≈ 10}} μm), which matches the resonant vibrational frequencies of greenhouse gas molecules (H₂O, CO₂, CH₄, N₂O). Those molecules absorb Earth's outgoing IR and re-emit it in **all directions** — sending a substantial fraction back down to the surface, raising surface equilibrium temperature by ~33 K.",
      },
      body:
        "### Solar Constant, Geometry & Albedo\n" +
        "At Earth's mean orbital distance ({{1.50 * 10^11}} m), the intensity of solar radiation perpendicular to the beam at the top of the atmosphere is the **solar constant** {{S = 1.36 * 10^3}} W m⁻².\n\n" +
        "- **The factor of {{1/4}}:** Earth intercepts sunlight over its circular cross-sectional disc of area {{pi R^2}}, yet distributes and radiates thermal energy over its entire spherical surface of area {{4 pi R^2}}. Hence the global average incident solar intensity is {{S / 4 = 340}} W m⁻².\n" +
        "- **Albedo ({{α}}):** The dimensionless fraction of incident radiation scattered/reflected back to space:\n" +
        "{{α = P_scattered / P_incident}} ({{0 <= α <= 1}}).\n" +
        "Fresh snow has a very high albedo (~0.8–0.9), bare sea ice ~0.5–0.7, clouds ~0.5, forests ~0.15, and deep ocean water ~0.06. Earth's global average albedo is {{α ≈ 0.30}}.\n" +
        "- **Average absorbed solar intensity:** {{I_abs = ((1 - α) S) / 4}}. For Earth, {{I_abs = (0.70 * 1360) / 4 = 238}} W m⁻².\n\n" +
        "### Emissivity & Radiative Equilibrium\n" +
        "Real surfaces radiate less power than an ideal black body at the same temperature. **Emissivity** {{e}} is the ratio of power radiated per unit area by a surface to that of a black body at the same temperature {{T}}:\n" +
        "- {{e = I_emitted / (σ T^4)}}, so {{I_emitted = e σ T^4}} ({{0 <= e <= 1}}; {{e = 1}} for a black body).\n" +
        "- In **radiative equilibrium**, total power absorbed equals total power radiated to space:\n" +
        "{{e σ T^4 = ((1 - α) S) / 4}}.\n" +
        "For an airless blackbody Earth ({{e = 1}}, {{α = 0.30}}), {{T = (238 / (5.67 * 10^(-8)))^(1/4) ≈ 255}} K (−18 °C).\n\n" +
        "### Molecular Mechanism of the Greenhouse Effect\n" +
        "Why do **greenhouse gases** (principally **H₂O**, **CO₂**, **CH₄**, and **N₂O**) trap terrestrial radiation while N₂ and O₂ (99% of dry air) do not?\n" +
        "1. Earth's surface (~288 K) peaks in the thermal infrared ({{λ_max ≈ 10}} μm), whereas sunlight (~5800 K) peaks in visible light ({{λ_max ≈ 0.5}} μm).\n" +
        "2. Greenhouse gas molecules have three or more atoms with **natural vibrational modes** whose photon energies match infrared wavelengths, AND those vibrations change the molecule's **electric dipole moment** — enabling **resonant absorption** of IR photons. The same step can be described with energy levels: a photon is absorbed when its energy equals the gap between two of the molecule's energy levels. Symmetric diatomic molecules like N₂ and O₂ have zero dipole moment at all bond lengths and cannot absorb IR.\n" +
        "3. Excited greenhouse molecules quickly re-emit IR photons **isotropically (in all directions)** — roughly half upward to space and half **downward back to Earth's surface**. To balance both absorbed solar radiation and downward atmospheric IR, the surface must warm to ~288 K so that top-of-atmosphere outgoing IR still equals 238 W m⁻².\n\n" +
        "### Enhanced Greenhouse Effect & Feedback Loops\n" +
        "Human burning of fossil fuels and land-use change raise atmospheric CO₂ and CH₄ concentrations, increasing the atmosphere's effective IR opacity and producing a positive radiative imbalance until Earth warms to a higher equilibrium temperature. Crucially, warming triggers **positive feedback loops**, such as **ice-albedo feedback**: melting polar ice exposes darker ocean water, lowering global albedo {{α}}, increasing absorbed solar intensity {{(1 - α)S/4}}, and amplifying warming further.",
      diagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 290" role="img" aria-label="Simplified radiation-only energy balance for Earth in watts per square metre: 340 incoming solar, 102 reflected by albedo 0.30, 238 absorbed by the surface; the 288 K surface emits 390 of long-wave infrared, of which 350 is absorbed by greenhouse gases and 40 escapes through the atmospheric window; the atmosphere sends 152 back to the surface and 198 to space"><rect x="6" y="6" width="668" height="278" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><text x="340" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Earth Radiative Energy Balance &amp; Greenhouse Effect (W m⁻²)</text><text x="340" y="40" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">Simplified model, radiation only · Out to space: 102 + 198 + 40 = 340 = incoming ✓</text><rect x="20" y="110" width="640" height="50" rx="8" fill="#0ea5e9" opacity="0.16" stroke="#0284c7" stroke-dasharray="5 3" stroke-width="1.3"/><rect x="20" y="230" width="640" height="44" rx="8" fill="#15803d" opacity="0.20" stroke="#15803d" stroke-width="1.4"/><text x="128" y="131" font-size="11" font-weight="700" fill="#0369a1">Atmosphere (greenhouse gases H₂O, CO₂, CH₄, N₂O)</text><text x="128" y="146" font-size="10" fill="var(--ink-2)">Lets short-wave visible light (~0.5 μm) through · absorbs long-wave IR (~10 μm)</text><text x="340" y="249" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Earth’s surface (mean T ≈ 288 K, +15 °C) · in balance: 238 + 152 = 390 W m⁻²</text><text x="340" y="265" text-anchor="middle" font-size="9.5" fill="var(--ink-2)">Without greenhouse back-radiation: T = 255 K (−18 °C)</text><line x1="80" y1="62" x2="80" y2="104" stroke="#d97706" stroke-width="17"/><line x1="77.4" y1="104" x2="77.4" y2="213.173" stroke="#d97706" stroke-width="11.9"/><polygon points="77.4,229.0 68.9,212.0 85.9,212.0" fill="#d97706"/><text x="84" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Incoming solar S/4 = 340</text><path d="M 85.9 103 Q 130 98 162 75" fill="none" stroke="#d97706" stroke-width="5"/><polygon points="170.0,69.0 164.0,81.0 156.8,71.4" fill="#d97706"/><text x="176" y="72" font-size="10.5" font-weight="700" fill="#b45309">Reflected (α = 0.30): 102</text><text x="98" y="180" font-size="10.5" font-weight="700" fill="#b45309">Absorbed by surface: 238</text><line x1="330" y1="229" x2="330" y2="187.935" stroke="#dc2626" stroke-width="19.5"/><polygon points="330.0,162.0 343.9,189.8 316.1,189.8" fill="#dc2626"/><text x="310" y="200" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">Surface IR: 390</text><text x="310" y="213" text-anchor="end" font-size="9.5" fill="var(--ink-2)">(350 absorbed + 40 through window)</text><line x1="470" y1="161" x2="470" y2="218.892" stroke="#ea580c" stroke-width="7.6"/><polygon points="470.0,229.0 464.6,218.2 475.4,218.2" fill="#ea580c"/><text x="486" y="192" font-size="10.5" font-weight="700" fill="#ea580c">IR back-radiation: 152</text><text x="486" y="205" font-size="9.5" fill="var(--ink-2)">(warms surface by 33 K)</text><line x1="430" y1="109" x2="430" y2="71.167" stroke="#dc2626" stroke-width="9.9"/><polygon points="430.0,58.0 437.1,72.1 422.9,72.1" fill="#dc2626"/><text x="446" y="80" font-size="10.5" font-weight="700" fill="#dc2626">Atmosphere IR to space: 198</text><line x1="620" y1="229" x2="620" y2="67.8" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/><polygon points="620.0,58.0 625.2,68.5 614.8,68.5" fill="#dc2626"/><text x="628" y="78" font-size="9.5" font-weight="700" fill="#dc2626">Window</text><text x="628" y="90" font-size="9.5" font-weight="700" fill="#dc2626">IR: 40</text></svg>',
      diagramCaption:
        "In this simplified radiation-only model, energy balances at every boundary: top of atmosphere (340 in = 102 reflected + 198 atmosphere IR + 40 window IR), atmosphere (350 absorbed = 198 up + 152 down), and surface (238 solar + 152 back-radiation = 390 emitted IR at 288 K).",
      workedExamples: [
        {
          title: "Planetary Equilibrium Temperature Without an Atmosphere",
          problem:
            "Earth receives solar intensity {{S = 1360}} W m⁻² and has mean albedo {{α = 0.30}}. Treating Earth as an ideal black body ({{e = 1}}) without a greenhouse atmosphere, calculate its radiative equilibrium surface temperature {{T}} in kelvin and °C.",
          steps: [
            "Average incident solar intensity across Earth's spherical surface: {{I_in = S / 4 = 1360 / 4 = 340}} W m⁻².",
            "Fraction absorbed is {{1 - α = 0.70}}, so {{I_abs = 0.70 * 340 = 238}} W m⁻².",
            "Equate absorbed intensity to blackbody emission: {{σ T^4 = 238}} → {{T^4 = 238 / (5.67 * 10^(-8)) = 4.198 * 10^9}} K⁴.",
            "Take the fourth root: {{T = (4.198 * 10^9)^(1/4) = 254.5}} K ≈ **255 K** (which is {{255 - 273 = -18}} °C).",
          ],
          answer: "255 K (−18 °C)",
          yourTurn: {
            question:
              "An exoplanet orbits a star where the top-of-atmosphere stellar intensity is {{S = 800}} W m⁻² and its albedo is {{α = 0.25}}. Calculate the average stellar intensity absorbed by the planet's surface in W m⁻².",
            answer: { type: "number", value: 150, display: "150 W m⁻²" },
            solution:
              "{{I_abs = ((1 - α) S) / 4 = (0.75 * 800) / 4 = 150}} W m⁻².",
          },
        },
        {
          title: "Emissivity & Terrestrial Peak Wavelength",
          problem:
            "A patch of Earth's surface at {{T = 290}} K radiates thermal infrared power at intensity {{321}} W m⁻². Calculate (a) the peak emission wavelength {{λ_max}} and (b) the surface emissivity {{e}}.",
          steps: [
            "(a) Apply Wien's displacement law: {{λ_max = (2.90 * 10^(-3)) / 290 = 1.00 * 10^(-5)}} m = **10.0 μm** (long-wave infrared).",
            "(b) Ideal blackbody intensity at 290 K is {{σ T^4 = (5.67 * 10^(-8)) * 290^4 = 401.0}} W m⁻².",
            "Emissivity {{e = I / (σ T^4) = 321 / 401.0 = 0.80}}.",
          ],
          answer: "λ_max = 10.0 μm; e = 0.80",
          yourTurn: {
            question:
              "A dark roof at temperature 300 K has emissivity {{e = 0.80}}. Taking {{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴, calculate the thermal power radiated per square metre to the nearest whole number (in W m⁻²).",
            answer: { type: "number", value: 367, tolerance: 1, display: "367 W m⁻²" },
            solution:
              "{{I = e σ T^4 = 0.80 * (5.67 * 10^(-8)) * 300^4 = 0.80 * 459.27 = 367.4}} W m⁻² ≈ **367 W m⁻²**.",
          },
        },
      ],
      keyPoints: [
        "The geometric factor of **1/4** in {{I_avg = ((1 - α) S) / 4}} arises from dividing Earth's intercepted cross-sectional disc ({{pi R^2}}) by its full spherical radiating surface ({{4 pi R^2}}).",
        "Albedo {{α}} describes **reflection** of incoming radiation; emissivity {{e}} describes **emission** of thermal radiation relative to an ideal black body.",
        "Greenhouse gases (H₂O, CO₂, CH₄, N₂O) are transparent to incoming short-wave visible sunlight but absorb outgoing long-wave infrared radiation by **molecular vibrational resonance** and re-emit it **in all directions** (including back toward the surface).",
        "Distinguish the **natural greenhouse effect** (essential for life, raising Earth from 255 K to 288 K) from the **enhanced greenhouse effect** (additional anthropogenic radiative forcing).",
        "Reducing albedo (e.g. melting Arctic sea ice) causes **positive ice-albedo feedback**, accelerating warming.",
      ],
      whyItWorks:
        "Why does back-radiation raise surface temperature even though the atmosphere is colder than the surface? The Second Law only forbids net heat flow from cold to hot — individual photons travel both ways! By returning 152 W m⁻² of IR downward, the atmosphere reduces the surface's *net* cooling rate until the surface warms enough for its upward emission (390 W m⁻²) to balance both incoming sunlight (238 W m⁻²) and downward atmospheric IR (152 W m⁻²).",
      strategies: [
        "**IB Paper 2 greenhouse explanations (3–4 marks):** Always make four points: (1) short-wave solar radiation passes through atmosphere and warms surface; (2) surface emits long-wave infrared radiation; (3) greenhouse gases absorb this IR, by molecular resonance or because the photon energy matches a gap between molecular energy levels; (4) they re-emit IR in all directions, including back to the surface.",
        "**Watch {{(1 - α)}} vs {{α}}:** Albedo {{α}} is the *reflected* fraction, so the *absorbed* fraction is always {{1 - α}}.",
        "**Solar constant at another planet:** If distance from the Sun doubles, {{S}} falls to {{S/4}} (inverse-square law), so equilibrium {{T ∝ S^(1/4) ∝ d^(-1/2)}} falls to {{1/sqrt(2)}} (about 71%) of its original value.",
      ],
      thinkDeeper:
        "Venus orbits closer to the Sun than Earth, yet its thick bright clouds give Venus an albedo of {{α ≈ 0.77}} — meaning Venus actually absorbs *less* solar intensity per square metre than Earth! Why is Venus's surface temperature an astonishing 735 K (+462 °C)? Because its 96% CO₂ atmosphere creates a runaway greenhouse effect with optical thickness dozens of times greater than Earth's.",
    },

    // =========================================================================
    // SECTION 3 — B.3 (SL)
    // =========================================================================
    {
      id: "gas-laws-kmt",
      heading: "B.3 Ideal Gas Laws & Kinetic Theory of Gases",
      level: "SL",
      discovery: {
        problem:
          "You inflate a bicycle tyre to 400 kPa on a cool morning (280 K) and leave the bike in bright sunlight until the air inside reaches 315 K (volume constant). Meanwhile, a weather balloon filled with helium expands to 8 times its launch volume as it rises into the cold, thin upper atmosphere. **Before reading on:** (1) Why does the tyre pressure rise microscopically when the air warms? (2) If a container holds an equal-temperature mixture of light helium atoms and heavy nitrogen molecules, which molecules move faster — and which have greater average kinetic energy?",
        idea:
          "Warming raises the average speed of gas molecules, so they hit the tyre walls **more frequently** AND with a **larger change in momentum** per collision — increasing force per unit area ({{P = F/A}}). In an equal-temperature mixture, both helium and nitrogen share the **exact same average translational kinetic energy** {{(3/2) k_B T}}, which forces the lighter helium atoms to travel much faster ({{v_rms ∝ 1/sqrt(m)}}).",
      },
      body:
        "### Macroscopic Gas Variables & Equation of State\n" +
        "The macroscopic state of a gas is specified by its pressure {{P = F/A}} (Pa = N m⁻²), volume {{V}} (m³), absolute temperature {{T}} (K), and amount of substance {{n = N / N_A}} (mol), where {{N}} is the number of molecules and {{N_A = 6.02 * 10^23}} mol⁻¹ is the Avogadro constant.\n\n" +
        "An **ideal gas** obeys the equation of state at all pressures, volumes, and temperatures:\n" +
        "- {{P V = n R T = N k_B T}}\n" +
        "where {{R = 8.31}} J K⁻¹ mol⁻¹ is the universal gas constant and {{k_B = R / N_A = 1.38 * 10^(-23)}} J K⁻¹.\n\n" +
        "For a fixed amount of gas ({{n}} constant), this unifies the three empirical gas laws into the **combined gas law** {{(P_1 V_1) / T_1 = (P_2 V_2) / T_2}}:\n" +
        "- **Boyle's law** (constant {{T}}): {{P ∝ 1/V}} → {{P_1 V_1 = P_2 V_2}} (hyperbolic isotherm on a {{P}}–{{V}} graph).\n" +
        "- **Charles's law** (constant {{P}}): {{V ∝ T}} → {{V_1 / T_1 = V_2 / T_2}} (straight line through 0 K).\n" +
        "- **Gay-Lussac / Pressure law** (constant {{V}}): {{P ∝ T}} → {{P_1 / T_1 = P_2 / T_2}} (straight line through 0 K).\n\n" +
        "### Assumptions of the Kinetic Model of an Ideal Gas\n" +
        "To derive the gas laws from Newton's laws, the kinetic theory assumes:\n" +
        "1. A very large number of identical point particles move in **continual random motion**.\n" +
        "2. The total **volume of the molecules is negligible** compared with the volume of the container.\n" +
        "3. **No intermolecular forces** act between molecules except during the instant of collision (so intermolecular {{E_p = 0}}).\n" +
        "4. All collisions between molecules and with container walls are **perfectly elastic** (kinetic energy is conserved).\n" +
        "5. The **duration of each collision is negligible** compared with the time spent moving between collisions.\n\n" +
        "### Pressure, Average Kinetic Energy & Internal Energy\n" +
        "Applying Newton's second law ({{F = Δp / Δt}}) to molecules bouncing elastically off container walls gives the kinetic-theory pressure equation:\n" +
        "- {{P = (1/3) ρ v_rms^2}}, where {{ρ = N m / V}} is gas density and {{v_rms = sqrt(mean v^2)}} is the root-mean-square speed.\n" +
        "Combining {{P V = (1/3) N m v_rms^2}} with {{P V = N k_B T}} proves that absolute temperature directly measures average translational kinetic energy:\n" +
        "- {{E_k = (1/2) m v_rms^2 = (3/2) k_B T}} → {{v_rms = sqrt((3 k_B T) / m) = sqrt((3 R T) / M)}}.\n" +
        "- Because an ideal monatomic gas has **zero intermolecular potential energy**, its total **internal energy** {{U}} is purely translational kinetic energy:\n" +
        "{{U = N E_k = (3/2) N k_B T = (3/2) n R T = (3/2) P V}}.\n\n" +
        "### Real Gases vs Ideal Gases\n" +
        "Real gases approach ideal behaviour at **low pressure** (large spacing between molecules so molecular volume and intermolecular forces are negligible) and **high temperature** (high kinetic energy far above liquefaction). At very high pressure or low temperature, real gases deviate because finite molecular volume and attractive intermolecular forces become significant — and real gases can liquefy, whereas an ideal gas never does.",
      diagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 270" role="img" aria-label="Dual diagram showing Boyle law pressure-volume hyperbolae at three Kelvin temperatures on the left, and Maxwell-Boltzmann molecular speed distributions of equal area at cold and hot temperatures on the right, each with its rms speed marked just to the right of the peak"><rect x="4" y="4" width="328" height="262" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><rect x="344" y="4" width="332" height="262" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><text x="168" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">p–V Isotherms (PV = nRT)</text><line x1="46" y1="226" x2="318" y2="226" stroke="var(--ink)" stroke-width="1.5"/><line x1="46" y1="226" x2="46" y2="40" stroke="var(--ink)" stroke-width="1.5"/><text x="181" y="248" text-anchor="middle" font-size="11" fill="var(--ink-2)">Volume V (m³)</text><text x="20" y="133" text-anchor="middle" font-size="11" fill="var(--ink-2)" transform="rotate(-90 20 133)">Pressure P (Pa)</text><path d="M 71.6 50.0 L 73.4 61.5 L 75.3 72.3 L 77.3 82.3 L 79.5 91.7 L 81.9 100.5 L 84.4 108.7 L 87.1 116.4 L 89.9 123.6 L 93.0 130.3 L 96.3 136.5 L 99.8 142.4 L 103.6 147.9 L 107.6 153.0 L 111.9 157.7 L 116.5 162.2 L 121.5 166.4 L 126.8 170.3 L 132.4 173.9 L 138.5 177.3 L 144.9 180.5 L 151.9 183.5 L 159.3 186.3 L 167.2 188.9 L 175.7 191.3 L 184.8 193.6 L 194.5 195.7 L 204.9 197.7 L 216.0 199.5 L 227.9 201.3 L 240.6 202.9 L 254.3 204.4 L 260.0 205.0" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round"/><text x="264" y="207.972" font-size="10.5" font-weight="700" fill="#2563eb">T₁ (low)</text><path d="M 97.1 50.0 L 100.7 61.5 L 104.5 72.3 L 108.6 82.3 L 113.0 91.7 L 117.7 100.5 L 122.7 108.7 L 128.1 116.4 L 133.9 123.6 L 140.0 130.3 L 146.6 136.5 L 153.6 142.4 L 161.2 147.9 L 169.2 153.0 L 177.9 157.7 L 187.1 162.2 L 197.0 166.4 L 207.5 170.3 L 218.8 173.9 L 230.9 177.3 L 243.9 180.5 L 257.7 183.5 L 260.0 183.9" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linejoin="round"/><text x="264" y="186.944" font-size="10.5" font-weight="700" fill="#0d9488">T₂</text><path d="M 122.7 50.0 L 128.1 61.5 L 133.8 72.3 L 140.0 82.3 L 146.5 91.7 L 153.6 100.5 L 161.1 108.7 L 169.2 116.4 L 177.8 123.6 L 187.0 130.3 L 196.9 136.5 L 207.5 142.4 L 218.8 147.9 L 230.8 153.0 L 243.8 157.7 L 257.6 162.2 L 260.0 162.9" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linejoin="round"/><text x="264" y="165.916" font-size="10.5" font-weight="700" fill="#dc2626">T₃ (high)</text><line x1="113" y1="159" x2="172" y2="100" stroke="var(--ink-2)" stroke-width="1.3" stroke-dasharray="3 2"/><polygon points="176.0,96.0 172.8,105.5 166.5,99.2" fill="var(--ink-2)"/><text x="180" y="88" font-size="10.5" font-weight="700" fill="var(--ink)">Higher T</text><text x="180" y="101" font-size="9" fill="var(--ink-2)">PV = constant along each curve</text><text x="510" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Molecular Speed Distribution</text><path d="M 384.0 226.0 L 389.0 223.2 L 394.0 215.1 L 399.0 202.3 L 404.0 185.7 L 409.0 166.6 L 414.0 146.4 L 419.0 126.5 L 424.0 108.1 L 429.0 92.4 L 434.0 80.2 L 439.0 72.1 L 444.0 68.3 L 449.0 68.7 L 454.0 73.0 L 459.0 80.5 L 464.0 90.7 L 469.0 102.8 L 474.0 116.0 L 479.0 129.6 L 484.0 143.1 L 489.0 156.0 L 494.0 167.9 L 499.0 178.6 L 504.0 188.0 L 509.0 196.0 L 514.0 202.7 L 519.0 208.2 L 524.0 212.6 L 529.0 216.1 L 534.0 218.8 L 539.0 220.8 L 544.0 222.3 L 549.0 223.4 L 554.0 224.2 L 559.0 224.8 L 564.0 225.2 L 569.0 225.5 L 574.0 225.7 L 579.0 225.8 L 584.0 225.9 L 589.0 225.9 L 594.0 225.9 L 599.0 226.0 L 604.0 226.0 L 609.0 226.0 L 614.0 226.0 L 619.0 226.0 L 624.0 226.0 L 629.0 226.0 L 634.0 226.0 L 639.0 226.0 L 644.0 226.0 L 649.0 226.0 L 654.0 226.0 L 657.0 226.0 Z" fill="#2563eb" fill-opacity="0.13"/><path d="M 384.0 226.0 L 389.0 223.2 L 394.0 215.1 L 399.0 202.3 L 404.0 185.7 L 409.0 166.6 L 414.0 146.4 L 419.0 126.5 L 424.0 108.1 L 429.0 92.4 L 434.0 80.2 L 439.0 72.1 L 444.0 68.3 L 449.0 68.7 L 454.0 73.0 L 459.0 80.5 L 464.0 90.7 L 469.0 102.8 L 474.0 116.0 L 479.0 129.6 L 484.0 143.1 L 489.0 156.0 L 494.0 167.9 L 499.0 178.6 L 504.0 188.0 L 509.0 196.0 L 514.0 202.7 L 519.0 208.2 L 524.0 212.6 L 529.0 216.1 L 534.0 218.8 L 539.0 220.8 L 544.0 222.3 L 549.0 223.4 L 554.0 224.2 L 559.0 224.8 L 564.0 225.2 L 569.0 225.5 L 574.0 225.7 L 579.0 225.8 L 584.0 225.9 L 589.0 225.9 L 594.0 225.9 L 599.0 226.0 L 604.0 226.0 L 609.0 226.0 L 614.0 226.0 L 619.0 226.0 L 624.0 226.0 L 629.0 226.0 L 634.0 226.0 L 639.0 226.0 L 644.0 226.0 L 649.0 226.0 L 654.0 226.0" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round"/><line x1="459.934" y1="82.2522" x2="459.934" y2="226" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 3"/><text x="459.934" y="238" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">v<tspan font-size="6.5" dy="2">rms</tspan><tspan dy="-2">(T₁)</tspan></text><path d="M 384.0 226.0 L 389.0 225.5 L 394.0 223.9 L 399.0 221.3 L 404.0 217.7 L 409.0 213.3 L 414.0 208.1 L 419.0 202.3 L 424.0 196.1 L 429.0 189.5 L 434.0 182.7 L 439.0 176.0 L 444.0 169.3 L 449.0 163.0 L 454.0 157.1 L 459.0 151.7 L 464.0 147.0 L 469.0 143.0 L 474.0 139.7 L 479.0 137.3 L 484.0 135.7 L 489.0 134.9 L 494.0 134.9 L 499.0 135.7 L 504.0 137.2 L 509.0 139.3 L 514.0 142.1 L 519.0 145.3 L 524.0 149.0 L 529.0 153.0 L 534.0 157.2 L 539.0 161.7 L 544.0 166.2 L 549.0 170.8 L 554.0 175.3 L 559.0 179.7 L 564.0 184.0 L 569.0 188.2 L 574.0 192.1 L 579.0 195.8 L 584.0 199.2 L 589.0 202.4 L 594.0 205.3 L 599.0 207.9 L 604.0 210.3 L 609.0 212.5 L 614.0 214.4 L 619.0 216.1 L 624.0 217.6 L 629.0 218.9 L 634.0 220.0 L 639.0 221.0 L 644.0 221.9 L 649.0 222.6 L 654.0 223.2 L 657.0 226.0 Z" fill="#dc2626" fill-opacity="0.13"/><path d="M 384.0 226.0 L 389.0 225.5 L 394.0 223.9 L 399.0 221.3 L 404.0 217.7 L 409.0 213.3 L 414.0 208.1 L 419.0 202.3 L 424.0 196.1 L 429.0 189.5 L 434.0 182.7 L 439.0 176.0 L 444.0 169.3 L 449.0 163.0 L 454.0 157.1 L 459.0 151.7 L 464.0 147.0 L 469.0 143.0 L 474.0 139.7 L 479.0 137.3 L 484.0 135.7 L 489.0 134.9 L 494.0 134.9 L 499.0 135.7 L 504.0 137.2 L 509.0 139.3 L 514.0 142.1 L 519.0 145.3 L 524.0 149.0 L 529.0 153.0 L 534.0 157.2 L 539.0 161.7 L 544.0 166.2 L 549.0 170.8 L 554.0 175.3 L 559.0 179.7 L 564.0 184.0 L 569.0 188.2 L 574.0 192.1 L 579.0 195.8 L 584.0 199.2 L 589.0 202.4 L 594.0 205.3 L 599.0 207.9 L 604.0 210.3 L 609.0 212.5 L 614.0 214.4 L 619.0 216.1 L 624.0 217.6 L 629.0 218.9 L 634.0 220.0 L 639.0 221.0 L 644.0 221.9 L 649.0 222.6 L 654.0 223.2" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linejoin="round"/><line x1="515.522" y1="143.007" x2="515.522" y2="226" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3"/><text x="515.522" y="238" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">v<tspan font-size="6.5" dy="2">rms</tspan><tspan dy="-2">(T₂)</tspan></text><line x1="384" y1="226" x2="662" y2="226" stroke="var(--ink)" stroke-width="1.5"/><line x1="384" y1="226" x2="384" y2="40" stroke="var(--ink)" stroke-width="1.5"/><text x="522" y="255" text-anchor="middle" font-size="11" fill="var(--ink-2)">Molecular speed v (m s⁻¹)</text><text x="362" y="133" text-anchor="middle" font-size="11" fill="var(--ink-2)" transform="rotate(-90 362 133)">Molecules per unit speed</text><text x="478" y="82" font-size="10.5" font-weight="700" fill="#2563eb">Cold T₁ (narrow, tall)</text><text x="520" y="128" font-size="10.5" font-weight="700" fill="#dc2626">Hot T₂ (broad, lower)</text><text x="656" y="56" text-anchor="end" font-size="9.5" fill="var(--ink-2)">Equal areas: same total N</text></svg>',
      diagramCaption:
        "Left: At constant temperature, P ∝ 1/V produces hyperbolic isotherms; higher Kelvin temperatures sit further from the origin. Right: Raising temperature broadens and flattens the molecular speed distribution while shifting v_rms higher, keeping the total area (total molecules N) unchanged.",
      workedExamples: [
        {
          title: "Ideal Gas Equation & Combined Gas Law",
          problem:
            "A cylinder with a movable piston and an initial volume of {{0.020}} m³ holds {{4.0}} mol of helium gas at {{27}} °C. (a) Calculate its initial pressure ({{R = 8.31}} J K⁻¹ mol⁻¹). (b) The piston compresses the gas to {{0.012}} m³ while heating it to {{87}} °C. Find the new pressure.",
          steps: [
            "(a) Convert temperature to kelvin: {{T_1 = 27 + 273 = 300}} K.",
            "Apply {{P_1 V_1 = n R T_1}}: {{P_1 = (4.0 * 8.31 * 300) / 0.020 = 4.986 * 10^5}} Pa ≈ **5.0 × 10⁵ Pa**.",
            "(b) Convert final temperature: {{T_2 = 87 + 273 = 360}} K.",
            "Use the combined gas law {{P_2 = P_1 (V_1 / V_2) (T_2 / T_1) = 4.986 * 10^5 * (0.020 / 0.012) * (360 / 300) = 4.986 * 10^5 * 2 = 9.97 * 10^5}} Pa ≈ **1.0 × 10⁶ Pa**.",
          ],
          answer: "(a) 5.0 × 10⁵ Pa; (b) 1.0 × 10⁶ Pa",
          yourTurn: {
            question:
              "A fixed mass of ideal gas occupies {{3.0}} m³ at pressure {{120}} kPa and temperature {{300}} K. It is heated to {{450}} K while compressed to {{2.0}} m³. Calculate the new pressure in kPa.",
            answer: { type: "number", value: 270, display: "270 kPa" },
            solution:
              "{{P_2 = P_1 (V_1 / V_2) (T_2 / T_1) = 120 * (3.0 / 2.0) * (450 / 300) = 120 * 1.5 * 1.5 = 270}} kPa.",
          },
        },
        {
          title: "Microscopic Kinetic Energy & Total Internal Energy",
          problem:
            "A sealed flask contains {{2.0}} mol of monatomic neon gas at {{400}} K. Calculate (a) the average translational kinetic energy of one neon atom, and (b) the total internal energy {{U}} of the gas.",
          steps: [
            "(a) Use {{E_k = (3/2) k_B T = 1.5 * (1.38 * 10^(-23)) * 400 = 8.28 * 10^(-21)}} J.",
            "(b) For a monatomic ideal gas, intermolecular potential energy is zero, so {{U = (3/2) n R T = 1.5 * 2.0 * 8.31 * 400 = 9972}} J ≈ **9.97 kJ**.",
            "Cross-check via {{N E_k}}: {{N = 2.0 * 6.02 * 10^23 = 1.204 * 10^24}} atoms; {{1.204 * 10^24 * 8.28 * 10^(-21) = 9969}} J (agrees to 3 s.f.!).",
          ],
          answer: "(a) 8.28 × 10⁻²¹ J; (b) 9.97 kJ",
          yourTurn: {
            question:
              "Calculate the total internal energy (in joules, exact to the nearest joule using {{R = 8.31}} J K⁻¹ mol⁻¹) of {{10.0}} mol of an ideal monatomic gas at {{200}} K.",
            answer: { type: "number", value: 24930, tolerance: 30, display: "24930 J" },
            solution:
              "{{U = (3/2) n R T = 1.5 * 10.0 * 8.31 * 200 = 24930}} J.",
          },
        },
      ],
      keyPoints: [
        "{{P V = n R T = N k_B T}} requires {{P}} in Pa, {{V}} in m³, and {{T}} in **Kelvin** (never °C!).",
        "In kinetic theory, gas pressure increases at higher {{T}} (fixed {{V}}) for TWO reasons: molecules strike walls **more frequently** AND undergo a **greater momentum change** per collision.",
        "In kinetic theory, gas pressure increases at smaller {{V}} (fixed {{T}}) for ONE reason only: molecules travel shorter distances between walls, so collision **frequency increases** (average speed and momentum per hit stay constant!).",
        "All ideal gases at the same temperature {{T}} have the **same average translational kinetic energy** {{(3/2) k_B T}}, regardless of molar mass; lighter gases simply have higher {{v_rms}}.",
        "Real gases behave most like ideal gases at **low pressure** and **high temperature**.",
      ],
      whyItWorks:
        "Why is the factor {{1/3}} in {{P = (1/3) ρ v_rms^2}}? Motion is completely random in 3 perpendicular dimensions ({{x, y, z}}), so by symmetry {{mean(v_x^2) = mean(v_y^2) = mean(v_z^2) = (1/3) v_rms^2}}. Only the {{x}}-component of velocity drives collisions against a wall perpendicular to the {{x}}-axis!",
      strategies: [
        "**Consistent ratio units:** In {{(P_1 V_1)/T_1 = (P_2 V_2)/T_2}}, {{P}} can be in kPa or atm and {{V}} in cm³ or litres (as long as both sides match) — **ONLY {{T}} MUST ALWAYS BE IN KELVIN**.",
        "**Linking pressure to internal energy:** Remember {{U = (3/2) n R T = (3/2) P V}} for a monatomic ideal gas! If a question gives {{P}} and {{V}} without {{n}} or {{T}}, you can still find {{U}} directly.",
        "**Microscopic explanation checklist:** Whenever an IB question asks you to *explain using the kinetic model* why pressure changes, explicitly mention (a) average molecular speed / momentum change per collision, AND (b) rate (frequency) of collisions with the walls.",
      ],
      thinkDeeper:
        "Why does Earth's atmosphere retain nitrogen (N₂, molar mass 28 g mol⁻¹) and oxygen (O₂, 32 g mol⁻¹) for billions of years, yet lose hydrogen (H₂, 2 g mol⁻¹) and helium (He, 4 g mol⁻¹) to space? Because at the same upper-atmosphere temperature, H₂ and He have far higher {{v_rms}}, so the high-speed tail of their Maxwell–Boltzmann distribution exceeds Earth's escape velocity (11.2 km s⁻¹)!",
    },

    // =========================================================================
    // SECTION 4 — B.4 (HL)
    // =========================================================================
    {
      id: "thermodynamics-hl",
      heading: "B.4 Laws of Thermodynamics, p–V Cycles, Carnot & Entropy",
      level: "HL",
      discovery: {
        problem:
          "A coal power plant heats steam to 800 K and cools its condenser with river water at 300 K. Meanwhile, a cyclist pumps air rapidly into a tyre and notices the brass valve feels hot, even though no flame touched it. **Before reading on:** (1) How can a gas get hotter when {{Q = 0}} (zero heat enters from outside)? (2) Why does the Second Law forbid ANY heat engine between 800 K and 300 K from exceeding 62.5% efficiency?",
        idea:
          "By the **First Law of Thermodynamics** ({{Q = ΔU + W}}), pushing the pump compresses the gas so fast that no heat escapes ({{Q = 0}}, **adiabatic compression**). Work done ON the gas ({{W < 0}}) goes directly into internal energy ({{ΔU = -W > 0}}), raising temperature! For the power plant, dumping zero waste heat would decrease total entropy — violating the **Second Law**; the Carnot limit {{η = 1 - T_C/T_H = 1 - 300/800 = 0.625}} is the exact threshold where total entropy change reaches zero.",
      },
      body:
        "### The First Law of Thermodynamics\n" +
        "The **First Law** is conservation of energy applied to a thermal system (IB sign convention):\n" +
        "- {{Q = ΔU + W}}\n" +
        "where:\n" +
        "- {{Q}} > 0 means thermal energy is supplied **to** the gas ({{Q < 0}}: heat leaves the gas).\n" +
        "- {{ΔU = (3/2) n R ΔT}} (for an ideal monatomic gas) depends ONLY on the initial and final temperatures, because {{U}} is a **state function** — the path on a {{P}}–{{V}} diagram makes no difference.\n" +
        "- {{W}} > 0 means work is done **by** the gas during expansion ({{W < 0}}: work done **on** the gas during compression). Graphically, {{W}} equals the **signed area under the {{P}}–{{V}} curve**; at constant pressure, {{W = P ΔV}}.\n\n" +
        "### The Four Fundamental Thermodynamic Processes (Monatomic Ideal Gas)\n" +
        "| Process | Constant | Key Relation | Work {{W}} | {{ΔU}} | First Law {{Q = ΔU + W}} |\n" +
        "|---|---|---|---|---|---|\n" +
        "| **Isobaric** | Pressure {{P}} | {{V / T = \"const\"}} | {{P ΔV}} | {{(3/2) P ΔV}} | {{Q = (5/2) P ΔV}} |\n" +
        "| **Isovolumetric (Isochoric)** | Volume {{V}} | {{P / T = \"const\"}} | {{0}} | {{(3/2) V ΔP}} | {{Q = ΔU}} |\n" +
        "| **Isothermal** | Temperature {{T}} | {{P V = \"const\"}} | Area under hyperbola | {{0}} | {{Q = W}} |\n" +
        "| **Adiabatic** | No heat flow ({{Q = 0}}) | {{P V^(5/3) = \"const\"}} | {{-ΔU}} | {{-W}} | {{0 = ΔU + W}} |\n\n" +
        "Notice that an **adiabatic curve** ({{P ∝ V^(-5/3)}}) is always **steeper** than an isotherm ({{P ∝ V^(-1)}}) passing through the same point, because in an adiabatic expansion {{V}} rises *and* {{T}} falls, so {{P}} drops faster than it does at constant {{T}}.\n\n" +
        "### Cyclic Processes, Heat Engines & Carnot Efficiency\n" +
        "In any **closed cycle** returning to its starting point on a {{P}}–{{V}} diagram, {{ΔT = 0}} so {{ΔU_cycle = 0}}. By the First Law, net work equals net heat absorbed:\n" +
        "- {{W_net = Q_net = Q_H - Q_C}} = **enclosed area** of the loop (clockwise loop: heat engine, {{W_net > 0}}; anticlockwise loop: refrigerator/heat pump, {{W_net < 0}}).\n" +
        "- **Thermal efficiency:** {{η = W_net / Q_H = 1 - Q_C / Q_H}}.\n" +
        "- The **Carnot cycle** consists of two reversible isothermal processes (at {{T_H}} and {{T_C}}) linked by two reversible adiabatic processes. No real engine working between Kelvin reservoirs {{T_H}} and {{T_C}} can exceed the **Carnot efficiency**:\n" +
        "{{η_Carnot = 1 - T_C / T_H}}.\n\n" +
        "### Entropy & The Second Law of Thermodynamics\n" +
        "**Entropy** {{S}} (units: J K⁻¹) quantifies energy dispersal and microscopic disorder:\n" +
        "- **Macroscopic (Clausius):** For reversible isothermal heat transfer {{ΔQ}} at Kelvin temperature {{T}}, {{ΔS = ΔQ / T}}.\n" +
        "- **Microscopic (Boltzmann):** {{S = k_B ln Ω}}, where {{Ω}} is the number of distinct microscopic arrangements (microstates) corresponding to a given macrostate.\n" +
        "- **Second Law of Thermodynamics** (three equivalent forms):\n" +
        "  1. **Entropy form:** The total entropy of an isolated system (or the universe) can never decrease: {{ΔS_total >= 0}} (equals 0 only for ideal reversible processes; strictly > 0 for all real irreversible processes).\n" +
        "  2. **Kelvin–Planck form:** It is impossible to construct a cyclic heat engine whose sole effect is to absorb heat from a single thermal reservoir and convert it completely into mechanical work (some heat {{Q_C}} must always be rejected).\n" +
        "  3. **Clausius form:** Thermal energy never flows spontaneously from a colder body to a hotter body without external work.",
      diagram:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 280" role="img" aria-label="Schematic Carnot cycle on a pressure-volume diagram with clockwise arrows: isothermal expansion A to B at the hot temperature, adiabatic expansion B to C, isothermal compression C to D at the cold temperature and adiabatic compression D to A, enclosing the shaded net work; alongside, a heat engine flow diagram with heat QH entering from the hot reservoir, net work leaving and heat QC rejected to the cold reservoir"><rect x="6" y="6" width="446" height="268" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><rect x="462" y="6" width="212" height="268" rx="12" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/><text x="229" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Carnot Cycle on a p–V Diagram (HL)</text><line x1="56" y1="234" x2="430" y2="234" stroke="var(--ink)" stroke-width="1.6"/><line x1="56" y1="234" x2="56" y2="40" stroke="var(--ink)" stroke-width="1.6"/><text x="242" y="256" text-anchor="middle" font-size="11" fill="var(--ink-2)">Volume V</text><text x="26" y="138" text-anchor="middle" font-size="11" fill="var(--ink-2)" transform="rotate(-90 26 138)">Pressure P</text><path d="M 118 68 Q 192 94 282 118 Q 332 162 376 196 Q 272 184 188 158 Q 148 118 118 68 Z" fill="#2563eb" fill-opacity="0.16"/><path d="M 118 68 Q 192 94 282 118" fill="none" stroke="#dc2626" stroke-width="3"/><polygon points="211.6,98.2 197.6,100.7 201.3,88.4" fill="#dc2626"/><path d="M 282 118 Q 332 162 376 196" fill="none" stroke="#7c3aed" stroke-width="3"/><polygon points="340.8,168.0 326.9,164.8 335.0,154.9" fill="#7c3aed"/><path d="M 376 196 Q 272 184 188 158" fill="none" stroke="#2563eb" stroke-width="3"/><polygon points="259.9,176.9 273.7,173.3 271.1,185.8" fill="#2563eb"/><path d="M 188 158 Q 148 118 118 68" fill="none" stroke="#0d9488" stroke-width="3"/><polygon points="142.7,105.3 155.5,111.6 145.3,119.3" fill="#0d9488"/><circle cx="118" cy="68" r="4" fill="#dc2626"/><circle cx="282" cy="118" r="4" fill="#7c3aed"/><circle cx="376" cy="196" r="4" fill="#2563eb"/><circle cx="188" cy="158" r="4" fill="#0d9488"/><text x="104" y="64" font-size="11" font-weight="700" fill="var(--ink)">A</text><text x="288" y="112" font-size="11" font-weight="700" fill="var(--ink)">B</text><text x="383" y="200" font-size="11" font-weight="700" fill="var(--ink)">C</text><text x="172" y="170" font-size="11" font-weight="700" fill="var(--ink)">D</text><text x="180" y="62" font-size="10.5" font-weight="700" fill="#dc2626">1. Isothermal expansion at T<tspan font-size="7" dy="2.5">H</tspan></text><text x="196" y="75" font-size="10.5" fill="#dc2626">Q<tspan font-size="7" dy="2.5">H</tspan><tspan dy="-2.5"> absorbed</tspan></text><text x="330" y="142" font-size="10.5" font-weight="700" fill="#7c3aed">2. Adiabatic expansion</text><text x="342" y="155" font-size="10.5" fill="#7c3aed">(Q = 0)</text><text x="276" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">3. Isothermal compression at T<tspan font-size="7" dy="2.5">C</tspan></text><text x="276" y="219" text-anchor="middle" font-size="10.5" fill="#2563eb">Q<tspan font-size="7" dy="2.5">C</tspan><tspan dy="-2.5"> rejected</tspan></text><text x="102" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488">4. Adiabatic</text><text x="102" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488">compression</text><text x="102" y="147" text-anchor="middle" font-size="10.5" fill="#0d9488">(Q = 0)</text><text x="244" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Shaded area</text><text x="244" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">W<tspan font-size="7" dy="2.5">net</tspan><tspan dy="-2.5"> = Q</tspan><tspan font-size="7" dy="2.5">H</tspan><tspan dy="-2.5"> − Q</tspan><tspan font-size="7" dy="2.5">C</tspan></text><text x="444" y="266" text-anchor="end" font-size="8.5" fill="var(--ink-2)">Schematic, not to scale</text><text x="568" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Heat Engine Flow</text><rect x="492" y="42" width="152" height="36" rx="8" fill="#dc2626" opacity="0.18" stroke="#dc2626" stroke-width="1.5"/><text x="568" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Hot reservoir at T<tspan font-size="7" dy="2.5">H</tspan></text><circle cx="542" cy="140" r="24" fill="#2563eb" opacity="0.16" stroke="#2563eb" stroke-width="1.8"/><text x="542" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Engine</text><rect x="492" y="202" width="152" height="36" rx="8" fill="#2563eb" opacity="0.18" stroke="#2563eb" stroke-width="1.5"/><text x="568" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Cold reservoir at T<tspan font-size="7" dy="2.5">C</tspan></text><line x1="542" y1="79" x2="542" y2="104" stroke="#dc2626" stroke-width="4"/><polygon points="542.0,115.0 535.2,101.5 548.8,101.5" fill="#dc2626"/><text x="530" y="101" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">Q<tspan font-size="8" dy="2.5">H</tspan></text><line x1="567" y1="140" x2="604" y2="140" stroke="#15803d" stroke-width="4"/><polygon points="616.0,140.0 602.5,146.8 602.5,133.2" fill="#15803d"/><text x="622" y="144" font-size="11" font-weight="700" fill="#15803d">W<tspan font-size="8" dy="2.5">net</tspan></text><line x1="542" y1="165" x2="542" y2="189" stroke="#2563eb" stroke-width="4"/><polygon points="542.0,200.0 535.2,186.5 548.8,186.5" fill="#2563eb"/><text x="530" y="186" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">Q<tspan font-size="8" dy="2.5">C</tspan></text><text x="568" y="259" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">η<tspan font-size="8" dy="2.5">Carnot</tspan><tspan dy="-2.5"> = 1 − T</tspan><tspan font-size="8" dy="2.5">C</tspan><tspan dy="-2.5"> / T</tspan><tspan font-size="8" dy="2.5">H</tspan></text></svg>',
      diagramCaption:
        "Left: The Carnot cycle encloses maximum net work W_net = Q_H − Q_C per unit Q_H between T_H and T_C. Notice the steeper slopes of the two adiabatic legs (B→C and D→A) compared with the isotherms (A→B and C→D). Right: Energy conservation requires Q_H = W_net + Q_C.",
      workedExamples: [
        {
          title: "First Law Applied to an Isobaric Expansion",
          problem:
            "An ideal monatomic gas at constant pressure {{P = 2.0 * 10^5}} Pa expands isobarically from volume {{0.025}} m³ to {{0.045}} m³. Determine (a) the work done by the gas {{W}}, (b) the change in internal energy {{ΔU}}, and (c) the thermal energy supplied {{Q}}.",
          steps: [
            "(a) At constant pressure, {{W = P ΔV = (2.0 * 10^5) * (0.045 - 0.025) = (2.0 * 10^5) * 0.020 = +4000}} J.",
            "(b) For a monatomic ideal gas, {{U = (3/2) n R T = (3/2) P V}}. Since {{P}} is constant, {{ΔU = (3/2) P ΔV = 1.5 * 4000 = +6000}} J.",
            "(c) Apply the First Law {{Q = ΔU + W = 6000 + 4000 = +10000}} J (10 kJ). Notice 60% of the supplied heat raises internal energy and 40% performs mechanical work!",
          ],
          answer: "W = +4000 J; ΔU = +6000 J; Q = +10 000 J",
          yourTurn: {
            question:
              "An ideal monatomic gas expands isobarically at constant pressure {{1.5 * 10^5}} Pa from {{0.020}} m³ to {{0.050}} m³. Calculate the total thermal energy {{Q}} supplied to the gas in joules.",
            answer: {"type":"number","value":11250,"tolerance":250,"display":"11250 J"},
            solution:
              "{{W = P ΔV = (1.5 * 10^5) * 0.030 = 4500}} J; {{ΔU = (3/2) P ΔV = 6750}} J; {{Q = ΔU + W = 11250}} J.",
          },
        },
        {
          title: "Carnot Engine Efficiency & Entropy Change of the Universe",
          problem:
            "A Carnot engine operates between a hot reservoir at {{600}} K and a cold reservoir at {{300}} K, absorbing {{1200}} J per cycle from the hot reservoir. (a) Find its efficiency, net work output, and rejected heat {{Q_C}}. (b) Compare the total entropy change {{ΔS_total}} of the reservoirs during one Carnot cycle with direct thermal conduction of 1200 J from 600 K to 300 K.",
          steps: [
            "(a) Carnot efficiency: {{η = 1 - T_C / T_H = 1 - 300/600 = 0.50}} (50%).",
            "Net work output: {{W_net = η Q_H = 0.50 * 1200 = 600}} J; rejected heat: {{Q_C = Q_H - W_net = 600}} J.",
            "(b) For the reversible Carnot cycle: {{ΔS_total = -Q_H / T_H + Q_C / T_C = -1200/600 + 600/300 = -2.0 + 2.0 = 0}} J K⁻¹.",
            "For direct irreversible conduction of 1200 J from 600 K to 300 K: {{ΔS_total = -1200/600 + 1200/300 = -2.0 + 4.0 = +2.0}} J K⁻¹ > 0!",
          ],
          answer: "(a) η = 50%, W_net = 600 J, Q_C = 600 J; (b) 0 J K⁻¹ (Carnot) vs +2.0 J K⁻¹ (conduction)",
          yourTurn: {
            question:
              "A Carnot engine operates between a hot reservoir at {{500}} K and a cold reservoir at {{200}} K. Calculate its efficiency as a percentage.",
            answer: { type: "number", value: 60, display: "60%" },
            solution:
              "{{η = (1 - 200 / 500) * 100% = (1 - 0.40) * 100% = 60%}}.",
          },
        },
      ],
      keyPoints: [
        "Always check signs in the IB First Law {{Q = ΔU + W}}: expansion → {{W > 0}}; compression → {{W < 0}}; heating → {{Q > 0}}; temperature rise → {{ΔU > 0}}.",
        "On a {{P}}–{{V}} graph, work {{W}} is the area under the curve; for a closed cycle, {{ΔU_cycle = 0}} and {{W_net}} is the **enclosed loop area**.",
        "For an ideal monatomic gas undergoing an **adiabatic** change ({{Q = 0}}), {{P V^(5/3) = \"const\"}} and {{ΔU = -W}}; an adiabat is always steeper than an isotherm.",
        "Carnot efficiency {{η_Carnot = 1 - T_C / T_H}} uses **Kelvin** temperatures only and represents the unbreakable theoretical upper limit for any heat engine.",
        "Local entropy can decrease (e.g. water freezing in a refrigerator), provided the surrounding entropy increases by at least as much so that {{ΔS_universe >= 0}}.",
      ],
      whyItWorks:
        "Why does {{η_Carnot = 1 - T_C / T_H}} emerge directly from the Second Law? For a cyclic engine returning to its starting state, the gas itself has {{ΔS_gas = 0}}. The universe's entropy change is therefore {{ΔS_universe = -Q_H / T_H + Q_C / T_C >= 0}}, which rearranges immediately to {{Q_C / Q_H >= T_C / T_H}} and hence {{η = 1 - Q_C / Q_H <= 1 - T_C / T_H}}!",
      strategies: [
        "**Sign table method:** For any multi-step {{P}}–{{V}} cycle question, draw a quick 4-column table ({{ΔU}}, {{W}}, {{Q}}, Note) for every leg (A→B, B→C, C→A) and verify that the {{ΔU}} column sums to **zero**!",
        "**Adiabatic shortcuts:** Remember both {{P_1 V_1^(5/3) = P_2 V_2^(5/3)}} and (substituting {{P = nRT/V}}) {{T_1 V_1^(2/3) = T_2 V_2^(2/3)}}.",
        "**Improving Carnot efficiency:** Lowering {{T_C}} by {{ΔT}} boosts {{η_Carnot = 1 - T_C/T_H}} MORE than raising {{T_H}} by the same {{ΔT}} — prove it by plugging in numbers!",
      ],
      thinkDeeper:
        "Why doesn't a refrigerator violate the Second Law by pumping heat from a cold 4 °C interior into a warm 25 °C kitchen? Because it is NOT spontaneous: the compressor does electrical work {{W_in}}, rejecting {{Q_H = Q_C + W_in}} into the room so that {{Q_H / T_H > Q_C / T_C}} and {{ΔS_universe > 0}}!",
    },
  ],

  // ===========================================================================
  // LEARN SMART
  // ===========================================================================
  learn: {
    flashcards: [
      {
        front: "Define **internal energy** {{U}} of a substance.",
        back: "The sum of the total random **kinetic energy** and total intermolecular **potential energy** of all particles in the substance.",
        level: "SL",
      },
      {
        front: "Why does temperature remain constant while ice melts even though heat is continuously supplied?",
        back: "Supplied thermal energy breaks intermolecular bonds (increasing molecular **potential energy**), while average random molecular **kinetic energy** — and therefore temperature — stays constant.",
        level: "SL",
      },
      {
        front: "State **Stefan–Boltzmann's law** and **Wien's displacement law**.",
        back: "Stefan–Boltzmann: {{L = σ A T^4}} (or {{P = e σ A T^4}}). Wien's law: {{λ_max T = 2.90 * 10^(-3)}} m K, with {{T}} always in **Kelvin**.",
        level: "SL",
      },
      {
        front: "Why is specific latent heat of vaporisation {{L_v}} much larger than specific latent heat of fusion {{L_f}}?",
        back: "Vaporisation completely overcomes intermolecular forces to separate molecules far apart AND requires mechanical work to expand against atmospheric pressure; melting only loosens lattice bonds.",
        level: "SL",
      },
      {
        front: "Define **albedo** {{α}} and **emissivity** {{e}}.",
        back: "Albedo {{α = P_scattered / P_incident}} (fraction of incident radiation reflected). Emissivity {{e = I_emitted / (σ T^4)}} (ratio of power per unit area emitted to that of an ideal black body at the same {{T}}).",
        level: "SL",
      },
      {
        front: "Where does the factor of {{1/4}} come from in Earth's average incident solar intensity {{S/4}}?",
        back: "Earth intercepts parallel sunlight over a flat circular disc of area {{pi R^2}}, but distributes and radiates energy over its entire spherical surface area {{4 pi R^2}}; {{(pi R^2)/(4 pi R^2) = 1/4}}.",
        level: "SL",
      },
      {
        front: "Explain at the molecular level how greenhouse gases warm Earth's surface.",
        back: "Greenhouse gases (H₂O, CO₂, CH₄, N₂O) are transparent to short-wave solar light but absorb Earth's long-wave infrared radiation by **vibrational resonance**, then re-emit IR **in all directions**, returning energy back to the surface.",
        level: "SL",
      },
      {
        front: "Why do N₂ and O₂ NOT act as greenhouse gases?",
        back: "They are symmetric diatomic molecules whose bond vibrations produce **no change in electric dipole moment**, so they cannot resonantly absorb terrestrial infrared photons.",
        level: "SL",
      },
      {
        front: "State four key assumptions of the **kinetic model of an ideal gas**.",
        back: "1. Large number of identical point particles in random motion. 2. Molecular volume negligible vs container volume. 3. No intermolecular forces except during collisions. 4. Perfectly elastic collisions of negligible duration.",
        level: "SL",
      },
      {
        front: "Under what conditions does a **real gas** most closely approximate an ideal gas?",
        back: "At **low pressure** (molecules far apart, negligible volume & forces) and **high temperature** (kinetic energy far exceeds intermolecular potential energy).",
        level: "SL",
      },
      {
        front: "What is the internal energy {{U}} of {{n}} moles of an ideal monatomic gas?",
        back: "{{U = (3/2) n R T = (3/2) N k_B T = (3/2) P V}} — purely translational kinetic energy, because intermolecular potential energy is zero.",
        level: "SL",
      },
      {
        front: "State the **First Law of Thermodynamics** and IB sign conventions.",
        back: "{{Q = ΔU + W}}: {{Q > 0}} heat supplied TO the gas; {{ΔU > 0}} internal energy (temperature) increases; {{W > 0}} work done BY the gas (expansion).",
        level: "HL",
      },
      {
        front: "Why is an **adiabatic** curve steeper than an **isotherm** on a {{P}}–{{V}} diagram?",
        back: "During adiabatic expansion ({{Q = 0}}), work done by the gas reduces its internal energy and temperature ({{ΔU = -W}}), so pressure drops faster ({{P V^(5/3) = \"const\"}}) than at constant {{T}} ({{P V = \"const\"}}).",
        level: "HL",
      },
      {
        front: "State the **Carnot efficiency** formula and what it represents.",
        back: "{{η_Carnot = 1 - T_C / T_H}} (with {{T_C, T_H}} in Kelvin). It is the absolute maximum theoretical efficiency of any cyclic heat engine operating between reservoirs at {{T_H}} and {{T_C}}.",
        level: "HL",
      },
      {
        front: "Give both the **macroscopic (Clausius)** and **microscopic (Boltzmann)** expressions for entropy.",
        back: "Macroscopic: {{ΔS = ΔQ / T}} (reversible isothermal heat transfer, J K⁻¹). Microscopic: {{S = k_B ln Ω}} ({{Ω}} = number of accessible microstates).",
        level: "HL",
      },
      {
        front: "State the **Second Law of Thermodynamics** in terms of entropy and heat engines.",
        back: "Total entropy of an isolated system never decreases ({{ΔS_universe >= 0}}). Equivalently (Kelvin–Planck), no cyclic heat engine can convert absorbed heat 100% into work without rejecting some waste heat.",
        level: "HL",
      },
    ],

    mustKnow: [
      "Always convert temperatures to **Kelvin** ({{T = t + 273.15}}) for Stefan–Boltzmann, Wien's law, ideal gas law, kinetic energy, Carnot efficiency, and entropy — ONLY temperature *differences* {{ΔT}} are identical in °C and K.",
      "Phase changes happen at constant temperature: {{Q = m L}} alters intermolecular potential energy while average kinetic energy stays constant.",
      "Conduction rate: {{ΔQ / Δt = k A (ΔT / Δx)}}; Stefan–Boltzmann: {{L = σ A T^4}}; Wien's law: {{λ_max T = 2.90 * 10^(-3)}} m K; apparent brightness: {{b = L / (4 pi d^2)}}.",
      "Planetary radiative equilibrium: {{e σ T^4 = ((1 - α) S) / 4}}. Albedo {{α}} is the *reflected* fraction, so {{1 - α}} is the *absorbed* fraction.",
      "Greenhouse warming works because the atmosphere transmits short-wave visible sunlight (~0.5 μm) but absorbs and isotropically re-emits long-wave terrestrial infrared (~10 μm).",
      "All ideal gases at the same Kelvin temperature have the exact same average translational kinetic energy {{E_k = (3/2) k_B T}}; lighter molecules simply travel faster ({{v_rms ∝ 1/sqrt(m)}}).",
      "For an ideal monatomic gas, internal energy {{U = (3/2) n R T = (3/2) P V}} depends solely on temperature (and moles).",
      "[HL] First Law {{Q = ΔU + W}}: work {{W}} is the area under a {{P}}–{{V}} curve; around any closed cycle {{ΔU = 0}} and {{W_net = Q_H - Q_C}} equals the enclosed area.",
      "[HL] Four processes: Isobaric ({{W = PΔV}}), Isovolumetric ({{W = 0, Q = ΔU}}), Isothermal ({{ΔU = 0, Q = W}}), Adiabatic ({{Q = 0, ΔU = -W, P V^(5/3) = \"const\"}}).",
      "[HL] Second Law: {{ΔS_total >= 0}}, limiting every heat engine between {{T_H}} and {{T_C}} to {{η <= 1 - T_C / T_H}}.",
    ],

    misconceptions: [
      {
        wrong: "Heat and temperature are the same thing, so an object at a higher temperature always has more internal energy.",
        right: "Temperature measures *average* random molecular kinetic energy, while internal energy sums kinetic AND potential energy over *all* particles. A lukewarm swimming pool has far more internal energy than a red-hot nail.",
        level: "SL",
      },
      {
        wrong: "Doubling the Celsius temperature (e.g. 20 °C → 40 °C) doubles the pressure of a fixed-volume gas or multiplies radiated power by 16.",
        right: "Proportionality holds ONLY on the **Kelvin** scale! Going from 20 °C (293 K) to 40 °C (313 K) increases {{T}} by only 6.8%, so pressure rises by 6.8% and {{T^4}} rises by 30%, not 16×.",
        level: "SL",
      },
      {
        wrong: "Greenhouse gases form a reflective mirror or physical glass roof that traps heat by stopping convection.",
        right: "Atmospheric greenhouse gases do NOT trap heat like a glass garden greenhouse (which stops convection). Instead, they **absorb** outgoing terrestrial IR photons via molecular vibrational resonance and **re-emit** them in all directions, including back down to Earth.",
        level: "SL",
      },
      {
        wrong: "The greenhouse effect is caused by the ozone hole letting extra sunlight in.",
        right: "Ozone depletion (UV absorption in the stratosphere) is a separate phenomenon from the greenhouse effect (IR absorption by H₂O, CO₂, CH₄, N₂O in the troposphere).",
        level: "SL",
      },
      {
        wrong: "When a gas is compressed isothermally, molecules speed up because they are squeezed closer together.",
        right: "Isothermal means **constant temperature**, so average molecular speed and kinetic energy stay strictly unchanged! Pressure rises purely because molecules travel shorter distances and hit the walls more frequently.",
        level: "SL",
      },
      {
        wrong: "If a gas undergoes an adiabatic compression ({{Q = 0}}), its temperature cannot change because no heat entered.",
        right: "With {{Q = 0}}, the First Law gives {{ΔU = -W}}. Compressing the gas means external work is done ON it ({{W < 0}}), so {{ΔU > 0}} and temperature **rises** sharply (as in a diesel engine or bicycle pump).",
        level: "HL",
      },
      {
        wrong: "A freezing puddle or a living organism violates the Second Law because its entropy decreases.",
        right: "The Second Law applies to the **total entropy of an isolated system (system + surroundings)**. Freezing water releases latent heat {{Q}} into colder surroundings, increasing surrounding entropy by MORE than the ice's entropy decreases, so {{ΔS_total > 0}}.",
        level: "HL",
      },
      {
        wrong: "In the IB First Law {{Q = ΔU + W}}, work done ON a gas is positive.",
        right: "In IB Physics, {{W}} is work done **BY** the gas ({{W = P ΔV}}). Expansion means {{W > 0}}; compression (work done ON the gas) means {{W < 0}}.",
        level: "HL",
      },
    ],

    examMistakes: [
      "Forgetting to convert °C to Kelvin in {{P V = n R T}}, {{L = σ A T^4}}, {{λ_max T = 2.90 * 10^(-3)}}, {{η_Carnot = 1 - T_C/T_H}}, or {{ΔS = ΔQ/T}}.",
      "Using albedo {{α}} instead of {{(1 - α)}} when computing absorbed solar radiation, or forgetting the geometric factor of {{1/4}}.",
      "In calorimetry mixtures with ice, forgetting the {{m_i c_w (T_f - 0)}} warming term for the melted ice water after including {{m_i L_f}}.",
      "Confusing *luminosity* {{L}} (total power emitted, W) with *apparent brightness* {{b = L/(4 pi d^2)}} (intensity received at distance {{d}}, W m⁻²).",
      "In kinetic-theory explanations of Boyle's law (constant {{T}}), wrongly writing 'molecules move faster' instead of 'molecules collide with walls more frequently at the same average speed'.",
      "Forgetting to convert cm³ to m³ ({{10^(-6)}}) or kPa to Pa ({{10^3}}) when calculating {{W = P ΔV}} in joules.",
      "[HL] Using the Carnot formula {{1 - T_C/T_H}} with temperatures in °C, or writing {{Q = (3/2) n R ΔT}} when work {{W}} is non-zero ({{ΔU = (3/2) n R ΔT}} always holds for an ideal monatomic gas, but {{Q = ΔU + W}}).",
      "[HL] Calculating heat engine efficiency using {{Q_net}} in the denominator instead of total heat **input** {{Q_H}} (always {{η = W_net / Q_H}}, only summing legs where {{Q > 0}}!).",
    ],

    mnemonics: [
      {
        topic: "Kelvin Conversion & Universal Rule",
        device: "K-W-S-C-G: Kelvin Wins Stefan, Carnot & Gas questions",
        explanation:
          "**K**inetic energy, **W**ien's law, **S**tefan–Boltzmann, **C**arnot/entropy, and **G**as laws ALL demand Kelvin — never Celsius!",
        level: "SL",
      },
      {
        topic: "Major Greenhouse Gases",
        device: "Water Makes Carbon Nice (H₂O, CH₄, CO₂, N₂O)",
        explanation:
          "The four primary greenhouse gases in IB Physics: **W**ater vapour (H₂O), **M**ethane (CH₄), **C**arbon dioxide (CO₂), and **N**itrous oxide (N₂O) — all polyatomic molecules with IR-active dipole vibrations.",
        level: "SL",
      },
      {
        topic: "Four Thermodynamic Processes (HL)",
        device: "Iso-BAR (Pressure), Iso-CHOR (Volume), Iso-THERM (Temp), A-DIA-batic (No Heat)",
        explanation:
          "Barometer measures **P**; chorus fills a **V**olume; thermometer measures **T**; Greek *a-diabatos* means 'impassable' — zero heat ({{Q = 0}}) crosses the boundary.",
        level: "HL",
      },
      {
        topic: "First Law Sign Check (HL)",
        device: "Heat IN (+Q) = Energy UP (+ΔU) + Push OUT (+W)",
        explanation:
          "In {{Q = ΔU + W}}, energy supplied into the gas splits between warming the gas up ({{+ΔU}}) and pushing the piston outward ({{+W}}).",
        level: "HL",
      },
    ],

    realWorld: [
      {
        title: "Tropical Coastal Breezes & Singapore Humidity",
        emoji: "🌊",
        detail:
          "Water's exceptionally high specific heat capacity (4200 J kg⁻¹ K⁻¹) buffers coastal cities like Singapore against extreme day–night temperature swings, while high humidity slows sweat evaporation (latent heat {{L_v}} cooling).",
      },
      {
        title: "James Webb Space Telescope & Infrared Astronomy",
        emoji: "🔭",
        detail:
          "By Wien's law, cool exoplanets and dust clouds (~30–300 K) peak in the mid-to-far infrared (10–100 μm). JWST uses a five-layer sunshield to cool its mirrors to ~40 K so its own Stefan–Boltzmann radiation doesn't blind its IR detectors!",
      },
      {
        title: "Arctic Ice-Albedo Climate Feedback",
        emoji: "🧊",
        detail:
          "Bright snow-covered Arctic sea ice reflects ~85% of incoming sunlight ({{α ≈ 0.85}}), whereas dark open ocean absorbs ~94% ({{α ≈ 0.06}}). As warming melts ice, Earth's albedo drops, accelerating Arctic amplification.",
      },
      {
        title: "Diesel Engines & Adiabatic Ignition (HL)",
        emoji: "⚙️",
        detail:
          "Diesel engines need no spark plugs: rapid adiabatic compression shrinks air volume by ~18:1, raising temperature above 800 K (air is diatomic, so its exponent is 0.4 rather than the monatomic 2/3 in {{T V^(2/3) = \"const\"}}) so injected fuel self-ignites immediately.",
      },
      {
        title: "Combined-Cycle Gas Power Plants (HL)",
        emoji: "⚡",
        detail:
          "Modern power stations push turbine inlet temperatures above 1700 K while rejecting exhaust at ~300 K, lifting the Carnot ceiling to ~82% and achieving real-world thermal efficiencies above 60%.",
      },
      {
        title: "Thermal Imaging Cameras",
        emoji: "📷",
        detail:
          "The human body (about 310 K) peaks at {{λ_max = 9.4}} μm (thermal infrared). Thermal cameras measure emitted IR intensity ({{e σ T^4}}) to detect fever, building insulation leaks, and overheating electrical circuits.",
      },
    ],

    videos: [
      {
        title: "IB Physics B.1 Thermal Energy Transfers & Blackbody Radiation",
        channel: "Andy Masley's IB Physics Lectures",
        url: "https://www.youtube.com/results?search_query=IB+Physics+B.1+Thermal+energy+transfers+Stefan+Boltzmann+Wien",
      },
      {
        title: "IB Physics B.2 Greenhouse Effect, Albedo & Radiative Balance",
        channel: "OSC / Sirius Revision IB Physics",
        url: "https://www.youtube.com/results?search_query=IB+Physics+B.2+Greenhouse+effect+albedo+emissivity",
      },
      {
        title: "IB Physics B.3 Gas Laws & Kinetic Theory of Ideal Gases",
        channel: "Chris Doner IB Physics",
        url: "https://www.youtube.com/results?search_query=IB+Physics+B.3+ideal+gas+laws+kinetic+theory",
      },
      {
        title: "IB Physics B.4 Thermodynamics HL: p-V Diagrams, Carnot & Entropy",
        channel: "Physics Online / IB Physics HL",
        url: "https://www.youtube.com/results?search_query=IB+Physics+HL+B.4+thermodynamics+Carnot+cycle+entropy",
      },
    ],

    formulas: [
      {
        name: "Kelvin Temperature Conversion",
        formula: "{{T / \"K\" = t / \"°C\" + 273.15}}",
        note: "Mandatory for all gas, radiation, Carnot & entropy calculations",
        level: "SL",
      },
      {
        name: "Specific Heat Capacity",
        formula: "{{Q = m c ΔT}}",
        note: "Single phase; alters average random molecular kinetic energy",
        level: "SL",
      },
      {
        name: "Specific Latent Heat",
        formula: "{{Q = m L}}",
        note: "Phase change at constant T; alters intermolecular potential energy",
        level: "SL",
      },
      {
        name: "Thermal Conduction Rate",
        formula: "{{ΔQ / Δt = k A (ΔT / Δx)}}",
        note: "k = thermal conductivity (W m⁻¹ K⁻¹), Δx = thickness",
        level: "SL",
      },
      {
        name: "Stefan–Boltzmann Law",
        formula: "{{L = σ A T^4}} (or {{P = e σ A T^4}})",
        note: "σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴; e = emissivity (1 for black body)",
        level: "SL",
      },
      {
        name: "Wien's Displacement Law",
        formula: "{{λ_max T = 2.90 * 10^(-3)}} m K",
        note: "Peak wavelength inversely proportional to Kelvin temperature",
        level: "SL",
      },
      {
        name: "Apparent Brightness (Inverse-Square Law)",
        formula: "{{b = L / (4 pi d^2)}}",
        note: "Intensity received at distance d from isotropic source of luminosity L",
        level: "SL",
      },
      {
        name: "Albedo & Radiative Equilibrium",
        formula: "{{α = P_scattered / P_incident}}; {{e σ T^4 = ((1 - α) S) / 4}}",
        note: "Solar constant S = 1360 W m⁻²; Earth α ≈ 0.30. The booklet gives S and defines albedo and emissivity, but does not print the balance equation",
        level: "SL",
      },
      {
        name: "Ideal Gas Equation of State",
        formula: "{{P V = n R T = N k_B T}}",
        note: "R = 8.31 J K⁻¹ mol⁻¹, k_B = 1.38 × 10⁻²³ J K⁻¹, N_A = 6.02 × 10²³ mol⁻¹",
        level: "SL",
      },
      {
        name: "Average Molecular Kinetic Energy & Internal Energy",
        formula: "{{E_k = (3/2) k_B T}}; {{U = (3/2) n R T = (3/2) P V}}",
        note: "Monatomic ideal gas (zero intermolecular potential energy)",
        level: "SL",
      },
      {
        name: "Kinetic Theory Pressure",
        formula: "{{P = (1/3) ρ v_rms^2}}",
        note: "Links macroscopic pressure to density ρ and rms molecular speed",
        level: "SL",
      },
      {
        name: "First Law of Thermodynamics",
        formula: "{{Q = ΔU + W}} with {{W = P ΔV}} (isobaric)",
        note: "IB convention: Q supplied TO gas, W done BY gas",
        level: "HL",
      },
      {
        name: "Adiabatic Monatomic Process",
        formula: "{{P V^(5/3) = \"const\"}} ({{Q = 0}}, {{ΔU = -W}})",
        note: "Steeper than an isotherm on a p–V graph",
        level: "HL",
      },
      {
        name: "Heat Engine & Carnot Efficiency",
        formula: "{{η = W_net / Q_H = 1 - Q_C / Q_H}}; {{η_Carnot = 1 - T_C / T_H}}",
        note: "Carnot efficiency is the maximum possible efficiency between T_H and T_C (in K)",
        level: "HL",
      },
      {
        name: "Entropy & Second Law of Thermodynamics",
        formula: "{{ΔS = ΔQ / T}}; {{S = k_B ln Ω}}; {{ΔS_total >= 0}}",
        note: "Macroscopic (reversible isothermal) and Boltzmann statistical definitions",
        level: "HL",
      },
    ],
  },
};
