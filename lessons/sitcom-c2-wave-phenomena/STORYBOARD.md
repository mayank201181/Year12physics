# Episode 6 Storyboard — *Bend to the Normal, Mind the Shift!* (`c2-wave-phenomena`)

**Series:** Frame Of Reference (Claude-inspired Sitcom · IB DP Physics 2025)  
**Topic:** C.3–C.5 Wave Phenomena, Standing Waves & Doppler Effect (SL & HL)  
**Source of truth:** `lib/topics/c2-wave-phenomena/guide.ts`  
**Cast:** `ethan` (Ethan Chua, 17), `prof_lin` (Dr Lin), `vector` (Vector), `flux` (Flux), `quanta` (Quanta), `narr` (Narrator)  
**Structure:** 8 scenes (`cold`, `refract`, `slits`, `grating`, `standing`, `doppler`, `recap`, `quiz`)

---

## `cold`: Bend to the Normal, Mind the Shift! (`card: False`)
Lab P1 mockumentary cold open with quick confessional cuts and animated title card.
- `open`: Establishing shot of IB Physics Lab P1; location pill pops bottom-centre.
- `ethan1`: Ethan smugly presents his 5-trap C.3–C.5 mock card ("Glass lowers frequency & TIR works air→glass", "Single-slit θ = λ/b is full width in degrees", "Adjacent nodes are 1λ apart", "Open–closed next mode is 2f₁", "Approaching siren uses v + u_s").
- `lin1`: Dr Lin deadpan + Ethan shocked; red stamp **`0 / 5  IB MARK ALERT`** slams onto stage with camera shake.
- `flux1`: **Showpiece beat** — Flux confessional with animated Snell's law boundary + normal line showing wavefronts compressing in glass (`f` fixed, `λ₂ < λ₁`, ray bends **towards normal**), crossing out surface-angle mistake, plus `θ = λ/b` HL first-minimum badge.
- `vec1`: Vector confessional card covering standing waves (**zero net energy transfer**, `N–N = λ/2`, in phase between nodes) and **open–closed = odd harmonics only** (`1, 3, 5`).
- `quanta1`: Quanta confessional card covering SL EM redshift (`Δλ/λ ≈ v/c`), HL moving-source `v − u_s` denominator for approach, and moving-source vs moving-observer asymmetry.
- `ethan2`: Ethan's Paper 2 laser-bench panic card in Lab P1.
- `title`: Animated `ibphyTitle` card for **FRAME OF REFERENCE — Episode 6: Bend to the Normal, Mind the Shift!** with full 5-cast lineup along bottom rail.

## `refract`: C.3 Refraction, Snell's law & TIR
Mix of Lab P1 and dark spotlight stage; right-hand diagrams (`710 × 450`) beside cast on left.
- `wave1`: Wavefronts (points in phase) perpendicular to rays; angles ALWAYS measured to the **normal**; frequency `f` fixed across boundaries while `v` and `λ` scale together (`n = c/v`).
- `snell1`: **Showpiece beat** — Animated air-to-glass refraction tank: marching blue wavefronts enter glass (`n₂ = 1.50`), slow down, compress (`λ₂ < λ₁`), and pivot the red ray **towards the normal** (`θ₂ < θ₁`) with **FST – SFA** banner and full Snell ratio `n₁/n₂ = sin θ₂/sin θ₁ = v₂/v₁ = λ₂/λ₁`.
- `tir1`: Animated interactive ray-angle sweep from denser core (`n₁`) into rarer cladding (`n₂`): ray refracts away (`θ₁ < θ_c`), skims along boundary (`θ₂ = 90°` at `sin θ_c = n₂/n₁`), then reflects 100% internally (`θ₁ > θ_c`) — BOTH conditions (`n₁ > n₂` AND `θ₁ > θ_c`) highlighted!
- `fibEx`: Optical-fibre worked example (`n₁ = 1.52`, `n₂ = 1.44` → `v = 1.97 × 10⁸ m s⁻¹`, `sin θ_c = 1.44/1.52 = 0.9474 → θ_c = 71.3°`) with animated trapped IR laser pulse zig-zagging down a submarine fibre-optic cable (>95% of intercontinental internet traffic!).
- `glass1`: Quick comparison panel: crown glass (`n₁ = 1.50`) into air (`n₂ = 1.00`) gives `θ_c = 41.8°`, vs air into glass (`n₁ < n₂`) where TIR is impossible!
- `diff1`: Animated aperture diffraction tank comparing narrow slit (`b ≈ λ`, semicircular spreading into geometric shadow) vs wide gap (`b ≫ λ`, nearly straight wavefronts), stamping **`v, f, λ ALL UNCHANGED`**.

## `slits`: C.3 Superposition & Young's double slit
Dark optics-bench spotlight stage with live interference wavefronts and fringe intensity plots.
- `coh1`: Superposition principle (vector sum of displacements) + **coherence** definition (constant phase difference, same frequency) + dark/bright path-difference & phase-difference comparison card (`Δ = nλ, Δφ = 2πn` constructive vs `Δ = (n + ½)λ, Δφ = (2n + 1)π` destructive).
- `ydse1`: **Showpiece beat** — Animated Young's double-slit laser bench: monochromatic red wavefronts emerge from `S₁, S₂` separated by `d`, rays reach screen distance `D ≫ d` with highlighted red path difference `Δ = d sin θ`, and bright/dark intensity bars light up on the screen with spacing `s = λD/d`!
- `scale1`: Interactive scaling card for `s = λD/d`: increasing `λ` or `D` widens fringes, while increasing `d` **squeezes fringes closer** (inverse proportion!) — plus `k` bright fringes = `k − 1` spacings warning!
- `ydseEx`: Worked example step panel (`λ = 632 nm`, `d = 0.40 mm`, `D = 2.50 m` → SI metres first → `s = 3.95 mm` → central to 4th bright fringe `4s = 15.8 mm`).
- `white1`: Animated white-light double-slit spectrum strip: pure **white** central maximum (`Δ = 0`), flanked by symmetric rainbows (violet closest to centre, red furthest out) washing out into white at higher orders.
- `water1`: Submerged double-slit bonus card: dunking the tank in water (`n = 1.33`) keeps `f` fixed, shrinks `λ → λ/n`, and tightens fringe spacing `s` by `1/n` (25% narrower!).

## `grating`: C.3 [HL] Single-slit & gratings
High-contrast dark HL optics panels contrasting single-slit minima, modulated envelopes, and sharp grating spectra.
- `ss1`: **[HL]** Animated single-slit Huygens wavelet pairing (top wavelet + wavelet `b/2` below cancelling at path difference `λ/2` → `b sin θ = λ`) + single-slit intensity plot showing **first minimum** `θ ≈ λ/b` (**RADIANS**!), central maximum width **`2λ/b`** (twice secondary width `λ/b`), and steep intensity drop (`4.5%`, `1.6%`).
- `mod1`: **Showpiece beat** — **[HL]** Animated modulated double-slit intensity curve (`d = 0.24 mm, b = 0.08 mm → d/b = 3`): orange dashed single-slit envelope traces first, then fast blue double-slit fringes grow inside it while red missing-order markers extinguish **`n = ±3`**, leaving `2(3) − 1 = 5` peaks in the central envelope!
- `modEx`: **[HL]** Worked example panel (`λ = 600 nm`, `b = 0.080 mm`, `d = 0.32 mm`, `D = 1.60 m` → `θ = 7.50 × 10⁻³ rad`, half-width `12.0 mm`, full central width `24.0 mm`; `d/b = 4` → 1st missing order `n = 4`, `7` bright fringes in central envelope).
- `grat1`: **[HL]** Diffraction grating geometry & law **`nλ = d sin θ`** (`d = 1 / lines per metre`), warning NEVER to use small-angle approximation (use `sin θ` and `y = D tan θ`), with max observable order **`n_max = floor(d/λ)`** (ALWAYS round down!) and `2n_max + 1` total spots.
- `slitsN`: **[HL]** Animated comparison of `N = 2` vs `N = 100` slits (fixed `d`): same peak angles `θ`, peak intensity surges as **`N²`**, width narrows as `~1/N` (phasor N-gon closing rapidly to zero!).
- `gratEx`: **[HL]** Grating worked example (`600 lines mm⁻¹ = 6.00 × 10⁵ m⁻¹ → d = 1.667 × 10⁻⁶ m`, `λ = 500 nm`: `n = 2 → sin θ = 0.600 → θ = 36.9°`; `d/λ = 3.33 → n_max = 3`, `7` bright maxima).
- `gwhite`: **[HL]** Animated white-light grating spectrometer fanning `n = 0` white beam and `n = ±1, ±2` spectra with **red bent MORE than violet** (opposite to a glass prism!), exoplanet atmosphere spectrographs, and order overlap (`2×700 = 1400 nm > 3×400 = 1200 nm`).

## `standing`: C.4 Standing waves, pipes & resonance
Acoustic lab stage with live oscillating strings, pipes, and forced-oscillator resonance curves.
- `form1`: Four mandatory IB formation conditions (two progressive waves, equal `f`, equal `λ`, equal `A`, opposite directions) + progressive vs standing comparison card (**zero net energy transfer**, nodes & antinodes, **in phase** between adjacent nodes, **antiphase π** across a node).
- `space1`: Live oscillating 2-loop standing wave diagram marking `N` (red dots) and `A` (teal peaks), highlighting **`N–N = λ/2`** (never `λ`!), **`N–A = λ/4`**, and stretched-string wave speed **`v = √(T/μ)`**.
- `pipes1`: **Showpiece 1** — Live animated 3-system harmonics comparator: (1) Fixed string `N–N` & (2) Open–open pipe `A–A` (`λ_n = 2L/n`, ALL integer harmonics `1, 2, 3…`), vs (3) Open–closed pipe `N–A` (`λ = 4L/(2k−1)`, **ODD harmonics ONLY** `1, 3, 5…`), with closed end = displacement node / pressure antinode note, bottle octave jump, and flute vs clarinet!
- `pipeEx`: Worked example comparison card (`L = 0.85 m`, `v = 340 m s⁻¹`): open–closed gives `λ₁ = 3.40 m, f₁ = 100 Hz`, next is `3f₁ = 300 Hz`; open–open gives `λ₁ = 1.70 m, f₁ = 200 Hz`, next is `2f₁ = 400 Hz`.
- `mystEx`: Mystery-pipe detective worked example (`420 Hz` & `700 Hz` consecutive → ratio `420/700 = 3/5` odd-only → **open–closed**, `Δf = 2f₁ = 280 Hz → f₁ = 140 Hz`, `L = 340/(4 × 140) = 0.607 m`).
- `damp1`: Three damping regimes visual (light exponential decay, **critical** shortest return without overshooting — car shock absorbers & analogue meters, heavy slow creep).
- `res1`: **Showpiece 2** — Animated resonance curve (`Amplitude A` vs `Driving frequency f_d`) sweeping three curves for light, moderate, and heavy damping around dashed `f₀`: peak at `f_d = f₀` (max energy transfer), heavier damping lowers, broadens, and slightly left-shifts peak below `f₀`!
- `tmd1`: Real-world Taipei 101 tuned mass damper & open-pipe end-correction (`L_eff = L + e`) insight card.

## `doppler`: C.5 Doppler effect (SL & HL)
Animated moving-source wavefront chamber, redshifted galaxy spectrometer, and HL acoustic equation solver.
- `wf1`: **Showpiece beat** — Animated moving-source circular wavefront emitter (`u_s →`): live expanding non-concentric blue circles compressed ahead (`λ' < λ`, higher `f'`) and stretched behind (`λ' > λ`, lower `f'`), contrasting with moving observer where medium `λ` stays **UNCHANGED**!
- `em1`: **SL Core** EM Doppler panel (`v ≪ c`, no medium): `Δf/f ≈ Δλ/λ ≈ v/c`, animated laboratory vs redshifted galaxy absorption spectrum (**Red = Receding**, expanding Universe; **Blue = Approaching**).
- `galEx`: **SL Core** H-α galaxy worked example (`λ₀ = 656.3 nm`, `λ' = 669.4 nm` → redshifted/receding, `Δλ = 13.1 nm`, `v = (13.1/656.3) × 3.00 × 10⁸ = 5.99 × 10⁶ m s⁻¹`, ~2% of `c`).
- `hlEq`: **[HL]** Sound Doppler equation table: moving source `f' = f v/(v ∓ u_s)` (alters `λ'`), moving observer `f' = f (v ± u_o)/v` (`λ` fixed) + mnemonic **Top = Observer, Bottom = Source; Approach = Bigger f'**.
- `asym1`: **[HL]** Sound asymmetry showdown (`600 Hz`, `30 m s⁻¹`, `v = 340 m s⁻¹`): moving ambulance `600 × 340/310 = 658.1 Hz` vs you driving toward parked ambulance `600 × 370/340 = 652.9 Hz` — different because sound moves through air!
- `ambEx`: **[HL]** Ambulance worked example (`u_s = 20 m s⁻¹`, `f = 680 Hz`, `v = 340 m s⁻¹` → approaching `722.5 ≈ 723 Hz`, receding `642.2 ≈ 642 Hz`) + speedboat moving observer (`17 m s⁻¹`, `400 Hz` → `420 Hz`).
- `dbl1`: **[HL]** Reflected double Doppler card (police radar & medical blood-flow ultrasound): moving target receives as observer then re-emits as source → `f'' = f(v+u)/(v-u)` (`Δf/f ≈ 2u/v` or `2v/c`), plus sonic boom shock wave at `u_s = v`!

## `recap`: Save yourself some marks (`short: "★"`)
Lab P1 banner + 4 stacked memory hooks + 6 rapid confessional IB examiner trap cards (`t1`–`t6`).

## `quiz`: Quick-fire quiz (`short: "?"`)
`ibphyQuizScene` with 5 IB C.3–C.5 questions (`pause: 4.0` each), `outro` directing to **Practise**, hidden cleanly before bespoke **Normal First, Odd Pipes Club** stinger panel (`sting1`–`sting2`).
