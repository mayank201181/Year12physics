# Episode 8 Storyboard — *Change It or Lose It!* (`d2-induction`)

**Series:** Frame Of Reference (Claude-inspired Sitcom · IB DP Physics 2025)  
**Topic:** D.4 Electromagnetic Induction (IB Physics **HL**)  
**Source of truth:** `lib/topics/d2-induction/guide.ts`  
**Cast:** `ethan` (Ethan Chua, 17), `prof_lin` (Dr Lin), `vector` (Vector), `flux` (Flux), `quanta` (Quanta), `narr` (Narrator)  
**Structure:** 8 scenes (`cold`, `flux`, `faraday`, `eddy`, `motional`, `acgen`, `recap`, `quiz`)

---

## `cold`: Change It or Lose It! (`card: False`)
IB Physics Lab P1 mockumentary cold open with quick confessional cuts and animated Episode 8 title card.
- `open`: Establishing shot of IB Physics Lab P1; location & HL D.4 pill pops bottom-centre.
- `ethan1`: Ethan smugly holds up his 5-blunder D.4 mock sheet ("10 T static MRI field induces huge voltage", "Plug plane angle into Φ = BA cos θ", "Flipping 180° gives zero flux change", "Copper pipe stops a falling magnet hovering in mid-air", "Doubling AC generator speed only doubles frequency").
- `lin1`: Dr Lin deadpan + Ethan shocked; red stamp **`0 / 5  HL INDUCTION ALERT`** slams onto stage with camera shake.
- `flux1`: **Showpiece beat** — Flux confessional featuring a live animated **Tilted Coil & 90°-Shifted Wave Preview** (`NΦ(t) = NBA cos ωt` vs `ε(t) = NBAω sin ωt`): static fields induce **ZERO** EMF; nature only generates EMF when flux linkage **changes**, and **θ** is ALWAYS measured to the **normal**, never the plane!
- `vec1`: Vector confessional card highlighting `180°` flip (`+NBA → −NBA` ⇒ `|Δ(NΦ)| = 2NBA`), Faraday's minus sign, and Lenz's law enforcing **conservation of energy**.
- `quanta1`: Quanta confessional card explaining eddy-current braking (`F_B ∝ v` → non-zero terminal velocity, never hovering) and AC generator speed scaling (`f → 2f` doubles BOTH peak EMF `ε₀ = 2πfNBA` AND frequency).
- `ethan2`: Ethan's Paper 2 emergency card in Lab P1.
- `title`: Animated `ibphyTitle` card for **FRAME OF REFERENCE — Episode 8: Change It or Lose It!** with full 5-cast lineup along bottom rail.

## `flux`: D.4 [HL] Magnetic flux & linkage
Dark spotlight stage & Lab P1; right-hand custom diagrams (`710 × 450`) beside cast on left.
- `rain1`: Animated **Rain-Hoop Analogy** panel: falling vertical rain droplets through a tilting hoop switching from flat (`θ = 0°`, max rain) to `60°` (`cos 60° = 0.5`, half) to edge-on (`θ = 90°`, zero), introducing **magnetic flux** `Φ = BA cos θ` and perpendicular component `B_⊥ = B cos θ`.
- `angle1`: **Showpiece 1** — Animated **Tilted Coil in Uniform B-Field**: glowing coil smoothly tilting in uniform horizontal blue `B` lines with red **normal vector n**, angle arc `θ` (B to normal), warning dashed angle `α = 90° − θ` (B to plane), live flux meter bar, `θ = 0°` vs `θ = 90°` orientation insets, and **N-C-N** mnemonic badge!
- `units1`: **Flux Linkage, Units & Gauss's Law** board: `NΦ = NBA cos θ`, SI unit **weber (Wb)** (`1 Wb = 1 T m² = 1 V s`), `1 T = 1 Wb m⁻²`, `1 cm² = 10⁻⁴ m²` warning banner, and closed-surface **Gauss's law for magnetism** (`Φ_closed = 0`, no magnetic monopoles).
- `three1`: Animated **Three Ways to Change Flux Linkage** 3-column visual (`Change B`, `Change A`, `Change θ`) showing pulsing B-arrows, sliding loop edge, and spinning AC coil.
- `tiltEx`: Worked Example 1 step panel (Tilted Circular Coil: `N = 250`, `r = 4.0 cm`, `B = 0.30 T`, plane at `30°` → `θ = 60°`, `A = 5.027×10⁻³ m²`, `Φ = 7.54×10⁻⁴ Wb`, `NΦ = 0.188 Wb`).
- `flipEx`: **Showpiece 2** — Animated **180° Coil Flip** diagram: coil flipping smoothly from `θ₁ = 0°` (`+0.40 Wb`) to `θ₂ = 180°` (`−0.40 Wb`) with red normal arrow reversing, proving `Δ(NΦ) = −0.40 − 0.40 = −0.80 Wb` (`|Δ(NΦ)| = 0.80 Wb = 2NBA`, double initial!).

## `faraday`: D.4 [HL] Faraday's & Lenz's laws
High-contrast dark induction stage with calculus-linked graphs, animated Lenz pole repulsion, and worked example.
- `far1`: **Faraday's Law** card + **10 T MRI Static-Field Zero-EMF** contrast box (`ε = −N ΔΦ/Δt = −Δ(NΦ)/Δt`, exact IB statement, zero EMF for any steady field).
- `open1`: Split comparison panel: **Open Circuit** (EMF IS induced across terminals, `I = 0`, no braking force) vs **Closed Conducting Circuit** (`I = ε/R` flows, Joule heating `I²Rt`, Lenz braking force acts).
- `graph1`: **Showpiece 1** — Synchronized **`NΦ–t` Negative Gradient & `ε–t` Area-Under-Curve** dual plot: top shows linear-ramp/flat/drop `NΦ(t)` with animated tangent probe (`ε = −d(NΦ)/dt`); bottom shows matching `ε(t)` pulse shading live to reveal `Area = |Δ(NΦ)| = N|ΔΦ|`.
- `lenz1`: **Lenz's Law & Conservation of Energy** split visual: green valid reality (approaching N pole induces N pole → repels → external mechanical work `W = Fd` becomes `I²Rt` heat) vs crossed-out red perpetual-motion violation (if S pole formed → runaway attraction → infinite free energy, forbidden!).
- `cog1`: **Showpiece 2** — Animated **C-O-G 3-Step Chain** (`Change → Oppose → Grip`) with bar magnet pushing its N pole toward a solenoid, glowing induced N badge, animated anticlockwise current dots, and examiner warning ("opposes the **CHANGE** in magnetic flux").
- `rampEx`: Worked Example 3 step panel (Ramping Field: `N = 500`, `4.0 cm` square → `A = 1.6×10⁻³ m²`, `R = 2.5 Ω`, `B: 0.15 → 0.65 T` in `0.080 s` → `|ε| = 5.0 V`, `I = 2.0 A`).

## `eddy`: D.4 [HL] Falling magnets & eddy currents
Dark lab stage featuring real-time falling-magnet animation, copper vs plastic pipe race, and real-world applications.
- `drop1`: **Showpiece 1** — Animated **Bar Magnet Falling Through Coil + Live Double-Pulse `ε–t` Graph**: magnet drops through a glowing solenoid while the live oscilloscope plots entry pulse (wider, lower peak, `+A₁`), middle flat zero (`ΔΦ/Δt = 0`), and exit pulse (opposite polarity, taller & narrower, `−A₂`).
- `asym1`: Annotated **Asymmetric Double-Pulse Breakdown** panel highlighting acceleration under gravity (`v_exit > v_entry`), steeper `|ΔΦ/Δt|`, shorter `Δt`, and the golden **Equal Areas** theorem (`|A₁| = |A₂| = NΦ_max`).
- `pipe1`: **Showpiece 2** — Animated **Plastic Pipe vs Copper Pipe Drop Race**: left magnet plunges rapidly through plastic; right magnet drifts slowly through copper as swirling glowing gold **eddy-current rings** light up ahead (repelling) and behind (attracting) the magnet!
- `term1`: **Terminal Velocity & Energy Balance** panel (`F_mag = mg` at `v_T`, why hovering at `v = 0` is impossible since `I ∝ v → 0`, rate of GPE loss `mg v_T = I²R` Joule heating in copper).
- `slit1`: **Vertical Slit vs Horizontal Washers** dual-cylinder visual: vertical cut severs circumferential eddy loops (free fall!) vs stacked horizontal copper rings preserving horizontal eddy circles (slow fall!).
- `apps1`: **Real-World Electromagnetic Induction** 3-card showcase: high-speed train & drop-tower eddy brakes (`F ∝ v`), induction cooktops (`20–50 kHz`, ferromagnetic pan `I²R`), and electric guitar pickups / dynamic microphones.

## `motional`: D.4 [HL] Motional EMF & sliding rails
Dark physics bench featuring animated sliding rod on U-rails, electron charge separation, power check, and moving-loop boundary test.
- `deriv1`: **Showpiece 1** — Animated **Sliding Rod on Conducting U-Rails (`B` into page ⊗)**: golden rod of length `L` slides smoothly right at velocity `v`, sweeping glowing amber area `ΔA = LvΔt` while Derivation 1 ticks through `ΔΦ = BLvΔt → |ε| = BvL` (plus oblique `BvL sin φ`).
- `deriv2`: Animated **Microscopic Electron Force Balance** inside an isolated moving rod (no wires!): free negative electrons deflect downward (`F_B = evB`) leaving top end `+` and bottom `−`, establishing internal upward `E` until `eE = evB ⇒ E = vB ⇒ ε = EL = BvL` (with Theme A.5 special relativity note `E' = vB`).
- `brake1`: **Showpiece 2** — Live **Current, Braking Force & Power Balance** panel on the closed rail loop (`I = BvL/R` flowing anticlockwise via animated dots, opposing red `F_B = BIL = B²L²v/R` matching blue `F_app`, `P_mech = F_app v = B²L²v²/R = ε²/R = P_elec`, and `B²L²` quadrupling scaling box).
- `rodEx`: Worked Example 5 step panel (`L = 0.40 m`, `v = 5.0 m s⁻¹`, `R = 1.5 Ω`, `B = 0.60 T` → `ε = 1.2 V`, `I = 0.80 A`, `F_app = F_B = 0.192 N`, `P_mech = P_elec = 0.96 W`).
- `vertEx`: Worked Example 6 step panel (Rod Falling on Vertical Rails: `m = 0.040 kg`, `L = 0.50 m`, `R = 0.50 Ω`, `B = 0.70 T`, `g = 9.8 m s⁻²` → `v_T = mgR/(B²L²) = 1.60 m s⁻¹`).
- `wing1`: Animated **Aircraft Wingspan in Earth's Vertical Field** (`L = 32 m`, `v = 250 m s⁻¹`, `B_V = 5.0×10⁻⁵ T` → `ε = 0.40 V`, plus fuselage return-wire paradox showing net loop EMF = `0`).
- `loop1`: Animated **Closed Rectangular Loop Entering, Crossing, and Leaving Uniform B**: green current pulses ONLY at entry and exit boundaries; strictly `ε_net = BvL − BvL = 0` (`ΔΦ = 0`) while wholly inside!

## `acgen`: D.4 [HL] AC generators & phase shift
Dark oscilloscope studio featuring rotating generator coil, synchronized cosine/sine waves, `f → 2f` comparator, and slip-ring vs commutator showdown.
- `spin1`: **AC Generator Equations & NBA-ω Mnemonic** panel: `ω = 2πf = 2π/T`, `NΦ(t) = NBA cos(ωt)`, Faraday derivative `ε(t) = −d(NΦ)/dt = NBAω sin(ωt) = ε₀ sin(ωt)`, `ε₀ = NBAω = 2πfNBA` ("NBA Wow!"), plus alternative tangential speed `v = ωr` derivation note.
- `phase1`: **Showpiece 1** — Animated **Spinning Coil + Synchronized `NΦ(t)` & `ε(t)` 90° Phase-Shift Plots**: rotating coil on left locked to vertical gold time cursor sweeping across `0, T/4, T/2, 3T/4, T` on stacked cosine `NΦ(t)` and sine `ε(t)` waves — showing visually why peak EMF occurs when flux crosses **ZERO** (plane ∥ B) and zero EMF occurs when flux is **MAX** (plane ⊥ B)!
- `double1`: **Showpiece 2** — Animated **Doubling Spin Rate (`f → 2f`) Oscilloscope Overlay**: baseline blue sine wave (`ε₀`, period `T`) overlaid with bright pulsing gold wave (`2ε₀`, period `T/2`) plus compact scaling table (`f → 2f`, `f → f/2`, double `N/B/A`).
- `rings1`: **Slip Rings (AC) vs Split-Ring Commutator (DC)** + **Load Torque & EV Regenerative Braking**: visual split showing smooth AC sine wave vs rectified all-positive `|ε₀ sin ωt|` DC lobes, plus Lenz load torque note (`I` rises → harder to turn; higher load `R` → easier to spin; 50 Hz Singapore grid alternators).
- `genEx`: Worked Example 7 step panel (`N = 200`, `A = 0.015 m²`, `f = 50 Hz`, `B = 0.20 T` → `NΦ₀ = 0.60 Wb`, `ω = 100π ≈ 314.2 rad s⁻¹`, `ε₀ = 60π ≈ 188 V`; doubled to `100 Hz` → `ε₀' = 120π ≈ 377 V`, `T' = 0.010 s`).
- `oscEx`: Worked Example 8 step panel (Oscilloscope trace `ε₀ = 12.0 V`, `T = 0.040 s` → `f = 25 Hz`, `ω = 50π ≈ 157.1 rad s⁻¹` → `NΦ₀ = ε₀/ω = 0.0764 Wb`, plus quick check `N = 100, A = 0.020 m², B = 0.40 T, ω = 25 rad s⁻¹ → ε₀ = 20 V`).

## `recap`: Save yourself some marks (`short: "★"`)
Lab P1 banner + 3 stacked HL D.4 mnemonic cards (`N-C-N`, `C-O-G`, `NBA-ω`) + 6 rapid confessional IB examiner trap cards (`t1`–`t6`) covering every `examMistake` in `guide.ts`.

## `quiz`: Quick-fire quiz (`short: "?"`)
`ibphyQuizScene` with 5 IB HL D.4 questions (`pause: 4.0` each), `outro` directing students to **Practise**, hidden cleanly before bespoke **Change It or Lose It Club** callback stinger panel (`sting1`–`sting2`).
