# Episode 7 Storyboard — *Negative Wells, Zero Work!* (`d1-fields-motion`)

**Series:** Frame Of Reference (Claude-inspired Sitcom · IB DP Physics 2025)  
**Topic:** D.1–D.3 Gravitational, Electric & Magnetic Fields (SL & HL)  
**Source of truth:** `lib/topics/d1-fields-motion/guide.ts`  
**Cast:** `ethan` (Ethan Chua, 17), `prof_lin` (Dr Lin), `vector` (Vector), `flux` (Flux), `quanta` (Quanta), `narr` (Narrator)  
**Structure:** 8 scenes (`cold`, `gravity`, `potentials`, `elecfields`, `cyclotron`, `wires`, `recap`, `quiz`)

---

## `cold`: Negative Wells, Zero Work! (`card: False`)
Lab P1 mockumentary cold open with quick confessional cuts and animated Episode 7 title card.
- `open`: Establishing shot of IB Physics Lab P1; location pill pops bottom-centre.
- `ethan1`: Ethan smugly displays his 5-trap Theme D mock card ("ISS floats because orbit has zero gravity", "Drag slows satellites down & V_g is positive", "Bigger charge pulls harder than tiny charge", "Magnetic fields speed up protons in a cyclotron", "Same-direction parallel currents repel").
- `lin1`: Dr Lin deadpan + Ethan shocked; red stamp **`0 / 5  IB MARK ALERT`** slams onto stage with camera shake.
- `flux1`: **Showpiece beat** — Flux confessional with animated **Gravitational Potential Well (`V_g = −GM/r`)** graph curving up toward zero at infinity, animated tangent gradient `g = −ΔV_g/Δr`, bound orbit `E_T = −GMm/(2r) < 0`, and `v_esc = √2 · v_orb` checklist badge!
- `vec1`: Vector confessional card covering magnetic Lorentz force (`F ⊥ v` → **ZERO work**, direction only), circular radius `r = mv/(qB)`, and **Fleming's Left-Hand Rule** electron reversal!
- `quanta1`: Quanta confessional card covering Coulomb's law (`F_e/F_g ≈ 1.2 × 10³⁶`, Newton's 3rd law equal forces), Millikan quantization (`q = ne`), and parallel currents (**Same = Attract**, **Opposite = Repel**).
- `ethan2`: Ethan's Paper 2 panic card in Lab P1.
- `title`: Animated `ibphyTitle` card for **FRAME OF REFERENCE — Episode 7: Negative Wells, Zero Work!** with full 5-cast lineup along bottom rail.

## `gravity`: D.1 Gravitation, orbits & Kepler
Mix of Lab P1 and dark orbital spotlight stage; right-hand custom diagrams (`710 × 450`) beside cast on left.
- `iss1`: **Showpiece 1** — Animated Earth + orbiting ISS (`R_E = 6370 km`, `h = 400 km`, `r = 6770 km`): live golden ISS orbiting with perpendicular green tangential `v = 7.67 km s⁻¹` and inward red `F_g` arrow (`90°` marker), showing `(6370/6770)² ≈ 89%` surface gravity → continuous **free fall**, NOT zero gravity!
- `newt1`: Animated Radial vs Uniform Field split panel: left shows inward radial arrows piercing expanding `4πr²` sphere explaining `g = GM/r² ∝ 1/r²` (plus `F = Gm₁m₂/r²`, centre-to-centre `r = R + h`, and uniform solid Earth `g(r) ∝ r` linear drop to centre); right shows local uniform `g ≈ 9.81 N kg⁻¹`.
- `orb1`: Circular orbit derivation & Kepler's Laws card (`GMm/r² = mv²/r → v = √(GM/r)`, satellite mass `m` cancels, higher = slower; `T² = (4π²/GM) r³`, ellipses + equal areas in equal times, Paper 1B `T²` vs `r³` linearisation gradient `4π²/GM`).
- `geo1`: **Showpiece 2** — Animated Geostationary Orbit panel: Earth spinning west-to-east with glowing equatorial city dot locked beneath a geostationary satellite at `r = 4.22 × 10⁷ m` (`h ≈ 35 800 km`), ticking off all 3 IB conditions (`T = 24 h = 86 400 s`, directly above equator, west-to-east).
- `issEx`: Worked Example 1 step panel (ISS: `r = 6.37×10⁶ + 0.40×10⁶ = 6.77×10⁶ m` → `(a) g = 8.69 N kg⁻¹`, `(b) v = 7.67 × 10³ m s⁻¹`, `(c) T = 5546 s = 92.4 min`).
- `kepEx`: Worked Example 2 Kepler Ratio Shortcut panel (Moon A `r_A = 2.0×10⁵ km, T_A = 3.0 days`, Moon B `r_B = 8.0×10⁵ km`: `(T_B/T_A)² = 4³ = 64 → T_B = 8 × 3.0 = 24 days` — `G` and `M` cancel!).

## `potentials`: D.1–D.2 [HL] Potentials & escape
High-contrast dark HL stage featuring potential wells, live orbital drag bars, and concentric equipotentials.
- `vg1`: **[HL]** Animated Gravitational Potential Well (`V_g = −GM/r`, `E_p = −GMm/r`): zero axis at `∞`, negative well from surface `R`, external positive work `W = mΔV_g > 0` climbing outward.
- `drag1`: **[HL]** **Showpiece 1** — Animated Circular Orbital Energies & **Atmospheric Drag Paradox** panel: live animated spiral inward while energy bars update (`E_k = +GMm/(2r)` rises, `E_p = −GMm/r` plunges twice as fast, `E_T = −GMm/(2r) < 0` becomes more negative) — proving drag actually **speeds up** a satellite!
- `esc1`: **[HL]** Escape Velocity derivation panel: `E_T = 0 → ½mv_esc² − GMm/r = 0 → v_esc = √(2GM/r) = √(2gr) = √2 · v_orb ≈ 1.414 v_orb` (independent of mass and launch direction).
- `marsEx`: **[HL]** Worked Example 3 (Mars: `M = 6.42×10²³ kg`, `R = 3.39×10⁶ m` → `(a) V_g = −1.26 × 10⁷ J kg⁻¹`, `(b) v_esc = √(−2V_g) = 5.03 × 10³ m s⁻¹`).
- `ve1`: **[HL]** Electric Potential `V_e = kq/r` & Scalar Superposition card: work per unit **positive** test charge from `∞` (`J C⁻¹ = V`), `+` hill vs `−` well, `E_p = kq₁q₂/r`, `W = qΔV_e`, algebraic scalar addition with signs.
- `midEx`: **[HL]** Worked Example 4 (Scalar Superposition at midpoint: `q₁ = +4.0 μC`, `q₂ = −2.0 μC`, `0.60 m` apart → `r = 0.30 m` → `q₁ + q₂ = +2.0 μC` → `V_e = +6.0 × 10⁴ V`).
- `eqp1`: **[HL]** **Showpiece 2** — Animated **Equipotentials & Negative Gradient (`g = −ΔV_g/Δr`, `E = −ΔV_e/Δr`)**: concentric gold dashed equipotentials (`−30, −20, −10 MJ kg⁻¹`) widening outward around `M`, crossed at **90°** by radial inward blue field lines, with an animated test mass gliding effortlessly along one ring (`W = 0`) + Mnemonic **Scalar = Single r; Vector = Squared r²**.
- `neut1`: **[HL]** Earth–Moon **Neutral Point** profile plot: summed negative potential curve peaking at a negative **saddle ridge** where `g = 0` (`ΔV_g/Δr = 0`), while `V_g < 0` (NOT zero!).

## `elecfields`: D.2 Coulomb, Millikan & B-fields
Dark electrostatics & magnetism stage with animated dipole lines, Millikan hover rig, and right-hand grip patterns.
- `coul1`: Proton Force Showdown (`F_e/F_g = ke²/(Gm_p²) ≈ 1.2 × 10³⁶` vs macroscopic charge cancellation) + Charge conservation & quantization (`q = ne`, `e = 1.60×10⁻¹⁹ C`) + Coulomb's Law (`F = kq₁q₂/r²`, dielectric `ε₀/ε`, Newton's 3rd law equal forces even if `q₁ = 100q₂`).
- `efld1`: Animated **Electric Dipole & Parallel Plates** split panel: dipole lines leaving `+q` and ending on `−q` (never cross, 90° to conductors, force on **positive** test charge `E = F/q`, negative charges move opposite to `E`) alongside uniform parallel plates `E = V/d` (N C⁻¹ ≡ V m⁻¹, inkjet printers).
- `zeroEx`: Worked Example 6 (Zero-Field Point square-root shortcut: `q₁ = +3.0 μC`, `q₂ = +12.0 μC`, `0.30 m` apart → `((0.30−x)/x)² = 4 → (0.30−x)/x = 2 → x = 0.10 m` from `q₁`).
- `mill1`: **Showpiece beat** — Animated **Millikan Oil-Drop Chamber**: `+981 V` upper plate, `0 V` lower plate, `d = 1.0 cm`, uniform downward blue `E`-field lines, glowing gold negative oil drop hovering steady as upward green `F_e = qE` balances downward red `W = mg`!
- `millEx`: Worked Example 5 calculation steps (`m = 3.2×10⁻¹⁵ kg`, `d = 0.010 m`, `V = +981 V` → `E = 9.81×10⁴ V m⁻¹` downward → upward `F_e` proves **negative** charge → `q = −3.2×10⁻¹⁹ C` → `n = q/e = 2` excess electrons → proved charge quantization!).
- `mag1`: Animated **Magnetic Field Patterns & Right-Hand Grip Rule** 3-panel board: bar magnet closed loops (`N → S` outside, `S → N` inside, no magnetic monopoles), straight wire concentric circles (`B ∝ 1/r`, thumb = `I`, fingers = `B`), and long solenoid (uniform inside, fingers = `I`, thumb = North).

## `cyclotron`: D.3 Charges in B & mass spec
High-energy dark accelerator stage with live deflecting charges, cyclotron laps, Bainbridge mass spectrometer, and E-vs-B trajectory showdown.
- `lor1`: Lorentz force `F = qvB sin θ` (`F = 0` stationary or parallel) + **Fleming's Left-Hand Rule (FBI)** + animated **Proton vs Electron Deflection** in `B` into page: proton bends **UP**, electron reverses second finger and bends **DOWN**!
- `cyc1`: **Showpiece 1** — Animated **Cyclotron Zero-Work Comparator**: proton at speed `v` (radius `r`) and proton at `2v` (radius `2r`) orbiting synchronously in uniform `B` into page, perpendicular green `v` and red `F_B` (`90°` → **zero work**, constant `E_k`!), completing every full circle in the **exact same period** `T = 2πm/(qB)`! Includes helical Aurora Borealis & CERN LHC `8.3 T` magnets callout.
- `vsel1`: **Showpiece 2** — Animated **Bainbridge Mass Spectrometer**: left crossed-field velocity selector (`+` top plate, `−` bottom plate, `E` down, `B` into page, `F_e = qE` down balancing `F_B = qvB` up → `v = E/B` undeflected regardless of `q` or `m`); right deflection chamber (`B'` into page) steering lighter `m₁` (`r₁`) and heavier `m₂` (`r₂`) ions along glowing semicircles to detector spots separated by **diameter** `Δd = 2(r₂ − r₁)`!
- `specEx`: Worked Example 7 (Carbon-12 spectrometer: `E = 4.0×10⁴ V m⁻¹`, `B = 0.20 T` → `(a) v = 2.0×10⁵ m s⁻¹`; `m = 1.992×10⁻²⁶ kg`, `q = +1.60×10⁻¹⁹ C` → `(b) r = 0.125 m = 12.5 cm`, detector strike at `2r = 25.0 cm`).
- `evsb1`: Animated **Uniform E-Field vs Uniform B-Field** trajectory split: top panel curves `+q` into an accelerating **parabola** (`E_k` rises); bottom panel curves `+q` into a constant-speed **circle** (`E_k` constant, zero work!).

## `wires`: D.3 Currents & parallel wires
Dark lab bench with animated current dots, concentric wire magnetic fields, and force-per-unit-length calculator.
- `bil1`: Current-carrying conductor `F = BIL sin θ` + microscopic `whyItWorks` derivation strip (`N = nAL` electrons → `F = NevB = (nAve)BL = BIL`) + railgun/motor energy note (Hall electric field & battery do the work, never static `B`).
- `par1`: **Showpiece beat** — Animated **Parallel Power Cables** 2-panel diagram: moving gold current dots along two vertical wires (`I₁`, `I₂`), Wire 1's circular `B₁ = μ₀I₁/(2πr)` crossing Wire 2 into the page → **Same direction = Friends (Attract)** vs **Opposite directions = Foes (Repel)**, `F/L = μ₀I₁I₂/(2πr)` (`μ₀/(2π) = 2.00×10⁻⁷ N A⁻²`), equal Newton's 3rd-law forces even when `I₁ ≠ I₂`!
- `parEx`: Worked Example 8 (Parallel power cables: `r = 0.10 m`, `I₁ = 5.0 A`, `I₂ = 8.0 A` same direction, `L = 2.0 m` → `F/L = 8.0×10⁻⁵ N m⁻¹`, `F = 1.6×10⁻⁴ N` attractive towards the `5.0 A` cable) + straight wire quick check (`L = 0.50 m`, `I = 4.0 A`, `B = 0.30 T`, `90°` → `0.60 N`).
- `sumD`: Unified Theme D.1–D.3 reference grid contrasting Gravitational, Electric, and Magnetic field laws.

## `recap`: Save yourself some marks (`short: "★"`)
Lab P1 banner + 3 stacked Theme D mnemonic cards + 6 rapid confessional IB examiner trap cards (`t1`–`t6`) covering all 7 `examMistakes` from `guide.ts`.

## `quiz`: Quick-fire quiz (`short: "?"`)
`ibphyQuizScene` with 5 IB D.1–D.3 questions (`pause: 4.0` each), `outro` directing students to **Practise**, hidden cleanly before bespoke **Negative Wells, Zero Work Club** callback stinger panel (`sting1`–`sting2`).
