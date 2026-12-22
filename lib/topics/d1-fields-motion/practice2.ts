import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 (10 written questions across all 4 D.1–D.3 sections)
  // ===========================================================================
  {
    id: "d1-fields-motion-p3",
    title: "Written Set 3",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gravitational-fields-orbits",
        strategy: "3D spherical flux geometry and shell theorem",
        marks: 3,
        question:
          "Explain why the gravitational field around a point mass follows an inverse-square law ({{1 / r^2}}) using the geometry of field lines in three dimensions, and explain what Newton's shell theorem allows you to assume when calculating the gravitational field outside a uniform spherical planet.",
        hints: [
          "Imagine a fixed number of field lines spreading uniformly outwards through concentric spheres of surface area {{4 pi r^2}}.",
          "State how a uniform spherical mass behaves for any external point and where {{r}} must be measured from.",
        ],
        modelAnswer:
          "A fixed total number of radial field lines emerges uniformly into three-dimensional space around a point mass. At radial distance r, those same lines pierce a spherical shell of surface area 4πr², so the flux density (lines per unit area, which represents field strength g) decreases proportionally to 1/(4πr²) ∝ 1/r². By Newton's shell theorem, any uniform spherical body acts externally exactly as if its entire mass were concentrated at a single point at its geometric centre, so distance r must always be measured centre-to-centre (r = R + h).",
        markScheme: [
          {
            point: "Links field strength to field-line density (lines per unit area) piercing a concentric sphere of surface area 4πr².",
            keywords: ["4πr", "surface area", "per unit area"],
          },
          {
            point: "Deduces that fixed flux spread over area 4πr² yields g ∝ 1/r².",
            keywords: ["1/r²", "1/(4πr", "flux density"],
          },
          {
            point: "States shell theorem: outside its surface, a uniform sphere acts as if all mass is concentrated at its centre (r measured centre-to-centre).",
            keywords: ["concentrated at", "centre-to-centre", "geometric centre"],
          },
        ],
        commonError:
          "Measuring distance r from the planet's outer surface (using altitude h alone) instead of centre-to-centre (r = R + h), or failing to mention the spherical surface area 4πr² when justifying the inverse-square law.",
      },
      {
        id: "d1-fields-motion-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gravitational-fields-orbits",
        strategy: "Planetary mass determination from moon orbit",
        marks: 4,
        question:
          "The moon Phobos orbits Mars in a nearly circular orbit of centre-to-centre radius {{r = 9.38 * 10^6}} m with an orbital period of {{T = 2.755 * 10^4}} s. Using {{G = 6.67 * 10^(-11)}} N m² kg⁻², calculate (a) the circular orbital speed of Phobos, (b) the gravitational field strength of Mars at Phobos's orbit, and (c) the mass of Mars.",
        hints: [
          "Find orbital speed using {{v = 2 pi r / T}}.",
          "In a circular orbit, gravitational field strength equals centripetal acceleration {{g = v^2 / r}}.",
          "Determine Mars's mass from {{M = g r^2 / G}} or directly from Kepler's Third Law {{M = 4 pi^2 r^3 / (G T^2)}}.",
        ],
        modelAnswer:
          "(a) Orbital speed is v = 2πr / T = (2π × 9.38 × 10⁶) / (2.755 × 10⁴) = 2139 m s⁻¹ ≈ 2.14 × 10³ m s⁻¹. (b) Because Martian gravity supplies the centripetal acceleration, g = v² / r = (2139)² / (9.38 × 10⁶) = 0.488 N kg⁻¹ (or m s⁻²). (c) Rearranging Kepler's Third Law M = 4π²r³ / (GT²) (equivalently M = gr² / G) gives M = (0.4879 × (9.38 × 10⁶)²) / (6.67 × 10⁻¹¹) = 6.44 × 10²³ kg.",
        markScheme: [
          {
            point: "Uses v = 2πr / T correctly to obtain 2.14 × 10³ m s⁻¹ (2140 m s⁻¹).",
            keywords: ["2139", "2.14", "2140"],
          },
          {
            point: "Equates gravitational field strength to centripetal acceleration g = v² / r.",
            keywords: ["centripetal acceleration", "v² / r", "v^2 / r"],
          },
          {
            point: "Calculates g = 0.488 N kg⁻¹ (accept 0.488 m s⁻²).",
            keywords: ["0.488", "0.4879"],
          },
          {
            point: "Rearranges M = gr² / G or M = 4π²r³ / (GT²) to obtain Mars mass M = 6.44 × 10²³ kg.",
            keywords: ["6.44", "4π²r³"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid orbital kinematics or gravitational calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates orbital speed v correctly or writes correct Kepler formula with substitution/power errors." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate step-by-step evaluation of v (2.14 × 10³ m s⁻¹), g (0.488 N kg⁻¹), and M (6.44 × 10²³ kg) with valid SI units." },
        ],
        commonError:
          "Forgetting to square T or cube r in M = 4π²r³ / (GT²), or confusing Phobos's mass with the central planet's mass M (Phobos's own mass cancels out completely).",
      },
      {
        id: "d1-fields-motion-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "gravitational-fields-orbits",
        strategy: "Kepler's empirical laws and orbital plane geometry",
        marks: 3,
        question:
          "State Kepler's First and Second Laws of planetary motion, and explain why a satellite cannot maintain a geostationary orbit directly above a city at latitude {{45°}} N.",
        hints: [
          "Recall the exact shape of planetary orbits and where the Sun sits (1st Law), plus the equal-areas rule (2nd Law).",
          "Consider towards what exact point Earth's gravitational force always pulls an orbiting satellite.",
        ],
        modelAnswer:
          "Kepler's First Law states that every planet orbits the Sun in an ellipse with the Sun located at one focus. Kepler's Second Law states that a line joining a planet to the Sun sweeps out equal areas in equal time intervals (so planets travel fastest at perihelion and slowest at aphelion). A geostationary satellite cannot hover over 45° N because gravity always acts radially towards Earth's centre, forcing the plane of every circular orbit to pass through Earth's centre; an orbit reaching 45° N must therefore cross the equator twice daily and swing south to 45° S, rather than staying fixed above one northern latitude.",
        markScheme: [
          {
            point: "States Kepler's 1st Law: elliptical orbits with the Sun at one focus.",
            keywords: ["ellipse", "one focus"],
          },
          {
            point: "States Kepler's 2nd Law: radius line sweeps out equal areas in equal time intervals.",
            keywords: ["equal areas", "equal time"],
          },
          {
            point: "Explains gravitational centripetal force points to Earth's centre, so any orbital plane must contain Earth's centre (forcing an equatorial orbit for fixed latitude).",
            keywords: ["earth's centre", "pass through", "equator"],
          },
        ],
        commonError:
          "Stating that the Sun sits at the geometric centre of the ellipse instead of one focus, or claiming a satellite over 45° N fails because it cannot have a 24-hour period rather than citing the central gravitational force constraint.",
      },
      {
        id: "d1-fields-motion-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Energy conservation for escape speed",
        marks: 4,
        question:
          "Starting from conservation of mechanical energy, derive the expression {{v_esc = sqrt((2 G M) / R) = sqrt(2 g R)}} for the minimum escape speed from the surface of a spherical planet of mass {{M}}, radius {{R}}, and surface field strength {{g}}. Explain why this minimum speed is independent of both the projectile's mass and its launch direction (neglecting air resistance).",
        hints: [
          "Set total mechanical energy at launch equal to the minimum total energy at infinity ({{E_k = 0}} and {{E_p = 0}}).",
          "Substitute {{G M = g R^2}} to convert to the {{sqrt(2 g R)}} form, then examine which quantities cancel and note that energy is a scalar.",
        ],
        modelAnswer:
          "At minimum escape, the projectile reaches infinity with zero kinetic energy and zero gravitational potential energy, giving final total energy E_T = 0. Conservation of energy from the surface (r = R) yields ½ m v_esc² − GMm/R = 0, so ½ m v_esc² = GMm/R. Cancelling projectile mass m gives v_esc = √(2GM/R). Using surface field strength g = GM/R² (so GM = gR²) transforms this directly into v_esc = √(2gR). Because m cancels from both energy terms, escape speed does not depend on the object's mass; furthermore, kinetic energy and gravitational potential energy are scalar quantities depending only on speed magnitude and radial distance, so any launch angle clearing the surface requires the identical speed.",
        markScheme: [
          {
            point: "Sets total mechanical energy at infinity to zero: ½mv_esc² − GMm/R = 0.",
            keywords: ["total energy", "gmm/r = 0", "zero kinetic energy"],
          },
          {
            point: "Cancels mass m and rearranges cleanly to v_esc = √(2GM/R).",
            keywords: ["2gm/r", "cancelling projectile mass", "cancels"],
          },
          {
            point: "Substitutes g = GM/R² (GM = gR²) to derive v_esc = √(2gR).",
            keywords: ["gr²", "gr^2", "2gr"],
          },
          {
            point: "Explains independence from mass (m cancels) and from launch angle (energy is a scalar depending only on speed and r).",
            keywords: ["scalar", "does not depend on", "launch angle"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid energy derivation." },
          { band: "1–2", marks: [1, 2], descriptor: "Derives √(2GM/R) correctly without converting to √(2gR) or without justifying angle independence." },
          { band: "3–4", marks: [3, 4], descriptor: "Complete derivation of both forms from E_T = 0 plus rigorous scalar-energy justification for mass and angle independence." },
        ],
        commonError:
          "Using uniform-gravity kinematics v² = 2gR without realising g decreases as 1/r² (which only happens to yield the same algebraic factor by coincidence here), or claiming angled launches need a larger speed v_esc / sin θ.",
      },
      {
        id: "d1-fields-motion-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Gravitational potential energy well and impact speed",
        marks: 4,
        question:
          "A robotic lander of mass {{500}} kg rests on the surface of Mars ({{M = 6.42 * 10^23}} kg, {{R = 3.39 * 10^6}} m, {{G = 6.67 * 10^(-11)}} N m² kg⁻²). Calculate (a) its gravitational potential energy on the Martian surface, (b) the minimum work needed to lift it to rest at an altitude equal to Mars's radius ({{h = R}}), and (c) its impact speed if dropped from rest at that altitude back onto Mars (neglecting atmospheric drag).",
        hints: [
          "Compute {{E_p = -G M m / R}} carefully keeping the minus sign.",
          "At altitude {{h = R}}, centre-to-centre distance is {{r = 2 R}}, so {{E_p(2R) = (1/2) E_p(R)}}.",
          "By conservation of energy, the kinetic energy gained falling back from {{2 R}} to {{R}} equals the work found in part (b).",
        ],
        modelAnswer:
          "(a) Surface gravitational potential energy is E_p,1 = −GMm / R = −(6.67 × 10⁻¹¹ × 6.42 × 10²³ × 500) / (3.39 × 10⁶) = −6.32 × 10⁹ J (−6.32 GJ). (b) At altitude h = R, the radial distance from Mars's centre doubles to r = 2R, halving the potential energy magnitude to E_p,2 = −3.16 × 10⁹ J. The minimum work required is W = E_p,2 − E_p,1 = −3.16 × 10⁹ − (−6.32 × 10⁹) = +3.16 × 10⁹ J (+3.16 GJ). (c) Falling freely from rest from 2R back to R converts this exact potential energy drop into kinetic energy: ½ m v² = 3.158 × 10⁹ J, yielding v = √(2 × 3.158 × 10⁹ / 500) = 3554 m s⁻¹ ≈ 3.55 × 10³ m s⁻¹.",
        markScheme: [
          {
            point: "Calculates surface potential energy E_p,1 = −6.32 × 10⁹ J (−6.32 GJ), including the negative sign.",
            keywords: ["-6.32", "6.32"],
          },
          {
            point: "Identifies centre-to-centre radius r = 2R at altitude h = R (giving E_p,2 = −3.16 × 10⁹ J).",
            keywords: ["2r", "-3.16"],
          },
          {
            point: "Subtracts E_p,2 − E_p,1 accurately to get minimum work W = +3.16 × 10⁹ J (+3.16 GJ).",
            keywords: ["+3.16", "3.158"],
          },
          {
            point: "Equates ½mv² = ΔE_p to find impact speed v = 3.55 × 10³ m s⁻¹ (accept 3.56 × 10³ m s⁻¹, from the rounded 3.16 GJ).",
            keywords: ["3.55","3.56","3554","3555","3550","3560"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid potential energy calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes surface potential energy (possibly missing minus sign) or misapplies mgh for a non-uniform field." },
          { band: "3–4", marks: [3, 4], descriptor: "Exact signed potential energy (−6.32 GJ), centre-to-centre work (+3.16 GJ), and energy-conservation impact speed (3.55 × 10³ m s⁻¹)." },
        ],
        commonError:
          "Using the uniform-field approximation W = mgh (which overestimates the work by a factor of 2 because gravity falls as 1/r² across height R!), or omitting the minus sign on gravitational potential energy.",
      },
      {
        id: "d1-fields-motion-p3-q06",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "electric-magnetic-fields",
        strategy: "Work-energy link between E and V/d",
        marks: 3,
        question:
          "Derive the uniform parallel-plate relation {{E = V / d}} starting from the definitions of electric field strength and electric potential difference, and show dimensionally why N C⁻¹ and V m⁻¹ are identical units.",
        hints: [
          "Write the constant electric force {{F = q E}} on a positive test charge moved across full plate gap {{d}}.",
          "Express work done {{W = F d}} and substitute into potential difference {{V = W / q}}.",
        ],
        modelAnswer:
          "Inside a uniform electric field E between parallel plates separated by d, a positive test charge q experiences a constant electric force F = qE. Moving this charge across the entire gap d against the field requires work W = F d = q E d. By definition, potential difference between the plates is work done per unit positive charge: V = W / q = (q E d) / q = E d, which rearranges directly to E = V / d. Substituting 1 V = 1 J C⁻¹ = 1 N m C⁻¹ into V m⁻¹ gives (N m C⁻¹) m⁻¹ = N C⁻¹, proving the two units are identical.",
        markScheme: [
          {
            point: "Writes constant force F = qE and work done across full separation W = Fd = qEd.",
            keywords: ["q e d", "qed", "f = qe"],
          },
          {
            point: "Applies V = W / q and cancels q to obtain V = Ed, hence E = V / d.",
            keywords: ["v = w / q", "e = v / d", "work done per unit positive charge"],
          },
          {
            point: "Replaces V with J C⁻¹ = N m C⁻¹ and cancels metres to confirm V m⁻¹ ≡ N C⁻¹.",
            keywords: ["n m c", "j c", "identical"],
          },
        ],
        commonError:
          "Simply asserting E = V/d without deriving it from W = qEd and V = W/q, or failing to expand the volt as joules per coulomb (N m C⁻¹) in the unit proof.",
      },
      {
        id: "d1-fields-motion-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "electric-magnetic-fields",
        strategy: "Coulomb's law with charge sharing and dielectric",
        marks: 4,
        question:
          "Two identical small conducting spheres P and Q carry initial charges {{+8.0}} μC and {{-2.0}} μC respectively and sit {{0.40}} m apart in vacuum ({{k = 8.99 * 10^9}} N m² C⁻²). (a) Calculate the magnitude and state the nature (attractive or repulsive) of the initial electrostatic force. (b) The spheres are briefly touched together and returned to separation {{0.40}} m inside an insulating oil of permittivity {{ε = 2.0 ε_0}}. Calculate the new force magnitude and state its nature.",
        hints: [
          "Use Coulomb's law {{F = k |q_1 q_2| / r^2}} in vacuum, remembering to convert μC to C and square {{0.40}} m.",
          "By charge conservation, identical touching spheres split the algebraic sum {{(+8.0 - 2.0)}} μC equally.",
          "In a dielectric of permittivity {{ε = 2.0 ε_0}}, divide the vacuum Coulomb force by {{2.0}}.",
        ],
        modelAnswer:
          "(a) Using Coulomb's law in vacuum, F₁ = (8.99 × 10⁹ × 8.0 × 10⁻⁶ × 2.0 × 10⁻⁶) / (0.40)² = 0.1438 / 0.160 = 0.899 N; because the charges have opposite signs, the force is attractive. (b) On contact, total net charge (+8.0 − 2.0) = +6.0 μC splits equally across the two identical conductors, leaving +3.0 μC on each sphere, so the new force is repulsive. Inside insulating oil with ε = 2.0 ε₀, the electrostatic force decreases by factor ε₀/ε = 1/2: F₂ = (8.99 × 10⁹ × (3.0 × 10⁻⁶)²) / (2.0 × 0.40²) = 0.08091 / 0.320 = 0.253 N, repulsive.",
        markScheme: [
          {
            point: "Calculates initial vacuum Coulomb force F₁ = 0.899 N and identifies it as attractive.",
            keywords: ["0.899", "attractive"],
          },
          {
            point: "Applies conservation of charge to find each sphere carries +3.0 μC after touching (repulsive).",
            keywords: ["+3.0", "3.0 μc", "repulsive"],
          },
          {
            point: "Applies dielectric screening factor ε₀ / ε = 1/2 (divides force by 2.0).",
            keywords: ["1/2", "ε₀/ε", "2.0 × 0.40"],
          },
          {
            point: "Computes final force F₂ = 0.253 N and correctly states it is repulsive.",
            keywords: ["0.253", "0.0809"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Coulomb calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes initial vacuum force correctly OR applies charge sharing without dielectric factor." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate initial force (0.899 N, attractive), charge sharing (+3.0 μC each), dielectric halving, and final answer (0.253 N, repulsive)." },
        ],
        commonError:
          "Averaging the magnitudes (+8 + 2)/2 = 5 μC instead of keeping the minus sign (+8 − 2)/2 = +3 μC, or multiplying by 2.0 instead of dividing by 2.0 for the dielectric medium.",
      },
      {
        id: "d1-fields-motion-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Derive",
        guideRef: "motion-em-fields",
        strategy: "Microscopic-to-macroscopic magnetic force derivation",
        marks: 3,
        question:
          "Starting from the magnetic Lorentz force on a single drifting conduction electron ({{F_1 = e v B}}), derive the macroscopic wire force law {{F = B I L}} for a straight wire of length {{L}}, cross-sectional area {{A}}, and free-electron number density {{n}} placed perpendicular to a uniform magnetic field {{B}}.",
        hints: [
          "Express the total number of mobile free electrons {{N}} inside volume {{A L}} of the wire.",
          "Sum the identical forces on all {{N}} electrons and recognise the drift-velocity current equation {{I = n A v e}}.",
        ],
        modelAnswer:
          "A straight conductor segment of cross-sectional area A and length L has volume V = A L, so it contains N = n A L free conduction electrons. Each electron drifts at average speed v perpendicular to B and experiences a magnetic force of magnitude F₁ = e v B in the same transverse direction. Summing the forces on all N mobile charge carriers gives total force F = N F₁ = (n A L)(e v B) = (n A v e) B L. Since macroscopic electric current is I = n A v e, substituting I yields F = B I L.",
        markScheme: [
          {
            point: "Finds total number of free electrons in the wire segment as N = n A L.",
            keywords: ["n a l", "nal", "volume"],
          },
          {
            point: "Multiplies N by single-electron force evB to write F = (n A L)(e v B) = (n A v e) B L.",
            keywords: ["n f", "evb", "e v b"],
          },
          {
            point: "Substitutes microscopic current equation I = n A v e cleanly to conclude F = B I L.",
            keywords: ["i = n a v e", "i = nave", "b i l"],
          },
        ],
        commonError:
          "Confusing number density n (electrons per cubic metre) with the total number of electrons N, thereby omitting the wire's volume A L from the derivation.",
      },
      {
        id: "d1-fields-motion-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Magnetic levitation, reversal, and oblique angle",
        marks: 5,
        question:
          "A straight horizontal copper rod of length {{0.25}} m and mass {{12.0}} g rests across two smooth parallel conducting rails inside a uniform horizontal magnetic field {{B = 0.40}} T directed perpendicular to the rod ({{g = 9.81}} m s⁻²). Calculate (a) the minimum steady current needed to lift the rod clear of the rails, (b) the downward normal contact force exerted by the rod on the rails if that same current is reversed, and (c) the magnetic force magnitude if the rod carries that lifting current at an angle of {{30°}} to the magnetic field — stating whether it lifts off.",
        hints: [
          "Convert mass {{12.0}} g to kg ({{0.0120}} kg) and equate upward {{B I L}} to downward weight {{m g}}.",
          "Reversing the current flips the magnetic force downwards so it adds to weight {{m g}}.",
          "Include {{sin 30° = 0.50}} in {{F = B I L sin θ}} and compare against the rod's weight.",
        ],
        modelAnswer:
          "(a) The rod's weight is W = m g = 0.0120 × 9.81 = 0.1177 N. Just lifting off requires upward magnetic force B I L = W, giving I = 0.1177 / (0.40 × 0.25) = 1.18 A (exact 1.177 A). (b) Reversing the current reverses the magnetic force so F_B = 0.1177 N acts vertically downwards alongside weight. Vertical equilibrium on the rails gives normal force R = W + F_B = 2(0.1177) = 0.235 N (so the rod pushes down on the rails with 0.235 N). (c) At 30° to the horizontal field, F' = B I L sin 30° = (0.40)(1.177)(0.25)(0.50) = 0.0589 N. Because 0.0589 N is less than the rod's weight (0.118 N), the rod does not lift off.",
        markScheme: [
          {
            point: "Converts 12.0 g to 0.0120 kg and computes weight W = 0.1177 N (0.118 N).",
            keywords: ["0.0120", "0.1177", "0.118"],
          },
          {
            point: "Equates B I L = mg to obtain lifting current I = 1.18 A (1.177 A).",
            keywords: ["1.18", "1.177"],
          },
          {
            point: "Adds downward magnetic force to weight upon current reversal to get R = 2W = 0.235 N (accept 0.236 N, from W = 0.118 N).",
            keywords: ["0.235","0.236","2(0.1177)","w + f"],
          },
          {
            point: "Applies F = BIL sin 30° accurately to obtain 0.0589 N (accept 0.0590 N, from I = 1.18 A).",
            keywords: ["0.0589","0.059","sin 30"],
          },
          {
            point: "Concludes the rod does not lift off because 0.0589 N < 0.118 N (weight).",
            keywords: ["does not lift", "less than the rod's weight"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid magnetic force calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Calculates lifting current (or makes gram-to-kilogram conversion error) with incomplete parts (b) and (c)." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly solves two of the three parts cleanly, or has minor arithmetic slip in one part." },
          { band: "5", marks: [5, 5], descriptor: "Full, accurate solution across all three parts (1.18 A, 0.235 N, 0.0589 N and no lift-off) with proper unit conversion." },
        ],
        commonError:
          "Forgetting to convert grams to kilograms (producing 1180 A!), assuming reversing the current merely leaves the normal force equal to weight W instead of 2W, or using cos 30° instead of sin 30°.",
      },
      {
        id: "d1-fields-motion-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Circular orbital energy budget and escape link",
        marks: 6,
        question:
          "A spacecraft of mass {{m}} orbits a planet of mass {{M}} in a stable circular orbit of radius {{r}}. Analyse (a) the exact algebraic relationships among its kinetic energy {{E_k}}, gravitational potential energy {{E_p}}, and total mechanical energy {{E_T}}, (b) how graphs of {{E_k}}, {{E_p}}, and {{E_T}} plotted against {{r}} compare in sign, shape, and asymptotes, and (c) what minimum additional kinetic energy (expressed as a multiple of {{E_k}}) and speed multiplier are needed at radius {{r}} to escape completely to infinity.",
        hints: [
          "Write all three orbital energy expressions in terms of {{G}}, {{M}}, {{m}}, and {{r}}, then show {{E_T = -E_k = (1/2) E_p}}.",
          "Describe the {{1 / r}} hyperbolic curves above and below the horizontal axis approaching zero as {{r -> ∞}}.",
          "Escape requires raising total energy from {{E_T = -E_k}} to {{0}}, which doubles kinetic energy to {{2 E_k}}.",
        ],
        modelAnswer:
          "(a) For a circular orbit, centripetal balance GMm/r² = mv²/r gives kinetic energy E_k = +GMm/(2r), while gravitational potential energy is E_p = −GMm/r. Summing them yields total mechanical energy E_T = E_k + E_p = −GMm/(2r). Thus the exact ratios are E_T = −E_k = ½ E_p (or E_p = −2E_k), with negative total energy signifying a gravitationally bound orbit. (b) Plotted against r, all three curves follow inverse-radius (1/r) hyperbolas approaching zero asymptotically as r → ∞. E_k lies strictly positive above the r-axis; E_T lies below the r-axis as the exact mirror reflection of E_k; and E_p lies below E_T at exactly twice the negative vertical depth at every radius. (c) Escaping to infinity with zero residual speed requires raising total energy to E_T = 0, so the spacecraft needs minimum additional kinetic energy ΔE_k = 0 − (−E_k) = +E_k (doubling its kinetic energy to 2E_k). Because E_k = ½mv² ∝ v², doubling kinetic energy requires multiplying its circular orbital speed by √2 (v_esc = √2 v_orb).",
        markScheme: [
          {
            point: "States all three orbital energy formulas: E_k = +GMm/(2r), E_p = −GMm/r, and E_T = −GMm/(2r).",
            keywords: ["+gmm/(2r)", "-gmm/r", "-gmm/(2r)"],
          },
          {
            point: "Identifies exact ratios E_T = −E_k = ½E_p and explains E_T < 0 signifies a bound orbit.",
            keywords: ["bound orbit", "-2ek", "½ ep"],
          },
          {
            point: "Describes all three curves as 1/r hyperbolas approaching zero asymptotically as r → ∞.",
            keywords: ["asymptotically", "hyperbola", "1/r"],
          },
          {
            point: "Contrasts signs and vertical spacing: E_k > 0, E_T mirrors E_k below the axis, and E_p lies twice as deep as E_T.",
            keywords: ["mirror reflection", "twice the negative", "strictly positive"],
          },
          {
            point: "Deduces minimum extra energy needed to reach E_T = 0 is +E_k (doubling KE to 2E_k).",
            keywords: ["+ek", "doubling its kinetic energy", "2ek"],
          },
          {
            point: "Concludes speed must be multiplied by √2 (v_esc = √2 v_orb) since E_k ∝ v².",
            keywords: ["√2", "sqrt(2)", "multiplying its circular orbital speed"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid orbital energy analysis." },
          { band: "1–2", marks: [1, 2], descriptor: "Quotes energy formulas or signs with incomplete graph comparison or escape deduction." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly relates E_k, E_p, E_T and describes the curves accurately, with partial or minor errors in the escape energy/speed link." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete, rigorous synthesis covering all algebraic ratios, hyperbolic curve symmetries/asymptotes, extra energy +E_k, and √2 speed multiplier." },
        ],
        commonError:
          "Stating that doubling kinetic energy requires doubling orbital speed (2v instead of √2 v), or drawing E_p and E_T as straight lines rather than 1/r curves approaching zero asymptotically.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 (10 written questions across all 4 D.1–D.3 sections)
  // ===========================================================================
  {
    id: "d1-fields-motion-p4",
    title: "Written Set 4",
    level: "SL",
    questions: [
      {
        id: "d1-fields-motion-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "electric-magnetic-fields",
        strategy: "Electric field line rules vs magnetic loop topology",
        marks: 3,
        question:
          "State four rules that govern electrostatic field lines around point charges and conductors, and contrast the overall topology of electrostatic field lines with that of magnetic field lines around a bar magnet.",
        hints: [
          "Think about start/end points, crossing, line density, and the angle where lines meet a conducting surface.",
          "Compare open lines starting/ending on isolated electric charges with closed loops where no magnetic monopoles exist.",
        ],
        modelAnswer:
          "Four rules for electrostatic field lines are: (1) lines originate on positive charges (or infinity) and terminate on negative charges (or infinity); (2) lines never intersect because the field has a single unique direction at any point; (3) line density indicates field magnitude (closer lines mean stronger E); and (4) lines always strike conducting surfaces perpendicularly at 90°. Topologically, electrostatic field lines are open curves beginning and ending on isolated electric monopoles (point charges), whereas magnetic monopoles have never been observed, so magnetic field lines always form continuous closed loops running North to South outside a bar magnet and returning South to North through its interior.",
        markScheme: [
          {
            point: "States two valid rules (e.g. originate on + and terminate on −; never intersect because direction is unique).",
            keywords: ["originate on positive", "never intersect", "unique direction"],
          },
          {
            point: "States two additional rules (density shows field magnitude; meet conducting surfaces at 90°).",
            keywords: ["line density", "perpendicularly", "90°"],
          },
          {
            point: "Contrasts open electrostatic lines (isolated electric charges) with unbroken closed magnetic loops (no magnetic monopoles, S to N inside magnet).",
            keywords: ["closed loops", "magnetic monopoles", "open curves"],
          },
        ],
        commonError:
          "Stating that magnetic field lines start at the North pole and stop at the South pole, forgetting that they continue from South to North inside the magnet to form unbroken closed loops.",
      },
      {
        id: "d1-fields-motion-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "gravitational-fields-orbits",
        strategy: "Kepler's Third Law scaling and orbital speed ratio",
        marks: 4,
        question:
          "Exoplanet A and Exoplanet B orbit the same host star in circular orbits. Exoplanet A has orbital radius {{r_A = 6.0 * 10^10}} m and period {{T_A = 45}} days, while Exoplanet B has an orbital period of {{T_B = 360}} days. (a) Use Kepler's Third Law to calculate the orbital radius {{r_B}} of Exoplanet B. (b) Determine the orbital speed ratio {{v_B / v_A}}. (c) Explain why knowing the masses of the two exoplanets is unnecessary.",
        hints: [
          "Compute the period ratio {{T_B / T_A = 360 / 45 = 8}} directly — no need to convert days to seconds in a ratio!",
          "Solve {{(r_B / r_A)^3 = (T_B / T_A)^2 = 64}}, then use {{v ∝ 1 / sqrt(r)}}.",
        ],
        modelAnswer:
          "(a) The period ratio is T_B / T_A = 360 / 45 = 8.0. Applying Kepler's Third Law (r_B / r_A)³ = (T_B / T_A)² gives (r_B / r_A)³ = 8.0² = 64. Taking the cube root yields r_B / r_A = 4.0, so r_B = 4.0 × 6.0 × 10¹⁰ = 2.4 × 10¹¹ m. (b) Because circular orbital speed obeys v = √(GM/r) ∝ 1/√r around the same star, v_B / v_A = √(r_A / r_B) = √(1/4) = 0.50 (Exoplanet B moves at half the speed of A). (c) Equating gravitational attraction to centripetal force, GMm/r² = mv²/r, cancels the orbiting planet's own mass m from both sides, leaving both v and T dependent only on the host star's mass M and orbital radius r.",
        markScheme: [
          {
            point: "Applies Kepler's Third Law ratio (r_B / r_A)³ = (360 / 45)² = 64 cleanly.",
            keywords: ["64", "8.0", "kepler"],
          },
          {
            point: "Takes cube root to find r_B / r_A = 4.0 and calculates r_B = 2.4 × 10¹¹ m.",
            keywords: ["2.4", "4.0"],
          },
          {
            point: "Uses v ∝ 1/√r (or 2πr/T ratio) to obtain v_B / v_A = 0.50.",
            keywords: ["0.50", "half the speed"],
          },
          {
            point: "Explains that planet mass m cancels in GMm/r² = mv²/r, so orbits depend only on central star mass M and r.",
            keywords: ["cancels", "host star", "both sides"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid Kepler scaling." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds r_B correctly with arithmetic/ratio slip in v_B/v_A or missing mass-cancellation explanation." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate r_B = 2.4 × 10¹¹ m, v_B / v_A = 0.50, and clear algebraic explanation of mass cancellation." },
        ],
        commonError:
          "Swapping the exponents in Kepler's Third Law (writing (r_B/r_A)² = (T_B/T_A)³) or inverting the speed ratio to claim the outer planet travels faster (v_B/v_A = 2).",
      },
      {
        id: "d1-fields-motion-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "gravitational-fields-orbits",
        strategy: "Uniform-density planetary scaling across M, g, and v",
        marks: 4,
        question:
          "Two spherical planets X and Y have identical uniform average densities {{ρ}}, while Planet Y has three times the radius of Planet X ({{R_Y = 3 R_X}}). Deduce the exact ratios of (a) their masses {{M_Y / M_X}}, (b) their surface gravitational field strengths {{g_Y / g_X}}, and (c) the circular orbital speeds {{v_Y / v_X}} of satellites skimming just above each planet's surface ({{r ≈ R}}).",
        hints: [
          "Express planet mass via volume of a sphere: {{M = (4 / 3) pi R^3 ρ}}.",
          "Substitute {{M ∝ R^3}} into both {{g = G M / R^2}} and {{v = sqrt(G M / R)}}.",
        ],
        modelAnswer:
          "(a) For a uniform sphere of density ρ, mass is M = (4/3)πR³ρ ∝ R³. With R_Y = 3R_X, the mass ratio is M_Y / M_X = 3³ = 27. (b) Substituting into surface gravitational field strength g = GM/R² gives g = (4/3)πGρR ∝ R, so g_Y / g_X = 27 / 3² = 3. (c) For a skimming circular orbit at r = R, orbital speed is v = √(GM/R) = √((4/3)πGρR²) = R√((4/3)πGρ) ∝ R. Checking directly from the ratios gives v_Y / v_X = √((M_Y/M_X)/(R_Y/R_X)) = √(27/3) = √9 = 3.",
        markScheme: [
          {
            point: "Uses M = (4/3)πR³ρ ∝ R³ to deduce M_Y / M_X = 27.",
            keywords: ["27", "r³", "r^3"],
          },
          {
            point: "Substitutes into g = GM/R² to show g ∝ R and deduce g_Y / g_X = 3.",
            keywords: ["27 / 3", "g ∝ r", "4/3)πgρr"],
          },
          {
            point: "Substitutes into circular orbital speed v = √(GM/R) (or √(gR)) properly.",
            keywords: ["gm/r", "27/3"],
          },
          {
            point: "Evaluates √9 = 3 to conclude v_Y / v_X = 3.",
            keywords: ["√9 = 3", "sqrt(9)", "vy / vx = 3", "v y / v x = 3"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid scaling deduction." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds mass ratio 27 or g ratio 3, but fails to propagate both M and R into v." },
          { band: "3–4", marks: [3, 4], descriptor: "Clean algebraic scaling yielding M ratio = 27, g ratio = 3, and orbital speed ratio = 3." },
        ],
        commonError:
          "Treating planet mass as constant when radius triples (giving g_Y/g_X = 1/9 and v_Y/v_X = 1/√3), forgetting that constant density forces mass to grow as the cube of radius.",
      },
      {
        id: "d1-fields-motion-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Zero-potential coordinate and non-zero field gradient",
        marks: 4,
        question:
          "Two point charges {{q_1 = +6.0}} μC (at {{x = 0}}) and {{q_2 = -2.0}} μC (at {{x = 0.40}} m) are fixed along the x-axis in vacuum ({{k = 8.99 * 10^9}} N m² C⁻²). (a) Determine the position {{x}} between the two charges where the net electric potential {{V_e}} is zero. (b) Calculate the magnitude and direction of the net electric field at that exact zero-potential point. (c) Explain why {{E ≠ 0}} even though {{V_e = 0}} there.",
        hints: [
          "Solve the scalar equation {{k q_1 / x + k q_2 / (0.40 - x) = 0}} (note: linear, no squares!).",
          "At that point, check the direction of the field from {{+6.0}} μC and the field from {{-2.0}} μC — do they oppose or reinforce?",
          "Relate {{E}} to the spatial gradient of {{V_e}} using {{E = -ΔV_e / Δx}}.",
        ],
        modelAnswer:
          "(a) Setting scalar electric potential to zero between the charges gives k(6.0 μC)/x + k(−2.0 μC)/(0.40 − x) = 0, so 6.0 / x = 2.0 / (0.40 − x). Simplifying gives 3(0.40 − x) = x ⇒ 4x = 1.20 ⇒ x = 0.30 m (0.10 m from q₂). (b) At x = 0.30 m, both electric field vectors point in the +x direction (away from +6.0 μC and towards −2.0 μC), so their magnitudes add: E₁ = (8.99 × 10⁹ × 6.0 × 10⁻⁶) / 0.30² = 5.99 × 10⁵ N C⁻¹ and E₂ = (8.99 × 10⁹ × 2.0 × 10⁻⁶) / 0.10² = 1.80 × 10⁶ N C⁻¹. Thus E_net = 2.40 × 10⁶ N C⁻¹ in the +x direction. (c) Electric field equals the negative spatial gradient of potential (E = −ΔV_e / Δx), not the local value of V_e itself; here V_e crosses smoothly from positive to negative through zero with a steep downward slope, so E is large and non-zero.",
        markScheme: [
          {
            point: "Sets signed scalar potentials to sum to zero and solves accurately for x = 0.30 m.",
            keywords: ["0.30 m", "4x = 1.20"],
          },
          {
            point: "Recognises both E-field vectors point in +x and computes E₁ = 5.99 × 10⁵ N C⁻¹ and E₂ = 1.80 × 10⁶ N C⁻¹.",
            keywords: ["5.99", "1.80", "magnitudes add"],
          },
          {
            point: "Sums both fields to get E_net = 2.40 × 10⁶ N C⁻¹ directed in the +x direction.",
            keywords: ["2.40", "+x direction"],
          },
          {
            point: "Explains E = −ΔV_e/Δx depends on the potential gradient (slope) rather than the value of V_e at that point.",
            keywords: ["gradient", "slope", "not the local value"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid electric potential or field calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds x = 0.30 m correctly, but subtracts field vectors or confuses V = 0 with E = 0." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate x = 0.30 m, reinforced field 2.40 × 10⁶ N C⁻¹ in +x, and clear gradient explanation." },
        ],
        commonError:
          "Subtracting E₁ and E₂ instead of adding them (forgetting a positive test charge between opposite charges is pushed right by +q₁ AND pulled right by −q₂), or squaring distances when computing scalar potential V_e.",
      },
      {
        id: "d1-fields-motion-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Electrostatic potential energy conversion to kinetic energy",
        marks: 4,
        question:
          "A point charge {{Q = +4.0}} μC is fixed in vacuum ({{k = 8.99 * 10^9}} N m² C⁻²). A tiny sphere of mass {{2.0 * 10^(-6)}} kg carrying charge {{q = +1.5}} μC is released from rest at distance {{r_1 = 0.20}} m from {{Q}}. Calculate (a) the initial electrostatic potential energy of the pair, (b) the sphere's kinetic energy as it passes {{r_2 = 0.60}} m, and (c) its maximum possible speed after travelling very far away ({{r -> ∞}}).",
        hints: [
          "Compute {{E_(p,1) = (k Q q) / r_1}} (positive because like charges repel).",
          "Use conservation of energy: {{E_(k,2) = E_(p,1) - E_(p,2)}}, noting {{r_2 = 3 r_1}} means {{E_(p,2) = E_(p,1) / 3}}.",
          "At infinity {{E_p = 0}}, so all initial potential energy converts into {{(1/2) m v_max^2}}.",
        ],
        modelAnswer:
          "(a) Initial electrostatic potential energy is E_p,1 = k Q q / r₁ = (8.99 × 10⁹ × 4.0 × 10⁻⁶ × 1.5 × 10⁻⁶) / 0.20 = 0.05394 / 0.20 = +0.270 J (exact 0.2697 J). (b) At r₂ = 0.60 m (three times the initial separation), E_p,2 = 0.2697 / 3 = +0.0899 J. By conservation of energy, the kinetic energy gained is E_k,2 = E_p,1 − E_p,2 = 0.2697 − 0.0899 = 0.180 J. (c) As r → ∞, electrostatic potential energy falls to zero and the entire initial 0.2697 J becomes kinetic energy: ½ m v_max² = 0.2697 J ⇒ v_max = √(2 × 0.2697 / (2.0 × 10⁻⁶)) = √(2.697 × 10⁵) = 519 m s⁻¹.",
        markScheme: [
          {
            point: "Calculates initial electrostatic potential energy E_p,1 = +0.270 J (0.2697 J).",
            keywords: ["0.270", "0.2697"],
          },
          {
            point: "Calculates potential energy at 0.60 m as E_p,2 = 0.0899 J (or uses factor 1 − 1/3 = 2/3).",
            keywords: ["0.0899", "three times"],
          },
          {
            point: "Subtracts E_p,1 − E_p,2 to obtain kinetic energy E_k,2 = 0.180 J.",
            keywords: ["0.180", "0.1798"],
          },
          {
            point: "Equates ½mv_max² = 0.2697 J to find maximum speed v_max = 519 m s⁻¹ (accept 520 m s⁻¹, from 0.270 J).",
            keywords: ["519","520","2.697"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid electrostatic energy conservation calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Finds E_p,1 correctly (or erroneously attempts F = ma with constant force) with incomplete parts (b)–(c)." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate E_p,1 (0.270 J), E_k,2 (0.180 J), and terminal speed v_max (519 m s⁻¹) via energy conservation." },
        ],
        commonError:
          "Trying to use uniform-acceleration kinematics (v² = 2as) with the initial Coulomb force — the repulsive force weakens continuously as 1/r², so energy conservation via potential energy is mandatory.",
      },
      {
        id: "d1-fields-motion-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "electric-magnetic-fields",
        strategy: "External zero-field point for opposite-sign charges",
        marks: 4,
        question:
          "Two point charges {{q_1 = +2.0}} μC (at {{x = 0}}) and {{q_2 = -8.0}} μC (at {{x = 0.30}} m) are fixed along the x-axis. (a) Explain why there is no position between {{x = 0}} and {{x = 0.30}} m where the net electric field is zero. (b) Determine the exact x-coordinate where the net electric field is zero.",
        hints: [
          "Place a positive test charge between the two charges and check the direction of the push from {{+2.0}} μC and the pull from {{-8.0}} μC.",
          "Look outside on the side of the smaller-magnitude charge ({{x < 0}}) at distance {{d}} left of the origin, and solve by taking the square root of both sides.",
        ],
        modelAnswer:
          "(a) Anywhere between x = 0 and x = 0.30 m, a positive test charge is repelled in the +x direction by +2.0 μC and simultaneously attracted in the +x direction by −8.0 μC. Because both electric field vectors point in the same direction, they reinforce and can never cancel. (b) Outside on the side of the smaller-magnitude charge (at x = −d, a distance d left of q₁ and d + 0.30 m left of q₂), the two fields point in opposite directions. Equating magnitudes gives k(2.0 μC) / d² = k(8.0 μC) / (d + 0.30)², so ((d + 0.30) / d)² = 4. Taking the positive square root yields (d + 0.30) / d = 2 ⇒ d + 0.30 = 2d ⇒ d = 0.30 m. Hence the null-field point sits at −0.30 m along the negative x-axis (coordinate −30 cm).",
        markScheme: [
          {
            point: "Explains that between the charges both field vectors point in +x (repelled by +q₁, attracted by −q₂) so they reinforce rather than cancel.",
            keywords: ["same direction", "reinforce", "repelled"],
          },
          {
            point: "Locates candidate null point outside on the side of the smaller charge (x < 0) where fields oppose.",
            keywords: ["smaller-magnitude", "opposite directions", "left of"],
          },
          {
            point: "Sets 2.0 / d² = 8.0 / (d + 0.30)² and takes square root cleanly to get (d + 0.30)/d = 2.",
            keywords: ["square root", "2d", "d + 0.30"],
          },
          {
            point: "Solves for d = 0.30 m and states the signed coordinate −0.30 m (on the negative x-axis).",
            keywords: ["-0.30", "negative x-axis", "-30 cm"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid vector-field reasoning." },
          { band: "1–2", marks: [1, 2], descriptor: "Explains non-cancellation between charges OR sets up equation with sign/root errors." },
          { band: "3–4", marks: [3, 4], descriptor: "Clear vector explanation for the interior region plus exact square-root solution yielding x = −0.30 m." },
        ],
        commonError:
          "Solving between the charges (2/x² = 8/(0.30 − x)² → x = +0.10 m) without checking vector directions, or looking beyond the larger charge (−8.0 μC) where its stronger, closer field always dominates.",
      },
      {
        id: "d1-fields-motion-p4-q07",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "motion-em-fields",
        strategy: "Velocity decomposition into helical components",
        marks: 3,
        question:
          "Explain why a charged particle entering a uniform magnetic field at an oblique acute angle {{θ}} ({{0° < θ < 90°}}) follows a helical trajectory, identifying clearly what determines its circular radius, its cyclotron period, and its axial pitch.",
        hints: [
          "Resolve initial velocity {{v}} into {{v_∥ = v cos θ}} parallel to {{B}} and {{v_⊥ = v sin θ}} perpendicular to {{B}}.",
          "Describe the motion produced by each component separately, then state how radius, period, and pitch depend on them.",
        ],
        modelAnswer:
          "Resolve the entry velocity into two independent components: v_∥ = v cos θ parallel to the magnetic field and v_⊥ = v sin θ perpendicular to the field. Because parallel motion experiences zero magnetic force (sin 0° = 0), the particle drifts steadily along B at constant speed v_∥. Simultaneously, the perpendicular component experiences a constant-magnitude magnetic force q v_⊥ B perpendicular to both v_⊥ and B, supplying centripetal force for uniform circular motion of radius r = m v_⊥ / (qB) = (m v sin θ) / (qB) and cyclotron period T = 2πm / (qB) (independent of both speed and angle). Superposing uniform circular motion with steady axial drift traces a helix whose axial pitch (advance per revolution) is p = v_∥ T = (2π m v cos θ) / (qB).",
        markScheme: [
          {
            point: "Resolves velocity into v_∥ = v cos θ (zero magnetic force, steady drift along B) and v_⊥ = v sin θ (uniform circular motion).",
            keywords: ["v cos θ", "v sin θ", "steady", "drifts"],
          },
          {
            point: "Identifies circular radius r = (m v sin θ)/(qB) and speed-independent cyclotron period T = 2πm/(qB).",
            keywords: ["2πm / (qb)", "2πm/(qb)", "sin θ) / (qb)"],
          },
          {
            point: "Combines both motions into a helix and states axial pitch p = v_∥ T = (2π m v cos θ)/(qB).",
            keywords: ["helix", "v∥ t", "cos θ) / (qb)"],
          },
        ],
        commonError:
          "Swapping sin θ and cos θ between radius and pitch, or claiming the cyclotron period T increases when the entry angle θ changes (T = 2πm/(qB) is completely independent of θ and v).",
      },
      {
        id: "d1-fields-motion-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Quantitative helical cyclotron motion",
        marks: 5,
        question:
          "A proton ({{m_p = 1.67 * 10^(-27)}} kg, {{q = +1.60 * 10^(-19)}} C) enters a uniform magnetic field {{B = 0.20}} T at speed {{v = 5.0 * 10^6}} m s⁻¹ at an angle of {{30°}} to the magnetic field lines ({{sin 30° = 0.500}}, {{cos 30° = 0.866}}). Calculate (a) the perpendicular and parallel velocity components, (b) the circular radius of the helical path, (c) the cyclotron period {{T}}, and (d) the pitch (axial distance advanced in one full revolution).",
        hints: [
          "Compute {{v_⊥ = v sin 30°}} and {{v_∥ = v cos 30°}} carefully.",
          "Use {{v_⊥}} (NOT total {{v}}!) in {{r = m_p v_⊥ / (q B)}}.",
          "Compute {{T = 2 pi m_p / (q B)}} and multiply {{p = v_∥ T}}.",
        ],
        modelAnswer:
          "(a) Resolving the entry velocity gives v_⊥ = v sin 30° = 5.0 × 10⁶ × 0.500 = 2.50 × 10⁶ m s⁻¹ and v_∥ = v cos 30° = 5.0 × 10⁶ × 0.866 = 4.33 × 10⁶ m s⁻¹. (b) Circular motion is governed solely by v_⊥: r = m_p v_⊥ / (q B) = (1.67 × 10⁻²⁷ × 2.50 × 10⁶) / (1.60 × 10⁻¹⁹ × 0.20) = (4.175 × 10⁻²¹) / (3.20 × 10⁻²⁰) = 0.130 m (13.0 cm, exact 0.1305 m). (c) Cyclotron period is T = 2π m_p / (q B) = (2π × 1.67 × 10⁻²⁷) / (3.20 × 10⁻²⁰) = 3.28 × 10⁻⁷ s. (d) Axial pitch equals parallel drift speed times one period: p = v_∥ T = (4.33 × 10⁶) × (3.279 × 10⁻⁷) = 1.42 m.",
        markScheme: [
          {
            point: "Calculates perpendicular velocity v_⊥ = 2.50 × 10⁶ m s⁻¹.",
            keywords: ["2.50"],
          },
          {
            point: "Calculates parallel velocity v_∥ = 4.33 × 10⁶ m s⁻¹.",
            keywords: ["4.33"],
          },
          {
            point: "Uses r = m_p v_⊥ / (qB) to find helical radius r = 0.130 m (accept 0.131 m or 13.0 cm).",
            keywords: ["0.130", "0.131", "13.0"],
          },
          {
            point: "Calculates cyclotron period T = 2πm_p / (qB) = 3.28 × 10⁻⁷ s.",
            keywords: ["3.28", "3.279"],
          },
          {
            point: "Multiplies p = v_∥ T accurately to obtain axial pitch p = 1.42 m.",
            keywords: ["1.42"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid helical calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Resolves components or computes T, but uses full speed v in radius or swaps sin/cos." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurate velocity decomposition, radius, and period with one arithmetic/component slip." },
          { band: "5", marks: [5, 5], descriptor: "Complete, exact multi-step calculation: v_⊥ = 2.50 × 10⁶ m s⁻¹, v_∥ = 4.33 × 10⁶ m s⁻¹, r = 0.130 m, T = 3.28 × 10⁻⁷ s, p = 1.42 m." },
        ],
        commonError:
          "Substituting the full entry speed 5.0 × 10⁶ m s⁻¹ instead of v_⊥ = 2.50 × 10⁶ m s⁻¹ into r = mv/(qB), doubling the calculated helix radius to 0.261 m.",
      },
      {
        id: "d1-fields-motion-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "motion-em-fields",
        strategy: "Superposition of parallel-wire magnetic forces",
        marks: 5,
        question:
          "Three long straight parallel horizontal wires lie in the same plane running south-to-north, spaced {{0.050}} m apart from west to east: Wire A (west) carries {{6.0}} A north, Wire B (middle) carries {{4.0}} A north, and Wire C (east) carries {{8.0}} A south ({{μ_0 = 4 pi * 10^(-7)}} T m A⁻¹). Calculate (a) the magnitude and direction of the magnetic force per unit length exerted on Wire B by Wire A, (b) the magnitude and direction of the magnetic force per unit length exerted on Wire B by Wire C, and (c) the resultant magnetic force on a {{2.5}} m length of Wire B.",
        hints: [
          "Remember: parallel currents in the same direction attract; currents in opposite directions repel!",
          "Determine the west/east direction of each force on Wire B carefully before combining them.",
          "Multiply the net force per unit length by {{L = 2.5}} m at the end.",
        ],
        modelAnswer:
          "(a) Wire A (6.0 A north) and Wire B (4.0 A north) carry currents in the same direction, so they attract: Wire A pulls Wire B due west (towards A) with f_AB = μ₀ I_A I_B / (2πr) = (2.00 × 10⁻⁷ × 6.0 × 4.0) / 0.050 = 9.60 × 10⁻⁵ N m⁻¹ due west. (b) Wire C (8.0 A south) and Wire B (4.0 A north) carry currents in opposite directions, so they repel: Wire C pushes Wire B away from C, which is also due west, with f_CB = (2.00 × 10⁻⁷ × 8.0 × 4.0) / 0.050 = 1.28 × 10⁻⁴ N m⁻¹ due west. (c) Because both forces act due west, they add directly: f_net = 9.60 × 10⁻⁵ + 1.28 × 10⁻⁴ = 2.24 × 10⁻⁴ N m⁻¹ due west. Multiplying by length L = 2.5 m gives resultant force F = 2.24 × 10⁻⁴ × 2.5 = 5.60 × 10⁻⁴ N (0.560 mN) due west.",
        markScheme: [
          {
            point: "Calculates f_AB = 9.60 × 10⁻⁵ N m⁻¹ using μ₀I₁I₂/(2πr).",
            keywords: ["9.60"],
          },
          {
            point: "Identifies attraction by Wire A pulls Wire B due west.",
            keywords: ["attract", "pulls wire b due west", "due west"],
          },
          {
            point: "Calculates f_CB = 1.28 × 10⁻⁴ N m⁻¹ and identifies repulsion from Wire C pushes Wire B due west as well.",
            keywords: ["1.28", "repel", "also due west"],
          },
          {
            point: "Adds the two reinforcing westwards forces per unit length to obtain f_net = 2.24 × 10⁻⁴ N m⁻¹.",
            keywords: ["2.24", "add directly"],
          },
          {
            point: "Multiplies by 2.5 m to obtain resultant force F = 5.60 × 10⁻⁴ N (0.560 mN) due west.",
            keywords: ["5.60", "0.560"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid parallel-wire force calculation." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes individual force magnitudes with incorrect directions or subtracts them." },
          { band: "3–4", marks: [3, 4], descriptor: "Correct directions and addition to 2.24 × 10⁻⁴ N m⁻¹, with minor slip multiplying by 2.5 m." },
          { band: "5", marks: [5, 5], descriptor: "Complete vector analysis yielding 9.60 × 10⁻⁵ N m⁻¹ west, 1.28 × 10⁻⁴ N m⁻¹ west, and 5.60 × 10⁻⁴ N (0.560 mN) west." },
        ],
        commonError:
          "Subtracting f_AB from f_CB because wires A and C sit on opposite sides of Wire B — failing to notice that attraction from the west and repulsion from the east both push Wire B westwards!",
      },
      {
        id: "d1-fields-motion-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "gravitational-electric-potentials-hl",
        strategy: "Surface launch energy budget: parking orbit vs direct escape",
        marks: 6,
        question:
          "A space-physics team compares two missions launching a probe of mass {{m}} from rest on the surface of a non-rotating spherical planet (mass {{M}}, radius {{R}}): Mission 1 inserts the probe into a circular parking orbit of radius {{3 R}}, whereas Mission 2 launches it directly to escape to infinity. Derive expressions in terms of {{G}}, {{M}}, {{m}}, and {{R}} for the minimum mechanical energy required for each mission, evaluate their ratio, and explain quantitatively why a probe already in that {{3 R}} circular orbit needs only one-sixth of the surface escape energy to escape completely.",
        hints: [
          "Write initial energy at rest on the surface ({{E_0 = -G M m / R}}), total circular orbit energy at {{3 R}} ({{E_orb = -G M m / (2 * 3 R)}}), and total energy at infinity ({{0}}).",
          "Compute {{ΔE_1 = E_orb - E_0}} and {{ΔE_2 = 0 - E_0}}, then take their ratio {{ΔE_2 / ΔE_1}}.",
          "Break {{ΔE_1}} into potential-energy climb ({{R -> 3 R}}) plus orbital kinetic energy to show why {{5 / 6}} of the escape budget is already invested.",
        ],
        modelAnswer:
          "At rest on the planet's surface (r = R), the probe has zero kinetic energy and total mechanical energy E₀ = −GMm/R. In a circular parking orbit at radius r = 3R, total mechanical energy is E_orb = −GMm/(2 × 3R) = −GMm/(6R). Therefore Mission 1 requires minimum launch energy ΔE₁ = E_orb − E₀ = −GMm/(6R) − (−GMm/R) = +5GMm/(6R). For Mission 2 (direct escape to infinity, where E_∞ = 0), the required energy is ΔE₂ = 0 − (−GMm/R) = +GMm/R. Evaluating their ratio gives ΔE₂ / ΔE₁ = 1 / (5/6) = 6/5 = 1.20, showing that direct escape costs only 20% (one-fifth) more energy than reaching the 3R circular orbit. Once inside the 3R orbit, the remaining energy needed to raise total energy from −GMm/(6R) to zero is ΔE_rem = +GMm/(6R) = (1/6)ΔE₂. Quantitatively, five-sixths of the entire surface escape budget has already been supplied during Mission 1: two-thirds (4GMm/(6R)) lifted the probe up the gravitational potential well from R to 3R, while the extra one-sixth (+GMm/(6R)) is already stored as circular orbital kinetic energy that directly aids escape.",
        markScheme: [
          {
            point: "States initial surface energy E₀ = −GMm/R and circular orbit energy at 3R as E_orb = −GMm/(6R).",
            keywords: ["-gmm/r", "-gmm/(6r)", "6r"],
          },
          {
            point: "Derives Mission 1 launch energy ΔE₁ = E_orb − E₀ = +5GMm/(6R).",
            keywords: ["5gmm/(6r)", "5/6"],
          },
          {
            point: "Derives Mission 2 direct escape energy ΔE₂ = +GMm/R.",
            keywords: ["+gmm/r", "e∞ = 0", "direct escape"],
          },
          {
            point: "Evaluates the energy ratio ΔE₂ / ΔE₁ = 6/5 = 1.20 (or ΔE₁ / ΔE₂ = 5/6 = 0.83).",
            keywords: ["6/5","1.20","1.2","20%","0.83"],
          },
          {
            point: "Shows remaining energy from the 3R orbit to infinity is ΔE_rem = +GMm/(6R) = (1/6)ΔE₂.",
            keywords: ["+gmm/(6r)", "1/6"],
          },
          {
            point: "Explains quantitatively that 5/6 of the escape budget is already invested: 4/6 (2/3) climbing the potential well from R to 3R plus 1/6 already held as orbital kinetic energy.",
            keywords: ["five-sixths", "two-thirds", "potential well", "orbital kinetic energy"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "No valid gravitational energy derivation." },
          { band: "1–2", marks: [1, 2], descriptor: "Writes E₀ = −GMm/R or E_orb = −GMm/(6R) with algebraic slips or omits orbital kinetic energy." },
          { band: "3–4", marks: [3, 4], descriptor: "Correctly derives ΔE₁ = 5GMm/(6R), ΔE₂ = GMm/R, and ratio 6/5, with qualitative explanation of remaining escape energy." },
          { band: "5–6", marks: [5, 6], descriptor: "Complete derivation, exact 6/5 evaluation, and rigorous quantitative breakdown showing 4/6 potential climb + 1/6 orbital KE leaving only 1/6 to escape." },
        ],
        commonError:
          "Computing Mission 1 energy using only the change in gravitational potential energy (2GMm/(3R)) while omitting the orbital kinetic energy (+GMm/(6R)) needed to stay in circular orbit at 3R.",
      },
    ],
  },
];
