# Frame Of Reference — Episode 1 Storyboard
**Topic:** `a1-mechanics` — A.1–A.3 Kinematics, Forces, Momentum & Energy (IB DP Physics 2025, SL)
**Episode Title:** *Real Forces Only!*
**Cast:** Ethan (`ethan`), Dr Lin (`prof_lin`), Vector (`vector`), Flux (`flux`), Quanta (`quanta`), Narrator (`narr`)
**Sets & Kit:** `ibphyDirector`, `ibphyRoom` (IB Physics Lab P1), `ibphyStageBg`, `ibphyTitle`, confessionals (`ibphyConf`), `ibphyCard`, `ibphySteps`, `ibphyCompare`, `ibphyStamp`, `ibphyQuizScene`.
**Stage Rules:** 1200 × 750 SVG; keep top-left (`x < 560, y < 100`) clear for the chapter tag; cast usually positioned left (`x ≈ 205–245`) while animated diagrams & cards occupy right (`x ≈ 760–790`).

---

## 00 `cold`: Real Forces Only! (`card: False`)
Lab P1 room cold open → rapid confessionals for Vector, Flux & Quanta → `FRAME OF REFERENCE` Episode 1 title card with full 5-cast lineup.
- `open`: Camera eases into IB Physics Lab P1; location pill pops at bottom (`IB Physics Lab P1 · Singapore · IB DP Physics 2025`).
- `ethan1`: Ethan smugly holds up his 4-trap Theme A mock card ("Peak: v=0, a=0", "Static friction = μ_s F_N always", "Add centrifugal arrow to FBD", "Rebound at same speed → Δp = 0").
- `lin1`: Dr Lin deadpans next to shocked Ethan; red `0 / 4  IB MARK ALERT` stamp slams down with camera shake.
- `vec1`: **SHOWPIECE (Cold Open):** Vector confessional with animated FBD Purge Panel — real arrows (Weight `mg`, Tension `T`, Normal `F_N`) glow green while fake `CENTRIFUGAL` and `ma` arrows cross out and fade, alongside `F_f ≤ μ_s F_N` badge.
- `flux1`: Flux confessional with projectile peak card (`v_y = 0`, `v_x = u cos θ ≠ 0`, `a = −9.81 m s⁻²` downwards) and sign-flip rebound (`Δp = m(v − (−u))` doubles!).
- `quanta1`: Quanta confessional showing momentum conservation (all isolated collisions) vs mechanical energy conservation (`E_k + E_p + E_H = const`) and `g = 9.81 m s⁻²`.
- `ethan2`: Ethan panics in Lab P1 (`MOCK EXAM EMERGENCY — Rebuilding A.1–A.3 from zero`).
- `title`: Full-screen `FRAME OF REFERENCE — Episode 1: Real Forces Only!` title card with all five cast lined up along the stage apron.

---

## 01 `kinematics`: A.1 Motion graphs & SUVAT
Lab P1 & Stage spotlight. Contrasts scalars/vectors, builds the 3-graph gradient/area bridge, proves `s = ut + ½at²` geometrically, introduces SUVAT + "Spot the Missing Letter", and works the braking car example.
- `scal1`: `ibphyCompare` split card: Scalars (distance, speed — magnitude only) vs Vectors (displacement `s`, velocity `v = Δs/Δt`, acceleration `a = Δv/Δt` — magnitude + direction).
- `graph1`: 3-row Motion Graph Decoder (`s–t`, `v–t`, `a–t`) showing Gradient (`v`, `a`, jerk) and Area (`—`, displacement `Δs` signed vs total distance unsigned, `Δv`).
- `area1`: **SHOWPIECE:** Animated `v–t` trapezium proof of `s = ut + ½at²` — straight velocity ramp from `u` to `v = u + at` draws in, then splits live into glowing blue rectangle (`Area = ut`) plus amber right triangle (`Area = ½·t·(at) = ½at²`), highlighting total displacement!
- `suvat1`: 4-row `ibphySteps` SUVAT selector with "Spot the Missing Letter" tags (`NO s`, `NO v`, `NO t`, `NO a`) revealing sequentially.
- `const1`: Warning card in Flux confessional: SUVAT is valid ONLY for constant acceleration (`a = −g = −9.81 m s⁻²` if up is `+`) — crossed-out skydiver with drag & oscillating spring!
- `brake1`: Animated Braking Car Stage (`u = 24.0 m s⁻¹` decelerating smoothly to `v = 0` over `s = 72.0 m`) with live equation callout: `v² = u² + 2as` → `0 = 576 + 144a` → `a = −4.00 m s⁻²`.
- `brake2`: Second stage on braking board: `s = ((u + v)/2)t` → `72.0 = 12.0t` → `t = 6.00 s`, checked with `v = u + at`.

---

## 02 `projectiles`: A.1 Projectiles & air resistance
Stage spotlight + confessionals. Starts with the balcony drop-vs-horizontal-fire discovery, animates an oblique 2D parabola with live vector components, solves the golf ball worked example, and compares vacuum vs air resistance + terminal velocity.
- `balc1`: Animated Balcony Discovery Panel: Sphere A (dropped from rest) and Sphere B (fired horizontally at `18 m s⁻¹`) fall in lockstep with matching horizontal dashed level lines, hitting ground simultaneously at `t = √(2h/g)` (`a_x = 0`, `a_y = −g`).
- `decomp1`: **SHOWPIECE:** Live Animated 2D Oblique Projectile Parabola! Projectile glides along the curve while a constant-length green horizontal arrow `v_x = u cos θ` rides with it and a red vertical arrow `v_y = u sin θ − gt` shrinks to zero at the peak, then grows downwards.
- `peak1`: Zoomed Peak Callout on the parabola: `v_y = 0` ONLY — horizontal `v_x = u cos θ` continues and downward acceleration `a = 9.81 m s⁻²` stays active (`v ≠ 0`, `a ≠ 0`!).
- `golf1`: Worked Example Board Part 1 (Golf Ball, `u = 25.0 m s⁻¹`, `θ = 36.9°`, `sin = 0.600`, `cos = 0.800`): live component split `u_x = 20.0 m s⁻¹`, `u_y = 15.0 m s⁻¹`, then `0 = 15.0² − 2(9.81)H` → `H = 11.5 m`.
- `golf2`: Worked Example Board Part 2: Total flight time `T = 2u_y/g = 30.0 / 9.81 = 3.058 s` → Range `R = u_x T = 20.0 × 3.058 = 61.2 m`, plus cliff strategy badge (`y = −h` at landing; cliff optimal angle `< 45°`, level ground `45°`).
- `drag1`: Animated Ideal Blue Parabola vs Dashed Amber Air-Resistance Curve (lower peak, shorter range, asymmetric steeper descent — badminton shuttlecock example).
- `term1`: Animated Falling Sphere with upward drag arrow `F_d` growing until it matches downward weight `mg` (`F_d = mg`, `F_net = 0`, `a = 0` → constant **terminal velocity**).

---

## 03 `forces`: A.2 Newton's laws, FBDs & friction
Lab P1 & Stage spotlight. Establishes FBD discipline and equilibrium, busts the Newton's 3rd-Law book-on-table trap, resolves the self-adjusting static friction puzzle, animates an inclined-plane FBD + worked example, covers the pulley trick, and finishes with IB FA2025 elastic/buoyant/viscous forces.
- `fbd1`: FBD Rules & Translational Equilibrium Card (`REAL ONLY` — Weight, Normal, Tension, Friction, Drag, Upthrust; NEVER draw velocity or `ma`; `ΣF = 0` means rest OR constant velocity).
- `laws1`: Newton's 1st, 2nd (`F = Δp/Δt = ma`) & 3rd Law (`F_AB = −F_BA`) 3-row panel.
- `third1`: Animated Textbook-on-Table 3rd-Law Trap Diagram: red `✗ NOT a 3rd-Law pair` between `W` and `F_N` (same object, different force types), contrasted with green `✓ TRUE pair`: Earth pulls book down ↔ Book pulls Earth up!
- `fric1`: Self-Adjusting Static Friction Discovery (`10 kg` crate on `20°` ramp, `μ_s = 0.45`): shows `mg sin 20° = 33.6 N` vs ceiling `μ_s F_N = 41.5 N` — static friction equals `33.6 N` (NOT `41.5 N`!), while sliding uses dynamic `F_f = μ_d F_N` (`μ_d < μ_s`).
- `ramp1`: **SHOWPIECE:** Animated Inclined-Plane FBD (`5.0 kg`, `θ = 30°`, `μ_d = 0.25`, `g = 9.81 m s⁻²`)! Solid real arrows (`mg`, `F_N`, `F_f`) and dashed resolved components (`mg sin θ` down slope, `mg cos θ` into slope) animate in with mnemonic banner **"SIN Slides down the Slope; COS Clings to the Contact"**.
- `ramp2`: Live Step-by-Step Ramp Calculation Panel: `mg sin 30° = 24.53 N`, `F_N = 42.48 N`, `F_f = 10.62 N`, `F_net = 13.91 N` → `a = 2.78 m s⁻²` (mass cancels: `a = g(sin θ − μ_d cos θ)`!).
- `pulley1`: Animated Connected-Masses Pulley Diagram (`3.0 kg` smooth table + `2.0 kg` hanging): whole-system trick `a = 19.62 / 5.0 = 3.92 m s⁻²`, then isolate `3.0 kg` block → `T = 11.8 N`.
- `fluid1`: IB FA2025 A.2 Forces Trio Card: Hooke's law `F_H = −kx`, Archimedes buoyancy `F_b = ρVg`, and Stokes' viscous drag `F_d = 6πηrv` with sphere terminal balance `F_b + F_d = mg`.

---

## 04 `momentum`: A.2 Momentum, impulse & collisions
Stage spotlight & confessionals. Defines momentum and general 2nd Law, solves the cricket-ball rebound sign flip, animates the twin `F–t` impulse curves (hard crash vs airbag), classifies elastic/inelastic/explosion collisions, and animates the 1D trolley collision worked example.
- `mom1`: Momentum & General 2nd Law Card (`p = mv`, units `kg m s⁻¹ ≡ N s`, `F = Δp/Δt` works even for continuous mass flow like rockets & water jets).
- `crick1`: Animated Cricket Ball Rebound Diagram (`0.15 kg`, `u = −30 m s⁻¹` → `v = +30 m s⁻¹` in `0.010 s`): crosses out `30 − 30 = 0`, highlights sign flip `Δp = 0.15 × (30 − (−30)) = +9.0 N s` and `F = 900 N`!
- `imp1`: **SHOWPIECE:** Animated Dual `F–t` Graph! Tall narrow red peak (hard impact, small `Δt`, huge `F`) morphs/compares beside wide blue curve (airbag / crumple zone, ~15 ms → ~100 ms, large `Δt`, 6× smaller `F`) with glowing shaded areas showing **IDENTICAL Area `J = Δp`**!
- `cons1`: Conservation of Linear Momentum Card (`ΣF_ext = 0` isolated system → `m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂`; 2D conserves `p_x` & `p_y` independently; proved from Newton's 3rd Law `F_AB Δt = −F_BA Δt`).
- `coll1`: Three-way Collision Classifier Card: **Elastic** (`p` & `E_k` conserved), **Inelastic** (`p` conserved, `E_k` ↓ to heat/sound), **Explosion** (`p` conserved, `E_k` ↑ from stored energy).
- `trol1`: Animated 1D Inelastic Trolley Track! `2.0 kg` trolley (`+4.5 m s⁻¹`) and `1.0 kg` trolley (`−1.5 m s⁻¹`) glide toward each other, collide, lock together, and move right at `+2.5 m s⁻¹` (`p_i = 9.0 − 1.5 = +7.5 kg m s⁻¹`).
- `trol2`: Energy-Loss Ledger below the track: `E_ki = 20.25 + 1.125 = 21.375 J` → `E_kf = 9.375 J` → **12.0 J dissipated** to thermal energy & sound (momentum still conserved!).

---

## 05 `circular`: A.2 Uniform circular motion
Stage spotlight & confessionals. Animates an orbiting body with live perpendicular velocity/centripetal vectors, kills the "centrifugal force" myth with a snapping-string animation, calculates flat-bend cornering + F1 Marina Bay downforce, and analyzes vertical loops (`v_min = √(gr)`).
- `ucm1`: **SHOWPIECE:** Live Animated Uniform Circular Motion Orbit! Glowing orb revolves smoothly at radius `r`; blue tangent vector `v` rotates perpendicular to inward red `a_c` and `F_c` vectors with right-angle square; live formulas `ω = Δθ/Δt = 2π/T = 2πf` (`rad s⁻¹`), `v = ωr`, `a = v²/r = ω²r = 4π²r/T²`, `F_c = mv²/r`.
- `snap1`: Animated String-Snap Cutaway: orb revolves, string snaps at top, and orb flies straight along the **tangent** (Newton's 1st Law, `F_net = 0`), crossing out a fake outward "centrifugal" arrow! Plus `F_c ⊥ v` → **ZERO work done** (`ΔE_k = 0`).
- `bend1`: Flat Circular Bend Worked Board (`1200 kg` car, `r = 50.0 m`, `μ_s = 0.60`, `g = 9.81 m s⁻²`): static friction supplies `F_c` → `mv²/r ≤ μ_s mg` → `m` cancels! `v_max = √(0.60 × 9.81 × 50.0) = 17.2 m s⁻¹`!
- `f1`: Singapore F1 Marina Bay Cornering Card: aerodynamic downforce boosts `F_N` without adding mass `m`, raising max static friction `μ_s F_N` for `> 4g` lateral cornering!
- `loop1`: Animated Vertical Roller-Coaster Loop Diagram: bottom equation `F_N − mg = mv²/r` (max normal/tension) vs top equation `F_N + mg = mv²/r` → minimum contact speed (`F_N = 0`) is `v_min = √(gr)` (mass cancels; teardrop loops tighten top `r` and widen bottom `r`!).

---

## 06 `energy`: A.3 Work, energy, power & efficiency
Stage spotlight & confessionals. Covers mechanical work (`W = Fs cos θ` & `F–s` area), the three energy stores + `E_k = p²/(2m)` recoil proof, path-independent energy conservation (two sleds), an animated spring-launcher-to-ramp showpiece, power `P = Fv`, and an animated Sankey + hoist worked calculation.
- `work1`: Mechanical Work Card: `W = Fs cos θ` (`1 J = 1 N m`), `θ = 90°` → `W = 0`, `90° < θ ≤ 180°` → negative work (friction), plus `F–s` triangle area vs `F–t` impulse comparison pill.
- `stores1`: Three Stores + Recoil Insight Card: `E_k = ½mv² = p²/(2m)` (`W_net = ΔE_k`), `ΔE_p = mgΔh`, `E_H = ½kΔx²`. Highlight: rifle & bullet share equal `|p|`, so `500×` lighter bullet takes `500×` more `E_k`!
- `sleds1`: Animated Two-Sleds Discovery (`h = 20 m`, steep ramp vs gentle curve, frictionless): both finish at `v = √(2gh) = 19.8 m s⁻¹` (path-independent!), steep Sled A arrives first; with friction, `mgh = ½mv² + F_f d` (never swap `h` and `d`!).
- `spring1`: **SHOWPIECE:** Animated Spring Launcher + Smooth Ramp (`k = 800 N m⁻¹`, `Δx = 0.25 m`, `m = 0.50 kg`) with live 3-bar Energy Meter (`E_H`, `E_k`, `E_p`)! Spring decompresses (`E_H = 25.0 J`), launches block along flat track (`v = 10.0 m s⁻¹`), and block climbs smooth ramp to `h = 5.10 m` while total bar height stays locked at `25.0 J`!
- `pow1`: Power & Hill-Climb Card: `P = ΔW/Δt = ΔE/Δt = Fv` (`1 W = 1 J s⁻¹`); steady climb up slope requires `F_drive = F_drag + mg sin θ`; efficiency `η = E_useful/E_total = P_useful/P_total ≤ 1`.
- `sankey1`: Animated Sankey Diagram (`1000 W` electrical input → `750 W` useful straight arrow + `200 W` thermal + `50 W` sound curving down, `η = 75%`) + Singapore MRT regenerative braking callout.
- `hoist1`: Electric Hoist Worked Example (`400 kg` beam raised `12.0 m` in `16.0 s`, `η = 75%`): `ΔE_p = 47 088 J` → `P_out = 2.94 kW` → `P_in = 2943 / 0.75 = 3.92 kW` (`P_in > P_out` sanity check!).

---

## 07 `recap`: Save yourself some marks (`short: "★"`)
Lab P1 room + rapid confessional examiner-trap montage.
- `intro`: Banner (`SAVE YOURSELF SOME MARKS — Three IB Mechanics memory hooks + six examiner traps`).
- `hooks`: Three stacked mnemonic cards pop in rhythmically (`Spot the Missing Letter`, `SIN Slides / COS Clings`, `REAL ONLY FBD Check`).
- `t1`..`t6`: Six confessional red-tabbed `✗ / ✓` cards covering all 8 `examMistakes` from `guide.ts` (rebound minus signs, SUVAT non-uniform & `g = 9.81`, FBD no centrifugal & `F_N ≠ mg`, static friction `≤ μ_s F_N` & sin/cos, `h` vs `d` & `η` inversion, radians & `rpm ÷ 60`).

---

## 08 `quiz`: Quick-fire quiz (`short: "?"`)
Uses `ibphyQuizScene` (rotating golden rays, countdown timer ring, speaker spotlight, outro card automatically hidden before `sting1`) + custom stinger panel (`REAL FORCES ONLY CLUB · 5/5 · g = 9.81 m s⁻²`).
- `intro`: Ethan kicks off 5 rapid Theme A.1–A.3 questions.
- `q1`/`a1`: Projectile peak velocity (`u cos θ` horizontal) & acceleration (`9.81 m s⁻²` down).
- `q2`/`a2`: Self-adjusting static friction on `20°` ramp (`33.6 N`, NOT `41.5 N`).
- `q3`/`a3`: Wall rebound force (`0.20 kg`, `15 m s⁻¹` → `−10 m s⁻¹` in `0.025 s` → `200 N`).
- `q4`/`a4`: Vertical loop `v_min = √(gr)` and zero work by centripetal force (`F_c ⊥ v`).
- `q5`/`a5`: Equal-momentum recoil: lighter bullet has more `E_k` via `E_k = p²/(2m)`.
- `outro`: Dr Lin points learners to **Practise** (Quick check, flashcards, drills, AI-marked IB exam questions).
- `sting1`–`sting2`: Vector awards Ethan membership in the Real Forces Only Club; Ethan catches himself mid-celebration before claiming peak acceleration is zero!
