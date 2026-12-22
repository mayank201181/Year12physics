import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3
  // ===========================================================================
  {
    id: "b2-circuits-p3",
    title: "Paper 2 · Set 3: Mixed Practice",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "current-pd-ohm",
        strategy: "Charge-carrier drift versus electric-field propagation",
        question:
          "Distinguish between the direction of conventional current and the motion of free conduction electrons around an external copper circuit connected to a DC cell, and explain why a lamp lights almost immediately after a switch closes despite the tiny drift speed (~{{10^(-4)}} m s⁻¹).",
        marks: 2,
        hints: [
          "Recall the historical sign convention for conventional current (`+` to `−`) versus negatively charged electrons.",
          "Think about how rapidly the electric field establishes throughout the entire loop when the switch closes.",
        ],
        modelAnswer:
          "Conventional current is defined as flowing from the positive terminal to the negative terminal outside the cell, whereas negatively charged electrons migrate slowly in the opposite direction (negative to positive). Closing the circuit establishes an electric field throughout the entire loop at nearly the speed of light, causing conduction electrons already inside the filament to start drifting simultaneously.",
        markScheme: [
          {
            point: "Conventional current flows from positive to negative around the external loop, while electrons move opposite (negative to positive).",
            keywords: ["positive terminal to the negative", "opposite direction", "negative to positive"],
          },
          {
            point: "An electric field propagates nearly at the speed of light so electrons already in the filament begin moving simultaneously.",
            keywords: ["electric field", "speed of light", "simultaneously"],
          },
        ],
        commonError:
          "Claiming that individual electrons race from the battery terminals to the lamp at nearly the speed of light.",
      },
      {
        id: "b2-circuits-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "current-pd-ohm",
        strategy: "Diameter-squared scaling in drift velocity and resistivity",
        question:
          "Two cylindrical copper wires X and Y at the same constant temperature are joined end-to-end in series. Wire Y has half the diameter of wire X. Using {{I = n A v q}} and {{R = ρ L / A}}, explain quantitatively how both the mean electron drift speed and the resistance per unit length in wire Y compare with those in wire X.",
        marks: 3,
        hints: [
          "Relate cross-sectional area {{A = π d^2 / 4}} to diameter when {{d}} is halved.",
          "Both wires carry identical series current {{I}} and share the same copper constants {{n}}, {{q}}, and {{ρ}}.",
        ],
        modelAnswer:
          "Since cross-sectional area scales with diameter squared, halving the diameter divides wire Y's cross-sectional area to one quarter of wire X's area. Both series segments carry identical current with identical carrier density and electron charge, so drift speed is inversely proportional to area and becomes four times larger in Y. Likewise, resistance per metre equals resistivity divided by area, so wire Y exhibits four times the resistance per unit length of X.",
        markScheme: [
          {
            point: "Halving diameter reduces cross-sectional area A = πd²/4 to one quarter (factor of 1/4).",
            keywords: ["one quarter", "quarter", "a/4", "factor of 4"],
          },
          {
            point: "With identical series current I, carrier density n, and charge q, drift speed v ∝ 1/A is four times larger in Y.",
            keywords: ["inversely proportional to area", "four times larger", "4 times"],
          },
          {
            point: "Since R/L = ρ/A with identical resistivity ρ, resistance per unit length in Y is also four times larger.",
            keywords: ["four times the resistance", "resistivity divided by area", "four times greater"],
          },
        ],
        commonError:
          "Assuming halving wire diameter only halves cross-sectional area, giving a factor of 2 instead of 4 for both drift speed and resistance per unit length.",
      },
      {
        id: "b2-circuits-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "current-pd-ohm",
        strategy: "Non-ohmic I–V behaviour and protection of a semiconductor diode",
        question:
          "A student investigates the {{I–V}} characteristic of a silicon semiconductor diode across both negative and positive potential differences, wiring a fixed protective resistor in series with it. Describe the diode's {{I–V}} curve and resistance behaviour in reverse bias and forward bias, and justify why the series protective resistor is necessary.",
        marks: 4,
        hints: [
          "Split your description into three regions: reverse bias ({{V < 0}}), forward bias below ~0.7 V, and forward bias above ~0.7 V.",
          "Think about what happens to circuit current once the diode's resistance collapses above its forward threshold.",
        ],
        modelAnswer:
          "In reverse bias (V < 0), the diode presents extremely high resistance so current stays virtually zero along the negative voltage axis. In forward bias below the silicon threshold of roughly 0.7 V, current remains negligible. Once forward voltage exceeds approximately 0.7 V, the diode's resistance drops sharply and current climbs steeply upward. Without a series protective resistor to limit current after resistance collapses, excessive current would overheat and destroy the diode.",
        markScheme: [
          {
            point: "Reverse bias (V < 0): extremely high resistance keeps current virtually zero.",
            keywords: ["extremely high resistance", "very high resistance", "virtually zero"],
          },
          {
            point: "Forward bias below threshold (~0.7 V): current remains negligible until threshold p.d. is reached.",
            keywords: ["0.7 v", "threshold", "0.6 v"],
          },
          {
            point: "Above forward threshold: resistance drops sharply and current rises steeply.",
            keywords: ["resistance drops sharply", "climbs steeply", "rises steeply", "drops dramatically"],
          },
          {
            point: "Series resistor limits current once diode resistance collapses, preventing overheating/damage.",
            keywords: ["limit current", "overheat", "destroy", "burn out"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid description of diode behaviour." },
          { band: "1–2", marks: [1, 2], descriptor: "Identifies one-way conduction or threshold without explaining resistance changes or resistor protection." },
          { band: "3", marks: [3, 3], descriptor: "Accurate I–V curve across all regions with partial explanation of resistance collapse or current limiting." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Complete description of reverse blocking, ~0.7 V forward threshold, sharp resistance collapse, and thermal protection by the series resistor.",
          },
        ],
        commonError:
          "Sketching or describing the diode graph as symmetric through the origin like a filament lamp, or omitting the ~0.7 V forward turn-on threshold.",
      },
      {
        id: "b2-circuits-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "current-pd-ohm",
        strategy: "Selecting P = V²/R for parallel versus P = I²R for series",
        question:
          "Lamp A is rated 240 V, 40 W and Lamp B is rated 240 V, 100 W. Assuming both lamps maintain constant resistances equal to their rated values, calculate each lamp's resistance and explain why Lamp B glows brighter when connected in parallel across 240 V, whereas Lamp A glows brighter when connected in series across 240 V.",
        marks: 4,
        hints: [
          "Calculate each lamp's resistance from its nameplate rating using {{R = V^2 / P}}.",
          "Identify which quantity is identical across both lamps in parallel ({{V}}) versus in series ({{I}}), then choose the matching power formula.",
        ],
        modelAnswer:
          "Applying R = V² / P gives R_A = 240² / 40 = 1440 Ω and R_B = 240² / 100 = 576 Ω, so Lamp A has the larger resistance. In a parallel connection both bulbs experience the identical 240 V drop, making P = V² / R the right test: smaller resistance means greater dissipation, so Lamp B (100 W) shines brighter. Wired in series, both bulbs carry identical current I, making P = I²R the decisive form: larger resistance dissipates more power, so Lamp A shines brighter.",
        markScheme: [
          {
            point: "Uses R = V² / P to find R_A = 240² / 40 = 1440 Ω.",
            keywords: ["1440"],
          },
          {
            point: "Finds R_B = 240² / 100 = 576 Ω (so Lamp A has the larger resistance).",
            keywords: ["576"],
          },
          {
            point: "In parallel, shared 240 V means P = V² / R gives greater power to lower-resistance Lamp B.",
            keywords: ["v² / r","v^2 / r","smaller resistance means greater"],
          },
          {
            point: "In series, identical current I means P = I²R gives greater power to higher-resistance Lamp A.",
            keywords: ["identical current","i²r","i^2r","larger resistance dissipates more"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect resistance calculations and flawed power comparisons." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates resistances correctly OR states brightness order without linking to constant V vs constant I." },
          { band: "3", marks: [3, 3], descriptor: "Accurate resistances plus clear reasoning for either parallel or series, brief on the other." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Exact resistances (1440 Ω and 576 Ω) integrated with sharp constant-V (V²/R) vs constant-I (I²R) comparison.",
          },
        ],
        commonError:
          "Assuming the 100 W lamp always glows brighter in every circuit, or applying {{P = I^2 R}} to a parallel combination where currents are unequal.",
      },
      {
        id: "b2-circuits-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Constant-voltage ideal source versus real cell with internal resistance",
        question:
          "A single 10 Ω lamp is powered by an ideal battery. A second identical 10 Ω lamp is added in parallel with the first. Explain why the original lamp keeps the same brightness while the battery current doubles, and explain how the outcome changes if the battery instead has significant internal resistance.",
        marks: 3,
        hints: [
          "What stays constant across every parallel branch connected directly to an ideal cell?",
          "When internal resistance {{r}} is non-zero, trace how increased total current affects terminal p.d. {{V = ε - I r}}.",
        ],
        modelAnswer:
          "An ideal cell holds a constant potential difference across every parallel branch, so the original bulb retains the same p.d., current, and power dissipation. Adding the second identical branch halves equivalent resistance to 5.0 Ω, drawing an equal extra branch current and doubling supply current. With significant internal resistance, that larger supply current increases lost volts Ir, pulling terminal p.d. downward and dimming the original lamp.",
        markScheme: [
          {
            point: "Ideal battery maintains constant p.d. across the original branch, keeping its current and power unchanged.",
            keywords: ["constant potential difference", "retains the same", "unchanged"],
          },
          {
            point: "Second parallel branch halves total resistance (to 5.0 Ω) and draws an extra equal current, doubling supply current.",
            keywords: ["halves equivalent resistance", "5.0 ω", "doubling supply current", "extra branch current"],
          },
          {
            point: "With internal resistance, larger total current increases lost volts Ir, reducing terminal p.d. and dimming the original lamp.",
            keywords: ["lost volts", "terminal p.d.", "dimming"],
          },
        ],
        commonError:
          "Treating an ideal cell as a constant-current source and claiming the original current splits in half between the two lamps.",
      },
      {
        id: "b2-circuits-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Consequences of miswiring ideal ammeters and voltmeters",
        question:
          "A simple loop contains an ideal 12.0 V battery connected in series with a 24 Ω resistor. Predict and explain what happens to the circuit current and meter reading if a student accidentally wires (a) an ideal ammeter in parallel across the 24 Ω resistor, or (b) an ideal voltmeter in series with the 24 Ω resistor.",
        marks: 4,
        hints: [
          "Recall the defining resistances of ideal instruments: {{R_A = 0}} and {{R_V → ∞}}.",
          "In part (b), apply {{V = I R}} across the 24 Ω resistor when {{I = 0}}, then use Kirchhoff's loop rule.",
        ],
        modelAnswer:
          "(a) Because an ideal ammeter has zero resistance, wiring it across the 24 Ω resistor bypasses the resistor and short-circuits the supply. A huge dangerously large surge current flows through the ammeter (theoretically unbounded for an ideal battery), tripping fuses or damaging the instrument. (b) Because an ideal voltmeter possesses infinite resistance, inserting it in series blocks charge flow so current drops to 0 A. With 0 V dropped across the resistor (0 × 24 Ω), the entire 12.0 V EMF appears across the voltmeter, so it reads 12.0 V.",
        markScheme: [
          {
            point: "Ideal ammeter has zero resistance, short-circuiting the 24 Ω resistor (and supply).",
            keywords: ["zero resistance", "short-circuits", "bypasses"],
          },
          {
            point: "The current through the ammeter, and so its reading, becomes extremely large (no limit for an ideal battery).",
            keywords: ["very large","extremely large","huge","infinite current","dangerously large","unbounded","surge"],
          },
          {
            point: "Ideal voltmeter has infinite resistance, reducing series current to 0 A.",
            keywords: ["infinite resistance", "drops to 0 a", "blocks charge"],
          },
          {
            point: "With zero p.d. across the 24 Ω resistor, the voltmeter reads the full 12.0 V supply EMF.",
            keywords: ["reads 12.0 v", "entire 12.0 v", "full 12.0 v"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Reverses ammeter and voltmeter resistances or makes invalid predictions." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly analyses either the ammeter short circuit OR the voltmeter open circuit." },
          { band: "3", marks: [3, 3], descriptor: "Both scenarios largely correct, missing justification for the 12.0 V series voltmeter reading." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Complete, accurate predictions linking R_A = 0 to short-circuit surge and R_V → ∞ to zero current with full 12.0 V reading.",
          },
        ],
        commonError:
          "Predicting that an ideal voltmeter placed in series reads 0 V simply because no current flows — in fact it drops the full battery EMF across its infinite resistance.",
      },
      {
        id: "b2-circuits-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "emf-internal-resistance",
        strategy: "High internal resistance in aged cells under open-circuit vs loaded tests",
        question:
          "An aged dry cell removed from a dead torch reads 1.50 V when tested unloaded with a 10 MΩ digital voltmeter, yet when wired across a 3.0 Ω torch bulb its terminal p.d. collapses to 0.30 V. Calculate the cell's internal resistance and explain why the digital voltmeter test failed to reveal that the cell was spent.",
        marks: 4,
        hints: [
          "Find the bulb current from {{I = V / R = 0.30 / 3.0}}, then find lost volts {{ε - V}} and divide by {{I}}.",
          "Compare {{I r}} when the cell feeds a 10 MΩ meter versus a 3.0 Ω bulb.",
        ],
        modelAnswer:
          "Under the bulb load, current is I = 0.30 / 3.0 = 0.10 A. Lost volts dropped internally equal 1.50 − 0.30 = 1.20 V, so internal resistance is r = 1.20 / 0.10 = 12 Ω. Chemical ageing inside a dry cell raises r enormously without necessarily erasing its open-circuit EMF. Because a 10 MΩ meter draws a minuscule current (~0.15 μA), the internal drop Ir is negligible and the meter still displays 1.50 V; only under a low-resistance bulb load does nearly all EMF drop across r.",
        markScheme: [
          {
            point: "Calculates current through the 3.0 Ω bulb as 0.10 A.",
            keywords: ["0.10 a", "0.1 a"],
          },
          {
            point: "Finds lost volts 1.20 V and calculates internal resistance r = 12 Ω.",
            keywords: ["1.20 v", "12 ω", "12.0 ω"],
          },
          {
            point: "10 MΩ meter draws tiny/negligible current so Ir ≈ 0 and it still reads approximately the full EMF.",
            keywords: ["negligible", "minuscule", "ir is negligible", "tiny current"],
          },
          {
            point: "Ageing increases internal resistance sharply, so under a low-resistance bulb most EMF is lost internally.",
            keywords: ["raises r", "increases internal resistance", "drop across r", "lost internally"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid internal resistance calculation or physical explanation." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates r = 12 Ω accurately OR explains negligible meter current qualitatively." },
          { band: "3", marks: [3, 3], descriptor: "Correct r = 12 Ω plus clear explanation of open-circuit vs loaded current, minor omission." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Exact calculation (0.10 A, 1.20 V lost, 12 Ω) integrated with crisp explanation of negligible meter current and high aged internal resistance.",
          },
        ],
        commonError:
          "Dividing 1.50 V by 3.0 Ω to find bulb current (using EMF instead of terminal p.d.), or concluding a battery is healthy purely from an unloaded digital voltmeter reading.",
      },
      {
        id: "b2-circuits-p3-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "emf-internal-resistance",
        strategy: "Charging loop equations, terminal voltage V = ε + Ir, and energy accounting",
        question:
          "A 12.0 V secondary battery with internal resistance 0.30 Ω is recharged for 10.0 minutes by an ideal 18.0 V DC charger wired in series with a 0.30 Ω current-limiting resistor. Calculate: (a) the charging current, (b) the terminal p.d. across the battery, (c) the chemical energy stored in the battery, (d) the thermal energy wasted inside the battery itself, and (e) the percentage of electrical energy entering the battery terminals that is stored chemically.",
        marks: 5,
        hints: [
          "During charging, the charger opposes the battery's EMF: net driving voltage is {{18.0 - 12.0}} V across total resistance {{0.30 + 0.30}} Ω.",
          "Remember that while current is forced INTO the positive terminal, terminal p.d. exceeds EMF: {{V = ε + I r}}.",
          "Convert 10.0 minutes to 600 s before evaluating {{ε I t}} and {{I^2 r t}}.",
        ],
        modelAnswer:
          "(a) Net opposing EMF is 18.0 − 12.0 = 6.0 V across total resistance 0.30 + 0.30 = 0.60 Ω, yielding charging current I = 6.0 / 0.60 = 10 A. (b) Because current enters the positive terminal, battery terminal p.d. exceeds EMF: V = 12.0 + 10 × 0.30 = 15.0 V. (c) Over t = 600 s, chemical energy restored is ε I t = 12.0 × 10 × 600 = 72 000 J (72 kJ). (d) Thermal energy dissipated inside the battery is I² r t = 10² × 0.30 × 600 = 18 000 J (18 kJ). (e) Total energy entering the battery terminals is 72 + 18 = 90 kJ (equivalently V I t), so storage efficiency equals 72 / 90 = 80%.",
        markScheme: [
          {
            point: "Subtracts EMFs (6.0 V) and divides by total resistance (0.60 Ω) to find charging current I = 10 A.",
            keywords: ["10 a", "6.0 v", "0.60 ω"],
          },
          {
            point: "Applies V = ε + Ir to calculate battery terminal p.d. = 15.0 V.",
            keywords: ["15.0 v", "15 v", "exceeds emf"],
          },
          {
            point: "Converts 10.0 min to 600 s and computes chemical energy stored = 72 kJ (72 000 J).",
            keywords: ["72 kj", "72 000", "72000"],
          },
          {
            point: "Computes internal battery thermal waste I²rt = 18 kJ (18 000 J).",
            keywords: ["18 kj", "18 000", "18000"],
          },
          {
            point: "Determines battery storage efficiency as 72 / 90 = 80% (or ε / V = 12.0 / 15.0).",
            keywords: ["80%", "0.80"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Adds EMFs instead of subtracting or uses invalid equations throughout." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates I = 10 A correctly but misses V = ε + Ir or fails to convert minutes to seconds." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate current, terminal p.d., and energy values with minor slip in thermal loss or efficiency." },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "All five quantities (10 A, 15.0 V, 72 kJ, 18 kJ, 80%) rigorously calculated with consistent SI units.",
          },
        ],
        commonError:
          "Using the discharging sign convention {{V = ε - I r}} (obtaining 9.0 V instead of 15.0 V) or adding the two EMFs to get 30 V.",
      },
      {
        id: "b2-circuits-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "potential-dividers-sensors",
        strategy: "Quantitative voltage range of a potentiometer versus a series rheostat",
        question:
          "A student wishes to vary the potential difference across a 20 Ω lamp using an ideal 10.0 V supply. Compare two control circuits: (1) a 20 Ω variable resistor (rheostat) wired in series with the lamp, and (2) a uniform 1.00 m potentiometer wire of resistance 20 Ω connected across the 10.0 V supply with the lamp connected between the sliding contact and the 0 V end. Calculate the minimum voltage achievable across the lamp in each circuit and explain why the potentiometer is preferred when plotting a full {{I–V}} curve.",
        marks: 4,
        hints: [
          "For the series rheostat, set it to its maximum 20 Ω and use the potential divider ratio to find the minimum lamp voltage.",
          "For the potentiometer, slide the wiper all the way down to the 0 V end.",
        ],
        modelAnswer:
          "In the series rheostat circuit, turning the rheostat to its maximum 20 Ω divides the 10.0 V equally with the 20 Ω lamp, so the lowest achievable lamp p.d. is 10.0 × 20 / (20 + 20) = 5.0 V — it can never reach zero without breaking the circuit. In the potentiometer circuit, sliding the wiper all the way to the 0 V rail reduces the lamp p.d. right down to 0 V, allowing smooth continuous adjustment across the full 0 V to 10.0 V span. Plotting an I–V characteristic requires data starting from the origin (0, 0) to test linearity and measure cold-filament resistance.",
        markScheme: [
          {
            point: "Calculates minimum lamp voltage with the series rheostat as 5.0 V.",
            keywords: ["5.0 v", "5 v"],
          },
          {
            point: "States potentiometer achieves exactly 0 V when the wiper sits at the 0 V end.",
            keywords: ["0 v", "right down to 0"],
          },
          {
            point: "Identifies continuous voltage control spanning the full range 0 V to 10.0 V.",
            keywords: ["0 v to 10.0 v", "full range", "continuous adjustment"],
          },
          {
            point: "Explains I–V investigations need readings from the origin (0, 0) to verify proportionality / cold behaviour.",
            keywords: ["origin", "linearity", "cold-filament", "proportionality"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid comparison or calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "States potentiometer reaches 0 V without calculating the 5.0 V rheostat limit." },
          { band: "3", marks: [3, 3], descriptor: "Correct 5.0 V and 0 V limits with brief experimental justification." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Exact minimum voltages (5.0 V vs 0 V), full continuous 0–10 V range, and clear link to testing I–V curves from the origin.",
          },
        ],
        commonError:
          "Claiming that turning a series variable resistor up to maximum reduces the lamp's voltage to 0 V — any finite series rheostat leaves a substantial minimum voltage across the lamp.",
      },
      {
        id: "b2-circuits-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Design",
        guideRef: "potential-dividers-sensors",
        strategy: "Designing and loading an LDR-controlled sensor divider",
        question:
          "An automated greenhouse irrigation valve opens whenever its input trigger voltage rises above 6.0 V in bright daylight. Using an ideal 9.0 V battery, an LDR (whose resistance is 1.0 kΩ in bright sun and 15 kΩ at dusk), and a fixed resistor {{R_1}}, explain microscopically how bright sunlight changes the LDR's resistance, specify across which component the trigger must be connected, calculate {{R_1}} so the valve switches ON exactly when {{R_(\"LDR\") = 2.0}} kΩ, and analyse how wiring a low-resistance solenoid coil directly across the output alters the trigger point.",
        marks: 5,
        hints: [
          "Photons striking a semiconductor LDR liberate bound electrons into the conduction band.",
          "As sunlight brightens, {{R_(\"LDR\")}} drops — which component's voltage RISES as a result?",
          "Apply {{R_1 / R_(\"LDR\") = V_1 / V_(\"LDR\")}} at {{V_1 = 6.0}} V, then consider how a parallel load lowers effective bottom resistance.",
        ],
        modelAnswer:
          "Absorbed light photons excite bound electrons into the semiconductor conduction band (photoconductivity), sharply raising free charge carrier density and lowering LDR resistance. Because LDR voltage falls in sunlight, the trigger must be placed across the fixed resistor so its share rises as illumination grows. At the switching point, V_fixed = 6.0 V leaves V_LDR = 9.0 − 6.0 = 3.0 V; since V_fixed is double V_LDR, R_1 = 2 × 2.0 kΩ = 4.0 kΩ. Wiring a low-resistance coil directly in parallel across R_1 reduces that bottom section's effective resistance below 4.0 kΩ, pulling V_out below 6.0 V. Consequently, the LDR must drop below 2.0 kΩ (requiring much brighter sunlight) before opening, or the valve may fail to activate.",
        markScheme: [
          {
            point: "Photons excite more electrons into the conduction band (higher free carrier density n), lowering LDR resistance.",
            keywords: ["photons", "conduction band", "carrier density", "photoconductivity"],
          },
          {
            point: "Trigger input must be connected across the fixed resistor so output rises in bright light.",
            keywords: ["across the fixed resistor", "fixed resistor"],
          },
          {
            point: "Calculates V_LDR = 3.0 V and fixed resistor R_1 = 4.0 kΩ.",
            keywords: ["3.0 v", "4.0 kω", "4 kω"],
          },
          {
            point: "Parallel coil lowers the effective resistance of the output section below 4.0 kΩ, dropping V_out.",
            keywords: ["effective resistance", "below 4.0", "pulling v_out below", "parallel across"],
          },
          {
            point: "Deduces switching now requires brighter light (smaller LDR resistance) or may fail to open at all.",
            keywords: ["brighter sunlight", "below 2.0 kω", "fail to activate", "higher light intensity"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect LDR behaviour and wrong divider placement." },
          { band: "1–2", marks: [1, 2], descriptor: "Explains photoconductivity OR calculates 4.0 kΩ correctly without loading analysis." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate microscopic physics, fixed-resistor placement, and 4.0 kΩ calculation with partial loading evaluation." },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete design: photoconductivity mechanism, fixed-resistor tap, 4.0 kΩ calculation, and exact parallel loading impact on switching brightness.",
          },
        ],
        commonError:
          "Placing the trigger across the LDR (which opens the valve at night instead of bright daylight), or overlooking that a low-resistance coil heavily loads a 4.0 kΩ potential divider.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4
  // ===========================================================================
  {
    id: "b2-circuits-p4",
    title: "Paper 2 · Set 4: Mixed Practice",
    level: "SL",
    questions: [
      {
        id: "b2-circuits-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "current-pd-ohm",
        strategy: "Extrinsic component property versus intrinsic material property",
        question:
          "Distinguish between the electrical resistance {{R}} of a metal wire and the electrical resistivity {{ρ}} of the metal itself, stating the SI unit of each quantity.",
        marks: 2,
        hints: [
          "Compare how cutting or stretching a wire affects {{R}} versus {{ρ}} at constant temperature, and check the units of {{R = ρ L / A}}.",
        ],
        modelAnswer:
          "Electrical resistance R = V / I (measured in ohms, Ω) is a property of a specific conductor that depends on its length, cross-sectional area, material, and temperature. Electrical resistivity ρ = R A / L (measured in ohm-metres, Ω m) is an intrinsic property of the substance alone at a given temperature and is independent of the wire's dimensions.",
        markScheme: [
          {
            point: "Resistance (unit Ω) belongs to a specific object and depends on its geometry (length and area) as well as material.",
            keywords: ["ohms", "length", "cross-sectional area", "specific conductor"],
          },
          {
            point: "Resistivity (unit Ω m) is an intrinsic material property (at fixed temperature) independent of shape/dimensions.",
            keywords: ["ω m", "ohm-metres", "intrinsic", "independent of"],
          },
        ],
        commonError:
          "Stating the SI unit of resistivity as Ω m⁻¹ instead of Ω m (from {{ρ = R A / L}} → Ω × m² / m = Ω m).",
      },
      {
        id: "b2-circuits-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "current-pd-ohm",
        strategy: "Constant-volume wire stretching derivation",
        question:
          "A uniform copper wire of length {{L}} and resistance 6.0 Ω is drawn uniformly through a die at constant temperature until its length doubles to {{2L}}, with no loss of metal. Determine its new resistance and explain why doubling the length does not merely double the resistance.",
        marks: 3,
        hints: [
          "Write down volume conservation {{V = A L = A' (2L)}} to find the new cross-sectional area {{A'}}.",
          "Substitute both {{L' = 2L}} and {{A'}} into {{R = ρ L / A}}.",
        ],
        modelAnswer:
          "Because the total volume of copper remains constant (A L = A' L'), stretching the length to 2L simultaneously compresses the cross-sectional area to half its original value (A / 2). Substituting both changes into R' = ρ(2L) / (A / 2) = 4(ρL / A) proves resistance quadruples rather than doubling. Therefore the stretched wire's resistance becomes 4 × 6.0 = 24 Ω, as electrons now face both twice the path length and half the cross-sectional pathway.",
        markScheme: [
          {
            point: "Uses constant volume (AL = A'L') to show cross-sectional area halves to A/2.",
            keywords: ["volume", "half", "a / 2", "halves"],
          },
          {
            point: "Substitutes 2L and A/2 into R = ρL/A to show resistance increases by a factor of 4 (quadruples).",
            keywords: ["quadruples", "factor of 4", "4(ρl / a)", "4r"],
          },
          {
            point: "Computes new resistance as 24 Ω, noting both greater length and smaller area act together.",
            keywords: ["24 ω", "24"],
          },
        ],
        commonError:
          "Multiplying 6.0 Ω by 2 to answer 12 Ω while forgetting that stretching a fixed volume of metal also makes it thinner.",
      },
      {
        id: "b2-circuits-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "current-pd-ohm",
        strategy: "Multi-step heater design combining P = V²/R and R = ρL/A",
        question:
          "A nichrome heating element must dissipate 360 W when operated across a 120 V supply. The cylindrical nichrome wire available has diameter 0.40 mm and resistivity {{1.10 * 10^(-6)}} Ω m. Showing all steps, calculate (a) the required resistance of the element, (b) the cross-sectional area of the wire in m², and (c) the required wire length to 2 significant figures.",
        marks: 4,
        hints: [
          "Find required resistance first from {{R = V^2 / P}}.",
          "Halve the 0.40 mm diameter to obtain radius in metres ({{2.0 * 10^(-4)}} m) before computing {{A = π r^2}}.",
          "Rearrange {{R = ρ L / A}} to solve for {{L}}.",
        ],
        modelAnswer:
          "(a) Required resistance is R = V² / P = 120² / 360 = 14 400 / 360 = 40 Ω. (b) Halving the diameter gives radius r = 0.20 mm = 2.0 × 10⁻⁴ m, so cross-sectional area is A = π r² = π × (2.0 × 10⁻⁴)² = 1.26 × 10⁻⁷ m². (c) Rearranging R = ρL / A gives L = R A / ρ = (40 × 1.257 × 10⁻⁷) / (1.10 × 10⁻⁶) = 4.57 m ≈ 4.6 m.",
        markScheme: [
          {
            point: "Calculates required resistance R = 120² / 360 = 40 Ω.",
            keywords: ["40 ω", "40"],
          },
          {
            point: "Halves diameter to obtain radius r = 0.20 mm = 2.0 × 10⁻⁴ m (or uses A = πd² / 4 with d = 4.0 × 10⁻⁴ m).",
            keywords: ["0.20 mm","2.0 × 10⁻⁴","halving","d²/4","4.0 × 10⁻⁴"],
          },
          {
            point: "Computes cross-sectional area A = πr² = 1.26 × 10⁻⁷ m² (accept 1.25–1.26 × 10⁻⁷).",
            keywords: ["1.26", "1.257", "1.25"],
          },
          {
            point: "Rearranges L = RA/ρ to obtain 4.6 m (accept 4.57 m).",
            keywords: ["4.6 m", "4.57"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No correct formula applications." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds R = 40 Ω accurately but errs on diameter-to-radius or mm²-to-m² unit conversion." },
          { band: "3", marks: [3, 3], descriptor: "Correct R and area with minor arithmetic or rounding slip in final length." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Clean, error-free multi-step derivation yielding 40 Ω, 1.26 × 10⁻⁷ m², and 4.6 m.",
          },
        ],
        commonError:
          "Plugging the diameter 0.40 mm directly into {{A = π r^2}} (producing an area and wire length 4 times too large), or converting mm² to m² using {{10^(-3)}} instead of {{10^(-6)}}.",
      },
      {
        id: "b2-circuits-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Quantitative voltage redistribution when a parallel branch opens",
        question:
          "Three identical lamps X, Y, and Z (each of constant resistance {{R}}) are connected to an ideal 12.0 V battery: lamp X is in series with a parallel pair consisting of lamps Y and Z. A switch S sits in series with lamp Z only. Analyse quantitatively how the potential difference across lamps X and Y — and hence their brightnesses — change when switch S is opened.",
        marks: 4,
        hints: [
          "Find equivalent resistance first with S closed ({{R + R/2 = 1.5 R}}) and compute the voltages across X and the parallel block.",
          "Next open S so only X and Y remain in series ({{2 R}}) and recalculate both voltages.",
        ],
        modelAnswer:
          "With switch S closed, lamps Y and Z in parallel have resistance R / 2, making total circuit resistance 1.5R. The 12.0 V supply divides in the ratio R : 0.5R (2 : 1), placing 8.0 V across X and 4.0 V across both Y and Z. Opening switch S removes branch Z, increasing total resistance to 2R and reducing main current. Identical lamps X and Y now split 12.0 V evenly to 6.0 V each. Therefore lamp X dims (p.d. drops from 8.0 V to 6.0 V) while lamp Y brightens noticeably (p.d. rises from 4.0 V to 6.0 V).",
        markScheme: [
          {
            point: "With S closed, calculates equivalent resistance 1.5R, giving 8.0 V across X and 4.0 V across Y (and Z).",
            keywords: ["1.5r", "8.0 v", "4.0 v"],
          },
          {
            point: "Opening S increases total resistance to 2R, reducing total supply current.",
            keywords: ["2r", "reducing main current", "increasing total resistance"],
          },
          {
            point: "With S open, X and Y share 12.0 V equally, giving 6.0 V across each.",
            keywords: ["6.0 v", "evenly", "equally"],
          },
          {
            point: "Concludes lamp X becomes dimmer (8.0 V → 6.0 V) while lamp Y becomes brighter (4.0 V → 6.0 V).",
            keywords: ["lamp x dims", "lamp y brightens", "x becomes dimmer", "y becomes brighter"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Invalid resistance or voltage predictions." },
          { band: "1–2", marks: [1, 2], descriptor: "Qualitatively predicts brightness directions without quantitative voltage values." },
          { band: "3", marks: [3, 3], descriptor: "Correct voltages before and after with minor omission linking p.d. to brightness." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Full quantitative analysis (8.0 V / 4.0 V → 6.0 V / 6.0 V) clearly justifying why X dims while Y brightens.",
          },
        ],
        commonError:
          "Assuming that disconnecting branch Z makes both remaining lamps brighter, or assuming lamp Y stays at 4.0 V because it used to be in parallel with Z.",
      },
      {
        id: "b2-circuits-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "series-parallel-kirchhoff",
        strategy: "Two-loop Kirchhoff nodal analysis with a charging branch",
        question:
          "Three parallel branches connect node A to node B (earthed at 0 V). Branch 1 contains an ideal 12.0 V cell (positive terminal toward A) in series with a 3.0 Ω resistor. Branch 2 contains an ideal 6.0 V cell (positive terminal toward A) in series with a 6.0 Ω resistor. Branch 3 consists of a single 6.0 Ω load resistor. Using Kirchhoff's laws, calculate the potential difference across the 6.0 Ω load resistor, determine the magnitude and direction of current in all three branches, and verify Kirchhoff's junction rule at node A.",
        marks: 5,
        hints: [
          "Let the potential at node A be {{V}}. Express the currents leaving A through all three branches and set their sum to zero.",
          "Check the sign of {{V - 6.0}} once you find {{V}} — does the 6.0 V cell discharge into A or get charged from A?",
        ],
        modelAnswer:
          "Applying Kirchhoff's first law at node A (potential V relative to B at 0 V), currents leaving A sum to zero: (V − 12.0) / 3.0 + (V − 6.0) / 6.0 + V / 6.0 = 0. Multiplying by 6.0 yields 2(V − 12.0) + (V − 6.0) + V = 0, so 4V = 30.0 and V = 7.5 V across the 6.0 Ω load. Branch currents are: Branch 1 delivers I_1 = (12.0 − 7.5) / 3.0 = 1.5 A INTO node A; Branch 2 carries I_2 = (7.5 − 6.0) / 6.0 = 0.25 A OUT of node A into the 6.0 V cell's positive terminal (charging it); Branch 3 carries I_3 = 7.5 / 6.0 = 1.25 A OUT of node A toward B. Junction check at A: current entering (1.5 A) equals current leaving (0.25 + 1.25 = 1.5 A), confirming charge conservation.",
        markScheme: [
          {
            point: "Sets up valid Kirchhoff junction/loop equations linking V (or branch currents).",
            keywords: ["sum to zero", "4v = 30", "v - 12.0"],
          },
          {
            point: "Solves accurately for load potential difference V = 7.5 V.",
            keywords: ["7.5 v", "7.5"],
          },
          {
            point: "Calculates Branch 1 current as 1.5 A flowing into node A.",
            keywords: ["1.5 a"],
          },
          {
            point: "Calculates Branch 2 current as 0.25 A into the 6.0 V cell (out of A) and Branch 3 current as 1.25 A out of A.",
            keywords: ["0.25 a", "1.25 a", "charging"],
          },
          {
            point: "Verifies KCL at node A: 1.5 A entering = 0.25 A + 1.25 A leaving.",
            keywords: ["0.25 + 1.25", "charge conservation", "current entering"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Invalid Kirchhoff equations or attempts simple parallel reduction ignoring the cells." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes valid Kirchhoff equations with algebraic error preventing correct V = 7.5 V." },
          { band: "3–4", marks: [3, 4], descriptor: "Finds V = 7.5 V and branch magnitudes accurately, minor error in direction of the 0.25 A branch or missing KCL check." },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete solution: V = 7.5 V, all three currents (1.5 A in; 0.25 A charging out; 1.25 A load out), and explicit KCL verification.",
          },
        ],
        commonError:
          "Assuming both cells necessarily discharge into node A — because {{V_A = 7.5}} V exceeds 6.0 V, current is actually forced backward into the 6.0 V cell.",
      },
      {
        id: "b2-circuits-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "emf-internal-resistance",
        strategy: "Linearising ε = I(R + r) into 1/I against R and analysing meter offset",
        question:
          "A student determines the EMF {{ε}} and internal resistance {{r}} of a cell using only an ideal ammeter and a variable resistance box {{R}} (no voltmeter). Starting from {{ε = I(R + r)}}, derive a linear equation plotting {{1 / I}} on the vertical axis against {{R}} on the horizontal axis, state how {{ε}} and {{r}} are extracted from the graph, and explain how a non-ideal ammeter of small resistance {{R_A}} affects the plotted line.",
        marks: 4,
        hints: [
          "Divide both sides of {{ε = I(R + r)}} by {{I ε}} so {{1 / I}} is isolated on the left.",
          "Add {{R_A}} in series with {{r}} and inspect which term of {{y = m x + c}} changes.",
        ],
        modelAnswer:
          "Rearranging ε = I(R + r) by dividing by I ε gives the straight-line form 1 / I = (1 / ε) R + r / ε. Comparing with y = mx + c shows the gradient equals 1 / ε, so EMF is found from the reciprocal of the gradient (ε = 1 / gradient). The vertical intercept equals r / ε, so internal resistance is obtained from r = ε × y-intercept (equivalently, the magnitude of the negative horizontal intercept equals r). Including a real ammeter of resistance R_A changes the equation to 1 / I = (1 / ε) R + (r + R_A) / ε, shifting the line vertically upward by R_A / ε (overestimating r by R_A) while keeping the gradient 1 / ε and hence ε completely unchanged.",
        markScheme: [
          {
            point: "Derives the linear equation 1 / I = (1 / ε) R + r / ε.",
            keywords: ["1 / ε", "r / ε", "(1 / ε) r"],
          },
          {
            point: "States EMF equals reciprocal of gradient (ε = 1 / gradient).",
            keywords: ["reciprocal of the gradient", "1 / gradient"],
          },
          {
            point: "States internal resistance equals ε × y-intercept (or magnitude of negative x-intercept).",
            keywords: ["y-intercept", "horizontal intercept", "ε × y-intercept"],
          },
          {
            point: "Explains R_A shifts the intercept upward (overestimating r by R_A) while leaving gradient 1/ε unchanged.",
            keywords: ["overestimating r", "shifting the line", "completely unchanged", "upward"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Fails to rearrange ε = I(R + r) linearly." },
          { band: "1–2", marks: [1, 2], descriptor: "Correct linear rearrangement OR identifies gradient/intercept partially." },
          { band: "3", marks: [3, 3], descriptor: "Accurate linear form and extraction of ε and r, incomplete analysis of R_A." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Clean derivation of 1/I vs R, exact extraction of ε and r, and sharp systematic-error analysis for R_A.",
          },
        ],
        commonError:
          "Reading the vertical intercept directly as internal resistance {{r}} instead of multiplying by {{ε}}, or forgetting to take the reciprocal of the gradient to find {{ε}}.",
      },
      {
        id: "b2-circuits-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "emf-internal-resistance",
        strategy: "Series versus parallel cell packs for small vs large external loads",
        question:
          "Two identical cells, each of EMF 1.5 V and internal resistance 1.0 Ω, are used to drive an external resistor {{R}}. Calculate the current through {{R}} when the cells are wired in series versus in parallel for (a) {{R = 0.20}} Ω and (b) {{R = 10.0}} Ω, and state the general condition deciding which wiring delivers the larger current.",
        marks: 4,
        hints: [
          "Write down equivalent EMF and internal resistance for series ({{3.0}} V, {{2.0}} Ω) and parallel ({{1.5}} V, {{0.50}} Ω).",
          "Evaluate {{I = ε_(\"tot\") / (R + r_(\"tot\"))}} in all four cases and notice how {{R}} compares with single-cell {{r = 1.0}} Ω.",
        ],
        modelAnswer:
          "Wired in series, the two cells give equivalent EMF 3.0 V and internal resistance 2.0 Ω; wired in parallel, they give equivalent EMF 1.5 V and internal resistance 0.50 Ω. (a) For R = 0.20 Ω: series delivers I_s = 3.0 / (2.0 + 0.20) = 1.36 A, whereas parallel delivers I_p = 1.5 / (0.50 + 0.20) = 2.14 A (parallel wins). (b) For R = 10.0 Ω: series delivers I_s = 3.0 / (2.0 + 10.0) = 0.25 A, whereas parallel delivers I_p = 1.5 / (0.50 + 10.0) = 0.14 A (series wins). In general, parallel wiring produces larger current when R < r (reducing internal resistance dominates), whereas series wiring wins when R > r (boosting EMF dominates).",
        markScheme: [
          {
            point: "Determines pack parameters: series (3.0 V, 2.0 Ω) and parallel (1.5 V, 0.50 Ω).",
            keywords: ["3.0 v", "2.0 ω", "0.50 ω"],
          },
          {
            point: "For R = 0.20 Ω, calculates 1.36 A (series) vs 2.14 A (parallel).",
            keywords: ["1.36", "2.14"],
          },
          {
            point: "For R = 10.0 Ω, calculates 0.25 A (series) vs 0.14 A (parallel).",
            keywords: ["0.25", "0.14"],
          },
          {
            point: "States general criterion: parallel delivers more current when R < r, series when R > r.",
            keywords: ["r < r", "r > r", "internal resistance dominates", "boosting emf"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect series/parallel cell combinations." },
          { band: "1–2", marks: [1, 2], descriptor: "Correct pack parameters and partial current calculations." },
          { band: "3", marks: [3, 3], descriptor: "All four currents accurately calculated without stating the general R vs r criterion." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Exact pack parameters, all four currents, and clear physical rule contrasting R < r against R > r.",
          },
        ],
        commonError:
          "Assuming series wiring always produces a bigger current because EMF doubles, ignoring that series wiring simultaneously doubles internal resistance.",
      },
      {
        id: "b2-circuits-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "potential-dividers-sensors",
        strategy: "Microscopic contrast between metallic conductors and NTC semiconductors",
        question:
          "Explain microscopically why the electrical resistance of a metallic wire increases as its temperature rises, whereas the electrical resistance of an NTC semiconductor thermistor decreases steeply over the same temperature increase.",
        marks: 4,
        hints: [
          "Compare two competing microscopic factors in both materials: lattice ion vibration amplitude and free charge carrier density {{n}}.",
          "Explicitly address what happens to lattice vibrations in the NTC thermistor too!",
        ],
        modelAnswer:
          "In a metallic conductor, the number density of free conduction electrons remains virtually constant when heated, while positive lattice ions vibrate with larger amplitude. Larger ionic oscillations shorten the electrons' mean free path and cause more frequent scattering collisions, raising resistance. In an NTC semiconductor, lattice vibrations also grow when warmed, but thermal energy simultaneously frees exponentially more bound electrons into the conduction band. This massive surge in free charge carrier density n overwhelmingly outweighs the increased lattice scattering, causing overall resistance to fall sharply.",
        markScheme: [
          {
            point: "In a metal, free electron density stays constant while heating increases positive lattice ion vibration amplitude.",
            keywords: ["virtually constant", "larger amplitude", "lattice ions vibrate"],
          },
          {
            point: "More frequent electron–ion collisions shorten mean free path, increasing metallic resistance.",
            keywords: ["mean free path", "collisions", "scattering"],
          },
          {
            point: "In an NTC semiconductor, heating excites exponentially more electrons into the conduction band (large rise in n).",
            keywords: ["conduction band", "exponentially", "surge in free charge carrier"],
          },
          {
            point: "This surge in carrier density n outweighs extra lattice scattering, so resistance falls sharply.",
            keywords: ["outweighs", "fall sharply", "overwhelmingly"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Incorrect microscopic model (e.g. claiming thermistor atoms vibrate less when heated)." },
          { band: "1–2", marks: [1, 2], descriptor: "Explains metal lattice collisions accurately OR mentions extra carriers in thermistors without comparing both effects." },
          { band: "3", marks: [3, 3], descriptor: "Clear microscopic physics for both materials, minor omission on carrier density outweighing scattering." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Thorough side-by-side microscopic explanation addressing constant metallic n, lattice scattering, semiconductor carrier surge, and why carrier growth dominates.",
          },
        ],
        commonError:
          "Stating that an NTC thermistor's resistance drops upon heating because its atoms vibrate less — lattice vibrations actually increase in both metals and semiconductors.",
      },
      {
        id: "b2-circuits-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "potential-dividers-sensors",
        strategy: "Contrasting open-circuit and short-circuit voltmeter diagnostic signatures",
        question:
          "Three identical 100 Ω resistors {{R_1}}, {{R_2}}, and {{R_3}} are wired in series across an ideal 12.0 V supply. Predict and explain the readings an ideal voltmeter will show across {{R_1}}, {{R_2}}, and {{R_3}} under two separate single-fault conditions: (a) resistor {{R_2}} fails into an open circuit, and (b) resistor {{R_2}} develops a zero-resistance short circuit.",
        marks: 4,
        hints: [
          "In normal operation each resistor drops 4.0 V. Ask first what happens to loop current {{I}} in each fault.",
          "Apply {{V = I R}} across intact components and Kirchhoff's loop rule across the faulty component.",
        ],
        modelAnswer:
          "(a) When R_2 breaks into an open circuit, charge flow halts completely so current drops to 0 A everywhere. Across intact R_1 and R_3, V = IR gives 0 × 100 = 0 V each. By Kirchhoff's loop rule, the entire 12.0 V EMF appears across the open gap at R_2. (b) When R_2 develops a short circuit, the zero-resistance bypass forces V_2 = 0 V directly. Total circuit resistance shrinks from 300 Ω to 200 Ω, raising current from 40 mA to 60 mA so R_1 and R_3 divide 12.0 V equally, each rising from 4.0 V to 6.0 V.",
        markScheme: [
          {
            point: "Open circuit at R_2 stops all current (0 A), making voltmeter readings across intact R_1 and R_3 equal 0 V.",
            keywords: ["0 a", "halts completely", "0 v each"],
          },
          {
            point: "By Kirchhoff's loop rule, full 12.0 V supply EMF appears across open-circuited R_2.",
            keywords: ["entire 12.0 v", "loop rule", "open gap"],
          },
          {
            point: "Short circuit forces 0 V across R_2 and reduces total resistance from 300 Ω to 200 Ω.",
            keywords: ["v_2 = 0 v", "200 ω", "300 ω"],
          },
          {
            point: "Increased current raises p.d. across both R_1 and R_3 equally to 6.0 V (up from 4.0 V).",
            keywords: ["6.0 v", "60 ma", "4.0 v to 6.0 v"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Reverses open-circuit and short-circuit voltmeter signatures." },
          { band: "1–2", marks: [1, 2], descriptor: "Correctly analyses either the open circuit OR the short circuit." },
          { band: "3", marks: [3, 3], descriptor: "Correct readings for both faults with brief justification of current/resistance change." },
          {
            band: "4",
            marks: [4, 4],
            descriptor: "Complete quantitative signatures (0 V / 12.0 V / 0 V vs 6.0 V / 0 V / 6.0 V) justified via V = IR and Kirchhoff's loop rule.",
          },
        ],
        commonError:
          "Mixing up the two fault signatures — claiming an open circuit reads 0 V while a short circuit reads 12.0 V.",
      },
      {
        id: "b2-circuits-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "potential-dividers-sensors",
        strategy: "Engineering trade-off between standby power loss and divider loading sag",
        question:
          "An engineer needs a 6.0 V reference voltage from an ideal 12.0 V battery using two equal resistors ({{R_1 = R_2 = R}}) in a potential divider. Three candidates are considered: Design X ({{R = 10}} Ω), Design Y ({{R = 1.0}} kΩ), and Design Z ({{R = 1.0}} MΩ). The reference will feed a sensor module of input resistance 10 kΩ connected across {{R_2}}. Calculate the unloaded standby power wasted in each divider, calculate the loaded output voltage across the 10 kΩ module for Designs Y and Z (and comment on Design X), and evaluate which candidate provides the best practical compromise.",
        marks: 6,
        hints: [
          "Compute unloaded standby power from {{P = V^2 / (2 R)}} for each candidate.",
          "For loading, combine {{R_2}} in parallel with 10 kΩ to find {{R_(\"eff\")}}, then apply {{V_(\"out\") = 12.0 * R_(\"eff\") / (R_1 + R_(\"eff\"))}}.",
          "Balance battery drain / heat dissipation against voltage stability under the 10 kΩ load.",
        ],
        modelAnswer:
          "Unloaded standby power P = V² / (2R) is: Design X (20 Ω total) wastes 12² / 20 = 7.2 W; Design Y (2.0 kΩ total) wastes 144 / 2000 = 72 mW; Design Z (2.0 MΩ total) wastes 144 / (2.0 × 10⁶) = 72 μW. Under the 10 kΩ load across R_2: Design X gives R_eff = 10 ∥ 10 000 ≈ 9.99 Ω and holds virtually exact 6.00 V; Design Y gives R_eff = (1.0 × 10) / 11 = 0.909 kΩ, yielding V_Y = 12.0 × 0.909 / 1.909 = 5.71 V (a modest 4.8% sag); Design Z gives R_eff = (1000 × 10) / 1010 = 9.90 kΩ, collapsing output to V_Z = 12.0 × 9.90 / 1009.9 ≈ 0.12 V. Design X delivers rock-solid voltage but burns an unacceptable 7.2 W of heat and drains batteries rapidly, while Design Z saves power but suffers catastrophic loading collapse because R_2 ≫ R_L. Design Y (1.0 kΩ, satisfying R_2 ≪ R_L by a 10:1 margin) is the optimal compromise, preserving voltage accuracy near 6.0 V at low 72 mW standby power.",
        markScheme: [
          {
            point: "Calculates unloaded standby power for Design X as 7.2 W.",
            keywords: ["7.2 w"],
          },
          {
            point: "Calculates unloaded standby powers for Design Y (72 mW) and Design Z (72 μW).",
            keywords: ["72 mw", "72 μw", "0.072 w"],
          },
          {
            point: "Calculates loaded output voltage for Design Y as 5.71 V (using R_eff = 0.909 kΩ).",
            keywords: ["5.71 v", "5.7 v", "0.909"],
          },
          {
            point: "Calculates loaded output voltage for Design Z as approximately 0.12 V (catastrophic sag).",
            keywords: ["0.12 v", "0.118", "collapse"],
          },
          {
            point: "Evaluates Design X as holding ~6.00 V accurately but wasting excessive heat/battery energy.",
            keywords: ["6.00 v", "unacceptable", "drains batteries", "burns"],
          },
          {
            point: "Justifies Design Y as the optimal compromise balancing modest 72 mW power against acceptable accuracy (R_2 ≪ R_L).",
            keywords: ["optimal compromise", "best", "10:1", "modest"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid power or loading calculations." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes standby powers OR identifies qualitative trade-off without loaded voltage calculations." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate standby powers and loaded voltages for Y and Z, brief or incomplete evaluation." },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "All quantitative figures exact (7.2 W, 72 mW, 72 μW; 6.00 V, 5.71 V, 0.12 V) synthesised into a decisive engineering justification selecting Design Y.",
            indicators: ["Explicitly links R_2 ≪ R_L stability rule against P = V²/(2R) battery drain"],
          },
        ],
        commonError:
          "Choosing the 1.0 MΩ divider solely to minimise battery drain without checking the loading condition {{R_2 ≪ R_L}}, which collapses the 6.0 V reference down to 0.12 V.",
      },
    ],
  },
];
