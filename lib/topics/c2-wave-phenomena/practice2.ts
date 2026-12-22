import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — Refraction, Interference, Standing Waves & Redshift (SL)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-p3",
    title: "Written Set 3 — Refraction, Interference, Standing Waves & Redshift (SL)",
    level: "SL",
    questions: [
      {
        id: "c2-wave-phenomena-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Wavefront pivoting at a refractive boundary",
        marks: 2,
        question:
          "Explain, in terms of wave speed and wavefront geometry, why a ray of light bends toward the normal when it enters a flat glass block obliquely from air.",
        hints: [
          "Compare the wave speed of the side of a wavefront that enters the glass first with the side still travelling in air.",
          "Remember that rays are always drawn perpendicular to wavefronts.",
        ],
        modelAnswer:
          "As each oblique wavefront crosses into optically denser glass, the portion striking the glass first slows down while the portion still in air continues at higher speed. This unequal speed pivots the wavefront closer to parallel with the glass boundary, swinging the perpendicular ray closer to the normal.",
        markScheme: [
          {
            point: "The edge of the wavefront entering glass first slows down while the part still in air keeps moving faster.",
            keywords: ["enters", "slows down", "higher speed", "faster"],
          },
          {
            point: "The wavefront pivots more parallel to the boundary, swinging the perpendicular ray closer to the normal.",
            keywords: ["pivots", "parallel to the boundary", "perpendicular ray"],
          },
        ],
        commonError:
          "Stating that light bends because its frequency decreases inside glass, rather than explaining that one side of each wavefront slows down first while frequency stays constant.",
      },
      {
        id: "c2-wave-phenomena-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Converting surface angle to normal angle before Snell's law",
        marks: 3,
        question:
          "A monochromatic laser of vacuum wavelength {{588}} nm travels through air ({{n_1 = 1.00}}) and meets the flat top of a quartz block ({{n_2 = 1.47}}) at an angle of {{28.0°}} to the quartz surface. Taking {{c = 3.00 * 10^8}} m s⁻¹, calculate (a) the angle of refraction inside the quartz, (b) the wave speed in quartz, and (c) the wavelength inside the quartz.",
        hints: [
          "Convert the surface angle ({{28.0°}}) into the angle of incidence measured to the normal ({{θ_1 = 90.0° - 28.0°}}).",
          "Apply {{n_1 sin θ_1 = n_2 sin θ_2}} in degree mode for part (a).",
          "Use {{v = c / n_2}} and {{λ_2 = λ_1 / n_2}} (since frequency is unchanged) for parts (b) and (c).",
        ],
        modelAnswer:
          "(a) Measured to the normal, the angle of incidence is {{θ_1 = 90.0° - 28.0° = 62.0°}}. Applying Snell's law gives {{1.00 sin 62.0° = 1.47 sin θ_2}}, so {{sin θ_2 = 0.8829 / 1.47 = 0.6006}} and {{θ_2 = 36.9°}}. (b) Inside quartz, the wave speed is {{v = c / n_2 = (3.00 * 10^8) / 1.47 = 2.04 * 10^8}} m s⁻¹. (c) Since frequency remains constant across the boundary, the wavelength shrinks to {{λ_2 = 588 / 1.47 = 400}} nm.",
        markScheme: [
          {
            point: "Finds the angle of incidence (to the normal) θ₁ = 62.0° and uses Snell's law to obtain θ₂ = 36.9°.",
            keywords: ["62.0°", "36.9°", "0.6006"],
          },
          {
            point: "Calculates wave speed in quartz v = c / n₂ = 2.04 × 10⁸ m s⁻¹.",
            keywords: ["2.04", "2.04e8"],
          },
          {
            point: "Calculates shortened wavelength in quartz λ₂ = 588 / 1.47 = 400 nm.",
            keywords: ["400 nm", "= 400"],
          },
        ],
        commonError:
          "Substituting the surface angle 28.0° directly into Snell's law instead of subtracting from 90° to get the angle to the normal (62.0°).",
      },
      {
        id: "c2-wave-phenomena-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Critical angle and comparing rays below vs above θ_c",
        marks: 3,
        question:
          "A diver shines a waterproof torch upward from beneath the surface of a calm freshwater lake ({{n_w = 1.33}}) toward the air above ({{n_a = 1.00}}). Determine the critical angle at the water–air surface, and state what happens to rays striking the surface at {{40.0°}} and {{55.0°}} to the normal.",
        hints: [
          "Check that light travels from denser to less dense ({{1.33 > 1.00}}), then compute {{sin θ_c = n_a / n_w}}.",
          "Compare {{40.0°}} and {{55.0°}} separately against your calculated {{θ_c}}.",
        ],
        modelAnswer:
          "Because light moves from optically denser water into air, a critical angle exists: {{sin θ_c = 1.00 / 1.33 = 0.7519}}, giving {{θ_c = 48.8°}}. At {{40.0°}} (less than {{48.8°}}), the ray partially reflects and refracts out into the air, bending away from the normal to {{θ_2 = 58.8°}}. At {{55.0°}} (greater than {{48.8°}}), no refracted ray exists and the light undergoes total internal reflection back into the lake at {{55.0°}}.",
        markScheme: [
          {
            point: "Calculates critical angle sin θ_c = 1.00 / 1.33 = 0.752, giving θ_c = 48.8°.",
            keywords: ["48.8°", "48.8", "0.7519"],
          },
          {
            point: "At 40.0° (< θ_c), the ray refracts out into the air, bending away from the normal (the angle 58.8° and the weak partial reflection are not needed for the mark).",
            keywords: ["away from the normal","58.8°","58.7°","refracts out","refracts into the air"],
          },
          {
            point: "At 55.0° (> θ_c), the ray undergoes total internal reflection (100% reflected back into water).",
            keywords: ["total internal reflection", "no refracted ray", "back into the lake"],
          },
        ],
        commonError:
          "Inverting the ratio as sin θ_c = 1.33 / 1.00 (which has no real arcsin) or assuming some light still escapes at 55.0°.",
      },
      {
        id: "c2-wave-phenomena-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Coherence and single-source double-slit illumination",
        marks: 3,
        question:
          "Explain why two separate, identical monochromatic sodium lamps placed side by side do not produce a visible stationary interference pattern on a nearby screen, and explain how Young's double-slit setup solves this problem.",
        hints: [
          "Focus on the phase relationship between light emitted by two independent atomic sources.",
          "Explain what happens to bright and dark fringes when the phase difference jumps randomly.",
          "Describe how illuminating both slits from one common source establishes coherence.",
        ],
        modelAnswer:
          "Two independent sodium lamps emit wave trains with random, rapidly shifting phase differences, making them incoherent sources. Although superposition occurs at every instant, the positions of maxima and minima jump randomly billions of times per second and average out to uniform illumination on the screen. Young's apparatus illuminates both parallel slits using wavefronts from a single monochromatic source, ensuring both slits oscillate with the same frequency and a strictly constant phase difference (coherence) so stationary fringes form.",
        markScheme: [
          {
            point: "Independent lamps are incoherent because their relative phase difference varies randomly over time.",
            keywords: ["incoherent", "random", "phase differences"],
          },
          {
            point: "Rapid random shifting of maxima and minima averages out to uniform illumination.",
            keywords: ["uniform illumination", "average out", "averages out"],
          },
          {
            point: "Young's setup illuminates both slits with a single monochromatic source, maintaining a constant phase difference.",
            keywords: ["single monochromatic source", "constant phase difference", "coherence"],
          },
        ],
        commonError:
          "Claiming two identical lamps fail to interfere because they emit different wavelengths, rather than identifying random phase jumps (incoherence).",
      },
      {
        id: "c2-wave-phenomena-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "refraction-diffraction-double-slit",
        strategy: "Dark-fringe location and double-slit immersion in oil",
        marks: 4,
        question:
          "Blue-green laser light of wavelength {{480}} nm illuminates two slits separated by {{0.32}} mm, forming interference fringes on a screen {{2.40}} m away in air. (a) Calculate the distance from the central bright fringe to the 3rd dark fringe on one side. (b) The entire apparatus is submerged in clear oil of refractive index {{1.20}}. Calculate the new adjacent bright-fringe spacing and explain why the fringes move closer together.",
        hints: [
          "First find the bright-fringe spacing {{s = (λ D) / d}} in air.",
          "Carefully count the dark fringes from the centre: 1st dark at {{0.5s}}, 2nd dark at {{1.5s}}, 3rd dark at {{2.5s}}.",
          "In oil, frequency stays constant so wavelength shrinks by {{1 / n}}; link this to {{s = (λ D) / d}}.",
        ],
        modelAnswer:
          "(a) In air, the bright-fringe spacing is {{s = (λ D) / d = (480 * 10^(-9) * 2.40) / (0.32 * 10^(-3)) = 3.60 * 10^(-3)}} m = {{3.60}} mm. Counting outward from the central maximum, the 1st, 2nd, and 3rd dark fringes sit at {{0.5s}}, {{1.5s}}, and {{2.5s}}, so the 3rd dark fringe lies at {{2.5 * 3.60 = 9.00}} mm. (b) Inside oil of index {{1.20}}, wave frequency remains fixed while speed drops, shortening the wavelength to {{λ_oil = 480 / 1.20 = 400}} nm. Because {{s = (λ D) / d}} is directly proportional to wavelength, the fringe spacing shrinks proportionally to {{3.60 / 1.20 = 3.00}} mm.",
        markScheme: [
          {
            point: "Calculates bright-fringe spacing in air s = λD / d = 3.60 mm.",
            keywords: ["3.60 mm", "3.6 mm"],
          },
          {
            point: "Locates 3rd dark fringe at 2.5 s = 9.00 mm from centre.",
            keywords: ["2.5 s", "9.00 mm", "9.0 mm"],
          },
          {
            point: "Calculates shortened oil fringe spacing s_oil = 3.60 / 1.20 = 3.00 mm (from λ_oil = 400 nm).",
            keywords: ["3.00 mm", "3.0 mm", "400 nm"],
          },
          {
            point: "Explains that constant frequency and lower speed shorten λ inside oil, reducing s = λD / d.",
            keywords: ["frequency remains fixed", "shortening the wavelength", "directly proportional to wavelength"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid interference calculation or refractive explanation." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds air fringe spacing correctly but miscounts the 3rd dark fringe (e.g. 3.5 s) or omits oil wavelength reasoning.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately computes 3.60 mm, 9.00 mm, and 3.00 mm and links constant frequency to reduced λ and tighter fringe spacing.",
          },
        ],
        commonError:
          "Placing the 3rd dark fringe at 3.5 s (12.6 mm) instead of 2.5 s (9.00 mm), or multiplying fringe spacing by 1.20 instead of dividing.",
      },
      {
        id: "c2-wave-phenomena-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "standing-waves-resonance",
        strategy: "String harmonic wavelength, wave speed, and tension T = μ v²",
        marks: 4,
        question:
          "A steel string of length {{0.60}} m and total mass {{1.50}} g is fixed at both ends and vibrates in its 3rd harmonic at {{750}} Hz. Calculate (a) the standing-wave wavelength, (b) the distance between adjacent nodes, (c) the transverse wave speed on the string, and (d) the tension {{T}} in the string, using {{v = sqrt(T / μ)}} where {{μ}} is the mass per unit length.",
        hints: [
          "For a fixed string in harmonic {{n = 3}}, use {{λ_3 = (2L) / 3}} and remember adjacent nodes are {{λ / 2}} apart.",
          "Calculate wave speed from {{v = f λ_3}}.",
          "Convert total mass to kg and divide by length {{0.60}} m to get linear mass density {{μ}} before using {{T = μ v^2}}.",
        ],
        modelAnswer:
          "(a) For the 3rd harmonic on a fixed string, {{λ_3 = (2L) / 3 = (2 * 0.60) / 3 = 0.40}} m. (b) Adjacent nodes are separated by half a wavelength: {{λ_3 / 2 = 0.20}} m. (c) Transverse wave speed is {{v = f λ_3 = 750 * 0.40 = 300}} m s⁻¹. (d) The linear mass density is {{μ = m / L = (1.50 * 10^(-3)) / 0.60 = 2.50 * 10^(-3)}} kg m⁻¹. Rearranging {{v = sqrt(T / μ)}} gives tension {{T = μ v^2 = 2.50 * 10^(-3) * 300^2 = 225}} N.",
        markScheme: [
          {
            point: "Calculates 3rd-harmonic wavelength λ₃ = 2L / 3 = 0.40 m.",
            keywords: ["0.40 m", "= 0.40"],
          },
          {
            point: "Calculates adjacent node spacing λ₃ / 2 = 0.20 m.",
            keywords: ["0.20 m", "= 0.20"],
          },
          {
            point: "Calculates wave speed v = fλ = 750 × 0.40 = 300 m s⁻¹.",
            keywords: ["300 m s", "= 300"],
          },
          {
            point: "Converts μ = m / L = 2.50 × 10⁻³ kg m⁻¹ and computes tension T = μv² = 225 N.",
            keywords: ["225 n", "= 225", "2.50 * 10^(-3)"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid standing-wave relationships applied." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes wavelength and node spacing or wave speed, with unit or μ conversion errors in tension.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clean chain from λ₃ = 0.40 m through node spacing 0.20 m and v = 300 m s⁻¹ to exact tension 225 N.",
          },
        ],
        commonError:
          "Substituting the total mass (1.50 g) directly as μ into T = μ v² without converting to kg and dividing by length L = 0.60 m.",
      },
      {
        id: "c2-wave-phenomena-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "standing-waves-resonance",
        strategy: "Deducing pipe type and length from consecutive resonances",
        marks: 4,
        question:
          "An acoustics student drives a uniform cylindrical air tube ({{v = 340}} m s⁻¹) with a variable-frequency speaker and records two consecutive resonant frequencies at {{340}} Hz and {{510}} Hz. (a) Deduce whether the tube is open–open or open–closed and find its fundamental frequency. (b) Calculate the length of the tube. (c) State both the displacement and pressure boundary conditions at each end of the tube.",
        hints: [
          "Simplify the ratio {{340 / 510}} to lowest whole numbers to see which harmonics are excited.",
          "Check whether an even harmonic appears—can an open–closed pipe produce an even harmonic?",
          "Recall how displacement nodes/antinodes correspond oppositely to pressure nodes/antinodes at open ends.",
        ],
        modelAnswer:
          "(a) The ratio of the consecutive resonances is {{340 / 510 = 2 / 3}}, showing the 2nd and 3rd harmonics. Because an even harmonic (the 2nd) is present, the tube must be open–open. For an open–open tube, consecutive harmonics differ by the fundamental frequency: {{f_1 = 510 - 340 = 170}} Hz. (b) Using {{f_1 = v / (2L)}} gives {{L = 340 / (2 * 170) = 1.00}} m. (c) Both open ends are displacement antinodes (air oscillates freely with maximum amplitude) and pressure nodes (pressure remains fixed at atmospheric pressure).",
        markScheme: [
          {
            point: "Identifies ratio 340 : 510 = 2 : 3 and deduces open–open pipe because an even harmonic is present.",
            keywords: ["2 / 3", "2nd and 3rd", "even harmonic"],
          },
          {
            point: "Finds fundamental frequency f₁ = 510 − 340 = 170 Hz.",
            keywords: ["170 hz", "= 170"],
          },
          {
            point: "Calculates tube length L = v / (2 f₁) = 340 / 340 = 1.00 m.",
            keywords: ["1.00 m", "1.0 m", "= 1"],
          },
          {
            point: "States that both open ends are displacement antinodes and pressure nodes.",
            keywords: ["displacement antinodes", "pressure nodes", "atmospheric pressure"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid deduction of pipe type or length." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies open–open or finds f₁ = 170 Hz without justifying via harmonic ratio or giving correct end conditions.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Full harmonic-ratio deduction (2:3 → open–open), exact f₁ = 170 Hz and L = 1.00 m, plus paired displacement antinode / pressure node conditions.",
          },
        ],
        commonError:
          "Assuming the lower listed frequency (340 Hz) must be the fundamental, which yields half the true pipe length (0.50 m).",
      },
      {
        id: "c2-wave-phenomena-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "standing-waves-resonance",
        strategy: "Contrasting light, critical, and heavy damping regimes",
        marks: 4,
        question:
          "Compare and contrast light damping, critical damping, and heavy damping for a mechanical oscillator displaced and released from rest, and justify which regime is engineered into an analogue voltmeter pointer.",
        hints: [
          "Describe what happens to amplitude and oscillation in all three regimes (note one similarity as well as differences).",
          "Distinguish carefully between critical damping and heavy damping in terms of return time.",
          "Explain what a user needs an analogue meter needle to do when voltage changes.",
        ],
        modelAnswer:
          "All three damping regimes dissipate mechanical energy through resistive forces so the oscillator eventually settles at equilibrium. Under light damping (underdamping), the oscillator swings back and forth past equilibrium with exponentially decaying amplitude over many cycles. Under heavy damping (overdamping), no oscillation occurs, but the system creeps slowly back to rest. Critical damping returns the displaced oscillator to equilibrium in the shortest possible time without overshooting or oscillating. Analogue voltmeters use critical damping so the pointer moves rapidly to the exact reading and stops dead without bouncing or lagging sluggishly.",
        markScheme: [{"point":"Any one similarity, e.g. in all three, resistive forces take energy from the oscillator and it ends at rest at equilibrium.","keywords":["dissipate mechanical energy","resistive forces","lose energy","loses energy","energy is lost"]},{"point":"Light damping oscillates with decreasing amplitude, whereas heavy damping returns slowly without oscillating.","keywords":["exponentially decaying","decreasing amplitude","amplitude decreases","amplitude gets smaller","creeps slowly","returns slowly"]},{"point":"Critical damping returns to equilibrium in the shortest possible time without overshooting or oscillating.","keywords":["shortest possible time","shortest time","quickest","without overshooting","no overshoot"]},{"point":"The voltmeter uses critical damping, so the needle settles quickly on the reading without swinging past it or creeping up to it slowly.","keywords":["settles rapidly","settles quickly","without bouncing","moves rapidly to the exact reading"]}],
        commonError:
          "Selecting heavy damping for an analogue meter needle, overlooking that overdamping makes the pointer creep too slowly for practical readings.",
      },
      {
        id: "c2-wave-phenomena-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Galactic blueshift calculation and local-group motion",
        marks: 4,
        question:
          "In a laboratory, a sodium absorption line lies at {{589.0}} nm. In the spectrum of the nearby Andromeda galaxy, this same line is measured at {{588.4}} nm. (a) State whether Andromeda is approaching or receding and explain why. (b) Calculate Andromeda's radial speed relative to Earth ({{c = 3.00 * 10^8}} m s⁻¹). (c) Explain why this observation does not contradict the cosmological redshift seen in very distant galaxies.",
        hints: [
          "Compare {{588.4}} nm with {{589.0}} nm: is the shift toward shorter (blue) or longer (red) wavelengths?",
          "Compute {{Δλ = 0.6}} nm and apply {{Δλ / λ_0 ≈ v / c}}.",
          "Contrast nearby gravitationally bound galaxies with very distant galaxies carried by cosmic expansion.",
        ],
        modelAnswer:
          "(a) Andromeda is approaching Earth because its observed wavelength ({{588.4}} nm) is shorter than the laboratory wavelength ({{589.0}} nm), indicating a blueshift (higher observed frequency). (b) Using {{Δλ / λ_0 ≈ v / c}} with {{Δλ = 589.0 - 588.4 = 0.6}} nm gives {{v = 3.00 * 10^8 * (0.6 / 589.0) = 3.06 * 10^5}} m s⁻¹, which is {{3 * 10^5}} m s⁻¹ (about {{300}} km s⁻¹) to the 1 significant figure that {{Δλ = 0.6}} nm allows. (c) At relatively small intergalactic separations within our Local Group, mutual gravitational attraction between the Milky Way and Andromeda overcomes the small local expansion rate, whereas at vast cosmological distances the expansion of the Universe dominates and produces cosmological redshift.",
        markScheme: [
          {
            point: "States Andromeda is approaching because observed wavelength is shorter (blueshift).",
            keywords: ["blueshift", "shorter than the laboratory", "approaching earth"],
          },
          {
            point: "Finds wavelength shift Δλ = 0.6 nm and substitutes into Δλ / λ₀ = v / c.",
            keywords: ["0.6 nm", "0.6 / 589", "= 0.6"],
          },
          {
            point: "Calculates radial speed v ≈ 3 × 10⁵ m s⁻¹ (accept 3.06 × 10⁵ or 3.1 × 10⁵ m s⁻¹, or the same in km s⁻¹; Δλ = 0.6 nm has only 1 s.f.).",
            keywords: ["3.06 * 10^5","3.06 × 10^5","306 km","3.1 * 10^5","3.1 × 10^5","3 * 10^5","3 × 10^5","3.0 × 10^5","300 km"],
          },
          {
            point: "Explains local gravitational attraction overcomes cosmic expansion for nearby galaxies, while expansion dominates at vast distances.",
            keywords: ["gravitational attraction", "expansion of the universe", "local group"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Doppler interpretation or speed calculation." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies blueshift/approach OR computes speed with minor slip, without addressing cosmological redshift.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correct blueshift diagnosis, correct radial speed (about 3 × 10⁵ m s⁻¹), and clear distinction between local gravitational motion and cosmological expansion.",
          },
        ],
        commonError:
          "Substituting the observed wavelength (588.4 nm) instead of the shift Δλ (0.6 nm) into Δλ / λ₀ = v / c, or confusing blueshift with recession.",
      },
      {
        id: "c2-wave-phenomena-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "standing-waves-resonance",
        strategy: "Thermal shift in pipe pitch and open–open node phase analysis",
        marks: 5,
        question:
          "A metal flute modelled as an open–open pipe of length {{0.75}} m is played first in a cold hall where sound speed is {{330}} m s⁻¹ and later in a warm auditorium where sound speed rises to {{346.5}} m s⁻¹ (ignore thermal expansion of the metal). (a) Calculate the fundamental frequency in each room and the percentage increase. (b) Explain why the fundamental wavelength inside the flute does not change when the air warms. (c) When the flute sounds its 2nd harmonic, determine the phase difference between air oscillations at {{0.10}} m and {{0.65}} m from one open end by locating the displacement nodes.",
        hints: [
          "For an open–open pipe, {{λ_1 = 2L = 1.50}} m and {{f_1 = v / (2L)}}.",
          "Think about what enforces the standing-wave wavelength inside a pipe: air temperature or boundary conditions?",
          "In the 2nd harmonic of an open–open pipe ({{λ_2 = L}}), displacement antinodes sit at {{0}}, {{L / 2}}, and {{L}} — where do the two displacement nodes sit?",
        ],
        modelAnswer:
          "(a) For an open–open pipe of length {{0.75}} m, {{λ_1 = 2L = 1.50}} m. In the cold hall, {{f_cold = 330 / 1.50 = 220}} Hz; in the warm auditorium, {{f_warm = 346.5 / 1.50 = 231}} Hz. The percentage increase is {{((231 - 220) / 220) * 100% = 5.0%}}. (b) The fundamental wavelength is strictly fixed by the pipe's physical length and open–open boundary conditions (displacement antinodes at both ends enforce {{λ_1 = 2L}}), so faster sound speed raises frequency rather than stretching {{λ_1}}. (c) In the 2nd harmonic ({{λ_2 = L = 0.75}} m), displacement antinodes sit at {{0}}, {{0.375}} m, and {{0.75}} m, placing the two displacement nodes at {{L / 4 = 0.1875}} m and {{3L / 4 = 0.5625}} m. Because {{0.10}} m and {{0.65}} m are separated by two nodes, the phase flips twice ({{2 π}}), so the air particles oscillate in phase (phase difference {{0}} rad).",
        markScheme: [
          {
            point: "Calculates cold fundamental frequency f_cold = 330 / 1.50 = 220 Hz.",
            keywords: ["220 hz", "= 220"],
          },
          {
            point: "Calculates warm fundamental frequency f_warm = 346.5 / 1.50 = 231 Hz and 5.0% increase.",
            keywords: ["231 hz", "5.0%", "5%"],
          },
          {
            point: "Explains boundary conditions (antinodes at both ends) lock λ₁ = 2L solely to pipe length.",
            keywords: ["strictly fixed", "boundary conditions", "enforce"],
          },
          {
            point: "Locates the two 2nd-harmonic displacement nodes at L/4 = 0.1875 m and 3L/4 = 0.5625 m.",
            keywords: ["0.1875", "0.5625", "l / 4"],
          },
          {
            point: "Concludes that crossing two nodes puts 0.10 m and 0.65 m in phase (0 rad).",
            keywords: ["in phase", "0 rad", "two nodes"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid open–open pipe physics or calculations." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes fundamental frequencies correctly but misses boundary-locked wavelength explanation or misplaces 2nd-harmonic nodes.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correct frequencies, percentage rise, and wavelength explanation, with partial node-phase analysis.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Exact 220 Hz, 231 Hz (+5.0%), crisp boundary-locked wavelength explanation, exact nodes at 0.1875 m and 0.5625 m, and 0 rad in-phase conclusion.",
          },
        ],
        commonError:
          "Placing the 2nd-harmonic nodes of an open–open pipe at the ends and midpoint (as on a fixed string) instead of at L / 4 and 3L / 4, which gives the wrong phase difference of π rad.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — Single-Slit Modulation, Gratings & Doppler (HL)
  // ===========================================================================
  {
    id: "c2-wave-phenomena-p4",
    title: "Written Set 4 — Single-Slit Modulation, Gratings & Quantitative Doppler (HL)",
    level: "HL",
    questions: [
      {
        id: "c2-wave-phenomena-p4-q01",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Single-slit central width, higher minima, and slit-width scaling",
        marks: 4,
        question:
          "Violet laser light ({{λ = 420}} nm) illuminates a narrow single slit of width {{b = 0.070}} mm and forms a diffraction pattern on a screen {{2.00}} m away. (a) Calculate the full linear width of the central maximum and the linear distance from the centre to the 3rd dark minimum. (b) Predict how both the central width and central peak intensity change if slit width {{b}} is doubled.",
        hints: [
          "Compute the 1st minimum position {{y_1 = (λ D) / b}} in metres, then double it for the full central width.",
          "For the 3rd dark minimum, multiply {{y_1}} by 3.",
          "When {{b}} doubles, check how {{2 λ D / b}} changes AND how both total transmitted power and screen concentration affect peak intensity.",
        ],
        modelAnswer:
          "(a) The first dark minimum sits at {{y_1 = (λ D) / b = (420 * 10^(-9) * 2.00) / (0.070 * 10^(-3)) = 12.0 * 10^(-3)}} m = {{12.0}} mm. The full linear width of the central maximum is {{2 y_1 = 24.0}} mm, and the 3rd dark minimum lies at {{y_3 = 3 y_1 = 36.0}} mm from the centre. (b) Doubling slit width {{b}} halves the central maximum width (to {{12.0}} mm) and increases the central peak intensity sharply (by a factor of 4, since twice as much light power passes through the wider slit and is focused into half the width).",
        markScheme: [{"point":"Calculates full central maximum width 2λD / b = 24.0 mm (from y₁ = 12.0 mm).","keywords":["24.0 mm","24 mm"]},{"point":"Calculates distance to 3rd dark minimum y₃ = 3λD / b = 36.0 mm.","keywords":["36.0 mm","36 mm"]},{"point":"Predicts that doubling b halves the width of the central maximum.","keywords":["halves","halved","half as wide","half the width"]},{"point":"Predicts that the central peak becomes more intense (the factor of 4 is not needed for the mark).","keywords":["increases the central peak intensity","intensity increases","more intense","brighter","factor of 4"]}],
        commonError:
          "Reporting the half-width y₁ = 12.0 mm as the full central maximum width, or assuming wider slits always make diffraction patterns wider.",
      },
      {
        id: "c2-wave-phenomena-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Modulated double-slit analysis for non-integer d / b",
        marks: 4,
        question:
          "A red laser ({{λ = 630}} nm) illuminates two parallel slits of centre-to-centre separation {{d = 0.21}} mm and individual slit width {{b = 0.060}} mm, projecting a modulated pattern onto a screen {{1.50}} m away. (a) Calculate the fine interference fringe spacing {{s}}. (b) Determine how many bright interference maxima appear strictly inside the central single-slit diffraction maximum. (c) Deduce the order number {{n}} of the first completely missing double-slit maximum.",
        hints: [
          "Calculate {{s = (λ D) / d}} using SI metres.",
          "Evaluate the ratio {{d / b}} and count every integer interference order satisfying {{|n| < d / b}}.",
          "For missing orders, solve {{n / m = d / b}} for the smallest positive integers {{n}} and {{m}}.",
        ],
        modelAnswer:
          "(a) The fine double-slit fringe spacing is {{s = (λ D) / d = (630 * 10^(-9) * 1.50) / (0.21 * 10^(-3)) = 4.50 * 10^(-3)}} m = {{4.50}} mm. (b) The slit ratio is {{d / b = 0.21 / 0.060 = 3.5}}. Every interference order satisfying {{|n| < 3.5}} sits strictly inside the central diffraction envelope: {{n = -3, -2, -1, 0, +1, +2, +3}}, giving 7 bright interference fringes. (c) A bright maximum is completely extinguished when {{n / m = d / b = 3.5 = 7 / 2}}. The first single-slit minimum ({{m = 1}}) lands at {{3.5}} (already a double-slit dark minimum), so the smallest integer match is {{m = 2}}, making {{n = 7}} the first completely missing bright order.",
        markScheme: [
          {
            point: "Calculates fine fringe spacing s = λD / d = 4.50 mm.",
            keywords: ["4.50 mm", "4.5 mm"],
          },
          {
            point: "Computes d / b = 3.5.",
            keywords: ["= 3.5", "3.5 ="],
          },
          {
            point: "Counts orders −3 through +3 (|n| < 3.5) to get 7 bright fringes inside the central envelope.",
            keywords: ["7 bright", "−3", "-3"],
          },
          {
            point: "Solves n / m = 7 / 2 (m = 2) to deduce n = 7 as the first completely missing order.",
            keywords: ["n = 7", "7 / 2", "m = 2"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid double-slit or modulation calculations." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds s = 4.50 mm and d / b = 3.5, but miscounts central fringes or rounds 3.5 for the missing order.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Exact s = 4.50 mm, 7 central fringes, and clear integer-ratio proof that order n = 7 is the first missing bright peak.",
          },
        ],
        commonError:
          "Rounding d / b = 3.5 to claim order 3 or order 4 is missing, overlooking that the 1st diffraction zero falls halfway between bright fringes 3 and 4.",
      },
      {
        id: "c2-wave-phenomena-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "single-slit-grating-hl",
        strategy: "Exact diffraction grating trigonometry y = D tan θ and floor(d / λ)",
        marks: 4,
        question:
          "A cyan laser ({{λ = 480}} nm) strikes a diffraction grating ruled with {{500}} lines mm⁻¹ at normal incidence. A flat screen stands {{1.20}} m behind the grating. (a) Calculate the diffraction angle of the 2nd-order principal maximum. (b) Without using the small-angle approximation, calculate the linear distance along the flat screen from the central spot to this 2nd-order spot. (c) Determine the highest integer order observable on a full semicircular screen.",
        hints: [
          "Convert 500 lines mm⁻¹ to lines m⁻¹, then invert to get slit spacing {{d}}.",
          "Solve {{n λ = d sin θ}} for {{θ_2}}, then use {{y_2 = D tan θ_2}} on the flat screen.",
          "For {{n_max}}, compute {{d / λ}} and round **down** to the nearest integer.",
        ],
        modelAnswer:
          "(a) The grating slit spacing is {{d = 1 / (5.00 * 10^5) = 2.00 * 10^(-6)}} m = {{2000}} nm. Applying {{n λ = d sin θ}} with {{n = 2}} gives {{sin θ_2 = (2 * 480) / 2000 = 0.480}}, so {{θ_2 = 28.7°}}. (b) On a flat screen {{1.20}} m away, exact right-triangle trigonometry gives {{y_2 = D tan θ_2 = 1.20 * tan 28.69° = 0.657}} m (or {{65.7}} cm). (c) Setting {{sin θ <= 1}} gives {{n <= d / λ = 2000 / 480 = 4.17}}. Rounding down yields a highest observable order of {{n_max = 4}} (since {{n = 5}} would require {{sin θ > 1}}).",
        markScheme: [
          {
            point: "Converts 500 lines mm⁻¹ to slit spacing d = 2.00 × 10⁻⁶ m (2000 nm).",
            keywords: ["2.00 * 10^(-6)", "2000 nm", "2.0 * 10^(-6)"],
          },
          {
            point: "Computes sin θ₂ = 0.480 and diffraction angle θ₂ = 28.7°.",
            keywords: ["28.7°", "0.480"],
          },
          {
            point: "Uses y₂ = D tan θ₂ (not small-angle) to obtain 0.657 m (or 65.7 cm).",
            keywords: ["0.657", "65.7", "tan"],
          },
          {
            point: "Divides d / λ = 4.17 and rounds down to deduce n_max = 4.",
            keywords: ["4.17", "n_max = 4", "rounding down"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid grating equation applied." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds d and θ₂ correctly, but uses small-angle formula y = nλD/d or mishandles n_max.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate d = 2.00 μm, θ₂ = 28.7°, exact flat-screen distance 0.657 m via tan θ, and rounded-down n_max = 4.",
          },
        ],
        commonError:
          "Using the small-angle double-slit formula y = 2λD / d = 0.576 m instead of exact y = D tan θ₂ = 0.657 m, or forgetting to convert lines per mm into lines per metre.",
      },
      {
        id: "c2-wave-phenomena-p4-q04",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "single-slit-grating-hl",
        strategy: "White-light grating dispersion, overlap proof, and complete-spectrum cutoff",
        marks: 4,
        question:
          "White light spanning {{400}} nm (violet) to {{700}} nm (red) strikes a diffraction grating ruled with {{400}} lines mm⁻¹ at normal incidence. (a) Calculate the angular spread (in degrees) of the 1st-order visible spectrum. (b) Show quantitatively whether the 2nd-order and 3rd-order spectra overlap. (c) Deduce the highest complete visible spectrum order (containing all wavelengths up to {{700}} nm) observable on a semicircular screen.",
        hints: [
          "First find {{d = 1 / (4.00 * 10^5) = 2500}} nm, then find {{θ_violet}} and {{θ_red}} separately for {{n = 1}}.",
          "Compare the diffraction angle (or {{n λ}} value) of 2nd-order red against 3rd-order violet.",
          "For a *complete* visible spectrum, the longest wavelength ({{700}} nm) must satisfy {{n λ <= d}}.",
        ],
        modelAnswer:
          "(a) Slit spacing is {{d = 1 / (4.00 * 10^5) = 2.50 * 10^(-6)}} m = {{2500}} nm. For {{n = 1}}: violet has {{sin θ_V1 = 400 / 2500 = 0.160}} ({{θ_V1 = 9.21°}}) and red has {{sin θ_R1 = 700 / 2500 = 0.280}} ({{θ_R1 = 16.26°}}), giving an angular spread of {{16.26° - 9.21° = 7.05°}} (or {{7.1°}}). (b) For 2nd-order red, {{n λ = 2 * 700 = 1400}} nm ({{θ_R2 = 34.1°}}). For 3rd-order violet, {{n λ = 3 * 400 = 1200}} nm ({{θ_V3 = 28.7°}}). Because {{28.7° < 34.1°}} (equivalently {{1200 < 1400}}), 3rd-order violet appears inside the 2nd-order spectrum, so yes, they overlap. (c) For a complete spectrum up to {{700}} nm, {{n <= 2500 / 700 = 3.57}}, so rounding down gives the 3rd order as the highest complete visible spectrum.",
        markScheme: [
          {
            point: "Finds d = 2500 nm and 1st-order angles θ_V1 = 9.21° and θ_R1 = 16.26°.",
            keywords: ["2500 nm", "9.21°", "16.26°"],
          },
          {
            point: "Calculates 1st-order angular spread Δθ = 7.05° (or 7.1°).",
            keywords: ["7.05°", "7.1°", "7.05"],
          },
          {
            point: "Compares 2nd-order red (1400 nm / 34.1°) with 3rd-order violet (1200 nm / 28.7°) to prove overlap.",
            keywords: ["1400", "1200", "34.1°", "28.7°"],
          },
          {
            point: "Uses longest wavelength 700 nm to get 2500 / 700 = 3.57, deducing 3rd order is the highest complete spectrum.",
            keywords: ["3.57", "3rd order", "highest complete"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid grating dispersion calculations." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds 1st-order angles or spread, without quantitatively proving 2nd/3rd-order overlap or red cutoff.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Exact 7.05° spread, crisp numerical overlap proof (28.7° < 34.1°), and correct complete-spectrum limit n = 3 based on red light.",
          },
        ],
        commonError:
          "Using violet (2500 / 400 = 6.25 → 6) to find the highest *complete* spectrum order, forgetting that red light cuts off after order 3.",
      },
      {
        id: "c2-wave-phenomena-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "single-slit-grating-hl",
        strategy: "Effect of quadrupling illuminated slits N at fixed spacing d",
        marks: 3,
        question:
          "A narrow monochromatic laser beam illuminates 50 slits of a diffraction grating. A beam expander widens the beam (keeping light intensity per unit area unchanged) so that it illuminates 200 slits on the exact same grating. Explain how (a) the angular positions, (b) the angular width (sharpness), and (c) the peak intensity of the principal maxima change.",
        hints: [
          "Check whether the grating equation {{n λ = d sin θ}} depends on the number of illuminated slits {{N}}.",
          "Recall how the width of principal maxima scales with {{N}} ({{∝ 1 / N}}) via phasor cancellation.",
          "Link resultant wave amplitude ({{∝ N}}) to peak intensity ({{I ∝ A^2}}).",
        ],
        modelAnswer:
          "(a) The angular positions of all principal maxima remain strictly unchanged because neither wavelength {{λ}} nor slit spacing {{d}} changes in {{n λ = d sin θ}}. (b) Quadrupling {{N}} from 50 to 200 makes the principal maxima four times narrower (sharper, scaling as {{1 / N}}), because an angle shift four times smaller now makes the 200 slit wavelets sum to zero interference. (c) At each principal maximum, four times as many coherent wavelets arrive in phase, quadrupling the resultant amplitude; since intensity is proportional to amplitude squared ({{I ∝ N^2}}), peak intensity increases by a factor of {{4^2 = 16}}.",
        markScheme: [
          {
            point: "Angular positions stay unchanged because d and λ are fixed in nλ = d sin θ.",
            keywords: ["strictly unchanged", "d sin θ", "neither wavelength"],
          },
          {
            point: "Principal maxima become four times narrower / sharper (width scales as 1/N) due to faster multi-slit cancellation off-peak.",
            keywords: ["four times narrower", "sharper", "1 / n", "sum to zero"],
          },
          {
            point: "Peak intensity scales as N² (amplitude quadruples, I ∝ A²), increasing by a factor of 16.",
            keywords: ["factor of 16", "16", "n^2", "quadrupling the resultant amplitude"],
          },
        ],
        commonError:
          "Claiming peak intensity only quadruples (proportional to N) instead of increasing by a factor of 16 (proportional to N²), or stating that more slits increases the diffraction angles.",
      },
      {
        id: "c2-wave-phenomena-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "doppler-effect-sl-hl",
        strategy: "First-principles wavefront derivation of moving-source Doppler formula",
        marks: 4,
        question:
          "A sound source emitting frequency {{f}} moves directly toward a stationary listener at speed {{u_s}} through still air in which sound travels at speed {{v}}. Derive the equation {{f' = f (v / (v - u_s))}} for the observed frequency by considering two consecutive wavefronts emitted one period {{T}} apart, and explain why the wave speed in air stays constant while the wavelength changes.",
        hints: [
          "During one source period {{T = 1 / f}}, find how far the first wavefront travels forward and how far the source advances behind it.",
          "Subtract those two distances to obtain the compressed wavelength {{λ'}} ahead of the source.",
          "State why air properties fix wave speed {{v}}, then substitute {{λ'}} into {{f' = v / λ'}}.",
        ],
        modelAnswer:
          "At {{t = 0}}, the source emits a first wavefront. During one source period {{T = 1 / f}}, that wavefront propagates forward through still air by distance {{v T}}, while the approaching source chases after it by distance {{u_s T}}. When the second wavefront is emitted at {{t = T}}, the physical spacing between consecutive crests ahead of the source is compressed to {{λ' = v T - u_s T = (v - u_s) T = (v - u_s) / f}}. Because wave speed {{v}} is determined solely by the physical properties of the air medium (independent of source motion), crests arrive at the stationary listener at rate {{f' = v / λ' = v / ((v - u_s) / f) = f (v / (v - u_s))}}.",
        markScheme: [
          {
            point: "In one period T = 1/f, first wavefront moves forward vT while source moves forward u_s T.",
            keywords: ["v t", "u_s t", "1 / f"],
          },
          {
            point: "Compressed wavelength ahead of source is λ' = (v − u_s)T = (v − u_s) / f.",
            keywords: ["(v - u_s) t", "(v - u_s) / f", "compressed"],
          },
          {
            point: "States wave speed v is fixed solely by properties of the air medium and unaffected by source speed.",
            keywords: ["properties of the air", "independent of source", "air medium"],
          },
          {
            point: "Substitutes λ' into f' = v / λ' to reach f' = f v / (v − u_s).",
            keywords: ["v / λ'", "v / ((v - u_s) / f)", "rate"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid wavefront kinematics or algebra." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States compressed wavelength without deriving from vT and u_s T, or omits medium-speed invariance.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Complete step-by-step derivation from vT − u_s T to λ' and f' = v / λ', with clear physical explanation of constant v.",
          },
        ],
        commonError:
          "Adding source speed to wave speed (v + u_s) as if sound were a projectile launched from a moving vehicle, rather than keeping sound speed v fixed by the air medium.",
      },
      {
        id: "c2-wave-phenomena-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Approaching and receding moving-source frequencies and wavelengths",
        marks: 4,
        question:
          "A rescue vehicle sounding a {{540}} Hz siren travels along a straight road at {{30.0}} m s⁻¹ past a stationary pedestrian in still air ({{v = 340}} m s⁻¹). Calculate (a) the frequency heard and sound wavelength in air ahead of the vehicle as it approaches, and (b) the frequency heard and sound wavelength in air behind the vehicle as it recedes.",
        hints: [
          "For approach, use {{f_a = f (v / (v - u_s))}} and {{λ_a = (v - u_s) / f}}.",
          "For recession, use {{f_r = f (v / (v + u_s))}} and {{λ_r = (v + u_s) / f}}.",
          "Verify both answers satisfy {{f_a λ_a = 340}} m s⁻¹ and {{f_r λ_r = 340}} m s⁻¹.",
        ],
        modelAnswer:
          "(a) Approaching: the observed frequency is {{f_a = 540 * (340 / (340 - 30.0)) = 540 * (340 / 310) = 592}} Hz, and the compressed sound wavelength ahead of the vehicle is {{λ_a = (340 - 30.0) / 540 = 310 / 540 = 0.574}} m. (b) Receding: the observed frequency is {{f_r = 540 * (340 / (340 + 30.0)) = 540 * (340 / 370) = 496}} Hz, and the stretched sound wavelength behind the vehicle is {{λ_r = (340 + 30.0) / 540 = 370 / 540 = 0.685}} m.",
        markScheme: [
          {
            point: "Calculates approaching frequency f_a = 540 × (340 / 310) = 592 Hz.",
            keywords: ["592 hz", "= 592", "592.3"],
          },
          {
            point: "Calculates compressed wavelength ahead λ_a = 310 / 540 = 0.574 m.",
            keywords: ["0.574 m", "0.574"],
          },
          {
            point: "Calculates receding frequency f_r = 540 × (340 / 370) = 496 Hz.",
            keywords: ["496 hz", "= 496", "496.2"],
          },
          {
            point: "Calculates stretched wavelength behind λ_r = 370 / 540 = 0.685 m.",
            keywords: ["0.685 m", "0.685"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No correct Doppler frequency or wavelength calculations." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes approaching and receding frequencies correctly but leaves wavelength at stationary 0.630 m, or mixes up signs.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "All four values accurate to 3 s.f. (592 Hz, 0.574 m, 496 Hz, 0.685 m) using the moving-source formulas.",
          },
        ],
        commonError:
          "Calculating wavelength as v / f = 0.630 m for both directions, forgetting that a moving source physically compresses λ ahead and stretches λ behind.",
      },
      {
        id: "c2-wave-phenomena-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Moving-observer symmetry vs moving-source non-linear asymmetry",
        marks: 5,
        question:
          "A stationary railway station bell emits a {{510}} Hz tone in still air ({{v = 340}} m s⁻¹). (a) A passenger train approaches the bell directly at {{25.0}} m s⁻¹. Calculate the frequency heard by a passenger and the sound wavelength in the air. (b) After passing the bell, the train recedes directly at {{25.0}} m s⁻¹. Calculate the new frequency heard by the passenger. (c) Explain algebraically why the passenger's upward shift on approach equals the downward shift on recession, whereas a moving source produces unequal upward and downward shifts.",
        hints: [
          "Use the moving-observer equation {{f' = f ((v ± u_o) / v)}} for parts (a) and (b).",
          "Does the motion of the train alter the physical spacing between wavefronts emitted by a *stationary* bell?",
          "Compare the linear dependence on {{u_o}} in {{f (1 ± u_o / v)}} with the hyperbolic denominator {{v ∓ u_s}} for a moving source.",
        ],
        modelAnswer:
          "(a) Approaching the stationary bell, the passenger hears {{f_a = 510 * ((340 + 25.0) / 340) = 510 * (365 / 340) = 547.5}} Hz (or {{548}} Hz). Because the bell is stationary in still air, the wavelength in air stays completely unchanged at {{λ = v / f = 340 / 510 = 0.667}} m. (b) Receding at {{25.0}} m s⁻¹, the passenger hears {{f_r = 510 * ((340 - 25.0) / 340) = 510 * (315 / 340) = 472.5}} Hz (or {{473}} Hz). (c) Expanding the moving-observer equation gives {{f' = f ± f (u_o / v)}}, which is linear in {{u_o}}, so approach ({{+37.5}} Hz) and recession ({{-37.5}} Hz) have identical shift magnitudes. By contrast, a moving source places {{u_s}} in the denominator ({{f v / (v ∓ u_s)}}), which is non-linear: shrinking the denominator {{v - u_s}} increases frequency by more than enlarging {{v + u_s}} decreases it.",
        markScheme: [
          {
            point: "Calculates approaching observer frequency f_a = 547.5 Hz (or 548 Hz).",
            keywords: ["547.5", "548 hz"],
          },
          {
            point: "States wavelength in air is unchanged at λ = 340 / 510 = 0.667 m.",
            keywords: ["unchanged", "0.667 m", "0.667"],
          },
          {
            point: "Calculates receding observer frequency f_r = 472.5 Hz (or 473 Hz).",
            keywords: ["472.5", "473 hz"],
          },
          {
            point: "Shows moving-observer shift ±f(u_o/v) = ±37.5 Hz is linear in u_o, producing symmetric shifts.",
            keywords: ["37.5", "linear in", "identical shift"],
          },
          {
            point: "Explains moving source has u_s in the denominator v/(v ∓ u_s), making approach shift larger than recession shift.",
            keywords: ["denominator", "non-linear", "shrinking the denominator"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid moving-observer calculations or comparison." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Finds one or both frequencies with minor error, or omits unchanged wavelength and symmetry analysis.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurate 547.5 Hz, 472.5 Hz, and 0.667 m with partial explanation of linear vs denominator asymmetry.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "All numerical values exact plus lucid algebraic contrast between linear moving-observer symmetry and non-linear moving-source asymmetry.",
          },
        ],
        commonError:
          "Applying the moving-source formula f v / (v ∓ u) to a moving passenger, which wrongly yields asymmetric shifts (550.5 Hz and 475.1 Hz) and claims wavelength changes in air.",
      },
      {
        id: "c2-wave-phenomena-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "doppler-effect-sl-hl",
        strategy: "Double Doppler reflection and oblique radial velocity projection",
        marks: 5,
        question:
          "A stationary coastguard radar transmits {{12.0}} GHz microwaves toward a speedboat fleeing directly away at {{22.5}} m s⁻¹ ({{c = 3.00 * 10^8}} m s⁻¹). (a) Explain why the returning echo experiences a double Doppler shift. (b) Calculate the frequency shift {{Δf}} and state whether the returned frequency is higher or lower than {{12.0}} GHz. (c) If the speedboat instead travelled at the same speed {{22.5}} m s⁻¹ along a heading angled {{60°}} away from the radar beam, deduce the new frequency shift.",
        hints: [
          "Describe the boat's two roles during reflection: first as a moving receiver, then as a moving re-emitter.",
          "Apply {{Δf / f ≈ (2 v) / c}} with {{f = 12.0 * 10^9}} Hz.",
          "For angled motion, resolve the boat's velocity into the radial component along the radar beam using {{v cos 60°}}.",
        ],
        modelAnswer:
          "(a) The fleeing speedboat first receives the incident microwaves as a receding observer, experiencing one downward Doppler shift. It immediately reflects (re-emits) that already lowered frequency back toward the stationary radar while acting as a receding source, applying a second equal downward shift and doubling the total shift. (b) Applying {{Δf = f ((2 v) / c)}} gives {{Δf = (12.0 * 10^9) * (2 * 22.5) / (3.00 * 10^8) = 1800}} Hz = {{1.80}} kHz. Because the boat is moving away, the returned frequency is lower than {{12.0}} GHz. (c) Only the radial velocity component along the line of sight produces a Doppler shift: {{v_r = 22.5 cos 60° = 11.25}} m s⁻¹ (half the full speed). Since {{Δf ∝ v_r}}, the measured frequency shift halves to {{0.90}} kHz ({{900}} Hz).",
        markScheme: [
          {
            point: "Explains step 1 (boat acts as receding observer/receiver) and step 2 (re-emits/reflects as receding source), doubling the shift.",
            keywords: ["receding observer", "receding source", "re-emits"],
          },
          {
            point: "Substitutes into double-shift equation Δf = f (2v / c) to obtain 1.80 kHz (1800 Hz).",
            keywords: ["1.80 khz", "1800 hz", "1.8 khz"],
          },
          {
            point: "States returned frequency is lower than 12.0 GHz because the boat is fleeing/receding.",
            keywords: ["lower than", "moving away"],
          },
          {
            point: "Resolves radial velocity component along the beam v_r = 22.5 cos 60° = 11.25 m s⁻¹.",
            keywords: ["cos 60°", "11.25", "radial velocity component"],
          },
          {
            point: "Deduces halved frequency shift Δf' = 0.90 kHz (900 Hz).",
            keywords: ["0.90 khz", "900 hz", "0.9 khz"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid reflection Doppler physics or calculation." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Explains double shift OR calculates 1.80 kHz, with errors in direction or oblique component.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clear two-step reflection explanation and exact 1.80 kHz lower shift, with minor slip on cos 60° projection.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete two-step physical mechanism, exact 1.80 kHz lower shift, and exact radial projection yielding 0.90 kHz.",
          },
        ],
        commonError:
          "Dropping the reflection factor of 2 (obtaining 0.90 kHz head-on), or projecting the angled velocity with sin 60° instead of cos 60°.",
      },
      {
        id: "c2-wave-phenomena-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "single-slit-grating-hl",
        strategy: "Non-linear flat-screen grating data, linearisation, and experimental precision",
        marks: 6,
        question:
          "A student determines the wavelength of an unknown laser using a diffraction grating of slit spacing {{d = 1.50 * 10^(-6)}} m placed {{D = 1.00}} m in front of a flat screen. On the screen, the student measures the distance from the central bright spot to the 1st-order spot as {{y_1 = 0.386}} m and to the 2nd-order spot as {{y_2 = 1.038}} m. (a) Explain why plotting {{y_n}} against order {{n}} does not yield a straight line, and state which variables should be plotted to obtain a linear graph through the origin (stating its gradient). (b) Without small-angle approximations, compute {{sin θ_1}}, {{sin θ_2}}, and the laser wavelength {{λ}}. (c) Determine the highest integer order visible on a semicircular screen, and explain why a diffraction grating enables a more precise wavelength measurement than a Young's double-slit slide.",
        hints: [
          "Compare {{y_2 / y_1 = 1.038 / 0.386 ≈ 2.69}} with 2.0: remember {{y_n = D tan θ_n}}, whereas {{n λ = d sin θ_n}} is linear in {{sin θ_n}}, not {{tan θ_n}}.",
          "Find {{θ_n = arctan(y_n / D)}}, then take {{sin θ_n}}, and solve {{λ = (d sin θ_n) / n}}.",
          "For precision, consider both the sharpness/brightness of grating spots and the larger measured angles.",
        ],
        modelAnswer:
          "(a) Because the grating equation {{sin θ_n = (λ / d) n}} is linear in {{sin θ_n}} while flat-screen position obeys {{y_n = D tan θ_n}}, and {{tan θ}} grows much faster than {{sin θ}} at large angles (here {{y_2 / y_1 = 2.69}}, not 2), a plot of {{y_n}} versus {{n}} curves upward. Plotting {{sin θ_n}} against {{n}} yields a straight line through the origin with gradient {{λ / d}}. (b) Using {{θ = arctan(y / D)}}: {{θ_1 = arctan(0.386) = 21.1°}} giving {{sin θ_1 = 0.360}}, and {{θ_2 = arctan(1.038) = 46.1°}} giving {{sin θ_2 = 0.720}}. From {{λ = (d sin θ_1) / 1 = 1.50 * 10^(-6) * 0.360 = 5.40 * 10^(-7)}} m = {{540}} nm (confirmed by {{n = 2}}: {{1.50 * 10^(-6) * 0.720 / 2 = 540}} nm). (c) Setting {{sin θ <= 1}} gives {{n <= d / λ = 1500 / 540 = 2.78}}, so the highest visible order is {{n_max = 2}}. A diffraction grating achieves far greater precision than a double slit because many illuminated slits produce much sharper, brighter maxima (width {{∝ 1 / N}}, intensity {{∝ N^2}}) at large diffraction angles, minimising percentage uncertainty in locating spot centres and measuring positions.",
        markScheme: [
          {
            point: "Explains y_n = D tan θ_n is non-linear with n because tan θ diverges from sin θ at large diffraction angles.",
            keywords: ["tan θ", "curves upward", "2.69", "grows much faster"],
          },
          {
            point: "Identifies plotting sin θ_n against n gives a straight line through the origin with gradient λ / d.",
            keywords: ["sin θ_n", "gradient", "λ / d"],
          },
          {
            point: "Computes θ₁ = 21.1° (sin θ₁ = 0.360) and θ₂ = 46.1° (sin θ₂ = 0.720) without small-angle approximation.",
            keywords: ["0.360", "0.720", "21.1°", "46.1°"],
          },
          {
            point: "Deduces laser wavelength λ = 540 nm (5.40 × 10⁻⁷ m).",
            keywords: ["540 nm", "5.40 * 10^(-7)"],
          },
          {
            point: "Finds d / λ = 2.78 and rounds down to highest visible order n_max = 2.",
            keywords: ["2.78", "n_max = 2"],
          },
          {
            point: "Explains higher precision via sharper/narrower, brighter maxima and larger angles reducing percentage uncertainty.",
            keywords: ["percentage uncertainty", "sharper", "brighter", "1 / n"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid grating analysis or experimental reasoning." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Applies small-angle approximation or gives only a qualitative precision remark without correct trigonometric deduction.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Correctly computes sin θ values and λ = 540 nm, or gives clear linearisation and n_max = 2 with one gap.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Complete non-linear analysis (tan vs sin, sin θ vs n gradient λ/d), exact 540 nm and n_max = 2, plus crisp precision justification citing sharpness and percentage uncertainty.",
          },
        ],
        commonError:
          "Approximating sin θ ≈ y / D (small-angle formula) for n = 2, which gives sin θ₂ = 1.038 > 1 (physically impossible!) instead of taking θ = arctan(y / D) first.",
      },
    ],
  },
];
