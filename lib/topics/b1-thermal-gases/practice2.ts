import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — Core Thermal, Radiation, Gases & HL Thermodynamics
  // ===========================================================================
  {
    id: "b1-thermal-gases-p3",
    title: "Written Set 3",
    level: "SL",
    questions: [
      {
        id: "b1-thermal-gases-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "thermal-transfers-radiation",
        marks: 4,
        question:
          "Distinguish between **temperature**, **internal energy**, and **thermal energy (heat)**, and use a red-hot iron nail and a lukewarm swimming pool to illustrate how an object at a lower temperature can still store vastly more internal energy.",
        modelAnswer:
          "Absolute temperature measures the average random translational kinetic energy of the particles in a body ({{E_k = (3/2) k_B T}}), whereas internal energy {{U}} is the sum of the total random kinetic energy and total intermolecular potential energy of all particles combined. Thermal energy (heat) {{Q}} is not stored inside a single object; it is energy in transit flowing spontaneously from a hotter body to a colder body because of a temperature difference. Although the red-hot nail's atoms have a much higher average kinetic energy, the lukewarm swimming pool contains orders of magnitude more molecules, so summing kinetic and potential energies over all particles gives the pool a vastly larger total internal energy.",
        markScheme: [{"point":"Defines absolute temperature via average random translational kinetic energy of particles.","keywords":["average","translational","kinetic"]},{"point":"Defines internal energy as the sum of the total random kinetic energy and total intermolecular potential energy of all the particles.","keywords":["potential","intermolecular"]},{"point":"Defines thermal energy (heat) as energy transferred between bodies because of a temperature difference.","keywords":["temperature difference","difference in temperature","transferred","transit","spontaneously"]},{"point":"Applies the nail vs swimming pool comparison: far greater number of molecules in the pool outweighs lower average kinetic energy per particle.","keywords":["more molecules","more particles","more atoms","number of molecules","number of particles","magnitude","summing","outweighs"]}],
        commonError:
          "Treating 'heat' as a property stored inside a body, or claiming that a hotter body always has greater internal energy without accounting for total particle number and intermolecular potential energy.",
        hints: [
          "Separate an *average* property per particle (temperature) from a *sum* over all particles (internal energy).",
          "Remember that heat {{Q}} is energy transferred *between* bodies due to a temperature difference, not stored inside one body.",
        ],
        strategy: "Contrast microscopic average, total sum, and energy in transit",
      },
      {
        id: "b1-thermal-gases-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        marks: 4,
        question:
          "A perfectly insulated calorimeter contains {{0.40}} kg of liquid water at {{25.0}} °C ({{c_w = 4200}} J kg⁻¹ K⁻¹). A student drops {{0.10}} kg of crushed ice at {{0.0}} °C ({{L_f = 3.34 * 10^5}} J kg⁻¹) into the water. Showing every energy term explicitly, calculate the final equilibrium temperature {{T_f}} of the mixture.",
        modelAnswer:
          "First check that all the ice melts: melting {{0.10}} kg of ice requires {{Q_melt = m_i L_f = 0.10 * 3.34 * 10^5 = 33400}} J, whereas cooling {{0.40}} kg of water to {{0.0}} °C can release up to {{0.40 * 4200 * 25.0 = 42000}} J (> 33 400 J), confirming complete melting and {{T_f > 0}} °C.\n\nBy energy conservation, thermal energy gained by the ice (melting plus warming the melted water from {{0.0}} °C to {{T_f}}) equals thermal energy lost by the warm water:\n{{m_i L_f + m_i c_w (T_f - 0) = m_w c_w (25.0 - T_f)}}\n{{33400 + 0.10 * 4200 * T_f = 0.40 * 4200 * (25.0 - T_f)}}\n{{33400 + 420 T_f = 42000 - 1680 T_f}}\n{{2100 T_f = 8600}} → {{T_f = 8600 / 2100 = 4.10}} °C (or **4.1 °C** to 2 s.f.).",
        markScheme: [
          {
            point:
              "Computes latent energy required to melt all ice: {{m_i L_f = 33400}} J (and confirms this is less than 42 000 J available from the water).",
            keywords: ["33400", "42000", "complete"],
          },
          {
            point:
              "Includes the warming term {{m_i c_w (T_f - 0) = 420 T_f}} for the melted ice water.",
            keywords: ["420", "melted", "warming"],
          },
          {
            point:
              "Equates total heat gained by ice and meltwater to heat lost by warm water: {{33400 + 420 T_f = 1680 (25.0 - T_f)}}.",
            keywords: ["1680", "conservation", "lost"],
          },
          {
            point:
              "Solves cleanly to obtain {{T_f = 4.1}} °C (4.10 °C).",
            keywords: ["2100", "8600", "4.1"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid calorimetry equation or energy terms.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Computes latent heat 33 400 J or sets up heat lost = heat gained, but omits the meltwater warming term or fails to solve.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Includes all three energy terms accurately (latent fusion, meltwater warming, warm-water cooling) and solves cleanly for 4.1 °C.",
          },
        ],
        commonError:
          "Forgetting the {{m_i c_w (T_f - 0)}} warming term for the melted ice water after melting, which gives an inflated answer of 5.1 °C instead of 4.1 °C.",
        hints: [
          "Verify first that cooling the water to 0 °C releases more than {{m_i L_f = 33400}} J.",
          "Include BOTH terms on the ice side: melting at 0 °C ({{m_i L_f}}) AND warming the resulting {{0.10}} kg of water from 0 °C to {{T_f}}.",
        ],
        strategy: "Three-term conservation of energy in ice–water calorimetry",
      },
      {
        id: "b1-thermal-gases-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "thermal-transfers-radiation",
        marks: 4,
        question:
          "A hot spherical star behaves as an ideal black body with surface temperature {{T = 9600}} K and radius {{R = 1.6 * 10^9}} m. Using Wien's constant {{2.90 * 10^(-3)}} m K and {{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴, determine: (a) its peak emission wavelength {{λ_max}} in nanometres and the electromagnetic region in which this peak lies, and (b) its total luminosity {{L}} in watts.",
        modelAnswer:
          "(a) By Wien's displacement law, {{λ_max T = 2.90 * 10^(-3)}} m K:\n{{λ_max = (2.90 * 10^(-3)) / 9600 = 3.02 * 10^(-7)}} m = **302 nm**.\nBecause visible light spans roughly 400–700 nm, a peak at 302 nm lies in the **ultraviolet** region (though the star still radiates intensely across blue-white visible light).\n\n(b) The spherical surface area is {{A = 4 pi R^2 = 4 pi (1.6 * 10^9)^2 = 3.22 * 10^19}} m². Applying the Stefan–Boltzmann law {{L = σ A T^4}}:\n{{L = (5.67 * 10^(-8)) * (3.22 * 10^19) * (9600)^4 = (5.67 * 10^(-8)) * (3.22 * 10^19) * (8.49 * 10^15) = 1.55 * 10^28}} W (or **1.5 × 10²⁸ W** to 2 s.f.).",
        markScheme: [
          {
            point:
              "Applies Wien's law correctly to find {{λ_max = 3.02 * 10^(-7)}} m = 302 nm.",
            keywords: ["302", "3.02", "displacement"],
          },
          {
            point:
              "Correctly identifies 302 nm as lying in the ultraviolet band (shorter than ~400 nm visible violet).",
            keywords: ["ultraviolet", "400", "visible"],
          },
          {
            point:
              "Computes spherical surface area {{A = 4 pi R^2 = 3.22 * 10^19}} m² and substitutes into {{L = σ A T^4}}.",
            keywords: ["3.22", "4 pi", "boltzmann"],
          },
          {
            point:
              "Evaluates {{T^4 = 8.49 * 10^15}} K⁴ to obtain luminosity {{L = 1.55 * 10^28}} W (1.5 × 10²⁸ W).",
            keywords: ["1.55", "8.49", "10^28"],
          },
        ],
        commonError:
          "Using cross-sectional disc area {{pi R^2}} instead of spherical area {{4 pi R^2}} (underestimating luminosity by a factor of 4), or misclassifying 302 nm as visible light instead of ultraviolet.",
        hints: [
          "For part (a), divide {{2.90 * 10^(-3)}} by {{9600}} and multiply by {{10^9}} to convert metres to nanometres.",
          "For part (b), use full spherical area {{A = 4 pi R^2}} inside {{L = σ A T^4}} and raise {{9600}} to the fourth power carefully.",
        ],
        strategy: "Wien's law and spherical Stefan–Boltzmann luminosity",
      },
      {
        id: "b1-thermal-gases-p3-q04",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "greenhouse-effect",
        marks: 4,
        question:
          "Define **albedo** ({{α}}) and **emissivity** ({{e}}), and explain why the expression for a planet's global average absorbed solar intensity {{I_abs = ((1 - α) S) / 4}} includes both the factor {{(1 - α)}} and the geometric factor {{1/4}}.",
        modelAnswer:
          "Albedo {{α}} is the dimensionless ratio of incident radiation power scattered or reflected by a surface to the total incident radiation power: {{α = P_scattered / P_incident}}. Emissivity {{e}} is the dimensionless ratio of thermal power radiated per unit area by a real surface to that radiated by an ideal black body at the same Kelvin temperature: {{e = I_emitted / (σ T^4)}}.\n\nSince {{α}} is the reflected fraction, the remaining fraction {{(1 - α)}} is the portion absorbed by the planet. Finally, parallel solar rays are intercepted across the planet's circular cross-sectional disc of area {{pi R^2}}, whereas that absorbed power is distributed and radiated over the full spherical surface area {{4 pi R^2}}, giving the ratio {{pi R^2 / (4 pi R^2) = 1/4}}.",
        markScheme: [{"point":"Defines albedo accurately as {{α = P_scattered / P_incident}} (ratio of reflected/scattered power to incident power).","keywords":["scattered","reflected","incident"]},{"point":"Defines emissivity accurately as {{e = I_emitted / (σ T^4)}} (ratio of power per unit area emitted to that of an ideal black body at the same temperature).","keywords":["black body","unit area","emitted"]},{"point":"Explains {{(1 - α)}} as the fraction absorbed, because {{α}} is the fraction reflected.","keywords":["fraction absorbed","absorbed fraction","not reflected","remaining","portion absorbed"]},{"point":"Explains {{1/4}} as the ratio of the intercepting circular disc area {{pi R^2}} to the full spherical area {{4 pi R^2}}.","keywords":["circular","disc","4 pi"]}],
        commonError:
          "Confusing albedo with the absorbed fraction (writing {{α S / 4}}), or claiming the factor {{1/4}} comes from cloud cover or day/night rotation alone rather than the ratio {{pi R^2 / (4 pi R^2)}}.",
        hints: [
          "State both defining ratios clearly — remember albedo concerns *reflection* while emissivity concerns *thermal emission*.",
          "Compare the area of the circular shadow Earth casts in sunlight with Earth's full spherical surface area.",
        ],
        strategy: "Exact IB definitions plus planetary geometry",
      },
      {
        id: "b1-thermal-gases-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        marks: 4,
        question:
          "An airless rocky exoplanet orbits a Sun-like star at distance {{0.80}} AU (the solar constant at {{1.0}} AU is {{1360}} W m⁻²). The planet has global albedo {{α = 0.25}} and uniform thermal emissivity {{e = 0.90}}. Using {{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴, calculate: (a) the stellar intensity {{S}} at the planet's orbit, (b) its global average absorbed intensity {{I_abs}}, and (c) its radiative equilibrium surface temperature {{T}} in kelvin.",
        modelAnswer:
          "(a) By the inverse-square law {{S ∝ 1 / d^2}}, at {{0.80}} AU:\n{{S = 1360 / (0.80)^2 = 1360 / 0.64 = 2125}} W m⁻².\n\n(b) Global average absorbed stellar intensity across the sphere is:\n{{I_abs = ((1 - α) S) / 4 = ((1 - 0.25) * 2125) / 4 = (0.75 * 2125) / 4 = 398.4}} W m⁻² (≈ **398 W m⁻²**).\n\n(c) In radiative equilibrium, emitted thermal intensity equals absorbed stellar intensity: {{e σ T^4 = I_abs}}:\n{{T^4 = I_abs / (e σ) = 398.44 / (0.90 * 5.67 * 10^(-8)) = 398.44 / (5.103 * 10^(-8)) = 7.808 * 10^9}} K⁴.\nTaking the fourth root gives {{T = (7.808 * 10^9)^(1/4) = 297.3}} K ≈ **297 K**.",
        markScheme: [
          {
            point:
              "Applies inverse-square scaling to obtain orbital stellar intensity {{S = 1360 / 0.64 = 2125}} W m⁻².",
            keywords: ["0.64", "2125", "inverse-square"],
          },
          {
            point:
              "Computes average absorbed intensity {{I_abs = (0.75 * 2125) / 4 = 398}} W m⁻² (398.4 W m⁻²).",
            keywords: ["0.75", "398", "sphere"],
          },
          {
            point:
              "Sets up grey-body radiative equilibrium {{e σ T^4 = I_abs}} with {{e = 0.90}} to obtain {{T^4 = 7.81 * 10^9}} K⁴.",
            keywords: ["5.103", "7.808", "grey-body"],
          },
          {
            point:
              "Takes the fourth root accurately to obtain {{T = 297}} K.",
            keywords: ["fourth root", "297", "297.3"],
          },
        ],
        commonError:
          "Forgetting to include emissivity {{e = 0.90}} in the denominator (giving 290 K instead of 297 K), or dividing 1360 by 0.80 instead of {{0.80^2 = 0.64}}.",
        hints: [
          "At {{0.80}} AU (closer than 1 AU), stellar intensity {{S}} must be GREATER than 1360 W m⁻² by {{1 / 0.80^2}}.",
          "Remember to include emissivity {{e = 0.90}} in {{e σ T^4 = ((1 - α) S) / 4}} before taking the fourth root.",
        ],
        strategy: "Three-stage planetary radiative balance with non-unit emissivity",
      },
      {
        id: "b1-thermal-gases-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gas-laws-kmt",
        marks: 3,
        question:
          "A sealed cylinder with a smooth, freely movable piston traps a fixed mass of ideal gas at constant atmospheric pressure. The gas is heated slowly from {{300}} K to {{450}} K and its volume expands by 50%. Use the kinetic model of an ideal gas to explain microscopically why the volume must increase to maintain constant pressure.",
        modelAnswer:
          "Increasing the Kelvin temperature raises the average random translational kinetic energy ({{E_k = (3/2) k_B T}}) and therefore the average speed of the gas molecules. Because molecules move faster, each elastic collision with the piston or cylinder walls transfers a greater change in momentum ({{Δp}}). By Newton's second law ({{F = Δp / Δt}}), maintaining the exact same average normal force per unit wall area (constant pressure) requires reducing the frequency of wall collisions; the gas therefore expands to a larger volume so molecules have farther to travel between wall impacts (lower number density).",
        markScheme: [
          {
            point:
              "Links higher Kelvin temperature to higher average molecular kinetic energy and greater average molecular speed.",
            keywords: ["translational", "average speed", "faster"],
          },
          {
            point:
              "Explains that faster molecules deliver a larger momentum change {{Δp}} per elastic wall collision.",
            keywords: ["momentum", "elastic", "greater"],
          },
          {
            point:
              "Concludes via Newton's second law that keeping pressure (force per unit area) unchanged requires lowering wall collision frequency by increasing volume / travel distance.",
            keywords: ["frequency", "farther", "density"],
          },
        ],
        commonError:
          "Writing only the macroscopic Charles's law formula ({{V ∝ T}}) instead of giving a microscopic kinetic-theory explanation, or wrongly stating that collision frequency stays the same when volume expands.",
        hints: [
          "State what happens to average molecular speed and momentum change per wall hit when {{T}} rises.",
          "If every impact is harder, how must the *rate* of impacts change to keep force per unit area unchanged?",
        ],
        strategy: "Microscopic kinetic explanation of isobaric expansion (Charles's law)",
      },
      {
        id: "b1-thermal-gases-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        marks: 4,
        question:
          "A rigid cylinder of volume {{0.030}} m³ contains {{2.5}} mol of ideal monatomic helium gas (molar mass {{M = 4.0 * 10^(-3)}} kg mol⁻¹) at temperature {{320}} K. Given {{R = 8.31}} J K⁻¹ mol⁻¹, calculate: (a) the gas pressure {{P}}, (b) the total internal energy {{U}} of the helium, and (c) the root-mean-square speed {{v_rms}} of the helium atoms.",
        modelAnswer:
          "(a) Using the ideal gas equation {{P V = n R T}}:\n{{P = (n R T) / V = (2.5 * 8.31 * 320) / 0.030 = 6648 / 0.030 = 2.22 * 10^5}} Pa (222 kPa).\n\n(b) For an ideal monatomic gas, intermolecular potential energy is zero so total internal energy is purely translational kinetic energy:\n{{U = (3/2) n R T = 1.5 * 6648 = 9972}} J ≈ **9.97 kJ** (10 kJ to 2 s.f.).\n\n(c) Using {{v_rms = sqrt((3 R T) / M)}} with molar mass in SI units ({{M = 4.0 * 10^(-3)}} kg mol⁻¹):\n{{v_rms = sqrt((3 * 8.31 * 320) / (4.0 * 10^(-3))) = sqrt(7977.6 / 0.0040) = sqrt(1.994 * 10^6) = 1412}} m s⁻¹ ≈ **1410 m s⁻¹** (1.41 × 10³ m s⁻¹).",
        markScheme: [
          {
            point:
              "Applies {{P = n R T / V}} accurately to obtain {{P = 2.22 * 10^5}} Pa (221.6 kPa).",
            keywords: ["6648", "2.22", "222"],
          },
          {
            point:
              "Computes monatomic total internal energy {{U = (3/2) n R T = 9972}} J (9.97 kJ).",
            keywords: ["9972", "9.97", "translational"],
          },
          {
            point:
              "Uses {{v_rms = sqrt((3 R T) / M)}} with molar mass converted properly to {{4.0 * 10^(-3)}} kg mol⁻¹.",
            keywords: ["7977", "0.0040", "1.994"],
          },
          {
            point:
              "Evaluates the square root correctly to get {{v_rms = 1410}} m s⁻¹ (1412 m s⁻¹).",
            keywords: ["1412", "1410", "1.41"],
          },
        ],
        commonError:
          "Leaving molar mass in grams per mole ({{M = 4.0}}) instead of kilograms per mole ({{4.0 * 10^(-3)}}) inside {{sqrt(3 R T / M)}}, which underestimates {{v_rms}} by a factor of {{sqrt(1000) ≈ 31.6}}.",
        hints: [
          "Compute the product {{n R T = 2.5 * 8.31 * 320 = 6648}} J once — you can reuse it directly in both parts (a) and (b)!",
          "For part (c), double-check that {{M}} is in **kg mol⁻¹** inside {{v_rms = sqrt((3 R T) / M)}}.",
        ],
        strategy: "Coupled macroscopic PV = nRT, internal energy, and microscopic vrms",
      },
      {
        id: "b1-thermal-gases-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        marks: 4,
        question:
          "Exactly {{4.0}} mol of an ideal monatomic gas begins at state A ({{T_A = 250}} K). First it undergoes isovolumetric heating to state B ({{T_B = 300}} K); next it expands isobarically from state B to state C ({{T_C = 400}} K). Using {{R = 8.31}} J K⁻¹ mol⁻¹ and the IB First Law ({{Q = ΔU + W}}), calculate {{W}}, {{ΔU}}, and {{Q}} for (a) leg A→B and (b) leg B→C.",
        modelAnswer:
          "(a) Leg A→B (isovolumetric heating, {{ΔT = 300 - 250 = +50}} K):\nSince volume is constant, {{W_AB = 0}} J.\nInternal energy change: {{ΔU_AB = (3/2) n R ΔT = 1.5 * 4.0 * 8.31 * 50 = +2493}} J.\nBy the First Law {{Q = ΔU + W}}: {{Q_AB = +2493 + 0 = +2493}} J.\n\n(b) Leg B→C (isobaric expansion, {{ΔT = 400 - 300 = +100}} K):\nIsobaric work done by the gas: {{W_BC = P ΔV = n R ΔT = 4.0 * 8.31 * 100 = +3324}} J.\nInternal energy change: {{ΔU_BC = (3/2) n R ΔT = 1.5 * 4.0 * 8.31 * 100 = +4986}} J.\nBy the First Law: {{Q_BC = ΔU_BC + W_BC = 4986 + 3324 = +8310}} J (equivalently {{(5/2) n R ΔT}}).",
        markScheme: [
          {
            point:
              "Leg A→B: states {{W_AB = 0}} J because volume is unchanged.",
            keywords: ["w_ab = 0", "constant", "0 j"],
          },
          {
            point:
              "Leg A→B: calculates {{ΔU_AB = Q_AB = +2493}} J using {{(3/2) n R ΔT}} with {{ΔT = 50}} K.",
            keywords: ["2493", "50", "1.5"],
          },
          {
            point:
              "Leg B→C: calculates isobaric work {{W_BC = n R ΔT = +3324}} J and {{ΔU_BC = +4986}} J.",
            keywords: ["3324", "4986", "p δv"],
          },
          {
            point:
              "Leg B→C: sums {{ΔU_BC + W_BC}} via the First Law to obtain {{Q_BC = +8310}} J.",
            keywords: ["8310", "5/2", "equivalently"],
          },
        ],
        commonError:
          "Using {{Q = (3/2) n R ΔT}} for the isobaric leg B→C as well (forgetting the expansion work {{W = n R ΔT}}), or failing to use the temperature change {{ΔT}} of each leg separately.",
        hints: [
          "On leg A→B, constant volume forces {{W = 0}}; on leg B→C, constant pressure gives {{W = P ΔV = n R ΔT}}.",
          "Use {{ΔU = (3/2) n R ΔT}} on both legs, then apply {{Q = ΔU + W}}.",
        ],
        strategy: "Step-by-step First Law accounting across sequential legs",
      },
      {
        id: "b1-thermal-gases-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "thermodynamics-hl",
        marks: 3,
        question:
          "When a hand bicycle pump is pushed down rapidly to inflate a tyre, the air inside the barrel becomes markedly hotter even though the surrounding room air is cool. Explain this temperature rise using BOTH the IB First Law of Thermodynamics ({{Q = ΔU + W}}) and the microscopic kinetic model of gases.",
        modelAnswer:
          "Because the compression occurs rapidly, negligible thermal energy has time to conduct out through the barrel walls, so the process is approximately adiabatic ({{Q ≈ 0}}). Pushing the piston inward performs mechanical work ON the gas, meaning work done BY the gas is negative ({{W < 0}}); substituting into {{Q = ΔU + W}} yields {{ΔU = -W > 0}}, so the gas's internal energy and Kelvin temperature rise sharply. Microscopically, gas molecules bouncing elastically off the inward-moving piston rebound at higher speeds than before impact, directly increasing their average random translational kinetic energy and therefore gas temperature.",
        markScheme: [
          {
            point:
              "Identifies rapid compression as approximately adiabatic ({{Q ≈ 0}}) because little time exists for heat transfer to the surroundings.",
            keywords: ["adiabatic", "negligible", "q ≈ 0"],
          },
          {
            point:
              "Applies IB First Law correctly: work is done ON the gas ({{W < 0}}), yielding {{ΔU = -W > 0}} (internal energy increases).",
            keywords: ["w < 0", "-w", "inward"],
          },
          {
            point:
              "Provides microscopic explanation: molecules colliding with the advancing piston rebound at higher speeds, raising average kinetic energy and temperature.",
            keywords: ["rebound", "higher speeds", "translational"],
          },
        ],
        commonError:
          "Claiming that because {{Q = 0}} no temperature change can occur, or assigning {{W > 0}} for compression and wrongly concluding that internal energy drops.",
        hints: [
          "Why does 'rapid' compression imply {{Q ≈ 0}}?",
          "Apply {{Q = ΔU + W}} with {{W < 0}} (compression), then picture what happens to a ball bouncing off an approaching bat (the moving piston)!",
        ],
        strategy: "Connect macroscopic adiabatic First Law to microscopic piston collisions",
      },
      {
        id: "b1-thermal-gases-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "thermodynamics-hl",
        marks: 5,
        question:
          "A geothermal power plant operates between underground hot steam at {{227}} °C ({{500}} K) and river cooling water at {{27}} °C ({{300}} K). Each second, the plant absorbs {{400}} MJ of thermal energy from the steam and delivers {{100}} MJ of useful electrical energy. (a) Calculate both the Carnot efficiency and the plant's actual efficiency. (b) Determine the rate of waste heat rejection and the net rate of entropy change ({{ΔS_total / Δt}}) of the two thermal reservoirs. (c) Evaluate why the actual efficiency falls short of the Carnot bound.",
        modelAnswer:
          "(a) Using Kelvin temperatures, the ideal Carnot efficiency is {{η_Carnot = 1 - T_C / T_H = 1 - 300 / 500 = 0.40 = 40%}}. The plant's actual thermal efficiency is {{η_actual = W_net / Q_H = 100 / 400 = 0.25 = 25%}}.\n\n(b) By energy conservation over each second, waste thermal power rejected to the river is {{P_C = 400 - 100 = 300}} MW ({{300}} MJ s⁻¹). Over each second, the hot reservoir's entropy decreases by {{ΔS_H / Δt = -400 / 500 = -0.80}} MJ K⁻¹ s⁻¹, while the cold river's entropy increases by {{ΔS_C / Δt = +300 / 300 = +1.00}} MJ K⁻¹ s⁻¹. The net rate of entropy production is {{ΔS_total / Δt = -0.80 + 1.00 = +0.20}} MJ K⁻¹ s⁻¹ ({{+2.0 * 10^5}} J K⁻¹ s⁻¹ > 0).\n\n(c) The Carnot efficiency assumes a completely reversible cycle with zero entropy generation ({{ΔS_total = 0}}). Real power plants suffer irreversible losses — including mechanical friction in turbines, fluid turbulence, and heat conduction across finite temperature gradients — all of which generate positive net entropy ({{ΔS_total > 0}}), forcing more waste heat into the river and keeping efficiency strictly below 40%.",
        markScheme: [
          {
            point:
              "Calculates Carnot efficiency {{η_Carnot = 1 - 300 / 500 = 40%}} using Kelvin temperatures.",
            keywords: ["40%", "0.40", "300 / 500"],
          },
          {
            point:
              "Calculates actual efficiency {{η_actual = 100 / 400 = 25%}} and waste heat rejection rate {{300}} MW (300 MJ s⁻¹).",
            keywords: ["25%", "300", "mw"],
          },
          {
            point:
              "Computes signed reservoir entropy rates: {{-0.80}} MJ K⁻¹ s⁻¹ for hot steam and {{+1.00}} MJ K⁻¹ s⁻¹ for the cold river.",
            keywords: ["-0.80", "+1.00", "decreases"],
          },
          {
            point:
              "Sums reservoir rates to obtain positive net entropy production {{+0.20}} MJ K⁻¹ s⁻¹ ({{+2.0 * 10^5}} J K⁻¹ s⁻¹).",
            keywords: ["+0.20", "2.0", "production"],
          },
          {
            point:
              "Evaluates real-world irreversibilities (friction, turbulence, finite-temperature-difference heat flow) generating {{ΔS_total > 0}} and reducing efficiency below Carnot.",
            keywords: ["friction", "irreversible", "gradients"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid efficiency or entropy calculation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Calculates Carnot and/or actual efficiency accurately, with incomplete waste-heat or entropy analysis.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Completes efficiency, waste heat, and net entropy production rate accurately, with a brief explanation of irreversibility.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor:
              "All calculations exact (40%, 25%, 300 MW, +0.20 MJ K⁻¹ s⁻¹) AND links physical irreversibilities directly to positive entropy generation below the Carnot bound.",
          },
        ],
        commonError:
          "Substituting Celsius temperatures (27 / 227 → 88% Carnot efficiency!) or forgetting the negative sign on {{ΔS_H = -Q_H / T_H}} when summing net entropy production.",
        hints: [
          "Always use Kelvin (500 K and 300 K) in both Carnot efficiency and entropy rates.",
          "Compute {{ΔS_H / Δt = -P_H / T_H}} and {{ΔS_C / Δt = +P_C / T_C}} separately before adding.",
          "Connect why {{ΔS_total > 0}} directly to real irreversible losses inside the turbine and heat exchangers.",
        ],
        strategy: "Integrated Carnot bound, waste power, and entropy-production audit",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — Advanced Problem Solving, Derivations & HL Cycles
  // ===========================================================================
  {
    id: "b1-thermal-gases-p4",
    title: "Written Set 4",
    level: "HL",
    questions: [
      {
        id: "b1-thermal-gases-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "thermal-transfers-radiation",
        marks: 3,
        question:
          "Explain why a double-glazed window containing a narrow trapped layer of air between two glass panes reduces steady-state heat loss from a heated room far more effectively than a single pane of solid glass with the same total glass thickness.",
        modelAnswer:
          "Air has a much smaller thermal conductivity {{k}} than solid glass because gas molecules are widely spaced, with no rigid lattice to pass vibrations on rapidly. In steady-state conduction ({{ΔQ / Δt = k A ΔT / Δx}}), inserting a low-{{k}} air gap sharply cuts the rate of heat flow across the temperature difference. Furthermore, making the trapped air gap narrow suppresses bulk convection currents (preventing rising warm air and sinking cool air circulation), so energy transfer across the gap is restricted to slow conduction and radiation, greatly reducing total thermal loss.",
        markScheme: [
          {
            point:
              "States that air has a much lower thermal conductivity {{k}} than glass (widely spaced molecules, no lattice to carry vibrations).",
            keywords: ["conductivity", "widely", "smaller"],
          },
          {
            point:
              "Applies steady-state conduction {{ΔQ / Δt = k A ΔT / Δx}} to link low {{k}} to reduced conductive heat loss.",
            keywords: ["δq / δt", "conductive", "sharply"],
          },
          {
            point:
              "Explains that the narrow gap suppresses bulk convection currents within the trapped air.",
            keywords: ["convection", "suppresses", "circulation"],
          },
        ],
        commonError:
          "Stating only that 'air is an insulator' without citing its much lower thermal conductivity {{k}} AND explaining why the gap must be kept narrow to suppress convection.",
        hints: [
          "Compare the thermal conductivity {{k}} of trapped air with that of solid glass.",
          "Why would making the air gap too wide actually *hurt* insulation performance?",
        ],
        strategy: "Address both conduction (low k) and convection suppression",
      },
      {
        id: "b1-thermal-gases-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "thermal-transfers-radiation",
        marks: 4,
        question:
          "Two flat metal plates of identical cross-sectional area {{A = 0.10}} m² are bonded face-to-face to form a composite wall with insulated edges. Plate 1 has thickness {{0.020}} m and thermal conductivity {{k_1 = 200}} W m⁻¹ K⁻¹ (outer face held at {{120}} °C). Plate 2 has thickness {{0.030}} m and thermal conductivity {{k_2 = 100}} W m⁻¹ K⁻¹ (outer face held at {{20}} °C). In steady state, calculate: (a) the temperature {{T_j}} at the interface between the two plates, and (b) the steady-state rate of thermal energy conduction through the wall.",
        modelAnswer:
          "(a) In steady state with no energy accumulating at the interface, the rate of heat conduction through Plate 1 equals the rate through Plate 2:\n{{k_1 A (120 - T_j) / d_1 = k_2 A (T_j - 20) / d_2}}.\nCancelling area {{A}} and substituting conductances:\n{{(200 / 0.020)(120 - T_j) = (100 / 0.030)(T_j - 20)}}\n{{10000 (120 - T_j) = (10000 / 3)(T_j - 20)}}.\nMultiplying both sides by {{3 / 10000}} gives {{3 (120 - T_j) = T_j - 20}} → {{360 - 3 T_j = T_j - 20}} → {{4 T_j = 380}} → {{T_j = 95}} °C.\n\n(b) Substituting {{T_j = 95}} °C into Plate 1 gives:\n{{ΔQ / Δt = (200 * 0.10 * (120 - 95)) / 0.020 = (20 * 25) / 0.020 = 25000}} W = **25 kW**.\n(Checking Plate 2: {{100 * 0.10 * (95 - 20) / 0.030 = 750 / 0.030 = 25000}} W, confirming consistency.)",
        markScheme: [
          {
            point:
              "Recognises equal steady-state heat transfer rates in series: {{k_1 A (120 - T_j) / d_1 = k_2 A (T_j - 20) / d_2}}.",
            keywords: ["accumulating", "cancelling", "10000"],
          },
          {
            point:
              "Simplifies the conductance ratio cleanly ({{3 : 1}}) to form {{3 (120 - T_j) = T_j - 20}}.",
            keywords: ["360", "380", "conductances"],
          },
          {
            point:
              "Solves accurately for interface temperature {{T_j = 95}} °C.",
            keywords: ["95"],
          },
          {
            point:
              "Substitutes {{T_j}} back into {{k A ΔT / Δx}} to obtain {{25000}} W (25 kW).",
            keywords: ["25000", "25 kw", "750"],
          },
        ],
        commonError:
          "Averaging the two outer temperatures to guess {{T_j = 70}} °C, or ignoring the unequal thicknesses ({{0.020}} m vs {{0.030}} m) when setting up the ratio.",
        hints: [
          "In steady state, every joule per second crossing Plate 1 must also cross Plate 2.",
          "Compute {{k_1 / d_1 = 10000}} and {{k_2 / d_2 = 10000 / 3}} — notice their exact 3 : 1 ratio!",
        ],
        strategy: "Series thermal conduction with unequal k and thickness",
      },
      {
        id: "b1-thermal-gases-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "thermal-transfers-radiation",
        marks: 4,
        question:
          "Two spherical blackbody stars, Alpha and Beta, produce the exact same apparent brightness when observed from Earth ({{b_A = b_B}}). Star Alpha lies twice as far from Earth as Star Beta ({{d_A = 2 d_B}}), and Star Alpha's peak emission wavelength is half that of Star Beta ({{λ_A = λ_B / 2}}). Deduce the exact numerical ratios: (a) {{L_A / L_B}}, (b) {{T_A / T_B}}, and (c) {{R_A / R_B}}.",
        modelAnswer:
          "(a) Apparent brightness obeys {{b = L / (4 pi d^2)}}. Since {{b_A = b_B}}, {{L_A / d_A^2 = L_B / d_B^2}}, giving:\n{{L_A / L_B = (d_A / d_B)^2 = 2^2 = 4}}.\n\n(b) By Wien's displacement law ({{λ_max T = 2.90 * 10^(-3)}} m K), Kelvin surface temperature is inversely proportional to peak wavelength:\n{{T_A / T_B = λ_B / λ_A = 2}}.\n\n(c) From the Stefan–Boltzmann law for spheres, {{L = 4 pi R^2 σ T^4}}, so {{R^2 ∝ L / T^4}}:\n{{(R_A / R_B)^2 = (L_A / L_B) / (T_A / T_B)^4 = 4 / 2^4 = 4 / 16 = 1 / 4}}.\nTaking the positive square root yields {{R_A / R_B = 1 / 2 = 0.50}} (Star Alpha has half the radius of Star Beta).",
        markScheme: [
          {
            point:
              "Applies {{b = L / (4 pi d^2)}} with {{b_A = b_B}} to deduce {{L_A / L_B = (d_A / d_B)^2 = 4}}.",
            keywords: ["4 pi d^2", "2^2 = 4", "obeys"],
          },
          {
            point:
              "Applies Wien's displacement law ({{λ_max ∝ 1 / T}}) to deduce {{T_A / T_B = 2}}.",
            keywords: ["wien", "inversely", "t_a / t_b"],
          },
          {
            point:
              "Combines results in Stefan–Boltzmann {{L = 4 pi R^2 σ T^4}} to obtain {{(R_A / R_B)^2 = 4 / 16 = 1/4}}.",
            keywords: ["boltzmann", "16", "1 / 4"],
          },
          {
            point:
              "Takes the square root to conclude {{R_A / R_B = 0.50}} (1/2).",
            keywords: ["square root", "0.50", "1 / 2"],
          },
        ],
        commonError:
          "Stopping at {{(R_A / R_B)^2 = 0.25}} without taking the square root, or multiplying {{L_A / L_B}} by {{T^4}} instead of dividing when isolating {{R^2}}.",
        hints: [
          "Work step by step: distance ratio gives luminosity ratio via {{b ∝ L / d^2}}; peak wavelength gives temperature ratio via Wien's law.",
          "Rearrange {{L = 4 pi R^2 σ T^4}} for {{R^2}} before substituting your ratios from parts (a) and (b).",
        ],
        strategy: "Three-law astrophysical ratio chain (brightness, Wien, Stefan–Boltzmann)",
      },
      {
        id: "b1-thermal-gases-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "greenhouse-effect",
        marks: 4,
        question:
          "A student claims: 'Because the atmosphere (~255 K) is colder than Earth's surface (~288 K), downward infrared radiation from greenhouse gases violates the Second Law of Thermodynamics; moreover, if CO₂ doubles instantaneously, Earth's surface temperature will immediately jump to its new equilibrium value.' Evaluate both parts of this claim.",
        modelAnswer:
          "Both parts of the student's claim are incorrect.\n\nFirst, the Second Law (Clausius form) prohibits spontaneous **net** thermal energy transfer from cold to hot, not the two-way exchange of individual photons. Every warm body radiates isotropically; atmospheric back-radiation (roughly 152 W m⁻²) reduces the surface's net radiative cooling rate, forcing the surface to warm until its upward emission (~390 W m⁻²) balances both absorbed sunlight (~238 W m⁻²) and downward IR while **net** energy still flows strictly upward from the 288 K surface to the 255 K atmosphere and space.\n\nSecond, instantaneously doubling CO₂ immediately increases atmospheric IR opacity and temporarily drops outgoing top-of-atmosphere IR below incoming absorbed sunlight, creating a positive radiative imbalance. However, Earth's surface temperature cannot jump instantaneously because the oceans and surface have a massive total heat capacity ({{m c}}), so temperature rises gradually over decades as excess energy is absorbed until outgoing IR climbs back to restore equilibrium.",
        markScheme: [
          {
            point:
              "Corrects the Second Law misconception: only spontaneous *net* heat flow from cold to hot is forbidden, whereas photons travel in both directions.",
            keywords: ["net", "clausius", "photons"],
          },
          {
            point:
              "Explains quantitatively or qualitatively that downward back-radiation slows net cooling while net heat flow remains upward from warmer surface to colder atmosphere/space.",
            keywords: ["152", "390", "upward"],
          },
          {
            point:
              "Identifies that elevated CO₂ creates a temporary positive top-of-atmosphere radiative imbalance (outgoing IR < absorbed solar).",
            keywords: ["opacity", "imbalance", "temporarily"],
          },
          {
            point:
              "Explains that warming occurs gradually rather than instantaneously because Earth's oceans and surface possess huge heat capacity before equilibrium is restored.",
            keywords: ["oceans", "gradually", "heat capacity"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Agrees with the false claims or gives no relevant physics.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Refutes one part of the claim cleanly, or gives a vague critique without radiative balance or heat capacity.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Rigorously refutes both misconceptions using net heat flow vs photon exchange, radiative imbalance, and oceanic heat capacity.",
          },
        ],
        commonError:
          "Arguing that the atmosphere warms the surface by conduction or convection, or failing to explain *why* equilibration takes time (large oceanic heat capacity {{m c}}).",
        hints: [
          "For the first claim, contrast the direction of *individual* photons with the direction of *net* thermal transfer.",
          "For the second claim, ask what physical property of Earth's oceans prevents temperature from jumping instantaneously when a net power imbalance appears.",
        ],
        strategy: "Critique misconceptions via Second Law net flux and thermal inertia",
      },
      {
        id: "b1-thermal-gases-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "greenhouse-effect",
        marks: 4,
        question:
          "Earth receives solar constant {{S = 1360}} W m⁻² with mean albedo {{α = 0.30}}. Consider an idealised single-layer blackbody atmosphere model in which the atmosphere is completely transparent to incoming sunlight, absorbs 100% of upward surface infrared radiation, and radiates {{σ T_a^4}} equally upward to space and downward to the blackbody surface ({{e_s = 1}}). (a) Show that surface radiative equilibrium gives {{σ T_s^4 = 2 I_abs}}, where {{I_abs = ((1 - α) S) / 4}}. (b) Calculate {{T_s}} in kelvin ({{σ = 5.67 * 10^(-8)}} W m⁻² K⁻⁴) and suggest why this idealised model slightly overpredicts Earth's actual mean temperature of {{288}} K.",
        modelAnswer:
          "(a) Global average absorbed solar intensity is {{I_abs = ((1 - 0.30) * 1360) / 4 = 238}} W m⁻². At the top of the atmosphere, outgoing infrared radiation emitted upward by the atmosphere must balance absorbed sunlight: {{σ T_a^4 = I_abs}}.\nAt Earth's surface, upward emitted infrared radiation must balance absorbed sunlight PLUS downward atmospheric infrared radiation:\n{{σ T_s^4 = I_abs + σ T_a^4 = I_abs + I_abs = 2 I_abs}}.\n\n(b) Substituting {{2 I_abs = 2 * 238 = 476}} W m⁻²:\n{{T_s^4 = 476 / (5.67 * 10^(-8)) = 8.395 * 10^9}} K⁴ → {{T_s = (8.395 * 10^9)^(1/4) = 302.7}} K ≈ **303 K**.\nThis value exceeds Earth's actual 288 K because Earth's real atmosphere is NOT 100% opaque to infrared (its effective IR emissivity {{e_a < 1}}, allowing some surface IR to escape directly to space through atmospheric windows), and non-radiative mechanisms (convection and latent heat of evaporation) also carry thermal energy upward from the surface.",
        markScheme: [
          {
            point:
              "Computes {{I_abs = 238}} W m⁻² and writes top-of-atmosphere equilibrium {{σ T_a^4 = I_abs}}.",
            keywords: ["238", "top of the atmosphere", "t_a^4 = i_abs"],
          },
          {
            point:
              "Writes surface energy balance {{σ T_s^4 = I_abs + σ T_a^4}} and substitutes to prove {{σ T_s^4 = 2 I_abs}} (476 W m⁻²).",
            keywords: ["476", "i_abs + i_abs", "2 * 238"],
          },
          {
            point:
              "Evaluates {{(476 / (5.67 * 10^(-8)))^(1/4)}} accurately to obtain {{T_s = 303}} K (302.7 K).",
            keywords: ["8.395", "302.7", "303"],
          },
          {
            point:
              "Gives a valid physical reason for overprediction: real atmospheric IR emissivity {{e_a < 1}} (partial transparency / atmospheric windows) and/or upward convection and latent heat transport.",
            keywords: ["windows", "convection", "e_a < 1"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid radiative balance equations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Finds {{I_abs = 238}} W m⁻² or states {{476}} W m⁻² without complete derivation or final kelvin value.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Derives {{σ T_s^4 = 2 I_abs}}, calculates 303 K cleanly, and clearly evaluates why the idealised model exceeds 288 K.",
          },
        ],
        commonError:
          "Forgetting to include the solar term {{I_abs}} in the surface balance equation (which gives {{T_s = T_a = 255}} K), or taking the square root instead of the fourth root.",
        hints: [
          "Write separate energy-balance equations at TWO boundaries: top of atmosphere AND Earth's surface.",
          "Remember that real greenhouse gases only absorb in discrete IR wavelength bands, leaving partial 'windows' to space.",
        ],
        strategy: "Two-boundary single-layer greenhouse derivation and model evaluation",
      },
      {
        id: "b1-thermal-gases-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "gas-laws-kmt",
        marks: 4,
        question:
          "Starting from Newton's second law applied to a single ideal-gas molecule of mass {{m}} moving elastically along the {{x}}-axis inside a cubic container of side length {{L}}, derive the kinetic-theory pressure equation {{P = (1/3) ρ v_rms^2}} for {{N}} molecules moving randomly in three dimensions.",
        modelAnswer:
          "1. When one molecule with {{x}}-velocity {{v_x}} strikes a face perpendicular to the {{x}}-axis elastically, its velocity reverses to {{-v_x}}, giving momentum change magnitude {{Δp = 2m v_x}}.\n2. The molecule travels a round-trip distance {{2L}} before striking the same face again, so the time interval between consecutive impacts is {{Δt = 2L / v_x}}.\n3. By Newton's second law, the average force exerted by this single molecule on the wall is {{F_1 = Δp / Δt = (2m v_x) / (2L / v_x) = m v_x^2 / L}}. Summing over all {{N}} molecules and dividing by wall area {{A = L^2}} (with volume {{V = L^3}}) yields {{P = (N m mean(v_x^2)) / L^3 = (N m / V) mean(v_x^2)}}.\n4. Because random motion is isotropic across three perpendicular dimensions, {{v_rms^2 = mean(v_x^2) + mean(v_y^2) + mean(v_z^2)}} with {{mean(v_x^2) = (1/3) v_rms^2}}. Substituting gas density {{ρ = N m / V}} yields {{P = (1/3) ρ v_rms^2}}.",
        markScheme: [
          {
            point:
              "States momentum change {{Δp = 2 m v_x}} for elastic rebound AND round-trip collision interval {{Δt = 2L / v_x}}.",
            keywords: ["2 m v_x", "2 l / v_x", "round-trip"],
          },
          {
            point:
              "Applies Newton's second law to get single-molecule average force {{F_1 = m v_x^2 / L}}.",
            keywords: ["m v_x^2 / l", "average force", "consecutive"],
          },
          {
            point:
              "Sums over {{N}} molecules and divides by face area {{L^2}} (noting {{V = L^3}}) to obtain {{P = (N m / V) mean(v_x^2)}}.",
            keywords: ["l^2", "l^3", "summing"],
          },
          {
            point:
              "Applies 3D isotropy {{mean(v_x^2) = (1/3) v_rms^2}} and substitutes {{ρ = N m / V}} to arrive at {{P = (1/3) ρ v_rms^2}}.",
            keywords: ["isotropic", "1/3", "density"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid derivation steps.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Correctly writes {{Δp = 2 m v_x}} and {{Δt = 2L / v_x}}, or states 3D isotropy without completing the algebra.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Complete, logical derivation from single-molecule elastic wall impact through force, pressure, 3D isotropy, and density substitution.",
          },
        ],
        commonError:
          "Writing {{Δp = m v_x}} (omitting the factor of 2 on rebound) or {{Δt = L / v_x}} (forgetting the return trip to the opposite wall and back), or introducing {{1/3}} without justifying 3D directional symmetry.",
        hints: [
          "Remember BOTH factors of 2: momentum changes by {{2m v_x}} AND the molecule travels {{2L}} between hits on the same wall (so the 2s cancel!).",
          "Finish by invoking 3D isotropy ({{mean(v_x^2) = mean(v_y^2) = mean(v_z^2) = (1/3) v_rms^2}}) and {{ρ = N m / V}}.",
        ],
        strategy: "Four-step kinetic theory derivation of gas pressure",
      },
      {
        id: "b1-thermal-gases-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gas-laws-kmt",
        marks: 4,
        question:
          "A sealed rigid flask of volume {{4.0 * 10^(-3)}} m³ holds a mixture of {{0.10}} mol of ideal helium ({{M = 4.0}} g mol⁻¹) and {{0.30}} mol of ideal argon ({{M = 40.0}} g mol⁻¹) in thermal equilibrium at {{300}} K. Given {{R = 8.31}} J K⁻¹ mol⁻¹ and {{k_B = 1.38 * 10^(-23)}} J K⁻¹, calculate: (a) the total pressure {{P}} exerted by the gas mixture, (b) the average translational kinetic energy of a helium atom and of an argon atom, and (c) the speed ratio {{v_rms(\"He\") / v_rms(\"Ar\")}}.",
        modelAnswer:
          "(a) Ideal gas pressure depends on the total number of moles {{n_total = 0.10 + 0.30 = 0.40}} mol:\n{{P = (n_total R T) / V = (0.40 * 8.31 * 300) / (4.0 * 10^(-3)) = 997.2 / (4.0 * 10^(-3)) = 2.49 * 10^5}} Pa (249 kPa).\n\n(b) Because both gases are in thermal equilibrium at {{T = 300}} K, every atom — whether helium or argon — has the exact same average translational kinetic energy:\n{{E_k = (3/2) k_B T = 1.5 * (1.38 * 10^(-23)) * 300 = 6.21 * 10^(-21)}} J for BOTH helium and argon.\n\n(c) Equating {{(1/2) m_He v_He^2 = (1/2) m_Ar v_Ar^2}} yields {{v_rms(\"He\") / v_rms(\"Ar\") = sqrt(M_Ar / M_He) = sqrt(40.0 / 4.0) = sqrt(10) = 3.16}}.",
        markScheme: [
          {
            point:
              "Sums total moles {{n_total = 0.40}} mol and applies {{P = n R T / V}} accurately to obtain {{2.49 * 10^5}} Pa (249 kPa).",
            keywords: ["0.40", "997.2", "2.49"],
          },
          {
            point:
              "States explicitly that helium and argon share the exact same average translational kinetic energy at thermal equilibrium.",
            keywords: ["same", "both", "exact"],
          },
          {
            point:
              "Computes {{E_k = (3/2) k_B T = 6.21 * 10^(-21)}} J correctly.",
            keywords: ["6.21", "10^(-21)", "1.5"],
          },
          {
            point:
              "Uses {{v_rms ∝ 1 / sqrt(M)}} to obtain {{sqrt(40.0 / 4.0) = sqrt(10) = 3.16}}.",
            keywords: ["sqrt(10)", "3.16", "40.0 / 4.0"],
          },
        ],
        commonError:
          "Computing two different average kinetic energies for helium and argon based on molar mass or mole fraction, or forgetting to take the square root of 10 when finding the rms speed ratio.",
        hints: [
          "For part (a), add the moles of both ideal gases first: {{n_total = n_He + n_Ar}}.",
          "For parts (b) and (c), recall that equal temperature guarantees equal {{E_k = (3/2) k_B T}}, which implies {{v_rms ∝ 1 / sqrt(M)}}.",
        ],
        strategy: "Dalton-style ideal gas mixture with equipartition of kinetic energy",
      },
      {
        id: "b1-thermal-gases-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "thermodynamics-hl",
        marks: 4,
        question:
          "An ideal monatomic gas initially at state X ({{P_1 = 4.0 * 10^5}} Pa, {{V_1 = 0.010}} m³, {{T_1 = 480}} K) expands adiabatically to final volume {{V_2 = 0.080}} m³ (state Y). Using {{P V^(5/3) = \"const\"}} and the IB First Law, calculate: (a) the final pressure {{P_2}}, (b) the final Kelvin temperature {{T_2}}, and (c) the mechanical work {{W}} done BY the gas during this adiabatic expansion.",
        modelAnswer:
          "(a) The volume expansion ratio is {{V_2 / V_1 = 0.080 / 0.010 = 8}}. Applying {{P_1 V_1^(5/3) = P_2 V_2^(5/3)}}:\n{{P_2 = P_1 (V_1 / V_2)^(5/3) = (4.0 * 10^5) / 8^(5/3) = (4.0 * 10^5) / (2^5) = (4.0 * 10^5) / 32 = 1.25 * 10^4}} Pa (12.5 kPa).\n\n(b) From the ideal gas law {{(P_1 V_1) / T_1 = (P_2 V_2) / T_2}} (or {{T V^(2/3) = \"const\"}}):\n{{P_1 V_1 = 4.0 * 10^5 * 0.010 = 4000}} J and {{P_2 V_2 = 1.25 * 10^4 * 0.080 = 1000}} J.\nThus {{T_2 = T_1 (P_2 V_2) / (P_1 V_1) = 480 * (1000 / 4000) = 120}} K.\n\n(c) Because the process is adiabatic ({{Q = 0}}), the First Law gives {{W = -ΔU}}:\n{{ΔU = (3/2)(P_2 V_2 - P_1 V_1) = (3/2)(1000 - 4000) = -4500}} J.\nTherefore work done BY the gas is {{W = -(-4500) = +4500}} J (**+4.5 kJ**).",
        markScheme: [
          {
            point:
              "Applies {{P_1 V_1^(5/3) = P_2 V_2^(5/3)}} with {{8^(5/3) = 32}} to find {{P_2 = 1.25 * 10^4}} Pa (12.5 kPa).",
            keywords: ["32", "1.25", "12.5"],
          },
          {
            point:
              "Determines final temperature {{T_2 = 120}} K via ideal gas law or {{T V^(2/3) = \"const\"}}.",
            keywords: ["120", "1000", "4000"],
          },
          {
            point:
              "Computes internal energy drop {{ΔU = (3/2)(P_2 V_2 - P_1 V_1) = -4500}} J.",
            keywords: ["-4500", "3/2", "drop"],
          },
          {
            point:
              "Uses {{Q = 0}} and IB First Law ({{W = -ΔU}}) to conclude {{W = +4500}} J (+4.5 kJ).",
            keywords: ["+4500", "4.5", "q = 0"],
          },
        ],
        commonError:
          "Attempting to calculate adiabatic work using {{W = P_1 ΔV}} (valid ONLY for constant-pressure isobaric changes!), or leaving the negative sign of {{ΔU}} on {{W}}.",
        hints: [
          "Compute {{8^(5/3) = (8^(1/3))^5 = 2^5 = 32}} without a calculator!",
          "For part (c), do NOT use {{P ΔV}} because pressure changes continuously; instead use {{Q = 0}} → {{W = -ΔU = -(3/2)(P_2 V_2 - P_1 V_1)}}.",
        ],
        strategy: "Monatomic adiabatic state changes and work via W = −ΔU",
      },
      {
        id: "b1-thermal-gases-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "thermodynamics-hl",
        marks: 5,
        question:
          "An ideal monatomic gas executes a clockwise right-triangular cycle {{A -> B -> C -> A}} on a {{P}}–{{V}} diagram with vertices {{A(0.020 \" m\"^3, 1.0 * 10^5 \" Pa\")}}, {{B(0.020 \" m\"^3, 5.0 * 10^5 \" Pa\")}}, and {{C(0.060 \" m\"^3, 1.0 * 10^5 \" Pa\")}}. (a) Calculate the net work {{W_net}} done by the gas per cycle. (b) Calculate {{Q_AB}}, {{Q_BC}}, and {{Q_CA}}, clearly stating whether heat enters or leaves the gas on each leg. (c) Taking the heat input to be the sum of the positive {{Q}} values from part (b), determine the cycle's thermal efficiency {{η}} as a percentage.",
        modelAnswer:
          "First compute {{P V}} at each vertex: {{P_A V_A = 2000}} J, {{P_B V_B = 10000}} J, and {{P_C V_C = 6000}} J.\n\n(a) For the clockwise triangle, {{W_net}} equals the enclosed area:\n{{W_net = +(1/2) ΔV ΔP = 0.5 * (0.060 - 0.020) * (5.0 - 1.0) * 10^5 = 0.5 * 0.040 * (4.0 * 10^5) = +8000}} J (**+8.0 kJ**).\n\n(b) Apply {{Q = ΔU + W}} with {{ΔU = (3/2)(P_f V_f - P_i V_i)}} to each leg:\n- **Leg A→B** (isovolumetric): {{W_AB = 0}}, {{ΔU_AB = (3/2)(10000 - 2000) = +12000}} J → {{Q_AB = +12000}} J (**heat enters**).\n- **Leg B→C** (straight-line expansion): {{W_BC = (1/2)(5.0 + 1.0) * 10^5 * 0.040 = +12000}} J (trapezium area), {{ΔU_BC = (3/2)(6000 - 10000) = -6000}} J → {{Q_BC = -6000 + 12000 = +6000}} J (**net heat enters**, even though the gas ends up cooler!).\n- **Leg C→A** (isobaric compression): {{W_CA = (1.0 * 10^5)(0.020 - 0.060) = -4000}} J, {{ΔU_CA = (3/2)(2000 - 6000) = -6000}} J → {{Q_CA = -6000 - 4000 = -10000}} J (**heat leaves**).\n(Check: {{Q_net = 12000 + 6000 - 10000 = +8000}} J = {{W_net}}.)\n\n(c) Total heat INPUT sums only legs with {{Q > 0}}: {{Q_H = Q_AB + Q_BC = 12000 + 6000 = 18000}} J.\nThermal efficiency: {{η = W_net / Q_H = 8000 / 18000 = 4 / 9 = 44.4%}}.\n(Strictly, heat enters during about the first 60% of the sloping leg B→C and leaves during the rest. Counting only the heat that enters, the input over the whole cycle is about 23 300 J and the true efficiency is nearer 34%.)",
        markScheme: [
          {
            point:
              "Calculates net work from clockwise triangular area: {{W_net = +8000}} J (+8.0 kJ).",
            keywords: ["8000", "8.0", "enclosed"],
          },
          {
            point:
              "Leg A→B: finds {{W_AB = 0}} and {{Q_AB = ΔU_AB = +12000}} J (heat enters).",
            keywords: ["12000", "10000", "2000"],
          },
          {
            point:
              "Leg B→C: computes trapezoidal work {{+12000}} J and {{ΔU_BC = -6000}} J to prove {{Q_BC = +6000}} J (heat enters).",
            keywords: ["trapezium", "+6000", "-6000"],
          },
          {
            point:
              "Leg C→A: calculates isobaric compression {{W_CA = -4000}} J and {{Q_CA = -10000}} J (heat leaves).",
            keywords: ["-4000", "-10000", "leaves"],
          },
          {
            point:
              "Sums positive heat-input legs ONLY ({{Q_H = 18000}} J) to determine efficiency {{η = 8000 / 18000 = 44.4%}}.",
            keywords: ["18000", "44.4", "4 / 9"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No valid cycle area or First Law calculations.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Finds {{W_net = 8000}} J and {{Q_AB = 12000}} J, but fails to evaluate diagonal leg B→C accurately.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Evaluates all three legs accurately (including {{Q_BC = +6000}} J), with a slip in defining {{Q_H}} or final percentage.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor:
              "Complete, exact First Law analysis of all three legs ({{+12000}}, {{+6000}}, {{-10000}} J), verifies {{Q_net = W_net}}, and computes {{η = 44.4%}} using {{Q_H = 18000}} J.",
          },
        ],
        commonError:
          "Assuming leg B→C rejects heat merely because temperature drops ({{T_C < T_B}}), and therefore wrongly setting {{Q_H = Q_AB = 12000}} J to get 66.7% instead of 44.4%.",
        hints: [
          "Compute {{P V}} at vertices A, B, and C first — then every {{ΔU}} is simply {{(3/2)(P_f V_f - P_i V_i)}}.",
          "Carefully check leg B→C: work is the area of the trapezium under the diagonal, which is larger than {{|ΔU_BC|}}, making {{Q_BC}} POSITIVE!",
          "Include EVERY leg with {{Q > 0}} when summing total heat input {{Q_H}}.",
        ],
        strategy: "Full vertex-by-vertex First Law analysis of a triangular heat-engine cycle",
      },
      {
        id: "b1-thermal-gases-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "thermodynamics-hl",
        marks: 5,
        question:
          "State the three equivalent forms of the **Second Law of Thermodynamics** (entropy, Kelvin–Planck, and Clausius), and demonstrate quantitatively using entropy calculations why spontaneous conduction of {{1200}} J of thermal energy from a {{600}} K reservoir to a {{400}} K reservoir is irreversible whereas the reverse spontaneous transfer is forbidden.",
        modelAnswer:
          "The three equivalent forms of the Second Law of Thermodynamics are:\n1. **Entropy form:** The total entropy of an isolated system (or the universe) can never decrease ({{ΔS_total >= 0}}, with equality only for ideal reversible processes and strict inequality for all real irreversible processes).\n2. **Kelvin–Planck form:** It is impossible to build a cyclic heat engine whose sole effect is to absorb thermal energy from a single thermal reservoir and convert it completely into mechanical work.\n3. **Clausius form:** Thermal energy never flows spontaneously from a colder body to a hotter body without external work.\n\nFor forward conduction of {{1200}} J from {{600}} K to {{400}} K: {{ΔS_H = -1200 / 600 = -2.0}} J K⁻¹ and {{ΔS_C = +1200 / 400 = +3.0}} J K⁻¹, giving {{ΔS_total = -2.0 + 3.0 = +1.0}} J K⁻¹ > 0. Because total entropy strictly increases, forward flow is allowed and irreversible. For the reverse spontaneous transfer of {{1200}} J from {{400}} K to {{600}} K, the signs flip: {{ΔS_total = -3.0 + 2.0 = -1.0}} J K⁻¹ < 0, which violates {{ΔS_total >= 0}} and is physically forbidden without external work.",
        markScheme: [{"point":"States the entropy form accurately: total entropy of an isolated system never decreases ({{ΔS_total >= 0}}).","keywords":["isolated","never decrease","reversible"]},{"point":"States the Kelvin–Planck form: no cyclic heat engine can take heat from a single reservoir and turn it completely into work.","keywords":["single","sole","one reservoir","all the heat","completely into work"]},{"point":"States the Clausius form: thermal energy does not flow spontaneously (that is, without external work) from a colder body to a hotter body.","keywords":["colder","cooler","cold to hot"]},{"point":"Calculates forward conduction entropy change: {{ΔS_H = -2.0}} J K⁻¹, {{ΔS_C = +3.0}} J K⁻¹, and {{ΔS_total = +1.0}} J K⁻¹ > 0 (irreversible).","keywords":["-2.0","+3.0","+1.0"]},{"point":"Shows reverse transfer gives {{ΔS_total = -1.0}} J K⁻¹ < 0, violating the Second Law and proving it is forbidden spontaneously.","keywords":["-1.0","violates","flip"]}],
        markbands: [{"band":"0","marks":[0,0],"descriptor":"No accurate statement of the Second Law or entropy calculation."},{"band":"1–2","marks":[1,2],"descriptor":"States one or two forms of the Second Law OR computes one entropy change without linking signs to irreversibility."},{"band":"3–4","marks":[3,4],"descriptor":"States most of the three forms AND calculates at least one entropy total, linking its sign to what is allowed."},{"band":"5","marks":[5,5],"descriptor":"Accurately states all three equivalent forms AND demonstrates both forward (+1.0 J K⁻¹) and reverse (−1.0 J K⁻¹) entropy totals clearly."}],
        commonError:
          "Omitting the word 'cyclic' in the Kelvin–Planck statement (a single non-cyclic isothermal expansion CAN convert heat into work!), or omitting 'without external work' in the Clausius statement (refrigerators DO move heat from cold to hot using external work).",
        hints: [
          "Include the crucial qualifiers: *isolated* system (entropy form), *cyclic* engine (Kelvin–Planck), and *without external work* (Clausius).",
          "Calculate {{ΔS_total = -Q/T_H + Q/T_C}} for the forward direction, then swap the signs for the reverse direction.",
        ],
        strategy: "State all three Second Law forms and test directionality via ΔStotal",
      },
    ],
  },
];
